'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ShoppingCart, Search, Menu, X, User, LogOut } from 'lucide-react'

export function Navbar({ 
  isAdmin = false, 
  onToggleSidebar 
}: { 
  isAdmin?: boolean
  onToggleSidebar?: () => void 
}) {
  const [cartCount, setCartCount] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const router = useRouter()

  const mainCategories = [
    { name: 'Mobile Phones', slug: 'mobile-phones' },
    { name: 'Laptops', slug: 'laptops' },
    { name: 'Earbuds', slug: 'earbuds' },
    { name: 'Tablets', slug: 'tablets' },
    { name: 'Speakers', slug: 'speakers' },
    { name: 'Smartwatches', slug: 'smartwatches' },
    { name: 'PC Build', slug: 'pc-build' },
    { name: 'PC Components', slug: 'pc-components' },
    { name: 'Monitor', slug: 'monitor' },
  ]

  useEffect(() => {
    const fetchCartCount = async () => {
      try {
        const response = await fetch('/api/cart')
        const data = await response.json()
        const total = data.items?.reduce((sum: number, item: any) => sum + item.quantity, 0) || 0
        setCartCount(total)
      } catch (error) {
        console.error('Error fetching cart count:', error)
      }
    }

    fetchCartCount()

    // Poll for cart changes every 5 seconds
    const interval = setInterval(fetchCartCount, 5000)

    return () => {
      clearInterval(interval)
    }
  }, [])

  return (
    <>
      {/* Top Header */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo & Toggle */}
            <div className="flex items-center gap-3">
              {isAdmin && onToggleSidebar && (
                <button 
                  onClick={onToggleSidebar}
                  className="md:hidden p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <Menu className="w-5 h-5" />
                </button>
              )}
              <Link href="/" className="flex items-center gap-2 flex-shrink-0">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <span className="font-bold text-xl text-gray-900">Trending Mobile Hub</span>
              </Link>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              {!isAdmin && (
                <>
                  <div className="relative hidden lg:flex">
                    <input
                      type="text"
                      placeholder="Search products..."
                      className="px-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:bg-white focus:border focus:border-blue-400 w-64"
                    />
                    <Search className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
                  </div>

                  <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg transition">
                    <ShoppingCart className="w-5 h-5 text-gray-600" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                        {cartCount > 99 ? '99+' : cartCount}
                      </span>
                    )}
                  </Link>

                  <div 
                    className="relative group"
                    onMouseEnter={() => setIsProfileOpen(true)}
                    onMouseLeave={() => setIsProfileOpen(false)}
                  >
                    <Link href="/account" className="p-2 hover:bg-gray-100 rounded-lg transition block">
                      <User className="w-5 h-5 text-gray-600" />
                    </Link>

                    {isProfileOpen && (
                      <div className="absolute right-0 top-full pt-2 w-48 z-50">
                        <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2 overflow-hidden ring-1 ring-black ring-opacity-5">
                          <Link 
                            href="/account" 
                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <User className="w-4 h-4" />
                            My Account
                          </Link>
                          <div className="h-px bg-gray-50 my-1" />
                          <button 
                            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left"
                            onClick={() => {
                              setIsProfileOpen(false)
                              // Add actual logout logic if available
                            }}
                          >
                            <LogOut className="w-4 h-4" />
                            Logout
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Mobile Menu Button - Shown only if not admin or if admin has mobile items */}
              {!isAdmin && (
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  {isOpen ? (
                    <X className="w-5 h-5 text-gray-600" />
                  ) : (
                    <Menu className="w-5 h-5 text-gray-600" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Category Navigation Bar */}
      {!isAdmin && (
        <div className="sticky top-16 z-40 bg-gradient-to-r from-blue-600 to-blue-700 shadow-md hidden lg:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-12">
              {/* Categories Button */}
              <button className="flex items-center gap-1 px-4 py-2 text-white hover:bg-blue-700 rounded-lg transition mr-2 flex-shrink-0">
                <Menu className="w-4 h-4" />
                <span className="text-sm font-medium hidden sm:inline">All Categories</span>
              </button>

              {/* Category Links */}
              <div className="hidden lg:flex items-center gap-1 overflow-x-auto flex-1">
                {mainCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/${cat.slug}`}
                    className="px-3 py-2 text-white text-sm font-medium hover:bg-blue-700 rounded transition whitespace-nowrap"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              {/* Promotional Banner */}
              <div className="ml-auto bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg hidden md:block flex-shrink-0">
                <span className="text-xs sm:text-sm font-bold">DEALS & OFFERS</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Category Menu */}
      {!isAdmin && isOpen && (
        <div className="lg:hidden bg-blue-600 text-white shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
            {/* Mobile Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-3 bg-blue-700/50 border border-blue-500 rounded-xl text-white placeholder:text-blue-200 focus:outline-none focus:bg-blue-800 transition-all"
              />
              <Search className="absolute right-4 top-3.5 w-5 h-5 text-blue-200" />
            </div>

            <div className="space-y-1">
              <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest ml-4 mb-2">Categories</p>
              {mainCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="block px-4 py-2 hover:bg-blue-700 rounded text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
