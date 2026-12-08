import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCrm } from '../context/CrmContext'
import { stages } from '../data/seed'

export function Pipeline() {
  const { leads, moveLeadStage } = useCrm()

  return (
    <div className="p-5 sm:p-8">
      <div className="flex gap-4 overflow-x-auto pb-4">
        {stages.map((stage, colIndex) => {
          const stageLeads = leads.filter((l) => l.stage === stage)
          const total = stageLeads.reduce((sum, l) => sum + l.value, 0)
          return (
            <div key={stage} className="w-64 flex-shrink-0 rounded-2xl border border-[var(--color-border)] bg-white">
              <div className="border-b border-[var(--color-border)] p-4">
                <p className="text-sm font-semibold">{stage}</p>
                <p className="text-xs text-[var(--color-muted)]">{stageLeads.length} leads &middot; ₹{(total / 100000).toFixed(1)}L</p>
              </div>
              <div className="space-y-3 p-3">
                {stageLeads.map((lead) => (
                  <div key={lead.id} className="rounded-xl border border-[var(--color-border)] p-3">
                    <p className="text-sm font-medium">{lead.name}</p>
                    <p className="text-xs text-[var(--color-muted)]">{lead.company}</p>
                    <p className="mt-1 text-xs font-semibold text-[var(--color-accent)]">₹{lead.value.toLocaleString('en-IN')}</p>
                    <div className="mt-2 flex justify-between">
                      <button
                        type="button"
                        disabled={colIndex === 0}
                        onClick={() => moveLeadStage(lead.id, stages[colIndex - 1])}
                        aria-label={`Move ${lead.name} to ${stages[colIndex - 1] ?? ''}`}
                        className="rounded p-1 text-[var(--color-muted)] hover:bg-black/5 disabled:opacity-30"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={colIndex === stages.length - 1}
                        onClick={() => moveLeadStage(lead.id, stages[colIndex + 1])}
                        aria-label={`Move ${lead.name} to ${stages[colIndex + 1] ?? ''}`}
                        className="rounded p-1 text-[var(--color-muted)] hover:bg-black/5 disabled:opacity-30"
                      >
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
                {stageLeads.length === 0 && <p className="px-2 py-4 text-center text-xs text-[var(--color-muted)]">No leads</p>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
