import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './centered.css'
import App from './App.tsx'
import { ContentProvider } from './data/useContent.tsx'

// Espace admin chargé seulement sur /admin (n'alourdit pas le site public).
const Admin = lazy(() => import('./admin/Admin.tsx'))
const isAdmin = location.pathname.replace(/\/$/, '') === '/admin'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isAdmin ? (
      <Suspense fallback={null}><Admin /></Suspense>
    ) : (
      <ContentProvider><App /></ContentProvider>
    )}
  </StrictMode>,
)
