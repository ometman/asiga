/*
  # Create addresses table

  1. New Tables
    - `addresses`
      - `id` (uuid, primary key, default gen_random_uuid())
      - `user_id` (uuid, not null, references profiles)
      - `first_name` (text, not null)
      - `last_name` (text, not null)
      - `phone` (text, nullable)
      - `address_line_1` (text, not null)
      - `address_line_2` (text, nullable)
      - `city` (text, not null)
      - `state` (text, not null)
      - `postal_code` (text, not null)
      - `country` (text, not null)
      - `is_default` (boolean, default false)
      - `address_type` (text, default 'home')
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `addresses` table
    - Add policy for users to read own addresses
    - Add policy for users to manage own addresses

  3. Triggers
    - Add trigger to update `updated_at` on address changes
*/

CREATE TABLE IF NOT EXISTS addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  first_name text NOT NULL,
  last_name text NOT NULL,
  phone text,
  address_line_1 text NOT NULL,
  address_line_2 text,
  city text NOT NULL,
  state text NOT NULL,
  postal_code text NOT NULL,
  country text NOT NULL,
  is_default boolean DEFAULT false,
  address_type text DEFAULT 'home',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can read own addresses"
  ON addresses
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can manage own addresses"
  ON addresses
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Triggers
CREATE TRIGGER update_addresses_updated_at
  BEFORE UPDATE ON addresses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();