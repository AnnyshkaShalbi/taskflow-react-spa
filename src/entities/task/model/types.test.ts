import { describe, expect, it } from 'vitest'
import { applyTaskPatch, type Task } from './types'

describe('applyTaskPatch', () => {
  const createTask = (): Task => ({
    id: 'task-1',
    title: 'Написать тесты',
    description: 'Начать с unit-тестов',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-12-31',
    boardId: 'board-1',
    assigneeId: 'user-1',
    tags: ['testing'],
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
  })

  it('меняет переданные поля', () => {
    const task = createTask()
    const patch = { status: 'done' } as const
    const result = applyTaskPatch(task, patch)

    expect(result).toEqual({ ...task, status: 'done' })
  })
  it('удаляет поле, если в патче null', () => {
    const task = createTask()
    const patch = { dueDate: null }
    const result = applyTaskPatch(task, patch)
    // проверка на "такого поля нет"
    expect(result).not.toHaveProperty('dueDate')
  })
  it('удаляет исполнителя, если в патче null', () => {
    const task = createTask()
    const patch = { assigneeId: null }
    const result = applyTaskPatch(task, patch)
    expect(result).not.toHaveProperty('assigneeId')
  })
  it('сохраняет остальные поля при очистке', () => {
    const task = createTask()
    const patch = { dueDate: null }
    const expectedTask: Task = { ...task }
    delete expectedTask.dueDate

    const result = applyTaskPatch(task, patch)

    expect(result).toEqual(expectedTask)
  })
  it('возвращает новый объект', () => {
    const task = createTask()
    const result = applyTaskPatch(task, {})

    expect(result).toEqual(task)
    expect(result).not.toBe(task)
  })
  it('не изменяет исходную задачу', () => {
    const task = createTask()
    // глубокая копия задачи довызовы функции
    const snapshot = structuredClone(task)
    const patch = { status: 'done', dueDate: null } as const

    applyTaskPatch(task, patch)

    expect(task).toEqual(snapshot)
  })
})
