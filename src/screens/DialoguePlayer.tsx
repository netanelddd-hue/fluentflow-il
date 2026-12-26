import { useState } from 'react'
import { dialogueById } from '../data/dialogues'
import { English } from '../components/English'
import { FeedbackBanner } from '../components/FeedbackBanner'
import { PrimaryButton } from '../components/PrimaryButton'
import { SessionShell } from '../components/SessionShell'
import { SpeakButton } from '../components/SpeakButton'
import { useApp } from '../context/AppContext'

export function DialoguePlayer({ id }: { id: string }) {
  const dialogue = dialogueById[id]
  const { setOverlay, addMistake, update, completeSession, state } = useApp()
  const [turn, setTurn] = useState(0)
  const [phase, setPhase] = useState<'play' | 'check' | 'done'>('play')
  const [picked, setPicked] = useState<string | null>(null)

  if (!dialogue) return null
  const current = dialogue.turns[turn]

  return (
    <SessionShell
      title={dialogue.titleHe}
      minutes={dialogue.minutes}
      progress={phase === 'done' ? 1 : phase === 'check' ? 0.85 : (turn + 1) / (dialogue.turns.length + 1)}
      onClose={() => setOverlay(null)}
    >
      {phase === 'play' && current && (
        <div>
          <p className="text-sm leading-6" style={{ color: 'var(--muted)' }}>
            {dialogue.sceneHe}
          </p>
          <div className="card mt-3 p-4">
            <p className="text-xs" style={{ color: 'var(--everyday)' }}>
              {current.speaker}
            </p>
            <English block className="mt-2 text-xl font-medium">
              {current.en}
            </English>
            <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
              {current.he}
            </p>
            <div className="mt-3">
              <SpeakButton text={current.en} />
            </div>
          </div>
          <div className="mt-4">
            <PrimaryButton
              onClick={() => {
                if (turn + 1 >= dialogue.turns.length) setPhase('check')
                else setTurn((value) => value + 1)
              }}
            >
              {turn + 1 >= dialogue.turns.length ? 'לשאלת הבנה' : 'התור הבא'}
            </PrimaryButton>
          </div>
        </div>
      )}

      {phase === 'check' && (
        <div>
          <p className="text-sm">{dialogue.check.promptHe}</p>
          <div className="mt-3 space-y-2">
            {dialogue.check.options.map((option) => (
              <button
                key={option}
                type="button"
                className="card tap w-full px-4 py-3 text-left"
                onClick={() => {
                  if (picked) return
                  setPicked(option)
                  if (option !== dialogue.check.answer) {
                    addMistake({
                      source: dialogue.titleHe,
                      prompt: dialogue.check.promptHe,
                      userAnswer: option,
                      correct: dialogue.check.answer,
                      explanationHe: dialogue.check.feedbackHe,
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
                ok={picked === dialogue.check.answer}
                text={picked === dialogue.check.answer ? dialogue.check.feedbackHe : `לא מדויק. ${dialogue.check.feedbackHe}`}
              />
              <div className="mt-4">
                <PrimaryButton onClick={() => setPhase('done')}>סיום</PrimaryButton>
              </div>
            </>
          )}
        </div>
      )}

      {phase === 'done' && (
        <div className="card p-5 text-center">
          <p className="text-lg font-semibold">הדיאלוג הושלם</p>
          <div className="mt-4">
            <PrimaryButton
              onClick={() => {
                if (!state.dialoguesDone.includes(dialogue.id)) {
                  update({ dialoguesDone: [...state.dialoguesDone, dialogue.id] })
                }
                completeSession(dialogue.minutes)
                setOverlay(null)
              }}
            >
              חזרה
            </PrimaryButton>
          </div>
        </div>
      )}
    </SessionShell>
  )
}
