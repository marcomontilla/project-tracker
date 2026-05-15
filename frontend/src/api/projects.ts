import { req } from './client'

export interface Project {
  id: number
  user_id: number
  name: string
  description: string | null
  created_at: string
}

export const listProjects = (): Promise<Project[]> => req('/projects/')

export const createProject = (name: string, description?: string): Promise<Project> =>
  req('/projects/', { method: 'POST', body: JSON.stringify({ name, description }) })

export const deleteProject = (id: number): Promise<{ ok: boolean }> =>
  req(`/projects/${id}`, { method: 'DELETE' })
