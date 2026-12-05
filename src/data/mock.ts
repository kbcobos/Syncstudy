import type { Member, Deliverable, Contribution } from '../types'

export const members: Member[] = [
  {
    id: 'm1',
    name: 'Ana',
    color: '#22c55e',
    busy: [
      { day: 0, start: 9, end: 13 },
      { day: 2, start: 9, end: 13 },
      { day: 3, start: 18, end: 22 },
    ],
    examDates: ['2026-12-10'],
  },
  {
    id: 'm2',
    name: 'Bruno',
    color: '#3b82f6',
    busy: [
      { day: 0, start: 14, end: 18 },
      { day: 1, start: 9, end: 13 },
      { day: 3, start: 9, end: 13 },
    ],
    examDates: ['2026-12-10', '2026-12-14'],
  },
  {
    id: 'm3',
    name: 'Carla',
    color: '#f59e0b',
    busy: [
      { day: 1, start: 14, end: 20 },
      { day: 2, start: 14, end: 18 },
      { day: 4, start: 9, end: 13 },
    ],
    examDates: [],
  },
  {
    id: 'm4',
    name: 'Diego',
    color: '#ec4899',
    busy: [
      { day: 0, start: 18, end: 22 },
      { day: 2, start: 18, end: 22 },
      { day: 4, start: 14, end: 18 },
    ],
    examDates: ['2026-12-11'],
  },
]

export const deliverables: Deliverable[] = [
  { id: 'd1', title: 'Investigación de mercado', assigneeId: 'm1', dueDate: '2026-12-08', status: 'hecho' },
  { id: 'd2', title: 'Diseño del prototipo', assigneeId: 'm2', dueDate: '2026-12-10', status: 'en-curso' },
  { id: 'd3', title: 'Plan financiero', assigneeId: 'm3', dueDate: '2026-12-12', status: 'en-curso' },
  { id: 'd4', title: 'Presentación final', assigneeId: 'm4', dueDate: '2026-12-15', status: 'pendiente' },
]

export const contributions: Contribution[] = [
  { memberId: 'm1', commits: 34, tasksDone: 8, meetings: 6 },
  { memberId: 'm2', commits: 28, tasksDone: 7, meetings: 6 },
  { memberId: 'm3', commits: 22, tasksDone: 5, meetings: 5 },
  { memberId: 'm4', commits: 4, tasksDone: 1, meetings: 2 },
]
