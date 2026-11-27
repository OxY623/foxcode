---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/typescript-api-data.html"
seoTitle: "Проверка внешних данных TypeScript — Frontend с нуля | Лисий код"
title: "Проверка внешних данных"
lead: "Не доверяй форме ответа только потому, что интерфейс TypeScript выглядит правильным."
description: "Обрабатывай JSON и API-данные как unknown и проверяй их форму во время выполнения."
trackId: "frontend-from-zero"
lessonId: "typescript-api-data"
moduleId: "typescript"
moduleOrder: 4
lessonOrder: 7
duration: 18
diagram: "course-typescript-contract.svg"
diagramAlt: "Неизвестные данные описываются типами и проверяются до использования в приложении."
diagramCaption: "Типы проверяются компилятором; содержимое сети проверяется во время выполнения."
---
::: lesson-section
## Тип не проверяет JSON во время выполнения

Ответ от сервера приходит как данные, а не как доказательство корректности интерфейса. Тип `unknown` заставляет проверить значение перед обращением к полям. `any` отключает эту защиту и распространяет неопределённость дальше.

```
function isTrack(value: unknown): value is { title: string } {
  return typeof value === "object"
    && value !== null
    && "title" in value
    && typeof value.title === "string";
}
```
:::

::: lesson-section
## Проверяй на границе системы

Проверка формы данных нужна там, где приложение принимает значения извне: API, локальное хранилище, URL или пользовательский ввод. После успешной проверки передавай их в остальное приложение с понятным типом.
:::

::: lesson-exercise
## Практика

Напиши type guard для объекта трека: проверь название и массив модулей. Проверь функцию на валидном объекте, строке и объекте с неверным полем.

<details><summary>Самопроверка</summary><p>Гарантирует ли TypeScript, что сервер прислал именно данные, описанные интерфейсом?</p><p><strong>Ответ:</strong> Нет. Интерфейсы удаляются при компиляции; ответ нужно проверять во время выполнения.</p></details>
:::
