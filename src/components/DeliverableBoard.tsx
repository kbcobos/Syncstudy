import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import type { Deliverable, Member } from '../types'

type Status = Deliverable['status']

const COLUMNS: { key: Status; label: string }[] = [
  { key: 'pendiente', label: 'Pendiente' },
  { key: 'en-curso', label: 'En curso' },
  { key: 'hecho', label: 'Hecho' },
]

type Props = {
  members: Member[]
  deliverables: Deliverable[]
  onChangeStatus: (id: string, status: Status) => void
  onAdd: (d: Deliverable) => void
}

export default function DeliverableBoard({ members, deliverables, onChangeStatus, onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [assigneeId, setAssigneeId] = useState(members[0].id)
  const [dueDate, setDueDate] = useState('2026-12-18')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({
      id: `d${Date.now()}`,
      title: title.trim(),
      assigneeId,
      dueDate,
      status: 'pendiente',
    })
    setTitle('')
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-4 flex flex-wrap gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nueva micro-entrega"
          className="min-w-48 flex-1 rounded bg-slate-800 px-3 py-2 text-white placeholder:text-slate-500"
        />
        <select
          value={assigneeId}
          onChange={(e) => setAssigneeId(e.target.value)}
          className="rounded bg-slate-800 px-2 py-2 text-white"
        >
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="rounded bg-slate-800 px-2 py-2 text-white"
        />
        <button type="submit" className="rounded bg-green-500 px-4 py-2 font-semibold text-brand-navy hover:bg-green-400">
          Agregar
        </button>
      </form>

      <div className="grid gap-4 md:grid-cols-3">
        {COLUMNS.map((col, colIndex) => (
          <div key={col.key} className="rounded-lg bg-slate-800/50 p-3">
            <h3 className="mb-3 font-semibold text-slate-300">
              {col.label}{' '}
              <span className="text-slate-500">
                ({deliverables.filter((d) => d.status === col.key).length})
              </span>
            </h3>

            <div className="space-y-2">
              {deliverables
                .filter((d) => d.status === col.key)
                .map((d) => {
                  const owner = members.find((m) => m.id === d.assigneeId)
                  return (
                    <div key={d.id} className="rounded-lg bg-slate-800 p-3">
                      <p className="font-medium">{d.title}</p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: owner?.color }}
                        />
                        {owner?.name} · {format(parseISO(d.dueDate), "d 'de' MMM", { locale: es })}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button
                          disabled={colIndex === 0}
                          onClick={() => onChangeStatus(d.id, COLUMNS[colIndex - 1].key)}
                          className="rounded bg-slate-700 px-2 py-1 text-sm disabled:opacity-30"
                        >
                          ←
                        </button>
                        <button
                          disabled={colIndex === COLUMNS.length - 1}
                          onClick={() => onChangeStatus(d.id, COLUMNS[colIndex + 1].key)}
                          className="rounded bg-slate-700 px-2 py-1 text-sm disabled:opacity-30"
                        >
                          →
                        </button>
                      </div>
                    </div>
                  )
                })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
