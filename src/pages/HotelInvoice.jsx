import { useState } from 'react'
import { parties, vendors, hotels, incomeHeads, roomTypes, mealPlans, salesmanList, statuses } from '../data/appData'
import { getHotelInvoices, saveHotelInvoice } from '../data/storage'
import { Building2, Save, RotateCcw, CalendarDays } from 'lucide-react'
import CalendarInput from '../components/CalendarInput'

export default function HotelInvoice() {
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '')
  const editId = new URLSearchParams(window.location.search).get('edit')
  const editRecord = editId ? getHotelInvoices().find((item) => String(item.id) === String(editId)) : null
  const [form, setForm] = useState({
    id: editRecord?.id || '',
    dn: editRecord?.dn || '',
    invoiceDate: editRecord?.date || today,
    party: editRecord?.party || '',
    vendor: editRecord?.vendor || '',
    name: editRecord?.name || '',
    hvNo: editRecord?.hvNo?.replace(/^HI-|^HV-|^ON/, '') || '',
    hvPrefix: editRecord?.hvNo?.startsWith('HI-') ? 'HI-' : editRecord?.hvNo?.startsWith('HV-') ? 'HV-' : 'ON',
    detail: editRecord?.detail || '',
    pax: editRecord?.pax || '',
    hotelType: editRecord?.hotelType || '',
    optionDate: editRecord?.optionDate || '',
    meal: editRecord?.meal || 'RO',
    hotel: editRecord?.hotel || hotels[0],
    roomType: editRecord?.roomType || '',
    roomTypeSelect: editRecord?.roomType || 'DBL',
    checkIn: editRecord?.checkIn || '',
    checkOut: editRecord?.checkOut || '',
    nights: editRecord?.nights || '',
    reference: editRecord?.reference || '',
    rooms: editRecord?.rooms || '',
    reservation: editRecord?.reservation || '',
    roomNo: editRecord?.roomNo || '',
    remarks: editRecord?.remarks || '',
    contact: editRecord?.contact || '',
    receivableSAR: editRecord?.receivableSAR || '',
    payableSAR: editRecord?.payableSAR || '',
    receivablePKR: editRecord?.receivablePKR || '',
    payablePKR: editRecord?.payablePKR || '',
    incomeHead: editRecord?.incomeHead || 'Hotel Income',
    salesman: editRecord?.salesman || '',
    status: editRecord?.status || ''
  })
  const [dnNumber] = useState(56)
  const [saved, setSaved] = useState(false)

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

  const handleCalcNights = () => {
    if (form.checkIn && form.checkOut) {
      const ci = new Date(form.checkIn.split('-').reverse().join('-'))
      const co = new Date(form.checkOut.split('-').reverse().join('-'))
      const diff = Math.ceil((co - ci) / (1000 * 60 * 60 * 24))
      if (diff > 0) update('nights', diff.toString())
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    saveHotelInvoice(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleClear = () => {
    setForm({
      invoiceDate: today, party: '', vendor: '', name: '', hvNo: '', hvPrefix: 'ON',
      detail: '', pax: '', hotelType: '', optionDate: '', meal: 'RO', hotel: hotels[0],
      roomType: '', roomTypeSelect: 'DBL', checkIn: '', checkOut: '', nights: '',
      reference: '', rooms: '', reservation: '', roomNo: '', remarks: '', contact: '',
      receivableSAR: '', payableSAR: '', receivablePKR: '', payablePKR: '',
      incomeHead: 'Hotel Income', salesman: '', status: ''
    })
  }

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
  const selectClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white"
  const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1"

  return (
    <div className="max-w-6xl mx-auto">
      {saved && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2">
          <Save className="w-4 h-4" /> Invoice DN-{dnNumber} saved successfully!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Header */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
          <div className="px-6 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="w-6 h-6" />
              <div>
                <h2 className="text-lg font-bold">DN Invoice - Hotel Entry ({editRecord ? 'EDIT' : 'NEW'})</h2>
                <p className="text-emerald-100 text-xs">DN-{dnNumber}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              <CalendarInput value={form.invoiceDate} onChange={(value) => update('invoiceDate', value)} compact className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm placeholder-white/60 w-32" />
            </div>
          </div>

          {/* Passenger Information */}
          <div className="p-6">
            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full" />
              Passenger Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>Party</label>
                <select value={form.party} onChange={(e) => update('party', e.target.value)} className={selectClass}>
                  <option value="">-- Select Party --</option>
                  {parties.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Vendor</label>
                <select value={form.vendor} onChange={(e) => update('vendor', e.target.value)} className={selectClass}>
                  <option value="">-- Select Vendor --</option>
                  {vendors.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Name</label>
                <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} className={inputClass} placeholder="Guest name" />
              </div>
              <div>
                <label className={labelClass}>HV-No.</label>
                <div className="flex gap-1">
                  <select value={form.hvPrefix} onChange={(e) => update('hvPrefix', e.target.value)} className="w-20 px-2 py-2 border border-gray-300 rounded-lg text-sm bg-white">
                    <option value="ON">ON</option>
                    <option value="HI-">HI-</option>
                    <option value="HV-">HV-</option>
                    <option value="">None</option>
                  </select>
                  <input type="text" value={form.hvNo} onChange={(e) => update('hvNo', e.target.value)} className={inputClass} placeholder="Number" />
                </div>
              </div>
              <div>
                <label className={labelClass}>Detail</label>
                <input type="text" value={form.detail} onChange={(e) => update('detail', e.target.value)} className={inputClass} placeholder="Detail" />
              </div>
              <div>
                <label className={labelClass}>No. of Pax</label>
                <input type="number" value={form.pax} onChange={(e) => update('pax', e.target.value)} className={inputClass} placeholder="0" />
              </div>
            </div>
          </div>
        </div>

        {/* Hotel Voucher */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              Hotel Voucher
            </h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>Type</label>
                <select value={form.hotelType} onChange={(e) => update('hotelType', e.target.value)} className={selectClass}>
                  <option value="">-- Select --</option>
                  <option value="NEW">NEW</option>
                  <option value="CONTINUE">CONTINUE</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Option Date</label>
                <CalendarInput value={form.optionDate} onChange={(value) => update('optionDate', value)} compact className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Meal Plan</label>
                <select value={form.meal} onChange={(e) => update('meal', e.target.value)} className={selectClass}>
                  {mealPlans.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="col-span-1 md:col-span-2 lg:col-span-2">
                <label className={labelClass}>Hotel</label>
                <select value={form.hotel} onChange={(e) => update('hotel', e.target.value)} className={selectClass}>
                  {hotels.map(h => <option key={h} value={h}>{h}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Type of Room</label>
                <div className="flex gap-1">
                  <input type="text" value={form.roomType} onChange={(e) => update('roomType', e.target.value)} className={inputClass} placeholder="Custom" />
                  <select value={form.roomTypeSelect} onChange={(e) => update('roomTypeSelect', e.target.value)} className="w-28 px-2 py-2 border border-gray-300 rounded-lg text-sm bg-white">
                    {roomTypes.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Check In</label>
                <CalendarInput value={form.checkIn} onChange={(value) => update('checkIn', value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Check Out</label>
                <CalendarInput value={form.checkOut} onChange={(value) => update('checkOut', value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>No. of Nights</label>
                <input type="text" value={form.nights} onChange={(e) => update('nights', e.target.value)} className={`${inputClass} bg-gray-50`} readOnly />
              </div>
              <div>
                <label className={labelClass}>Reference</label>
                <input type="text" value={form.reference} onChange={(e) => update('reference', e.target.value)} className={inputClass} placeholder="Ref#" />
              </div>
              <div>
                <label className={labelClass}>No. of Rooms</label>
                <input type="number" value={form.rooms} onChange={(e) => update('rooms', e.target.value)} className={inputClass} placeholder="0" />
              </div>
              <div>
                <label className={labelClass}>Reservation</label>
                <input type="text" value={form.reservation} onChange={(e) => update('reservation', e.target.value)} className={inputClass} placeholder="Reservation#" />
              </div>
              <div>
                <label className={labelClass}>Room No.</label>
                <input type="text" value={form.roomNo} onChange={(e) => update('roomNo', e.target.value)} className={inputClass} placeholder="Room#" />
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className={labelClass}>Remarks</label>
                <input type="text" value={form.remarks} onChange={(e) => update('remarks', e.target.value)} className={inputClass} placeholder="Remarks" />
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className={labelClass}>Person / Contact No.</label>
                <textarea value={form.contact} onChange={(e) => update('contact', e.target.value)} className={`${inputClass} resize-none`} rows={2} placeholder="Contact details" />
              </div>
            </div>
          </div>
        </div>

        {/* Calculation */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
          <div className="px-6 py-3 bg-amber-50 border-b border-amber-200">
            <h3 className="text-sm font-bold text-amber-800 flex items-center gap-2">
              <span className="w-2 h-2 bg-amber-500 rounded-full" />
              Calculation (Per Night)
            </h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>Receivable Amount (SAR)</label>
                <input type="number" value={form.receivableSAR} onChange={(e) => update('receivableSAR', e.target.value)} className={inputClass} placeholder="0.00" step="0.01" />
              </div>
              <div>
                <label className={labelClass}>Payable Amount (SAR)</label>
                <input type="number" value={form.payableSAR} onChange={(e) => update('payableSAR', e.target.value)} className={inputClass} placeholder="0.00" step="0.01" />
              </div>
              <div>
                <label className={labelClass}>Receivable Amount (Rs.)</label>
                <input type="number" value={form.receivablePKR} onChange={(e) => update('receivablePKR', e.target.value)} className={inputClass} placeholder="0.00" step="0.01" />
              </div>
              <div>
                <label className={labelClass}>Payable Amount (Rs.)</label>
                <input type="number" value={form.payablePKR} onChange={(e) => update('payablePKR', e.target.value)} className={inputClass} placeholder="0.00" step="0.01" />
              </div>
              <div>
                <label className={labelClass}>Income Head</label>
                <select value={form.incomeHead} onChange={(e) => update('incomeHead', e.target.value)} className={selectClass}>
                  {incomeHeads.map(h => <option key={h} value={h}>{h}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Salesman</label>
                <select value={form.salesman} onChange={(e) => update('salesman', e.target.value)} className={selectClass}>
                  <option value="">-- Select --</option>
                  {salesmanList.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Status</label>
                <select value={form.status} onChange={(e) => update('status', e.target.value)} className={selectClass}>
                  <option value="">-- Select --</option>
                  {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button type="submit" className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200 transition-all flex items-center gap-2">
            <Save className="w-4 h-4" /> Accept
          </button>
          <button type="button" onClick={handleClear} className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all flex items-center gap-2">
            <RotateCcw className="w-4 h-4" /> Clear
          </button>
        </div>
      </form>
    </div>
  )
}
