import { vocabulary } from '../data/vocabulary'
import type { AppState, Cefr, VocabCard } from '../types'
import { isDue } from './sm2'
import { CEFR_ORDER } from './storage'

export function allowedLevels(level: Cefr): Cefr[] {
  const index = CEFR_ORDER.indexOf(level)
  return CEFR_ORDER.slice(0, Math.max(index, 1) + 1)
}

export function reviewQueue(state: AppState, newLimit = 8): VocabCard[] {
  const allowed = new Set(allowedLevels(state.cefr))
  const reviews = vocabulary.filter((card) => state.cards[card.id] && isDue(state.cards[card.id]))
  const fresh = vocabulary
    .filter((card) => !state.cards[card.id] && allowed.has(card.cefr))
    .slice(0, newLimit)
  return [...reviews, ...fresh]
}
