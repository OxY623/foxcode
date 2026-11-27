// Build course pages from Markdown and copy the existing static site assets.
const markdownItContainer = require("markdown-it-container");

module.exports = function (eleventyConfig) {
  // Markdown создаёт страницы курса, а Nunjucks рендерит общие макеты.
  eleventyConfig.setTemplateFormats(["md", "njk"]);

  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("fonts");
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("scripts");
  eleventyConfig.addPassthroughCopy("index.html");
  eleventyConfig.addPassthroughCopy("pages/*.html");
  eleventyConfig.addPassthroughCopy("robots.txt");

  eleventyConfig.addCollection("courseModules", (collectionApi) => (
    collectionApi
      .getFilteredByGlob("content/courses/**/modules/*.md")
      .sort((left, right) => {
        const trackOrder = left.data.trackId.localeCompare(right.data.trackId);
        return trackOrder || left.data.moduleOrder - right.data.moduleOrder;
      })
  ));

  eleventyConfig.addCollection("courseTracks", (collectionApi) => (
    collectionApi.getFilteredByGlob("content/courses/*/index.md")
  ));

  eleventyConfig.addCollection("courseLessons", (collectionApi) => (
    collectionApi
      .getFilteredByGlob("content/courses/**/lessons/*.md")
      .sort((left, right) => {
        const trackOrder = left.data.trackId.localeCompare(right.data.trackId);
        const moduleOrder = left.data.moduleOrder - right.data.moduleOrder;
        return trackOrder || moduleOrder || left.data.lessonOrder - right.data.lessonOrder;
      })
  ));

  eleventyConfig.addFilter("modulesForTrack", (modules, trackId) => (
    modules.filter((module) => module.data.trackId === trackId)
  ));

  eleventyConfig.addFilter("lessonsForModule", (lessons, moduleId, trackId) => (
    lessons.filter((lesson) => (
      lesson.data.moduleId === moduleId &&
      (!trackId || lesson.data.trackId === trackId)
    ))
  ));

  eleventyConfig.addFilter("lessonsForTrack", (lessons, trackId) => (
    lessons.filter((lesson) => lesson.data.trackId === trackId)
  ));

  eleventyConfig.addFilter("moduleById", (modules, moduleId, trackId) => (
    modules.find((module) => (
      module.data.moduleId === moduleId &&
      module.data.trackId === trackId
    ))
  ));

  eleventyConfig.addFilter("trackById", (tracks, trackId) => (
    tracks.find((track) => track.data.trackId === trackId)
  ));

  eleventyConfig.addFilter("indexByLessonId", (lessons, lessonId) => (
    lessons.findIndex((lesson) => lesson.data.lessonId === lessonId)
  ));

  eleventyConfig.addFilter("twoDigits", (value) => (
    String(value).padStart(2, "0")
  ));

  eleventyConfig.addFilter("json", (value) => JSON.stringify(value));

  eleventyConfig.amendLibrary("md", (markdownLibrary) => {
    markdownLibrary.set({ html: true });
    markdownLibrary.use(markdownItContainer, "lesson-section", {
      render(tokens, index) {
        return tokens[index].nesting === 1 ? "<section>\n" : "</section>\n";
      },
    });
    markdownLibrary.use(markdownItContainer, "lesson-exercise", {
      render(tokens, index) {
        if (tokens[index].nesting !== 1) {
          return "</section>\n";
        }

        const anchor = tokens[index].info.trim().match(/^lesson-exercise\s+([\w-]+)$/)?.[1];
        const idAttribute = anchor ? ` id="${anchor}"` : "";
        return `<section class="lesson-exercise"${idAttribute}>\n`;
      },
    });
  });

  for (const ignoredPath of [
    "README.md",
    "architecture.md",
    "roadmap.md",
    "vision.md",
    "docs/**",
  ]) {
    eleventyConfig.ignores.add(ignoredPath);
  }

  return {
    dir: {
      input: ".",
      includes: "_includes",
      output: "_site",
    },
    markdownTemplateEngine: false,
    htmlTemplateEngine: false,
    passthroughFileCopy: true,
  };
};
