import { differenceInCalendarDays, isWithinInterval, max, parseISO, subDays } from 'date-fns'
import type { Deliverable, Member } from '../types'

export const TODAY = '2026-12-03'

export type RiskLevel = 'verde' | 'amarillo' | 'rojo'

export type RiskResult = {
  level: RiskLevel
  daysLeft: number
  reasons: string[]
}

// Cuántos integrantes tienen parcial en los 7 días previos a la entrega
export function membersWithExamBefore(members: Member[], dueDate: string, today: string): number {
  const due = parseISO(dueDate)
  const start = max([subDays(due, 7), parseISO(today)])
  const interval = { start, end: due }
  return members.filter((m) =>
    m.examDates.some((d) => isWithinInterval(parseISO(d), interval))
  ).length
}

export function assessRisk(d: Deliverable, members: Member[], today: string = TODAY): RiskResult {
  const daysLeft = differenceInCalendarDays(parseISO(d.dueDate), parseISO(today))

  if (d.status === 'hecho') {
    return { level: 'verde', daysLeft, reasons: ['Entrega completada'] }
  }
  if (daysLeft < 0) {
    return { level: 'rojo', daysLeft, reasons: [`Atrasada ${Math.abs(daysLeft)} día(s)`] }
  }

  let points = 0
  const reasons: string[] = []

  if (d.status === 'pendiente') {
    points += 2
    reasons.push('Todavía no empezó')
  } else {
    points += 1
  }

  if (daysLeft <= 3) {
    points += 2
    reasons.push(daysLeft === 0 ? 'Vence hoy' : `Quedan solo ${daysLeft} día(s)`)
  } else if (daysLeft <= 7) {
    points += 1
    reasons.push(`Quedan ${daysLeft} días`)
  }

  const withExam = membersWithExamBefore(members, d.dueDate, today)
  const ratio = withExam / members.length
  if (ratio >= 0.5) {
    points += 2
    reasons.push(`${withExam} de ${members.length} integrantes tienen parcial esa semana`)
  } else if (withExam > 0) {
    points += 1
    reasons.push(`${withExam} de ${members.length} integrantes tiene parcial esa semana`)
  }

  const level: RiskLevel = points >= 4 ? 'rojo' : points >= 2 ? 'amarillo' : 'verde'
  if (reasons.length === 0) reasons.push('Sin alertas')

  return { level, daysLeft, reasons }
}

// El semáforo general del proyecto es el peor de todas las entregas
export function worstLevel(levels: RiskLevel[]): RiskLevel {
  if (levels.includes('rojo')) return 'rojo'
  if (levels.includes('amarillo')) return 'amarillo'
  return 'verde'
}
