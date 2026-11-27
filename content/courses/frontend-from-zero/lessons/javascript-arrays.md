---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/javascript-arrays.html"
seoTitle: "Массивы JavaScript — Frontend с нуля | Лисий код"
title: "Массивы JavaScript"
lead: "Собирай связанные значения в упорядоченный список."
description: "Разберись с массивами JavaScript, методом push и свойством length на примере списка задач."
trackId: "frontend-from-zero"
lessonId: "javascript-arrays"
moduleId: "javascript"
moduleOrder: 3
lessonOrder: 4
duration: 15
diagram: "course-javascript-flow.svg"
diagramAlt: "Данные обрабатываются функциями и условиями; событие пользователя запускает обновление DOM, а API возвращает данные асинхронно."
diagramCaption: "Интерактивность связывает данные с действием пользователя и обновлением интерфейса."
---
::: lesson-section
## Добавление элементов и длина

Массив хранит значения по порядку. Метод `push()` добавляет элемент в конец, а свойство `length` сообщает количество элементов.

```
const modules = ["HTML", "CSS", "JavaScript"];
modules.push("TypeScript");

console.log(modules.length); // 4
```

Массив, объявленный через `const`, можно изменять; нельзя только переназначить переменную на другой массив.
:::

::: lesson-exercise
## Практика

Создай массив навыков и добавь в него React. Выведи каждый элемент в консоль и проверь длину списка.

<details><summary>Самопроверка</summary><p>Как добавить значение в конец массива?</p><p><strong>Ответ:</strong> Вызвать <code>push(value)</code>.</p></details>
:::
