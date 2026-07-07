import { useState } from 'react'
import { Link } from 'react-router-dom'
import { parties } from '../data/appData'
import { deleteVoucher, getVouchers } from '../data/storage'
import { Search, FileText, Receipt, CreditCard, Eye, Edit2, Trash2 } from 'lucide-react'
import CalendarInput from '../components/CalendarInput'

export default function SearchVoucher() {
  const [searchType, setSearchType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [searchParty, setSearchParty] = useState('')
  const [searchDate, setSearchDate] = useState('')
  const [vouchers, setVouchers] = useState(getVouchers())

  const refresh = () => setVouchers(getVouchers())

  const handleDelete = (voucher) => {
    if (!window.confirm(`Delete ${voucher.number}?`)) return
    deleteVoucher(voucher.id)
    refresh()
  }

  const editPath = (voucher) => {
    if (voucher.type === 'RV') return `/receipt-voucher?edit=${voucher.id}`
    if (voucher.type === 'JV') return `/journal-voucher?edit=${voucher.id}`
    if (voucher.type === 'CV') return `/cash-voucher?edit=${voucher.id}`
    return `/payment-voucher?edit=${voucher.id}`
  }

  const filtered = vouchers.filter(v => {
    if (searchType !== 'all' && v.type !== searchType) return false
    if (searchTerm && !v.number.toLowerCase().includes(searchTerm.toLowerCase())) return false
    if (searchParty && v.party !== searchParty) return false
    if (searchDate && v.date !== searchDate) return false
    return true
  })

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white">
          <div className="flex items-center gap-3"><Search className="w-6 h-6" /><h2 className="text-lg font-bold">Search Vouchers & Invoices</h2></div>
        </div>

        <div className="p-6">
          {/* Search Controls */}
          <div className="flex flex-wrap gap-4 items-end mb-6">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Type</label>
              <div className="flex gap-2">
                {[{ v: 'all', label: 'All', icon: FileText }, { v: 'RV', label: 'Receipt', icon: Receipt }, { v: 'PV', label: 'Payment', icon: CreditCard }, { v: 'JV', label: 'Journal', icon: FileText }, { v: 'CV', label: 'Cash', icon: FileText }].map(t => (
                  <button type="button" key={t.v} onClick={() => setSearchType(t.v)} className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors ${searchType === t.v ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                    <t.icon className="w-4 h-4" />{t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Voucher Number</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Search by voucher number..." />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Party</label>
              <select value={searchParty} onChange={(e) => setSearchParty(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-emerald-500 outline-none">
                <option value="">All</option>
                {parties.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Date</label>
              <CalendarInput value={searchDate} onChange={setSearchDate} className="w-36 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No vouchers found matching your criteria</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">S#</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Voucher #</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Party</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Amount (SAR)</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Amount (Rs.)</th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((v, i) => (
                    <tr key={v.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${v.type === 'RV' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>{v.type === 'RV' ? 'Receipt' : 'Payment'}</span>
                      </td>
                      <td className="px-4 py-3 text-emerald-600 font-medium">{v.number}</td>
                      <td className="px-4 py-3 text-gray-600">{v.date}</td>
                      <td className="px-4 py-3 text-gray-800">{v.party}</td>
                      <td className="px-4 py-3 text-right text-gray-800">{v.amount.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-gray-800">{v.amountPKR.toLocaleString()}</td>
                      <td className="px-4 py-3 text-center">
                        <div className="inline-flex gap-3">
                          <button className="text-blue-500 hover:text-blue-700"><Eye className="w-4 h-4" /></button>
                          <Link to={editPath(v)} className="text-amber-600"><Edit2 className="w-4 h-4" /></Link>
                          <button type="button" onClick={() => handleDelete(v)} className="text-red-600"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
