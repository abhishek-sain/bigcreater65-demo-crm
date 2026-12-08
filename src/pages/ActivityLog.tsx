import { useCrm } from '../context/CrmContext'

export function ActivityLog() {
  const { activity } = useCrm()

  return (
    <div className="p-5 sm:p-8">
      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
        {activity.length === 0 ? (
          <p className="text-sm text-[var(--color-muted)]">No activity yet.</p>
        ) : (
          <ul className="divide-y divide-[var(--color-border)]">
            {activity.map((a) => (
              <li key={a.id} className="py-3 text-sm first:pt-0 last:pb-0">
                <p>{a.text}</p>
                <p className="text-xs text-[var(--color-muted)]">{a.time}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
