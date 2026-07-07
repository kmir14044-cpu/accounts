import { useState } from 'react'
import { accountHeads } from '../data/appData'
import { getVouchers, saveVoucher } from '../data/storage'
import { CreditCard, Save, RotateCcw, Plus, Trash2 } from 'lucide-react'
import CalendarInput from '../components/CalendarInput'

const emptyRow = (sno) => ({ sno, bookNo: '', transaction: sno === 1 ? 'Credit' : 'Debit', accountHead: '', ref: '', amountPKR: '', amountSAR: '' })

export default function PaymentVoucher() {
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '')
  const editId = new URLSearchParams(window.location.search).get('edit')
  const editRecord = editId ? getVouchers().find((item) => String(item.id) === String(editId)) : null
  const [pvNumber] = useState(editRecord?.number?.replace('PV-', '') || 1)
  const [form, setForm] = useState({
    id: editRecord?.id || '',
    date: editRecord?.date || today,
    name: editRecord?.name || '',
    details: editRecord?.details || '',
    chqNo: editRecord?.chqNo || '',
    chqDay: 'DD',
    chqMonth: 'MM',
    chqYear: 'YYYY',
    type: editRecord?.voucherType || 'A',
    adjDate: ''
  })
  const [rows, setRows] = useState(editRecord?.rows?.length ? editRecord.rows : [emptyRow(1), emptyRow(2)])
  const [saved, setSaved] = useState(false)
  const update = (f, v) => setForm(p => ({ ...p, [f]: v }))

  const updateRow = (idx, field, value) => {
    setRows(prev => prev.map((r, i) => i === idx ? { ...r, [field]: value } : r))
  }

  const addRow = () => setRows(prev => [...prev, emptyRow(prev.length + 1)])
  const removeRow = (idx) => { if (rows.length > 2) setRows(prev => prev.filter((_, i) => i !== idx).map((r, i) => ({ ...r, sno: i + 1 }))) }

  const totalDebit = rows.filter(r => r.transaction === 'Debit').reduce((s, r) => s + (parseFloat(r.amountPKR) || 0), 0)
  const totalCredit = rows.filter(r => r.transaction === 'Credit').reduce((s, r) => s + (parseFloat(r.amountPKR) || 0), 0)
  const balance = totalCredit - totalDebit

  const handleSubmit = (e) => {
    e.preventDefault()
    saveVoucher({
      ...form,
      type: 'PV',
      number: `PV-${pvNumber}`,
      party: rows.find((row) => row.accountHead)?.accountHead || form.name,
      amountPKR: totalDebit || totalCredit,
      amountSAR: rows.reduce((sum, row) => sum + (Number(row.amountSAR) || 0), 0),
      rows,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
  const selectClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white"
  const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1"
  const days = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'))
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']

  return (
    <div className="max-w-7xl mx-auto">
      {saved && <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2"><Save className="w-4 h-4" /> Payment Voucher PV-{pvNumber} saved!</div>}
      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
          <div className="px-6 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-between">
            <div className="flex items-center gap-3"><CreditCard className="w-6 h-6" /><div><h2 className="text-lg font-bold">PV Entry</h2><p className="text-orange-100 text-xs">PV-{pvNumber} | Payment</p></div></div>
            <CalendarInput value={form.date} onChange={(value) => update('date', value)} compact className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm w-32" />
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div><label className={labelClass}>Name/Narration</label><input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} className={inputClass} /></div>
            <div><label className={labelClass}>Details</label><input type="text" value={form.details} onChange={(e) => update('details', e.target.value)} className={inputClass} /></div>
            <div><label className={labelClass}>CHQ No.</label><input type="text" value={form.chqNo} onChange={(e) => update('chqNo', e.target.value)} className={inputClass} /></div>
            <div>
              <label className={labelClass}>CHQ Date</label>
              <div className="flex gap-1">
                <select value={form.chqDay} onChange={(e) => update('chqDay', e.target.value)} className="w-20 px-2 py-2 border border-gray-300 rounded-lg text-sm bg-white"><option>DD</option>{days.map(d => <option key={d}>{d}</option>)}</select>
                <select value={form.chqMonth} onChange={(e) => update('chqMonth', e.target.value)} className="w-24 px-2 py-2 border border-gray-300 rounded-lg text-sm bg-white"><option>MM</option>{months.map(m => <option key={m}>{m}</option>)}</select>
                <select value={form.chqYear} onChange={(e) => update('chqYear', e.target.value)} className="w-24 px-2 py-2 border border-gray-300 rounded-lg text-sm bg-white"><option>YYYY</option><option>2024</option><option>2025</option><option>2026</option></select>
              </div>
            </div>
            <div><label className={labelClass}>Type</label><select value={form.type} onChange={(e) => update('type', e.target.value)} className={selectClass}><option value="A">A</option><option value="V">V</option><option value="H">H</option></select></div>
          </div>
        </div>

        {/* Transaction Grid */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-800">Transaction Lines</h3>
            <button type="button" onClick={addRow} className="px-3 py-1.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-lg hover:bg-emerald-200 transition-colors flex items-center gap-1"><Plus className="w-3 h-3" /> Add Row</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-gray-500 w-12">S#</th>
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-gray-500">B/No</th>
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-gray-500">Transaction</th>
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-gray-500">A/C Heads</th>
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-gray-500">Ref#</th>
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-gray-500">Amount (Rs.)</th>
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-gray-500">Amount (SAR)</th>
                  <th className="px-3 py-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-3 py-2 text-gray-500 font-medium">{row.sno}</td>
                    <td className="px-3 py-2"><input type="text" value={row.bookNo} onChange={(e) => updateRow(idx, 'bookNo', e.target.value)} className="w-16 px-2 py-1.5 border border-gray-300 rounded text-sm" /></td>
                    <td className="px-3 py-2">
                      <select value={row.transaction} onChange={(e) => updateRow(idx, 'transaction', e.target.value)} className="w-28 px-2 py-1.5 border border-gray-300 rounded text-sm bg-white">
                        <option>Credit</option><option>Debit</option>
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <select value={row.accountHead} onChange={(e) => updateRow(idx, 'accountHead', e.target.value)} className="w-48 px-2 py-1.5 border border-gray-300 rounded text-sm bg-white">
                        <option value="">-- Select --</option>
                        {accountHeads.map(h => <option key={h}>{h}</option>)}
                      </select>
                    </td>
                    <td className="px-3 py-2"><input type="text" value={row.ref} onChange={(e) => updateRow(idx, 'ref', e.target.value)} className="w-20 px-2 py-1.5 border border-gray-300 rounded text-sm" /></td>
                    <td className="px-3 py-2"><input type="number" value={row.amountPKR} onChange={(e) => updateRow(idx, 'amountPKR', e.target.value)} className="w-28 px-2 py-1.5 border border-gray-300 rounded text-sm" step="0.01" /></td>
                    <td className="px-3 py-2"><input type="number" value={row.amountSAR} onChange={(e) => updateRow(idx, 'amountSAR', e.target.value)} className="w-24 px-2 py-1.5 border border-gray-300 rounded text-sm" step="0.01" /></td>
                    <td className="px-3 py-2">{rows.length > 2 && <button type="button" onClick={() => removeRow(idx)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50 font-semibold">
                <tr>
                  <td colSpan={5} className="px-3 py-2.5 text-right text-xs text-gray-500 uppercase">Totals:</td>
                  <td className="px-3 py-2.5 text-sm text-gray-800">Rs. {totalDebit.toFixed(2)}</td>
                  <td className="px-3 py-2.5"></td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Balance & Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Balance:</span>
            <span className={`text-lg font-bold ${balance === 0 ? 'text-green-600' : 'text-red-500'}`}>
              Rs. {balance.toFixed(2)}
            </span>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200 transition-all flex items-center gap-2"><Save className="w-4 h-4" /> Accept</button>
            <button type="button" onClick={() => { setForm({ date: today, name: '', details: '', chqNo: '', chqDay: 'DD', chqMonth: 'MM', chqYear: 'YYYY', type: 'A', adjDate: '' }); setRows([emptyRow(1), emptyRow(2)]) }} className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all flex items-center gap-2"><RotateCcw className="w-4 h-4" /> Clear</button>
          </div>
        </div>
      </form>
    </div>
  )
}
