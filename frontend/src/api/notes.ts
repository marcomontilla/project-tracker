import { req } from './client'

export interface Note {
  id: number
  user_id: number
  title: string
  content: string
  created_at: string
}

export const listNotes = (): Promise<Note[]> => req('/notes/')

export const createNote = (title: string, content: string): Promise<Note> =>
  req('/notes/', { method: 'POST', body: JSON.stringify({ title, content }) })

export const updateNote = (id: number, title: string, content: string): Promise<Note> =>
  req(`/notes/${id}`, { method: 'PUT', body: JSON.stringify({ title, content }) })

export const deleteNote = (id: number): Promise<{ ok: boolean }> =>
  req(`/notes/${id}`, { method: 'DELETE' })
