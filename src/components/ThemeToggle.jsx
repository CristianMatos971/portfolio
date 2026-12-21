import { Moon, Sun } from 'lucide-react'
import { useLanguage } from '../context/languageContext'
import { useTheme } from '../context/themeContext'

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()
  const { t } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark ? t.common.theme.switchToLight : t.common.theme.switchToDark
      }
      className="border-line bg-surface text-ink hover:bg-surface-hover inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border transition-colors"
    >
      {isDark ? (
        <Sun className="text-brand h-3.5 w-3.5" />
      ) : (
        <Moon className="text-brand h-3.5 w-3.5" />
      )}
    </button>
  )
}
