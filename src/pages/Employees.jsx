import { useState } from 'react'
import { employees as initialEmployees } from '../data/appData'
import { Users, Plus, Trash2, Edit2, UserCheck } from 'lucide-react'

export default function Employees() {
  const [empList, setEmpList] = useState([
    ...initialEmployees,
    { id: 2, name: "Ahmed Khan", role: "DN Operator", status: "Active", dnNew: 5, dnEdit: 3, rv: 2, pv: 1 },
    { id: 3, name: "Bilal Ahmed", role: "Accountant", status: "Active", dnNew: 0, dnEdit: 1, rv: 4, pv: 3 },
  ])
  const [showAdd, setShowAdd] = useState(false)
  const [newEmp, setNewEmp] = useState({ name: '', role: '' })

  const addEmployee = () => {
    if (newEmp.name.trim()) {
      setEmpList(prev => [...prev, { id: prev.length + 1, name: newEmp.name, role: newEmp.role || 'Operator', status: 'Active', dnNew: 0, dnEdit: 0, rv: 0, pv: 0 }])
      setNewEmp({ name: '', role: '' })
      setShowAdd(false)
    }
  }

  const editEmployee = (emp) => {
    const name = window.prompt('Employee Name', emp.name)
    if (name === null) return
    const role = window.prompt('Role', emp.role)
    if (role === null) return
    const status = window.prompt('Status', emp.status)
    if (status === null) return
    setEmpList((prev) => prev.map((item) => item.id === emp.id ? { ...item, name, role, status } : item))
  }

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
  const labelClass = "block text-xs font-semibold text-gray-600 uppercase mb-1"

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3"><Users className="w-6 h-6" /><h2 className="text-lg font-bold">Employee Management</h2></div>
          <button onClick={() => setShowAdd(!showAdd)} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1"><Plus className="w-4 h-4" /> Add Employee</button>
        </div>

        {showAdd && (
          <div className="px-6 py-4 bg-blue-50 border-b border-blue-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div><label className={labelClass}>Name</label><input type="text" value={newEmp.name} onChange={(e) => setNewEmp(p => ({...p, name: e.target.value}))} className={inputClass} placeholder="Employee name" /></div>
              <div><label className={labelClass}>Role</label><input type="text" value={newEmp.role} onChange={(e) => setNewEmp(p => ({...p, role: e.target.value}))} className={inputClass} placeholder="Role" /></div>
              <div className="flex items-end"><button onClick={addEmployee} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">Add Employee</button></div>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase w-12">S#</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">DN New</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">DN Edit</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">RV</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">PV</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase w-20">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {empList.map((emp, i) => (
                <tr key={emp.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                  <td className="px-4 py-3 text-gray-800 font-medium flex items-center gap-2"><UserCheck className="w-4 h-4 text-emerald-500" />{emp.name}</td>
                  <td className="px-4 py-3 text-gray-600">{emp.role}</td>
                  <td className="px-4 py-3 text-center"><span className={`px-2 py-0.5 text-xs rounded-full font-medium ${emp.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>{emp.status}</span></td>
                  <td className="px-4 py-3 text-center"><span className="inline-flex items-center justify-center w-7 h-7 bg-blue-50 text-blue-600 rounded text-xs font-medium">{emp.dnNew}</span></td>
                  <td className="px-4 py-3 text-center"><span className="inline-flex items-center justify-center w-7 h-7 bg-purple-50 text-purple-600 rounded text-xs font-medium">{emp.dnEdit}</span></td>
                  <td className="px-4 py-3 text-center"><span className="inline-flex items-center justify-center w-7 h-7 bg-green-50 text-green-600 rounded text-xs font-medium">{emp.rv}</span></td>
                  <td className="px-4 py-3 text-center"><span className="inline-flex items-center justify-center w-7 h-7 bg-orange-50 text-orange-600 rounded text-xs font-medium">{emp.pv}</span></td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => editEmployee(emp)} className="text-blue-500 hover:text-blue-700"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => setEmpList(prev => prev.filter(e => e.id !== emp.id))} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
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
