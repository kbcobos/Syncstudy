import { useState } from 'react'
import { members, deliverables as initialDeliverables, contributions } from './data/mock'
import type { Deliverable } from './types'
import WeekGrid from './components/WeekGrid'
import RiskBoard from './components/RiskBoard'
import DeliverableBoard from './components/DeliverableBoard'
import ContributionReport from './components/ContributionReport'
import { DAYS, findCommonFreeSlots, topSlots } from './utils/availability'
import { TODAY } from './utils/risk'

function App() {
  const [today, setToday] = useState(TODAY)
  const [items, setItems] = useState<Deliverable[]>(initialDeliverables)
  const suggestions = topSlots(findCommonFreeSlots(members))

  function changeStatus(id: string, status: Deliverable['status']) {
    setItems((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)))
  }

  function addDeliverable(d: Deliverable) {
    setItems((prev) => [...prev, d])
  }

  return (
    <div className="min-h-screen bg-slate-900 p-8 text-white">
      <h1 className="text-3xl font-bold">SyncStudy</h1>
      <p className="mt-1 text-green-400">Tus trabajos grupales, bajo control.</p>

      <div className="mt-6 flex flex-wrap gap-4">
        {members.map((m) => (
          <span key={m.id} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: m.color }} />
            {m.name}
          </span>
        ))}
      </div>
      
      <div className="mt-6 rounded-lg border border-green-400 bg-green-500/10 p-4">
        <p className="mb-2 font-semibold">Horarios sugeridos para reunirse</p>
        {suggestions.length > 0 ? (
          <ul className="space-y-1">
            {suggestions.map((s, i) => (
              <li key={`${s.day}-${s.start}`}>
                {i === 0 && (
                  <span className="mr-2 rounded bg-green-500 px-2 py-0.5 text-xs font-bold text-slate-900">
                    Mejor opción
                  </span>
                )}
                <strong>{DAYS[s.day]}</strong> de {s.start}:00 a {s.end}:00
              </li>
            ))}
          </ul>
        ) : (
          <p>No hay huecos libres en común esta semana.</p>
        )}
      </div>

      <h2 className="mt-8 mb-3 text-xl font-semibold">Disponibilidad semanal</h2>
      <p className="mb-3 text-sm text-slate-400">
        Los puntos de color indican quién está ocupado. Las celdas verdes son horarios libres para todo el grupo.
      </p>
      <WeekGrid members={members} />

      <h2 className="mt-10 mb-3 text-xl font-semibold">Micro-entregas</h2>
      <DeliverableBoard
        members={members}
        deliverables={items}
        onChangeStatus={changeStatus}
        onAdd={addDeliverable}
      />

      <div className="mt-10 mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Semáforo de riesgo</h2>
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm text-slate-400">
            Simular fecha de hoy:{' '}
            <input
              type="date"
              value={today}
              onChange={(e) => setToday(e.target.value)}
              className="rounded bg-slate-800 px-2 py-1 text-white"
            />
          </label>
          <button
            onClick={() => {
              setItems(initialDeliverables)
              setToday(TODAY)
            }}
            className="rounded bg-slate-700 px-3 py-1 text-sm hover:bg-slate-600"
          >
            Restablecer demo
          </button>
        </div>
      </div>
      <RiskBoard members={members} deliverables={items} today={today} />
      <h2 className="mt-10 mb-3 text-xl font-semibold">Reporte de contribución</h2>
      <ContributionReport members={members} contributions={contributions} />
    </div>
  )
}

export default App
