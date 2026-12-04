import type { Member } from '../types'
import { DAYS, START_HOUR, END_HOUR, busyMembersAt } from '../utils/availability'
import { Fragment } from 'react'

type Props = { members: Member[] }

export default function WeekGrid({ members }: Props) {
  const hours = Array.from({ length: END_HOUR - START_HOUR }, (_, i) => START_HOUR + i)

  return (
    <div
      className="grid gap-1 text-sm"
      style={{ gridTemplateColumns: `60px repeat(${DAYS.length}, 1fr)` }}
    >
      <div />
      {DAYS.map((d) => (
        <div key={d} className="text-center font-semibold text-slate-300">
          {d}
        </div>
      ))}

      {hours.map((h) => (
        <Fragment key={h}>
          <div key={`h-${h}`} className="pr-2 text-right text-slate-400">
            {h}:00
          </div>
          {DAYS.map((_, day) => {
            const busy = busyMembersAt(members, day, h)
            const allFree = busy.length === 0
            return (
              <div
                key={`${day}-${h}`}
                className={`flex h-8 items-center justify-center gap-1 rounded ${
                  allFree ? 'bg-green-500/30 ring-1 ring-green-400' : 'bg-slate-800'
                }`}
              >
                {busy.map((m) => (
                  <span
                    key={m.id}
                    title={`${m.name} ocupado`}
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: m.color }}
                  />
                ))}
              </div>
            )
          })}
        </Fragment>
      ))}
    </div>
  )
}
