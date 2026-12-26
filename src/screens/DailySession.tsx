import { useMemo, useState } from 'react'
import { grammarLessons } from '../data/grammar'
import { readings } from '../data/readings'
import { dialogues } from '../data/dialogues'
import { vocabulary } from '../data/vocabulary'
import { English } from '../components/English'
import { FeedbackBanner } from '../components/FeedbackBanner'
import { PrimaryButton } from '../components/PrimaryButton'
import { SessionShell } from '../components/SessionShell'
import { SpeakButton } from '../components/SpeakButton'
import { useApp } from '../context/AppContext'
import { reviewQueue } from '../lib/queue'
import { ratingLabels } from '../lib/sm2'
import type { Rating } from '../types'

type Step =
  | { kind: 'vocab'; id: string }
  | { kind: 'grammar' }
  | { kind: 'track' }
  | { kind: 'done' }

export function DailySession() {
  const { state, setOverlay, reviewVocab, addMistake, completeSession } = useApp()
  const cards = useMemo(() => {
    const queue = reviewQueue(state)
    return (queue.length ? queue : vocabulary).slice(0, 4)
  }, [state])
  const lesson = grammarLessons.find((item) => !state.grammarDone.includes(item.id)) ?? grammarLessons[0]
  const drill = lesson.drills[0]
  const passage = readings.find((item) => !state.readingsDone.includes(item.id)) ?? readings[0]
  const dialogue = dialogues.find((item) => !state.dialoguesDone.includes(item.id)) ?? dialogues[0]

  const steps: Step[] = [
    ...cards.map((card) => ({ kind: 'vocab' as const, id: card.id })),
    { kind: 'grammar' },
    { kind: 'track' },
    { kind: 'done' },
  ]

  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [picked, setPicked] = useState<string | null>(null)
  const step = steps[index]
  const progress = index / (steps.length - 1)

  const next = () => {
    setFlipped(false)
    setPicked(null)
    setIndex((value) => Math.min(value + 1, steps.length - 1))
  }

  if (step.kind === 'done') {
    return (
      <SessionShell title="אימון יומי" minutes={4} progress={1} onClose={() => setOverlay(null)}>
        <div className="card p-5 text-center">
          <p className="text-lg font-semibold">האימון הושלם</p>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
            הרצף עודכן. מחר מחכה סבב חזרה קצר.
          </p>
          <div className="mt-4">
            <PrimaryButton
              onClick={() => {
                completeSession(4)
                setOverlay(null)
              }}
            >
              חזרה להיום
            </PrimaryButton>
          </div>
        </div>
      </SessionShell>
    )
  }

  if (step.kind === 'vocab') {
    const card = vocabulary.find((item) => item.id === step.id)!
    return (
      <SessionShell title="אימון יומי" minutes={4} progress={progress} onClose={() => setOverlay(null)}>
        <button type="button" className="card w-full p-5 text-center" onClick={() => setFlipped(true)}>
          <English block className="text-3xl font-semibold">
            {card.en}
          </English>
          {flipped ? (
            <>
              <p className="mt-3 text-xl">{card.he}</p>
              <English block className="mt-2 text-sm">
                {card.example}
              </English>
            </>
          ) : (
            <p className="mt-5 text-sm" style={{ color: 'var(--muted)' }}>
              לחצו לחשיפת התרגום
            </p>
          )}
        </button>
        <div className="mt-3 flex justify-center">
          <SpeakButton text={card.en} />
        </div>
        {flipped && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            {(['forgot', 'hard', 'good', 'easy'] as Rating[]).map((rating) => (
              <button
                key={rating}
                type="button"
                className="tap rounded-xl py-3 text-sm"
                style={{ background: 'var(--bg-soft)' }}
                onClick={() => {
                  reviewVocab(card.id, rating)
                  next()
                }}
              >
                {ratingLabels[rating]}
              </button>
            ))}
          </div>
        )}
      </SessionShell>
    )
  }

  if (step.kind === 'grammar') {
    return (
      <SessionShell title="אימון יומי" minutes={4} progress={progress} onClose={() => setOverlay(null)}>
        <p className="text-sm">{drill.promptHe}</p>
        <English block className="card mt-3 p-4 text-lg">
          {drill.stem}
        </English>
        <div className="mt-3 space-y-2">
          {drill.options.map((option) => (
            <button
              key={option}
              type="button"
              className="card tap w-full px-4 py-3 text-left"
              onClick={() => {
                if (picked) return
                setPicked(option)
                if (option !== drill.answer) {
                  addMistake({
                    source: 'אימון יומי',
                    prompt: drill.stem,
                    userAnswer: option,
                    correct: drill.answer,
                    explanationHe: drill.feedbackHe,
                    trap: drill.trap,
                  })
                }
              }}
            >
              <English>{option}</English>
            </button>
          ))}
        </div>
        {picked && (
          <>
            <FeedbackBanner ok={picked === drill.answer} text={picked === drill.answer ? drill.feedbackHe : `לא מדויק. ${drill.feedbackHe}`} />
            <div className="mt-4">
              <PrimaryButton onClick={next}>המשך</PrimaryButton>
            </div>
          </>
        )}
      </SessionShell>
    )
  }

  if (state.track === 'academic') {
    const question = passage.questions[0]
    return (
      <SessionShell title="אימון יומי" minutes={4} progress={progress} onClose={() => setOverlay(null)}>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          קטע קריאה קצר
        </p>
        <English block className="card mt-3 p-4 text-sm leading-7">
          {passage.text}
        </English>
        <English block className="mt-3 text-sm font-medium">
          {question.question}
        </English>
        <div className="mt-3 space-y-2">
          {question.options.map((option) => (
            <button
              key={option}
              type="button"
              className="card tap w-full px-4 py-3 text-left"
              onClick={() => {
                if (picked) return
                setPicked(option)
                if (option !== question.options[question.answer]) {
                  addMistake({
                    source: passage.titleHe,
                    prompt: question.question,
                    userAnswer: option,
                    correct: question.options[question.answer],
                    explanationHe: question.explanationHe,
                  })
                }
              }}
            >
              <English>{option}</English>
            </button>
          ))}
        </div>
        {picked && (
          <>
            <FeedbackBanner
              ok={picked === question.options[question.answer]}
              text={picked === question.options[question.answer] ? question.explanationHe : `לא מדויק. ${question.explanationHe}`}
            />
            <div className="mt-4">
              <PrimaryButton onClick={next}>סיום האימון</PrimaryButton>
            </div>
          </>
        )}
      </SessionShell>
    )
  }

  const line = dialogue.turns[1]
  return (
    <SessionShell title="אימון יומי" minutes={4} progress={progress} onClose={() => setOverlay(null)}>
      <p className="text-sm">{dialogue.sceneHe}</p>
      <div className="card mt-3 p-4">
        <English block className="text-lg font-medium">
          {line.en}
        </English>
        <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
          {line.he}
        </p>
        <div className="mt-3">
          <SpeakButton text={line.en} rate={0.75} />
        </div>
      </div>
      <FeedbackBanner ok text="האזינו, חזרו על המשפט בקול, ואז המשיכו." />
      <div className="mt-4">
        <PrimaryButton onClick={next}>סיום האימון</PrimaryButton>
      </div>
    </SessionShell>
  )
}
