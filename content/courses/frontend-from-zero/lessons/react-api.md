---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/react-api.html"
seoTitle: "Запрос данных из API в React — Frontend с нуля | Лисий код"
title: "Запрос данных из API в React"
lead: "Получи данные, проверь ответ и покажи пользователю понятное состояние запроса."
description: "Научи React-компонент загружать данные из API и показывать состояния ожидания, ошибки и результата."
trackId: "frontend-from-zero"
lessonId: "react-api"
moduleId: "react"
moduleOrder: 5
lessonOrder: 7
duration: 20
diagram: "course-react-tree.svg"
diagramAlt: "Приложение состоит из вложенных компонентов, которые получают свойства и отображают состояние."
diagramCaption: "Компоненты делят интерфейс на понятные части и получают данные через свойства."
---
::: lesson-section
## Ожидание, успех и ошибка

Запрос к серверу — побочное действие, поэтому его запускают внутри `useEffect`. Сохраняй данные и статус отдельно. Проверяй `response.ok`: сетевой запрос может завершиться успешно, но вернуть ошибочный HTTP-статус.

```
useEffect(() => {
  fetch("/api/modules")
    .then((response) => {
      if (!response.ok) throw new Error("Request failed");
      return response.json();
    })
    .then(setModules)
    .catch(() => setStatus("error"));
}, []);
```

Адрес `/api/modules` — пример. Для реального приложения потребуется существующий API.
:::

::: lesson-exercise
## Практика

Добавь в список модулей состояния «Загрузка…», сообщение об ошибке и список полученных названий.

<details><summary>Самопроверка</summary><p>Зачем перед чтением JSON проверять <code>response.ok</code>?</p><p><strong>Ответ:</strong> Чтобы обработать HTTP-ошибку отдельно от корректного ответа.</p></details>
:::
