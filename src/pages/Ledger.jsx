import { useState } from 'react'
import { accountHeads } from '../data/appData'
import { exportExcel, getAllTransactions } from '../data/storage'
import { Wallet, Download, Filter, Printer } from 'lucide-react'
import CalendarInput from '../components/CalendarInput'

export default function Ledger() {
  const [selectedAccount, setSelectedAccount] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')

  const entries = getAllTransactions()
    .filter((row) => !selectedAccount || row.party === selectedAccount || row.vendor === selectedAccount || row.incomeHead === selectedAccount)
    .map((row) => ({
      date: row.date || row.checkIn || '',
      particulars: `${row.dn || row.number} ${row.party || ''} ${row.hotel || row.service || row.details || ''}`,
      debit: Number(row.receivablePKR || row.amountPKR || 0),
      credit: Number(row.payablePKR || 0),
    }))
    .map((row, index, list) => ({
      ...row,
      balance: list.slice(0, index + 1).reduce((sum, item) => sum + item.debit - item.credit, 0),
    }))

  const totalDebit = entries.reduce((s, r) => s + r.debit, 0)
  const totalCredit = entries.reduce((s, r) => s + r.credit, 0)

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
        <div className="px-6 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3"><Wallet className="w-6 h-6" /><h2 className="text-lg font-bold">Ledger</h2></div>
          <div className="flex gap-2">
            <button type="button" onClick={() => exportExcel('ledger.xls', [{ name: 'Ledger', rows: [['Date', 'Particulars', 'Debit', 'Credit', 'Balance'], ...entries.map((row) => [row.date, row.particulars, row.debit, row.credit, row.balance])] }])} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1"><Download className="w-4 h-4" /> Export Excel</button>
            <button type="button" onClick={() => window.print()} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1"><Printer className="w-4 h-4" /> Print</button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-4 items-end mb-6">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">Account Head</label>
              <select value={selectedAccount} onChange={(e) => setSelectedAccount(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-emerald-500 outline-none">
                <option value="">-- Select Account --</option>
                {accountHeads.map(h => <option key={h}>{h}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">From Date</label>
              <CalendarInput value={fromDate} onChange={setFromDate} className="w-36 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">To Date</label>
              <CalendarInput value={toDate} onChange={setToDate} className="w-36 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>
            <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors"><Filter className="w-4 h-4" /> Filter</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Particulars</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Debit (Rs.)</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Credit (Rs.)</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {entries.map((entry, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-600">{entry.date}</td>
                    <td className="px-4 py-3 text-gray-800 font-medium">{entry.particulars}</td>
                    <td className="px-4 py-3 text-right text-gray-800">{entry.debit ? entry.debit.toLocaleString() : '-'}</td>
                    <td className="px-4 py-3 text-right text-gray-800">{entry.credit ? entry.credit.toLocaleString() : '-'}</td>
                    <td className="px-4 py-3 text-right font-semibold text-emerald-700">{entry.balance.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50 font-semibold">
                <tr>
                  <td colSpan={2} className="px-4 py-3 text-right text-xs text-gray-500 uppercase">Totals:</td>
                  <td className="px-4 py-3 text-right text-gray-800">{totalDebit.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-gray-800">{totalCredit.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-emerald-700">{entries[entries.length - 1]?.balance.toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
