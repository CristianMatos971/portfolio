import { Languages } from 'lucide-react'
import { useLanguage } from '../context/languageContext'

export function LanguageToggle() {
  const { lang, toggleLang, t } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.common.language.switchLabel}
      className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-sm font-medium text-muted transition-colors hover:bg-surface-hover hover:text-ink"
    >
      <Languages className="h-4 w-4 text-brand" />
      <span className={lang === 'pt' ? 'text-ink' : 'text-muted'}>PT</span>
      <span className="text-line">/</span>
      <span className={lang === 'en' ? 'text-ink' : 'text-muted'}>EN</span>
    </button>
  )
}
