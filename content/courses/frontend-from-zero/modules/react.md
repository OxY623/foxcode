---
layout: "layouts/module.njk"
permalink: "/pages/modules/react.html"
seoTitle: "Модуль React — Frontend с нуля | Лисий код"
title: "React"
description: "Собери каталог как приложение: компоненты, управляемое состояние, API и отдельные маршруты."
trackId: "frontend-from-zero"
moduleId: "react"
moduleOrder: 5
outcome: "Ты сможешь собрать каталог модулей из компонентов и показать состояния загрузки, ошибки и результата."
diagram: "course-react-tree.svg"
diagramAlt: "Дерево React-приложения с App, SearchForm, ModuleList и повторяемыми ModuleCard"
diagramCaption: "Компоненты делят интерфейс на понятные части и получают данные через свойства."
quiz:
  - prompt: "1. Что такое React-компонент?"
    correct: "c"
    explanation: "React-компонент описывает часть интерфейса и может повторно использоваться."
    options:
      - value: "a"
        text: "Файл со стилями страницы"
      - value: "b"
        text: "Запрос к базе данных"
      - value: "c"
        text: "Функция, возвращающая часть интерфейса"
  - prompt: "2. Для чего нужен useState?"
    correct: "b"
    explanation: "useState позволяет хранить и обновлять состояние компонента."
    options:
      - value: "a"
        text: "Для добавления внешней таблицы стилей"
      - value: "b"
        text: "Для хранения состояния компонента"
      - value: "c"
        text: "Для создания HTML-документа"
  - prompt: "3. Для чего обычно используют useEffect?"
    correct: "a"
    explanation: "useEffect подходит для побочных действий, например запроса данных."
    options:
      - value: "a"
        text: "Для побочных действий, например запроса данных"
      - value: "b"
        text: "Для объявления CSS-класса"
      - value: "c"
        text: "Для переименования HTML-тегов"
---
::: lesson-exercise
## Практика: каталог модулей

Собери каталог из компонентов. Добавь загрузку данных из API и покажи ожидание, ошибку и готовый список.

### Критерии готовности

*   Карточка и список вынесены в отдельные компоненты.
*   Список строится из массива и использует уникальные ключи.
*   Запрос выполняется через `useEffect`, состояние хранится в хуке.
*   Отображаются загрузка, ошибка и данные.

<details><summary>Подсказка</summary><p>Храни список и статус отдельно. Перед чтением ответа проверь <code>response.ok</code>.</p></details>

<details><summary>Вариант решения</summary><pre><code>function ModuleList() {
  const [modules, setModules] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() =&gt; {
    fetch("/api/modules")
      .then((response) =&gt; {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((data) =&gt; {
        setModules(data);
        setStatus("ready");
      })
      .catch(() =&gt; setStatus("error"));
  }, []);

  if (status === "loading") return &lt;p&gt;Загрузка…&lt;/p&gt;;
  if (status === "error") return &lt;p&gt;Не удалось загрузить модули.&lt;/p&gt;;
  return (
    &lt;ul&gt;
      {modules.map((module) =&gt; (
        &lt;li key={module.id}&gt;{module.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  );
}</code></pre></details>
:::
