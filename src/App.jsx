import { FolderGit2 } from 'lucide-react'
import { motion } from 'motion/react'
import { FaGithub } from 'react-icons/fa6'
import { Route, Routes } from 'react-router-dom'
import { LanguageToggle } from './components/LanguageToggle'
import { ThemeToggle } from './components/ThemeToggle'
import { useLanguage } from './context/languageContext'

function Home() {
  const { t } = useLanguage()

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-ink transition-colors">
      <title>{t.home.meta.title}</title>

      <div className="absolute top-6 right-6 flex items-center gap-2">
        <ThemeToggle />
        <LanguageToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-lg text-center"
      >
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-surface text-brand">
          <FolderGit2 className="h-7 w-7" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t.home.title}
        </h1>
        <p className="mt-3 text-muted">{t.home.description}</p>
        <div className="mt-6 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted">
            <FaGithub className="h-4 w-4 text-ink" />
            {t.home.badge}
          </span>
        </div>
      </motion.div>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  )
}
