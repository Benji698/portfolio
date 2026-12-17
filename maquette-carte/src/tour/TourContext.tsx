import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { arrets } from '../data'

interface TourState {
  visites: Set<string>
  visiter: (id: string) => void
  reinitialiser: () => void
  apercu: boolean
  setApercu: (v: boolean) => void
}

const Ctx = createContext<TourState | null>(null)

export function TourProvider({ children }: { children: React.ReactNode }) {
  const [visites, setVisites] = useState<Set<string>>(() => new Set())
  const [apercu, setApercu] = useState(false)
  const visiter = useCallback((id: string) => {
    setVisites((v) => (v.has(id) ? v : new Set(v).add(id)))
  }, [])
  const reinitialiser = useCallback(() => setVisites(new Set()), [])
  const value = useMemo(() => ({ visites, visiter, reinitialiser, apercu, setApercu }), [visites, visiter, reinitialiser, apercu])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useTour() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useTour hors TourProvider')
  return v
}

/** Nombre d'unités de défilement : une demi-unité d'arrêt à chaque île, une demi-unité de trajet entre deux. */
export const UNITES = arrets.length - 0.5

/** Fait défiler la page jusqu'à l'arrêt demandé (au milieu de son temps d'arrêt). */
export function allerA(id: string, smooth = true) {
  const i = arrets.findIndex((a) => a.id === id)
  const el = document.getElementById('tournee')
  if (i < 0 || !el) return
  const top = el.getBoundingClientRect().top + window.scrollY
  const course = el.offsetHeight - window.innerHeight
  const t = i + 0.25
  window.scrollTo({ top: top + (t / UNITES) * course, behavior: smooth ? 'smooth' : 'auto' })
}
