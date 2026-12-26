import { useMemo, useState } from 'react'
import { vocabulary } from '../data/vocabulary'
import { English } from '../components/English'
import { FeedbackBanner } from '../components/FeedbackBanner'
import { PrimaryButton } from '../components/PrimaryButton'
import { SessionShell } from '../components/SessionShell'
import { SpeakButton } from '../components/SpeakButton'
import { useApp } from '../context/AppContext'
import { reviewQueue } from '../lib/queue'
import { ratingLabels } from '../lib/sm2'
import type { Overlay, Rating } from '../types'

export function VocabStudy({ filter }: { filter: Extract<Overlay, { kind: 'vocab' }>['filter'] }) {
  const { state, setOverlay, reviewVocab, completeSession } = useApp()
  const deck = useMemo(() => {
    if (filter === 'due') {
      const queue = reviewQueue(state)
      return (queue.length ? queue : vocabulary).slice(0, 12)
    }
    const pool = vocabulary.filter((card) => {
      if (filter === 'academic') return card.track !== 'daily'
      if (filter === 'daily') return card.track === 'daily'
      if (filter === 'engineering') return card.track === 'engineering'
      return true
    })
    return (pool.length ? pool : vocabulary).slice(0, 12)
  }, [filter, state])

  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const card = deck[index]
  const done = index >= deck.length

  const rate = (rating: Rating) => {
    if (!card) return
    reviewVocab(card.id, rating)
    setFlipped(false)
    setIndex((value) => value + 1)
  }

  if (done) {
    return (
      <SessionShell title="חזרת כרטיסים" minutes={4} progress={1} onClose={() => setOverlay(null)}>
        <div className="card p-5 text-center">
          <p className="text-lg font-semibold">סיימתם את הסבב</p>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
            המרווחים עודכנו. כרטיס שדורג כקל יחזור מאוחר יותר.
          </p>
          <div className="mt-4">
            <PrimaryButton
              onClick={() => {
                completeSession(3)
                setOverlay(null)
              }}
            >
              חזרה
            </PrimaryButton>
          </div>
        </div>
      </SessionShell>
    )
  }

  return (
    <SessionShell title="כרטיסי אוצר מילים" minutes={4} progress={index / deck.length} onClose={() => setOverlay(null)}>
      <button type="button" className="card w-full p-5 text-center" onClick={() => setFlipped(true)}>
        <English block className="text-3xl font-semibold">
          {card.en}
        </English>
        <English block className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
          {card.ipa}
        </English>
        {flipped ? (
          <div className="mt-4">
            <p className="text-xl font-medium">{card.he}</p>
            <English block className="mt-3 text-sm">
              {card.example}
            </English>
            <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
              {card.exampleHe}
            </p>
          </div>
        ) : (
          <p className="mt-6 text-sm" style={{ color: 'var(--muted)' }}>
            לחצו כדי לחשוף את התרגום
          </p>
        )}
      </button>
      <div className="mt-3 flex justify-center">
        <SpeakButton text={card.en} />
      </div>
      {flipped && (
        <>
          <FeedbackBanner ok text={`המשמעות: ${card.he}. חזרו על המשפט בקול פעם אחת.`} />
          <div className="mt-4 grid grid-cols-2 gap-2">
            {(['forgot', 'hard', 'good', 'easy'] as Rating[]).map((rating) => (
              <button
                key={rating}
                type="button"
                className="tap rounded-xl py-3 text-sm font-medium"
                style={{
                  background:
                    rating === 'forgot' ? 'var(--mistake-dim)' : rating === 'easy' ? 'var(--ok-dim)' : 'var(--bg-soft)',
                }}
                onClick={() => rate(rating)}
              >
                {ratingLabels[rating]}
              </button>
            ))}
          </div>
        </>
      )}
    </SessionShell>
  )
}
