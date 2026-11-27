---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/javascript-variables.html"
seoTitle: "Переменные JavaScript — Frontend с нуля | Лисий код"
title: "Переменные JavaScript"
lead: "Сохраняй значения в программе и выбирай способ объявления по назначению."
description: "Разберись с переменными const и let и сохрани первые данные программы на JavaScript."
trackId: "frontend-from-zero"
lessonId: "javascript-variables"
moduleId: "javascript"
moduleOrder: 3
lessonOrder: 1
duration: 12
diagram: "course-javascript-flow.svg"
diagramAlt: "Данные обрабатываются функциями и условиями; событие пользователя запускает обновление DOM, а API возвращает данные асинхронно."
diagramCaption: "Интерактивность связывает данные с действием пользователя и обновлением интерфейса."
---
::: lesson-section
## const и let

Используй `const`, если не планируешь присваивать переменной другое значение. Если значение будет меняться, выбери `let`. Старое объявление `var` в новом коде обычно не требуется.

```
const trackName = "Frontend с нуля";
let completedLessons = 0;

completedLessons = completedLessons + 1;
```

У `const` нельзя заменить привязку на новое значение. Однако если переменная содержит объект или массив, их содержимое изменять можно.
:::

::: lesson-exercise
## Практика

Создай переменные для названия урока и количества завершённых заданий. Обнови количество после выполнения одного задания.

<details><summary>Самопроверка</summary><p>Что выбрать для счётчика, который увеличивается?</p><p><strong>Ответ:</strong> <code>let</code>, потому что переменной присваивается новое значение.</p></details>
:::
