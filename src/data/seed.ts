export type Stage = 'New' | 'Contacted' | 'Qualified' | 'Won' | 'Lost'

export type Lead = {
  id: string
  name: string
  company: string
  email: string
  value: number
  stage: Stage
}

export type Contact = {
  id: string
  name: string
  company: string
  email: string
  phone: string
}

export type Task = {
  id: string
  title: string
  due: string
  done: boolean
}

export const stages: Stage[] = ['New', 'Contacted', 'Qualified', 'Won', 'Lost']

export const seedLeads: Lead[] = [
  { id: 'l1', name: 'Ananya Rao', company: 'Bluewave Retail', email: 'ananya@bluewave.example', value: 185000, stage: 'Qualified' },
  { id: 'l2', name: 'Vikram Shah', company: 'Terra Foods', email: 'vikram@terrafoods.example', value: 92000, stage: 'New' },
  { id: 'l3', name: 'Priya Nair', company: 'Harbor Realty', email: 'priya@harborrealty.example', value: 340000, stage: 'Won' },
  { id: 'l4', name: 'Karan Malhotra', company: 'Nimbus Health', email: 'karan@nimbushealth.example', value: 128000, stage: 'Contacted' },
  { id: 'l5', name: 'Sana Iqbal', company: 'Crestline Edu', email: 'sana@crestline.example', value: 76000, stage: 'Lost' },
  { id: 'l6', name: 'Rohan Desai', company: 'Pinecrest Hotels', email: 'rohan@pinecrest.example', value: 410000, stage: 'Qualified' },
  { id: 'l7', name: 'Divya Menon', company: 'Oakfield Textiles', email: 'divya@oakfield.example', value: 155000, stage: 'New' },
]

export const seedContacts: Contact[] = [
  { id: 'c1', name: 'Ananya Rao', company: 'Bluewave Retail', email: 'ananya@bluewave.example', phone: '+91 98XXX XXXXX' },
  { id: 'c2', name: 'Vikram Shah', company: 'Terra Foods', email: 'vikram@terrafoods.example', phone: '+91 97XXX XXXXX' },
  { id: 'c3', name: 'Priya Nair', company: 'Harbor Realty', email: 'priya@harborrealty.example', phone: '+91 99XXX XXXXX' },
  { id: 'c4', name: 'Karan Malhotra', company: 'Nimbus Health', email: 'karan@nimbushealth.example', phone: '+91 98XXX XXXXX' },
]

export const seedTasks: Task[] = [
  { id: 't1', title: 'Follow up with Bluewave Retail on proposal', due: '2026-12-10', done: false },
  { id: 't2', title: 'Send contract to Harbor Realty', due: '2026-12-09', done: true },
  { id: 't3', title: 'Prepare demo for Pinecrest Hotels', due: '2026-12-12', done: false },
  { id: 't4', title: 'Qualify inbound lead from Oakfield Textiles', due: '2026-12-11', done: false },
]

// Static sample data purely for the dashboard's "leads by month" chart.
export const monthlyLeads = [
  { month: 'Jul', count: 8 },
  { month: 'Aug', count: 11 },
  { month: 'Sep', count: 9 },
  { month: 'Oct', count: 14 },
  { month: 'Nov', count: 17 },
  { month: 'Dec', count: 7 },
]
