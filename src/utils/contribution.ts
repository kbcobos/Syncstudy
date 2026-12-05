import type { Contribution, Member } from '../types'

// Cada tipo de aporte pesa distinto: una tarea completada vale más que un commit
export const WEIGHTS = { commits: 1, tasksDone: 3, meetings: 2 }

export type ContributionRow = {
  member: Member
  commits: number
  tasksDone: number
  meetings: number
  score: number
  share: number
  low: boolean
}

export function buildReport(members: Member[], contributions: Contribution[]): ContributionRow[] {
  const rows = members.map((member) => {
    const c = contributions.find((x) => x.memberId === member.id)
    const commits = c?.commits ?? 0
    const tasksDone = c?.tasksDone ?? 0
    const meetings = c?.meetings ?? 0
    const score =
      commits * WEIGHTS.commits + tasksDone * WEIGHTS.tasksDone + meetings * WEIGHTS.meetings
    return { member, commits, tasksDone, meetings, score }
  })

  const total = rows.reduce((acc, r) => acc + r.score, 0) || 1
  const fairShare = 100 / members.length

  return rows
    .map((r) => {
      const share = Math.round((r.score / total) * 1000) / 10
      return { ...r, share, low: share < fairShare * 0.5 }
    })
    .sort((a, b) => b.share - a.share)
}
