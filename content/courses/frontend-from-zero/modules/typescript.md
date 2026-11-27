---
layout: "layouts/module.njk"
permalink: "/pages/modules/typescript.html"
seoTitle: "Модуль TypeScript — Frontend с нуля | Лисий код"
title: "TypeScript"
description: "Опиши контракт каталога, сужай неизвестные значения и проверяй корректность кода до запуска."
trackId: "frontend-from-zero"
moduleId: "typescript"
moduleOrder: 4
outcome: "Ты сможешь описать структуру учебных данных и написать обобщённую функцию для списков."
diagram: "course-typescript-contract.svg"
diagramAlt: "Неизвестные данные проходят через контракт типов и проверку перед использованием приложением"
diagramCaption: "Типы помогают договориться о форме данных, но не заменяют проверки во время выполнения."
quiz:
  - prompt: "1. Какой тип используют для числа?"
    correct: "b"
    explanation: "Тип number используют для числовых значений."
    options:
      - value: "a"
        text: "text"
      - value: "b"
        text: "number"
      - value: "c"
        text: "numeric"
  - prompt: "2. Для чего нужен интерфейс?"
    correct: "a"
    explanation: "Интерфейс описывает поля объекта и их типы."
    options:
      - value: "a"
        text: "Чтобы описать структуру объекта"
      - value: "b"
        text: "Чтобы запустить браузер"
      - value: "c"
        text: "Чтобы добавить CSS-селектор"
  - prompt: "3. Что обозначает T в обобщённой функции?"
    correct: "c"
    explanation: "Параметр T связывает тип входных данных с типом результата."
    options:
      - value: "a"
        text: "Только текстовый тип"
      - value: "b"
        text: "Название HTML-тега"
      - value: "c"
        text: "Параметр типа, который определяется при использовании"
---
::: lesson-exercise
## Практика: данные учебного приложения

Опиши тип учебного модуля и напиши обобщённую функцию, которая возвращает первый элемент списка либо `undefined`, если список пуст.

### Критерии готовности

*   Интерфейс описывает название и число уроков.
*   Функция принимает массив разных типов.
*   Тип результата учитывает пустой список.
*   Пример проверен на числах и строках.

<details><summary>Подсказка</summary><p>Используй параметр типа <code>&lt;T&gt;</code> для входного массива и результата.</p></details>

<details><summary>Вариант решения</summary><pre><code>interface LearningModule {
  title: string;
  lessonsCount: number;
}

function firstItem&lt;T&gt;(items: T[]): T | undefined {
  return items[0];
}

const firstModule = firstItem&lt;LearningModule&gt;([
  { title: "HTML", lessonsCount: 3 },
]);</code></pre></details>
:::
