import type { AppState } from '../types'
import { addDays, diffDays, monthKey, todayKey } from './dates'

export function applyStreakOnOpen(state: AppState, today = todayKey()): AppState {
  const month = monthKey()
  let next: AppState = { ...state, freezeNotice: null }
  if (next.freezeMonth !== month) {
    next = { ...next, freezeMonth: month, freezesLeft: 2 }
  }
  if (next.minutesDate !== today) {
    next = { ...next, minutesDate: today, minutesToday: 0 }
  }
  if (!next.lastActiveDate) return next
  const gap = diffDays(next.lastActiveDate, today)
  if (gap <= 1) return next
  if (gap === 2 && next.freezesLeft > 0) {
    return {
      ...next,
      freezesLeft: next.freezesLeft - 1,
      lastActiveDate: addDays(today, -1),
      freezeNotice: 'השתמשנו בהקפאת רצף אחת כדי לשמור על הרצף.',
    }
  }
  return { ...next, streak: 0, freezeNotice: 'הרצף אופס אחרי יום שהוחמץ.' }
}

export function markActivity(state: AppState, minutes: number, today = todayKey()): AppState {
  let next = applyStreakOnOpen(state, today)
  if (next.lastActiveDate !== today) {
    next = {
      ...next,
      streak: next.lastActiveDate ? next.streak + 1 : 1,
      lastActiveDate: today,
    }
  }
  return {
    ...next,
    minutesToday: next.minutesToday + minutes,
    sessionsCompleted: next.sessionsCompleted + 1,
  }
}
