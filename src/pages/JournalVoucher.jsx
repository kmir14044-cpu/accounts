import { useState } from 'react'
import { accountHeads } from '../data/appData'
import { getVouchers, saveVoucher } from '../data/storage'
import { NotebookTabs, Plus, Save, Trash2 } from 'lucide-react'
import CalendarInput from '../components/CalendarInput'

const emptyLine = (sno) => ({ sno, transaction: sno === 1 ? 'Debit' : 'Credit', accountHead: '', ref: '', amountPKR: '', amountSAR: '' })

export default function JournalVoucher({ voucherType = 'JV', title = 'JV Entry', subtitle = 'Voucher Journal JV-1' }) {
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '')
  const editId = new URLSearchParams(window.location.search).get('edit')
  const editRecord = editId ? getVouchers().find((item) => String(item.id) === String(editId)) : null
  const [form, setForm] = useState({
    id: editRecord?.id || '',
    date: editRecord?.date || today,
    name: editRecord?.name || '',
    details: editRecord?.details || '',
    chqNo: editRecord?.chqNo || '',
    type: editRecord?.voucherType || 'A'
  })
  const [rows, setRows] = useState(editRecord?.rows?.length ? editRecord.rows : [emptyLine(1), emptyLine(2), emptyLine(3), emptyLine(4), emptyLine(5)])
  const [saved, setSaved] = useState(false)

  const updateRow = (idx, field, value) => setRows((prev) => prev.map((row, i) => i === idx ? { ...row, [field]: value } : row))
  const totalDebit = rows.filter((row) => row.transaction === 'Debit').reduce((sum, row) => sum + (Number(row.amountPKR) || 0), 0)
  const totalCredit = rows.filter((row) => row.transaction === 'Credit').reduce((sum, row) => sum + (Number(row.amountPKR) || 0), 0)

  const submit = (event) => {
    event.preventDefault()
    saveVoucher({ ...form, type: voucherType, number: `${voucherType}-1`, amountPKR: Math.max(totalDebit, totalCredit), rows })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-7xl mx-auto">
      {saved && <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">Journal voucher saved in voucher book.</div>}
      <form onSubmit={submit} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-slate-700 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3"><NotebookTabs className="w-6 h-6" /><div><h2 className="text-lg font-bold">{title}</h2><p className="text-slate-200 text-xs">{subtitle}</p></div></div>
          <CalendarInput value={form.date} onChange={(value) => setForm({ ...form, date: value })} compact className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm w-32" />
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <input placeholder="Name/Narration" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-lg text-sm" />
          <input placeholder="Details" value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-lg text-sm md:col-span-2" />
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"><option>A</option><option>V</option><option>H</option></select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50"><tr><th className="px-3 py-2 text-left">S#</th><th className="px-3 py-2 text-left">Transaction</th><th className="px-3 py-2 text-left">A/C Heads</th><th className="px-3 py-2 text-left">Ref#</th><th className="px-3 py-2 text-left">Amount(Rs.)</th><th className="px-3 py-2 text-left">Amount(SAR)</th><th /></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {rows.map((row, idx) => (
                <tr key={row.sno}>
                  <td className="px-3 py-2">{row.sno}</td>
                  <td className="px-3 py-2"><select value={row.transaction} onChange={(e) => updateRow(idx, 'transaction', e.target.value)} className="px-2 py-1 border rounded bg-white"><option>Debit</option><option>Credit</option></select></td>
                  <td className="px-3 py-2"><select value={row.accountHead} onChange={(e) => updateRow(idx, 'accountHead', e.target.value)} className="w-64 px-2 py-1 border rounded bg-white"><option value="">-- Select --</option>{accountHeads.map((head) => <option key={head}>{head}</option>)}</select></td>
                  <td className="px-3 py-2"><input value={row.ref} onChange={(e) => updateRow(idx, 'ref', e.target.value)} className="w-24 px-2 py-1 border rounded" /></td>
                  <td className="px-3 py-2"><input type="number" value={row.amountPKR} onChange={(e) => updateRow(idx, 'amountPKR', e.target.value)} className="w-32 px-2 py-1 border rounded" /></td>
                  <td className="px-3 py-2"><input type="number" value={row.amountSAR} onChange={(e) => updateRow(idx, 'amountSAR', e.target.value)} className="w-32 px-2 py-1 border rounded" /></td>
                  <td className="px-3 py-2"><button type="button" onClick={() => setRows((prev) => prev.filter((_, i) => i !== idx))} className="text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 font-semibold"><tr><td colSpan="4" className="px-3 py-2 text-right">Totals</td><td className="px-3 py-2">Dr {totalDebit.toLocaleString()}</td><td className="px-3 py-2">Cr {totalCredit.toLocaleString()}</td><td /></tr></tfoot>
          </table>
        </div>
        <div className="p-6 flex justify-between">
          <button type="button" onClick={() => setRows((prev) => [...prev, emptyLine(prev.length + 1)])} className="px-4 py-2 bg-gray-100 rounded-lg text-sm flex items-center gap-2"><Plus className="w-4 h-4" /> Add Row</button>
          <button type="submit" className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold flex items-center gap-2"><Save className="w-4 h-4" /> Accept</button>
        </div>
      </form>
    </div>
  )
}
