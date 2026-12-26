import { useMemo, useState } from 'react'
import { readingById } from '../data/readings'
import { English } from '../components/English'
import { FeedbackBanner } from '../components/FeedbackBanner'
import { PrimaryButton } from '../components/PrimaryButton'
import { SessionShell } from '../components/SessionShell'
import { useApp } from '../context/AppContext'
import { lookupGloss, tokenize } from '../lib/text'

export function ReadingLab({ id }: { id: string }) {
  const passage = readingById[id]
  const { setOverlay, addMistake, update, completeSession, state } = useApp()
  const [active, setActive] = useState<string | null>(null)
  const [qIndex, setQIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [phase, setPhase] = useState<'read' | 'quiz' | 'done'>('read')
  const tokens = useMemo(() => (passage ? tokenize(passage.text) : []), [passage])

  if (!passage) return null
  const question = passage.questions[qIndex]
  const gloss = active ? lookupGloss(active, passage.glossary) : undefined

  return (
    <SessionShell
      title={passage.titleHe}
      minutes={passage.minutes}
      progress={phase === 'read' ? 0.25 : phase === 'done' ? 1 : 0.4 + (qIndex / passage.questions.length) * 0.6}
      onClose={() => setOverlay(null)}
    >
      {phase === 'read' && (
        <div>
          <English block className="text-sm" style={{ color: 'var(--academic)' }}>
            {passage.title}
          </English>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
            לחצו על מילה באנגלית כדי לראות תרגום לעברית.
          </p>
          <English block className="card mt-3 p-4 text-[17px] leading-8">
            {tokens.map((token, index) =>
              token.isWord ? (
                <span
                  key={`${token.raw}-${index}`}
                  className={`word-token ${active === token.key ? 'active' : ''}`}
                  onClick={() => setActive(token.key)}
                >
                  {token.raw}
                </span>
              ) : (
                <span key={`${token.raw}-${index}`}>{token.raw}</span>
              ),
            )}
          </English>
          {active && (
            <div className="card mt-3 p-3 text-sm">
              <English className="font-semibold">{active}</English>
              <span className="mx-2">←</span>
              {gloss ?? 'אין תרגום במאגר למילה הזו.'}
            </div>
          )}
          <div className="mt-4">
            <PrimaryButton tone="academic" onClick={() => setPhase('quiz')}>
              לשאלות המבחן
            </PrimaryButton>
          </div>
        </div>
      )}

      {phase === 'quiz' && question && (
        <div>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            {question.kind === 'main' ? 'רעיון מרכזי' : question.kind === 'reference' ? 'הפניה' : 'הסקה'}
          </p>
          <English block className="mt-2 text-base font-medium">
            {question.question}
          </English>
          <div className="mt-3 space-y-2">
            {question.options.map((option, index) => (
              <button
                key={option}
                type="button"
                className="card tap w-full px-4 py-3 text-left"
                onClick={() => {
                  if (picked !== null) return
                  setPicked(index)
                  if (index !== question.answer) {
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
          {picked !== null && (
            <>
              <FeedbackBanner
                ok={picked === question.answer}
                text={picked === question.answer ? question.explanationHe : `לא מדויק. ${question.explanationHe}`}
              />
              <English block className="card mt-3 p-3 text-sm leading-7">
                {passage.text.split(question.evidence).map((part, index, arr) => (
                  <span key={`${part}-${index}`}>
                    {part}
                    {index < arr.length - 1 && <span className="evidence">{question.evidence}</span>}
                  </span>
                ))}
              </English>
              <div className="mt-4">
                <PrimaryButton
                  tone="academic"
                  onClick={() => {
                    if (qIndex + 1 >= passage.questions.length) setPhase('done')
                    else {
                      setQIndex((value) => value + 1)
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
          <p className="text-lg font-semibold">הקטע הושלם</p>
          <div className="mt-4">
            <PrimaryButton
              tone="academic"
              onClick={() => {
                if (!state.readingsDone.includes(passage.id)) update({ readingsDone: [...state.readingsDone, passage.id] })
                completeSession(passage.minutes)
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
