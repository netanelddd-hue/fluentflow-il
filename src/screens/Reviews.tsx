import { useState } from 'react'
import { English } from '../components/English'
import { PrimaryButton } from '../components/PrimaryButton'
import { useApp } from '../context/AppContext'
import { reviewQueue } from '../lib/queue'
import { trapLabels } from '../lib/storage'

export function Reviews() {
  const { state, setOverlay, removeMistake } = useApp()
  const [tab, setTab] = useState<'cards' | 'mistakes'>('cards')
  const due = reviewQueue(state)

  return (
    <div className="screen fade-in">
      <h1 className="text-2xl font-bold">חזרות</h1>
      <div className="card mt-4 grid grid-cols-2 gap-2 p-2">
        <button
          type="button"
          className="tap rounded-xl py-2 text-sm"
          style={{ background: tab === 'cards' ? 'var(--bg-soft)' : 'transparent' }}
          onClick={() => setTab('cards')}
        >
          כרטיסיות SM-2
        </button>
        <button
          type="button"
          className="tap rounded-xl py-2 text-sm"
          style={{ background: tab === 'mistakes' ? 'var(--mistake-dim)' : 'transparent', color: tab === 'mistakes' ? 'var(--mistake)' : 'var(--text)' }}
          onClick={() => setTab('mistakes')}
        >
          בנק הטעויות
        </button>
      </div>

      {tab === 'cards' ? (
        <div className="mt-4">
          <div className="card p-4">
            <p className="font-medium">{due.length} כרטיסים ממתינים היום</p>
            <p className="mt-2 text-sm leading-6" style={{ color: 'var(--muted)' }}>
              אחרי כל כרטיס מדרגים: שכחתי, קשה, טוב, קל. המרווח הבא מחושב לפי SM-2.
            </p>
            <div className="mt-4">
              <PrimaryButton onClick={() => setOverlay({ kind: 'vocab', filter: 'due' })}>התחל חזרה</PrimaryButton>
            </div>
          </div>
        </div>
      ) : state.mistakes.length === 0 ? (
        <div className="card mt-4 p-5 text-center">
          <p className="font-medium">בנק הטעויות ריק</p>
          <p className="mt-2 text-sm leading-6" style={{ color: 'var(--muted)' }}>
            כל טעות נשמרת כאן עם הסבר קצר. כרגע אין מה לתקן — זה סימן טוב. אפשר להתחיל אימון ולחזור לכאן אחר כך.
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-2">
          {state.mistakes.map((mistake) => (
            <div key={mistake.id} className="card p-3">
              <p className="text-xs" style={{ color: 'var(--mistake)' }}>
                {mistake.trap ? trapLabels[mistake.trap] : 'טעות לתרגול'}
              </p>
              <English block className="mt-1 text-sm">
                {mistake.prompt}
              </English>
              <p className="mt-2 text-sm">
                התשובה שלך:{' '}
                <English>{mistake.userAnswer || '—'}</English>
              </p>
              <p className="text-sm">
                נכון:{' '}
                <English>{mistake.correct}</English>
              </p>
              <p className="mt-2 text-sm leading-6" style={{ color: 'var(--muted)' }}>
                {mistake.explanationHe}
              </p>
              <button type="button" className="tap mt-2 text-sm underline" onClick={() => removeMistake(mistake.id)}>
                סימנתי כתוקן
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
