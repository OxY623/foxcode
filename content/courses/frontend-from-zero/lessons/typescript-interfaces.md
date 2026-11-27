---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/typescript-interfaces.html"
seoTitle: "Интерфейсы TypeScript — Frontend с нуля | Лисий код"
title: "Интерфейсы TypeScript"
lead: "Опиши ожидаемую форму объекта и получи проверку его полей."
description: "Научись описывать структуру объектов интерфейсами TypeScript на примере учебного модуля."
trackId: "frontend-from-zero"
lessonId: "typescript-interfaces"
moduleId: "typescript"
moduleOrder: 4
lessonOrder: 4
duration: 15
diagram: "course-typescript-contract.svg"
diagramAlt: "Неизвестные данные описываются типами и проверяются до использования в приложении."
diagramCaption: "Типы помогают договориться о форме данных, но не заменяют проверки во время выполнения."
---
::: lesson-section
## Форма данных

Интерфейс задаёт имена и типы полей объекта. По умолчанию поля обязательны; знак вопроса делает поле необязательным. TypeScript проверяет, что объект соответствует объявленной форме.

```
interface LearningModule {
  title: string;
  lessonsCount: number;
  isPublished: boolean;
  description?: string;
}

const firstModule: LearningModule = {
  title: "HTML",
  lessonsCount: 3,
  isPublished: true,
};
```
:::

::: lesson-exercise
## Практика

Создай интерфейс проекта с названием, ссылкой и необязательным описанием. Объяви объект, который ему соответствует.

<details><summary>Самопроверка</summary><p>Что произойдёт, если забыть обязательное поле?</p><p><strong>Ответ:</strong> Проверка типов покажет ошибку соответствия интерфейсу.</p></details>
:::
