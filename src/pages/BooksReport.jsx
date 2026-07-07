import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteHotelInvoice, deleteTransportInvoice, deleteVoucher, exportExcel, getAllTransactions } from '../data/storage'
import { BookOpen, Trash2 } from 'lucide-react'
import ReportActions from '../components/ReportActions'

export default function BooksReport() {
  const [book, setBook] = useState('Receipt')
  const [arrangement, setArrangement] = useState('Date-Wise')
  const transactions = getAllTransactions()
  const rows = useMemo(() => transactions.filter((item) => {
    if (book === 'Receipt') return item.type === 'RV'
    if (book === 'Payment') return item.type === 'PV'
    if (book === 'Cash') return item.type === 'CV'
    if (book === 'Journal') return item.type === 'JV'
    if (book === 'DN Report') return item.dn
    return true
  }), [book, transactions])

  const exportRows = () => exportExcel('books-report.xls', [{ name: 'Books Report', rows: [['Date', 'Type', 'No', 'Party', 'Amount SAR', 'Amount PKR'], ...rows.map((row) => [row.date, row.type, row.number || row.dn, row.party, row.amount || row.receivableSAR, row.amountPKR || row.receivablePKR])] }])
  const editPath = (row) => {
    if (row.type === 'Hotel') return `/hotel-invoice?edit=${row.id}`
    if (row.type === 'Transport') return `/transport-invoice?edit=${row.id}`
    if (row.type === 'RV') return `/receipt-voucher?edit=${row.id}`
    if (row.type === 'JV') return `/journal-voucher?edit=${row.id}`
    if (row.type === 'CV') return `/cash-voucher?edit=${row.id}`
    return `/payment-voucher?edit=${row.id}`
  }
  const viewPath = (row) => row.dn ? `/print-invoice?dn=${row.dn}` : editPath(row)
  const deleteRow = (row) => {
    if (!window.confirm(`Delete ${row.number || row.dn}?`)) return
    if (row.type === 'Hotel') deleteHotelInvoice(row.id)
    else if (row.type === 'Transport') deleteTransportInvoice(row.id)
    else deleteVoucher(row.id)
    window.location.reload()
  }

  return (
    <div className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white flex items-center justify-between">
        <div className="flex items-center gap-3"><BookOpen className="w-6 h-6" /><div><h2 className="text-lg font-bold">Books</h2><p className="text-amber-100 text-xs">Receipt, payment, cash, journal, DN report and cashbook</p></div></div>
        <ReportActions onExport={exportRows} />
      </div>
      <div className="p-6 flex flex-wrap gap-4 border-b">
        <select value={book} onChange={(e) => setBook(e.target.value)} className="px-3 py-2 border rounded-lg bg-white text-sm">{['Receipt', 'Payment', 'Cash', 'Journal', 'DN Report', 'Cashbook'].map((item) => <option key={item}>{item}</option>)}</select>
        <select value={arrangement} onChange={(e) => setArrangement(e.target.value)} className="px-3 py-2 border rounded-lg bg-white text-sm"><option>Voucher No.-Wise</option><option>Date-Wise</option></select>
        <input className="px-3 py-2 border rounded-lg text-sm" placeholder="Start Date" />
        <input className="px-3 py-2 border rounded-lg text-sm" placeholder="End Date" />
        <input className="flex-1 min-w-[220px] px-3 py-2 border rounded-lg text-sm" placeholder="Comment" />
      </div>
      <table className="w-full text-sm">
        <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">Date</th><th className="px-4 py-3 text-left">Type</th><th className="px-4 py-3 text-left">No.</th><th className="px-4 py-3 text-left">Party</th><th className="px-4 py-3 text-right">SAR</th><th className="px-4 py-3 text-right">Rs.</th><th className="px-4 py-3 text-center">Action</th></tr></thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((row) => (
            <tr key={`${row.type}-${row.id}`}>
              <td className="px-4 py-3">{row.date}</td>
              <td className="px-4 py-3">{row.type}</td>
              <td className="px-4 py-3 text-emerald-600 font-semibold">{row.number || row.dn}</td>
              <td className="px-4 py-3">{row.party}</td>
              <td className="px-4 py-3 text-right">{(row.amount || row.receivableSAR || 0).toLocaleString()}</td>
              <td className="px-4 py-3 text-right">{(row.amountPKR || row.receivablePKR || 0).toLocaleString()}</td>
              <td className="px-4 py-3 text-center">
                <div className="inline-flex gap-3 text-xs">
                  <Link to={viewPath(row)} className="text-blue-600">View</Link>
                  <Link to={editPath(row)} className="text-amber-600">Edit</Link>
                  <button type="button" onClick={() => deleteRow(row)} className="text-red-600 inline-flex items-center gap-1"><Trash2 className="w-3 h-3" />Delete</button>
                </div>
              </td>
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan="7" className="px-4 py-8 text-center text-gray-400">No records found in this book.</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
