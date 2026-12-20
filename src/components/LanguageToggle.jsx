import { Languages } from 'lucide-react'
import { useLanguage } from '../context/languageContext'

export function LanguageToggle() {
  const { lang, toggleLang, t } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.common.language.switchLabel}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-slate-100"
    >
      <Languages className="h-4 w-4 text-sky-400" />
      <span className={lang === 'pt' ? 'text-white' : 'text-slate-500'}>
        PT
      </span>
      <span className="text-slate-600">/</span>
      <span className={lang === 'en' ? 'text-white' : 'text-slate-500'}>
        EN
      </span>
    </button>
  )
}
