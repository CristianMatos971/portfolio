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
      aria-label={isDark ? t.common.theme.switchToLight : t.common.theme.switchToDark}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-surface-hover"
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-brand" />
      ) : (
        <Moon className="h-4 w-4 text-brand" />
      )}
    </button>
  )
}
