import { useMemo, useState } from 'react'
import { parties, vendors } from '../data/appData'
import { exportExcel, getAllTransactions } from '../data/storage'
import { FileText } from 'lucide-react'
import { LegacyDateRange, RadioGroup } from '../components/LegacyControls'
import ReportActions from '../components/ReportActions'

export default function StatementReport({ type = 'party' }) {
  const isVendor = type === 'vendor'
  const options = isVendor ? vendors : parties
  const [account, setAccount] = useState(options[0] || '')
  const rows = useMemo(() => getAllTransactions().filter((row) => isVendor ? row.vendor === account || row.party === account : row.party === account), [account, isVendor])
  const totalDebit = rows.reduce((sum, row) => sum + (Number(row.receivablePKR) || Number(row.amountPKR) || 0), 0)
  const totalCredit = rows.reduce((sum, row) => sum + (Number(row.payablePKR) || 0), 0)

  const exportRows = () => exportExcel(`${type}-statement.xls`, [{ name: `${type} Statement`, rows: [['Date', 'No', 'Particulars', 'Debit', 'Credit'], ...rows.map((row) => [row.date, row.dn || row.number, row.hotel || row.service || row.details, row.receivablePKR || row.amountPKR || 0, row.payablePKR || 0])] }])

  return (
    <div className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 bg-gradient-to-r from-emerald-700 to-teal-700 text-white flex items-center justify-between">
        <div className="flex items-center gap-3"><FileText className="w-6 h-6" /><div><h2 className="text-lg font-bold">{isVendor ? 'Vendor Statement' : 'Party Statement'}</h2><p className="text-emerald-100 text-xs">Date range, account and outstanding style report</p></div></div>
        <ReportActions onExport={exportRows} />
      </div>
      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-4 border-b">
        <LegacyDateRange />
        <select value={account} onChange={(e) => setAccount(e.target.value)} className="px-3 py-2 border rounded-lg bg-white text-sm min-w-[220px]">{options.map((item) => <option key={item}>{item}</option>)}</select>
        <select className="px-3 py-2 border rounded-lg bg-white text-sm"><option>All</option><option>Only Debit</option><option>Only Credit</option></select>
        <RadioGroup label="Date Type" name={`${type}-date-type`} options={isVendor ? ['Booking Check In', 'Check Out', 'Adjusted'] : ['Normal', 'Adjusted']} />
        {!isVendor && <RadioGroup label="Transport Data" name="transport-data" options={['All', 'No Zero Data']} />}
        <RadioGroup label="Voucher Type" name={`${type}-voucher-type`} options={['A', 'V', 'H']} />
        <RadioGroup label="Currency Type" name={`${type}-currency`} options={['PKR', 'SR']} />
        <RadioGroup label="Report Type" name={`${type}-report-type`} options={['Normal', 'Adjustment']} />
        {isVendor && <RadioGroup label="Show Party Name" name="vendor-show-party" options={['Yes', 'No']} />}
      </div>
      <table className="w-full text-sm">
        <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">Date</th><th className="px-4 py-3 text-left">No.</th><th className="px-4 py-3 text-left">Particulars</th><th className="px-4 py-3 text-right">Debit</th><th className="px-4 py-3 text-right">Credit</th><th className="px-4 py-3 text-right">Balance</th></tr></thead>
        <tbody className="divide-y divide-gray-100">{rows.map((row, idx) => <tr key={`${row.type}-${row.id}`}><td className="px-4 py-3">{row.date}</td><td className="px-4 py-3 text-emerald-600 font-semibold">{row.dn || row.number}</td><td className="px-4 py-3">{row.hotel || row.service || row.details}</td><td className="px-4 py-3 text-right">{(row.receivablePKR || row.amountPKR || 0).toLocaleString()}</td><td className="px-4 py-3 text-right">{(row.payablePKR || 0).toLocaleString()}</td><td className="px-4 py-3 text-right">{rows.slice(0, idx + 1).reduce((sum, item) => sum + (item.receivablePKR || item.amountPKR || 0) - (item.payablePKR || 0), 0).toLocaleString()}</td></tr>)}</tbody>
        <tfoot className="bg-emerald-50 font-bold"><tr><td colSpan="3" className="px-4 py-3 text-right">Totals</td><td className="px-4 py-3 text-right">{totalDebit.toLocaleString()}</td><td className="px-4 py-3 text-right">{totalCredit.toLocaleString()}</td><td className="px-4 py-3 text-right">{(totalDebit - totalCredit).toLocaleString()}</td></tr></tfoot>
      </table>
    </div>
  )
}
