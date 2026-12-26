import type { Cefr } from '../types'
import { placementQuestions } from '../data/placement'
import { CEFR_ORDER } from './storage'

export function scorePlacement(answers: Record<string, string>): Cefr {
  let highest: Cefr = 'Pre-A1'
  for (const question of placementQuestions) {
    if (answers[question.id] === question.answer) {
      if (CEFR_ORDER.indexOf(question.level) > CEFR_ORDER.indexOf(highest)) {
        highest = question.level
      }
    }
  }
  const correct = placementQuestions.filter((question) => answers[question.id] === question.answer).length
  if (correct <= 2) return 'Pre-A1'
  if (correct <= 3) return 'A1'
  if (correct <= 5) return 'A2'
  if (correct <= 6) return 'B1'
  if (correct <= 7) return 'B2'
  return highest === 'B2' ? 'C1' : highest
}
