import { Languages } from 'lucide-react'
import { useLanguage } from '../context/languageContext'

export function LanguageToggle() {
  const { lang, toggleLang, t } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.common.language.switchLabel}
      className="border-line bg-surface text-muted hover:bg-surface-hover hover:text-ink inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors"
    >
      <Languages className="text-brand h-3.5 w-3.5" />
      <span className={lang === 'pt' ? 'text-ink' : 'text-muted'}>PT</span>
      <span className="text-line">/</span>
      <span className={lang === 'en' ? 'text-ink' : 'text-muted'}>EN</span>
    </button>
  )
}
