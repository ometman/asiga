/*
  # Create products table

  1. New Tables
    - `products`
      - `id` (uuid, primary key, default gen_random_uuid())
      - `seller_id` (uuid, not null, references profiles)
      - `category_id` (uuid, nullable, references categories)
      - `name` (text, not null)
      - `description` (text, nullable)
      - `price` (numeric(10,2), not null, >= 0)
      - `original_price` (numeric(10,2), nullable, >= price)
      - `sku` (text, unique, nullable)
      - `stock_quantity` (integer, default 0, >= 0)
      - `images` (jsonb, default '[]')
      - `tags` (text[], default '{}')
      - `status` (product_status, default 'draft')
      - `rating` (numeric(3,2), default 0, between 0 and 5)
      - `review_count` (integer, default 0)
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `products` table
    - Add policy for anyone to read active products
    - Add policy for sellers to read own products
    - Add policy for sellers to create products
    - Add policy for sellers to update own products
    - Add policy for sellers to delete own products

  3. Triggers
    - Add trigger to update `updated_at` on product changes
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category_id uuid REFERENCES categories(id),
  name text NOT NULL,
  description text,
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  original_price numeric(10,2) CHECK (original_price >= price),
  sku text UNIQUE,
  stock_quantity integer DEFAULT 0 CHECK (stock_quantity >= 0),
  images jsonb DEFAULT '[]'::jsonb,
  tags text[] DEFAULT '{}',
  status product_status DEFAULT 'draft',
  rating numeric(3,2) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  review_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can read active products"
  ON products
  FOR SELECT
  TO public
  USING (status = 'active');

CREATE POLICY "Sellers can read own products"
  ON products
  FOR SELECT
  TO authenticated
  USING (seller_id = auth.uid());

CREATE POLICY "Sellers can create products"
  ON products
  FOR INSERT
  TO authenticated
  WITH CHECK (
    seller_id = auth.uid() 
    AND EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('seller', 'admin')
    )
  );

CREATE POLICY "Sellers can update own products"
  ON products
  FOR UPDATE
  TO authenticated
  USING (seller_id = auth.uid())
  WITH CHECK (seller_id = auth.uid());

CREATE POLICY "Sellers can delete own products"
  ON products
  FOR DELETE
  TO authenticated
  USING (seller_id = auth.uid());

-- Triggers
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();