import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/HomePage'

const AdminPage = import.meta.env.DEV ? lazy(() => import('./pages/AdminPage')) : null

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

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
