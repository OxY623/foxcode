---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/react-hooks.html"
seoTitle: "Состояние и хуки React — Frontend с нуля | Лисий код"
title: "Состояние и хуки React"
lead: "Храни данные компонента и запускай действия в нужный момент его жизненного цикла."
description: "Изучи useState и useEffect в React: состояние компонента и запуск побочных действий."
trackId: "frontend-from-zero"
lessonId: "react-hooks"
moduleId: "react"
moduleOrder: 5
lessonOrder: 4
duration: 18
diagram: "course-react-tree.svg"
diagramAlt: "Приложение состоит из вложенных компонентов, которые получают свойства и отображают состояние."
diagramCaption: "Компоненты делят интерфейс на понятные части и получают данные через свойства."
---
::: lesson-section
## useState и useEffect

`useState` возвращает текущее значение и функцию для его обновления. При вызове функции React повторно отрисовывает компонент. `useEffect` запускает побочное действие после отображения; массив зависимостей определяет, когда эффект повторится.

```
const [count, setCount] = useState(0);

return (
  <button onClick={() => setCount(count + 1)}>
    Счётчик: {count}
  </button>
);
```

Хуки вызывают на верхнем уровне компонента, а не внутри условий или циклов.
:::

::: lesson-exercise
## Практика

Добавь компонент счётчика с кнопками увеличения и уменьшения числа.

<details><summary>Самопроверка</summary><p>Как обновить значение состояния?</p><p><strong>Ответ:</strong> Вызвать функцию обновления, которую возвращает <code>useState</code>.</p></details>
:::
