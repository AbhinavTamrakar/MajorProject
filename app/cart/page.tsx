'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartItem, Product } from '@/lib/types'
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const fetchCart = async () => {
      setIsLoading(true)
      try {
        const response = await fetch('/api/cart')
        if (response.ok) {
          const data = await response.json()
          setCartItems(data.items || [])
        }
      } catch (error) {
        console.error('Error fetching cart:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCart()
  }, [])

  const updateQuantity = async (cartItemId: string, newQuantity: number) => {
    if (newQuantity < 1) return

    setUpdatingId(cartItemId)
    try {
      const response = await fetch(`/api/cart?id=${cartItemId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQuantity })
      })

      if (response.ok) {
        setCartItems(cartItems.map(item =>
          item.id === cartItemId ? { ...item, quantity: newQuantity } : item
        ))
      }
    } catch (error) {
      console.error('Error updating quantity:', error)
    } finally {
      setUpdatingId(null)
    }
  }

  const removeItem = async (cartItemId: string) => {
    setUpdatingId(cartItemId)
    try {
      const response = await fetch(`/api/cart?id=${cartItemId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setCartItems(cartItems.filter(item => item.id !== cartItemId))
      }
    } catch (error) {
      console.error('Error removing item:', error)
    } finally {
      setUpdatingId(null)
    }
  }

  const subtotal = cartItems.reduce((sum, item) => {
    const product = item.product as Product | undefined
    if (!product) return sum
    const price = product.discount_price || product.price
    return sum + (price * item.quantity)
  }, 0)

  const shipping = subtotal > 10000 ? 0 : 300
  const tax = Math.round(subtotal * 0.13)
  const total = subtotal + shipping + tax

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto w-full px-4 py-8 flex-1">
        <div className="flex items-center gap-2 mb-8">
          <Link href="/products" className="flex items-center gap-1 text-blue-600 hover:text-blue-700">
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading cart...</p>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-gray-600 text-lg mb-4">Your cart is empty</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              <ArrowLeft className="w-4 h-4" />
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                {cartItems.map((item) => {
                  const product = item.product as Product | undefined
                  if (!product) return null

                  const price = product.discount_price || product.price
                  const itemTotal = price * item.quantity

                  return (
                    <div key={item.id} className="flex gap-4 p-6 border-b border-gray-200 last:border-b-0">
                      {/* Product Image */}
                      <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
                        {product.image_url ? (
                          <Image
                            src={product.image_url}
                            alt={product.name}
                            width={96}
                            height={96}
                            className="object-cover"
                          />
                        ) : (
                          <span className="text-gray-400">📦</span>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <Link
                          href={`/products/${product.id}`}
                          className="font-bold text-gray-900 hover:text-blue-600 mb-1 block"
                        >
                          {product.name}
                        </Link>
                        <p className="text-sm text-gray-600 mb-3">{product.description}</p>

                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 border border-gray-300 rounded-lg w-fit">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={updatingId === item.id || item.quantity === 1}
                              className="p-1 hover:bg-gray-100 disabled:opacity-50"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={updatingId === item.id}
                              className="p-1 hover:bg-gray-100 disabled:opacity-50"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeItem(item.id)}
                            disabled={updatingId === item.id}
                            className="text-red-600 hover:text-red-700 disabled:opacity-50"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-sm text-gray-600 mb-2">Rs. {price.toLocaleString()}</p>
                        <p className="font-bold text-gray-900">
                          Rs. {itemTotal.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900">Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="text-gray-900">
                      {shipping === 0 ? 'Free' : `Rs. ${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax (13%)</span>
                    <span className="text-gray-900">Rs. {tax.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="font-bold text-gray-900">Rs. {total.toLocaleString()}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors text-center block mb-3"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  href="/products"
                  className="w-full border border-gray-300 text-gray-900 py-3 rounded-lg font-bold hover:bg-gray-50 transition-colors text-center block"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
