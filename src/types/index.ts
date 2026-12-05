export type BusyBlock = {
  day: number
  start: number
  end: number
}

export type Member = {
  id: string
  name: string
  color: string
  busy: BusyBlock[]
  examDates: string[]
}

export type Deliverable = {
  id: string
  title: string
  assigneeId: string
  dueDate: string
  status: 'pendiente' | 'en-curso' | 'hecho'
}

export type Contribution = {
  memberId: string
  commits: number
  tasksDone: number
  meetings: number
}
