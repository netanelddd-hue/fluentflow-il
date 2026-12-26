import { useEffect, useState } from 'react'
import { placementQuestions } from '../data/placement'
import { English } from '../components/English'
import { PrimaryButton } from '../components/PrimaryButton'
import { SessionShell } from '../components/SessionShell'
import { useApp } from '../context/AppContext'
import { scorePlacement } from '../lib/placement'

export function Placement() {
  const { update, setOverlay } = useApp()
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [seconds, setSeconds] = useState(60)
  const [done, setDone] = useState(false)
  const question = placementQuestions[index]

  useEffect(() => {
    if (done) return
    const timer = window.setInterval(() => {
      setSeconds((value) => {
        if (value <= 1) {
          window.clearInterval(timer)
          setDone(true)
          return 0
        }
        return value - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [done])

  const finish = (nextAnswers: Record<string, string>) => {
    const level = scorePlacement(nextAnswers)
    update({ onboarded: true, cefr: level, placementDone: true })
    setOverlay(null)
  }

  if (done) {
    const level = scorePlacement(answers)
    return (
      <SessionShell title="בדיקת רמה" minutes={1} progress={1} onClose={() => finish(answers)}>
        <div className="card p-5 text-center">
          <p className="text-lg font-semibold">הרמה המומלצת</p>
          <English block className="mt-2 text-2xl font-bold">
            {level}
          </English>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
            אפשר לשנות את הרמה בכל רגע בפרופיל.
          </p>
          <div className="mt-4">
            <PrimaryButton onClick={() => finish(answers)}>התחל ללמוד</PrimaryButton>
          </div>
        </div>
      </SessionShell>
    )
  }

  return (
    <SessionShell title="בדיקת רמה" minutes={1} progress={index / placementQuestions.length} onClose={() => finish(answers)}>
      <p className="text-sm" style={{ color: 'var(--muted)' }}>
        נשארו {seconds} שניות
      </p>
      <p className="mt-3 text-sm">{question.promptHe}</p>
      <English block className="card mt-3 p-4 text-lg font-medium">
        {question.stem}
      </English>
      <div className="mt-3 space-y-2">
        {question.options.map((option) => (
          <button
            key={option}
            type="button"
            className="card tap w-full px-4 py-3 text-left"
            onClick={() => {
              const next = { ...answers, [question.id]: option }
              setAnswers(next)
              if (index + 1 >= placementQuestions.length) setDone(true)
              else setIndex((value) => value + 1)
            }}
          >
            <English>{option}</English>
          </button>
        ))}
      </div>
      <div className="mt-4">
        <PrimaryButton tone="neutral" onClick={() => finish(answers)}>
          דלג
        </PrimaryButton>
      </div>
    </SessionShell>
  )
}
