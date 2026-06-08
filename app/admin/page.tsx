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
  Search, Filter, MoreVertical, CheckCircle, Clock, AlertCircle, Menu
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
type ImgMode = 'upload' | 'url'

const emptyForm = {
  name: '',
  description: '',
  price: '',
  discount_price: '',
  category_id: '',
  image_url: '',
  stock: '0',
  rating: '5',
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  
  // Data states
  const [products, setProducts]           = useState<Product[]>([])
  const [categories, setCategories]       = useState<Category[]>([])
  const [isLoading, setIsLoading]         = useState(true)
  
  // Product Form states
  const [showForm, setShowForm]           = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [saving, setSaving]               = useState(false)
  const [form, setForm]                   = useState(emptyForm)
  const [specRows, setSpecRows]           = useState<SpecRow[]>([])
  const [imgMode, setImgMode]             = useState<ImgMode>('upload')
  const [filePreview, setFilePreview]     = useState<string | null>(null)
  const [fileObj, setFileObj]             = useState<File | null>(null)
  const [dragging, setDragging]           = useState(false)
  const fileRef                           = useRef<HTMLInputElement>(null)

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const [pRes, cRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/categories'),
      ])
      const pData = await pRes.json()
      const cData = await cRes.json()
      setProducts(pData.products || [])
      setCategories(cData.categories || [])
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  // ── helpers ──────────────────────────────────────────────────
  const field = (key: keyof typeof emptyForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm(f => ({ ...f, [key]: e.target.value }))

  const handleFile = (file: File | null) => {
    if (!file) return
    setFileObj(file)
    const reader = new FileReader()
    reader.onload = e => setFilePreview(e.target?.result as string)
    reader.readAsDataURL(file)
  }

  const addSpec = () =>
    setSpecRows(r => [...r, { id: Date.now(), key: '', value: '' }])

  const updateSpec = (id: number, fld: 'key' | 'value', val: string) =>
    setSpecRows(r => r.map(s => s.id === id ? { ...s, [fld]: val } : s))

  const removeSpec = (id: number) =>
    setSpecRows(r => r.filter(s => s.id !== id))

  const specsObject = () => {
    const obj: Record<string, string> = {}
    specRows.forEach(({ key, value }) => { if (key.trim()) obj[key.trim()] = value.trim() })
    return obj
  }

  const openAdd = () => {
    setEditingProduct(null)
    setForm(emptyForm)
    setSpecRows([])
    setImgMode('upload')
    setFilePreview(null)
    setFileObj(null)
    setShowForm(true)
  }

  const openEdit = (product: Product) => {
    setEditingProduct(product)
    setForm({
      name:           product.name,
      description:    product.description,
      price:          String(product.price),
      discount_price: product.discount_price ? String(product.discount_price) : '',
      category_id:    product.category_id,
      image_url:      product.image_url || '',
      stock:          String(product.stock),
      rating:         String(product.rating),
    })
    const existingSpecs = product.specs
      ? Object.entries(product.specs).map(([key, value], i) => ({
          id: i, key, value: String(value),
        }))
      : []
    setSpecRows(existingSpecs)
    setImgMode(product.image_url ? 'url' : 'upload')
    setFilePreview(null)
    setFileObj(null)
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingProduct(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      let finalImageUrl = form.image_url
      if (imgMode === 'upload' && fileObj) {
        const formData = new FormData()
        formData.append('file', fileObj)
        const uploadRes = await fetch('/api/admin/upload', {
          method: 'POST',
          body: formData,
        })
        if (uploadRes.ok) {
          const uploadData = await uploadRes.json()
          finalImageUrl = uploadData.url
        }
      }

      const payload = {
        name:           form.name,
        description:    form.description,
        price:          parseFloat(form.price),
        discount_price: form.discount_price ? parseFloat(form.discount_price) : null,
        category_id:    form.category_id,
        image_url:      finalImageUrl || null,
        stock:          parseInt(form.stock) || 0,
        rating:         parseFloat(form.rating) || 5,
        specs:          specsObject(),
      }

      const url    = editingProduct ? `/api/admin/products/${editingProduct.id}` : '/api/admin/products'
      const method = editingProduct ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        closeForm()
        fetchData()
      }
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
      if (res.ok) fetchData()
    } catch (err) {
      console.error(err)
    }
  }

  // ── Sidebar Tabs ──
  const menuItems = [
    { id: 'dashboard',  label: 'Dashboard',   icon: LayoutDashboard },
    { id: 'products',   label: 'Products',    icon: Package },
    { id: 'categories', label: 'Categories',  icon: Tag },
    { id: 'vendors',    label: 'Vendors',     icon: Store },
    { id: 'users',      label: 'Users',       icon: Users },
    { id: 'payment',    label: 'Payment',      icon: CreditCard },
    { id: 'settings',   label: 'Settings',    icon: Settings },
  ]

  return (
    <main className="min-h-screen flex flex-col bg-muted/50">
      <Navbar isAdmin={true} onToggleSidebar={() => setIsSidebarOpen(true)} />

      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-[40] md:hidden backdrop-blur-sm"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-[45] w-64 bg-card border-r border-gray-200 flex flex-col transition-transform duration-300 md:translate-x-0 md:static md:z-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="p-6 flex items-center justify-between">
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Activity className="w-6 h-6 text-blue-600" />
              Admin Panel
            </h1>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-1.1 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id)
                  setIsSidebarOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === item.id 
                  ? 'bg-blue-50 text-blue-600 shadow-sm' 
                  : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-blue-600' : 'text-gray-400'}`} />
                {item.label}
              </button>
            ))}
          </nav>
          <div className="p-4 mt-auto">
            <div className="bg-blue-600 rounded-2xl p-4 text-white">
              <p className="text-xs font-medium opacity-80">Logged in as</p>
              <p className="font-bold text-sm">Super Admin</p>
              <button className="mt-3 w-full bg-card/20 hover:bg-card/30 py-2 rounded-lg text-xs font-bold transition-colors">
                Logout
              </button>
            </div>
          </div>
        </aside>

          {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-foreground">Dashboard Overview</h2>
                <div className="text-sm text-muted-foreground bg-card px-4 py-2 rounded-lg border border-border shadow-sm">
                  Last updated: June 08, 2026
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Revenue', value: 'Rs. 4,250,000', icon: DollarSign, trend: '+12.5%', color: 'blue' },
                  { label: 'Completed Orders', value: '1,284', icon: ShoppingCart, trend: '+3.2%', color: 'green' },
                  { label: 'Active Users', value: '45,210', icon: Users, trend: '+8.4%', color: 'purple' },
                  { label: 'Conversion Rate', value: '3.24%', icon: TrendingUp, trend: '-0.5%', color: 'amber' },
                ].map((stat, i) => (
                  <div key={i} className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className={`p-3 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                      <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                        stat.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                      }`}>
                        {stat.trend}
                      </span>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm font-medium text-gray-400">{stat.label}</p>
                      <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Activity / Charts Mockup */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-card p-8 rounded-2xl border border-border shadow-sm">
                    <h3 className="font-bold text-foreground mb-6">Recent Transactions</h3>
                    <div className="space-y-4">
                      {[1, 2, 3, 4, 5].map((_, i) => (
                        <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400">
                              {['JD', 'AS', 'MK', 'LR', 'BT'][i]}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-foreground">{['John Doe', 'Alice Smith', 'Mark Kan', 'Lee Roy', 'Ben Ten'][i]}</p>
                              <p className="text-xs text-gray-400">2 mins ago</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-foreground">Rs. {(45000 + i * 2000).toLocaleString()}</p>
                            <p className="text-[10px] text-green-500 font-bold uppercase">Success</p>
                          </div>
                        </div>
                      ))}
                    </div>
                </div>
                <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
                  <h3 className="font-bold text-foreground mb-6">Top Categories</h3>
                  <div className="space-y-6">
                    {['Mobile Phones', 'Laptops', 'Accessories', 'Audio'].map((cat, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-gray-600">{cat}</span>
                          <span className="font-bold text-foreground">{[85, 65, 45, 30][i]}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600" style={{ width: `${[85, 65, 45, 30][i]}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-foreground">Product Management</h2>
                <button
                  onClick={openAdd}
                  className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all font-bold text-sm"
                >
                  <Plus className="w-5 h-5" />
                  Add New Product
                </button>
              </div>

              {/* Filters */}
              <div className="bg-card p-4 rounded-2xl border border-border shadow-sm flex flex-wrap gap-4 items-center">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Search products..." className="w-full pl-10 pr-4 py-2 bg-muted border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-100" />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-muted text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-100">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
              </div>

              {/* Product Form - Reuse existing form logic but styled better */}
              {showForm && (
                <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
                  <div className="bg-card w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl p-8">
                    <div className="flex justify-between items-center mb-8">
                      <h3 className="text-2xl font-bold text-foreground">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                      <button onClick={closeForm} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-6 h-6 text-gray-400" />
                      </button>
                    </div>
                    {/* Simplified existing form... */}
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Product Name</label>
                              <input type="text" required value={form.name} onChange={field('name')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-100 outline-none" />
                            </div>
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                              <textarea rows={4} required value={form.description} onChange={field('description')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-100 outline-none resize-none" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-bold text-gray-700 mb-2">Price</label>
                                  <input type="number" required value={form.price} onChange={field('price')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-100 outline-none" />
                                </div>
                                <div>
                                  <label className="block text-sm font-bold text-gray-700 mb-2">Stock</label>
                                  <input type="number" required value={form.stock} onChange={field('stock')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-100 outline-none" />
                                </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-4">Category</label>
                                <div className="grid grid-cols-3 gap-2">
                                  {CATEGORY_OPTIONS.map((cat) => (
                                    <button key={cat.id} type="button" onClick={() => setForm(f => ({ ...f, category_id: cat.id }))} 
                                      className={`p-3 rounded-xl border text-[10px] font-bold flex flex-col items-center gap-1 transition-all ${form.category_id === cat.id ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-border text-gray-400'}`}>
                                      <cat.icon className="w-4 h-4" />
                                      {cat.label}
                                    </button>
                                  ))}
                                </div>
                            </div>
                            <div>
                               <label className="block text-sm font-bold text-gray-700 mb-2">Image URL</label>
                               <input type="url" value={form.image_url} onChange={field('image_url')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-100 outline-none" />
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-end gap-4 pt-6 border-t border-border">
                          <button type="button" onClick={closeForm} className="px-8 py-3 rounded-xl font-bold text-muted-foreground hover:bg-muted transition-colors">Cancel</button>
                          <button type="submit" disabled={saving} className="px-10 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">
                            {saving ? 'Saving...' : editingProduct ? 'Update Product' : 'Create Product'}
                          </button>
                        </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Product Table */}
              <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-muted/50 border-b border-border">
                      <tr>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-[10px]">Product / Category</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-[10px]">Price</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-[10px]">Stock</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-[10px]">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {products.map((p) => {
                         const cat = CATEGORY_OPTIONS.find(c => c.id === p.category_id)?.label || p.category_id
                         return (
                          <tr key={p.id} className="hover:bg-muted/50 transition-colors group">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-4">
                                <img src={p.image_url || 'https://via.placeholder.com/100'} alt={p.name} className="w-12 h-12 object-cover rounded-xl" />
                                <div className="min-w-[150px]">
                                  <p className="text-sm font-bold text-foreground mb-0.5">{p.name}</p>
                                  <p className="text-xs text-gray-400">{cat}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex flex-col whitespace-nowrap">
                                <span className="text-sm font-bold text-foreground">Rs. {p.price.toLocaleString()}</span>
                                {p.discount_price && <span className="text-[10px] text-gray-400 line-through">Rs. {p.discount_price.toLocaleString()}</span>}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${
                                p.stock > 10 ? 'bg-green-100 text-green-700' : p.stock > 0 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                              }`}>
                                {p.stock > 0 ? `${p.stock} In Stock` : 'Out of Stock'}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex gap-2">
                                <button onClick={() => openEdit(p)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                                <button onClick={() => handleDelete(p.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                              </div>
                            </td>
                          </tr>
                         )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vendors' && (
            <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Partner Vendors</h2>
                  <p className="text-sm text-muted-foreground">Manage seller accounts and their store statuses.</p>
                </div>
                <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all font-bold text-sm">
                  <Plus className="w-5 h-5" />
                  Invite New Vendor
                </button>
              </div>

              <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-muted/50 border-b border-border">
                      <tr>
                        <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Store</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Contact</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Products</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {[
                        { name: 'Elite Tech Store', email: 'v1@elite.com', status: 'approved', products: 24, phone: '984123...' },
                        { name: 'Nepal Gadgets', email: 'contact@nepalgadgets.np', status: 'pending', products: 0, phone: '986512...' },
                        { name: 'Authorized Apple Reseller', email: 'sales@apple.np', status: 'approved', products: 112, phone: '01-445...' },
                      ].map((v, i) => (
                        <tr key={i} className="hover:bg-muted/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold text-sm">
                                {v.name.charAt(0)}
                              </div>
                              <span className="text-sm font-bold text-foreground">{v.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-foreground font-medium">{v.email}</p>
                            <p className="text-[10px] text-gray-400">{v.phone}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
                              v.status === 'approved' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                            }`}>
                              {v.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm font-bold text-gray-700">
                             {v.products} Items
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-center gap-2">
                               <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                               <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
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

          {/* Placeholders for other tabs */}
          {['categories', 'users', 'payment', 'settings'].includes(activeTab) && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
               <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                  {menuItems.find(m => m.id === activeTab)?.icon && (() => {
                    const Icon = menuItems.find(m => m.id === activeTab)!.icon
                    return <Icon className="w-10 h-10" />
                  })()}
               </div>
               <h2 className="text-2xl font-bold text-foreground mb-2 capitalize">{activeTab} Management</h2>
               <p className="text-muted-foreground max-w-sm mb-8">This section allows you to manage your {activeTab}. The interface for this module is currently being optimized.</p>
               <button className="bg-gray-900 text-white px-8 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-gray-200">Initialize {activeTab} Wizard</button>
            </div>
          )}

        </div>
      </div>

      <Footer />
    </main>
  )
}
