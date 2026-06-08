# Trending Mobile Hub - E-Commerce Platform

A full-stack e-commerce website built with Next.js, Supabase, and integrated with Esewa & Khalti payment systems.

## 🚀 Features

- **User Authentication** - Secure sign-up/login with Supabase Auth
- **Product Management** - Browse, search, filter products by category
- **Shopping Cart** - Add/remove items, update quantities in real-time
- **Checkout** - Multiple payment options (Esewa, Khalti, Cash on Delivery)
- **Admin Panel** - Upload products with specifications and images
- **Order Tracking** - View order history and status
- **Product Reviews** - Rate and review products
- **Responsive Design** - Mobile-friendly interface
- **Fast Delivery** - Support for delivery across Nepal

## 📋 Prerequisites

- Node.js 18+ and pnpm
- Supabase project setup
- Esewa and Khalti merchant accounts (optional for development)

## 🔧 Setup Instructions

### 1. Database Schema Setup

First, you need to create the database tables in Supabase. Go to your Supabase project's SQL editor and run the following SQL script:

```sql
-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  discount_price DECIMAL(10, 2),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  image_url TEXT,
  stock INTEGER DEFAULT 0,
  rating DECIMAL(3, 2) DEFAULT 0,
  specs JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Profiles Table
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name TEXT,
  last_name TEXT,
  email TEXT UNIQUE,
  phone TEXT,
  address TEXT,
  city TEXT,
  postal_code TEXT,
  country TEXT,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cart Items Table
CREATE TABLE IF NOT EXISTS cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  order_number TEXT UNIQUE,
  total_amount DECIMAL(10, 2) NOT NULL,
  payment_method TEXT,
  payment_status TEXT DEFAULT 'pending',
  order_status TEXT DEFAULT 'pending',
  shipping_address TEXT,
  city TEXT,
  postal_code TEXT,
  phone TEXT,
  pidx TEXT UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews Table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(product_id, user_id)
);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "categories_select_public" ON categories FOR SELECT USING (true);
CREATE POLICY "products_select_public" ON products FOR SELECT USING (true);

CREATE POLICY "user_profiles_select_own" ON user_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "user_profiles_insert_own" ON user_profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "user_profiles_update_own" ON user_profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "cart_items_select_own" ON cart_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "cart_items_insert_own" ON cart_items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "cart_items_update_own" ON cart_items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "cart_items_delete_own" ON cart_items FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "orders_select_own" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "orders_insert_own" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "order_items_select_own" ON order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
);

CREATE POLICY "reviews_select_public" ON reviews FOR SELECT USING (true);
CREATE POLICY "reviews_insert_own" ON reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "reviews_update_own" ON reviews FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "reviews_delete_own" ON reviews FOR DELETE USING (auth.uid() = user_id);

-- Trigger for auto-creating user profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, first_name, last_name, is_admin)
  VALUES (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'first_name', ''),
    coalesce(new.raw_user_meta_data ->> 'last_name', ''),
    COALESCE((new.raw_user_meta_data ->> 'is_admin')::boolean, false)
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
```

### 2. Environment Variables

Create a `.env.local` file in the project root with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_ESEWA_PASSWORD=your_esewa_password
NEXT_PUBLIC_KHALTI_PUBLIC_KEY=your_khalti_public_key
```

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Run Development Server

```bash
pnpm dev
```

Visit `http://localhost:3000` in your browser.

## 📁 Project Structure

```
app/
├── page.tsx                 # Homepage
├── products/
│   ├── page.tsx            # Products listing
│   └── [id]/page.tsx       # Product detail
├── cart/page.tsx           # Shopping cart
├── checkout/page.tsx       # Checkout page
├── orders/page.tsx         # Order history
├── admin/page.tsx          # Admin dashboard
├── auth/
│   ├── login/page.tsx      # Login page
│   ├── sign-up/page.tsx    # Sign up page
│   └── callback/route.ts   # Auth callback
├── api/
│   ├── products/route.ts   # Products API
│   ├── cart/route.ts       # Cart API
│   └── cart-update/route.ts# Cart update API
└── payment-success/page.tsx
└── payment-failed/page.tsx

components/
├── navbar.tsx              # Navigation bar
├── footer.tsx              # Footer
└── product-card.tsx        # Product card component

lib/
├── types.ts                # TypeScript types
├── supabase/
│   ├── client.ts           # Supabase client
│   ├── server.ts           # Supabase server
│   └── proxy.ts            # Session proxy
```

## 🔐 Admin Access

To make a user an admin:

1. Go to Supabase Dashboard
2. Find the user in `auth.users` table
3. Update the corresponding row in `user_profiles` table
4. Set `is_admin` to `true`

Then the user can access `/admin` to:
- Add/edit/delete products
- Add/manage categories
- View all products and inventory

## 💳 Payment Integration

### Esewa Integration

1. Register at [eSewa](https://esewa.com.np/)
2. Get your merchant code and password
3. Add to environment variables:
   ```
   NEXT_PUBLIC_ESEWA_PASSWORD=your_password
   ```

### Khalti Integration

1. Register at [Khalti](https://khalti.com/)
2. Get your public key
3. Add to environment variables:
   ```
   NEXT_PUBLIC_KHALTI_PUBLIC_KEY=your_key
   ```

## 🛒 How to Use

### For Customers

1. **Browse Products**: Navigate to `/products`
2. **Search & Filter**: Use category filters and price range
3. **Add to Cart**: Click "Add to Cart" on products
4. **Checkout**: Click "Proceed to Checkout" from cart
5. **Payment**: Choose payment method (Esewa, Khalti, or COD)
6. **Track Orders**: View order history at `/orders`

### For Admins

1. Login with admin account
2. Navigate to `/admin`
3. **Add Products**: Fill in product details, specs, and upload image URL
4. **Manage Categories**: Create categories for organizing products
5. View and manage all inventory

## 📱 Pages

- **Home** (`/`) - Landing page with featured products
- **Products** (`/products`) - Full product catalog with filters
- **Product Detail** (`/products/[id]`) - Detailed product view with reviews
- **Cart** (`/cart`) - Shopping cart management
- **Checkout** (`/checkout`) - Order and payment processing
- **Orders** (`/orders`) - User's order history
- **Admin** (`/admin`) - Product and category management
- **Auth** (`/auth/login`, `/auth/sign-up`) - Authentication pages

## 🎨 Design Features

- Clean, modern UI with professional color scheme
- Responsive mobile-first design
- Fast performance with Next.js optimization
- Real-time cart updates
- Product ratings and reviews
- Order tracking

## 🔒 Security

- Row-Level Security (RLS) on all tables
- Secure authentication with Supabase
- Protected admin routes
- Input validation and sanitization
- Secure payment handling

## 📧 Support

For issues or questions, check your Supabase project settings to ensure:
- Database is created and migrated
- Environment variables are set correctly
- Auth is configured
- RLS policies are applied

## 📄 License

This project is built with v0 and is ready for production deployment.
