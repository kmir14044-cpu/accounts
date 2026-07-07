import { useState } from 'react'
import { accountHeads } from '../data/appData'
import { BookOpen, Plus, Trash2, Edit2 } from 'lucide-react'

export default function Accounts() {
  const [heads, setHeads] = useState(accountHeads.map((h, i) => ({ id: i + 1, name: h, status: 'Active', type: h.includes('Income') || h.includes('Sales') ? 'Income' : h.includes('Purchase') ? 'Expense' : 'Party/Vendor' })))
  const [newHead, setNewHead] = useState('')
  const [showAdd, setShowAdd] = useState(false)

  const addHead = () => {
    if (newHead.trim()) {
      setHeads(prev => [...prev, { id: prev.length + 1, name: newHead, status: 'Active', type: 'General' }])
      setNewHead('')
      setShowAdd(false)
    }
  }

  const deleteHead = (id) => setHeads(prev => prev.filter(h => h.id !== id))
  const editHead = (head) => {
    const name = window.prompt('Account Head Name', head.name)
    if (name === null) return
    const type = window.prompt('Type', head.type)
    if (type === null) return
    const status = window.prompt('Status', head.status)
    if (status === null) return
    setHeads((prev) => prev.map((item) => item.id === head.id ? { ...item, name, type, status } : item))
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3"><BookOpen className="w-6 h-6" /><h2 className="text-lg font-bold">Chart of Accounts (A/C Head Section)</h2></div>
          <button onClick={() => setShowAdd(!showAdd)} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1"><Plus className="w-4 h-4" /> Add New</button>
        </div>

        {showAdd && (
          <div className="px-6 py-4 bg-blue-50 border-b border-blue-200 flex gap-3 items-end">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Account Head Name</label>
              <input type="text" value={newHead} onChange={(e) => setNewHead(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter new account head" onKeyDown={(e) => e.key === 'Enter' && addHead()} />
            </div>
            <button onClick={addHead} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">Add</button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase w-12">S#</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Account Head</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase w-24">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {heads.map((head, i) => (
                <tr key={head.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                  <td className="px-4 py-3 text-gray-800 font-medium">{head.name}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${head.type === 'Income' ? 'bg-green-100 text-green-700' : head.type === 'Expense' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>{head.type}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${head.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>{head.status}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => editHead(head)} className="text-blue-500 hover:text-blue-700"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => deleteHead(head.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-xs text-gray-500">
          Total Account Heads: {heads.length}
        </div>
      </div>
    </div>
  )
}
