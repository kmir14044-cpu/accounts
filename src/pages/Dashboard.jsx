import { Link } from 'react-router-dom'
import { employees } from '../data/appData'
import { deleteHotelInvoice, deleteTransportInvoice, getHotelInvoices, getTransportInvoices, getVouchers } from '../data/storage'
import {
  Building2, Search, ClipboardCheck, Receipt, CreditCard,
  BookOpen, Wallet, Users, MapPin, Bus, TrendingUp, Calendar,
  AlertCircle, CheckCircle, Clock
  , Database
} from 'lucide-react'

const quickLinks = [
  { label: 'Record Hotel Invoice', path: '/hotel-invoice', icon: Building2, color: 'bg-blue-500' },
  { label: 'Search H-Invoice', path: '/search-hotel-invoice', icon: Search, color: 'bg-sky-500' },
  { label: 'Check Hotel In/Out', path: '/hotel-check-report', icon: ClipboardCheck, color: 'bg-cyan-500' },
  { label: 'Transport Invoice', path: '/transport-invoice', icon: Bus, color: 'bg-purple-500' },
  { label: 'Receipt Voucher', path: '/receipt-voucher', icon: Receipt, color: 'bg-green-500' },
  { label: 'Payment Voucher', path: '/payment-voucher', icon: CreditCard, color: 'bg-orange-500' },
  { label: 'Search Vouchers', path: '/search', icon: Search, color: 'bg-pink-500' },
  { label: 'Party Statement', path: '/party-statement', icon: BookOpen, color: 'bg-emerald-600' },
  { label: 'Vendor Statement', path: '/vendor-statement', icon: BookOpen, color: 'bg-teal-600' },
  { label: 'Ledger', path: '/ledger', icon: Wallet, color: 'bg-teal-500' },
  { label: 'Books', path: '/books', icon: BookOpen, color: 'bg-amber-600' },
  { label: 'Print Invoice', path: '/print-invoice', icon: ClipboardCheck, color: 'bg-slate-600' },
  { label: 'Room Occupancy', path: '/room-occupancy', icon: Users, color: 'bg-lime-600' },
  { label: 'Sales Reports', path: '/sales-report', icon: TrendingUp, color: 'bg-indigo-500' },
  { label: 'Chart of Accounts', path: '/accounts', icon: BookOpen, color: 'bg-cyan-500' },
  { label: 'Data Export', path: '/data-export', icon: Database, color: 'bg-slate-700' },
]

export default function Dashboard() {
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const hotelInvoices = getHotelInvoices()
  const transportInvoices = getTransportInvoices()
  const vouchers = getVouchers()
  const bookings = [...hotelInvoices, ...transportInvoices]
  const tentativeBookings = bookings.filter((item) => item.status === 'TENTATIVE')
  const confirmedBookings = bookings.filter((item) => item.status === 'CONFIRMED')
  const revenue = bookings.reduce((sum, item) => sum + (Number(item.receivableSAR) || 0), 0)
  const stats = [
    { label: 'Total Bookings', value: bookings.length.toString(), icon: Building2, color: 'bg-blue-100 text-blue-600', path: '/books' },
    { label: 'Tentative', value: tentativeBookings.length.toString(), icon: Clock, color: 'bg-yellow-100 text-yellow-600', path: '/search-hotel-invoice?status=TENTATIVE' },
    { label: 'Confirmed', value: confirmedBookings.length.toString(), icon: CheckCircle, color: 'bg-green-100 text-green-600', path: '/books?status=CONFIRMED' },
    { label: 'Total Revenue', value: `SAR ${revenue.toLocaleString()}`, icon: TrendingUp, color: 'bg-emerald-100 text-emerald-600', path: '/sales-report' },
  ]
  const deleteBooking = (booking) => {
    if (!window.confirm(`Delete ${booking.dn}?`)) return
    if (booking.type === 'Transport') deleteTransportInvoice(booking.id)
    else deleteHotelInvoice(booking.id)
    window.location.reload()
  }
  const editPath = (booking) => booking.type === 'Transport' ? `/transport-invoice?edit=${booking.id}` : `/hotel-invoice?edit=${booking.id}`

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      {bookings.length === 0 && vouchers.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-3 text-sm text-amber-800">
          This tax year has no saved records yet. Records are separated by selected tax year.
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link key={stat.label} to={stat.path} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow block">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-xs text-emerald-600 mt-1">Open records</p>
              </div>
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {quickLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-200 hover:shadow-md hover:border-emerald-300 transition-all group"
            >
              <div className={`w-10 h-10 ${link.color} rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                <link.icon className="w-5 h-5" />
              </div>
              <span className="text-xs text-gray-600 text-center font-medium">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Booking Validation Report */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-600" />
              <h3 className="font-semibold text-gray-800">Booking Validation Report</h3>
            </div>
            <span className="text-xs text-gray-500">Today: {today}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">S#</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">DN No.</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">Option Date</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-2.5 text-center text-xs font-medium text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bookings.slice(0, 6).map((b, i) => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2.5 text-gray-600">{i + 1}</td>
                    <td className="px-4 py-2.5">
                      <span className="text-emerald-600 font-medium">{b.dn}</span>
                    </td>
                    <td className="px-4 py-2.5 text-gray-800">{b.party}</td>
                    <td className="px-4 py-2.5 text-gray-600">{b.optionDate || b.checkIn || b.date}</td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium">
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <div className="inline-flex gap-2 text-xs">
                        <Link to={`/print-invoice?dn=${b.dn}`} className="text-blue-600">View</Link>
                        <Link to={editPath(b)} className="text-amber-600">Edit</Link>
                        <button type="button" onClick={() => deleteBooking(b)} className="text-red-600">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr><td colSpan="6" className="px-4 py-8 text-center text-gray-400">No booking records for this tax year.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tentative Bookings */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-500" />
              <h3 className="font-semibold text-gray-800">Tentative Bookings</h3>
            </div>
            <span className="px-2.5 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
              {tentativeBookings.length} pending
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">S#</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">DN#</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">Party</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">Hotel</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">Check-In</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">Check-Out</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">N#</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-2.5 text-center text-xs font-medium text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {tentativeBookings.map((b, i) => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2.5 text-gray-600">{i + 1}</td>
                    <td className="px-4 py-2.5 text-emerald-600 font-medium">{b.dn}</td>
                    <td className="px-4 py-2.5 text-gray-800">{b.party}</td>
                    <td className="px-4 py-2.5 text-gray-600 text-xs max-w-[120px] truncate">{b.hotel || b.service}</td>
                    <td className="px-4 py-2.5 text-gray-600">{b.checkIn}</td>
                    <td className="px-4 py-2.5 text-gray-600">{b.checkOut}</td>
                    <td className="px-4 py-2.5 text-gray-600">{b.nights}</td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium">
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <div className="inline-flex gap-2 text-xs">
                        <Link to={`/print-invoice?dn=${b.dn}`} className="text-blue-600">View</Link>
                        <Link to={editPath(b)} className="text-amber-600">Edit</Link>
                        <button type="button" onClick={() => deleteBooking(b)} className="text-red-600">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {tentativeBookings.length === 0 && (
                  <tr><td colSpan="9" className="px-4 py-8 text-center text-gray-400">No tentative bookings for this tax year.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Employee Activity */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-600" />
          <h3 className="font-semibold text-gray-800">Employee Activity Today</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                <th className="px-4 py-2.5 text-center text-xs font-medium text-gray-500 uppercase">DN New</th>
                <th className="px-4 py-2.5 text-center text-xs font-medium text-gray-500 uppercase">DN Edit</th>
                <th className="px-4 py-2.5 text-center text-xs font-medium text-gray-500 uppercase">RV</th>
                <th className="px-4 py-2.5 text-center text-xs font-medium text-gray-500 uppercase">PV</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-800 font-medium">{emp.name}</td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-50 text-blue-600 rounded-lg font-medium">{bookings.length}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-purple-50 text-purple-600 rounded-lg font-medium">{emp.dnEdit}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-green-50 text-green-600 rounded-lg font-medium">{vouchers.filter((v) => v.type === 'RV').length}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-orange-50 text-orange-600 rounded-lg font-medium">{vouchers.filter((v) => v.type === 'PV').length}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
