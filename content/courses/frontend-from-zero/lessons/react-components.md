---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/react-components.html"
seoTitle: "Компоненты React — Frontend с нуля | Лисий код"
title: "Компоненты React"
lead: "Собирай интерфейс из самостоятельных частей и передавай им данные через свойства."
description: "Создавай React-компоненты и передавай им данные через свойства на примере карточек модулей."
trackId: "frontend-from-zero"
lessonId: "react-components"
moduleId: "react"
moduleOrder: 5
lessonOrder: 2
duration: 15
diagram: "course-react-tree.svg"
diagramAlt: "Приложение состоит из вложенных компонентов, которые получают свойства и отображают состояние."
diagramCaption: "Компоненты делят интерфейс на понятные части и получают данные через свойства."
---
::: lesson-section
## Компонент как функция

Компонент — функция, которая возвращает описание части интерфейса. Название компонента начинается с заглавной буквы. Свойства позволяют использовать один компонент с разными данными.

```
function ModuleCard({ title }) {
  return <article><h2>{title}</h2></article>;
}

function ModuleList({ modules }) {
  return modules.map((module) => (
    <ModuleCard key={module.title} title={module.title} />
  ));
}
```

При выводе элементов массива добавляй каждому элементу стабильный ключ, чтобы React мог отслеживать изменения списка.
:::

::: lesson-exercise
## Практика

Создай компонент карточки проекта с заголовком и описанием, затем выведи несколько карточек из массива.

<details><summary>Самопроверка</summary><p>Как передать данные внутрь компонента?</p><p><strong>Ответ:</strong> Через свойства (props).</p></details>
:::
