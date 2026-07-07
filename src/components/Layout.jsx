import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getActiveTaxYear } from '../data/storage'
import {
  Home, FileText, Building2, Users, Bus, ShieldCheck,
  ClipboardList, Receipt, CreditCard, BookOpen, Banknote,
  BarChart3, TrendingUp, PieChart, Search, LogOut,
  Menu, X, ChevronDown, ChevronRight, MapPin, Wallet,
  Printer, ClipboardCheck, FileSearch, NotebookTabs, Database, Settings
} from 'lucide-react'

const menuItems = [
  { label: 'Dashboard', path: '/', icon: Home },
  {
    label: 'Files Section', icon: FileText, children: [
      { label: 'A/C Head Section', path: '/accounts', icon: BookOpen },
      { label: 'Employee Management', path: '/employees', icon: Users },
      { label: 'Add Salesman', path: '/employees', icon: Users },
      { label: 'Hotel/Transport Names', path: '/hotels', icon: MapPin },
      { label: 'Transaction Authorization', path: '/transaction-authorization', icon: ShieldCheck },
      { label: 'Data Export / Backup', path: '/data-export', icon: Database },
      { label: 'Admin Settings', path: '/admin-settings', icon: Settings },
    ]
  },
  {
    label: 'Recording', icon: ClipboardList, children: [
      { label: 'Hotel Invoice', path: '/hotel-invoice', icon: Building2 },
      { label: 'Transport Invoice', path: '/transport-invoice', icon: Bus },
      { label: 'Receipt Voucher', path: '/receipt-voucher', icon: Receipt },
      { label: 'Payment Voucher', path: '/payment-voucher', icon: CreditCard },
      { label: 'Journal Voucher', path: '/journal-voucher', icon: NotebookTabs },
      { label: 'Cash Voucher', path: '/cash-voucher', icon: Banknote },
    ]
  },
  {
    label: 'Reports', icon: BarChart3, children: [
      { label: 'Sales Reports', path: '/sales-report', icon: TrendingUp },
      { label: 'Invoice-Wise Outstanding', path: '/outstanding', icon: ClipboardCheck },
      { label: 'Income Summary', path: '/income-summary', icon: PieChart },
      { label: 'Sales Summary', path: '/sales-summary', icon: TrendingUp },
      { label: 'Books', path: '/books', icon: BookOpen },
      { label: 'Ledger', path: '/ledger', icon: Wallet },
      { label: 'Ledger - Foreign Currency', path: '/ledger', icon: Wallet },
      { label: 'Trial Balance', path: '/trial-balance', icon: PieChart },
      { label: 'Print Invoice', path: '/print-invoice', icon: Printer },
      { label: 'Data Export / Backup', path: '/data-export', icon: Database },
      { label: 'Summary Analysis', path: '/income-summary', icon: BarChart3 },
      { label: 'Hotel Check In/Out', path: '/hotel-check-report', icon: ClipboardCheck },
    ]
  },
  {
    label: 'Searching', icon: Search, children: [
      { label: 'Search Voucher', path: '/search', icon: Search },
      { label: 'Search H-Invoice', path: '/search-hotel-invoice', icon: FileSearch },
      { label: 'Search Transport Invoice', path: '/search-transport-invoice', icon: FileSearch },
    ],
  },
]

export default function Layout({ children, onLogout, currentYear, currentUser }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [expandedMenus, setExpandedMenus] = useState({})
  const location = useLocation()

  const toggleMenu = (label) => {
    setExpandedMenus(prev => ({ ...prev, [label]: !prev[label] }))
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-0 overflow-hidden'} bg-gradient-to-b from-emerald-800 to-emerald-950 text-white transition-all duration-300 fixed h-full z-50 flex flex-col`}>
        <div className="p-4 border-b border-emerald-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-emerald-200" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Tours Pakistan</h1>
              <p className="text-emerald-300 text-xs">Year: {currentYear || getActiveTaxYear()}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          {menuItems.map((item) => (
            <div key={item.label}>
              {item.children ? (
                <>
                  <button
                    onClick={() => toggleMenu(item.label)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-emerald-100 hover:bg-emerald-700/50 transition-colors"
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {expandedMenus[item.label] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                  {expandedMenus[item.label] && (
                    <div className="bg-emerald-900/50">
                      {item.children.map((child) => (
                        <Link
                          key={`${item.label}-${child.label}`}
                          to={child.path}
                          className={`flex items-center gap-3 pl-12 pr-4 py-2 text-sm transition-colors ${
                            location.pathname === child.path
                              ? 'bg-emerald-600 text-white'
                              : 'text-emerald-200 hover:bg-emerald-700/50 hover:text-white'
                          }`}
                        >
                          <child.icon className="w-4 h-4" />
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                    location.pathname === item.path
                      ? 'bg-emerald-600 text-white'
                      : 'text-emerald-100 hover:bg-emerald-700/50'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-emerald-700">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-300 hover:bg-red-500/20 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-0'} transition-all duration-300`}>
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h2 className="text-lg font-semibold text-gray-800">Welcome {currentUser?.name || 'Admin'}</h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">{new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
              <span className="text-emerald-700 text-sm font-semibold">A</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
