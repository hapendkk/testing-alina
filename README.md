# Практика юнит-тестирования — Vitest + TypeScript

Учебный проект с двумя задачами: написать тесты для функции-утилиты и хука.

---

## Быстрый старт

```bash
npm install
npm test          # watch-режим — тесты перезапускаются при сохранении
npm run test:run  # разовый запуск — посмотреть результат
npm run test:ui   # красивый UI в браузере (требует @vitest/ui)
```

---

## Структура проекта

```
src/
├── utils/
│   ├── pluralize.ts          ← функция-утилита (читай сюда)
│   └── pluralize.test.ts     ← ЗАДАНИЕ 1: допиши тесты здесь
├── hooks/
│   ├── useLocalStorage.ts    ← хук (читай сюда)
│   └── useLocalStorage.test.ts ← ЗАДАНИЕ 2: допиши тесты здесь
└── test/
    └── setup.ts              ← настройка тестового окружения
```

---

## Задание 1 — `pluralize` (функция-утилита)

**Файл:** `src/utils/pluralize.ts`  
**Тесты:** `src/utils/pluralize.test.ts`

Функция возвращает правильную форму слова в зависимости от числа:

```ts
pluralize(1,  ['товар', 'товара', 'товаров']) // '1 товар'
pluralize(3,  ['товар', 'товара', 'товаров']) // '3 товара'
pluralize(11, ['товар', 'товара', 'товаров']) // '11 товаров'
pluralize(21, ['товар', 'товара', 'товаров']) // '21 товар'  ← не 11–19!
```

### Что нужно сделать

Открой `pluralize.test.ts` — там уже есть 2 готовых теста-примера и 8 заглушек с `// TODO`. Замени `// TODO` на реальные проверки.

### Правила склонения (подсказка)

| Число | Пример | Форма |
|-------|--------|-------|
| 1, 21, 31, 41... | «1 товар» | первая |
| 2–4, 22–24... | «3 товара» | вторая |
| 5–20, 0, 25–30... | «7 товаров» | третья |
| 11–19 (всегда!) | «11 товаров» | третья (исключение) |

---

## Задание 2 — `useLocalStorage` (хук)

**Файл:** `src/hooks/useLocalStorage.ts`  
**Тесты:** `src/hooks/useLocalStorage.test.ts`

Хук работает как `useState`, но сохраняет значение в `localStorage`:

```ts
const [theme, setTheme, removeTheme] = useLocalStorage('theme', 'light')

setTheme('dark')   // localStorage['theme'] = '"dark"', state = 'dark'
removeTheme()      // удаляет ключ, state возвращается к 'light'
```

### Что нужно сделать

Открой `useLocalStorage.test.ts` — там 2 примера и 5 заглушек с `// TODO`.

### Как тестировать хуки (напоминание)

```ts
import { renderHook, act } from '@testing-library/react'

// Запустить хук
const { result } = renderHook(() => useLocalStorage('key', 'init'))

// Прочитать текущее значение
result.current[0]  // value
result.current[1]  // setValue
result.current[2]  // removeValue

// Вызвать функцию хука — всегда через act()
act(() => result.current[1]('новое значение'))
```

> `localStorage` очищается перед каждым тестом через `beforeEach(() => localStorage.clear())`  
> — поэтому тесты не влияют друг на друга.

---

## Шпаргалка

```ts
expect(value).toBe('точное совпадение')        // строки, числа, boolean
expect(value).toEqual({ a: 1 })                // объекты и массивы
expect(value).toBeNull()                       // null
expect(array).toHaveLength(3)                  // длина массива
expect(str).toContain('подстрока')             // вхождение

// Проверка ошибок
expect(() => fn()).toThrow()                   // любая ошибка
expect(() => fn()).toThrow(TypeError)          // конкретный тип
expect(() => fn()).toThrow('текст ошибки')     // текст в сообщении
```

---

## После выполнения

Запусти `npm run test:run` — ты должен увидеть **17 пройденных тестов** (все зелёные).

Если хочешь проверить покрытие кода:
```bash
npx vitest run --coverage
```
