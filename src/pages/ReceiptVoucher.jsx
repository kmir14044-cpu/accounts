import { useState } from 'react'
import { parties, accountHeads } from '../data/appData'
import { getVouchers, saveVoucher } from '../data/storage'
import { Receipt, Save, RotateCcw } from 'lucide-react'
import CalendarInput from '../components/CalendarInput'

export default function ReceiptVoucher() {
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '')
  const editId = new URLSearchParams(window.location.search).get('edit')
  const editRecord = editId ? getVouchers().find((item) => String(item.id) === String(editId)) : null
  const [form, setForm] = useState({
    id: editRecord?.id || '',
    date: editRecord?.date || today,
    rvNumber: editRecord?.number?.replace('RV-', '') || 2,
    party: editRecord?.party || '',
    name: editRecord?.name || '',
    details: editRecord?.details || '',
    debitTo: editRecord?.debitTo || '',
    chqNo: '', chqDay: 'DD', chqMonth: 'MM', chqYear: 'YYYY',
    amountSAR: editRecord?.amount || '',
    rate: '75',
    ref: editRecord?.ref || '',
    cvNo: editRecord?.cvNo || '',
    amountPKR: editRecord?.amountPKR || '',
    type: editRecord?.voucherType || 'A'
  })
  const [saved, setSaved] = useState(false)
  const update = (f, v) => setForm(p => ({ ...p, [f]: v }))
  const handleSubmit = (e) => {
    e.preventDefault()
    const amountPKR = Number(form.amountPKR) || ((Number(form.amountSAR) || 0) * (Number(form.rate) || 0))
    saveVoucher({ ...form, type: 'RV', number: `RV-${form.rvNumber}`, amountPKR })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
  const selectClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white"
  const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1"
  const days = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'))
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']

  return (
    <div className="max-w-5xl mx-auto">
      {saved && <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2"><Save className="w-4 h-4" /> Receipt Voucher RV-{form.rvNumber} saved!</div>}
      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-3"><Receipt className="w-6 h-6" /><div><h2 className="text-lg font-bold">Receipt Entry</h2><p className="text-green-100 text-xs">RV-{form.rvNumber}</p></div></div>
            <CalendarInput value={form.date} onChange={(value) => update('date', value)} compact className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm w-32" />
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div><label className={labelClass}>Party</label><select value={form.party} onChange={(e) => update('party', e.target.value)} className={selectClass}><option value="">-- Select --</option>{parties.map(p => <option key={p}>{p}</option>)}</select></div>
            <div><label className={labelClass}>Name</label><input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} className={inputClass} /></div>
            <div><label className={labelClass}>Details</label><input type="text" value={form.details} onChange={(e) => update('details', e.target.value)} className={inputClass} /></div>
            <div><label className={labelClass}>Debit To</label><select value={form.debitTo} onChange={(e) => update('debitTo', e.target.value)} className={selectClass}><option value="">-- Select --</option>{accountHeads.map(h => <option key={h}>{h}</option>)}</select></div>
            <div><label className={labelClass}>CHQ No.</label><input type="text" value={form.chqNo} onChange={(e) => update('chqNo', e.target.value)} className={inputClass} /></div>
            <div>
              <label className={labelClass}>CHQ Date</label>
              <div className="flex gap-1">
                <select value={form.chqDay} onChange={(e) => update('chqDay', e.target.value)} className="w-20 px-2 py-2 border border-gray-300 rounded-lg text-sm bg-white"><option>DD</option>{days.map(d => <option key={d}>{d}</option>)}</select>
                <select value={form.chqMonth} onChange={(e) => update('chqMonth', e.target.value)} className="w-24 px-2 py-2 border border-gray-300 rounded-lg text-sm bg-white"><option>MM</option>{months.map(m => <option key={m}>{m}</option>)}</select>
                <select value={form.chqYear} onChange={(e) => update('chqYear', e.target.value)} className="w-24 px-2 py-2 border border-gray-300 rounded-lg text-sm bg-white"><option>YYYY</option><option>2024</option><option>2025</option><option>2026</option></select>
              </div>
            </div>
            <div><label className={labelClass}>Amount (SAR)</label><input type="number" value={form.amountSAR} onChange={(e) => update('amountSAR', e.target.value)} className={inputClass} step="0.01" /></div>
            <div><label className={labelClass}>Exchange Rate @</label><input type="number" value={form.rate} onChange={(e) => update('rate', e.target.value)} className={inputClass} /></div>
            <div><label className={labelClass}>Ref</label><input type="text" value={form.ref} onChange={(e) => update('ref', e.target.value)} className={inputClass} /></div>
            <div><label className={labelClass}>CV-No.</label><input type="text" value={form.cvNo} onChange={(e) => update('cvNo', e.target.value)} className={inputClass} /></div>
            <div><label className={labelClass}>Amount (Rs.)</label><input type="number" value={form.amountPKR || ((Number(form.amountSAR) || 0) * (Number(form.rate) || 0))} onChange={(e) => update('amountPKR', e.target.value)} className={inputClass} /></div>
            <div><label className={labelClass}>Type</label><select value={form.type} onChange={(e) => update('type', e.target.value)} className={selectClass}><option value="A">A</option><option value="V">V</option><option value="H">H</option></select></div>
          </div>

          <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
            <button type="submit" className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200 transition-all flex items-center gap-2"><Save className="w-4 h-4" /> Accept</button>
            <button type="button" onClick={() => setForm({ date: today, rvNumber: form.rvNumber + 1, party: '', name: '', details: '', debitTo: '', chqNo: '', chqDay: 'DD', chqMonth: 'MM', chqYear: 'YYYY', amountSAR: '', rate: '75', ref: '', cvNo: '', amountPKR: '', type: 'A' })} className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all flex items-center gap-2"><RotateCcw className="w-4 h-4" /> Clear</button>
          </div>
        </div>
      </form>
    </div>
  )
}
