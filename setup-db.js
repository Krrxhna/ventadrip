const { Client } = require('pg');

const connectionString = 'postgresql://postgres:[YOUR-PASSWORD]@db.ygycvitbunrsydyalzqe.supabase.co:5432/postgres';

async function setupDatabase() {
  const client = new Client({ connectionString });

  try {
    await client.connect();
    console.log('Connected to Supabase PostgreSQL');

    // Create products table
    await client.query(`
      CREATE TABLE IF NOT EXISTS products (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        category TEXT,
        sizes TEXT,
        colors TEXT,
        stock INTEGER DEFAULT 0,
        image TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);
    console.log('Products table created');

    // Disable RLS
    await client.query('ALTER TABLE products DISABLE ROW LEVEL SECURITY;');
    console.log('RLS disabled for products table');

    // Insert sample products
    const products = [
      {
        id: '550e8400-e29b-41d4-a716-446655440001',
        name: 'VENTADRIP Oversized Hoodie',
        description: 'Premium oversized hoodie with VENTADRIP logo embroidery. Streetwear essential.',
        price: 89.99,
        category: 'Hoodies',
        sizes: 'S,M,L,XL,XXL',
        colors: 'Black,Gray,White,Navy',
        stock: 120,
        image: '/images/hoodie-black.jpg'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440002',
        name: 'Drip Cargo Pants',
        description: 'High-waisted cargo pants with multiple pockets. Perfect for that street style.',
        price: 79.99,
        category: 'Pants',
        sizes: '28,30,32,34,36',
        colors: 'Black,Khaki,Olive',
        stock: 85,
        image: '/images/cargo-black.jpg'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440003',
        name: 'VENTADRIP Tech Jacket',
        description: 'Water-resistant technical jacket with urban design. Stay dry while looking fresh.',
        price: 149.99,
        category: 'Jackets',
        sizes: 'S,M,L,XL',
        colors: 'Black,Red,Silver',
        stock: 35,
        image: '/images/tech-jacket-black.jpg'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440004',
        name: 'Streetwear Graphic Tee',
        description: 'Limited edition graphic tee with VENTADRIP artwork. Soft cotton blend.',
        price: 39.99,
        category: 'T-Shirts',
        sizes: 'XS,S,M,L,XL',
        colors: 'White,Black,Heather Gray',
        stock: 200,
        image: '/images/graphic-tee-white.jpg'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440005',
        name: 'Premium Street Sneakers',
        description: 'Retro-inspired sneakers with premium materials. Comfort meets street style.',
        price: 179.99,
        category: 'Shoes',
        sizes: '7,8,9,10,11,12',
        colors: 'White/Black,Black/Red,All Black',
        stock: 65,
        image: '/images/street-sneakers-white.jpg'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440006',
        name: 'VENTADRIP Bucket Hat',
        description: 'Adjustable bucket hat with embroidered logo. Complete your drip.',
        price: 34.99,
        category: 'Accessories',
        sizes: 'One Size',
        colors: 'Black,Navy,Red',
        stock: 150,
        image: '/images/bucket-hat-black.jpg'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440007',
        name: 'Urban Joggers',
        description: 'Slim-fit jogger pants with tapered leg. Streetwear staple.',
        price: 69.99,
        category: 'Pants',
        sizes: 'S,M,L,XL',
        colors: 'Black,Gray,White',
        stock: 95,
        image: '/images/joggers-black.jpg'
      }
    ];

    for (const product of products) {
      await client.query(`
        INSERT INTO products (id, name, description, price, category, sizes, colors, stock, image)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        ON CONFLICT (id) DO NOTHING
      `, [product.id, product.name, product.description, product.price, product.category, product.sizes, product.colors, product.stock, product.image]);
    }
    console.log('Sample products inserted');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.end();
  }
}

setupDatabase();
