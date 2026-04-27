import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useLocalStorage } from './useLocalStorage'

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 
// 📚 ЗАДАНИЕ: написать тесты для хука useLocalStorage
//
// Хук работает как useState, но сохраняет значение в localStorage:
//   const [value, setValue, removeValue] = useLocalStorage('ключ', 'начало')
//
// Прочитай JSDoc в src/hooks/useLocalStorage.ts — там примеры.
//
// Для тестирования хуков используется renderHook:
//   const { result } = renderHook(() => useLocalStorage('key', 'init'))
//   result.current[0]  // текущее значение
//   result.current[1]  // функция setValue
//   result.current[2]  // функция removeValue
//
// Изменения состояния нужно оборачивать в act():
//   act(() => result.current[1]('новое значение'))
//
// Нужно написать минимум 5 тестов.
// Два примера уже готовы.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Очищаем localStorage перед каждым тестом
beforeEach(() => {
  localStorage.clear()
})

describe('useLocalStorage', () => {

  // ── Примеры: как писать тесты для хуков ─────────────
  it('возвращает initialValue если ключ не найден', () => {
    const { result } = renderHook(() =>
      useLocalStorage('test-key', 'начальное')
    )
    expect(result.current[0]).toBe('начальное')
  })

  it('сохраняет значение в localStorage при setValue', () => {
    const { result } = renderHook(() =>
      useLocalStorage('theme', 'light')
    )

    act(() => result.current[1]('dark'))

    expect(result.current[0]).toBe('dark')
    expect(localStorage.getItem('theme')).toBe('"dark"')
  })
  // ────────────────────────────────────────────────────

  // ── Тест 3 ──────────────────────────────────────────
  it('читает значение из localStorage если оно уже есть', () => {
    localStorage.setItem('color', '"red"')
    const { result } = renderHook(() =>
      useLocalStorage('color', 'black'))

    expect(result.current[0]).toBe('red')
  })

  // ── Тест 4 ──────────────────────────────────────────
  it('removeValue удаляет ключ из localStorage', () => {
    const { result } = renderHook(() =>
      useLocalStorage('font', 'sans'))

    act(() => result.current[1]('mono'))
    expect(result.current[0]).toBe('mono')
    expect(localStorage.getItem('font')).toBe('"mono"')

    act(() => result.current[2]())
    expect(result.current[0]).toBe('sans')
    expect(localStorage.getItem('font')).toBeNull()
  })

  // ── Тест 5 ──────────────────────────────────────────
  it('работает с объектами', () => {
    const { result } = renderHook(() =>
      useLocalStorage('user', { name: 'Вася', age: 25 })
    )
    act(() => result.current[1]({ name: 'Петя', age: 30 }))

    expect(result.current[0]).toEqual({ name: 'Петя', age: 30 })
    expect(localStorage.getItem('user')).toBe('{"name":"Петя","age":30}')
  })

  // ── Тест 6 (бонус) ──────────────────────────────────
  it('работает с булевым значением', () => {
    const { result } = renderHook(() =>
      useLocalStorage('darkMode', false)
    )
    expect(result.current[0]).toBe(false)
    act(() => result.current[1](true))

    expect(result.current[0]).toBe(true)
    expect(localStorage.getItem('darkMode')).toBe('true')
  })

  // ── Тест 7 (бонус) ──────────────────────────────────
  it('два хука с разными ключами не мешают друг другу', () => {
    const { result: result1 } = renderHook(() =>
      useLocalStorage('key1', 'value1')
    )
    const { result: result2 } = renderHook(() =>
      useLocalStorage('key2', 'value2')
    )

    act(() => result1.current[1]('new-value1'))
    expect(result1.current[0]).toBe('new-value1')
    expect(result2.current[0]).toBe('value2')

    expect(localStorage.getItem('key1')).toBe('"new-value1"')
    expect(localStorage.getItem('key2')).toBeNull()
  })

})
