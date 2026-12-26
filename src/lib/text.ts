import { vocabulary } from '../data/vocabulary'

const globalGlossary: Record<string, string> = {
  the: 'ה־ (מיודע)',
  a: 'אחד / תווית לא מיודעת',
  an: 'אחד / תווית לפני תנועה',
  and: 'ו־',
  or: 'או',
  of: 'של',
  to: 'אל / ל־',
  for: 'עבור / למשך',
  in: 'ב־ / בתוך',
  on: 'על',
  at: 'ב־ (שעה או נקודה)',
  from: 'מ־',
  with: 'עם',
  by: 'על ידי',
  as: 'כ־',
  if: 'אם',
  is: 'הוא / היא / זה',
  are: 'הם / הן',
  was: 'היה / הייתה',
  were: 'היו',
  be: 'להיות',
  can: 'יכול',
  must: 'חייב',
  also: 'גם',
  not: 'לא',
  there: 'שם / יש',
  this: 'זה / זו',
  that: 'ש־ / ההוא',
  it: 'זה',
  they: 'הם',
  we: 'אנחנו',
  you: 'אתה / אתם',
  i: 'אני',
  he: 'הוא',
  she: 'היא',
  near: 'ליד',
  how: 'איך',
  what: 'מה',
  where: 'איפה',
  when: 'מתי',
  three: 'שלושה',
  two: 'שניים',
  eight: 'שמונה',
  first: 'ראשון',
  second: 'שני',
  more: 'יותר',
  than: 'מ־ / מאשר',
  then: 'אז',
  so: 'כך / לכן',
  but: 'אבל',
  because: 'כי',
}
for (const card of vocabulary) {
  globalGlossary[card.en.toLowerCase()] = card.he
}

export type Token = {
  raw: string
  key: string
  isWord: boolean
}

export function tokenize(text: string): Token[] {
  return text.split(/(\s+)/).map((raw) => {
    const key = raw.toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/gi, '')
    return { raw, key, isWord: /[a-z]/i.test(raw) }
  })
}

export function lookupGloss(word: string, extra: Record<string, string> = {}): string | undefined {
  const key = word.toLowerCase()
  return extra[key] ?? extra[word] ?? globalGlossary[key]
}

export function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ')
}
