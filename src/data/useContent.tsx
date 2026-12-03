import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { defaults, type Content } from './content'

const Ctx = createContext<Content>(defaults)

// Affiche d'abord le contenu par défaut, puis celui du serveur s'il répond.
export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(defaults)
  useEffect(() => {
    fetch('/api/content')
      .then((r) => (r.ok ? r.json() : null))
      .then((c) => c && setContent(c))
      .catch(() => {})
  }, [])
  return <Ctx.Provider value={content}>{children}</Ctx.Provider>
}

export const useContent = () => useContext(Ctx)
