-- Temporarily disable RLS on products table for anonymous access
ALTER TABLE products DISABLE ROW LEVEL SECURITY;

-- Or alternatively, add a policy for anonymous read access:
-- CREATE POLICY "Allow anonymous read access on products" ON products FOR SELECT USING (true);
