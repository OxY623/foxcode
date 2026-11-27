---
layout: "layouts/lesson.njk"
permalink: "/pages/lessons/css-interaction.html"
seoTitle: "Состояния и фокус CSS — Frontend с нуля | Лисий код"
title: "Состояния, фокус и переходы"
lead: "Покажи, на что можно нажать, и не теряй пользователя, который перемещается клавиатурой."
description: "Оформи состояния hover, focus и disabled без потери доступности для клавиатуры."
trackId: "frontend-from-zero"
lessonId: "css-interaction"
moduleId: "css"
moduleOrder: 2
lessonOrder: 7
duration: 12
diagram: "course-css-layout.svg"
diagramAlt: "Flexbox выравнивает элементы в одном направлении, а Grid задаёт ряды и столбцы для карточек."
diagramCaption: "У каждого интерактивного элемента есть обычное, активное и недоступное состояние."
---
::: lesson-section
## Не убирай обратную связь

Псевдоклассы `:hover`, `:focus-visible`, `:disabled` и `:checked` задают внешний вид по состоянию. Если меняешь цвет, проверь контраст и добавь ещё один различимый сигнал.

```
.button:hover { background: #8e3d25; }
.button:focus-visible {
  outline: 3px solid #315777;
  outline-offset: 3px;
}
.button:disabled { cursor: not-allowed; opacity: 0.6; }
```
:::

::: lesson-section
## Анимация должна помогать

Короткий переход делает смену состояния заметной, но не должен задерживать действие. Уважай настройку пользователя `prefers-reduced-motion`, отключая необязательные движения.
:::

::: lesson-exercise
## Практика

Оформи обычную, hover-, focus-visible- и disabled-кнопки. Пройди форму клавишей Tab и проверь, что фокус отчётливо виден.

<details><summary>Самопроверка</summary><p>Можно ли показывать выбранное состояние только изменением цвета?</p><p><strong>Ответ:</strong> Не всегда. Добавь текст, форму, рамку или другой сигнал, чтобы состояние не зависело только от различения цвета.</p></details>
:::
