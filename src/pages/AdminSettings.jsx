import { useState } from 'react'
import {
  deleteTaxYear,
  deleteUser,
  getActiveTaxYear,
  getTaxYears,
  getUsers,
  saveTaxYear,
  saveUser,
  setActiveTaxYear,
} from '../data/storage'
import { KeyRound, Plus, Settings, Trash2, UserCog } from 'lucide-react'

export default function AdminSettings() {
  const [users, setUsers] = useState(getUsers())
  const [years, setYears] = useState(getTaxYears())
  const [activeYear, setActiveYearState] = useState(getActiveTaxYear())
  const [newUser, setNewUser] = useState({ login: '', password: '', name: '', role: 'Operator', status: 'Active' })
  const [newYear, setNewYear] = useState('')

  const refreshUsers = () => setUsers(getUsers())
  const refreshYears = () => {
    setYears(getTaxYears())
    setActiveYearState(getActiveTaxYear())
  }

  const addUser = () => {
    if (!newUser.login || !newUser.password) return
    saveUser(newUser)
    setNewUser({ login: '', password: '', name: '', role: 'Operator', status: 'Active' })
    refreshUsers()
  }

  const changePassword = (user) => {
    const password = window.prompt(`New password for ${user.login}`, user.password)
    if (!password) return
    saveUser({ ...user, password })
    refreshUsers()
  }

  const toggleStatus = (user) => {
    saveUser({ ...user, status: user.status === 'Active' ? 'Block' : 'Active' })
    refreshUsers()
  }

  const addYear = () => {
    saveTaxYear(newYear)
    setNewYear('')
    refreshYears()
  }

  const activateYear = (year) => {
    setActiveTaxYear(year)
    refreshYears()
  }

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="bg-white border border-gray-200 rounded-xl p-5 flex items-center gap-3">
        <Settings className="w-6 h-6 text-emerald-600" />
        <div>
          <h2 className="text-lg font-bold text-gray-900">Admin Settings</h2>
          <p className="text-sm text-gray-500">Manage login users, passwords, user status, and tax years shown on login.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 bg-gradient-to-r from-slate-700 to-slate-900 text-white flex items-center gap-3">
            <UserCog className="w-5 h-5" />
            <h3 className="font-bold">Users & Passwords</h3>
          </div>
          <div className="p-5 grid grid-cols-1 md:grid-cols-5 gap-3 border-b">
            <input value={newUser.login} onChange={(e) => setNewUser({ ...newUser, login: e.target.value })} className={inputClass} placeholder="Login" />
            <input value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} className={inputClass} placeholder="Password" />
            <input value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} className={inputClass} placeholder="Name" />
            <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })} className={`${inputClass} bg-white`}><option>Admin</option><option>Accountant</option><option>Operator</option><option>Viewer</option></select>
            <button onClick={addUser} className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-2"><Plus className="w-4 h-4" /> Add</button>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">Login</th><th className="px-4 py-3 text-left">Name</th><th className="px-4 py-3 text-left">Role</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-center">Actions</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3 font-semibold">{user.login}</td>
                  <td className="px-4 py-3">{user.name}</td>
                  <td className="px-4 py-3">{user.role}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-0.5 text-xs rounded-full ${user.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>{user.status}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => changePassword(user)} className="text-blue-600" title="Change password"><KeyRound className="w-4 h-4" /></button>
                      <button onClick={() => toggleStatus(user)} className="text-amber-600">{user.status === 'Active' ? 'Block' : 'Active'}</button>
                      <button onClick={() => { deleteUser(user.id); refreshUsers() }} className="text-red-600" disabled={user.login === 'admin'}><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 bg-gradient-to-r from-emerald-700 to-teal-700 text-white">
            <h3 className="font-bold">Tax Years</h3>
            <p className="text-xs text-emerald-100">Active tax year appears on login and the sidebar.</p>
          </div>
          <div className="p-5 flex gap-3 border-b">
            <input value={newYear} onChange={(e) => setNewYear(e.target.value)} className={inputClass} placeholder="Example: 2026-27" />
            <button onClick={addYear} className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold">Add Tax Year</button>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">Tax Year</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-center">Actions</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {years.map((year) => (
                <tr key={year}>
                  <td className="px-4 py-3 font-semibold">{year}</td>
                  <td className="px-4 py-3">{year === activeYear ? <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full">Active</span> : <span className="text-gray-500">Available</span>}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => activateYear(year)} className="text-blue-600">Set Active</button>
                      <button onClick={() => { deleteTaxYear(year); refreshYears() }} className="text-red-600">Delete</button>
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
