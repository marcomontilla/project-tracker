import { useState, useEffect } from 'react'
import Layout from '@/components/Layout'
import { useI18n } from '@/i18n'
import * as api from '@/api/notes'
import type { Note } from '@/api/notes'

export default function Notes() {
  const { t } = useI18n()
  const [notes, setNotes] = useState<Note[]>([])
  const [adding, setAdding] = useState(false)
  const [editId, setEditId] = useState<number | null>(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => { api.listNotes().then(setNotes) }, [])

  async function create(e: React.FormEvent) {
    e.preventDefault()
    const note = await api.createNote(title, content)
    setNotes(prev => [note, ...prev])
    setTitle('')
    setContent('')
    setAdding(false)
  }

  function startEdit(note: Note) {
    setEditId(note.id)
    setTitle(note.title)
    setContent(note.content)
    setAdding(false)
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (editId === null) return
    const updated = await api.updateNote(editId, title, content)
    setNotes(prev => prev.map(n => n.id === updated.id ? updated : n))
    setEditId(null)
    setTitle('')
    setContent('')
  }

  async function remove(id: number) {
    await api.deleteNote(id)
    setNotes(prev => prev.filter(n => n.id !== id))
    if (editId === id) setEditId(null)
  }

  function cancelForm() {
    setAdding(false)
    setEditId(null)
    setTitle('')
    setContent('')
  }

  const inputCls = 'w-full rounded border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white'

  const NoteForm = ({ onSubmit, submitLabel }: { onSubmit: (e: React.FormEvent) => void; submitLabel: string }) => (
    <form onSubmit={onSubmit} className="mb-6 space-y-3 rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
      <input className={inputCls} placeholder={t.notes.titlePlaceholder} value={title} onChange={e => setTitle(e.target.value)} required autoFocus />
      <textarea className={`${inputCls} min-h-24 resize-y`} placeholder={t.notes.contentPlaceholder} value={content} onChange={e => setContent(e.target.value)} />
      <div className="flex gap-2">
        <button type="submit" className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700">{submitLabel}</button>
        <button type="button" onClick={cancelForm} className="rounded px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700">{t.common.cancel}</button>
      </div>
    </form>
  )

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.notes.title}</h1>
        <button onClick={() => { setAdding(a => !a); setEditId(null) }} className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700">
          {t.notes.new}
        </button>
      </div>

      {adding && <NoteForm onSubmit={create} submitLabel={t.notes.save} />}

      {notes.length === 0 && !adding && (
        <p className="text-sm text-gray-400 dark:text-gray-500">{t.notes.empty}</p>
      )}

      <div className="space-y-2">
        {notes.map(note => (
          <div key={note.id}>
            {editId === note.id ? (
              <NoteForm onSubmit={save} submitLabel={t.notes.save} />
            ) : (
              <div
                className="cursor-pointer rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800 hover:shadow-md transition-shadow"
                onClick={() => startEdit(note)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white">{note.title}</p>
                    {note.content && (
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{note.content}</p>
                    )}
                  </div>
                  <button
                    onClick={e => { e.stopPropagation(); remove(note.id) }}
                    className="ml-4 shrink-0 text-sm text-red-500 hover:text-red-700 dark:hover:text-red-400"
                  >
                    {t.notes.delete}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Layout>
  )
}
