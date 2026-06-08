'use client'

import { useEffect, useState, useRef } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Product, Category } from '@/lib/types'
import {
  Plus, Trash2, Edit2, Smartphone, Laptop, Headphones,
  Tablet, Speaker, Watch, Cpu, Monitor, Package,
  Upload, Link as LinkIcon, X, ChevronDown, Star, Tag,
  LayoutDashboard, Users, Store, CreditCard, Settings,
  TrendingUp, ShoppingCart, DollarSign, Activity,
  Search, Filter, MoreVertical, CheckCircle, Clock, AlertCircle, Menu,
  ChevronRight, BarChart3, Wallet, Box
} from 'lucide-react'

const CATEGORY_OPTIONS = [
  { id: 'mobile-phones',  label: 'Mobile Phones',  icon: Smartphone },
  { id: 'laptops',        label: 'Laptops',         icon: Laptop },
  { id: 'earbuds',        label: 'Earbuds',         icon: Headphones },
  { id: 'tablets',        label: 'Tablets',         icon: Tablet },
  { id: 'speakers',       label: 'Speakers',        icon: Speaker },
  { id: 'smartwatches',   label: 'Smartwatches',    icon: Watch },
  { id: 'pc-build',       label: 'PC Build',        icon: Cpu },
  { id: 'pc-components',  label: 'PC Components',   icon: Package },
  { id: 'monitor',        label: 'Monitor',         icon: Monitor },
]

type SpecRow = { id: number; key: string; value: string }

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  // Mock stats for vendor
  const stats = [
    { label: 'Total Earnings', value: 'Rs. 185,400', icon: Wallet, color: 'green', trend: '+12%' },
    { label: 'Orders Received', value: '42', icon: ShoppingCart, color: 'blue', trend: '+5%' },
    { label: 'Products Live', value: '18', icon: Box, color: 'purple', trend: '0%' },
    { label: 'Avg Rating', value: '4.8', icon: Star, color: 'amber', trend: '+0.2' },
  ]

  useEffect(() => {
    fetchVendorProducts()
  }, [])

  const fetchVendorProducts = async () => {
    setIsLoading(true)
    try {
      // In a real app, we'd fetch only products belonging to this vendor
      const res = await fetch('/api/products')
      const data = await res.json()
      setProducts(data.products || [])
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const menuItems = [
    { id: 'dashboard',  label: 'Dashboard',   icon: LayoutDashboard },
    { id: 'products',   label: 'My Products', icon: Package },
    { id: 'orders',      label: 'Manage Orders',icon: ShoppingCart },
    { id: 'payments',    label: 'Payments',    icon: Wallet },
    { id: 'settings',   label: 'Store Settings',icon: Settings },
  ]

  return (
    <main className="min-h-screen flex flex-col bg-muted/50/50">
      <Navbar isAdmin={true} onToggleSidebar={() => setIsSidebarOpen(true)} />

      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Sidebar Overlay */}
        {isSidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-[40] md:hidden backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-[45] w-64 bg-card border-r border-gray-200 flex flex-col transition-transform duration-300 md:translate-x-0 md:static md:z-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">V</div>
              <div>
                <h1 className="text-sm font-bold text-foreground leading-none">Vendor Central</h1>
                <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-widest">Elite Tech Store</p>
              </div>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === item.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-muted-foreground hover:bg-muted/50'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 bg-muted/50 mt-auto border-t border-border">
             <div className="flex items-center gap-3 p-3 bg-card rounded-xl shadow-sm border border-border">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">ET</div>
                <div className="flex-1 min-w-0">
                   <p className="text-xs font-bold text-foreground truncate">Elite Tech Store</p>
                   <p className="text-[10px] text-green-500 font-bold uppercase">Verified Partner</p>
                </div>
             </div>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Store Overview</h2>
                  <p className="text-sm text-muted-foreground">Welcome back! Here's what's happening with your store today.</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-card border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-muted/50 transition-all">Download Report</button>
                  <button onClick={() => setActiveTab('products')} className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-100">Add Product</button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                 {stats.map((stat, i) => (
                   <div key={i} className="bg-card p-6 rounded-3xl border border-border shadow-sm hover:shadow-md transition-all group">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 group-hover:scale-110 transition-transform`}>
                           <stat.icon className="w-6 h-6" />
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${stat.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-muted/50 text-gray-600'}`}>{stat.trend}</span>
                      </div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                      <h3 className="text-2xl font-extrabold text-foreground mt-1">{stat.value}</h3>
                   </div>
                 ))}
              </div>

              {/* Recent Orders Mockup */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 <div className="lg:col-span-2 bg-card p-8 rounded-[2rem] border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                       <h3 className="text-lg font-bold text-foreground">Recent Customer Orders</h3>
                       <button className="text-xs font-bold text-blue-600 hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                           <tr className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                              <th className="pb-4">Order ID</th>
                              <th className="pb-4">Customer</th>
                              <th className="pb-4">Amount</th>
                              <th className="pb-4">Status</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                           {[1, 2, 3, 4].map((_, i) => (
                             <tr key={i} className="group">
                                <td className="py-4 text-sm font-bold text-foreground">#ORD-281{i}</td>
                                <td className="py-4">
                                   <p className="text-sm font-bold text-gray-700">Customer {i+1}</p>
                                   <p className="text-[10px] text-gray-400">2 items</p>
                                </td>
                                <td className="py-4 text-sm font-bold text-blue-600">Rs. {(15000 * (i+1)).toLocaleString()}</td>
                                <td className="py-4">
                                   <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-amber-50 text-amber-600">Processing</span>
                                </td>
                             </tr>
                           ))}
                        </tbody>
                      </table>
                    </div>
                 </div>
                 <div className="bg-card p-8 rounded-[2rem] border border-border shadow-sm flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2">Performance Goal</h3>
                      <p className="text-xs text-gray-400">You have reached 85% of your monthly sales target.</p>
                      <div className="mt-8 relative h-32 w-32 mx-auto">
                         <svg className="w-full h-full" viewBox="0 0 100 100">
                            <circle className="text-gray-100 stroke-current" strokeWidth="10" fill="transparent" r="40" cx="50" cy="50" />
                            <circle className="text-blue-600 stroke-current" strokeWidth="10" strokeDasharray="251.2" strokeDashoffset="37.68" fill="transparent" r="40" cx="50" cy="50" strokeLinecap="round" />
                         </svg>
                         <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-2xl font-bold text-foreground">85%</span>
                         </div>
                      </div>
                    </div>
                    <button className="w-full py-3 bg-muted/50 text-foreground rounded-xl text-xs font-bold mt-8 border border-border hover:bg-gray-100 transition-all">View Details</button>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Product Portfolio</h2>
                  <p className="text-sm text-muted-foreground">Manage your store's items and inventory.</p>
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-2xl hover:bg-gray-800 shadow-xl shadow-gray-200 transition-all font-bold text-sm"
                >
                  <Plus className="w-5 h-5" />
                  List New Product
                </button>
              </div>

              {/* Product List Wrapper */}
              <div className="bg-card rounded-[2rem] border border-border shadow-sm overflow-hidden min-h-[400px]">
                <div className="p-6 border-b border-gray-50 bg-muted/50/30 flex flex-wrap gap-4 items-center justify-between">
                   <div className="relative w-full md:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type="text" placeholder="Search my items..." className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-blue-50 outline-none" />
                   </div>
                   <div className="flex gap-2">
                      <button className="p-2 border border-gray-200 rounded-lg text-gray-400 hover:text-blue-600 transition-colors"><Filter className="w-4 h-4" /></button>
                      <button className="p-2 border border-gray-200 rounded-lg text-gray-400 hover:text-blue-600 transition-colors"><MoreVertical className="w-4 h-4" /></button>
                   </div>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                     <thead className="bg-card border-b border-gray-50">
                        <tr className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                           <th className="px-8 py-4">Item Details</th>
                           <th className="px-8 py-4">Financials</th>
                           <th className="px-8 py-4">Inventory</th>
                           <th className="px-8 py-4">Status</th>
                           <th className="px-8 py-4">Actions</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-50">
                        {products.map((p) => (
                           <tr key={p.id} className="hover:bg-muted/50/30 transition-colors group">
                              <td className="px-8 py-4">
                                 <div className="flex items-center gap-4">
                                    <img src={p.image_url || 'https://via.placeholder.com/100'} alt={p.name} className="w-12 h-12 object-contain rounded-xl bg-muted/50 p-1" />
                                    <div>
                                       <p className="text-sm font-bold text-foreground line-clamp-1">{p.name}</p>
                                       <p className="text-[10px] text-blue-600 font-bold uppercase">{p.category_id}</p>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-8 py-4">
                                 <p className="text-sm font-bold text-foreground">Rs. {p.price.toLocaleString()}</p>
                                 <p className="text-[10px] text-green-500 font-bold">Earnings: Rs. {(p.price * 0.95).toLocaleString()}</p>
                              </td>
                              <td className="px-8 py-4">
                                 <span className="text-sm font-bold text-gray-700">{p.stock} Units</span>
                              </td>
                              <td className="px-8 py-4">
                                 <span className="px-2 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded-lg border border-green-100 flex items-center gap-1 w-fit">
                                    <CheckCircle className="w-2.5 h-2.5" /> Published
                                 </span>
                              </td>
                              <td className="px-8 py-4">
                                 <div className="flex gap-2">
                                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-primary/10 rounded-lg transition-all"><Edit2 className="w-4 h-4" /></button>
                                    <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"><Trash2 className="w-4 h-4" /></button>
                                 </div>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                   </table>
                </div>
              </div>
            </div>
          )}

          {/* Payments & Orders Placeholders */}
          {['orders', 'payments', 'settings'].includes(activeTab) && (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <div className="w-24 h-24 bg-primary/10 text-blue-600 rounded-[2rem] flex items-center justify-center mb-8 rotate-3 shadow-inner">
                 {(() => {
                   const item = menuItems.find(m => m.id === activeTab)!
                   const Icon = item.icon
                   return <Icon className="w-12 h-12" />
                 })()}
              </div>
              <h2 className="text-2xl font-bold text-foreground capitalize">{activeTab} Interface</h2>
              <p className="text-sm text-muted-foreground max-w-sm mt-2">Manage your {activeTab} data efficiently. We are currently syncing live data for your store.</p>
              <button className="mt-8 px-10 py-3.5 bg-gray-900 text-white rounded-2xl font-bold text-sm shadow-2xl shadow-gray-200 hover:scale-105 transition-all">Launch {activeTab} Console</button>
            </div>
          )}

        </div>
      </div>

      <Footer />
    </main>
  )
}
