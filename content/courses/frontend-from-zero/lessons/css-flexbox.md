---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/css-flexbox.html"
seoTitle: "Flexbox — Frontend с нуля | Лисий код"
title: "Flexbox"
lead: "Выстраивай элементы в одном направлении и управляй их выравниванием."
description: "Научи CSS Flexbox выравнивать элементы в строке и колонке. Практика навигационного меню."
trackId: "frontend-from-zero"
lessonId: "css-flexbox"
moduleId: "css"
moduleOrder: 2
lessonOrder: 4
duration: 15
diagram: "course-css-layout.svg"
diagramAlt: "Flexbox выравнивает элементы в одном направлении, а Grid задаёт ряды и столбцы для карточек."
diagramCaption: "Flexbox и Grid решают разные задачи раскладки и работают вместе."
---
::: lesson-section
## Главная ось и поперечная ось

Чтобы включить Flexbox, задай контейнеру `display: flex`. По умолчанию элементы располагаются в строку. Свойство `justify-content` распределяет пространство вдоль главной оси, а `align-items` выравнивает элементы по поперечной.

```
.navigation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
```

Свойство `flex-direction` меняет направление на колонку. Используй Flexbox для меню, панелей действий и выравнивания небольших групп элементов.
:::

::: lesson-exercise
## Практика

Расположи пункты меню в строку, выровняй их по центру и добавь промежуток между ссылками.

<details><summary>Самопроверка</summary><p>Какое свойство отвечает за промежуток между flex-элементами?</p><p><strong>Ответ:</strong> Свойство <code>gap</code>.</p></details>
:::
