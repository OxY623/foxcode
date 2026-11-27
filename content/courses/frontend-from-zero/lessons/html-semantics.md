---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/html-semantics.html"
seoTitle: "Семантическая разметка HTML — Frontend с нуля | Лисий код"
title: "Семантическая разметка HTML"
lead: "Выбирай элемент по его назначению, а не только по внешнему виду."
description: "Познакомься с семантическими тегами HTML и создай понятную структуру страницы портфолио."
trackId: "frontend-from-zero"
lessonId: "html-semantics"
moduleId: "html"
moduleOrder: 1
lessonOrder: 4
duration: 15
diagram: "course-html-map.svg"
diagramAlt: "Документ состоит из настроек в head и видимой страницы в body, где main содержит основные разделы."
diagramCaption: "Семантическая структура помогает людям и браузерам понимать страницу."
---
::: lesson-section
## Структура, понятная людям и браузерам

Элемент `header` обычно содержит вводную часть страницы или раздела. `nav` обозначает навигацию, `main` — основное содержимое, а `footer` — заключительную информацию.

Используй `section` для тематически связанного раздела с заголовком, а `article` — для самостоятельного материала. Для действий выбирай кнопку, для переходов — ссылку.

```
<header><nav aria-label="Основная навигация">...</nav></header>
<main>
  <h1>Моё портфолио</h1>
  <section id="projects"><h2>Проекты</h2>...</section>
</main>
<footer>Контактная информация</footer>
```
:::

::: lesson-exercise
## Практика

Разметь портфолио семантическими блоками и добавь ссылки меню к разделам «Обо мне», «Навыки» и «Проекты».

<details><summary>Самопроверка</summary><p>Какой элемент содержит основную часть страницы? Когда нужен <code>nav</code>?</p><p><strong>Ответ:</strong> Основную часть обозначает <code>main</code>; <code>nav</code> используют для набора навигационных ссылок.</p></details>
:::
