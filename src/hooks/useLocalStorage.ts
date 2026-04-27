import { useState, useCallback } from 'react'

/**
 * Хук для хранения значения в localStorage с автоматической синхронизацией.
 *
 * Ведёт себя как useState, но значение сохраняется между перезагрузками страницы.
 * Если в localStorage нет значения по ключу — используется initialValue.
 * Значения сериализуются через JSON.stringify / JSON.parse.
 *
 * @param key           - ключ в localStorage
 * @param initialValue  - начальное значение если ключ не найден
 * @returns [value, setValue, removeValue]
 *   value       - текущее значение
 *   setValue    - установить новое значение (сохранит в localStorage)
 *   removeValue - удалить значение из localStorage (вернёт к initialValue)
 *
 * @example
 * const [theme, setTheme, removeTheme] = useLocalStorage('theme', 'light')
 * setTheme('dark')    // сохраняет 'dark' в localStorage['theme']
 * removeTheme()       // удаляет ключ, theme снова 'light'
 *
 * @example
 * const [user, setUser] = useLocalStorage<{ name: string } | null>('user', null)
 * setUser({ name: 'Вася' })
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T) => void, () => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item !== null ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback(
    (value: T) => {
      try {
        setStoredValue(value)
        window.localStorage.setItem(key, JSON.stringify(value))
      } catch {
        // localStorage может быть недоступен (приватный режим)
      }
    },
    [key]
  )

  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue)
      window.localStorage.removeItem(key)
    } catch {
      // ignore
    }
  }, [key, initialValue])

  return [storedValue, setValue, removeValue]
}
