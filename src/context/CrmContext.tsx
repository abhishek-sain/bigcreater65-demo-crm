import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { seedLeads, seedContacts, seedTasks, type Lead, type Contact, type Task, type Stage } from '../data/seed'

export type ActivityEntry = { id: string; text: string; time: string }

type CrmContextValue = {
  leads: Lead[]
  contacts: Contact[]
  tasks: Task[]
  activity: ActivityEntry[]
  addLead: (lead: Omit<Lead, 'id'>) => void
  updateLead: (id: string, patch: Partial<Lead>) => void
  deleteLead: (id: string) => void
  moveLeadStage: (id: string, stage: Stage) => void
  addContact: (contact: Omit<Contact, 'id'>) => void
  updateContact: (id: string, patch: Partial<Contact>) => void
  deleteContact: (id: string) => void
  addTask: (title: string, due: string) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void
}

const CrmContext = createContext<CrmContextValue | null>(null)

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function persist<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore (private mode / storage unavailable) */
  }
}

function uid() {
  return Math.random().toString(36).slice(2, 10)
}

function now() {
  return new Date().toLocaleString('en-IN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' })
}

export function CrmProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(() => readJSON('flowcrm-leads', seedLeads))
  const [contacts, setContacts] = useState<Contact[]>(() => readJSON('flowcrm-contacts', seedContacts))
  const [tasks, setTasks] = useState<Task[]>(() => readJSON('flowcrm-tasks', seedTasks))
  const [activity, setActivity] = useState<ActivityEntry[]>(() =>
    readJSON('flowcrm-activity', [{ id: uid(), text: 'Demo workspace loaded with sample data.', time: now() }]),
  )

  useEffect(() => persist('flowcrm-leads', leads), [leads])
  useEffect(() => persist('flowcrm-contacts', contacts), [contacts])
  useEffect(() => persist('flowcrm-tasks', tasks), [tasks])
  useEffect(() => persist('flowcrm-activity', activity), [activity])

  function log(text: string) {
    setActivity((prev) => [{ id: uid(), text, time: now() }, ...prev].slice(0, 30))
  }

  function addLead(lead: Omit<Lead, 'id'>) {
    setLeads((prev) => [{ ...lead, id: uid() }, ...prev])
    log(`New lead added: ${lead.name} (${lead.company})`)
  }
  function updateLead(id: string, patch: Partial<Lead>) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)))
    log(`Lead updated: ${patch.name ?? leads.find((l) => l.id === id)?.name ?? id}`)
  }
  function deleteLead(id: string) {
    const lead = leads.find((l) => l.id === id)
    setLeads((prev) => prev.filter((l) => l.id !== id))
    if (lead) log(`Lead removed: ${lead.name}`)
  }
  function moveLeadStage(id: string, stage: Stage) {
    const lead = leads.find((l) => l.id === id)
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, stage } : l)))
    if (lead) log(`${lead.name} moved to ${stage}`)
  }

  function addContact(contact: Omit<Contact, 'id'>) {
    setContacts((prev) => [{ ...contact, id: uid() }, ...prev])
    log(`New contact added: ${contact.name}`)
  }
  function updateContact(id: string, patch: Partial<Contact>) {
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)))
    log(`Contact updated: ${patch.name ?? contacts.find((c) => c.id === id)?.name ?? id}`)
  }
  function deleteContact(id: string) {
    const contact = contacts.find((c) => c.id === id)
    setContacts((prev) => prev.filter((c) => c.id !== id))
    if (contact) log(`Contact removed: ${contact.name}`)
  }

  function addTask(title: string, due: string) {
    setTasks((prev) => [{ id: uid(), title, due, done: false }, ...prev])
    log(`New task created: ${title}`)
  }
  function toggleTask(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
    const task = tasks.find((t) => t.id === id)
    if (task) log(`Task ${task.done ? 'reopened' : 'completed'}: ${task.title}`)
  }
  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <CrmContext.Provider
      value={{
        leads, contacts, tasks, activity,
        addLead, updateLead, deleteLead, moveLeadStage,
        addContact, updateContact, deleteContact,
        addTask, toggleTask, deleteTask,
      }}
    >
      {children}
    </CrmContext.Provider>
  )
}

export function useCrm() {
  const ctx = useContext(CrmContext)
  if (!ctx) throw new Error('useCrm must be used within CrmProvider')
  return ctx
}
