import { useState, useEffect } from 'react'
import Layout from '@/components/Layout'
import { useI18n } from '@/i18n'
import * as api from '@/api/tasks'
import type { Task } from '@/api/tasks'
import { listProjects } from '@/api/projects'
import type { Project } from '@/api/projects'

export default function Tasks() {
  const { t } = useI18n()
  const [tasks, setTasks] = useState<Task[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [projectId, setProjectId] = useState<number | ''>('')

  useEffect(() => {
    api.listTasks().then(setTasks)
    listProjects().then(setProjects)
  }, [])

  async function create(e: React.FormEvent) {
    e.preventDefault()
    const task = await api.createTask(title, projectId !== '' ? projectId : undefined)
    setTasks(prev => [task, ...prev])
    setTitle('')
    setProjectId('')
    setAdding(false)
  }

  async function toggle(task: Task) {
    const updated = await api.updateTask(task.id, !task.done)
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t))
  }

  async function remove(id: number) {
    await api.deleteTask(id)
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const projectName = (id: number | null) =>
    id ? projects.find(p => p.id === id)?.name ?? '' : ''

  const inputCls = 'rounded border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white'

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.tasks.title}</h1>
        <button onClick={() => setAdding(a => !a)} className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700">
          {t.tasks.new}
        </button>
      </div>

      {adding && (
        <form onSubmit={create} className="mb-6 flex flex-wrap gap-2 rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
          <input className={`${inputCls} flex-1 min-w-48`} placeholder={t.tasks.titlePlaceholder} value={title} onChange={e => setTitle(e.target.value)} required autoFocus />
          <select
            className={`${inputCls}`}
            value={projectId}
            onChange={e => setProjectId(e.target.value === '' ? '' : Number(e.target.value))}
          >
            <option value="">{t.tasks.noProject}</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <button type="submit" className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700">{t.tasks.create}</button>
          <button type="button" onClick={() => setAdding(false)} className="rounded px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700">{t.common.cancel}</button>
        </form>
      )}

      {tasks.length === 0 && !adding && (
        <p className="text-sm text-gray-400 dark:text-gray-500">{t.tasks.empty}</p>
      )}

      <div className="space-y-2">
        {tasks.map(task => (
          <div key={task.id} className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggle(task)}
              className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-blue-600"
            />
            <div className="flex-1">
              <p className={`text-sm font-medium ${task.done ? 'text-gray-400 line-through dark:text-gray-500' : 'text-gray-900 dark:text-white'}`}>
                {task.title}
              </p>
              {task.project_id && (
                <p className="text-xs text-gray-400 dark:text-gray-500">{projectName(task.project_id)}</p>
              )}
            </div>
            <button onClick={() => remove(task.id)} className="text-sm text-red-500 hover:text-red-700 dark:hover:text-red-400">
              {t.tasks.delete}
            </button>
          </div>
        ))}
      </div>
    </Layout>
  )
}
