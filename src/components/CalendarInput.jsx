import { CalendarDays } from 'lucide-react'

const toIso = (value) => {
  const raw = String(value || '')
  if (/^\d{8}$/.test(raw)) return `${raw.slice(4)}-${raw.slice(2, 4)}-${raw.slice(0, 2)}`
  if (/^\d{2}-\d{2}-\d{4}$/.test(raw)) return `${raw.slice(6)}-${raw.slice(3, 5)}-${raw.slice(0, 2)}`
  return ''
}

const fromIso = (value, compact) => {
  if (!value) return ''
  const [year, month, day] = value.split('-')
  return compact ? `${day}${month}${year}` : `${day}-${month}-${year}`
}

export default function CalendarInput({ value, onChange, compact = false, className = '', placeholder }) {
  return (
    <div className="flex gap-1">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={className}
        placeholder={placeholder || (compact ? 'ddmmyyyy' : 'dd-mm-yyyy')}
      />
      <label className="relative inline-flex items-center justify-center px-3 border border-gray-300 rounded-lg bg-white text-gray-500 hover:bg-gray-50 cursor-pointer">
        <CalendarDays className="w-4 h-4" />
        <input
          type="date"
          value={toIso(value)}
          onChange={(e) => onChange(fromIso(e.target.value, compact))}
          className="absolute inset-0 opacity-0 cursor-pointer"
          aria-label="Choose date from calendar"
        />
      </label>
    </div>
  )
}
