/*
  # Create product variants table

  1. New Tables
    - `product_variants`
      - `id` (uuid, primary key, default gen_random_uuid())
      - `product_id` (uuid, not null, references products)
      - `name` (text, not null) - e.g., "Size", "Color"
      - `value` (text, not null) - e.g., "Large", "Red"
      - `price_adjustment` (numeric(10,2), default 0)
      - `stock_quantity` (integer, default 0, >= 0)
      - `sku` (text, nullable)
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `product_variants` table
    - Add policy for anyone to read variants of active products
    - Add policy for sellers to manage own product variants

  3. Constraints
    - Unique constraint on (product_id, name, value)
*/

CREATE TABLE IF NOT EXISTS product_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  name text NOT NULL,
  value text NOT NULL,
  price_adjustment numeric(10,2) DEFAULT 0,
  stock_quantity integer DEFAULT 0 CHECK (stock_quantity >= 0),
  sku text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(product_id, name, value)
);

-- Enable RLS
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can read variants of active products"
  ON product_variants
  FOR SELECT
  TO public
  USING (
    EXISTS (
      SELECT 1 FROM products 
      WHERE id = product_variants.product_id 
      AND status = 'active'
    )
  );

CREATE POLICY "Sellers can manage own product variants"
  ON product_variants
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM products 
      WHERE id = product_variants.product_id 
      AND seller_id = auth.uid()
    )
  );