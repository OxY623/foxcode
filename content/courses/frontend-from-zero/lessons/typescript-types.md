---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/typescript-types.html"
seoTitle: "Типы TypeScript — Frontend с нуля | Лисий код"
title: "Типы данных TypeScript"
lead: "Опиши, какие значения программа ожидает получить и вернуть."
description: "Изучи базовые типы TypeScript и типизацию параметров и результата функции."
trackId: "frontend-from-zero"
lessonId: "typescript-types"
moduleId: "typescript"
moduleOrder: 4
lessonOrder: 2
duration: 15
diagram: "course-typescript-contract.svg"
diagramAlt: "Неизвестные данные описываются типами и проверяются до использования в приложении."
diagramCaption: "Типы помогают договориться о форме данных, но не заменяют проверки во время выполнения."
---
::: lesson-section
## Проверка типов до запуска

TypeScript добавляет к JavaScript статическую проверку типов. Типы `string`, `number` и `boolean` обозначают строки, числа и логические значения. Редактор может обнаружить несоответствие ещё до запуска приложения.

```
const title: string = "HTML";
let lessonsCount: number = 3;
const isPublished: boolean = true;

function getLabel(name: string): string {
  return `Модуль: ${name}`;
}
```

Тип часто выводится автоматически. Указывай его явно там, где это улучшает понятность или задаёт контракт.
:::

::: lesson-exercise
## Практика

Типизируй переменные с названием курса, числом уроков и признаком публикации.

<details><summary>Самопроверка</summary><p>Какой тип соответствует целому числу?</p><p><strong>Ответ:</strong> <code>number</code>.</p></details>
:::
