import { useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import { stages, type Lead } from '../data/seed'

export function LeadFormModal({
  initial,
  onClose,
  onSave,
}: {
  initial?: Lead
  onClose: () => void
  onSave: (lead: Omit<Lead, 'id'>) => void
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? '',
    company: initial?.company ?? '',
    email: initial?.email ?? '',
    value: initial?.value ?? 0,
    stage: initial?.stage ?? 'New',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!form.company.trim()) next.company = 'Company is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    onSave(form as Omit<Lead, 'id'>)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-sm rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold">{initial ? 'Edit Lead' : 'Add Lead'}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1 hover:bg-black/5">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <form noValidate onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="lf-name" className="mb-1 block text-xs font-medium">Name</label>
            <input id="lf-name" className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            {errors.name && <p className="mt-1 text-xs text-red-600" role="alert">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="lf-company" className="mb-1 block text-xs font-medium">Company</label>
            <input id="lf-company" className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} />
            {errors.company && <p className="mt-1 text-xs text-red-600" role="alert">{errors.company}</p>}
          </div>
          <div>
            <label htmlFor="lf-email" className="mb-1 block text-xs font-medium">Email</label>
            <input id="lf-email" type="email" className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
            {errors.email && <p className="mt-1 text-xs text-red-600" role="alert">{errors.email}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="lf-value" className="mb-1 block text-xs font-medium">Deal Value (₹)</label>
              <input id="lf-value" type="number" min={0} className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.value} onChange={(e) => setForm((f) => ({ ...f, value: Number(e.target.value) }))} />
            </div>
            <div>
              <label htmlFor="lf-stage" className="mb-1 block text-xs font-medium">Stage</label>
              <select id="lf-stage" className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm" value={form.stage} onChange={(e) => setForm((f) => ({ ...f, stage: e.target.value as Lead['stage'] }))}>
                {stages.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" className="w-full rounded-full bg-[var(--color-accent)] py-2.5 text-sm font-semibold text-white">
            {initial ? 'Save Changes' : 'Add Lead'}
          </button>
        </form>
      </div>
    </div>
  )
}
