---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/javascript-dom-events.html"
seoTitle: "DOM и события JavaScript — Frontend с нуля | Лисий код"
title: "DOM и события"
lead: "Соедини HTML-страницу с JavaScript и обновляй её в ответ на действия пользователя."
description: "Находи HTML-элементы из JavaScript и отвечай на действия пользователя через события."
trackId: "frontend-from-zero"
lessonId: "javascript-dom-events"
moduleId: "javascript"
moduleOrder: 3
lessonOrder: 6
duration: 18
diagram: "course-javascript-flow.svg"
diagramAlt: "Данные обрабатываются функциями и условиями; событие пользователя запускает обновление DOM, а API возвращает данные асинхронно."
diagramCaption: "Событие запускает обработчик; обработчик изменяет нужную часть страницы."
---
::: lesson-section
## Найди элемент безопасно

`querySelector` возвращает найденный элемент или `null`. Проверь наличие элемента перед использованием. Меняй текст через `textContent`, а состояние класса — через `classList`.

```
const button = document.querySelector("#save");
const status = document.querySelector("#status");

button?.addEventListener("click", () => {
  status.textContent = "Сохранено";
});
```
:::

::: lesson-section
## Работай с событием формы

Слушатель `submit` даёт единый сценарий для кнопки и клавиши Enter. Используй `event.preventDefault()`, если обработку выполняет JavaScript, а не стандартная отправка документа.
:::

::: lesson-exercise
## Практика

Добавь кнопку «В избранное» и текстовый статус. По клику меняй подпись и класс кнопки, а не пересоздавай весь блок HTML.

<details><summary>Самопроверка</summary><p>Что может вернуть <code>querySelector</code>, если совпадений нет?</p><p><strong>Ответ:</strong> <code>null</code>. Перед обращением к свойству элемента нужно убедиться, что он существует.</p></details>
:::
