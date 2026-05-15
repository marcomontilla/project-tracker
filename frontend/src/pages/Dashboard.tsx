import { Link } from 'react-router-dom'
import Layout from '@/components/Layout'
import { useAuth } from '@/hooks/useAuth'
import { useI18n } from '@/i18n'

const CARDS = [
  { to: '/projects', key: 'projects' as const },
  { to: '/tasks', key: 'tasks' as const },
  { to: '/notes', key: 'notes' as const },
]

export default function Dashboard() {
  const { user } = useAuth()
  const { t } = useI18n()

  return (
    <Layout>
      <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
        {t.dashboard.greeting}, {user?.name}
      </h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {CARDS.map(({ to, key }) => (
          <Link
            key={to}
            to={to}
            className="rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:bg-gray-800"
          >
            <h2 className="font-semibold text-gray-900 dark:text-white">{t.nav[key]}</h2>
            <p className="mt-1 text-sm text-blue-600 dark:text-blue-400">&rarr;</p>
          </Link>
        ))}
      </div>
    </Layout>
  )
}
