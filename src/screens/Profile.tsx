import { useRef, useState } from 'react'
import { English } from '../components/English'
import { PrimaryButton } from '../components/PrimaryButton'
import { useApp } from '../context/AppContext'
import { CEFR_ORDER, exportState, importState } from '../lib/storage'
import type { Cefr } from '../types'

export function Profile() {
  const { state, update, setOverlay } = useApp()
  const fileRef = useRef<HTMLInputElement>(null)
  const [aiOpen, setAiOpen] = useState(false)
  const [message, setMessage] = useState('')

  const download = () => {
    const blob = new Blob([exportState(state)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'fluentflow-il-backup.json'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('הגיבוי ירד למכשיר.')
  }

  return (
    <div className="screen fade-in">
      <h1 className="text-2xl font-bold">פרופיל</h1>

      <section className="card mt-4 p-4">
        <h2 className="font-semibold">מפת רמות</h2>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {CEFR_ORDER.map((level) => (
            <button
              key={level}
              type="button"
              className="tap rounded-full px-3 py-2 text-sm"
              style={{
                background: state.cefr === level ? 'var(--academic-dim)' : 'var(--bg-soft)',
                color: state.cefr === level ? 'var(--academic)' : 'var(--text)',
              }}
              onClick={() => update({ cefr: level as Cefr })}
            >
              <English>{level}</English>
            </button>
          ))}
        </div>
      </section>

      <section className="card mt-3 p-4">
        <h2 className="font-semibold">יעד יומי</h2>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {([3, 5, 10] as const).map((goal) => (
            <button
              key={goal}
              type="button"
              className="tap rounded-xl py-2 text-sm"
              style={{ background: state.dailyGoalMin === goal ? 'var(--everyday-dim)' : 'var(--bg-soft)' }}
              onClick={() => update({ dailyGoalMin: goal })}
            >
              {goal} דק'
            </button>
          ))}
        </div>
      </section>

      <section className="card mt-3 p-4">
        <h2 className="font-semibold">תצוגה</h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            className="tap rounded-xl py-2 text-sm"
            style={{ background: state.theme === 'dark' ? 'var(--bg-soft)' : 'transparent' }}
            onClick={() => update({ theme: 'dark' })}
          >
            כהה
          </button>
          <button
            type="button"
            className="tap rounded-xl py-2 text-sm"
            style={{ background: state.theme === 'light' ? 'var(--bg-soft)' : 'transparent' }}
            onClick={() => update({ theme: 'light' })}
          >
            בהיר
          </button>
        </div>
      </section>

      <section className="card mt-3 space-y-3 p-4">
        <h2 className="font-semibold">גיבוי והגדרות</h2>
        <PrimaryButton tone="neutral" onClick={() => setOverlay({ kind: 'placement' })}>
          איפוס / בדיקת רמה מחדש
        </PrimaryButton>
        <PrimaryButton tone="neutral" onClick={download}>
          ייצוא גיבוי JSON
        </PrimaryButton>
        <PrimaryButton tone="neutral" onClick={() => fileRef.current?.click()}>
          ייבוא גיבוי JSON
        </PrimaryButton>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={async (event) => {
            const file = event.target.files?.[0]
            if (!file) return
            try {
              const text = await file.text()
              update(importState(text))
              setMessage('הגיבוי יובא בהצלחה.')
            } catch {
              setMessage('הקובץ לא תקין. נסו קובץ גיבוי של FluentFlow.')
            }
            event.target.value = ''
          }}
        />
        {message && <p className="text-sm" style={{ color: 'var(--muted)' }}>{message}</p>}
      </section>

      <section className="card mt-3 p-4">
        <button type="button" className="tap flex w-full items-center justify-between text-right" onClick={() => setAiOpen((open) => !open)}>
          <span className="font-semibold">Advanced AI Key (Optional)</span>
          <span className="text-sm" style={{ color: 'var(--muted)' }}>
            {aiOpen ? 'הסתר' : 'הצג'}
          </span>
        </button>
        {aiOpen && (
          <div className="mt-3 space-y-3">
            <p className="text-sm leading-6" style={{ color: 'var(--muted)' }}>
              כבוי כברירת מחדל. האפליקציה עובדת במלואה בלי מפתח. אם תדביקו מפתח, הוא יישמר רק במכשיר ולא יישלח לשום שרת.
            </p>
            <label className="flex items-center justify-between gap-3 text-sm">
              הפעלת שדה המפתח
              <input
                type="checkbox"
                checked={state.aiEnabled}
                onChange={(event) => update({ aiEnabled: event.target.checked })}
              />
            </label>
            <input
              dir="ltr"
              lang="en"
              className="en w-full rounded-xl border px-3 py-3"
              style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--text)' }}
              placeholder="sk-..."
              disabled={!state.aiEnabled}
              value={state.aiKey}
              onChange={(event) => update({ aiKey: event.target.value })}
            />
          </div>
        )}
      </section>
    </div>
  )
}
