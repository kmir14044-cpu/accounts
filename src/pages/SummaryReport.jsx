import { useMemo, useState } from 'react'
import { exportExcel, getHotelInvoices, getTransportInvoices } from '../data/storage'
import { BarChart3 } from 'lucide-react'
import { hotels, parties, vendors } from '../data/appData'
import { CheckboxGroup, LegacyDateRange, RadioGroup } from '../components/LegacyControls'
import ReportActions from '../components/ReportActions'

const titles = {
  party: 'Party Summary',
  vendor: 'Vendor Summary',
  room: 'Room Occupancy',
  income: 'Income Summary',
  sales: 'Sales Summary',
  outstanding: 'Invoice Wise Outstanding - Party Report',
}

export default function SummaryReport({ type = 'income' }) {
  const [view, setView] = useState('All')
  const invoices = [...getHotelInvoices(), ...getTransportInvoices()]
  const rows = useMemo(() => {
    const grouped = new Map()
    invoices.forEach((item) => {
      const key =
        type === 'party' || type === 'outstanding' ? item.party :
        type === 'vendor' ? item.vendor || 'No Vendor' :
        type === 'room' ? item.roomType || item.vehicle || 'N/A' :
        type === 'sales' ? item.type :
        item.incomeHead || item.type
      const current = grouped.get(key) || { key, count: 0, pax: 0, rooms: 0, receivable: 0, payable: 0 }
      current.count += 1
      current.pax += Number(item.pax) || 0
      current.rooms += Number(item.rooms) || 0
      current.receivable += Number(item.receivableSAR || item.receivablePKR) || 0
      current.payable += Number(item.payableSAR || item.payablePKR) || 0
      grouped.set(key, current)
    })
    return [...grouped.values()]
  }, [invoices, type])
  const totalReceivable = rows.reduce((sum, row) => sum + row.receivable, 0)
  const totalPayable = rows.reduce((sum, row) => sum + row.payable, 0)

  const exportRows = () => exportExcel(`${type}-summary.xls`, [{ name: `${type} Summary`, rows: [['Head', 'Count', 'Pax', 'Rooms', 'Receivable', 'Payable', 'Balance'], ...rows.map((row) => [row.key, row.count, row.pax, row.rooms, row.receivable, row.payable, row.receivable - row.payable])] }])

  return (
    <div className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white flex items-center justify-between">
        <div className="flex items-center gap-3"><BarChart3 className="w-6 h-6" /><div><h2 className="text-lg font-bold">{titles[type]}</h2><p className="text-indigo-100 text-xs">Summaries, party/vendor breakups, sales and outstanding totals</p></div></div>
        <ReportActions onExport={exportRows} />
      </div>
      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-4 border-b">
        <LegacyDateRange />
        <select value={view} onChange={(e) => setView(e.target.value)} className="px-3 py-2 border rounded-lg bg-white text-sm"><option>All</option><option>Hotels</option><option>Transport</option><option>Vendors Summaries</option><option>Parties Summaries</option><option>Only Outstanding</option></select>
        {(type === 'party' || type === 'outstanding') && <RadioGroup label="Party Scope" name="party-scope" options={['Outstanding Parties', 'All Parties', 'Negative Parties']} />}
        {type === 'vendor' && <RadioGroup label="Vendor Scope" name="vendor-scope" options={['Outstanding Vendors', 'All Vendors', 'Advances Vendors']} />}
        {(type === 'party' || type === 'vendor') && <RadioGroup label="Currency Type" name={`${type}-summary-currency`} options={['PKR', 'SR']} />}
        {(type === 'party' || type === 'vendor') && <RadioGroup label="Date Type" name={`${type}-summary-date`} options={type === 'party' ? ['Invoice Date', 'Check-In Date'] : ['Booking Check In', 'Adjusted']} />}
        {type === 'income' && <RadioGroup label="Income Type" name="income-type" options={['Hotels', 'Transport']} />}
        {type === 'income' && <RadioGroup label="Summary" name="income-summary-type" options={['Vendors Summaries', 'Parties Summaries', 'Vendors Summaries (Hotel Wise)']} />}
        {type === 'sales' && <RadioGroup label="Sales Summary" name="sales-summary-type" options={['All Airlines Summary', 'Airline Wise Summary', 'All Parties Sales Summary']} />}
        {type === 'sales' && <RadioGroup label="View" name="sales-view" options={['Normal View', 'BSP View']} />}
        {type === 'room' && <select className="px-3 py-2 border rounded-lg bg-white text-sm"><option>Hotels</option>{hotels.map((item, index) => <option key={`${item}-${index}`}>{item}</option>)}</select>}
        {type === 'room' && <select className="px-3 py-2 border rounded-lg bg-white text-sm"><option>Party</option>{parties.map((item, index) => <option key={`${item}-${index}`}>{item}</option>)}</select>}
        {type === 'room' && <select className="px-3 py-2 border rounded-lg bg-white text-sm"><option>Vendor</option>{vendors.map((item, index) => <option key={`${item}-${index}`}>{item}</option>)}</select>}
        {type === 'outstanding' && <CheckboxGroup label="Options" options={['Salesman - Break up', 'Only Outstanding Invoices', 'Full Invoice', 'Fare Invoice']} />}
      </div>
      <div className="grid grid-cols-3 gap-4 p-6 border-b">
        <div className="p-4 bg-blue-50 rounded-xl"><p className="text-xs text-blue-600 font-semibold uppercase">Receivable</p><p className="text-xl font-bold text-blue-800">{totalReceivable.toLocaleString()}</p></div>
        <div className="p-4 bg-red-50 rounded-xl"><p className="text-xs text-red-600 font-semibold uppercase">Payable</p><p className="text-xl font-bold text-red-800">{totalPayable.toLocaleString()}</p></div>
        <div className="p-4 bg-emerald-50 rounded-xl"><p className="text-xs text-emerald-600 font-semibold uppercase">Balance</p><p className="text-xl font-bold text-emerald-800">{(totalReceivable - totalPayable).toLocaleString()}</p></div>
      </div>
      <table className="w-full text-sm">
        <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">Head</th><th className="px-4 py-3 text-right">Count</th><th className="px-4 py-3 text-right">Pax</th><th className="px-4 py-3 text-right">Rooms</th><th className="px-4 py-3 text-right">Receivable</th><th className="px-4 py-3 text-right">Payable</th><th className="px-4 py-3 text-right">Balance</th></tr></thead>
        <tbody className="divide-y divide-gray-100">{rows.map((row, index) => <tr key={`${row.key}-${index}`}><td className="px-4 py-3 font-medium">{row.key}</td><td className="px-4 py-3 text-right">{row.count}</td><td className="px-4 py-3 text-right">{row.pax}</td><td className="px-4 py-3 text-right">{row.rooms}</td><td className="px-4 py-3 text-right">{row.receivable.toLocaleString()}</td><td className="px-4 py-3 text-right">{row.payable.toLocaleString()}</td><td className="px-4 py-3 text-right font-semibold">{(row.receivable - row.payable).toLocaleString()}</td></tr>)}</tbody>
      </table>
      <div className="px-6 py-3 text-xs text-gray-500">View: {view}</div>
    </div>
  )
}
