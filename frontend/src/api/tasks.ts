import { req } from './client'

export interface Task {
  id: number
  user_id: number
  project_id: number | null
  title: string
  done: boolean
  created_at: string
}

export const listTasks = (): Promise<Task[]> => req('/tasks/')

export const createTask = (title: string, project_id?: number): Promise<Task> =>
  req('/tasks/', { method: 'POST', body: JSON.stringify({ title, project_id }) })

export const updateTask = (id: number, done: boolean): Promise<Task> =>
  req(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ done }) })

export const deleteTask = (id: number): Promise<{ ok: boolean }> =>
  req(`/tasks/${id}`, { method: 'DELETE' })
