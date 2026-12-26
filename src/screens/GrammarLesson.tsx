import { useState } from 'react'
import { grammarById } from '../data/grammar'
import { English } from '../components/English'
import { FeedbackBanner } from '../components/FeedbackBanner'
import { PrimaryButton } from '../components/PrimaryButton'
import { SessionShell } from '../components/SessionShell'
import { useApp } from '../context/AppContext'

export function GrammarLesson({ id }: { id: string }) {
  const lesson = grammarById[id]
  const { setOverlay, addMistake, update, completeSession, state } = useApp()
  const [phase, setPhase] = useState<'learn' | 'drill' | 'done'>('learn')
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)

  if (!lesson) return null
  const drill = lesson.drills[index]
  const progress = phase === 'learn' ? 0.15 : phase === 'done' ? 1 : 0.2 + (index / lesson.drills.length) * 0.8

  const choose = (option: string) => {
    if (picked) return
    setPicked(option)
    if (option !== drill.answer) {
      addMistake({
        source: lesson.titleHe,
        prompt: drill.stem,
        userAnswer: option,
        correct: drill.answer,
        explanationHe: drill.feedbackHe,
        trap: drill.trap,
      })
    }
  }

  return (
    <SessionShell title={lesson.titleHe} minutes={lesson.minutes} progress={progress} onClose={() => setOverlay(null)}>
      {phase === 'learn' && (
        <div>
          <div className="card p-4">
            <English className="text-sm" style={{ color: 'var(--academic)' }}>
              {lesson.titleEn}
            </English>
            <p className="mt-3 text-sm leading-7">{lesson.explanationHe}</p>
            <div className="mt-4 space-y-3">
              {lesson.examples.map((example) => (
                <div key={example.en}>
                  <English block className="text-sm font-medium">
                    {example.en}
                  </English>
                  <p className="text-sm" style={{ color: 'var(--muted)' }}>
                    {example.he}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <PrimaryButton tone="academic" onClick={() => setPhase('drill')}>
              התחל תרגול
            </PrimaryButton>
          </div>
        </div>
      )}

      {phase === 'drill' && drill && (
        <div>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            {drill.promptHe}
          </p>
          <English block className="card mt-3 p-4 text-lg font-medium">
            {drill.stem}
          </English>
          <div className="mt-3 space-y-2">
            {drill.options.map((option) => (
              <button
                key={option}
                type="button"
                className="card tap w-full px-4 py-3 text-left"
                onClick={() => choose(option)}
              >
                <English>{option}</English>
              </button>
            ))}
          </div>
          {picked && (
            <>
              <FeedbackBanner ok={picked === drill.answer} text={picked === drill.answer ? drill.feedbackHe : `לא מדויק. ${drill.feedbackHe}`} />
              <div className="mt-4">
                <PrimaryButton
                  tone="academic"
                  onClick={() => {
                    if (index + 1 >= lesson.drills.length) setPhase('done')
                    else {
                      setIndex((value) => value + 1)
                      setPicked(null)
                    }
                  }}
                >
                  המשך
                </PrimaryButton>
              </div>
            </>
          )}
        </div>
      )}

      {phase === 'done' && (
        <div className="card p-5 text-center">
          <p className="text-lg font-semibold">היחידה הושלמה</p>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
            חזרה קצרה על הכלל תעזור לפני המבחן הבא.
          </p>
          <div className="mt-4">
            <PrimaryButton
              tone="academic"
              onClick={() => {
                if (!state.grammarDone.includes(lesson.id)) {
                  update({ grammarDone: [...state.grammarDone, lesson.id] })
                }
                completeSession(lesson.minutes)
                setOverlay(null)
              }}
            >
              סיום
            </PrimaryButton>
          </div>
        </div>
      )}
    </SessionShell>
  )
}
