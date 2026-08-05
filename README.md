# 📚 Приложение для поиска книг (Book Finder App)

Современное SPA (Single Page Application) приложение для поиска книг с возможностью добавления в избранное. Проект построен на чистом JavaScript (Vanilla JS) с использованием компонентной архитектуры, кастомной маршрутизации и реактивного управления состоянием.

---

## 🔗 Живое демо (GitHub Pages)

Вы можете открыть и протестировать работающее приложение прямо в браузере по ссылке:
👉 https://bruh4o4.github.io/library/

---

## 🚀 Стек технологий

* **Язык:** JavaScript (ES6+), HTML5, CSS3
* **Сборщик проекта:** [Rollup.js] (https://rollupjs.org)
* **CSS-плагины:** `rollup-plugin-import-css`
* **Реактивность:** `on-change`
* **Источник данных:** [Open Library API] (https://openlibrary.org)

---

## 📁 Структура проекта

```text
├── docs/                  # Папка для публикации на GitHub Pages
│   ├── static/            # Статические ассеты
│   ├── index.css          # Итоговый скомпилированный файл стилей
│   ├── index.html         # Главный HTML-файл проекта (точка входа для сайта)
│   └── index.js           # Итоговый скомпилированный JS-скрипт (iife)
├── node_modules/          # Зависимости проекта
├── src/                   # Исходный код приложения
│   ├── common/            # Базовые абстрактные классы (view.js, div-component.js)
│   ├── components/        # Изолированные компоненты интерфейса
│   │   ├── book/          # Карточка книги (book.js, book.css)
│   │   ├── loadList/      # Список результатов поиска (loadList.js, loadList.css)
│   │   ├── search/        # Поисковая строка (search.js, search.css)
│   │   ├── header.css     # Стили для шапки сайта
│   │   └── header.js      # Компонент шапки сайта с навигацией
│   ├── views/             # Экраны приложения (main.js, favourites.js)
│   ├── global.css         # Глобальные CSS-стили приложения
│   └── index.js           # Главная точка входа для сборщика Rollup
├── .gitignore             # Исключения для Git (игнорирует node_modules)
├── package-lock.json      
├── package.json           # Зависимости и скрипты запуска
├── README.md              # Документация проекта
└── rollup.config.js       # Конфигурация сборщика Rollup
```
