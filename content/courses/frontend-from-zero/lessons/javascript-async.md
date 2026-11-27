---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/javascript-async.html"
seoTitle: "Асинхронность и запросы JavaScript — Frontend с нуля | Лисий код"
title: "Асинхронность и запросы"
lead: "Получай данные, пока интерфейс остаётся отзывчивым, и обрабатывай разные результаты запроса."
description: "Используй async и await для запросов, проверяй HTTP-ответы и показывай ошибки."
trackId: "frontend-from-zero"
lessonId: "javascript-async"
moduleId: "javascript"
moduleOrder: 3
lessonOrder: 8
duration: 20
diagram: "course-javascript-flow.svg"
diagramAlt: "Данные обрабатываются функциями и условиями; событие пользователя запускает обновление DOM, а API возвращает данные асинхронно."
diagramCaption: "Пока идёт запрос, приложение может показать состояние загрузки."
---
::: lesson-section
## Запрос не возвращает готовые данные сразу

`fetch` возвращает Promise — объект будущего результата. В функции с `async` оператор `await` приостанавливает только эту функцию до завершения операции.

```
async function loadTracks() {
  const response = await fetch("/api/tracks");
  if (!response.ok) throw new Error("Не удалось загрузить каталог");
  return response.json();
}
```
:::

::: lesson-section
## Успешная сеть не гарантирует успешный HTTP-ответ

Проверяй `response.ok` до чтения JSON: статусы 404 и 500 не превращаются в rejected Promise автоматически. Оборачивай запрос в `try/catch` и отдельно показывай загрузку, успешный результат и ошибку.
:::

::: lesson-exercise
## Практика

Загрузи список треков из тестового JSON. Покажи индикатор загрузки, список при успехе и понятное сообщение при сетевой или HTTP-ошибке.

<details><summary>Самопроверка</summary><p>Почему при статусе 404 код внутри <code>try</code> может продолжить работу?</p><p><strong>Ответ:</strong> <code>fetch</code> считает HTTP-ответ полученным и не выбрасывает исключение только из-за статуса; его нужно проверить через <code>response.ok</code>.</p></details>
:::
