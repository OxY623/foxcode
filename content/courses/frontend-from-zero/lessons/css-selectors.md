---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/css-selectors.html"
seoTitle: "CSS-селекторы и каскад — Frontend с нуля | Лисий код"
title: "CSS-селекторы и каскад"
lead: "Выбирай нужные элементы и задавай им визуальные свойства."
description: "Изучи CSS-селекторы, классы и каскад. Урок по оформлению элементов в треке Frontend с нуля."
trackId: "frontend-from-zero"
lessonId: "css-selectors"
moduleId: "css"
moduleOrder: 2
lessonOrder: 1
duration: 12
diagram: "course-css-layout.svg"
diagramAlt: "Flexbox выравнивает элементы в одном направлении, а Grid задаёт ряды и столбцы для карточек."
diagramCaption: "Flexbox и Grid решают разные задачи раскладки и работают вместе."
---
::: lesson-section
## Правило CSS

Селектор определяет, к каким элементам применится правило. Внутри фигурных скобок задают свойства и значения. Селектор по тегу выбирает все такие элементы, а класс помогает оформить несколько конкретных блоков.

```
h1 {
  color: #fb5302;
}

.intro {
  line-height: 1.6;
}

#projects {
  padding-block: 2rem;
}
```

### Каскад и переопределение

Если несколько правил подходят одному элементу, браузер учитывает источник, специфичность и порядок правил. Начинай с простых селекторов и не добавляй идентификаторы для обычного оформления.
:::

::: lesson-exercise
## Практика

Добавь класс `project-card` карточкам и задай им рамку, внутренний отступ и читаемую высоту строки.

<details><summary>Самопроверка</summary><p>Как записывают селектор класса?</p><p><strong>Ответ:</strong> С точкой перед именем, например <code>.project-card</code>.</p></details>
:::
