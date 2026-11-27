---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/javascript-modules-debugging.html"
seoTitle: "Модули и отладка JavaScript — Frontend с нуля | Лисий код"
title: "Модули и отладка"
lead: "Делай код небольшими файлами и используй инструменты браузера, чтобы найти источник ошибки."
description: "Разделяй JavaScript на модули и ищи ошибки в консоли и отладчике браузера."
trackId: "frontend-from-zero"
lessonId: "javascript-modules-debugging"
moduleId: "javascript"
moduleOrder: 3
lessonOrder: 7
duration: 18
diagram: "course-javascript-flow.svg"
diagramAlt: "Данные обрабатываются функциями и условиями; событие пользователя запускает обновление DOM, а API возвращает данные асинхронно."
diagramCaption: "Модули отделяют ответственность, а отладчик помогает проследить поток выполнения."
---
::: lesson-section
## Явно импортируй нужную функцию

Экспортируй связанные функции из одного модуля и импортируй их там, где они используются. Разделение упрощает навигацию и тестирование, но чрезмерно мелкие файлы усложняют проект.

```
// progress.js
export function countCompleted(lessons) {
  return lessons.filter((lesson) => lesson.completed).length;
}

// app.js
import { countCompleted } from "./progress.js";
```
:::

::: lesson-section
## Ищи причину, а не угадывай

Сначала прочитай тип ошибки и строку в stack trace. Поставь breakpoint, проверь значения переменных и повтори проблему. `try/catch` подходит для ожидаемых исключений, но не должен скрывать ошибку пустым обработчиком.
:::

::: lesson-exercise
## Практика

Вынеси подсчёт завершённых уроков в отдельный модуль. Добавь в функцию ошибку, найди её с breakpoint и опиши, как stack trace указал место проблемы.

<details><summary>Самопроверка</summary><p>Что помогает узнать stack trace?</p><p><strong>Ответ:</strong> Цепочку вызовов и место, где ошибка возникла, чтобы начать проверку с конкретного участка кода.</p></details>
:::
