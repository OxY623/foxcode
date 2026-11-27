---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/typescript-generics.html"
seoTitle: "Дженерики TypeScript — Frontend с нуля | Лисий код"
title: "Дженерики TypeScript"
lead: "Создавай общие функции без потери точного типа входных данных."
description: "Познакомься с дженериками TypeScript и сохрани связь между входным и возвращаемым типом."
trackId: "frontend-from-zero"
lessonId: "typescript-generics"
moduleId: "typescript"
moduleOrder: 4
lessonOrder: 6
duration: 18
diagram: "course-typescript-contract.svg"
diagramAlt: "Неизвестные данные описываются типами и проверяются до использования в приложении."
diagramCaption: "Типы помогают договориться о форме данных, но не заменяют проверки во время выполнения."
---
::: lesson-section
## Параметр типа

Дженерик — параметр типа, который определяется при использовании. В примере `T` связывает тип элемента массива с типом результата функции.

```
function firstItem<T>(items: T[]): T | undefined {
  return items[0];
}

const firstNumber = firstItem([10, 20, 30]);
const firstTitle = firstItem(["HTML", "CSS"]);
```

Функция работает с разными списками, а результат сохраняет их конкретный тип. Для пустого массива результат может быть `undefined`.
:::

::: lesson-exercise
## Практика

Напиши обобщённую функцию, которая возвращает последний элемент списка или `undefined`.

<details><summary>Самопроверка</summary><p>Что позволяет сохранить параметр типа <code>T</code>?</p><p><strong>Ответ:</strong> Связь между типом переданных данных и типом результата.</p></details>
:::
