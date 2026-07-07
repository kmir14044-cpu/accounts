import { accountHeads, hotels, parties, transportServices, vendors } from '../data/appData'
import { exportExcel, getHotelInvoices, getTransportInvoices, getVouchers } from '../data/storage'
import { Download, Database } from 'lucide-react'

const hotelRows = () => [
  ['S#', 'Hotel Name'],
  ...hotels.map((hotel, index) => [index + 1, hotel]),
]

const transportRows = () => [
  ['S#', 'Transport Service'],
  ...transportServices.map((service, index) => [index + 1, service]),
]

const invoiceRows = (rows) => [
  ['ID', 'No', 'Type', 'Date', 'Party', 'Vendor', 'Name', 'Hotel/Service', 'Check In', 'Check Out', 'Pax', 'Rooms', 'Nights', 'Receivable SAR', 'Payable SAR', 'Receivable PKR', 'Payable PKR', 'Status'],
  ...rows.map((row) => [row.id, row.dn || row.hvNo, row.type, row.date, row.party, row.vendor, row.name, row.hotel || row.service, row.checkIn, row.checkOut, row.pax, row.rooms, row.nights, row.receivableSAR, row.payableSAR, row.receivablePKR, row.payablePKR, row.status]),
]

const voucherRows = () => [
  ['ID', 'Type', 'Number', 'Date', 'Party', 'Name', 'Details', 'Amount SAR', 'Amount PKR'],
  ...getVouchers().map((row) => [row.id, row.type, row.number, row.date, row.party, row.name, row.details, row.amount, row.amountPKR]),
]

export default function DataExport() {
  const hotelInvoices = getHotelInvoices()
  const transportInvoices = getTransportInvoices()

  const exports = [
    { label: 'Hotel Invoices', count: hotelInvoices.length, action: () => exportExcel('hotel-invoices.xls', [{ name: 'Hotel Invoices', rows: invoiceRows(hotelInvoices) }]) },
    { label: 'Transport Invoices', count: transportInvoices.length, action: () => exportExcel('transport-invoices.xls', [{ name: 'Transport Invoices', rows: invoiceRows(transportInvoices) }]) },
    { label: 'Vouchers', count: getVouchers().length, action: () => exportExcel('vouchers.xls', [{ name: 'Vouchers', rows: voucherRows() }]) },
    { label: 'Hotels', count: hotels.length, action: () => exportExcel('hotels.xls', [{ name: 'Hotels', rows: hotelRows() }]) },
    { label: 'Transport Services', count: transportServices.length, action: () => exportExcel('transport-services.xls', [{ name: 'Transport Services', rows: transportRows() }]) },
    { label: 'Master Data', count: parties.length + vendors.length + accountHeads.length, action: () => exportExcel('master-data.xls', [
      { name: 'Parties', rows: [['S#', 'Party'], ...parties.map((item, index) => [index + 1, item])] },
      { name: 'Vendors', rows: [['S#', 'Vendor'], ...vendors.map((item, index) => [index + 1, item])] },
      { name: 'Account Heads', rows: [['S#', 'Account Head'], ...accountHeads.map((item, index) => [index + 1, item])] },
    ]) },
    { label: 'Complete Backup', count: hotelInvoices.length + transportInvoices.length + getVouchers().length + hotels.length, action: () => exportExcel('tours-pakistan-complete-backup.xls', [
      { name: 'Hotel Invoices', rows: invoiceRows(hotelInvoices) },
      { name: 'Transport Invoices', rows: invoiceRows(transportInvoices) },
      { name: 'Vouchers', rows: voucherRows() },
      { name: 'Hotels', rows: hotelRows() },
      { name: 'Transport Services', rows: transportRows() },
    ]) },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <div className="flex items-center gap-3">
          <Database className="w-6 h-6 text-emerald-600" />
          <div>
            <h2 className="text-lg font-bold text-gray-900">Data Storage & Excel Export</h2>
            <p className="text-sm text-gray-500">Records now save to the server database. You can still export regularly for Excel backup copies.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {exports.map((item) => (
          <div key={item.label} className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{item.count}</p>
            <button onClick={item.action} className="mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Excel
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
