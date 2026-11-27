---
layout: "layouts/module.njk"
permalink: "/pages/modules/css.html"
seoTitle: "Модуль CSS — Frontend с нуля | Лисий код"
title: "CSS"
description: "Собери визуальную систему и адаптивный интерфейс: от каскада до состояний интерактивных элементов."
trackId: "frontend-from-zero"
moduleId: "css"
moduleOrder: 2
outcome: "Ты сможешь оформить портфолио, выстроить меню и создать адаптивную сетку проектов."
diagram: "course-css-layout.svg"
diagramAlt: "Сравнение Flexbox для одного направления и Grid для строк и столбцов"
diagramCaption: "Flexbox и Grid решают разные задачи раскладки и работают вместе."
quiz:
  - prompt: "1. Как записывается селектор класса card?"
    correct: "b"
    explanation: "Точка перед именем выбирает элементы с этим классом."
    options:
      - value: "a"
        text: "#card"
      - value: "b"
        text: ".card"
      - value: "c"
        text: "card()"
  - prompt: "2. Для чего чаще всего используют Flexbox?"
    correct: "a"
    explanation: "Flexbox выстраивает и выравнивает элементы в одном направлении."
    options:
      - value: "a"
        text: "Для выравнивания элементов в строке или колонке"
      - value: "b"
        text: "Для создания HTML-элементов"
      - value: "c"
        text: "Для объявления переменных"
  - prompt: "3. Что подходит для сетки карточек в строках и столбцах?"
    correct: "c"
    explanation: "Grid предназначен для раскладки по строкам и столбцам."
    options:
      - value: "a"
        text: "Селектор по тегу"
      - value: "b"
        text: "Атрибут alt"
      - value: "c"
        text: "CSS Grid"
---
::: lesson-exercise
## Практика: адаптивное портфолио

Оформи портфолио: выстрой меню через Flexbox, карточки проектов — через Grid, а на узком экране собери их в одну колонку.

### Критерии готовности

*   Меню выровнено Flexbox и имеет промежутки.
*   Карточки расположены сеткой Grid.
*   Сетка перестраивается без горизонтальной прокрутки.
*   Для элементов используются понятные классы.

<details><summary>Подсказка</summary><p>Попробуй <code>repeat(auto-fit, minmax(220px, 1fr))</code> и проверь макет в узком окне.</p></details>

<details><summary>Вариант решения</summary><pre><code>.navigation {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.project-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}</code></pre></details>
:::
