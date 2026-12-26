import type { Rating, Sm2State } from '../types'
import { addDays, todayKey } from './dates'

const QUALITY: Record<Rating, number> = {
  forgot: 1,
  hard: 3,
  good: 4,
  easy: 5,
}

export function createCardState(due = todayKey()): Sm2State {
  return { ease: 2.5, interval: 0, repetitions: 0, due }
}

export function reviewCard(prev: Sm2State | undefined, rating: Rating, today = todayKey()): Sm2State {
  const state = prev ?? createCardState(today)
  const quality = QUALITY[rating]
  let { ease, interval, repetitions } = state

  if (quality < 3) {
    repetitions = 0
    interval = 1
  } else {
    if (repetitions === 0) interval = 1
    else if (repetitions === 1) interval = rating === 'easy' ? 4 : 6
    else interval = Math.max(1, Math.round(interval * ease * (rating === 'hard' ? 0.85 : 1)))
    repetitions += 1
  }

  ease = Math.max(1.3, ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)))
  return {
    ease,
    interval,
    repetitions,
    due: addDays(today, interval),
    lastRating: rating,
  }
}

export function isDue(state: Sm2State | undefined, today = todayKey()): boolean {
  if (!state) return true
  return state.due <= today
}

export const ratingLabels: Record<Rating, string> = {
  forgot: 'שכחתי',
  hard: 'קשה',
  good: 'טוב',
  easy: 'קל',
}
