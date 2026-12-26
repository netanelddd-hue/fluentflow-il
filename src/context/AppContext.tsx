import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { AppState, Mistake, Overlay, Rating, Tab, Track } from '../types'
import { loadState, saveState } from '../lib/storage'
import { reviewCard } from '../lib/sm2'
import { markActivity } from '../lib/streak'
import { todayKey } from '../lib/dates'

type AppContextValue = {
  state: AppState
  tab: Tab
  overlay: Overlay | null
  setTab: (tab: Tab) => void
  setOverlay: (overlay: Overlay | null) => void
  update: (patch: Partial<AppState> | ((prev: AppState) => AppState)) => void
  reviewVocab: (id: string, rating: Rating) => void
  addMistake: (mistake: Omit<Mistake, 'id' | 'createdAt'>) => void
  removeMistake: (id: string) => void
  completeSession: (minutes: number) => void
  setTrack: (track: Track) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState())
  const [tab, setTab] = useState<Tab>('home')
  const [overlay, setOverlay] = useState<Overlay | null>(null)

  useEffect(() => {
    saveState(state)
    document.documentElement.dataset.theme = state.theme
    document.documentElement.lang = 'he'
    document.documentElement.dir = 'rtl'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#0B0D10' : '#F3F5F8')
  }, [state])

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      tab,
      overlay,
      setTab,
      setOverlay,
      update: (patch) => {
        setState((prev) => (typeof patch === 'function' ? patch(prev) : { ...prev, ...patch }))
      },
      reviewVocab: (id, rating) => {
        setState((prev) => ({
          ...prev,
          cards: { ...prev.cards, [id]: reviewCard(prev.cards[id], rating) },
        }))
      },
      addMistake: (mistake) => {
        setState((prev) => ({
          ...prev,
          mistakes: [
            {
              ...mistake,
              id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
              createdAt: todayKey(),
            },
            ...prev.mistakes,
          ].slice(0, 80),
        }))
      },
      removeMistake: (id) => {
        setState((prev) => ({ ...prev, mistakes: prev.mistakes.filter((item) => item.id !== id) }))
      },
      completeSession: (minutes) => {
        setState((prev) => markActivity(prev, minutes))
      },
      setTrack: (track) => setState((prev) => ({ ...prev, track })),
    }),
    [state, tab, overlay],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('AppContext missing')
  return ctx
}
