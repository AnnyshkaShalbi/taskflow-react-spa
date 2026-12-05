import { describe, expect, it } from 'vitest'
import { getInitials } from './get-initials'

describe('getInitials', () => {
  it.each([
    { description: 'возвращает первые буквы имени и фамилии', name: 'Анна Шалбуз', expected: 'АШ' },
    { description: 'берёт не больше двух букв', name: 'Пойта Анна Романовна', expected: 'ПА' },
    { description: 'приводит буквы к верхнему регистру', name: 'анна шалбуз', expected: 'АШ' },
    { description: 'возвращает пустую строку для пустого имени', name: '', expected: '' },
    { description: 'возвращает одну букву для одного слова', name: 'Анна', expected: 'А' },
    { description: 'игнорирует лишние пробелы', name: ' Иван    Сидоров ', expected: 'ИС' },
    {
      description: 'работает с именем, написанным заглавными',
      name: 'МАРИЯ ПОГРЕБНЯК',
      expected: 'МП',
    },
    {
      description: 'берёт первую букву двойного имени через дефис',
      name: 'Анна-Мария Филиппова',
      expected: 'АФ',
    },
    { description: 'работает с латиницей', name: 'anna shalbuzova', expected: 'AS' },
  ])('$description', ({ name, expected }) => {
    expect(getInitials(name)).toBe(expected)
  })
})
