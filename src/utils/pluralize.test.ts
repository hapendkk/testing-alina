import { describe, it, expect } from 'vitest'
import { pluralize } from './pluralize'

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 📚 ЗАДАНИЕ: написать тесты для функции pluralize
//
// Функция возвращает правильную форму слова по числу:
//   pluralize(1,  ['товар', 'товара', 'товаров']) → '1 товар'
//   pluralize(3,  ['товар', 'товара', 'товаров']) → '3 товара'
//   pluralize(11, ['товар', 'товара', 'товаров']) → '11 товаров'
//
// Прочитай JSDoc в src/utils/pluralize.ts — там правила и примеры.
//
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const FORMS: [string, string, string] = ['товар', 'товара', 'товаров']

describe('pluralize', () => {

  // ── Примеры: как писать тесты ───────────────────────
  it('возвращает форму для 1', () => {
    expect(pluralize(1, FORMS)).toBe('1 товар')
  })

  it('возвращает форму для 11 (исключение)', () => {
    expect(pluralize(11, FORMS)).toBe('11 товаров')
  })
  // ────────────────────────────────────────────────────

  // ── Тест 3 ──────────────────────────────────────────
  it('возвращает форму для 2', () => {
    expect(pluralize(2, FORMS)).toBe('2 товара')
  })

  // ── Тест 4 ──────────────────────────────────────────
  it('возвращает форму для 5', () => {
    expect(pluralize(5  , FORMS)).toBe('5 товаров')
  })

  // ── Тест 5 ──────────────────────────────────────────
  it('возвращает форму для 21 (исключение из исключения)', () => {
    expect(pluralize(21, FORMS)).toBe('21 товар')
  })

  // ── Тест 6 ──────────────────────────────────────────
  it('возвращает форму для 0', () => {
    expect(pluralize(0, FORMS)).toBe('0 товаров')
  })

  // ── Тест 7 ──────────────────────────────────────────
  it('бросает TypeError если count не целое число', () => {
    expect(() => pluralize(1.8, FORMS)).toThrow(TypeError)
    expect(() => pluralize(5.14, FORMS)).toThrow(TypeError)
    expect(() => pluralize(NaN, FORMS)).toThrow(TypeError)
  })

  // ── Тест 8 ──────────────────────────────────────────
  it('бросает RangeError если count отрицательное', () => {
    expect(() => pluralize(-1, FORMS)).toThrow(RangeError)
    expect(() => pluralize(-8, FORMS)).toThrow(RangeError)
    expect(() => pluralize(-14, FORMS)).toThrow(RangeError)
  })

  // ── Тест 9 (бонус) ──────────────────────────────────
  it('работает с любым словом, не только с "товар"', () => {
    const days: [string, string, string] = ['день', 'дня', 'дней']
    expect(pluralize(1, days)).toBe('1 день')
    expect(pluralize(11, days)).toBe('11 дней')
    expect(pluralize(2, days)).toBe('2 дня')
    expect(pluralize(5, days)).toBe('5 дней')
    expect(pluralize(21, days)).toBe('21 день')
    expect(pluralize(0, days)).toBe('0 дней')
  })

  // ── Тест 10 (бонус) ─────────────────────────────────
  it('бросает Error если forms передан неверно', () => {
    // Подсказка: TypeScript не даст передать неверный тип напрямую,
    //            поэтому используй приведение типов:
    //            pluralize(1, ['один', 'два'] as unknown as [string, string, string])
    expect(() => pluralize(1, ['один', 'два'] as unknown as [string, string, string]))
      .toThrow('forms должен быть массивом из трёх непустых строк')
    expect(() => pluralize(1, ['один', 'два', ''] as unknown as [string, string, string]))
      .toThrow('forms должен быть массивом из трёх непустых строк')
  })

})
