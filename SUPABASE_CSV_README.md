# VENTADRIP Supabase CSV Import Files

This directory contains CSV files for importing sample data into your VENTADRIP website's Supabase database tables. These files are designed to work with the Supabase Table Editor import functionality and contain authentic streetwear/drip products.

## Files Included

### 1. `ventadrip_all_data.csv` - **RECOMMENDED FOR EASY IMPORT**
Single comprehensive CSV file containing all sample data for all tables. Use the `table_name` column to filter data for each table when importing.

### 2. Individual Table CSV Files (for granular import):
- `products.csv` - VENTADRIP streetwear product data for the `products` table

**Columns:**
- `id`: UUID primary key
- `name`: Product name (VENTADRIP branded items)
- `description`: Product description with streetwear focus
- `price`: Product price (decimal)
- `category`: Product category (Hoodies, Pants, Jackets, T-Shirts, Shoes, Accessories)
- `sizes`: Available sizes (comma-separated)
- `colors`: Available colors (comma-separated)
- `stock`: Stock quantity
- `image`: Image URL/path
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

**Sample Products:**
- VENTADRIP Oversized Hoodie
- Drip Cargo Pants
- VENTADRIP Tech Jacket
- Streetwear Graphic Tee
- Premium Street Sneakers
- VENTADRIP Bucket Hat
- Urban Joggers

### 2. `users.csv`
Contains sample user data for the `users` table.

**Columns:**
- `id`: UUID primary key
- `username`: Username
- `email`: Email address
- `password_hash`: Bcrypt hashed password (all users use "password" as password)
- `is_admin`: Admin status (boolean)
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

**Note:** All users have the password "password" (hashed). The admin user has `is_admin` set to `true`.

### 3. `cart.csv`
Contains sample cart data for the `cart` table.

**Columns:**
- `id`: UUID primary key
- `user_id`: Foreign key to users table
- `product_id`: Foreign key to products table
- `quantity`: Quantity of items
- `size`: Selected size
- `color`: Selected color
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

### 4. `orders.csv`
Contains sample order data for the `orders` table.

**Columns:**
- `id`: UUID primary key
- `user_id`: Foreign key to users table
- `items`: JSON array of order items
- `total_amount`: Total order amount (decimal)
- `shipping_address`: JSON object with shipping address
- `status`: Order status (pending, completed, shipped)
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

## How to Import into Supabase

1. **Create Tables First:**
   Before importing CSV data, ensure your Supabase tables are created with the correct schema. You can use the Table Editor in Supabase to create tables manually or run SQL migrations.

2. **Import CSV Files:**
   - Go to your Supabase project dashboard
   - Navigate to the Table Editor
   - Select the target table
   - Click on "Import" or "Import CSV"
   - Upload the corresponding CSV file
   - Map the columns if necessary
   - Import the data

3. **Table Creation SQL (if needed):**

   ```sql
   -- Products table
   CREATE TABLE products (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

   -- Users table
   CREATE TABLE users (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     username TEXT UNIQUE NOT NULL,
     email TEXT UNIQUE NOT NULL,
     password_hash TEXT NOT NULL,
     is_admin BOOLEAN DEFAULT FALSE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Cart table
   CREATE TABLE cart (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     product_id UUID REFERENCES products(id) ON DELETE CASCADE,
     quantity INTEGER NOT NULL DEFAULT 1,
     size TEXT,
     color TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Orders table
   CREATE TABLE orders (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     items JSONB,
     total_amount DECIMAL(10,2),
     shipping_address JSONB,
     status TEXT DEFAULT 'pending',
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

## Important Notes

- **UUID Format:** All IDs use valid UUID format compatible with Supabase
- **Timestamps:** All timestamps are in ISO 8601 format (UTC)
- **JSON Fields:** `items` and `shipping_address` in orders table are stored as JSON strings in CSV but should be parsed as JSON in Supabase
- **Foreign Keys:** Cart and orders tables reference users and products tables, so import in this order: users → products → cart → orders
- **Data Types:** Ensure your Supabase table columns match the data types specified (especially DECIMAL for prices, JSONB for complex fields)

## Sample Login Credentials

After importing the data, you can log in with these credentials:

- **Admin User:** `admin@clothstore.com` / `password`
- **Regular Users:** `john@example.com` / `password`, `jane@example.com` / `password`, etc.

## Troubleshooting

- If import fails, check that all referenced foreign keys exist in parent tables
- Ensure CSV encoding is UTF-8
- Verify that column names in CSV match your table column names exactly
- For JSON fields, make sure the JSON is valid and properly escaped in the CSV