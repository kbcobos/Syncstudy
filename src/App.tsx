import { useState } from 'react'
import { members, deliverables } from './data/mock'
import WeekGrid from './components/WeekGrid'
import RiskBoard from './components/RiskBoard'
import { DAYS, findCommonFreeSlots, bestSlot } from './utils/availability'
import { TODAY } from './utils/risk'

function App() {
  const [today, setToday] = useState(TODAY)
  const best = bestSlot(findCommonFreeSlots(members))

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
        {best ? (
          <p>
            Mejor horario para reunirse: <strong>{DAYS[best.day]}</strong> de{' '}
            <strong>{best.start}:00</strong> a <strong>{best.end}:00</strong>
          </p>
        ) : (
          <p>No hay huecos libres en común esta semana.</p>
        )}
      </div>

      <h2 className="mt-8 mb-3 text-xl font-semibold">Disponibilidad semanal</h2>
      <p className="mb-3 text-sm text-slate-400">
        Los puntos de color indican quién está ocupado. Las celdas verdes son horarios libres para todo el grupo.
      </p>
      <WeekGrid members={members} />

      <div className="mt-10 mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Semáforo de riesgo</h2>
        <label className="text-sm text-slate-400">
          Simular fecha de hoy:{' '}
          <input
            type="date"
            value={today}
            onChange={(e) => setToday(e.target.value)}
            className="rounded bg-slate-800 px-2 py-1 text-white"
          />
        </label>
      </div>
      <RiskBoard members={members} deliverables={deliverables} today={today} />
    </div>
  )
}

export default App
