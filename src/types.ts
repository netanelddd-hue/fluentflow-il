export type Cefr = 'Pre-A1' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1'
export type Track = 'academic' | 'everyday'
export type Theme = 'dark' | 'light'
export type Tab = 'home' | 'academic' | 'everyday' | 'reviews' | 'profile'
export type Rating = 'forgot' | 'hard' | 'good' | 'easy'
export type Trap =
  | 'be-verb'
  | 'preposition'
  | 'literal'
  | 'do-make'
  | 'hear-listen'
  | 'article'
  | 'tense'

export type VocabCard = {
  id: string
  en: string
  he: string
  ipa: string
  cefr: Cefr
  track: 'daily' | 'academic' | 'engineering'
  example: string
  exampleHe: string
  trap?: Trap
}

export type GrammarDrill = {
  id: string
  promptHe: string
  stem: string
  options: string[]
  answer: string
  feedbackHe: string
  trap?: Trap
}

export type GrammarLesson = {
  id: string
  titleHe: string
  titleEn: string
  cefr: Cefr
  minutes: number
  explanationHe: string
  examples: { en: string; he: string }[]
  drills: GrammarDrill[]
}

export type ReadingQuestion = {
  id: string
  kind: 'main' | 'reference' | 'inference'
  question: string
  options: string[]
  answer: number
  evidence: string
  explanationHe: string
}

export type ReadingPassage = {
  id: string
  title: string
  titleHe: string
  cefr: Cefr
  minutes: number
  text: string
  glossary: Record<string, string>
  questions: ReadingQuestion[]
}

export type DialogueTurn = {
  speaker: string
  en: string
  he: string
}

export type Dialogue = {
  id: string
  titleHe: string
  titleEn: string
  sceneHe: string
  cefr: Cefr
  minutes: number
  turns: DialogueTurn[]
  check: {
    promptHe: string
    options: string[]
    answer: string
    feedbackHe: string
  }
}

export type PhraseChunk = {
  id: string
  en: string
  he: string
  ipa: string
  cefr: Cefr
}

export type PlacementQuestion = {
  id: string
  promptHe: string
  stem: string
  options: string[]
  answer: string
  level: Cefr
}

export type Sm2State = {
  ease: number
  interval: number
  repetitions: number
  due: string
  lastRating?: Rating
}

export type Mistake = {
  id: string
  source: string
  prompt: string
  userAnswer: string
  correct: string
  explanationHe: string
  trap?: Trap
  createdAt: string
}

export type AppState = {
  version: 1
  onboarded: boolean
  cefr: Cefr
  placementDone: boolean
  track: Track
  theme: Theme
  dailyGoalMin: 3 | 5 | 10
  streak: number
  lastActiveDate: string | null
  freezesLeft: number
  freezeMonth: string
  freezeNotice: string | null
  cards: Record<string, Sm2State>
  mistakes: Mistake[]
  grammarDone: string[]
  readingsDone: string[]
  dialoguesDone: string[]
  minutesToday: number
  minutesDate: string
  aiEnabled: boolean
  aiKey: string
  sessionsCompleted: number
}

export type Overlay =
  | { kind: 'daily' }
  | { kind: 'grammar'; id: string }
  | { kind: 'reading'; id: string }
  | { kind: 'dialogue'; id: string }
  | { kind: 'shadow' }
  | { kind: 'vocab'; filter: 'due' | 'academic' | 'daily' | 'engineering' | 'all' }
  | { kind: 'placement' }
  | { kind: 'phrases' }
