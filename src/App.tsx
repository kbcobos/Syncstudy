import { useEffect, useState } from 'react'
import { members, deliverables as initialDeliverables, contributions } from './data/mock'
import type { Deliverable } from './types'
import Header from './components/Header'
import WeekGrid from './components/WeekGrid'
import RiskBoard from './components/RiskBoard'
import DeliverableBoard from './components/DeliverableBoard'
import ContributionReport from './components/ContributionReport'
import { DAYS, findCommonFreeSlots, topSlots } from './utils/availability'
import { TODAY } from './utils/risk'

type Theme = 'dark' | 'light'

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem('syncstudy-theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })
  const [today, setToday] = useState(TODAY)
  const [items, setItems] = useState<Deliverable[]>(initialDeliverables)
  const suggestions = topSlots(findCommonFreeSlots(members))

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    try {
      localStorage.setItem('syncstudy-theme', theme)
    } catch {
      // si el navegador bloquea el almacenamiento, el tema igual funciona
    }
  }, [theme])

  function changeStatus(id: string, status: Deliverable['status']) {
    setItems((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)))
  }

  function addDeliverable(d: Deliverable) {
    setItems((prev) => [...prev, d])
  }

  return (
    <div id="top" className="min-h-screen bg-slate-900 text-white">
      <Header theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main className="mx-auto max-w-6xl p-4 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <img src="/logo.png" alt="" className="h-28 w-28 rounded-2xl shadow-lg" />
          <div>
            <h1 className="text-3xl font-bold text-green-400">Tus trabajos grupales, bajo control.</h1>
            <p className="mt-1 text-slate-400">Demo con datos simulados.</p>
          </div>
        </div>

        <section id="agenda" className="scroll-mt-24">
          <div className="mt-6 rounded-lg border border-green-400 bg-green-500/10 p-4">
            <p className="mb-2 font-semibold">Horarios sugeridos para reunirse</p>
            {suggestions.length > 0 ? (
              <ul className="space-y-1">
                {suggestions.map((s, i) => (
                  <li key={`${s.day}-${s.start}`}>
                    {i === 0 && (
                      <span className="mr-2 rounded bg-green-500 px-2 py-0.5 text-xs font-bold text-brand-navy">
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
            Los puntos de color indican quién está ocupado. Las celdas verdes son horarios libres
            para todo el grupo.
          </p>
          <p className="mb-2 text-xs text-slate-400 sm:hidden">Deslizá la grilla para ver todos los días →</p>
          <WeekGrid members={members} />
        </section>

        <section id="entregas" className="scroll-mt-24">
          <h2 className="mt-10 mb-3 text-xl font-semibold">Micro-entregas</h2>
          <DeliverableBoard
            members={members}
            deliverables={items}
            onChangeStatus={changeStatus}
            onAdd={addDeliverable}
          />
        </section>

        <section id="riesgo" className="scroll-mt-24">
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
        </section>

        <section id="aporte" className="scroll-mt-24">
          <h2 className="mt-10 mb-3 text-xl font-semibold">Reporte de contribución</h2>
          <ContributionReport members={members} contributions={contributions} theme={theme} />
        </section>
      </main>
    </div>
  )
}

export default App
