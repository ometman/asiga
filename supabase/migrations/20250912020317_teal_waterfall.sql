/*
  # Add Profile RLS Policies

  1. New Policies
    - Allow authenticated users to insert their own profile
    - Allow users to read their own profile  
    - Allow users to update their own profile

  2. Security
    - Users can only manage their own profile data
    - Authenticated access required for all operations
*/

-- Allow authenticated users to insert their own profile
CREATE POLICY "Allow user to insert own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Allow user to read their own profile
CREATE POLICY "Allow user to read own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Allow user to update their own profile
CREATE POLICY "Allow user to update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);