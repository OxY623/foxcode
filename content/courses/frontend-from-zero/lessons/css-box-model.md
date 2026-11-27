---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/css-box-model.html"
seoTitle: "Блочная модель CSS — Frontend с нуля | Лисий код"
title: "Блочная модель и размеры"
lead: "Пойми, из каких слоёв складывается размер элемента и почему карточки неожиданно выходят за контейнер."
description: "Разберись в блочной модели CSS и рассчитывай размеры элементов без переполнения."
trackId: "frontend-from-zero"
lessonId: "css-box-model"
moduleId: "css"
moduleOrder: 2
lessonOrder: 2
duration: 15
diagram: "course-css-layout.svg"
diagramAlt: "Flexbox выравнивает элементы в одном направлении, а Grid задаёт ряды и столбцы для карточек."
diagramCaption: "Сначала рассчитай размер компонента, затем выбирай способ раскладки."
---
::: lesson-section
## Четыре слоя элемента

Внутри находится content, вокруг него — padding, border и внешний margin. При стандартном `content-box` заданная ширина относится только к содержимому. Включи `border-box`, чтобы ширина уже включала внутренний отступ и рамку.

```
*,
*::before,
*::after { box-sizing: border-box; }

.card {
  width: 100%;
  max-width: 24rem;
  padding: 1.5rem;
  border: 1px solid #ccc;
}
```
:::

::: lesson-section
## Выбирай гибкие единицы

Пиксели подходят для тонких линий, но размеры текста и отступов часто удобнее задавать в `rem`. Проценты зависят от контейнера, а `max-width` ограничивает слишком широкую строку.
:::

::: lesson-exercise
## Практика

Создай карточку шириной до 24rem с рамкой и отступами. Проверь в DevTools, что её внешний размер не превышает контейнер.

<details><summary>Самопроверка</summary><p>Какое свойство заставляет указанную ширину включать padding и border?</p><p><strong>Ответ:</strong> <code>box-sizing: border-box</code>.</p></details>
:::
