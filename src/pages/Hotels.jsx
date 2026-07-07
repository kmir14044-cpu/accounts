import { useState } from 'react'
import { hotels as initialHotels } from '../data/appData'
import { exportExcel } from '../data/storage'
import { Download, Edit2, MapPin, Plus, Trash2, Search } from 'lucide-react'

export default function Hotels() {
  const [hotelList, setHotelList] = useState(initialHotels.map((h, i) => ({ id: i + 1, name: h, category: h.includes('MAKKAH') || h.includes('MAK') ? 'Hotel Makkah' : 'Hotel Madinah', status: 'Active' })))
  const [showAdd, setShowAdd] = useState(false)
  const [newHotel, setNewHotel] = useState({ name: '', category: 'Hotel Madinah' })
  const [searchTerm, setSearchTerm] = useState('')

  const addHotel = () => {
    if (newHotel.name.trim()) {
      setHotelList(prev => [...prev, { id: prev.length + 1, name: newHotel.name, category: newHotel.category, status: 'Active' }])
      setNewHotel({ name: '', category: 'Hotel Madinah' })
      setShowAdd(false)
    }
  }

  const editHotel = (hotel) => {
    const name = window.prompt('Hotel Name', hotel.name)
    if (name === null) return
    const category = window.prompt('Category', hotel.category)
    if (category === null) return
    const status = window.prompt('Status', hotel.status)
    if (status === null) return
    setHotelList((prev) => prev.map((item) => item.id === hotel.id ? { ...item, name, category, status } : item))
  }

  const filtered = hotelList.filter(h => h.name.toLowerCase().includes(searchTerm.toLowerCase()))
  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
  const labelClass = "block text-xs font-semibold text-gray-600 uppercase mb-1"

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center justify-between">
          <div className="flex items-center gap-3"><MapPin className="w-6 h-6" /><h2 className="text-lg font-bold">Hotel & Transport Names</h2></div>
          <div className="flex gap-2">
            <button onClick={() => exportExcel('hotels-master.xls', [{ name: 'Hotels', rows: [['S#', 'Name', 'Category', 'Status'], ...hotelList.map((item, index) => [index + 1, item.name, item.category, item.status])] }])} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1"><Download className="w-4 h-4" /> Excel</button>
            <button onClick={() => setShowAdd(!showAdd)} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1"><Plus className="w-4 h-4" /> Add Hotel</button>
          </div>
        </div>

        <div className="px-6 py-4 border-b border-gray-100 flex gap-4 items-end">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Search hotels..." />
          </div>
          <span className="text-sm text-gray-500">{filtered.length} of {hotelList.length} hotels</span>
        </div>

        {showAdd && (
          <div className="px-6 py-4 bg-amber-50 border-b border-amber-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div><label className={labelClass}>Hotel Name</label><input type="text" value={newHotel.name} onChange={(e) => setNewHotel(p => ({...p, name: e.target.value}))} className={inputClass} placeholder="Hotel name" /></div>
              <div><label className={labelClass}>Category</label><select value={newHotel.category} onChange={(e) => setNewHotel(p => ({...p, category: e.target.value}))} className={`${inputClass} bg-white`}><option>Hotel Madinah</option><option>Hotel Makkah</option></select></div>
              <div className="flex items-end"><button onClick={addHotel} className="px-4 py-2 bg-amber-500 text-white text-sm font-medium rounded-lg hover:bg-amber-600">Add Hotel</button></div>
            </div>
          </div>
        )}

        <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase w-12">S#</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hotel Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase w-24">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((hotel, i) => (
                <tr key={hotel.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2.5 text-gray-500">{i + 1}</td>
                  <td className="px-4 py-2.5 text-gray-800 font-medium">{hotel.name}</td>
                  <td className="px-4 py-2.5">
                    <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${hotel.category === 'Hotel Makkah' ? 'bg-purple-100 text-purple-700' : 'bg-teal-100 text-teal-700'}`}>{hotel.category}</span>
                  </td>
                  <td className="px-4 py-2.5 text-center"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full font-medium">{hotel.status}</span></td>
                  <td className="px-4 py-2.5 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => editHotel(hotel)} className="text-blue-500 hover:text-blue-700"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => setHotelList(prev => prev.filter(h => h.id !== hotel.id))} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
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
