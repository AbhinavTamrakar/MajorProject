// Types for the e-commerce application
export interface Product {
  id: string
  name: string
  description: string
  price: number
  discount_price?: number
  category_id: string
  image_url?: string
  stock: number
  rating: number
  specs?: Record<string, any>
  color_variants?: Array<{
    color: string
    name: string
    image_url: string
  }>
  vendor_id?: string
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  description?: string
  image_url?: string
  slug: string
  created_at: string
  updated_at: string
}

export interface CartItem {
  id: string
  user_id: string
  product_id: string
  quantity: number
  product?: Product
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string
  order_number: string
  total_amount: number
  payment_method: string
  payment_status: string
  order_status: string
  shipping_address: string
  city: string
  postal_code: string
  phone: string
  pidx?: string
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  created_at: string
}

export interface UserProfile {
  id: string
  first_name?: string
  last_name?: string
  email: string
  phone?: string
  address?: string
  city?: string
  postal_code?: string
  country?: string
  is_admin: boolean
  created_at: string
  updated_at: string
}

export interface Review {
  id: string
  product_id: string
  user_id: string
  rating: number
  comment?: string
  created_at: string
  updated_at: string
}
export interface VendorProfile {
  id: string
  user_id: string
  store_name: string
  description?: string
  contact_email: string
  contact_phone: string
  address: string
  logo_url?: string
  banner_url?: string
  status: 'pending' | 'approved' | 'suspended'
  created_at: string
  updated_at: string
}
