# Pettagama.lk — Ultimate v3.0

Premium Arts & Crafts e-commerce platform built with Next.js 14 + PostgreSQL.

## 🚀 Quick Deploy on Railway

1. Push to GitHub
2. Create new Railway project → "Deploy from GitHub repo"
3. Add a **PostgreSQL** service in Railway
4. Set environment variables:
   - `DATABASE_URL` → auto-filled by Railway
   - `JWT_SECRET` → any random 32+ char string
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` → 94712345678
   - `ADMIN_EMAIL` → admin@pettagama.lk
   - `ADMIN_PASSWORD` → your secure password
5. Deploy — Railway auto-builds via Nixpacks
6. Run seed (first time only): `railway run node scripts/seed.js`

## 🏠 Local Development

```bash
# 1. Install
npm install

# 2. Setup environment
cp .env.example .env.local
# Edit .env.local with your PostgreSQL connection

# 3. Seed database
npm run seed

# 4. Run
npm run dev
```

## 🔑 Admin Panel

- URL: `/admin`
- Default: `admin@pettagama.lk` / `Admin@Pettagama2024!`
- **Change the password immediately after first login**

## 📱 Contact

- Email: onlinepettagama@gmail.com
- Facebook: facebook.com/official.pettagama
- Instagram: instagram.com/pettagama.lk
- TikTok: tiktok.com/@pettagama.lk

## 🗂️ Project Structure

```
├── app/
│   ├── admin/          # Admin dashboard
│   ├── api/            # REST API routes
│   ├── shop/           # Shop page
│   ├── product/[id]/   # Product detail
│   ├── categories/     # Categories
│   └── ...
├── components/         # Shared React components
├── lib/                # DB, auth utilities
├── models/             # Data access layer
├── public/images/      # Product & site images
└── scripts/seed.js     # Database seeder
```
