import { describe, expect, it } from 'vitest'
import { getInitials } from './get-initials'

describe('getInitials', () => {
  it('возвращает первые буквы имени и фамилии', () => {
    expect(getInitials('Анна Шалбуз')).toBe('АШ')
  })

  it('берёт не больше двух букв', () => {
    expect(getInitials('Пойта Анна Романовна')).toBe('ПА')
  })

  it('приводит буквы к верхнему регистру', () => {
    expect(getInitials('анна шалбуз')).toBe('АШ')
  })
})
