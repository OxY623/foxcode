---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/html-document.html"
seoTitle: "Структура HTML-документа — Frontend с нуля | Лисий код"
title: "Структура HTML-документа"
lead: "Разберись, как браузер получает язык страницы, её настройки и содержимое."
description: "Изучи структуру HTML-документа: doctype, html, head и body. Первый урок трека Frontend с нуля."
trackId: "frontend-from-zero"
lessonId: "html-document"
moduleId: "html"
moduleOrder: 1
lessonOrder: 1
duration: 10
diagram: "course-html-map.svg"
diagramAlt: "Документ состоит из настроек в head и видимой страницы в body, где main содержит основные разделы."
diagramCaption: "Семантическая структура помогает людям и браузерам понимать страницу."
---
::: lesson-section
## Цель урока

После урока ты сможешь создать минимальный HTML-файл и объяснить назначение основных частей документа.
:::

::: lesson-section
## Из чего состоит документ

Строка `<!doctype html>` сообщает браузеру, что используется современный HTML. Элемент `<html>` содержит всю страницу, а атрибут `lang` задаёт язык основного текста.

Внутри `<head>` находятся настройки и сведения о странице. В `<body>` располагается содержимое, которое видит пользователь.

```
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Моя первая страница</title>
  </head>
  <body>
    <h1>Привет, веб!</h1>
    <p>Это моя первая страница.</p>
  </body>
</html>
```
:::

::: lesson-exercise
## Практика

Создай файл `index.html` с русским языком документа, названием вкладки и приветственным заголовком.

<details><summary>Самопроверка</summary><p>В каком элементе находятся настройки страницы, а в каком — видимое содержимое?</p><p><strong>Ответ:</strong> Настройки находятся в <code>head</code>, а содержимое — в <code>body</code>.</p></details>
:::
