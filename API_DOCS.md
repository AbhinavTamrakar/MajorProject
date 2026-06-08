# 🔌 API Documentation - Hukut E-Commerce Platform

## Base URL
```
http://localhost:3000/api
```

## Authentication
All endpoints require user authentication via Supabase session cookies (automatically handled by middleware).

---

## 📦 Products API

### Get All Products
```http
GET /api/products
```

**Query Parameters:**
- `limit` (number, default: 20) - Items per page
- `page` (number, default: 1) - Page number
- `category` (string, optional) - Filter by category slug
- `search` (string, optional) - Search by product name

**Example:**
```
GET /api/products?category=mobile-phones&limit=12&page=1&search=iphone
```

**Response:**
```json
{
  "products": [
    {
      "id": "uuid",
      "name": "iPhone 15 Pro",
      "description": "Latest iPhone",
      "price": 159999,
      "discount_price": 149999,
      "category_id": "uuid",
      "image_url": "https://...",
      "stock": 50,
      "rating": 4.5,
      "specs": {
        "storage": "256GB",
        "color": "Black"
      },
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 100,
  "page": 1,
  "limit": 12,
  "totalPages": 9
}
```

**Status Codes:**
- `200` - Success
- `400` - Invalid parameters
- `500` - Server error

---

### Create Product (Admin Only)
```http
POST /api/products
```

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "name": "iPhone 15 Pro",
  "description": "Latest iPhone model",
  "price": 159999,
  "discount_price": 149999,
  "category_id": "category-uuid",
  "image_url": "https://example.com/image.jpg",
  "stock": 50,
  "specs": {
    "storage": "256GB",
    "color": "Black",
    "processor": "A17 Pro"
  }
}
```

**Response:**
```json
{
  "id": "product-uuid",
  "name": "iPhone 15 Pro",
  "description": "Latest iPhone model",
  "price": 159999,
  "discount_price": 149999,
  "category_id": "category-uuid",
  "image_url": "https://example.com/image.jpg",
  "stock": 50,
  "rating": 0,
  "specs": {
    "storage": "256GB",
    "color": "Black",
    "processor": "A17 Pro"
  },
  "created_at": "2024-01-20T10:30:00Z",
  "updated_at": "2024-01-20T10:30:00Z"
}
```

**Status Codes:**
- `200` - Product created successfully
- `401` - Unauthorized
- `403` - User is not admin
- `500` - Server error

---

## 🛒 Cart API

### Get Cart
```http
GET /api/cart
```

**Response:**
```json
{
  "items": [
    {
      "id": "cart-item-uuid",
      "user_id": "user-uuid",
      "product_id": "product-uuid",
      "quantity": 2,
      "product": {
        "id": "product-uuid",
        "name": "iPhone 15 Pro",
        "price": 159999,
        "discount_price": 149999,
        "image_url": "https://..."
      },
      "created_at": "2024-01-20T10:00:00Z",
      "updated_at": "2024-01-20T10:00:00Z"
    }
  ]
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `500` - Server error

---

### Add to Cart
```http
POST /api/cart
```

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "product_id": "product-uuid",
  "quantity": 2
}
```

**Response:**
```json
{
  "id": "cart-item-uuid",
  "user_id": "user-uuid",
  "product_id": "product-uuid",
  "quantity": 2,
  "created_at": "2024-01-20T10:00:00Z",
  "updated_at": "2024-01-20T10:00:00Z"
}
```

**Status Codes:**
- `200` - Item added/updated successfully
- `400` - Invalid request
- `401` - Unauthorized
- `500` - Server error

---

### Update Cart Item Quantity
```http
PUT /api/cart-update?id=cart-item-uuid
```

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "quantity": 3
}
```

**Response:**
```json
{
  "id": "cart-item-uuid",
  "user_id": "user-uuid",
  "product_id": "product-uuid",
  "quantity": 3,
  "created_at": "2024-01-20T10:00:00Z",
  "updated_at": "2024-01-20T10:30:00Z"
}
```

**Status Codes:**
- `200` - Updated successfully
- `400` - Invalid quantity
- `401` - Unauthorized
- `500` - Server error

---

### Remove from Cart
```http
DELETE /api/cart?id=cart-item-uuid
```

**Response:**
```json
{
  "success": true
}
```

**Status Codes:**
- `200` - Item removed successfully
- `400` - Cart item ID required
- `401` - Unauthorized
- `500` - Server error

---

## 📋 Categories (Database Only)

Categories are managed through the admin panel. To fetch categories, query Supabase directly:

```javascript
const { data } = await supabase
  .from('categories')
  .select('*')
  .order('name')
```

---

## 🔐 Authentication API

### Sign Up
```http
POST /auth/sign-up
```
(Handled by Supabase Auth page - see `/auth/sign-up`)

### Login
```http
POST /auth/login
```
(Handled by Supabase Auth page - see `/auth/login`)

### Auth Callback
```http
GET /auth/callback?code=<auth_code>
```
(Automatically triggered by Supabase - handles token exchange)

---

## 📦 Orders (Database Only)

Orders are created through the checkout process and managed in the database:

**Tables:**
- `orders` - Order master records
- `order_items` - Individual items in orders

**Query Example:**
```javascript
const { data: orders } = await supabase
  .from('orders')
  .select('*')
  .eq('user_id', userId)
  .order('created_at', { ascending: false })
```

---

## ⭐ Reviews (Database Only)

Reviews are managed through the product detail page UI:

```javascript
// Create review
await supabase
  .from('reviews')
  .insert({
    product_id: productId,
    user_id: userId,
    rating: 5,
    comment: "Great product!"
  })

// Get reviews
const { data: reviews } = await supabase
  .from('reviews')
  .select('*')
  .eq('product_id', productId)
  .order('created_at', { ascending: false })
```

---

## 🚨 Error Responses

All endpoints return errors in this format:

```json
{
  "error": "Error message describing what went wrong"
}
```

**Common Errors:**
- `401 Unauthorized` - User not authenticated
- `403 Forbidden` - User lacks permission (e.g., not admin)
- `400 Bad Request` - Invalid parameters
- `500 Internal Server Error` - Server error

---

## 🔄 Real-time Features

The app uses Supabase real-time subscriptions for:

### Cart Updates
```javascript
supabase
  .channel('cart_updates')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'cart_items',
      filter: `user_id=eq.${userId}`
    },
    (payload) => {
      console.log('Cart updated:', payload)
    }
  )
  .subscribe()
```

### Product Changes (for admin monitoring)
```javascript
supabase
  .channel('product_updates')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'products'
    },
    (payload) => {
      console.log('Product changed:', payload)
    }
  )
  .subscribe()
```

---

## 📊 Pagination

All list endpoints support pagination:

```
GET /api/products?page=2&limit=20
```

**Response includes:**
- `total` - Total number of items
- `page` - Current page number
- `limit` - Items per page
- `totalPages` - Total number of pages

---

## 🔒 Security Notes

1. **Row-Level Security (RLS)** - All tables have RLS enabled
2. **User Context** - Queries automatically filter by authenticated user
3. **Admin Check** - Admin endpoints verify `is_admin` flag
4. **Input Validation** - All inputs are validated before processing
5. **CORS** - Protected by middleware

---

## 💻 Client-Side Usage Example

```javascript
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()

// Fetch products
const response = await fetch('/api/products?category=phones&limit=10')
const data = await response.json()

// Add to cart
const cartResponse = await fetch('/api/cart', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    product_id: 'uuid',
    quantity: 2
  })
})

// Get user's cart
const userCart = await fetch('/api/cart')
const { items } = await userCart.json()
```

---

## 🧪 Testing

Use tools like Postman or cURL to test endpoints:

```bash
# Get products
curl http://localhost:3000/api/products?limit=5

# Add to cart (requires auth)
curl -X POST http://localhost:3000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"product_id":"uuid","quantity":1}'
```

---

## 📞 Support

For API issues:
1. Check that all environment variables are set
2. Verify Supabase project is connected
3. Check browser console for detailed errors
4. Review RLS policies in Supabase dashboard
5. Ensure user is authenticated for protected endpoints

---

**API Documentation Version: 1.0**
**Last Updated: January 2024**
