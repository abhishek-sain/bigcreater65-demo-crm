import { TrendingUp, DollarSign, Target, ListChecks } from 'lucide-react'
import { useCrm } from '../context/CrmContext'
import { monthlyLeads } from '../data/seed'

function KpiCard({ icon: Icon, label, value, hint }: { icon: typeof TrendingUp; label: string; value: string; hint: string }) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-accent)]/10">
        <Icon className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
      </div>
      <p className="mt-4 text-2xl font-bold">{value}</p>
      <p className="text-sm text-[var(--color-muted)]">{label}</p>
      <p className="mt-1 text-xs text-emerald-600">{hint}</p>
    </div>
  )
}

export function Dashboard() {
  const { leads, tasks, activity } = useCrm()

  const pipelineValue = leads.filter((l) => l.stage !== 'Lost').reduce((sum, l) => sum + l.value, 0)
  const wonValue = leads.filter((l) => l.stage === 'Won').reduce((sum, l) => sum + l.value, 0)
  const openTasks = tasks.filter((t) => !t.done).length
  const maxMonthly = Math.max(...monthlyLeads.map((m) => m.count))

  return (
    <div className="p-5 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard icon={Target} label="Total Leads" value={String(leads.length)} hint={`${leads.filter((l) => l.stage === 'New').length} new this period`} />
        <KpiCard icon={DollarSign} label="Open Pipeline Value" value={`₹${(pipelineValue / 100000).toFixed(1)}L`} hint="Across active stages" />
        <KpiCard icon={TrendingUp} label="Won Value" value={`₹${(wonValue / 100000).toFixed(1)}L`} hint="Closed-won deals" />
        <KpiCard icon={ListChecks} label="Open Tasks" value={String(openTasks)} hint={`${tasks.length - openTasks} completed`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 lg:col-span-2">
          <h2 className="mb-6 text-sm font-semibold">Leads by Month</h2>
          <div className="flex h-40 gap-4">
            {monthlyLeads.map((m) => (
              <div key={m.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div
                  className="w-full rounded-t-md bg-[var(--color-accent)]"
                  style={{ height: `${(m.count / maxMonthly) * 100}%` }}
                  role="img"
                  aria-label={`${m.month}: ${m.count} leads`}
                />
                <span className="text-xs text-[var(--color-muted)]">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
          <h2 className="mb-4 text-sm font-semibold">Recent Activity</h2>
          <ul className="space-y-3">
            {activity.slice(0, 6).map((a) => (
              <li key={a.id} className="text-xs leading-relaxed">
                <p>{a.text}</p>
                <p className="text-[var(--color-muted)]">{a.time}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
