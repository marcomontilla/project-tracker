import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useTheme } from '@/hooks/useTheme'
import { useI18n } from '@/i18n'
import type { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth()
  const { dark, toggle: toggleTheme } = useTheme()
  const { t, lang, toggle: toggleLang } = useI18n()
  const { pathname } = useLocation()

  const navLinks = [
    { to: '/', label: t.nav.dashboard },
    { to: '/projects', label: t.nav.projects },
    { to: '/tasks', label: t.nav.tasks },
    { to: '/notes', label: t.nav.notes },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-3">
          <nav className="flex flex-1 gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                  pathname === to
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <button
              onClick={toggleLang}
              className="rounded px-2 py-1 text-xs font-semibold text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
            >
              {lang === 'en' ? 'ES' : 'EN'}
            </button>
            <button
              onClick={toggleTheme}
              className="rounded px-2 py-1 text-xs text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
            >
              {dark ? t.common.light : t.common.dark}
            </button>
            <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">{user?.name}</span>
            <button
              onClick={logout}
              className="ml-1 rounded px-2 py-1 text-xs text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
            >
              {t.auth.signOut}
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  )
}
