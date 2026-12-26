import type { PlacementQuestion } from '../types'

export const placementQuestions: PlacementQuestion[] = [
  { id: 'pl1', promptHe: 'בחרו את הצורה הנכונה.', stem: 'I ___ a student.', options: ['am', 'is', 'are', 'be'], answer: 'am', level: 'Pre-A1' },
  { id: 'pl2', promptHe: 'בחרו את המילה הנכונה.', stem: 'She ___ to school every day.', options: ['go', 'goes', 'going', 'gone'], answer: 'goes', level: 'A1' },
  { id: 'pl3', promptHe: 'בחרו מילת יחס.', stem: 'The meeting is ___ Monday.', options: ['in', 'on', 'at', 'to'], answer: 'on', level: 'A1' },
  { id: 'pl4', promptHe: 'בחרו את הצורה הנכונה.', stem: 'There are ___ books on the desk.', options: ['much', 'many', 'little', 'a'], answer: 'many', level: 'A2' },
  { id: 'pl5', promptHe: 'בחרו זמן מתאים.', stem: 'Yesterday we ___ the lab.', options: ['visit', 'visits', 'visited', 'visiting'], answer: 'visited', level: 'A2' },
  { id: 'pl6', promptHe: 'בחרו סביל.', stem: 'The bridge ___ in 1998.', options: ['built', 'was built', 'is build', 'building'], answer: 'was built', level: 'B1' },
  { id: 'pl7', promptHe: 'בחרו תנאי.', stem: 'If it rains, we ___ inside.', options: ['stay', 'stayed', 'will stay', 'staying'], answer: 'will stay', level: 'B1' },
  { id: 'pl8', promptHe: 'בחרו מקשר אקדמי.', stem: 'The data is limited. ___, the conclusion is useful.', options: ['Despite', 'However', 'Because', 'Although'], answer: 'However', level: 'B2' },
]
