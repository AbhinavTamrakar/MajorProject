'use client'

import { useEffect, useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Product, Review } from '@/lib/types'
import { ShoppingCart, Star, Heart, Share2, ArrowLeft, Check, Truck, Shield, RefreshCw } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ProductDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const resolvedParams = use(params)
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [activeTab, setActiveTab] = useState<'description' | 'specs'>('specs')
  const [selectedColor, setSelectedColor] = useState('')
  const [currentImage, setCurrentImage] = useState('')
  const router = useRouter()

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true)
      try {
        // Fetch product from API
        const response = await fetch('/api/products')
        const data = await response.json()
        const foundProduct = data.products?.find((p: Product) => p.id === resolvedParams.id)

        if (foundProduct) {
          setProduct(foundProduct)

          // Set initial image and color from color variants (stored in specs)
          const colorVariants = foundProduct.specs?.color_variants as Array<{
            color: string
            name: string
            image_url: string
          }> || []

          if (colorVariants.length > 0) {
            setSelectedColor(colorVariants[0].color)
            setCurrentImage(colorVariants[0].image_url)
          } else {
            setCurrentImage(foundProduct.image_url || '')
          }

          // Fetch related products (same category)
          const relatedResponse = await fetch(`/api/products?category=${foundProduct.category_id}&limit=4`)
          const relatedData = await relatedResponse.json()
          setRelatedProducts((relatedData.products || []).filter((p: Product) => p.id !== foundProduct.id))
        }
      } catch (error) {
        console.error('Error fetching product:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProduct()
  }, [resolvedParams.id])

  const handleAddToCart = async () => {
    setIsAddingToCart(true)
    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: product?.id,
          quantity
        })
      })

      if (response.ok) {
        alert('Added to cart!')
        setQuantity(1)
      }
    } catch (error) {
      console.error('Error adding to cart:', error)
    } finally {
      setIsAddingToCart(false)
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-600">Loading product...</p>
        </div>
        <Footer />
      </main>
    )
  }

  if (!product) {
    return (
      <main className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center">
          <p className="text-gray-600 text-lg mb-4">Product not found</p>
          <Link href="/products" className="text-blue-600 hover:text-blue-700 font-medium">
            Back to products
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const price = product.discount_price || product.price
  const discountPercent = product.discount_price
    ? Math.round(((Number(product.price) - Number(product.discount_price)) / Number(product.price)) * 100)
    : 0

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length)
    : Number(product.rating) || 0

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto w-full px-4 py-8 flex-1">
        <Link href="/products" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="bg-white rounded-lg p-8 flex items-center justify-center shadow-sm">
            {currentImage || product.image_url ? (
              <Image
                src={currentImage || product.image_url || ''}
                alt={product.name}
                width={500}
                height={500}
                className="object-contain max-w-full max-h-[500px]"
              />
            ) : (
              <div className="w-full h-[500px] bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-400 text-lg">No Image</span>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.round(avgRating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600 text-sm">({reviews.length} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl font-bold text-gray-900">
                  Rs. {Number(price).toLocaleString()}
                </span>
                {product.discount_price && (
                  <>
                    <span className="text-xl text-gray-400 line-through">
                      Rs. {Number(product.price).toLocaleString()}
                    </span>
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      -{discountPercent}%
                    </span>
                  </>
                )}
              </div>
              <p className="text-green-600 text-sm font-medium">In Stock</p>
            </div>

            {/* Color Selection */}
            {(() => {
              const colorVariants = Array.isArray(product.specs?.color_variants)
                ? (product.specs.color_variants as Array<{
                    color: string
                    name: string
                    image_url: string
                  }>)
                : []
              return colorVariants.length > 0 ? (
                <div>
                  <span className="text-gray-700 font-medium block mb-3">Color:</span>
                  <div className="flex gap-3">
                    {colorVariants.map((variant) => (
                      <button
                        key={variant.color}
                        onClick={() => {
                          setSelectedColor(variant.color)
                          setCurrentImage(variant.image_url)
                        }}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          selectedColor === variant.color
                            ? 'border-blue-600 ring-2 ring-blue-200'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                        style={{ backgroundColor: variant.color }}
                        title={variant.name}
                      />
                    ))}
                  </div>
                </div>
              ) : null
            })()}


            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    −
                  </button>
                  <span className="px-6 py-3 text-lg font-medium min-w-[60px] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={Number(product.stock) === 0 || isAddingToCart}
                className={`w-full py-4 px-6 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-colors ${
                  Number(product.stock) === 0
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : isAddingToCart
                    ? 'bg-blue-400 text-white'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <ShoppingCart className="w-6 h-6" />
                {isAddingToCart ? 'Adding...' : 'Add to Cart'}
              </button>

              <div className="flex gap-4">
                <button className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 flex items-center justify-center gap-2 transition-colors">
                  <Heart className="w-5 h-5" />
                  Wishlist
                </button>
                <button className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 flex items-center justify-center gap-2 transition-colors">
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-white rounded-lg shadow-sm mb-12">
          <div className="border-b border-gray-200">
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab('specs')}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === 'specs'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Specifications
              </button>
              <button
                onClick={() => setActiveTab('description')}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === 'description'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Description
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'specs' && (
              <div>
                {product.specs && Object.keys(product.specs).length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex justify-between py-4 px-4 bg-gradient-to-r from-blue-50 to-transparent rounded-lg border-l-4 border-blue-600 hover:from-blue-100 transition-colors"
                      >
                        <span className="text-gray-700 font-semibold capitalize">{key}</span>
                        <span className="text-gray-900 font-medium">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">No specifications available.</p>
                )}
              </div>
            )}

            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
