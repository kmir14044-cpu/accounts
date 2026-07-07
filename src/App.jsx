import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import HotelInvoice from './pages/HotelInvoice'
import TransportInvoice from './pages/TransportInvoice'
import ReceiptVoucher from './pages/ReceiptVoucher'
import PaymentVoucher from './pages/PaymentVoucher'
import Ledger from './pages/Ledger'
import TrialBalance from './pages/TrialBalance'
import Accounts from './pages/Accounts'
import Employees from './pages/Employees'
import Hotels from './pages/Hotels'
import SalesReport from './pages/SalesReport'
import SearchVoucher from './pages/SearchVoucher'
import PrintInvoice from './pages/PrintInvoice'
import BooksReport from './pages/BooksReport'
import HotelCheckReport from './pages/HotelCheckReport'
import StatementReport from './pages/StatementReport'
import SummaryReport from './pages/SummaryReport'
import JournalVoucher from './pages/JournalVoucher'
import CashVoucher from './pages/CashVoucher'
import SearchHotelInvoice from './pages/SearchHotelInvoice'
import TransactionAuthorization from './pages/TransactionAuthorization'
import DataExport from './pages/DataExport'
import AdminSettings from './pages/AdminSettings'
import { initializeStorage } from './data/storage'

function App() {
  const [isStorageReady, setIsStorageReady] = useState(false)
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bst.session') || 'null')
    } catch {
      return null
    }
  })
  const isLoggedIn = Boolean(session)

  useEffect(() => {
    initializeStorage().finally(() => setIsStorageReady(true))
  }, [])

  if (!isStorageReady) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-700 font-semibold">Loading system database...</div>
  }

  if (!isLoggedIn) {
    return <Login onLogin={(nextSession) => { localStorage.setItem('bst.session', JSON.stringify(nextSession)); setSession(nextSession) }} />
  }

  return (
    <Layout currentYear={session?.year} currentUser={session?.user} onLogout={() => { localStorage.removeItem('bst.session'); setSession(null) }}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/hotel-invoice" element={<HotelInvoice />} />
        <Route path="/transport-invoice" element={<TransportInvoice />} />
        <Route path="/receipt-voucher" element={<ReceiptVoucher />} />
        <Route path="/payment-voucher" element={<PaymentVoucher />} />
        <Route path="/ledger" element={<Ledger />} />
        <Route path="/trial-balance" element={<TrialBalance />} />
        <Route path="/accounts" element={<Accounts />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/sales-report" element={<SalesReport />} />
        <Route path="/search" element={<SearchVoucher />} />
        <Route path="/search-hotel-invoice" element={<SearchHotelInvoice />} />
        <Route path="/search-transport-invoice" element={<SearchHotelInvoice mode="transport" />} />
        <Route path="/print-invoice" element={<PrintInvoice />} />
        <Route path="/books" element={<BooksReport />} />
        <Route path="/transaction-authorization" element={<TransactionAuthorization />} />
        <Route path="/data-export" element={<DataExport />} />
        <Route path="/admin-settings" element={<AdminSettings />} />
        <Route path="/hotel-check-report" element={<HotelCheckReport />} />
        <Route path="/party-statement" element={<StatementReport type="party" />} />
        <Route path="/vendor-statement" element={<StatementReport type="vendor" />} />
        <Route path="/party-summary" element={<SummaryReport type="party" />} />
        <Route path="/vendor-summary" element={<SummaryReport type="vendor" />} />
        <Route path="/room-occupancy" element={<SummaryReport type="room" />} />
        <Route path="/income-summary" element={<SummaryReport type="income" />} />
        <Route path="/sales-summary" element={<SummaryReport type="sales" />} />
        <Route path="/outstanding" element={<SummaryReport type="outstanding" />} />
        <Route path="/journal-voucher" element={<JournalVoucher />} />
        <Route path="/cash-voucher" element={<CashVoucher />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
  )
}

export default App
