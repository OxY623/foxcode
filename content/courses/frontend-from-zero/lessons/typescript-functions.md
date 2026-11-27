---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/typescript-functions.html"
seoTitle: "Типизация функций TypeScript — Frontend с нуля | Лисий код"
title: "Типизация функций"
lead: "Сделай контракт функции понятным до её вызова: что она принимает и что возвращает."
description: "Типизируй параметры, возвращаемые значения и callback-функции в TypeScript."
trackId: "frontend-from-zero"
lessonId: "typescript-functions"
moduleId: "typescript"
moduleOrder: 4
lessonOrder: 5
duration: 15
diagram: "course-typescript-contract.svg"
diagramAlt: "Неизвестные данные описываются типами и проверяются до использования в приложении."
diagramCaption: "Явный тип функции описывает контракт между вызывающим кодом и реализацией."
---
::: lesson-section
## Укажи результат каждого пути

TypeScript часто выводит тип результата автоматически. Явная аннотация полезна на границах API и публичных функций. Если функция не возвращает значение, используй `void`. Необязательные параметры помечай осознанно и проверяй перед использованием.

```
type Lesson = { title: string; completed: boolean };
type LessonFilter = (lesson: Lesson) => boolean;

function findLessons(
  lessons: Lesson[],
  predicate: LessonFilter,
): Lesson[] {
  return lessons.filter(predicate);
}
```
:::

::: lesson-section
## Типизируй callback

Функция обратного вызова тоже имеет входные и выходные типы. Явный контракт помогает передавать её в `filter`, обработчик события или отдельный модуль без потери понимания.
:::

::: lesson-exercise
## Практика

Напиши функцию, которая принимает список уроков и строку поиска, а возвращает совпавшие уроки. Отдельно типизируй функцию-предикат.

<details><summary>Самопроверка</summary><p>Что произойдёт, если один из путей функции не вернёт значение, хотя указан результат <code>string</code>?</p><p><strong>Ответ:</strong> Компилятор сообщит, что путь выполнения возвращает несовместимый тип или не возвращает значение.</p></details>
:::
