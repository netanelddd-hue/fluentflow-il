import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { DurationBadge } from './DurationBadge'
import { ProgressBar } from './ProgressBar'

export function SessionShell({
  title,
  minutes,
  progress,
  onClose,
  children,
}: {
  title: string
  minutes: number
  progress: number
  onClose: () => void
  children: ReactNode
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <ProgressBar value={progress} />
      <div className="screen-session fade-in">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            className="tap inline-flex items-center justify-center rounded-xl"
            style={{ background: 'var(--bg-soft)' }}
            onClick={onClose}
            aria-label="סגירה"
          >
            <X size={18} />
          </button>
          <div className="min-w-0 flex-1 text-center text-sm font-medium">{title}</div>
          <DurationBadge minutes={minutes} />
        </div>
        {children}
      </div>
    </div>
  )
}
