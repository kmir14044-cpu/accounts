import { useMemo, useState } from 'react'
import { hotels, parties, vendors } from '../data/appData'
import { exportExcel, getHotelInvoices } from '../data/storage'
import { ClipboardCheck } from 'lucide-react'
import { LegacyDateRange, RadioGroup } from '../components/LegacyControls'
import ReportActions from '../components/ReportActions'

export default function HotelCheckReport() {
  const [city, setCity] = useState('-- ALL --')
  const [bookingType, setBookingType] = useState('C&T')
  const [useBookingType, setUseBookingType] = useState(false)
  const [useClass, setUseClass] = useState(false)
  const [useVendor, setUseVendor] = useState(false)
  const [useParty, setUseParty] = useState(false)
  const [useHotel, setUseHotel] = useState(false)
  const [vendor, setVendor] = useState('')
  const [party, setParty] = useState('')
  const [hotel, setHotel] = useState('')
  const invoices = getHotelInvoices()
  const rows = useMemo(() => invoices.filter((item) => {
    if (useBookingType && bookingType === 'Confirmed' && item.status !== 'CONFIRMED') return false
    if (useBookingType && bookingType === 'Tentative' && item.status !== 'TENTATIVE') return false
    if (useBookingType && bookingType === 'Cancel' && item.status !== 'CANCEL') return false
    if (useVendor && vendor && item.vendor !== vendor) return false
    if (useParty && party && item.party !== party) return false
    if (useHotel && hotel && item.hotel !== hotel) return false
    return true
  }), [bookingType, hotel, invoices, party, vendor])

  const exportRows = () => exportExcel('hotel-check-report.xls', [{ name: 'Hotel Check Report', rows: [['DN', 'Party', 'Vendor', 'Hotel', 'Check In', 'Check Out', 'Nights', 'Status'], ...rows.map((row) => [row.dn, row.party, row.vendor, row.hotel, row.checkIn, row.checkOut, row.nights, row.status])] }])

  return (
    <div className="max-w-7xl mx-auto bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white flex items-center justify-between">
        <div className="flex items-center gap-3"><ClipboardCheck className="w-6 h-6" /><div><h2 className="text-lg font-bold">Hotels Check-In / Out Report</h2><p className="text-cyan-100 text-xs">Hotels, booking type, class, vendor, party and hotel filters</p></div></div>
        <ReportActions onExport={exportRows} />
      </div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 border-b">
        <select value={city} onChange={(e) => setCity(e.target.value)} className="px-3 py-2 border rounded-lg bg-white text-sm"><option>-- ALL --</option><option>-- MAKKAH --</option><option>-- MADINAH --</option></select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={useBookingType} onChange={(e) => setUseBookingType(e.target.checked)} /> Booking Type</label>
        <select value={bookingType} onChange={(e) => setBookingType(e.target.value)} className="px-3 py-2 border rounded-lg bg-white text-sm"><option>C&T</option><option>Confirmed</option><option>Tentative</option><option>Cancel</option></select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={useClass} onChange={(e) => setUseClass(e.target.checked)} /> Class</label>
        <select className="px-3 py-2 border rounded-lg bg-white text-sm"><option>1 Star</option><option>2 Star</option><option>3 Star</option><option>4 Star</option><option>5 Star</option><option>Economy</option><option>N/A</option></select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={useVendor} onChange={(e) => setUseVendor(e.target.checked)} /> Vendors</label>
        <select value={vendor} onChange={(e) => setVendor(e.target.value)} className="px-3 py-2 border rounded-lg bg-white text-sm"><option value="">Vendors</option>{vendors.map((item) => <option key={item}>{item}</option>)}</select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={useParty} onChange={(e) => setUseParty(e.target.checked)} /> Party</label>
        <select value={party} onChange={(e) => setParty(e.target.value)} className="px-3 py-2 border rounded-lg bg-white text-sm"><option value="">Party</option>{parties.map((item) => <option key={item}>{item}</option>)}</select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={useHotel} onChange={(e) => setUseHotel(e.target.checked)} /> Hotel</label>
        <select value={hotel} onChange={(e) => setHotel(e.target.value)} className="px-3 py-2 border rounded-lg bg-white text-sm md:col-span-2"><option value="">Hotel</option>{hotels.map((item) => <option key={item}>{item}</option>)}</select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" /> Show Vendor name</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" /> Show Party name</label>
        <RadioGroup label="Type" name="hotel-check-report-type" options={['Check-In', 'Check-Out', 'Invoice Date']} />
        <div className="md:col-span-3 lg:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-4"><LegacyDateRange /></div>
        <span className="text-xs text-gray-500 self-center">Area: {city}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">S#</th><th className="px-4 py-3 text-left">DN#</th><th className="px-4 py-3 text-left">Party</th><th className="px-4 py-3 text-left">Hotel</th><th className="px-4 py-3 text-left">Check-In</th><th className="px-4 py-3 text-left">Check-Out</th><th className="px-4 py-3 text-left">N#</th><th className="px-4 py-3 text-left">Status</th></tr></thead>
          <tbody className="divide-y divide-gray-100">{rows.map((row, index) => <tr key={row.id}><td className="px-4 py-3">{index + 1}</td><td className="px-4 py-3 text-emerald-600 font-semibold">{row.dn}</td><td className="px-4 py-3">{row.party}</td><td className="px-4 py-3">{row.hotel}</td><td className="px-4 py-3">{row.checkIn}</td><td className="px-4 py-3">{row.checkOut}</td><td className="px-4 py-3">{row.nights}</td><td className="px-4 py-3">{row.status}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  )
}
