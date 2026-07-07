import { useState } from 'react'
import { parties, incomeHeads } from '../data/appData'
import { exportExcel, getHotelInvoices, getTransportInvoices } from '../data/storage'
import { TrendingUp, Filter, Download, Printer } from 'lucide-react'
import CalendarInput from '../components/CalendarInput'

export default function SalesReport() {
  const [filterParty, setFilterParty] = useState('')
  const [filterType, setFilterType] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')

  const salesData = [...getHotelInvoices(), ...getTransportInvoices()].map((row) => ({
    id: `${row.type}-${row.id}`,
    dn: row.dn,
    date: row.date || row.checkIn,
    party: row.party,
    hotel: row.hotel || `${row.vehicle || ''} ${row.service || ''}`.trim(),
    receivable: Number(row.receivableSAR || row.receivablePKR) || 0,
    payable: Number(row.payableSAR || row.payablePKR) || 0,
    income: (Number(row.receivableSAR || row.receivablePKR) || 0) - (Number(row.payableSAR || row.payablePKR) || 0),
    type: row.type,
  }))

  const filtered = salesData.filter(r => {
    if (filterParty && r.party !== filterParty) return false
    if (filterType && r.type !== filterType) return false
    if (fromDate && r.date < fromDate) return false
    if (toDate && r.date > toDate) return false
    return true
  })

  const totalReceivable = filtered.reduce((s, r) => s + r.receivable, 0)
  const totalPayable = filtered.reduce((s, r) => s + r.payable, 0)
  const totalIncome = filtered.reduce((s, r) => s + r.income, 0)

  const selectClass = "px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-emerald-500 outline-none"

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3"><TrendingUp className="w-6 h-6" /><h2 className="text-lg font-bold">Sales Reports</h2></div>
          <div className="flex gap-2">
            <button type="button" onClick={() => exportExcel('sales-report.xls', [{ name: 'Sales Report', rows: [['DN', 'Date', 'Party', 'Hotel/Service', 'Type', 'Receivable', 'Payable', 'Income'], ...filtered.map((row) => [row.dn, row.date, row.party, row.hotel, row.type, row.receivable, row.payable, row.income])] }])} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1"><Download className="w-4 h-4" /> Export Excel</button>
            <button type="button" onClick={() => window.print()} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1"><Printer className="w-4 h-4" /> Print</button>
          </div>
        </div>

        {/* Filters */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex flex-wrap gap-4 items-end">
            <div><label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Party</label><select value={filterParty} onChange={(e) => setFilterParty(e.target.value)} className={selectClass}><option value="">All Parties</option>{parties.map(p => <option key={p}>{p}</option>)}</select></div>
            <div><label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Type</label><select value={filterType} onChange={(e) => setFilterType(e.target.value)} className={selectClass}><option value="">All Types</option><option>Hotel</option><option>Transport</option>{incomeHeads.map((head) => <option key={head}>{head}</option>)}</select></div>
            <div><label className="block text-xs font-semibold text-gray-600 uppercase mb-1">From Date</label><CalendarInput value={fromDate} onChange={setFromDate} className="w-36 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" /></div>
            <div><label className="block text-xs font-semibold text-gray-600 uppercase mb-1">To Date</label><CalendarInput value={toDate} onChange={setToDate} className="w-36 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" /></div>
            <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg flex items-center gap-2"><Filter className="w-4 h-4" /> Filter</button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 p-6 border-b border-gray-100">
          <div className="p-4 bg-blue-50 rounded-xl"><p className="text-xs text-blue-600 font-medium uppercase">Total Receivable</p><p className="text-xl font-bold text-blue-800 mt-1">SAR {totalReceivable.toLocaleString()}</p></div>
          <div className="p-4 bg-red-50 rounded-xl"><p className="text-xs text-red-600 font-medium uppercase">Total Payable</p><p className="text-xl font-bold text-red-800 mt-1">SAR {totalPayable.toLocaleString()}</p></div>
          <div className="p-4 bg-emerald-50 rounded-xl"><p className="text-xs text-emerald-600 font-medium uppercase">Net Income</p><p className="text-xl font-bold text-emerald-800 mt-1">SAR {totalIncome.toLocaleString()}</p></div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">S#</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">DN#</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Party</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hotel/Service</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Receivable</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Payable</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Income</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((row, i) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                  <td className="px-4 py-3 text-emerald-600 font-medium">{row.dn}</td>
                  <td className="px-4 py-3 text-gray-600">{row.date}</td>
                  <td className="px-4 py-3 text-gray-800">{row.party}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs max-w-[180px] truncate">{row.hotel}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-0.5 text-xs rounded-full font-medium ${row.type === 'Hotel' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>{row.type}</span></td>
                  <td className="px-4 py-3 text-right text-gray-800">{row.receivable.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-gray-800">{row.payable.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-semibold text-emerald-700">{row.income.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-emerald-50 font-bold">
              <tr>
                <td colSpan={6} className="px-4 py-3 text-right text-sm text-emerald-800 uppercase">Totals:</td>
                <td className="px-4 py-3 text-right text-emerald-800">{totalReceivable.toLocaleString()}</td>
                <td className="px-4 py-3 text-right text-emerald-800">{totalPayable.toLocaleString()}</td>
                <td className="px-4 py-3 text-right text-emerald-800">{totalIncome.toLocaleString()}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}
