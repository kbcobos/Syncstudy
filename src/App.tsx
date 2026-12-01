import { members, deliverables } from './data/mock'

function App() {
  return (
    <div className="min-h-screen bg-slate-900 p-8 text-white">
      <h1 className="text-3xl font-bold">SyncStudy</h1>
      <p className="mt-1 text-green-400">Tus trabajos grupales, bajo control.</p>

      <h2 className="mt-8 text-xl font-semibold">Integrantes</h2>
      <ul className="mt-2 space-y-1">
        {members.map((m) => (
          <li key={m.id} style={{ color: m.color }}>
            {m.name}: {m.busy.length} bloques ocupados
          </li>
        ))}
      </ul>

      <h2 className="mt-8 text-xl font-semibold">Entregas</h2>
      <ul className="mt-2 space-y-1">
        {deliverables.map((d) => (
          <li key={d.id}>
            {d.title} ({d.status})
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
