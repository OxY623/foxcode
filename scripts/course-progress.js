(() => {
  const storageKey = "foxcode.learning.progress.v1";
  const legacyStorageKey = "foxcode.frontend-track.progress.v1";
  const trackId = document.body.dataset.trackId;
  const state = { version: 1, tracks: {} };
  let storageAvailable = true;

  function getTrackProgress() {
    if (!state.tracks[trackId]) {
      state.tracks[trackId] = { lessons: {}, modules: {} };
    }

    return state.tracks[trackId];
  }

  function setProgressMessage(message) {
    document.querySelectorAll("[data-progress-status]").forEach((element) => {
      element.textContent = message;
    });
  }

  function isValidState(value) {
    if (
      !value ||
      typeof value !== "object" ||
      value.version !== 1 ||
      !value.tracks ||
      typeof value.tracks !== "object" ||
      Array.isArray(value.tracks)
    ) {
      return false;
    }

    return Object.values(value.tracks).every((track) => (
      track &&
      typeof track === "object" &&
      track.lessons &&
      typeof track.lessons === "object" &&
      !Array.isArray(track.lessons) &&
      Object.values(track.lessons).every((completed) => typeof completed === "boolean") &&
      track.modules &&
      typeof track.modules === "object" &&
      !Array.isArray(track.modules) &&
      Object.values(track.modules).every((module) => (
        module &&
        typeof module.completed === "boolean" &&
        Number.isInteger(module.bestScore) &&
        Number.isInteger(module.quizSize) &&
        module.bestScore >= 0 &&
        module.quizSize > 0 &&
        module.bestScore <= module.quizSize
      ))
    ));
  }

  function saveState() {
    if (!storageAvailable) {
      return false;
    }

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
      setProgressMessage("Прогресс сохранён в этом браузере. Ответы на вопросы не сохраняются.");
      return true;
    } catch {
      storageAvailable = false;
      setProgressMessage("Не удалось сохранить прогресс: браузер запретил запись. Результат останется на странице до её закрытия.");
      return false;
    }
  }

  function migrateLegacyProgress(legacy) {
    if (!legacy || typeof legacy !== "object" || !legacy.modules || typeof legacy.modules !== "object") {
      return false;
    }

    const migratedModules = {};

    for (const [moduleId, result] of Object.entries(legacy.modules)) {
      if (
        !result ||
        typeof result.completed !== "boolean" ||
        !Number.isInteger(result.bestScore) ||
        result.bestScore < 0 ||
        result.bestScore > 3
      ) {
        return false;
      }

      migratedModules[moduleId] = {
        bestScore: result.bestScore,
        quizSize: 3,
        completed: result.completed,
      };
    }

    state.tracks["frontend-from-zero"] = { lessons: {}, modules: migratedModules };
    return true;
  }

  try {
    const storedState = window.localStorage.getItem(storageKey);

    if (storedState !== null) {
      let parsedState;

      try {
        parsedState = JSON.parse(storedState);
      } catch {
        storageAvailable = false;
        setProgressMessage("Не удалось прочитать сохранённый прогресс: данные повреждены. Новые результаты доступны только до закрытия страницы.");
      }

      if (storageAvailable) {
        if (isValidState(parsedState)) {
          state.tracks = parsedState.tracks;
        } else {
          storageAvailable = false;
          setProgressMessage("Формат сохранённого прогресса не распознан. Новые результаты доступны только до закрытия страницы.");
        }
      }
    } else {
      const legacyState = window.localStorage.getItem(legacyStorageKey);

      if (legacyState !== null) {
        let parsedLegacyState;

        try {
          parsedLegacyState = JSON.parse(legacyState);
        } catch {
          storageAvailable = false;
          setProgressMessage("Старый формат прогресса повреждён. Новые результаты доступны только до закрытия страницы.");
        }

        if (storageAvailable) {
          if (migrateLegacyProgress(parsedLegacyState)) {
            saveState();
          } else {
            storageAvailable = false;
            setProgressMessage("Не удалось перенести старый прогресс. Новые результаты доступны только до закрытия страницы.");
          }
        }
      }
    }
  } catch {
    storageAvailable = false;
    setProgressMessage("Браузер не разрешил доступ к локальному хранилищу. Самопроверки работают, но прогресс не сохранится после закрытия страницы.");
  }

  function renderProgress() {
    const trackProgress = getTrackProgress();
    const moduleLabels = [...document.querySelectorAll("[data-module-progress]")];
    const moduleIds = [...new Set(moduleLabels.map((label) => label.dataset.moduleProgress))];
    const completedModules = moduleIds.filter((moduleId) => (
      trackProgress.modules[moduleId] && trackProgress.modules[moduleId].completed
    )).length;
    const summary = document.querySelector("[data-progress-summary]");
    const progressBar = document.querySelector("[data-track-progress-bar]");

    if (summary) {
      summary.textContent = `Пройдено модулей: ${completedModules} из ${moduleIds.length}.`;
    }

    if (progressBar) {
      progressBar.max = moduleIds.length;
      progressBar.value = completedModules;
    }

    moduleLabels.forEach((label) => {
      const module = trackProgress.modules[label.dataset.moduleProgress];

      if (!module) {
        label.textContent = "Не начат";
      } else if (module.completed) {
        label.textContent = `Пройден (${module.bestScore}/${module.quizSize})`;
      } else {
        label.textContent = `Лучший результат ${module.bestScore}/${module.quizSize}`;
      }
    });

    document.querySelectorAll("[data-lesson-status]").forEach((element) => {
      const lessonId = element.dataset.lessonStatus;
      const isCompleted = Boolean(trackProgress.lessons[lessonId]);
      element.textContent = isCompleted ? "Пройден" : "Не пройден";
    });

    document.querySelectorAll("[data-lesson-complete]").forEach((button) => {
      const isCompleted = Boolean(trackProgress.lessons[button.dataset.lessonId]);
      const title = button.querySelector(".button_title");

      button.disabled = isCompleted;
      title.textContent = isCompleted ? "Урок пройден" : "Отметить урок пройденным";
    });
  }

  document.querySelectorAll("[data-lesson-complete]").forEach((button) => {
    button.addEventListener("click", () => {
      const lessonId = button.dataset.lessonId;
      getTrackProgress().lessons[lessonId] = true;
      renderProgress();
      saveState();
    });
  });

  document.querySelectorAll("[data-module-quiz]").forEach((form) => {
    const submitButton = form.querySelector(".course-quiz__submit");
    const resultMessage = form.querySelector("[data-quiz-result]");
    const moduleId = form.dataset.moduleQuiz;
    const moduleName = form.dataset.moduleName;
    const questions = [...form.querySelectorAll("[data-correct]")];

    if (questions.length === 0) {
      setProgressMessage("Проверка знаний пока недоступна: в модуле нет вопросов.");
      return;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let score = 0;

      questions.forEach((question) => {
        const selectedAnswer = question.querySelector("input:checked");
        const isCorrect = selectedAnswer !== null && selectedAnswer.value === question.dataset.correct;
        const feedback = question.querySelector("[data-question-feedback]");

        if (isCorrect) {
          score += 1;
        }

        feedback.textContent = `${isCorrect ? "Верно." : "Неверно."} ${question.dataset.explanation}`;
        feedback.classList.toggle("course-quiz__feedback--correct", isCorrect);
        feedback.classList.toggle("course-quiz__feedback--incorrect", !isCorrect);
      });

      const moduleProgress = getTrackProgress().modules;
      const previousResult = moduleProgress[moduleId];
      const bestScore = Math.max(previousResult ? previousResult.bestScore : 0, score);
      const completed = Boolean(previousResult && previousResult.completed) || score === questions.length;

      moduleProgress[moduleId] = { bestScore, quizSize: questions.length, completed };
      renderProgress();
      const isSaved = saveState();
      const completionMessage = completed
        ? "Модуль пройден."
        : `Для прохождения ответь правильно на все ${questions.length} вопроса.`;
      const storageMessage = isSaved
        ? "Результат сохранён."
        : "Результат доступен только до закрытия страницы.";

      resultMessage.textContent = `${moduleName}: результат ${score}/${questions.length}. Лучший: ${bestScore}/${questions.length}. ${completionMessage} ${storageMessage}`;
    });

    submitButton.disabled = false;
  });

  renderProgress();
})();
