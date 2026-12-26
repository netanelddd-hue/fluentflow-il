import { dialogues } from '../data/dialogues'
import { phrases } from '../data/phrases'
import { DurationBadge } from '../components/DurationBadge'
import { English } from '../components/English'
import { useApp } from '../context/AppContext'

export function Everyday() {
  const { setOverlay } = useApp()

  return (
    <div className="screen fade-in">
      <h1 className="text-2xl font-bold">אנגלית ליום יום</h1>
      <p className="mt-2 text-sm leading-6" style={{ color: 'var(--muted)' }}>
        דיאלוגים אמיתיים, ביטויים מוכנים, ומעבדת הגייה עם האזנה וחזרה בקול.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" className="card tap p-4 text-right" onClick={() => setOverlay({ kind: 'shadow' })}>
          <p className="font-medium">מעבדת הגייה</p>
          <p className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>
            0.75x · 1.0x · 1.25x
          </p>
        </button>
        <button type="button" className="card tap p-4 text-right" onClick={() => setOverlay({ kind: 'phrases' })}>
          <p className="font-medium">ביטויים</p>
          <p className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>
            {phrases.length} משפטי מפתח
          </p>
        </button>
      </div>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-semibold">דיאלוגים קצרים</h2>
        <div className="space-y-2">
          {dialogues.map((dialogue) => (
            <button
              key={dialogue.id}
              type="button"
              className="card tap flex w-full items-center justify-between p-3 text-right"
              onClick={() => setOverlay({ kind: 'dialogue', id: dialogue.id })}
            >
              <div>
                <p className="font-medium">{dialogue.titleHe}</p>
                <English className="text-xs" style={{ color: 'var(--muted)' }}>
                  {dialogue.titleEn}
                </English>
              </div>
              <DurationBadge minutes={dialogue.minutes} />
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
