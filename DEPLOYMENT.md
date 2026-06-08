# 🚀 Deployment Guide - Hukut E-Commerce Platform

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Deploy to Vercel](#deploy-to-vercel)
3. [Set Up Supabase](#set-up-supabase)
4. [Configure Environment Variables](#configure-environment-variables)
5. [Deploy Database Schema](#deploy-database-schema)
6. [Production Checklist](#production-checklist)
7. [Monitoring & Maintenance](#monitoring--maintenance)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before deploying, ensure you have:
- ✅ GitHub account with repository
- ✅ Vercel account
- ✅ Supabase account with project created
- ✅ (Optional) Esewa and Khalti merchant accounts

---

## Deploy to Vercel

### Step 1: Connect GitHub Repository

1. Push your project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial Hukut e-commerce project"
   git branch -M main
   git remote add origin https://github.com/your-username/hukut.git
   git push -u origin main
   ```

2. Go to [Vercel Dashboard](https://vercel.com/dashboard)

3. Click **Add New...** → **Project**

4. Select your GitHub repository

5. Click **Import**

### Step 2: Configure Build Settings

Vercel will auto-detect Next.js, but verify:
- **Framework**: Next.js
- **Build Command**: `pnpm build` (or `npm run build`)
- **Output Directory**: `.next`
- **Install Command**: `pnpm install` (or `npm install`)

### Step 3: Add Environment Variables

In the Vercel project settings, go to **Settings** → **Environment Variables**

Add all required variables (see [Configure Environment Variables](#configure-environment-variables))

### Step 4: Deploy

Click **Deploy** and wait for the build to complete.

---

## Set Up Supabase

### Step 1: Create Supabase Project

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Click **New Project**
3. Select your organization
4. Enter project name: `hukut-ecommerce`
5. Create strong database password
6. Select region closest to your users
7. Click **Create new project**

### Step 2: Wait for Project Creation

The project creation takes 2-3 minutes. Meanwhile:
- Get your Supabase URL
- Get your anon key (public key)

### Step 3: Get API Credentials

1. In Supabase dashboard, click **Project Settings**
2. Go to **API** tab
3. Copy:
   - **Project URL**: `NEXT_PUBLIC_SUPABASE_URL`
   - **Anon key**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Configure Environment Variables

### Environment Variables Required

#### Supabase (Required)
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

#### Payment Gateways (Optional but Recommended)
```
# Esewa
NEXT_PUBLIC_ESEWA_PASSWORD=your_esewa_password

# Khalti
NEXT_PUBLIC_KHALTI_PUBLIC_KEY=your_khalti_public_key
```

### Add to Vercel

1. Go to Vercel Project Settings
2. Click **Environment Variables**
3. Add each variable with values from your Supabase project
4. Select environments: **Production**, **Preview**, **Development**
5. Click **Save**

### Add to Local Development

Create `.env.local` in project root:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_ESEWA_PASSWORD=test_password
NEXT_PUBLIC_KHALTI_PUBLIC_KEY=test_key
```

---

## Deploy Database Schema

### Step 1: Access Supabase SQL Editor

1. In Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Copy the entire SQL script from `README.md` or below

### Step 2: Complete SQL Schema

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

-- RLS Policies for Categories (public read)
CREATE POLICY "categories_select_public" ON categories FOR SELECT USING (true);

-- RLS Policies for Products (public read)
CREATE POLICY "products_select_public" ON products FOR SELECT USING (true);

-- RLS Policies for User Profiles (own profile only)
CREATE POLICY "user_profiles_select_own" ON user_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "user_profiles_insert_own" ON user_profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "user_profiles_update_own" ON user_profiles FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for Cart Items (own cart only)
CREATE POLICY "cart_items_select_own" ON cart_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "cart_items_insert_own" ON cart_items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "cart_items_update_own" ON cart_items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "cart_items_delete_own" ON cart_items FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for Orders (own orders only)
CREATE POLICY "orders_select_own" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "orders_insert_own" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for Order Items
CREATE POLICY "order_items_select_own" ON order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
);

-- RLS Policies for Reviews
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

### Step 3: Execute SQL

1. Paste the entire script into the SQL editor
2. Click **Run** (triangle button)
3. Wait for execution to complete
4. Check for any errors (there shouldn't be any)

### Step 4: Verify Tables

1. Go to **Table Editor** in left sidebar
2. Verify all tables are created:
   - ✅ categories
   - ✅ products
   - ✅ user_profiles
   - ✅ cart_items
   - ✅ orders
   - ✅ order_items
   - ✅ reviews

---

## Production Checklist

### Security
- ✅ Set strong database password
- ✅ Enable HTTPS (automatic on Vercel)
- ✅ Verify RLS policies are enabled
- ✅ Set environment variables on Vercel
- ✅ Hide `.env.local` in `.gitignore`

### Database
- ✅ Schema deployed and verified
- ✅ RLS policies enabled on all tables
- ✅ Triggers created for auto-profile creation
- ✅ Indexes optimized

### Functionality
- ✅ Authentication working (sign up/login)
- ✅ Product catalog displays
- ✅ Cart adds/removes items
- ✅ Checkout processes orders
- ✅ Admin panel accessible to admins
- ✅ Reviews and ratings work
- ✅ Order history displays correctly

### Performance
- ✅ Images optimized (using Next.js Image)
- ✅ Database queries indexed
- ✅ API responses cached where applicable
- ✅ Bundle size optimized

### Monitoring
- ✅ Vercel Analytics enabled
- ✅ Error tracking configured
- ✅ Database backups scheduled (Supabase default)
- ✅ Health checks running

---

## Monitoring & Maintenance

### Weekly Tasks
1. Check Vercel dashboard for build errors
2. Monitor Supabase database performance
3. Review error logs
4. Check for security updates

### Monthly Tasks
1. Review user feedback
2. Optimize slow queries if needed
3. Check for unused resources
4. Update dependencies

### Supabase Maintenance
```sql
-- Check database size
SELECT pg_size_pretty(pg_database_size('postgres'));

-- Check table sizes
SELECT
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- Check for missing indexes
SELECT * FROM pg_stat_user_tables WHERE idx_scan = 0;
```

### Vercel Deployment Logs
1. Go to Vercel dashboard
2. Click your project
3. Go to **Deployments**
4. View logs for any build/runtime errors

---

## Troubleshooting

### Site Shows Supabase Error

**Problem**: "Your project's URL and Key are required"

**Solution**:
1. Verify environment variables are set on Vercel
2. Check variable names are exact (case-sensitive)
3. Redeploy the project: click **Redeploy** in Vercel
4. Check `.env.local` for local development

### Products Don't Display

**Problem**: Products page is empty

**Solution**:
1. Verify database schema is created
2. Add products through `/admin`
3. Check RLS policies in Supabase
4. Verify product images are accessible

### Cart Not Working

**Problem**: Can't add items to cart

**Solution**:
1. Ensure you're logged in
2. Check Supabase RLS policies for cart_items
3. Verify user_id is being passed correctly
4. Check browser console for errors

### Payment Fails

**Problem**: Esewa/Khalti payment not processing

**Solution**:
1. Verify merchant credentials are correct
2. Check environment variables
3. Use test merchant code for development
4. Check payment gateway documentation

### Database Quota Exceeded

**Problem**: Supabase shows "Database quota exceeded"

**Solution**:
1. Upgrade Supabase plan
2. Delete old test orders/data
3. Archive old reviews
4. Optimize query performance

### Slow Performance

**Problem**: Site loading slowly

**Solution**:
1. Enable Supabase caching
2. Add database indexes to frequently queried columns
3. Optimize images
4. Reduce number of products per page
5. Use Vercel Analytics to identify bottlenecks

---

## Scaling for Growth

As your business grows:

1. **Database**: Upgrade Supabase plan for better performance
2. **Storage**: Consider moving images to CDN or Vercel Blob
3. **Concurrency**: Implement caching layer (Redis)
4. **Analytics**: Add tracking and analytics
5. **Support**: Implement customer support system
6. **Payment**: Consider payment aggregator for better rates

---

## Rollback Instructions

If you need to rollback a deployment:

1. Go to Vercel dashboard
2. Click your project → **Deployments**
3. Find the previous working deployment
4. Click **...** → **Promote to Production**

To rollback database changes:
1. Supabase has automatic backups
2. Go to Supabase **Backups** section
3. Restore from previous backup if needed
4. Always test in development first!

---

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Supabase Support**: https://supabase.com/support
- **Vercel Support**: https://vercel.com/help

---

**Deployment Version: 1.0**
**Last Updated: January 2024**

Your e-commerce platform is now production-ready! 🎉
