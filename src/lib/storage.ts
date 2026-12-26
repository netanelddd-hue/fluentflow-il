import type { AppState, Cefr } from '../types'
import { monthKey, todayKey } from './dates'
import { applyStreakOnOpen } from './streak'

export const STORAGE_KEY = 'fluentflow-il-v1'

export const CEFR_ORDER: Cefr[] = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1']

export function defaultState(): AppState {
  return {
    version: 1,
    onboarded: false,
    cefr: 'Pre-A1',
    placementDone: false,
    track: 'academic',
    theme: 'dark',
    dailyGoalMin: 5,
    streak: 0,
    lastActiveDate: null,
    freezesLeft: 2,
    freezeMonth: monthKey(),
    freezeNotice: null,
    cards: {},
    mistakes: [],
    grammarDone: [],
    readingsDone: [],
    dialoguesDone: [],
    minutesToday: 0,
    minutesDate: todayKey(),
    aiEnabled: false,
    aiKey: '',
    sessionsCompleted: 0,
  }
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return applyStreakOnOpen(defaultState())
    const parsed = JSON.parse(raw) as unknown
    if (!isBackup(parsed)) return applyStreakOnOpen(defaultState())
    const merged: AppState = { ...defaultState(), ...parsed, version: 1 }
    return applyStreakOnOpen(merged)
  } catch {
    return applyStreakOnOpen(defaultState())
  }
}

export function saveState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function exportState(state: AppState): string {
  return JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2)
}

function isBackup(value: unknown): value is Partial<AppState> {
  if (!value || typeof value !== 'object') return false
  const parsed = value as Partial<AppState>
  return (
    parsed.version === 1 &&
    typeof parsed.onboarded === 'boolean' &&
    typeof parsed.cards === 'object' &&
    parsed.cards !== null &&
    Array.isArray(parsed.mistakes)
  )
}

export function importState(raw: string): AppState {
  const parsed = JSON.parse(raw) as unknown
  if (!isBackup(parsed)) {
    throw new Error('invalid')
  }
  return applyStreakOnOpen({ ...defaultState(), ...parsed, version: 1, freezeNotice: null })
}

export function cefrLabel(level: Cefr): string {
  if (level === 'Pre-A1' || level === 'A1') return 'Pre-A1 / A1'
  return level
}

export function cefrProgress(state: AppState): number {
  const grammar = state.grammarDone.length / 8
  const readings = state.readingsDone.length / 6
  const dialogues = state.dialoguesDone.length / 6
  const mastered = Object.values(state.cards).filter((card) => card.repetitions >= 2).length / 40
  return Math.min(1, grammar * 0.3 + readings * 0.25 + dialogues * 0.2 + Math.min(1, mastered) * 0.25)
}

export const trapLabels: Record<string, string> = {
  'be-verb': 'חסר is/are',
  preposition: 'בלבול in/on/at',
  literal: 'תרגום מילולי',
  'do-make': 'do מול make',
  'hear-listen': 'hear מול listen',
  article: 'תווית a/an/the',
  tense: 'זמן פועל',
}
