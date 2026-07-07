import { accountHeads } from '../data/appData'
import { exportExcel } from '../data/storage'
import { PieChart, Download, Printer } from 'lucide-react'

const trialData = [
  { head: 'Hotel Income', debit: 0, credit: 125000 },
  { head: 'Transport Income', debit: 0, credit: 45000 },
  { head: 'Umrah Income', debit: 0, credit: 80000 },
  { head: 'Dua Travel', debit: 95000, credit: 0 },
  { head: 'Fox Travel', debit: 62000, credit: 0 },
  { head: 'Walking Guest', debit: 38000, credit: 0 },
  { head: 'Maden', debit: 0, credit: 55000 },
  { head: 'Purchase Tickets', debit: 120000, credit: 0 },
  { head: 'Sales Tickets', debit: 0, credit: 150000 },
]

export default function TrialBalance() {
  const totalDebit = trialData.reduce((s, r) => s + r.debit, 0)
  const totalCredit = trialData.reduce((s, r) => s + r.credit, 0)

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3"><PieChart className="w-6 h-6" /><h2 className="text-lg font-bold">Trial Balance</h2></div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-indigo-200">As of June 2026</span>
            <button type="button" onClick={() => exportExcel('trial-balance.xls', [{ name: 'Trial Balance', rows: [['S#', 'Account Head', 'Debit', 'Credit'], ...trialData.map((row, index) => [index + 1, row.head, row.debit, row.credit]), ['Total', '', totalDebit, totalCredit]] }])} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1"><Download className="w-4 h-4" /> Export Excel</button>
            <button type="button" onClick={() => window.print()} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1"><Printer className="w-4 h-4" /> Print</button>
          </div>
        </div>

        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase w-12">S#</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Account Head</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Debit (Rs.)</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Credit (Rs.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {trialData.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                    <td className="px-4 py-3 text-gray-800 font-medium">{row.head}</td>
                    <td className="px-4 py-3 text-right text-gray-800">{row.debit ? row.debit.toLocaleString() : '-'}</td>
                    <td className="px-4 py-3 text-right text-gray-800">{row.credit ? row.credit.toLocaleString() : '-'}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-emerald-50 font-bold">
                <tr>
                  <td colSpan={2} className="px-4 py-3 text-right text-sm text-emerald-800 uppercase">Total:</td>
                  <td className="px-4 py-3 text-right text-emerald-800">{totalDebit.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-emerald-800">{totalCredit.toLocaleString()}</td>
                </tr>
                <tr className="bg-emerald-100">
                  <td colSpan={2} className="px-4 py-2 text-right text-xs text-emerald-700">Difference:</td>
                  <td colSpan={2} className={`px-4 py-2 text-right text-sm font-bold ${totalDebit === totalCredit ? 'text-green-600' : 'text-red-600'}`}>
                    {totalDebit === totalCredit ? 'Balanced' : `Rs. ${Math.abs(totalDebit - totalCredit).toLocaleString()}`}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
