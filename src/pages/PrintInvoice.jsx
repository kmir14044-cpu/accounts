import { useMemo, useState } from 'react'
import { getHotelInvoices, getTransportInvoices } from '../data/storage'
import { Printer, Search } from 'lucide-react'

const amountWords = (value) => {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
  const n = Math.round(Number(value) || 0)
  if (n === 0) return 'Zero'
  if (n < 20) return ones[n]
  if (n < 100) return `${tens[Math.floor(n / 10)]} ${ones[n % 10]}`.trim()
  if (n < 1000) return `${ones[Math.floor(n / 100)]} Hundred ${amountWords(n % 100)}`.replace(' Zero', '').trim()
  if (n < 1000000) return `${amountWords(Math.floor(n / 1000))} Thousand ${amountWords(n % 1000)}`.replace(' Zero', '').trim()
  return n.toLocaleString()
}

const formatVoucherDate = (value) => {
  const raw = String(value || '')
  if (/^\d{8}$/.test(raw)) return `${raw.slice(0, 2)}-${raw.slice(2, 4)}-${raw.slice(4)}`
  return raw
}

export default function PrintInvoice() {
  const allInvoices = [...getHotelInvoices(), ...getTransportInvoices()]
  const params = new URLSearchParams(window.location.search)
  const [invoiceNo, setInvoiceNo] = useState(params.get('dn') || allInvoices[0]?.dn || '')
  const [view, setView] = useState('gross')
  const [toName, setToName] = useState('')
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const invoice = useMemo(() => allInvoices.find((item) => item.dn === invoiceNo), [allInvoices, invoiceNo])
  const grossAmount = Number(invoice?.receivableSAR || invoice?.receivablePKR || invoice?.amount || 0)
  const payableAmount = Number(invoice?.payableSAR || invoice?.payablePKR || 0)
  const amount = view === 'net' ? grossAmount - payableAmount : grossAmount
  const nights = Number(invoice?.nights) || 1
  const perNight = Math.round(amount / nights)
  const today = new Date().toLocaleDateString('en-GB').replaceAll('/', '-')
  const time = new Date().toLocaleTimeString('en-GB', { hour12: false })

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div className="no-print bg-white border border-gray-200 rounded-xl p-5 flex flex-wrap gap-3 items-end">
        <div className="flex-1 min-w-[220px]">
          <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Invoice No.</label>
          <select value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white">
            {allInvoices.map((item) => <option key={`${item.type}-${item.id}`} value={item.dn}>{item.dn} - {item.party}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">View</label>
          <select value={view} onChange={(e) => setView(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white">
            <option value="gross">Gross Invoice</option>
            <option value="net">Net Invoice</option>
          </select>
        </div>
        <input value={toName} onChange={(e) => setToName(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="To [Name]" />
        <input value={address} onChange={(e) => setAddress(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Address" />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Phone" />
        <button type="button" onClick={() => window.print()} className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold flex items-center gap-2"><Printer className="w-4 h-4" /> Print / Generate</button>
      </div>

      <div className="print-sheet bg-white border border-gray-300 p-8 text-gray-900">
        <div className="grid grid-cols-[160px_1fr_160px] items-center border-b-2 border-gray-900 pb-3 mb-5">
          <img src="/tours-pakistan-logo.jpeg" alt="Tours Pakistan" className="w-36 h-auto object-contain" />
          <h1 className="text-2xl font-bold tracking-normal text-center">HOTEL VOUCHER INVOICE</h1>
          <div />
        </div>
        {invoice ? (
          <>
            <div className="grid grid-cols-2 gap-2 text-sm mb-5">
              <div><strong>Agent Voucher No.:</strong> {invoice.hvNo || invoice.dn}</div>
              <div className="text-right"><strong>{invoice.party || 'Hira International'}</strong></div>
              <div><strong>Date :</strong> {formatVoucherDate(invoice.date) || today}</div>
              <div className="text-right">Saudia Arabia</div>
              <div><strong>Agent Ref No. :</strong> {invoice.reference || ''}</div>
              <div />
              <div><strong>Name :</strong> {toName || invoice.name || invoice.party}</div>
              <div />
              <div><strong>Care Of :</strong> {invoice.vendor || invoice.party}</div>
              <div className="text-right">{address || phone ? [address, phone].filter(Boolean).join(' / ') : ''}</div>
            </div>
            <h2 className="text-base font-bold mb-2">Booking Details</h2>
            <table className="w-full text-xs border border-gray-900 mb-3">
              <thead>
                <tr className="bg-gray-100">
                  {['Hotel Name', 'P#', 'Room', 'R#', 'Ref. No.', 'Check-In', 'Check-Out', 'N#', 'Amount(SR)', 'P/N', 'Meal', 'M/P/D', 'Total(SR)'].map((head) => (
                    <th key={head} className="border border-gray-900 px-1.5 py-2 text-left">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.hotel || invoice.service}</td>
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.pax || 0}</td>
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.roomType || invoice.vehicle || '-'}</td>
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.rooms || invoice.roomNo || '-'}</td>
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.reference || invoice.reservation || ''}</td>
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.checkIn}</td>
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.checkOut || '-'}</td>
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.nights || '-'}</td>
                  <td className="border border-gray-900 px-1.5 py-2 text-right">{amount.toLocaleString()}</td>
                  <td className="border border-gray-900 px-1.5 py-2 text-right">{perNight.toLocaleString()}</td>
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.meal || '-'}</td>
                  <td className="border border-gray-900 px-1.5 py-2 text-right">0</td>
                  <td className="border border-gray-900 px-1.5 py-2 text-right">{amount.toLocaleString()}</td>
                </tr>
                <tr className="font-bold">
                  <td className="border border-gray-900 px-1.5 py-2">Total :</td>
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.pax || 0}</td>
                  <td className="border border-gray-900 px-1.5 py-2" />
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.rooms || invoice.roomNo || '-'}</td>
                  <td className="border border-gray-900 px-1.5 py-2" />
                  <td className="border border-gray-900 px-1.5 py-2" />
                  <td className="border border-gray-900 px-1.5 py-2" />
                  <td className="border border-gray-900 px-1.5 py-2">{invoice.nights || '-'}</td>
                  <td className="border border-gray-900 px-1.5 py-2 text-right">{amount.toLocaleString()}</td>
                  <td className="border border-gray-900 px-1.5 py-2" />
                  <td className="border border-gray-900 px-1.5 py-2" />
                  <td className="border border-gray-900 px-1.5 py-2 text-right">0</td>
                  <td className="border border-gray-900 px-1.5 py-2 text-right">{amount.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
            <p className="text-sm mb-3"><strong>Words :</strong> {amountWords(amount)} SAR Only.</p>
            <p className="text-xs mb-4">On payment an official receipt should be obtained immediately. Company will not hold responsibility for any payment without receipt. This is system generated invoice and does not require any signature.</p>
            <div className="text-xs leading-5 border-t pt-3">
              <strong>Terms & Conditions:</strong>
              <p>The above rates are quoted in Saudi Riyals. Rooms allocation is subject to hotel availability. Check In 16:00 hrs. Check Out 12:00 hrs. One Full Night charged if Guest check out after 16:00 hrs. Confirmation of Rooms will be made upon receipt 100% of total amount before option Date. One night automatically will be charged in case of cancellation less 30 days of arrival. Full amount will be charged in case of cancellation less 15 days of arrival. Full amount will be charged in case of NO SHOW. Amendment will be accepted with 25% from the total booking before 15 days. Amendment will be accepted with 15% from the total booking before 7 days.</p>
            </div>
            <div className="mt-6 flex items-end justify-between text-sm">
              <span>Print by Admin - {today} - {time}</span>
              <strong className="text-lg">{invoice.status || 'CONFIRMED'}</strong>
            </div>
          </>
        ) : (
          <div className="text-center py-16 text-gray-500"><Search className="w-10 h-10 mx-auto mb-2" />No invoice selected</div>
        )}
      </div>
    </div>
  )
}
