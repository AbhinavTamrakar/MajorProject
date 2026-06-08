'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { User, Package, MapPin, Settings, LogOut, ChevronRight, ShoppingBag } from 'lucide-react'

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState('profile')

  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+977 9812345678',
    address: 'Kathmandu, Nepal',
    joinedDate: 'Jan 15, 2024'
  }

  const orders = [
    {
      id: 'ORD-7721',
      date: 'June 05, 2026',
      total: 125000,
      status: 'Delivered',
      items: [
        { name: 'Samsung Galaxy S24 Ultra', price: 125000, quantity: 1, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=200' }
      ]
    },
    {
      id: 'ORD-6542',
      date: 'May 20, 2026',
      total: 4500,
      status: 'Processing',
      items: [
        { name: 'Wireless Earbuds Pro', price: 4500, quantity: 1, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=200' }
      ]
    }
  ]

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'orders', label: 'Order History', icon: Package },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-muted/50">
      <Navbar />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64">
            <div className="bg-card p-6 rounded-2xl shadow-sm border border-border mb-6 hidden md:block">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h2 className="font-bold text-foreground">{user.name}</h2>
                  <p className="text-xs text-muted-foreground">Member since {user.joinedDate}</p>
                </div>
              </div>
              <div className="h-px bg-gray-100 my-4" />
              <button className="flex items-center gap-3 w-full p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium">
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>

            <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-6 md:px-4 py-3 rounded-xl transition-all text-sm font-bold whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                      : 'text-gray-600 bg-card md:bg-transparent hover:bg-card hover:shadow-sm'
                  }`}
                >
                  <tab.icon className="w-5 h-5 flex-shrink-0" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Content Area */}
          <div className="flex-1">
            <div className="bg-card rounded-2xl shadow-sm border border-border min-h-[500px] overflow-hidden">
              
              {activeTab === 'profile' && (
                <div className="p-8">
                  <h1 className="text-2xl font-bold text-foreground mb-8">Personal Information</h1>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Full Name</label>
                      <p className="text-foreground font-medium py-2 border-b border-border">{user.name}</p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Email Address</label>
                      <p className="text-foreground font-medium py-2 border-b border-border">{user.email}</p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Phone Number</label>
                      <p className="text-foreground font-medium py-2 border-b border-border">{user.phone}</p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Primary Address</label>
                      <p className="text-foreground font-medium py-2 border-b border-border">{user.address}</p>
                    </div>
                  </div>
                  <button className="mt-10 px-6 py-2.5 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-sm font-medium">
                    Edit Profile
                  </button>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="p-8">
                  <h1 className="text-2xl font-bold text-foreground mb-8">Order History</h1>
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-border rounded-xl overflow-hidden hover:border-blue-200 transition-colors group">
                        <div className="bg-muted/50 px-6 py-4 flex flex-wrap justify-between items-center gap-4">
                          <div className="flex gap-8">
                            <div>
                              <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Order ID</p>
                              <p className="text-sm font-bold text-foreground">{order.id}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Date Placed</p>
                              <p className="text-sm font-medium text-foreground">{order.date}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Total Amount</p>
                              <p className="text-sm font-bold text-blue-600">Rs. {order.total.toLocaleString()}</p>
                            </div>
                          </div>
                          <div>
                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                              order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <div className="p-6">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex gap-4">
                              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                              <div className="flex-1">
                                <h3 className="font-bold text-foreground group-hover:text-blue-600 transition-colors">{item.name}</h3>
                                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                <p className="text-sm font-bold text-foreground mt-1">Rs. {item.price.toLocaleString()}</p>
                              </div>
                              <button className="self-center flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700">
                                View Product
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="px-6 py-3 border-t border-gray-50 flex justify-end">
                          <button className="text-sm font-bold text-gray-600 hover:text-blue-600">Download Invoice</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'addresses' && (
                <div className="p-8">
                  <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-foreground">My Addresses</h1>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-bold">
                      Add New Address
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 border-2 border-blue-100 bg-primary/10/30 rounded-2xl relative">
                      <span className="absolute top-4 right-4 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">DEFAULT</span>
                      <h3 className="font-bold text-foreground mb-2">Home</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {user.name}<br />
                        Kathmandu-16, Sorakhutte<br />
                        Bagmati Province, Nepal<br />
                        Phone: {user.phone}
                      </p>
                      <div className="mt-4 flex gap-4">
                        <button className="text-sm font-bold text-blue-600 hover:underline">Edit</button>
                        <button className="text-sm font-bold text-red-600 hover:underline">Remove</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="p-8">
                  <h1 className="text-2xl font-bold text-foreground mb-8">Account Settings</h1>
                  <div className="space-y-6 max-w-md">
                    <div className="space-y-4">
                      <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Security</h2>
                      <button className="w-full flex justify-between items-center p-4 border border-border rounded-xl hover:bg-muted/50 transition-colors">
                        <span className="text-sm font-medium text-gray-700">Change Password</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </button>
                      <button className="w-full flex justify-between items-center p-4 border border-border rounded-xl hover:bg-muted/50 transition-colors">
                        <span className="text-sm font-medium text-gray-700">Two-Factor Authentication</span>
                        <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">OFF</span>
                      </button>
                    </div>
                    <div className="space-y-4 pt-6">
                      <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Preferences</h2>
                      <div className="flex items-center justify-between p-4 border border-border rounded-xl">
                        <span className="text-sm font-medium text-gray-700">Email Notifications</span>
                        <div className="w-10 h-6 bg-blue-600 rounded-full relative">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-card rounded-full shadow-sm" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
