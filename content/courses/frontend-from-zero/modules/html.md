---
layout: "layouts/module.njk"
permalink: "/pages/modules/html.html"
seoTitle: "Модуль HTML — Frontend с нуля | Лисий код"
title: "HTML"
description: "Создай доступный каркас каталога: от первого документа до формы и связанных страниц."
trackId: "frontend-from-zero"
moduleId: "html"
moduleOrder: 1
outcome: "Ты сможешь сверстать одностраничное портфолио с заголовками, навигацией, разделами и списками."
diagram: "course-html-map.svg"
diagramAlt: "Схема HTML-документа: настройки head и содержимое body с основным блоком main"
diagramCaption: "Семантическая структура помогает людям и браузерам понимать страницу."
quiz:
  - prompt: "1. За что отвечает HTML?"
    correct: "a"
    explanation: "HTML задаёт структуру и смысл содержимого страницы."
    options:
      - value: "a"
        text: "За структуру и смысл содержимого"
      - value: "b"
        text: "За цвета и расположение элементов"
      - value: "c"
        text: "За хранение файлов на сервере"
  - prompt: "2. Зачем изображению нужен атрибут alt?"
    correct: "b"
    explanation: "Атрибут alt задаёт текстовую альтернативу изображению."
    options:
      - value: "a"
        text: "Чтобы задать ширину изображения"
      - value: "b"
        text: "Чтобы описать его тем, кто не видит изображение"
      - value: "c"
        text: "Чтобы превратить его в ссылку"
  - prompt: "3. Какой тег обозначает основное содержимое страницы?"
    correct: "c"
    explanation: "Элемент main обозначает основное содержимое страницы."
    options:
      - value: "a"
        text: "<aside>"
      - value: "b"
        text: "<footer>"
      - value: "c"
        text: "<main>"
---
::: lesson-exercise
## Практика: страница-портфолио

Сверстай портфолио с шапкой, меню, разделом «Обо мне», списком навыков, проектами и подвалом.

### Критерии готовности

*   Задан русский язык документа и заголовок вкладки.
*   Есть один главный заголовок и основной блок содержимого.
*   Ссылки меню ведут к существующим разделам.
*   Элементы вложены корректно, изображения имеют описание.

<details><summary>Подсказка</summary><p>Начни с каркаса документа. Ссылки меню укажи на идентификаторы разделов, например <code>href="#projects"</code> и <code>id="projects"</code>.</p></details>

<details><summary>Вариант решения</summary><pre><code>&lt;header&gt;
  &lt;nav aria-label="Основная навигация"&gt;
    &lt;a href="#about"&gt;Обо мне&lt;/a&gt;
    &lt;a href="#skills"&gt;Навыки&lt;/a&gt;
    &lt;a href="#projects"&gt;Проекты&lt;/a&gt;
  &lt;/nav&gt;
&lt;/header&gt;
&lt;main&gt;
  &lt;h1&gt;Моё портфолио&lt;/h1&gt;
  &lt;section id="about"&gt;&lt;h2&gt;Обо мне&lt;/h2&gt;&lt;p&gt;Я изучаю веб-разработку.&lt;/p&gt;&lt;/section&gt;
  &lt;section id="skills"&gt;&lt;h2&gt;Навыки&lt;/h2&gt;&lt;ul&gt;&lt;li&gt;HTML&lt;/li&gt;&lt;li&gt;CSS&lt;/li&gt;&lt;/ul&gt;&lt;/section&gt;
  &lt;section id="projects"&gt;&lt;h2&gt;Проекты&lt;/h2&gt;&lt;ul&gt;&lt;li&gt;Учебный сайт&lt;/li&gt;&lt;/ul&gt;&lt;/section&gt;
&lt;/main&gt;
&lt;footer&gt;Портфолио начинающего разработчика&lt;/footer&gt;</code></pre></details>
:::
