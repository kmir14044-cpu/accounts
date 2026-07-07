import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  deleteHotelInvoice,
  deleteTransportInvoice,
  getHotelInvoices,
  getTransportInvoices,
} from '../data/storage'
import { Search, Eye, Printer, Edit2, Trash2 } from 'lucide-react'

export default function SearchHotelInvoice({ mode = 'hotel' }) {
  const isTransport = mode === 'transport'
  const [searchBy, setSearchBy] = useState('DN No.')
  const [term, setTerm] = useState('')
  const [records, setRecords] = useState(isTransport ? getTransportInvoices() : getHotelInvoices())
  const refresh = () => setRecords(isTransport ? getTransportInvoices() : getHotelInvoices())

  const handleDelete = (record) => {
    if (!window.confirm(`Delete ${record.dn}?`)) return
    if (isTransport) deleteTransportInvoice(record.id)
    else deleteHotelInvoice(record.id)
    refresh()
  }

  const filtered = useMemo(() => records.filter((record) => {
    const map = {
      'DN No.': record.dn,
      Name: record.name || record.party,
      'Option Date': record.optionDate,
      Detail: record.detail,
      Salesman: record.salesman,
      'Check-In': record.checkIn,
      'Check-Out': record.checkOut,
      BRN: record.brn || record.reference,
      Reservation: record.reservation,
    }
    return !term || String(map[searchBy] || '').toLowerCase().includes(term.toLowerCase())
  }), [records, searchBy, term])

  return (
    <div className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white flex items-center gap-3">
        <Search className="w-6 h-6" />
        <div><h2 className="text-lg font-bold">Search - {isTransport ? 'Transport Invoice' : 'DN Invoice (Hotel Booking)'}</h2><p className="text-pink-100 text-xs">Search by DN, name, option date, detail, salesman, check-in/out, BRN or reservation</p></div>
      </div>
      <div className="p-6 flex flex-wrap gap-3 items-end border-b">
        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Enter Search By</label>
          <select value={searchBy} onChange={(e) => setSearchBy(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white">
            {['DN No.', 'Name', 'Option Date', 'Detail', 'Salesman', 'Check-In', 'Check-Out', 'BRN', 'Reservation'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div className="flex-1 min-w-[240px]">
          <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Search</label>
          <input value={term} onChange={(e) => setTerm(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Type search value" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">S#</th><th className="px-4 py-3 text-left">DN#</th><th className="px-4 py-3 text-left">Party</th><th className="px-4 py-3 text-left">{isTransport ? 'Service' : 'Hotel'}</th><th className="px-4 py-3 text-left">Check In</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-center">Action</th></tr></thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((record, index) => (
              <tr key={`${record.type}-${record.id}`} className="hover:bg-gray-50">
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3 text-emerald-600 font-semibold">{record.dn}</td>
                <td className="px-4 py-3">{record.party}</td>
                <td className="px-4 py-3">{record.hotel || record.service}</td>
                <td className="px-4 py-3">{record.checkIn}</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-xs">{record.status}</span></td>
                <td className="px-4 py-3 text-center">
                  <div className="inline-flex gap-3">
                    <Link to={`/print-invoice?dn=${record.dn}`} className="inline-flex gap-1 text-blue-600"><Eye className="w-4 h-4" /><Printer className="w-4 h-4" /></Link>
                    <Link to={`/${isTransport ? 'transport-invoice' : 'hotel-invoice'}?edit=${record.id}`} className="text-amber-600"><Edit2 className="w-4 h-4" /></Link>
                    <button type="button" onClick={() => handleDelete(record)} className="text-red-600"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
