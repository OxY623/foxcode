---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/javascript-conditions-loops.html"
seoTitle: "Условия и циклы JavaScript — Frontend с нуля | Лисий код"
title: "Условия и циклы"
lead: "Научи программу выбирать сценарий и повторять действие для элементов каталога."
description: "Используй условия и циклы JavaScript, чтобы выбирать действия и обрабатывать коллекции."
trackId: "frontend-from-zero"
lessonId: "javascript-conditions-loops"
moduleId: "javascript"
moduleOrder: 3
lessonOrder: 2
duration: 15
diagram: "course-javascript-flow.svg"
diagramAlt: "Данные обрабатываются функциями и условиями; событие пользователя запускает обновление DOM, а API возвращает данные асинхронно."
diagramCaption: "Условия выбирают ветку, а цикл последовательно обрабатывает коллекцию."
---
::: lesson-section
## Выбирай ветку явно

Сравнения вроде `===` и условия `if/else` задают ветвление. Проверяй значение и его смысл: пустая строка, ноль и отсутствие значения могут требовать разных решений.

```
if (lesson.completed === true) {
  showCompletedLabel();
} else {
  showStartButton();
}
```
:::

::: lesson-section
## Повторяй действие

Цикл `for...of` удобно читает каждый элемент коллекции. Не меняй условие счётчика так, чтобы цикл стал бесконечным. Для преобразования массива в новый массив позже пригодится `map`.

```
let completedCount = 0;
for (const lesson of lessons) {
  if (lesson.completed) completedCount += 1;
}
```
:::

::: lesson-exercise
## Практика

Подсчитай завершённые уроки и выведи текст «Осталось N уроков». Проверь пустой массив и массив, в котором всё завершено.

<details><summary>Самопроверка</summary><p>Почему в большинстве проверок равенства лучше использовать <code>===</code>?</p><p><strong>Ответ:</strong> Строгое сравнение не преобразует типы автоматически и предотвращает неожиданные совпадения.</p></details>
:::
