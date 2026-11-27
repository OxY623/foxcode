---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/css-grid.html"
seoTitle: "CSS Grid — Frontend с нуля | Лисий код"
title: "CSS Grid"
lead: "Строй сетку из строк и столбцов, которая подстраивается под доступное пространство."
description: "Изучи CSS Grid и создай адаптивную сетку карточек проектов без горизонтальной прокрутки."
trackId: "frontend-from-zero"
lessonId: "css-grid"
moduleId: "css"
moduleOrder: 2
lessonOrder: 5
duration: 15
diagram: "course-css-layout.svg"
diagramAlt: "Flexbox выравнивает элементы в одном направлении, а Grid задаёт ряды и столбцы для карточек."
diagramCaption: "Flexbox и Grid решают разные задачи раскладки и работают вместе."
---
::: lesson-section
## Двумерная раскладка

Grid подходит для карточек и крупных областей страницы. Контейнер задаёт столбцы через `grid-template-columns`, строки можно формировать автоматически, а `gap` задаёт промежутки.

```
.project-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}
```

Функция `minmax()` задаёт минимальный и максимальный размер дорожки. В сочетании с `auto-fit` сетка сама размещает подходящее число карточек.
:::

::: lesson-exercise
## Практика

Размести карточки проектов в сетке и проверь, что на узком экране они становятся в одну колонку.

<details><summary>Самопроверка</summary><p>Какое свойство включает Grid-контейнер?</p><p><strong>Ответ:</strong> <code>display: grid</code>.</p></details>
:::
