# Курсова робота — інструкції для Claude

## Notion (головне джерело правди)

Перед будь-якою роботою перевіряй план, архітектуру, задачі та гайди:
https://www.notion.so/31ece01d41558158ab59e866f018644e

База задач (Notion collection):
collection://184d502d-6651-43f9-a1ff-225af2ec3e18

## Правила написання коду (обов'язково дотримуватись)

### Angular / TypeScript

- **Інтерфейси** — тільки в `core/interfaces/`, файл називається `<name>.interface.ts`, інтерфейс з префіксом `I` (напр.
  `IUser`, `IBusinessCard`)
- **Модифікатори доступу** — кожна властивість і метод класу мають явний модифікатор: `public`, `private` або
  `protected`. Без винятків
- **`readonly`** — для властивостей що не змінюються після ініціалізації
- **Signals** — стан компонента через `signal()` / `computed()`, не через звичайні поля
- **Іменування:**
    - Компоненти: `PascalCase` + суфікс `Component`
    - Сервіси: `PascalCase` + суфікс `Service`
    - Guards: `camelCase` + суфікс `Guard`
    - Interceptors: `camelCase` + суфікс `Interceptor`
    - Інтерфейси: `I` + `PascalCase`
    - Приватні поля: `_camelCase` (з підкресленням)
- **Lazy loading** — всі сторінки (`pages/`) тільки через `loadComponent`
- **Standalone components** — тільки standalone (без NgModule)

### Backend (ASP.NET Core)

- **Модифікатори** — всі поля і методи мають явний модифікатор: `public`, `private`, `protected`, `internal`
- **`readonly`** — для полів що ін'єктуються через конструктор
- **DTOs** — окрема папка `DTOs/`, суфікс `Dto` (напр. `LoginDto`, `BusinessCardDto`)
- **Interfaces** — окрема папка `Interfaces/`, префікс `I` (напр. `IAuthService`)

## Команда /task

Коли користувач пише `/task [назва]`:

1. Пошукай задачу в Notion через `notion-search` по назві
2. Покажи: назву, модуль, статус, пріоритет, складність, опис
3. Запитай чи братись за неї, або просто покажи деталі