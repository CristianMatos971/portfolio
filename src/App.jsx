import { FolderGit2, Wrench } from 'lucide-react'
import { motion } from 'motion/react'
import { lazy, Suspense } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { Navigate, Route, Routes } from 'react-router-dom'
import { LanguageToggle } from './components/LanguageToggle'
import { ThemeToggle } from './components/ThemeToggle'
import { ButtonLink } from './components/ui'
import { useLanguage } from './context/languageContext'

const AdminPage = import.meta.env.DEV
  ? lazy(() => import('./pages/admin/AdminPage'))
  : null

function Home() {
  const { t } = useLanguage()

  return (
    <main className="bg-canvas text-ink relative flex min-h-screen flex-col items-center justify-center px-6 transition-colors">
      <title>{t.home.meta.title}</title>

      <div className="absolute top-6 right-6 flex items-center gap-2">
        {import.meta.env.DEV && (
          <ButtonLink to="/admin" variant="secondary" size="sm">
            <Wrench className="text-brand h-3.5 w-3.5" />
            {t.home.adminLink}
          </ButtonLink>
        )}
        <ThemeToggle />
        <LanguageToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-lg text-center"
      >
        <div className="border-line bg-surface text-brand mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-lg border">
          <FolderGit2 className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t.home.title}
        </h1>
        <p className="text-muted mt-3">{t.home.description}</p>
        <div className="mt-6 flex justify-center">
          <span className="border-line bg-surface text-muted inline-flex items-center gap-2 rounded-md border px-3.5 py-1.5 text-xs font-medium">
            <FaGithub className="text-ink h-3.5 w-3.5" />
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
      {import.meta.env.DEV && AdminPage ? (
        <Route
          path="/admin"
          element={
            <Suspense fallback={null}>
              <AdminPage />
            </Suspense>
          }
        />
      ) : (
        <Route path="/admin" element={<Navigate to="/" replace />} />
      )}
    </Routes>
  )
}
