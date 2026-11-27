---
layout: "layouts/module.njk"
permalink: "/pages/modules/javascript.html"
seoTitle: "Модуль JavaScript — Frontend с нуля | Лисий код"
title: "JavaScript"
description: "Добавь поведение к каталогу: управляй данными, реагируй на события и загружай информацию."
trackId: "frontend-from-zero"
moduleId: "javascript"
moduleOrder: 3
outcome: "Ты сможешь написать небольшую логику для списка задач и проверить её в консоли браузера."
diagram: "course-javascript-flow.svg"
diagramAlt: "Поток JavaScript: данные, условия, функции, события пользователя, DOM и API"
diagramCaption: "Интерактивность связывает данные с действием пользователя и обновлением интерфейса."
quiz:
  - prompt: "1. Что верно для переменной const?"
    correct: "a"
    explanation: "Переменную const нельзя переназначить, но содержимое массива или объекта можно менять."
    options:
      - value: "a"
        text: "Её нельзя переназначить, но объект внутри можно изменить"
      - value: "b"
        text: "Её значение автоматически увеличивается"
      - value: "c"
        text: "Её можно объявить только внутри массива"
  - prompt: "2. Как добавить элемент в конец массива?"
    correct: "c"
    explanation: "Метод push добавляет элемент в конец массива."
    options:
      - value: "a"
        text: "array.length()"
      - value: "b"
        text: "array.add()"
      - value: "c"
        text: "array.push(value)"
  - prompt: "3. Как функция возвращает результат?"
    correct: "b"
    explanation: "return возвращает значение из функции в место её вызова."
    options:
      - value: "a"
        text: "С помощью console.log"
      - value: "b"
        text: "С помощью return"
      - value: "c"
        text: "С помощью let"
---
::: lesson-exercise
## Практика: список задач

Создай список задач. Напиши функцию добавления непустой задачи и функцию подсчёта количества задач.

### Критерии готовности

*   Задачи хранятся в массиве.
*   Добавленная задача имеет название и состояние выполнения.
*   Пустые названия не добавляются.
*   Отдельная функция возвращает актуальное количество задач.

<details><summary>Подсказка</summary><p>Используй <code>trim()</code>, <code>push()</code> и свойство <code>length</code>.</p></details>

<details><summary>Вариант решения</summary><pre><code>const tasks = [];

function addTask(title) {
  const cleanTitle = title.trim();
  if (!cleanTitle) return false;
  tasks.push({ title: cleanTitle, completed: false });
  return true;
}

function countTasks() {
  return tasks.length;
}</code></pre></details>
:::
