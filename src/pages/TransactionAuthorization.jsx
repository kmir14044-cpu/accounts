import { getAllTransactions } from '../data/storage'
import { LegacyDateRange, RadioGroup } from '../components/LegacyControls'
import { ShieldCheck } from 'lucide-react'

export default function TransactionAuthorization() {
  const rows = getAllTransactions()

  return (
    <div className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 bg-gradient-to-r from-emerald-700 to-slate-800 text-white flex items-center gap-3">
        <ShieldCheck className="w-6 h-6" />
        <div>
          <h2 className="text-lg font-bold">Authorized - Transaction Authorization</h2>
          <p className="text-emerald-100 text-xs">Receipt, payment, cash, journal, all, and data-entry authorization report</p>
        </div>
      </div>
      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-4 border-b">
        <select className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm">
          {['Receipt', 'Payment', 'Cash', 'Journal', 'All', 'Data Entry'].map((item) => <option key={item}>{item}</option>)}
        </select>
        <LegacyDateRange />
        <select className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm">
          {['ALL', 'HOLD', 'AUTHORIZED'].map((item) => <option key={item}>{item}</option>)}
        </select>
        <RadioGroup label="Arrangement" name="auth-arrangement" options={['Voucher No.-Wise', 'Date-Wise']} />
        <input className="px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Comment" />
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold">Generate Books</button>
      </div>
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr><th className="px-4 py-3 text-left">Date</th><th className="px-4 py-3 text-left">Type</th><th className="px-4 py-3 text-left">No.</th><th className="px-4 py-3 text-left">Party</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-right">Amount</th></tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((row) => (
            <tr key={`${row.type}-${row.id}`}>
              <td className="px-4 py-3">{row.date || row.checkIn}</td>
              <td className="px-4 py-3">{row.type}</td>
              <td className="px-4 py-3 text-emerald-600 font-semibold">{row.number || row.dn}</td>
              <td className="px-4 py-3">{row.party}</td>
              <td className="px-4 py-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full">AUTHORIZED</span></td>
              <td className="px-4 py-3 text-right">{(row.amountPKR || row.receivablePKR || row.amount || row.receivableSAR || 0).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
