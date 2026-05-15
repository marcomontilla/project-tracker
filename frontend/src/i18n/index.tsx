import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import en from './en'
import es from './es'
import type { Translations } from './en'

type Lang = 'en' | 'es'
const translations: Record<Lang, Translations> = { en, es }

interface I18nState {
  t: Translations
  lang: Lang
  toggle: () => void
}

const I18nCtx = createContext<I18nState | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) ?? 'en')

  function toggle() {
    setLang(l => {
      const next = l === 'en' ? 'es' : 'en'
      localStorage.setItem('lang', next)
      return next
    })
  }

  return <I18nCtx.Provider value={{ t: translations[lang], lang, toggle }}>{children}</I18nCtx.Provider>
}

export function useI18n(): I18nState {
  const ctx = useContext(I18nCtx)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
