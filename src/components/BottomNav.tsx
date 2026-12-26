import { BookOpen, Home, MessageCircle, RotateCcw, User } from 'lucide-react'
import type { Tab } from '../types'
import { useApp } from '../context/AppContext'

const tabs: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'היום', icon: Home },
  { id: 'academic', label: 'אקדמי', icon: BookOpen },
  { id: 'everyday', label: 'יום יום', icon: MessageCircle },
  { id: 'reviews', label: 'חזרות', icon: RotateCcw },
  { id: 'profile', label: 'פרופיל', icon: User },
]

export function BottomNav() {
  const { tab, setTab } = useApp()
  return (
    <nav className="bottom-nav" aria-label="ניווט ראשי">
      {tabs.map((item) => {
        const Icon = item.icon
        const active = tab === item.id
        return (
          <button
            key={item.id}
            type="button"
            className="tap flex flex-col items-center justify-center gap-1 rounded-xl text-[11px]"
            style={{ color: active ? 'var(--text)' : 'var(--muted)' }}
            onClick={() => setTab(item.id)}
            aria-current={active ? 'page' : undefined}
          >
            <Icon size={20} />
            {item.label}
          </button>
        )
      })}
    </nav>
  )
}
