import { useState } from 'react'
import { parties, vendors, vehicleTypes, transportServices, incomeHeads, salesmanList } from '../data/appData'
import { getTransportInvoices, saveTransportInvoice } from '../data/storage'
import { Bus, Save, RotateCcw } from 'lucide-react'
import CalendarInput from '../components/CalendarInput'

export default function TransportInvoice() {
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '')
  const editId = new URLSearchParams(window.location.search).get('edit')
  const editRecord = editId ? getTransportInvoices().find((item) => String(item.id) === String(editId)) : null
  const [form, setForm] = useState({
    id: editRecord?.id || '',
    dn: editRecord?.dn || '',
    invoiceDate: editRecord?.date || today,
    party: editRecord?.party || '',
    vendor: editRecord?.vendor || '',
    name: editRecord?.name || '',
    hvNo: editRecord?.hvNo || '',
    detail: editRecord?.detail || '',
    pax: editRecord?.pax || '',
    vehicle: editRecord?.vehicle || 'BUS',
    service: editRecord?.service || transportServices[0],
    checkIn: editRecord?.checkIn || '',
    reference: editRecord?.reference || '',
    reservation: editRecord?.reservation || '',
    receivablePKR: editRecord?.receivablePKR || '',
    payablePKR: editRecord?.payablePKR || '',
    receivableSAR: editRecord?.receivableSAR || '',
    payableSAR: editRecord?.payableSAR || '',
    incomeHead: editRecord?.incomeHead || 'Transport Income',
    salesman: editRecord?.salesman || ''
  })
  const [saved, setSaved] = useState(false)
  const update = (f, v) => setForm(p => ({ ...p, [f]: v }))

  const handleSubmit = (e) => { e.preventDefault(); saveTransportInvoice(form); setSaved(true); setTimeout(() => setSaved(false), 3000) }
  const handleClear = () => setForm({ invoiceDate: today, party: '', vendor: '', name: '', hvNo: '', detail: '', pax: '', vehicle: 'BUS', service: transportServices[0], checkIn: '', reference: '', reservation: '', receivablePKR: '', payablePKR: '', receivableSAR: '', payableSAR: '', incomeHead: 'Transport Income', salesman: '' })

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
  const selectClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white"
  const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1"

  return (
    <div className="max-w-5xl mx-auto">
      {saved && <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2"><Save className="w-4 h-4" /> Transport invoice saved!</div>}
      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
          <div className="px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bus className="w-6 h-6" />
              <h2 className="text-lg font-bold">Invoice - Transport Entry ({editRecord ? 'EDIT' : 'NEW'})</h2>
            </div>
            <CalendarInput value={form.invoiceDate} onChange={(value) => update('invoiceDate', value)} compact className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm w-32" />
          </div>

          <div className="p-6">
            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2"><span className="w-2 h-2 bg-purple-500 rounded-full" />Passenger Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div><label className={labelClass}>Party</label><select value={form.party} onChange={(e) => update('party', e.target.value)} className={selectClass}><option value="">-- Select --</option>{parties.map(p => <option key={p}>{p}</option>)}</select></div>
              <div><label className={labelClass}>Vendor</label><select value={form.vendor} onChange={(e) => update('vendor', e.target.value)} className={selectClass}><option value="">-- Select --</option>{vendors.map(v => <option key={v}>{v}</option>)}</select></div>
              <div><label className={labelClass}>Name</label><input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} className={inputClass} /></div>
              <div><label className={labelClass}>HV-No.</label><input type="text" value={form.hvNo} onChange={(e) => update('hvNo', e.target.value)} className={inputClass} /></div>
              <div><label className={labelClass}>Detail</label><input type="text" value={form.detail} onChange={(e) => update('detail', e.target.value)} className={inputClass} /></div>
              <div><label className={labelClass}>No. of Pax</label><input type="number" value={form.pax} onChange={(e) => update('pax', e.target.value)} className={inputClass} /></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
          <div className="px-6 py-3 bg-purple-50 border-b border-purple-200">
            <h3 className="text-sm font-bold text-purple-800 flex items-center gap-2"><span className="w-2 h-2 bg-purple-500 rounded-full" />Transport Detail</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div><label className={labelClass}>Vehicle</label><select value={form.vehicle} onChange={(e) => update('vehicle', e.target.value)} className={selectClass}>{vehicleTypes.map(v => <option key={v}>{v}</option>)}</select></div>
            <div className="col-span-1 md:col-span-2"><label className={labelClass}>Service</label><select value={form.service} onChange={(e) => update('service', e.target.value)} className={selectClass}>{transportServices.map(s => <option key={s}>{s}</option>)}</select></div>
            <div><label className={labelClass}>Check In</label><CalendarInput value={form.checkIn} onChange={(value) => update('checkIn', value)} className={inputClass} /></div>
            <div><label className={labelClass}>Reference</label><input type="text" value={form.reference} onChange={(e) => update('reference', e.target.value)} className={inputClass} /></div>
            <div><label className={labelClass}>Reservation</label><input type="text" value={form.reservation} onChange={(e) => update('reservation', e.target.value)} className={inputClass} /></div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
          <div className="px-6 py-3 bg-amber-50 border-b border-amber-200">
            <h3 className="text-sm font-bold text-amber-800 flex items-center gap-2"><span className="w-2 h-2 bg-amber-500 rounded-full" />Calculation</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div><label className={labelClass}>Receivable (Rs.)</label><input type="number" value={form.receivablePKR} onChange={(e) => update('receivablePKR', e.target.value)} className={inputClass} step="0.01" /></div>
            <div><label className={labelClass}>Payable (Rs.)</label><input type="number" value={form.payablePKR} onChange={(e) => update('payablePKR', e.target.value)} className={inputClass} step="0.01" /></div>
            <div><label className={labelClass}>Receivable (SAR)</label><input type="number" value={form.receivableSAR} onChange={(e) => update('receivableSAR', e.target.value)} className={inputClass} step="0.01" /></div>
            <div><label className={labelClass}>Payable (SAR)</label><input type="number" value={form.payableSAR} onChange={(e) => update('payableSAR', e.target.value)} className={inputClass} step="0.01" /></div>
            <div><label className={labelClass}>Income Head</label><select value={form.incomeHead} onChange={(e) => update('incomeHead', e.target.value)} className={selectClass}><option>Transport Income</option></select></div>
            <div><label className={labelClass}>Salesman</label><select value={form.salesman} onChange={(e) => update('salesman', e.target.value)} className={selectClass}><option value="">-- Select --</option>{salesmanList.map(s => <option key={s}>{s}</option>)}</select></div>
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200 transition-all flex items-center gap-2"><Save className="w-4 h-4" /> Accept</button>
          <button type="button" onClick={handleClear} className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all flex items-center gap-2"><RotateCcw className="w-4 h-4" /> Clear</button>
        </div>
      </form>
    </div>
  )
}
