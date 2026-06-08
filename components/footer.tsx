import Link from 'next/link'
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">About Trending Mobile Hub</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium electronics and gadgets marketplace offering the latest phones, laptops, tablets, and more at competitive prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/products" className="hover:text-white transition">Products</Link></li>
              <li><Link href="/deals" className="hover:text-white transition">Deals</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products?category=phones" className="hover:text-white transition">Mobile Phones</Link></li>
              <li><Link href="/products?category=laptops" className="hover:text-white transition">Laptops</Link></li>
              <li><Link href="/products?category=tablets" className="hover:text-white transition">Tablets</Link></li>
              <li><Link href="/products?category=accessories" className="hover:text-white transition">Accessories</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+977-1-5555555</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@trendingmobilehub.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Kathmandu, Nepal</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">
              &copy; 2024 Trending Mobile Hub. All rights reserved.
            </div>
            <div className="flex gap-4">
              <a href="#" className="p-2 hover:bg-gray-800 rounded-lg transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover:bg-gray-800 rounded-lg transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 hover:bg-gray-800 rounded-lg transition">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
