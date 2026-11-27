---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/react-setup.html"
seoTitle: "Настройка React-проекта — Frontend с нуля | Лисий код"
title: "Настройка React-проекта"
lead: "Подготовь инструменты, запусти приложение и найди файлы, отвечающие за его работу."
description: "Создай React-проект с Vite, запусти dev-сервер и изучи структуру исходников."
trackId: "frontend-from-zero"
lessonId: "react-setup"
moduleId: "react"
moduleOrder: 5
lessonOrder: 1
duration: 20
diagram: "course-react-tree.svg"
diagramAlt: "Приложение состоит из вложенных компонентов, которые получают свойства и отображают состояние."
diagramCaption: "Сборщик преобразует исходники и обновляет приложение во время разработки."
---
::: lesson-section
## Начни с готовой конфигурации

React-проект использует Node.js и менеджер пакетов. Vite создаёт dev-сервер и сборку; HTML содержит корневой элемент, а JavaScript монтирует в него приложение. Используй поддерживаемые версии инструментов и следуй инструкции установки проекта.

```
npm create vite@latest learning-catalog -- --template react
cd learning-catalog
npm install
npm run dev
```
:::

::: lesson-section
## Различай разработку и публикацию

Dev-сервер помогает быстро видеть изменения. Production-сборка — готовые статические файлы для размещения. Не коммить папку зависимостей: зависимости восстанавливаются по manifest и lock-файлу.
:::

::: lesson-exercise
## Практика

Создай проект, запусти локальный сервер, измени заголовок и найди связь между \`index.html\`, точкой входа JavaScript и корневым React-компонентом.

<details><summary>Самопроверка</summary><p>Почему нельзя открыть исходный JSX-файл напрямую в браузере?</p><p><strong>Ответ:</strong> JSX нужно преобразовать в JavaScript. Инструмент разработки выполняет это преобразование и собирает приложение.</p></details>
:::
