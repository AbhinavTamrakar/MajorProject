'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Product, Category } from '@/lib/types'
import { ChevronRight, Zap, Truck, Shield } from 'lucide-react'

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        // Fetch products
        const response = await fetch('/api/products?limit=8&page=1')
        const productData = await response.json()
        setProducts(productData.products || [])

        // Use hardcoded categories for now
        setCategories([
          { id: '1', name: 'Mobile Phones', slug: 'mobile-phones', image_url: undefined, created_at: '', updated_at: '' },
          { id: '2', name: 'Laptops', slug: 'laptops', image_url: undefined, created_at: '', updated_at: '' },
          { id: '3', name: 'Earbuds', slug: 'earbuds', image_url: undefined, created_at: '', updated_at: '' },
          { id: '4', name: 'Tablets', slug: 'tablets', image_url: undefined, created_at: '', updated_at: '' },
          { id: '5', name: 'Speakers', slug: 'speakers', image_url: undefined, created_at: '', updated_at: '' },
          { id: '6', name: 'Smartwatches', slug: 'smartwatches', image_url: undefined, created_at: '', updated_at: '' },
        ])
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-pretty">
              Shop Latest Electronics & Gadgets
            </h1>
            <p className="text-lg text-blue-100 mb-8 text-pretty">
              Discover premium tech products at unbeatable prices. Fast delivery and secure payment options.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors"
            >
              Shop Now
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-b border-gray-200 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Truck className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Fast Delivery</h3>
                <p className="text-sm text-gray-600">Delivery across Nepal in 2-3 days</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Secure Payment</h3>
                <p className="text-sm text-gray-600">Esewa, Khalti & Cash on Delivery</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Best Prices</h3>
                <p className="text-sm text-gray-600">Competitive pricing with exclusive deals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Browse Categories</h2>
            <Link href="/products" className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/products?category=${category.slug}`}
                  className="bg-white rounded-lg p-4 text-center hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
                >
                  <div className="w-full h-24 bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                    {category.image_url ? (
                      <img src={category.image_url} alt={category.name} className="w-16 h-16 object-contain" />
                    ) : (
                      <span className="text-gray-400">📦</span>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm line-clamp-2">{category.name}</h3>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-4 flex-1">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
            <Link href="/products" className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-lg h-80 animate-pulse" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No products available yet.</p>
              <p className="text-gray-500">Check back soon for our latest electronics!</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
