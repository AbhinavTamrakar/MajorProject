# ⚡ Quick Start Guide - Trending Mobile Hub E-Commerce Platform

## 🎯 What You Need to Do NOW

Your e-commerce platform is fully built and ready to go! Follow these steps to get it live:

## Step 1️⃣: Set Up Supabase Environment Variables

1. Go to your Supabase project settings: **https://supabase.com/dashboard**
2. Click on **API** in the left menu
3. Copy your project URL and anon key
4. In v0 Settings, go to **Vars** tab and add:
   ```
   NEXT_PUBLIC_SUPABASE_URL=<your_supabase_url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_anon_key>
   ```
5. Save and the site should load!

## Step 2️⃣: Create Database Schema

1. In Supabase, go to **SQL Editor**
2. Copy the entire SQL script from **README.md** (in the Setup Instructions section)
3. Paste it into the SQL editor
4. Click **Run** (this creates all tables with security)

The script includes:
- ✅ All database tables
- ✅ Row-level security policies
- ✅ Auto-create profile trigger

## Step 3️⃣: Add an Admin Account

1. Sign up on your site at `/auth/sign-up`
2. Go to Supabase Dashboard → **SQL Editor**
3. Run this command:
   ```sql
   UPDATE user_profiles SET is_admin = true WHERE email = 'your@email.com';
   ```
4. Refresh the page and visit `/admin`

## Step 4️⃣: Add Products & Categories

### Via Admin Panel:
1. Go to `/admin` (logged in as admin)
2. **Create Categories first**:
   - Name: "Mobile Phones"
   - Slug: "mobile-phones"
   - (Repeat for: Laptops, Tablets, Speakers, etc.)
3. **Add Products**:
   - Fill in product details
   - Select category
   - Add image URL
   - Set specifications
   - Click "Add Product"

### Via Image Upload:
For now, use external image URLs (free options):
- Unsplash: https://unsplash.com (free images)
- Pexels: https://pexels.com
- Upload your own to Vercel Blob and get the URL

## Step 5️⃣ (Optional): Setup Payment Gateways

### For Esewa:
1. Register at https://esewa.com.np/
2. Get merchant credentials
3. In v0 Settings → **Vars**, add:
   ```
   NEXT_PUBLIC_ESEWA_PASSWORD=<your_password>
   ```

### For Khalti:
1. Register at https://khalti.com/
2. Get public key
3. In v0 Settings → **Vars**, add:
   ```
   NEXT_PUBLIC_KHALTI_PUBLIC_KEY=<your_key>
   ```

## 📱 Test the Site

### Customer Flow:
1. ✅ Homepage loads with categories and products
2. ✅ Browse products at `/products`
3. ✅ Sign up and login
4. ✅ Add items to cart
5. ✅ Proceed to checkout
6. ✅ Choose payment method
7. ✅ See order confirmation

### Admin Flow:
1. ✅ Login as admin
2. ✅ Go to `/admin`
3. ✅ Add categories and products
4. ✅ Manage inventory

## 📁 All Pages Built

| Page | URL | Status |
|------|-----|--------|
| Home | `/` | ✅ Ready |
| Browse Products | `/products` | ✅ Ready |
| Product Details | `/products/[id]` | ✅ Ready |
| Shopping Cart | `/cart` | ✅ Ready |
| Checkout | `/checkout` | ✅ Ready |
| Orders | `/orders` | ✅ Ready |
| Order Details | `/orders/[id]` | ✅ Ready |
| Search | `/search` | ✅ Ready |
| Admin Panel | `/admin` | ✅ Ready |
| Login | `/auth/login` | ✅ Ready |
| Sign Up | `/auth/sign-up` | ✅ Ready |

## 🚀 Deploy to Production

### Option 1: Deploy with Vercel (Recommended)
1. Connect GitHub repo in v0 Settings
2. Set environment variables in Vercel project
3. Push changes to trigger deployment
4. Your site is live!

### Option 2: Export & Deploy Anywhere
1. Download the project from v0
2. Install: `pnpm install`
3. Build: `pnpm build`
4. Deploy to your hosting (Vercel, Railway, AWS, etc.)

## 🔧 Common Issues & Solutions

### "Supabase URL and Key required"
- ✅ Add environment variables from Step 1

### Products don't show
- ✅ Run database schema SQL from Step 2
- ✅ Add products through `/admin`

### Can't access admin
- ✅ Run the UPDATE command from Step 3
- ✅ Make sure you're logged in

### Images don't load
- ✅ Use valid image URLs (https://)
- ✅ Try free image from Unsplash or Pexels

### Cart not working
- ✅ Make sure you're logged in
- ✅ Check Supabase RLS policies are enabled

## 📊 Database Structure (Already Set Up)

```
categories
├── id (UUID)
├── name
├── slug
├── description
├── image_url

products
├── id (UUID)
├── name
├── description
├── price
├── discount_price
├── category_id
├── image_url
├── stock
├── rating
├── specs (JSON)

user_profiles
├── id (UUID - from auth.users)
├── email
├── first_name
├── last_name
├── is_admin
├── address
├── city
├── phone

cart_items
├── id (UUID)
├── user_id
├── product_id
├── quantity

orders
├── id (UUID)
├── order_number
├── user_id
├── total_amount
├── payment_method
├── payment_status
├── order_status
├── shipping_address
├── city
├── phone

order_items
├── id (UUID)
├── order_id
├── product_id
├── quantity
├── price

reviews
├── id (UUID)
├── product_id
├── user_id
├── rating
├── comment
```

## 💡 Pro Tips

1. **Testing Payments**: Use test merchant codes for Esewa/Khalti
2. **Product Images**: Resize images to 400x400px for best performance
3. **Categories**: Create at least 5 categories before adding products
4. **Sample Data**: Add 20-30 products to showcase the platform
5. **Orders**: All orders will show in `/orders` once a customer purchases

## ✨ Features Ready to Use

- 🛒 Full shopping cart with real-time updates
- 🔐 Secure authentication with email verification
- 💳 Multiple payment options (Esewa, Khalti, Cash on Delivery)
- ⭐ Product reviews and ratings system
- 📦 Order tracking and history
- 🔍 Product search and advanced filtering
- 📱 Fully responsive mobile design
- 🎨 Professional modern UI
- ⚡ Real-time notifications
- 🛡️ Row-level security on all data

## 🎉 You're All Set!

Your e-commerce platform is production-ready. Just add your Supabase credentials, create the database schema, and start adding products!

Need help? Refer to:
- **README.md** - Detailed setup and API documentation
- **BUILD_SUMMARY.md** - Complete feature list
- **Supabase Docs** - Database questions
- **Next.js Docs** - Framework questions

**Happy selling! 🚀**
