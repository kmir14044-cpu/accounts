import { sampleBookings, sampleVouchers } from './appData'

const keys = {
  hotelInvoices: 'bst.hotelInvoices',
  transportInvoices: 'bst.transportInvoices',
  vouchers: 'bst.vouchers',
  users: 'bst.users',
  taxYears: 'bst.taxYears',
  activeTaxYear: 'bst.activeTaxYear',
}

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

let db = { ...defaultDb }
let dbReady = false


const legacyRead = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

const shortKey = (storageKey) => storageKey.replace('bst.', '')

const buildDbFromLocalStorage = () => {
  const years = legacyRead(keys.taxYears, defaultDb.taxYears)
  const activeTaxYear = legacyRead(keys.activeTaxYear, defaultDb.activeTaxYear) || years[0] || '2025-26'
  const nextDb = {
    ...defaultDb,
    users: legacyRead(keys.users, defaultDb.users),
    taxYears: years,
    activeTaxYear,
    hotelInvoices: {},
    transportInvoices: {},
    vouchers: {},
  }

  years.forEach((year) => {
    nextDb.hotelInvoices[year] = legacyRead(`${keys.hotelInvoices}.${year}`, year === '2025-26' ? legacyRead(keys.hotelInvoices, sampleBookings) : [])
    nextDb.transportInvoices[year] = legacyRead(`${keys.transportInvoices}.${year}`, year === '2025-26' ? legacyRead(keys.transportInvoices, []) : [])
    nextDb.vouchers[year] = legacyRead(`${keys.vouchers}.${year}`, year === '2025-26' ? legacyRead(keys.vouchers, sampleVouchers) : [])
  })

  if (!nextDb.hotelInvoices['2025-26']) nextDb.hotelInvoices['2025-26'] = sampleBookings
  if (!nextDb.transportInvoices['2025-26']) nextDb.transportInvoices['2025-26'] = []
  if (!nextDb.vouchers['2025-26']) nextDb.vouchers['2025-26'] = sampleVouchers
  return nextDb
}

const cacheDbToLocalStorage = () => {
  try {
    localStorage.setItem(keys.users, JSON.stringify(db.users || defaultDb.users))
    localStorage.setItem(keys.taxYears, JSON.stringify(db.taxYears || defaultDb.taxYears))
    localStorage.setItem(keys.activeTaxYear, JSON.stringify(db.activeTaxYear || defaultDb.activeTaxYear))
    ;(db.taxYears || []).forEach((year) => {
      localStorage.setItem(`${keys.hotelInvoices}.${year}`, JSON.stringify(db.hotelInvoices?.[year] || []))
      localStorage.setItem(`${keys.transportInvoices}.${year}`, JSON.stringify(db.transportInvoices?.[year] || []))
      localStorage.setItem(`${keys.vouchers}.${year}`, JSON.stringify(db.vouchers?.[year] || []))
    })
  } catch {
    // Browser storage may be blocked; the server database remains the source of truth.
  }
}

const apiGetDb = async () => {
  const response = await fetch('/api/db')
  if (!response.ok) throw new Error('Database API is not available')
  return response.json()
}

const apiSaveDb = async (nextDb) => {
  const response = await fetch('/api/db', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nextDb),
  })
  if (!response.ok) throw new Error('Database save failed')
  return response.json()
}

export const initializeStorage = async () => {
  if (dbReady) return db
  const localDb = buildDbFromLocalStorage()
  db = localDb

  try {
    const remoteDb = await apiGetDb()
    db = { ...defaultDb, ...remoteDb }
    dbReady = true
    cacheDbToLocalStorage()
    return db
  } catch {
    dbReady = true
    cacheDbToLocalStorage()
    return db
  }
}

const persist = (nextDb = db) => {
  db = { ...defaultDb, ...nextDb }
  cacheDbToLocalStorage()
  apiSaveDb(db).catch(() => {})
  return db
}

const getYearRecords = (collection, fallback = [], year = getActiveTaxYear()) => {
  const records = db?.[collection]?.[year]
  if (Array.isArray(records)) return records
  if (year === '2025-26') return fallback
  return []
}

const setYearRecords = (storageKey, rows, year = getActiveTaxYear()) => {
  const collection = shortKey(storageKey)
  const nextDb = {
    ...db,
    [collection]: {
      ...(db[collection] || {}),
      [year]: rows,
    },
  }
  persist(nextDb)
  return rows
}

export const getTaxYears = () => db.taxYears?.length ? db.taxYears : defaultDb.taxYears

export const getActiveTaxYear = () => db.activeTaxYear || getTaxYears()[0] || '2025-26'

export const getHotelInvoices = () => getYearRecords('hotelInvoices', sampleBookings)

export const saveHotelInvoice = (invoice) => {
  const invoices = getHotelInvoices()
  const existingId = Number(invoice.id) || 0
  const nextId = existingId || Math.max(0, ...invoices.map((item) => Number(item.id) || 0)) + 1
  const dnNumber = invoice.dn || `DN-${Math.max(56, nextId)}`
  const record = {
    id: nextId,
    dn: dnNumber,
    type: 'Hotel',
    date: invoice.invoiceDate || invoice.date,
    party: invoice.party || 'Walking Guest',
    vendor: invoice.vendor,
    name: invoice.name || invoice.party || 'Walking Guest',
    hvNo: invoice.hvNo ? `${invoice.hvPrefix || ''}${invoice.hvNo}` : dnNumber,
    hvPrefix: invoice.hvPrefix,
    detail: invoice.detail,
    hotel: invoice.hotel,
    meal: invoice.meal,
    roomType: invoice.roomType || invoice.roomTypeSelect,
    checkIn: invoice.checkIn,
    checkOut: invoice.checkOut,
    nights: Number(invoice.nights) || 0,
    pax: Number(invoice.pax) || 0,
    optionDate: invoice.optionDate,
    reference: invoice.reference,
    brn: invoice.reference,
    reservation: invoice.reservation,
    roomNo: invoice.roomNo,
    rooms: invoice.rooms,
    remarks: invoice.remarks,
    contact: invoice.contact,
    receivableSAR: Number(invoice.receivableSAR) || 0,
    payableSAR: Number(invoice.payableSAR) || 0,
    receivablePKR: Number(invoice.receivablePKR) || 0,
    payablePKR: Number(invoice.payablePKR) || 0,
    incomeHead: invoice.incomeHead,
    salesman: invoice.salesman || 'ADMIN',
    status: invoice.status || 'TENTATIVE',
  }
  const next = existingId ? invoices.map((item) => Number(item.id) === existingId ? record : item) : [record, ...invoices]
  return setYearRecords(keys.hotelInvoices, next)
}

export const deleteHotelInvoice = (id) => setYearRecords(keys.hotelInvoices, getHotelInvoices().filter((item) => Number(item.id) !== Number(id)))

export const getTransportInvoices = () => getYearRecords('transportInvoices', [])

export const saveTransportInvoice = (invoice) => {
  const invoices = getTransportInvoices()
  const existingId = Number(invoice.id) || 0
  const nextId = existingId || Math.max(0, ...invoices.map((item) => Number(item.id) || 0)) + 1
  const record = {
    id: nextId,
    dn: invoice.dn || `T-${nextId}`,
    type: 'Transport',
    date: invoice.invoiceDate || invoice.date,
    party: invoice.party || 'Walking Guest',
    vendor: invoice.vendor,
    name: invoice.name || invoice.party || 'Walking Guest',
    hvNo: invoice.hvNo || `T-${nextId}`,
    detail: invoice.detail,
    vehicle: invoice.vehicle,
    service: invoice.service,
    checkIn: invoice.checkIn,
    reference: invoice.reference,
    reservation: invoice.reservation,
    pax: Number(invoice.pax) || 0,
    receivableSAR: Number(invoice.receivableSAR) || 0,
    payableSAR: Number(invoice.payableSAR) || 0,
    receivablePKR: Number(invoice.receivablePKR) || 0,
    payablePKR: Number(invoice.payablePKR) || 0,
    incomeHead: invoice.incomeHead,
    salesman: invoice.salesman || 'ADMIN',
    status: 'CONFIRMED',
  }
  const next = existingId ? invoices.map((item) => Number(item.id) === existingId ? record : item) : [record, ...invoices]
  return setYearRecords(keys.transportInvoices, next)
}

export const deleteTransportInvoice = (id) => setYearRecords(keys.transportInvoices, getTransportInvoices().filter((item) => Number(item.id) !== Number(id)))

export const getVouchers = () => getYearRecords('vouchers', sampleVouchers)

export const saveVoucher = (voucher) => {
  const vouchers = getVouchers()
  const existingId = Number(voucher.id) || 0
  const nextId = existingId || Math.max(0, ...vouchers.map((item) => Number(item.id) || 0)) + 1
  const type = voucher.type || 'PV'
  const record = {
    id: nextId,
    type,
    number: voucher.number || `${type}-${nextId}`,
    date: voucher.date,
    party: voucher.party || voucher.name || 'Walking Guest',
    name: voucher.name,
    details: voucher.details,
    amount: Number(voucher.amountSAR) || Number(voucher.amount) || 0,
    currency: 'SAR',
    amountPKR: Number(voucher.amountPKR) || 0,
    rows: voucher.rows || [],
  }
  const next = existingId ? vouchers.map((item) => Number(item.id) === existingId ? record : item) : [record, ...vouchers]
  return setYearRecords(keys.vouchers, next)
}

export const deleteVoucher = (id) => setYearRecords(keys.vouchers, getVouchers().filter((item) => Number(item.id) !== Number(id)))

export const getAllTransactions = () => [
  ...getHotelInvoices(),
  ...getTransportInvoices(),
  ...getVouchers(),
]

export const getUsers = () => db.users?.length ? db.users : defaultDb.users

export const saveUser = (user) => {
  const users = getUsers()
  const existingId = Number(user.id) || 0
  const nextId = existingId || Math.max(0, ...users.map((item) => Number(item.id) || 0)) + 1
  const record = {
    id: nextId,
    login: user.login,
    password: user.password,
    name: user.name || user.login,
    role: user.role || 'Operator',
    status: user.status || 'Active',
  }
  const next = existingId ? users.map((item) => Number(item.id) === existingId ? record : item) : [...users, record]
  persist({ ...db, users: next })
  return next
}

export const deleteUser = (id) => {
  const next = getUsers().filter((item) => Number(item.id) !== Number(id))
  persist({ ...db, users: next })
  return next
}

export const authenticateUser = async (login, password) => {
  await initializeStorage()
  return getUsers().find((user) => user.login === login && user.password === password && user.status === 'Active')
}

export const setActiveTaxYear = (year) => {
  persist({ ...db, activeTaxYear: year })
  return year
}

export const saveTaxYear = (year) => {
  const clean = String(year || '').trim()
  if (!clean) return getTaxYears()
  const years = getTaxYears()
  const next = years.includes(clean) ? years : [...years, clean]
  persist({ ...db, taxYears: next, activeTaxYear: db.activeTaxYear || clean })
  return getTaxYears()
}

export const deleteTaxYear = (year) => {
  const next = getTaxYears().filter((item) => item !== year)
  const safeYears = next.length ? next : ['2025-26']
  const activeTaxYear = getActiveTaxYear() === year ? safeYears[0] : getActiveTaxYear()
  persist({ ...db, taxYears: safeYears, activeTaxYear })
  return getTaxYears()
}

export const exportCsv = (filename, rows) => {
  const csv = rows.map((row) => row.map((cell) => `"${String(cell ?? '').replaceAll('"', '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export const exportExcel = (filename, sheets) => {
  const escape = (value) => String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    table { border-collapse: collapse; margin-bottom: 24px; }
    th, td { border: 1px solid #777; padding: 6px 8px; font-family: Arial, sans-serif; font-size: 12px; }
    th { background: #d9eaf7; font-weight: 700; }
    h2 { font-family: Arial, sans-serif; }
  </style>
</head>
<body>
${sheets.map((sheet) => `
  <h2>${escape(sheet.name)}</h2>
  <table>
    <tbody>
      ${sheet.rows.map((row, rowIndex) => `<tr>${row.map((cell) => rowIndex === 0 ? `<th>${escape(cell)}</th>` : `<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}
    </tbody>
  </table>
`).join('')}
</body>
</html>`
  const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename.endsWith('.xls') ? filename : `${filename}.xls`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
