---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/javascript-functions.html"
seoTitle: "Функции JavaScript — Frontend с нуля | Лисий код"
title: "Функции JavaScript"
lead: "Объединяй действия в блоки, принимай данные и возвращай результат."
description: "Изучи функции JavaScript: параметры, аргументы и возвращаемые значения на практическом примере."
trackId: "frontend-from-zero"
lessonId: "javascript-functions"
moduleId: "javascript"
moduleOrder: 3
lessonOrder: 3
duration: 15
diagram: "course-javascript-flow.svg"
diagramAlt: "Данные обрабатываются функциями и условиями; событие пользователя запускает обновление DOM, а API возвращает данные асинхронно."
diagramCaption: "Интерактивность связывает данные с действием пользователя и обновлением интерфейса."
---
::: lesson-section
## Параметры и результат

Функция позволяет назвать действие и вызвать его там, где оно нужно. Параметры описывают входные значения, аргументы передают при вызове, а `return` возвращает результат.

```
function getGreeting(name) {
  return `Привет, ${name}!`;
}

const message = getGreeting("Маша");
console.log(message);
```

Если функция ничего не возвращает явно, результатом будет `undefined`. Выбирай имена, которые описывают действие или результат.
:::

::: lesson-exercise
## Практика

Напиши функцию, которая получает название задачи и возвращает строку с сообщением о её добавлении.

<details><summary>Самопроверка</summary><p>Чем параметр отличается от аргумента?</p><p><strong>Ответ:</strong> Параметр указан в объявлении функции, а аргумент — конкретное значение при вызове.</p></details>
:::
