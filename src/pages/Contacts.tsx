import { useState } from 'react'
import { Plus, Pencil, Trash2, Mail, Phone } from 'lucide-react'
import { useCrm } from '../context/CrmContext'
import type { Contact } from '../data/seed'
import { ContactFormModal } from '../components/ContactFormModal'

export function Contacts() {
  const { contacts, addContact, updateContact, deleteContact } = useCrm()
  const [editing, setEditing] = useState<Contact | 'new' | null>(null)

  return (
    <div className="p-5 sm:p-8">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-[var(--color-muted)]">{contacts.length} contacts</p>
        <button
          type="button"
          onClick={() => setEditing('new')}
          className="flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> Add Contact
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contacts.map((c) => (
          <div key={c.id} className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold">{c.name}</p>
                <p className="text-xs text-[var(--color-muted)]">{c.company}</p>
              </div>
              <div className="flex gap-1">
                <button type="button" onClick={() => setEditing(c)} aria-label={`Edit ${c.name}`} className="rounded-lg p-1.5 hover:bg-black/5">
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => deleteContact(c.id)} aria-label={`Delete ${c.name}`} className="rounded-lg p-1.5 hover:bg-black/5">
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="mt-3 space-y-1.5 text-xs text-[var(--color-muted)]">
              <p className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" aria-hidden="true" /> {c.email}</p>
              <p className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" aria-hidden="true" /> {c.phone}</p>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <ContactFormModal
          initial={editing === 'new' ? undefined : editing}
          onClose={() => setEditing(null)}
          onSave={(data) => {
            if (editing === 'new') addContact(data)
            else updateContact(editing.id, data)
            setEditing(null)
          }}
        />
      )}
    </div>
  )
}
