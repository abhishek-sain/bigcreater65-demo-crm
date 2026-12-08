import { useMemo, useState } from 'react'
import { Search, Plus, Pencil, Trash2 } from 'lucide-react'
import { useCrm } from '../context/CrmContext'
import { stages, type Lead } from '../data/seed'
import { LeadFormModal } from '../components/LeadFormModal'

const stageColor: Record<string, string> = {
  New: 'bg-slate-100 text-slate-700',
  Contacted: 'bg-blue-100 text-blue-700',
  Qualified: 'bg-amber-100 text-amber-700',
  Won: 'bg-emerald-100 text-emerald-700',
  Lost: 'bg-red-100 text-red-700',
}

export function Leads() {
  const { leads, addLead, updateLead, deleteLead } = useCrm()
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState<'All' | (typeof stages)[number]>('All')
  const [editing, setEditing] = useState<Lead | 'new' | null>(null)

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (stageFilter !== 'All' && l.stage !== stageFilter) return false
      if (search && !`${l.name} ${l.company}`.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [leads, search, stageFilter])

  return (
    <div className="p-5 sm:p-8">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search leads…"
            aria-label="Search leads"
            className="w-full rounded-lg border border-[var(--color-border)] bg-white py-2 pl-9 pr-3 text-sm focus:border-[var(--color-accent)] focus:outline-none"
          />
        </div>
        <select
          aria-label="Filter by stage"
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value as 'All' | (typeof stages)[number])}
          className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-sm"
        >
          <option value="All">All Stages</option>
          {stages.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button
          type="button"
          onClick={() => setEditing('new')}
          className="ml-auto flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> Add Lead
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[var(--color-border)] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--color-border)] text-xs uppercase tracking-wide text-[var(--color-muted)]">
            <tr>
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Company</th>
              <th className="px-5 py-3">Value</th>
              <th className="px-5 py-3">Stage</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((l) => (
              <tr key={l.id} className="border-b border-[var(--color-border)] last:border-0">
                <td className="px-5 py-3 font-medium">{l.name}</td>
                <td className="px-5 py-3 text-[var(--color-muted)]">{l.company}</td>
                <td className="px-5 py-3">₹{l.value.toLocaleString('en-IN')}</td>
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${stageColor[l.stage]}`}>{l.stage}</span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-1">
                    <button type="button" onClick={() => setEditing(l)} aria-label={`Edit ${l.name}`} className="rounded-lg p-1.5 hover:bg-black/5">
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => deleteLead(l.id)} aria-label={`Delete ${l.name}`} className="rounded-lg p-1.5 hover:bg-black/5">
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="px-5 py-10 text-center text-sm text-[var(--color-muted)]">No leads match your filters.</p>}
      </div>

      {editing && (
        <LeadFormModal
          initial={editing === 'new' ? undefined : editing}
          onClose={() => setEditing(null)}
          onSave={(data) => {
            if (editing === 'new') addLead(data)
            else updateLead(editing.id, data)
            setEditing(null)
          }}
        />
      )}
    </div>
  )
}
