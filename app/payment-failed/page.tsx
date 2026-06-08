'use client'

import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { XCircle } from 'lucide-react'

export default function PaymentFailedPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4">
        <div className="bg-white rounded-lg p-8 md:p-12 text-center max-w-md w-full">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Payment Failed
          </h1>

          <p className="text-gray-600 mb-8">
            Unfortunately, your payment could not be processed. Please try again or choose a different payment method.
          </p>

          <div className="space-y-3">
            <Link
              href="/checkout"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors block"
            >
              Try Again
            </Link>

            <Link
              href="/cart"
              className="w-full border border-gray-300 text-gray-900 py-3 rounded-lg font-bold hover:bg-gray-50 transition-colors block"
            >
              Back to Cart
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
