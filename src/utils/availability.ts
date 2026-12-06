import type { Member } from '../types'

export const DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
export const START_HOUR = 8
export const END_HOUR = 22

export type FreeSlot = { day: number; start: number; end: number }

// Integrantes que están ocupados en un día y hora puntual
export function busyMembersAt(members: Member[], day: number, hour: number): Member[] {
  return members.filter((m) =>
    m.busy.some((b) => b.day === day && hour >= b.start && hour < b.end)
  )
}

// Recorre cada día hora por hora y junta las horas en las que nadie está ocupado
export function findCommonFreeSlots(members: Member[]): FreeSlot[] {
  const slots: FreeSlot[] = []

  for (let day = 0; day < DAYS.length; day++) {
    let start: number | null = null

    for (let h = START_HOUR; h <= END_HOUR; h++) {
      const isFree = h < END_HOUR && busyMembersAt(members, day, h).length === 0

      if (isFree && start === null) start = h
      if (!isFree && start !== null) {
        slots.push({ day, start, end: h })
        start = null
      }
    }
  }
  return slots
}

// El mejor horario es el hueco libre más largo (mínimo 2 horas)
export function bestSlot(slots: FreeSlot[], minHours = 2): FreeSlot | null {
  const valid = slots.filter((s) => s.end - s.start >= minHours)
  valid.sort((a, b) => b.end - b.start - (a.end - a.start))
  return valid[0] ?? null
}

export function topSlots(
  slots: FreeSlot[],
  count = 3,
  minHours = 2,
  maxHours = 3
): FreeSlot[] {
  return slots
    .filter((s) => s.end - s.start >= minHours)
    .map((s) => ({ ...s, end: Math.min(s.end, s.start + maxHours) }))
    .sort(
      (a, b) =>
        b.end - b.start - (a.end - a.start) || a.day - b.day || a.start - b.start
    )
    .slice(0, count)
}
