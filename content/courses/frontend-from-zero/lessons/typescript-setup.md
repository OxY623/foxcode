---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/typescript-setup.html"
seoTitle: "Настройка TypeScript-проекта — Frontend с нуля | Лисий код"
title: "Запуск TypeScript-проекта"
lead: "Настрой компилятор и отдели проверку типов от выполнения JavaScript-кода."
description: "Настрой TypeScript, запусти проверку компилятором и прочитай первую ошибку типов."
trackId: "frontend-from-zero"
lessonId: "typescript-setup"
moduleId: "typescript"
moduleOrder: 4
lessonOrder: 1
duration: 15
diagram: "course-typescript-contract.svg"
diagramAlt: "Неизвестные данные описываются типами и проверяются до использования в приложении."
diagramCaption: "TypeScript проверяет исходный код и помогает обнаружить несоответствия до запуска."
---
::: lesson-section
## TypeScript компилируется в JavaScript

Браузер выполняет JavaScript, а не TypeScript-файл напрямую. Компилятор проверяет типы и преобразует исходный код в JavaScript. Сообщение компилятора — подсказка о конкретном несоответствии, а не повод отключить проверку.

```
npm install --save-dev typescript
npx tsc --init
npx tsc --noEmit
```
:::

::: lesson-section
## Включи строгую проверку

Файл `tsconfig.json` хранит параметры проекта. Режим `strict` включает дополнительные проверки. В начале полезно читать сообщение целиком: какой файл и строка указаны, какой тип ожидался и какое значение передано.

В этом курсе примеры можно проверять в отдельной учебной папке; основной сайт остаётся статическим HTML/CSS/JavaScript-проектом.
:::

::: lesson-exercise
## Практика

Создай проект TypeScript, проверь один файл через компилятор и намеренно передай строку функции, ожидающей число. Исправь ошибку без отключения strict mode.

<details><summary>Самопроверка</summary><p>Может ли браузер загрузить файл <code>.ts</code> как обычный JavaScript без этапа сборки?</p><p><strong>Ответ:</strong> Нет. TypeScript нужно преобразовать в JavaScript или использовать инструмент разработки, который выполняет это преобразование.</p></details>
:::
