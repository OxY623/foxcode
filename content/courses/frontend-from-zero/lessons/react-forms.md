---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/react-forms.html"
seoTitle: "Формы и события React — Frontend с нуля | Лисий код"
title: "События и управляемые формы"
lead: "Храни значение поля в состоянии компонента и показывай результат поиска без перезагрузки."
description: "Создай управляемую форму React и связывай пользовательский ввод с состоянием."
trackId: "frontend-from-zero"
lessonId: "react-forms"
moduleId: "react"
moduleOrder: 5
lessonOrder: 5
duration: 18
diagram: "course-react-tree.svg"
diagramAlt: "Приложение состоит из вложенных компонентов, которые получают свойства и отображают состояние."
diagramCaption: "Событие меняет состояние, а React отображает обновлённое значение."
---
::: lesson-section
## Свяжи поле и состояние

У управляемого поля значение задаётся через `value`, а обработчик `onChange` обновляет его. Для отправки формы используй `onSubmit` и проверяй введённые данные до изменения списка.

```
const [query, setQuery] = useState("");

<form onSubmit={handleSearch}>
  <label htmlFor="query">Поиск уроков</label>
  <input
    id="query"
    value={query}
    onChange={(event) => setQuery(event.target.value)}
  />
  <button type="submit">Найти</button>
</form>
```
:::

::: lesson-section
## Дай обратную связь

Сохраняй текст ошибки рядом с полем, объясняй, как исправить ввод, и не полагайся только на цвет. Используй семантический label и подходящий тип HTML-поля.
:::

::: lesson-exercise
## Практика

Собери управляемую форму поиска по названию урока. Покажи число результатов и сообщение, если совпадений нет.

<details><summary>Самопроверка</summary><p>Почему поле с <code>value</code> должно иметь обновляющий его обработчик?</p><p><strong>Ответ:</strong> Без изменения состояния значение останется постоянным, и пользователь не сможет редактировать управляемое поле.</p></details>
:::
