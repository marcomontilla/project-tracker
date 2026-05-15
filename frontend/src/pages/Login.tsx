import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useI18n } from '@/i18n'
import { useTheme } from '@/hooks/useTheme'

type Mode = 'login' | 'register'

export default function Login() {
  const { login, register } = useAuth()
  const { t, lang, toggle: toggleLang } = useI18n()
  const { dark, toggle: toggleTheme } = useTheme()
  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setPending(true)
    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await register(email, name, password)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setPending(false)
    }
  }

  const inputCls =
    'w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400'

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-gray-900">
      <div className="absolute right-4 top-4 flex gap-2">
        <button onClick={toggleLang} className="rounded px-2 py-1 text-xs font-semibold text-gray-500 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-gray-700">
          {lang === 'en' ? 'ES' : 'EN'}
        </button>
        <button onClick={toggleTheme} className="rounded px-2 py-1 text-xs text-gray-500 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-gray-700">
          {dark ? t.common.light : t.common.dark}
        </button>
      </div>

      <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow-sm dark:bg-gray-800">
        <h1 className="mb-1 text-2xl font-bold text-gray-900 dark:text-white">
          {mode === 'login' ? t.auth.signIn : t.auth.createAccount}
        </h1>
        <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">{t.auth.appName}</p>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'register' && (
            <input className={inputCls} type="text" placeholder={t.auth.name} value={name} onChange={e => setName(e.target.value)} required autoComplete="name" />
          )}
          <input className={inputCls} type="email" placeholder={t.auth.email} value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
          <input className={inputCls} type="password" placeholder={t.auth.password} value={password} onChange={e => setPassword(e.target.value)} required autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />

          {error && (
            <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">{error}</p>
          )}

          <button type="submit" disabled={pending} className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
            {pending ? t.common.loading : mode === 'login' ? t.auth.signIn : t.auth.createAccount}
          </button>
        </form>

        <button onClick={() => { setMode(m => m === 'login' ? 'register' : 'login'); setError('') }} className="mt-4 w-full text-center text-sm text-blue-600 hover:underline dark:text-blue-400">
          {mode === 'login' ? t.auth.noAccount : t.auth.haveAccount}
        </button>
      </div>
    </div>
  )
}
