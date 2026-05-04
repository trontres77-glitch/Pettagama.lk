// scripts/seed.js — PostgreSQL seed for Pettagama.lk
// Run: node scripts/seed.js
require('dotenv').config({ path: '.env.local' });
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

const PRODUCTS = [
  { name: 'Glass Beads Mix (50pcs)', category: 'Beads', price: 450, originalPrice: 500, stock: 100, isBestSeller: true, isFeatured: true, salesCount: 89, tags: ['beads', 'glass', 'mix'], description: 'Beautiful mixed glass beads perfect for jewelry making and crafts.' },
  { name: 'Crystal AB Beads (100pcs)', category: 'Beads', price: 750, stock: 80, isBestSeller: true, salesCount: 67, tags: ['beads', 'crystal'], description: 'Premium crystal AB beads with stunning aurora borealis finish.' },
  { name: 'Pearl Beads Set (30pcs)', category: 'Beads', price: 620, stock: 60, isNew: true, salesCount: 22, tags: ['beads', 'pearl'], description: 'Elegant pearl beads for sophisticated jewelry designs.' },
  { name: 'Silk Threads Set (10pcs)', category: 'Strings & Threads', price: 850, stock: 50, salesCount: 54, tags: ['thread', 'silk'], description: 'Premium silk threads in assorted colors for embroidery and jewelry.' },
  { name: 'Elastic String 1mm (10m)', category: 'Strings & Threads', price: 250, originalPrice: 300, stock: 150, salesCount: 88, tags: ['elastic', 'string'], description: 'Durable elastic string perfect for stretchy bracelets.' },
  { name: 'Butterfly Decorations (12pcs)', category: 'Butterfly Embellishments', price: 320, stock: 40, isNew: true, isFeatured: true, salesCount: 31, tags: ['butterfly', 'decoration'], description: 'Beautiful butterfly embellishments for creative projects.' },
  { name: 'Metal Charms Mix (20pcs)', category: 'Charms & Pendants', price: 550, stock: 90, isBestSeller: true, salesCount: 48, tags: ['charms', 'metal', 'mix'], description: 'Assorted metal charms in various designs for jewelry making.' },
  { name: 'Silver Pendant Charm Set', category: 'Charms & Pendants', price: 680, stock: 45, salesCount: 36, tags: ['pendant', 'silver'], description: 'Elegant silver pendant charms for necklaces and bracelets.' },
  { name: 'Gold Jump Rings (100pcs)', category: 'Hooks & Findings', price: 380, stock: 120, isBestSeller: true, salesCount: 43, tags: ['jump rings', 'gold'], description: 'Gold-plated jump rings for connecting jewelry components.' },
  { name: 'Lobster Clasp Set (50pcs)', category: 'Hooks & Findings', price: 480, originalPrice: 580, stock: 70, salesCount: 29, tags: ['clasp', 'lobster'], description: 'Secure lobster clasp closures for necklaces and bracelets.' },
  { name: 'Resin Art Kit Starter', category: 'Resin Art', price: 1200, stock: 30, isNew: true, salesCount: 15, tags: ['resin', 'kit', 'starter'], description: 'Complete starter kit for resin art with molds and pigments.' },
  { name: 'Acrylic Beads Set (200pcs)', category: 'Beads', price: 350, stock: 200, salesCount: 62, tags: ['acrylic', 'beads'], description: 'Colorful acrylic beads in assorted shapes and sizes.' },
];

async function seed() {
  try {
    console.log('🔌 Connecting to database...');
    await pool.query('SELECT 1');
    console.log('✅ Connected!');

    // Create tables
    console.log('📦 Creating tables...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY, name VARCHAR(255) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL, role VARCHAR(50) DEFAULT 'user', phone VARCHAR(50) DEFAULT '',
        is_active BOOLEAN DEFAULT true, created_at TIMESTAMP DEFAULT NOW(), updated_at TIMESTAMP DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY, name VARCHAR(500) NOT NULL, slug VARCHAR(500) UNIQUE, category VARCHAR(100) NOT NULL,
        description TEXT DEFAULT '', price DECIMAL(10,2) NOT NULL, original_price DECIMAL(10,2),
        stock INTEGER DEFAULT 0, images TEXT[] DEFAULT '{}', tags TEXT[] DEFAULT '{}',
        is_active BOOLEAN DEFAULT true, is_featured BOOLEAN DEFAULT false, is_best_seller BOOLEAN DEFAULT false,
        is_new BOOLEAN DEFAULT false, sales_count INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW(), updated_at TIMESTAMP DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY, order_number VARCHAR(50) UNIQUE, customer_name VARCHAR(255) NOT NULL,
        customer_phone VARCHAR(50) NOT NULL, customer_email VARCHAR(255) DEFAULT '',
        items JSONB NOT NULL DEFAULT '[]', total_price DECIMAL(10,2) NOT NULL,
        status VARCHAR(50) DEFAULT 'pending', notes TEXT DEFAULT '', address TEXT DEFAULT '',
        whatsapp_sent BOOLEAN DEFAULT false, created_at TIMESTAMP DEFAULT NOW(), updated_at TIMESTAMP DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS site_settings (
        key VARCHAR(255) PRIMARY KEY, value TEXT, updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Admin user
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@pettagama.lk';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@Pettagama2024!';
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [adminEmail]);
    if (existing.rows.length === 0) {
      const hashed = await bcrypt.hash(adminPassword, 12);
      await pool.query('INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4)', ['Pettagama Admin', adminEmail, hashed, 'admin']);
      console.log(`✅ Admin created: ${adminEmail} / ${adminPassword}`);
    } else {
      console.log('ℹ️  Admin already exists');
    }

    // Seed products
    const existingProds = await pool.query('SELECT COUNT(*) FROM products');
    if (parseInt(existingProds.rows[0].count) === 0) {
      for (const p of PRODUCTS) {
        const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();
        await pool.query(
          `INSERT INTO products (name, slug, category, description, price, original_price, stock, tags, is_active, is_featured, is_best_seller, is_new, sales_count)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,true,$9,$10,$11,$12)`,
          [p.name, slug, p.category, p.description, p.price, p.originalPrice || null, p.stock, p.tags || [], p.isFeatured || false, p.isBestSeller || false, p.isNew || false, p.salesCount || 0]
        );
      }
      console.log(`✅ Seeded ${PRODUCTS.length} products`);
    } else {
      console.log('ℹ️  Products already exist');
    }

    // Default settings
    await pool.query(`
      INSERT INTO site_settings (key, value) VALUES
        ('whatsapp_number', '94774602572'),
        ('store_email', 'onlinepettagama@gmail.com'),
        ('store_phone', '+94 77 460 2572'),
        ('free_delivery_threshold', '5000'),
        ('announcement_text', 'Free delivery on orders over LKR 5,000 | Islandwide Delivery')
      ON CONFLICT (key) DO NOTHING;
    `);

    console.log('✅ Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
