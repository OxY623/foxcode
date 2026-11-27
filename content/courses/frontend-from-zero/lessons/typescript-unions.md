---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/typescript-unions.html"
seoTitle: "Union-типы и сужение — Frontend с нуля | Лисий код"
title: "Union-типы и сужение"
lead: "Опиши несколько допустимых вариантов значения и проверяй его перед использованием."
description: "Описывай union-типы и сужай варианты через проверки, чтобы безопасно читать свойства."
trackId: "frontend-from-zero"
lessonId: "typescript-unions"
moduleId: "typescript"
moduleOrder: 4
lessonOrder: 3
duration: 18
diagram: "course-typescript-contract.svg"
diagramAlt: "Неизвестные данные описываются типами и проверяются до использования в приложении."
diagramCaption: "Сужение показывает TypeScript, какой вариант значения проверен в каждой ветке."
---
::: lesson-section
## Объедини допустимые типы

Union `string | number` разрешает оба типа. Пока не проверен конкретный вариант, можно использовать только операции, доступные всем участникам union. Сужение через `typeof`, проверку значения или поле-дискриминатор уточняет тип внутри ветки.

```
type RequestState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function getMessage(state: RequestState) {
  if (state.status === "error") return state.message;
  if (state.status === "success") return state.data.length;
  return "Загрузка…";
}
```
:::

::: lesson-section
## Моделируй состояния, а не случайные комбинации

Дискриминируемый union не позволяет одновременно иметь статус ошибки и отсутствующие данные без причины. Это полезно для загрузки, формы и результата теста.
:::

::: lesson-exercise
## Практика

Опиши три состояния ответа каталога и обработай их в функции, которая возвращает заголовок сообщения.

<details><summary>Самопроверка</summary><p>Почему нельзя читать <code>state.data</code> для любого состояния?</p><p><strong>Ответ:</strong> Поле есть только у варианта <code>success</code>. Сначала проверь дискриминатор <code>status</code>, затем используй соответствующие поля.</p></details>
:::
