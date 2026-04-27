/**
 * Возвращает правильную форму слова в зависимости от числа.
 *
 * В русском языке три формы:
 *   1, 21, 31... → «товар»
 *   2–4, 22–24... → «товара»
 *   5–20, 25–30... → «товаров»
 *
 * @param count  - число
 * @param forms  - массив из трёх форм слова: [«товар», «товара», «товаров»]
 * @returns строка вида «5 товаров»
 *
 * @throws {TypeError}   если count не целое число
 * @throws {RangeError}  если count отрицательное
 * @throws {Error}       если forms не массив из трёх непустых строк
 *
 * @example
 * pluralize(1,  ['товар', 'товара', 'товаров']) // '1 товар'
 * pluralize(3,  ['товар', 'товара', 'товаров']) // '3 товара'
 * pluralize(11, ['товар', 'товара', 'товаров']) // '11 товаров'
 * pluralize(21, ['товар', 'товара', 'товаров']) // '21 товар'
 */
export function pluralize(count: number, forms: [string, string, string]): string {
  if (!Number.isInteger(count)) {
    throw new TypeError(`count должен быть целым числом, получено: ${count}`)
  }

  if (count < 0) {
    throw new RangeError(`count не может быть отрицательным, получено: ${count}`)
  }

  if (
    !Array.isArray(forms) ||
    forms.length !== 3 ||
    forms.some(f => typeof f !== 'string' || f.trim() === '')
  ) {
    throw new Error('forms должен быть массивом из трёх непустых строк')
  }

  const mod100 = count % 100
  const mod10 = count % 10

  let formIndex: 0 | 1 | 2

  if (mod100 >= 11 && mod100 <= 19) {
    formIndex = 2 // 11–19 → «товаров»
  } else if (mod10 === 1) {
    formIndex = 0 // 1, 21, 31 → «товар»
  } else if (mod10 >= 2 && mod10 <= 4) {
    formIndex = 1 // 2–4, 22–24 → «товара»
  } else {
    formIndex = 2 // 5–9, 0, 20, 25–30 → «товаров»
  }

  return `${count} ${forms[formIndex]}`
}
