import { grammarLessons } from '../data/grammar'
import { readings } from '../data/readings'
import { vocabulary } from '../data/vocabulary'
import { DurationBadge } from '../components/DurationBadge'
import { English } from '../components/English'
import { useApp } from '../context/AppContext'

export function Academic() {
  const { state, setOverlay } = useApp()
  const examVocab = vocabulary.filter((card) => card.track !== 'daily').length

  return (
    <div className="screen fade-in">
      <h1 className="text-2xl font-bold">אקדמי ומבחנים</h1>
      <p className="mt-2 text-sm leading-6" style={{ color: 'var(--muted)' }}>
        דקדוק, מעבדת קריאה עם תרגום בנגיעה, ואוצר מילים למבחן ולתואר.
      </p>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">יחידות דקדוק</h2>
        <div className="space-y-2">
          {grammarLessons.map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              className="card tap flex w-full items-center justify-between p-3 text-right"
              onClick={() => setOverlay({ kind: 'grammar', id: lesson.id })}
            >
              <div>
                <p className="font-medium">{lesson.titleHe}</p>
                <English className="text-xs" style={{ color: 'var(--muted)' }}>
                  {lesson.titleEn}
                </English>
              </div>
              <div className="flex items-center gap-2">
                {state.grammarDone.includes(lesson.id) && <span className="text-xs" style={{ color: 'var(--academic)' }}>הושלם</span>}
                <DurationBadge minutes={lesson.minutes} />
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-semibold">מעבדת קריאה</h2>
        <div className="space-y-2">
          {readings.map((passage) => (
            <button
              key={passage.id}
              type="button"
              className="card tap flex w-full items-center justify-between p-3 text-right"
              onClick={() => setOverlay({ kind: 'reading', id: passage.id })}
            >
              <div>
                <p className="font-medium">{passage.titleHe}</p>
                <English className="text-xs" style={{ color: 'var(--muted)' }}>
                  {passage.title}
                </English>
              </div>
              <DurationBadge minutes={passage.minutes} />
            </button>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-semibold">אוצר מילים למבחן</h2>
        <button
          type="button"
          className="card tap w-full p-4 text-right"
          onClick={() => setOverlay({ kind: 'vocab', filter: 'academic' })}
        >
          <p className="font-medium">רשימה אקדמית והנדסית</p>
          <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
            {examVocab} כרטיסים · AWL ומונחי הנדסה בסיסיים
          </p>
        </button>
      </section>
    </div>
  )
}
