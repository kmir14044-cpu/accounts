import { Download, Printer } from 'lucide-react'

export default function ReportActions({ onExport, exportLabel = 'Export Excel' }) {
  return (
    <div className="flex gap-2">
      <button type="button" onClick={onExport} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1">
        <Download className="w-4 h-4" />
        {exportLabel}
      </button>
      <button type="button" onClick={() => window.print()} className="px-3 py-1.5 bg-white/20 border border-white/30 rounded-lg text-white text-sm flex items-center gap-1">
        <Printer className="w-4 h-4" />
        Print
      </button>
    </div>
  )
}
