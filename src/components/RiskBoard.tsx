import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import type { Deliverable, Member } from '../types'
import { assessRisk, worstLevel, type RiskLevel } from '../utils/risk'

const STYLES: Record<RiskLevel, { border: string; text: string; dot: string; label: string }> = {
  verde: { border: 'border-green-500', text: 'text-green-400', dot: 'bg-green-500', label: 'En camino' },
  amarillo: { border: 'border-yellow-400', text: 'text-yellow-300', dot: 'bg-yellow-400', label: 'Atención' },
  rojo: { border: 'border-red-500', text: 'text-red-400', dot: 'bg-red-500', label: 'En riesgo' },
}

type Props = { members: Member[]; deliverables: Deliverable[]; today: string }

export default function RiskBoard({ members, deliverables, today }: Props) {
  const results = deliverables.map((d) => ({ d, risk: assessRisk(d, members, today) }))
  const overall = worstLevel(results.map((r) => r.risk.level))

  return (
    <div>
      <div className="mb-4 flex items-center gap-4">
        <div className="flex flex-col gap-1 rounded-lg bg-brand-navy p-2">
          {(['rojo', 'amarillo', 'verde'] as RiskLevel[]).map((lvl) => (
            <span
              key={lvl}
              className={`h-4 w-4 rounded-full ${STYLES[lvl].dot} ${lvl === overall ? '' : 'opacity-25'}`}
            />
          ))}
        </div>
        <div>
          <p className="text-sm text-slate-400">Estado general del proyecto</p>
          <p className={`text-xl font-bold ${STYLES[overall].text}`}>{STYLES[overall].label}</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {results.map(({ d, risk }) => {
          const owner = members.find((m) => m.id === d.assigneeId)
          const s = STYLES[risk.level]
          return (
            <div key={d.id} className={`rounded-lg border-l-4 bg-slate-800 p-4 ${s.border}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{d.title}</h3>
                <span className={`text-sm font-semibold ${s.text}`}>{s.label}</span>
              </div>
              <p className="mt-1 text-sm text-slate-400">
                {owner?.name} · vence el {format(parseISO(d.dueDate), "d 'de' MMM", { locale: es })}
              </p>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-300">
                {risk.reasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}
