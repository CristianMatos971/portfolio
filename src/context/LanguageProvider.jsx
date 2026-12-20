import { useEffect, useState } from 'react'
import { translations } from '../i18n'
import { LanguageContext } from './languageContext'

const STORAGE_KEY = 'portfolio-lang'
const DEFAULT_LANGUAGE = 'pt'

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'pt' || saved === 'en') {
      return saved
    }
  } catch {
    // Ignore storage access errors (e.g. restricted privacy mode)
  }

  return DEFAULT_LANGUAGE
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const toggleLang = () => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'))

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: translations[lang] ?? translations[DEFAULT_LANGUAGE],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}
