import { useState } from 'react'
import CalendarInput from './CalendarInput'

const days = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31']
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const years = ['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018']

export function LegacyDateRange() {
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const selectClass = "px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
  return (
    <>
      <div>
        <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Date From</label>
        <div className="flex gap-1">
          <select className={selectClass}>{days.map((item) => <option key={item}>{item}</option>)}</select>
          <select className={selectClass}>{months.map((item) => <option key={item}>{item}</option>)}</select>
          <select className={selectClass}>{years.map((item) => <option key={item}>{item}</option>)}</select>
        </div>
        <CalendarInput value={fromDate} onChange={setFromDate} className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Date To</label>
        <div className="flex gap-1">
          <select className={selectClass}>{days.map((item) => <option key={item}>{item}</option>)}</select>
          <select className={selectClass}>{months.map((item) => <option key={item}>{item}</option>)}</select>
          <select className={selectClass}>{years.map((item) => <option key={item}>{item}</option>)}</select>
        </div>
        <CalendarInput value={toDate} onChange={setToDate} className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
      </div>
    </>
  )
}

export function RadioGroup({ label, name, options }) {
  return (
    <div>
      <span className="block text-xs font-semibold text-gray-600 uppercase mb-2">{label}</span>
      <div className="flex flex-wrap gap-3 text-sm">
        {options.map((option, index) => (
          <label key={option} className="flex items-center gap-1.5">
            <input type="radio" name={name} defaultChecked={index === 0} />
            {option}
          </label>
        ))}
      </div>
    </div>
  )
}

export function CheckboxGroup({ label, options }) {
  return (
    <div>
      <span className="block text-xs font-semibold text-gray-600 uppercase mb-2">{label}</span>
      <div className="flex flex-wrap gap-3 text-sm">
        {options.map((option) => (
          <label key={option} className="flex items-center gap-1.5">
            <input type="checkbox" />
            {option}
          </label>
        ))}
      </div>
    </div>
  )
}
