'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Product, Category } from '@/lib/types'
import { ChevronDown } from 'lucide-react'

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [priceRange, setPriceRange] = useState([0, 100000])
  const [sortBy, setSortBy] = useState('newest')

  const itemsPerPage = 12

  useEffect(() => {
    // Use hardcoded categories
    setCategories([
      { id: '1', name: 'Mobile Phones', slug: 'mobile-phones', image_url: undefined, created_at: '', updated_at: '' },
      { id: '2', name: 'Laptops', slug: 'laptops', image_url: undefined, created_at: '', updated_at: '' },
      { id: '3', name: 'Earbuds', slug: 'earbuds', image_url: undefined, created_at: '', updated_at: '' },
      { id: '4', name: 'Tablets', slug: 'tablets', image_url: undefined, created_at: '', updated_at: '' },
      { id: '5', name: 'Speakers', slug: 'speakers', image_url: undefined, created_at: '', updated_at: '' },
      { id: '6', name: 'Smartwatches', slug: 'smartwatches', image_url: undefined, created_at: '', updated_at: '' },
      { id: '7', name: 'PC Build', slug: 'pc-build', image_url: undefined, created_at: '', updated_at: '' },
      { id: '8', name: 'PC Components', slug: 'pc-components', image_url: undefined, created_at: '', updated_at: '' },
      { id: '9', name: 'Monitor', slug: 'monitor', image_url: undefined, created_at: '', updated_at: '' },
    ])
  }, [])

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true)
      try {
        let query = `/api/products?limit=${itemsPerPage}&page=${page}`

        if (selectedCategory) {
          query += `&category=${selectedCategory}`
        }

        if (searchQuery) {
          query += `&search=${encodeURIComponent(searchQuery)}`
        }

        const response = await fetch(query)
        const data = await response.json()

        let filteredProducts = data.products || []

        // Filter by price
        filteredProducts = filteredProducts.filter((p: Product) => {
          const price = p.discount_price || p.price
          return price >= priceRange[0] && price <= priceRange[1]
        })

        // Sort
        if (sortBy === 'price-low') {
          filteredProducts.sort((a: Product, b: Product) => {
            const aPrice = a.discount_price || a.price
            const bPrice = b.discount_price || b.price
            return aPrice - bPrice
          })
        } else if (sortBy === 'price-high') {
          filteredProducts.sort((a: Product, b: Product) => {
            const aPrice = a.discount_price || a.price
            const bPrice = b.discount_price || b.price
            return bPrice - aPrice
          })
        } else if (sortBy === 'rating') {
          filteredProducts.sort((a: Product, b: Product) => b.rating - a.rating)
        }

        setProducts(filteredProducts)
        setTotal(data.total || 0)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [page, selectedCategory, searchQuery, priceRange, sortBy])

  const totalPages = Math.ceil(total / itemsPerPage)

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto w-full px-4 py-8 flex-1">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Products</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-900 mb-2">
                  Search
                </label>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setPage(1)
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Categories */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Categories
                </label>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setSelectedCategory('')
                      setPage(1)
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition ${
                      selectedCategory === ''
                        ? 'bg-blue-100 text-blue-600 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.slug)
                        setPage(1)
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg transition ${
                        selectedCategory === category.slug
                          ? 'bg-blue-100 text-blue-600 font-medium'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Price Range
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="200000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex gap-2 text-sm">
                    <span className="text-gray-600">Rs. {priceRange[0].toLocaleString()}</span>
                    <span>-</span>
                    <span className="text-gray-600">Rs. {priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="bg-gray-200 rounded-lg h-80 animate-pulse" />
                ))}
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                    >
                      Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`px-4 py-2 rounded-lg ${
                          page === p
                            ? 'bg-blue-600 text-white'
                            : 'border border-gray-300 hover:bg-gray-100'
                        }`}
                      >
                        {p}
                      </button>
                    ))}

                    <button
                      onClick={() => setPage(Math.min(totalPages, page + 1))}
                      disabled={page === totalPages}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No products found.</p>
                <p className="text-gray-500">Try adjusting your filters or search query.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
