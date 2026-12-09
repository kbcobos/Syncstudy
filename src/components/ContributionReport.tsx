import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { Contribution, Member } from '../types'
import { buildReport, WEIGHTS } from '../utils/contribution'

type Props = { members: Member[]; contributions: Contribution[]; theme: 'dark' | 'light' }

export default function ContributionReport({ members, contributions, theme }: Props) {
  const rows = buildReport(members, contributions)
  const chartData = rows.map((r) => ({ name: r.member.name, share: r.share, color: r.member.color }))
  const lowOnes = rows.filter((r) => r.low)

  const text = theme === 'dark' ? '#e2e8f0' : '#1e293b'
  const muted = theme === 'dark' ? '#94a3b8' : '#475569'
  const tooltipBg = theme === 'dark' ? '#0f172a' : '#ffffff'
  const tooltipBorder = theme === 'dark' ? '#334155' : '#cbd5e1'

  return (
    <div>
      {lowOnes.length > 0 && (
        <div className="mb-4 rounded-lg border border-yellow-400 bg-yellow-400/10 p-4 text-sm">
          <strong className="text-yellow-300">Aporte bajo detectado:</strong>{' '}
          {lowOnes.map((r) => `${r.member.name} (${r.share}%)`).join(', ')}. Conviene redistribuir
          tareas o hablarlo en el grupo.
        </div>
      )}

      <div className="rounded-lg bg-slate-800 p-4">
        <p className="mb-2 text-sm text-slate-400">Porcentaje del aporte total del grupo</p>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 40 }}>
              <XAxis type="number" domain={[0, 100]} tick={{ fill: muted }} unit="%" />
              <YAxis type="category" dataKey="name" width={70} tick={{ fill: text }} />
              <Tooltip
                formatter={(v) => `${v}%`}
                contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}` }}
                itemStyle={{ color: text }}
                labelStyle={{ color: text }}
                cursor={{ fill: 'rgba(148,163,184,0.15)' }}
              />
              <Bar dataKey="share" radius={[0, 4, 4, 0]}>
                {chartData.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
                <LabelList dataKey="share" position="right" formatter={(v) => `${v}%`} fill={text} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg bg-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="text-slate-400">
            <tr>
              <th className="p-3">Integrante</th>
              <th className="p-3">Commits</th>
              <th className="p-3">Tareas hechas</th>
              <th className="p-3">Reuniones</th>
              <th className="p-3">Aporte</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.member.id} className="border-t border-slate-700">
                <td className="p-3">
                  <span
                    className="mr-2 inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: r.member.color }}
                  />
                  {r.member.name}
                </td>
                <td className="p-3">{r.commits}</td>
                <td className="p-3">{r.tasksDone}</td>
                <td className="p-3">{r.meetings}</td>
                <td className={`p-3 font-semibold ${r.low ? 'text-yellow-300' : 'text-green-400'}`}>
                  {r.share}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Pesos del cálculo: commit ×{WEIGHTS.commits}, tarea completada ×{WEIGHTS.tasksDone},
        reunión ×{WEIGHTS.meetings}. Los datos se consolidan con consentimiento al unirse al
        proyecto, sin conteo de teclas ni vigilancia.
      </p>
    </div>
  )
}
