import { useState, useEffect } from 'react'
import Layout from '@/components/Layout'
import { useI18n } from '@/i18n'
import * as api from '@/api/projects'
import type { Project } from '@/api/projects'

export default function Projects() {
  const { t } = useI18n()
  const [projects, setProjects] = useState<Project[]>([])
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => { api.listProjects().then(setProjects) }, [])

  async function create(e: React.FormEvent) {
    e.preventDefault()
    const p = await api.createProject(name, description || undefined)
    setProjects(prev => [p, ...prev])
    setName('')
    setDescription('')
    setAdding(false)
  }

  async function remove(id: number) {
    await api.deleteProject(id)
    setProjects(prev => prev.filter(p => p.id !== id))
  }

  const inputCls = 'w-full rounded border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white'

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.projects.title}</h1>
        <button
          onClick={() => setAdding(a => !a)}
          className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          {t.projects.new}
        </button>
      </div>

      {adding && (
        <form onSubmit={create} className="mb-6 space-y-3 rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
          <input className={inputCls} placeholder={t.projects.namePlaceholder} value={name} onChange={e => setName(e.target.value)} required autoFocus />
          <input className={inputCls} placeholder={t.projects.descPlaceholder} value={description} onChange={e => setDescription(e.target.value)} />
          <div className="flex gap-2">
            <button type="submit" className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700">{t.projects.create}</button>
            <button type="button" onClick={() => setAdding(false)} className="rounded px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700">{t.common.cancel}</button>
          </div>
        </form>
      )}

      {projects.length === 0 && !adding && (
        <p className="text-sm text-gray-400 dark:text-gray-500">{t.projects.empty}</p>
      )}

      <div className="space-y-2">
        {projects.map(p => (
          <div key={p.id} className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">{p.name}</p>
              {p.description && <p className="text-sm text-gray-500 dark:text-gray-400">{p.description}</p>}
            </div>
            <button onClick={() => remove(p.id)} className="text-sm text-red-500 hover:text-red-700 dark:hover:text-red-400">
              {t.projects.delete}
            </button>
          </div>
        ))}
      </div>
    </Layout>
  )
}
