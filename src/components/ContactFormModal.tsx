import { useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import type { Contact } from '../data/seed'

export function ContactFormModal({
  initial,
  onClose,
  onSave,
}: {
  initial?: Contact
  onClose: () => void
  onSave: (contact: Omit<Contact, 'id'>) => void
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? '',
    company: initial?.company ?? '',
    email: initial?.email ?? '',
    phone: initial?.phone ?? '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (!form.phone.trim()) next.phone = 'Phone is required.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    onSave(form)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-sm rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold">{initial ? 'Edit Contact' : 'Add Contact'}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1 hover:bg-black/5">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <form noValidate onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="cf-name" className="mb-1 block text-xs font-medium">Name</label>
            <input id="cf-name" className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            {errors.name && <p className="mt-1 text-xs text-red-600" role="alert">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="cf-company" className="mb-1 block text-xs font-medium">Company</label>
            <input id="cf-company" className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} />
          </div>
          <div>
            <label htmlFor="cf-email" className="mb-1 block text-xs font-medium">Email</label>
            <input id="cf-email" type="email" className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
            {errors.email && <p className="mt-1 text-xs text-red-600" role="alert">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="cf-phone" className="mb-1 block text-xs font-medium">Phone</label>
            <input id="cf-phone" className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
            {errors.phone && <p className="mt-1 text-xs text-red-600" role="alert">{errors.phone}</p>}
          </div>
          <button type="submit" className="w-full rounded-full bg-[var(--color-accent)] py-2.5 text-sm font-semibold text-white">
            {initial ? 'Save Changes' : 'Add Contact'}
          </button>
        </form>
      </div>
    </div>
  )
}
