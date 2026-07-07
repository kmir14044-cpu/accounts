import express from 'express'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const app = express()
const PORT = process.env.PORT || 3001
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'database', 'tours-pakistan-db.json')

const defaultDb = {
  hotelInvoices: {},
  transportInvoices: {},
  vouchers: {},
  users: [
    { id: 1, login: 'admin', password: '12345678', name: 'Admin', role: 'Admin', status: 'Active' },
  ],
  taxYears: ['2025-26'],
  activeTaxYear: '2025-26',
}

const ensureDb = async () => {
  await fs.mkdir(path.dirname(DB_FILE), { recursive: true })
  try {
    await fs.access(DB_FILE)
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify(defaultDb, null, 2))
  }
}

const readDb = async () => {
  await ensureDb()
  try {
    const raw = await fs.readFile(DB_FILE, 'utf8')
    return { ...defaultDb, ...JSON.parse(raw || '{}') }
  } catch {
    return { ...defaultDb }
  }
}

const writeDb = async (db) => {
  await ensureDb()
  await fs.writeFile(DB_FILE, JSON.stringify({ ...defaultDb, ...db }, null, 2))
}

app.use(express.json({ limit: '10mb' }))
app.use(express.static(path.join(__dirname, 'dist')))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/api/db', async (_req, res) => {
  res.json(await readDb())
})

app.post('/api/db', async (req, res) => {
  const nextDb = { ...defaultDb, ...(req.body || {}) }
  await writeDb(nextDb)
  res.json({ ok: true, db: nextDb })
})

app.post('/api/db/merge', async (req, res) => {
  const current = await readDb()
  const incoming = req.body || {}
  const merged = {
    ...current,
    ...incoming,
    hotelInvoices: { ...current.hotelInvoices, ...(incoming.hotelInvoices || {}) },
    transportInvoices: { ...current.transportInvoices, ...(incoming.transportInvoices || {}) },
    vouchers: { ...current.vouchers, ...(incoming.vouchers || {}) },
    users: Array.isArray(incoming.users) && incoming.users.length > current.users.length ? incoming.users : current.users,
    taxYears: Array.from(new Set([...(current.taxYears || []), ...((incoming.taxYears || []))])),
    activeTaxYear: incoming.activeTaxYear || current.activeTaxYear,
  }
  await writeDb(merged)
  res.json({ ok: true, db: merged })
})

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Tours Pakistan app running on port ${PORT}`)
  console.log(`Database file: ${DB_FILE}`)
})
