/*
  # Create authentication triggers

  1. Functions
    - `handle_new_user()` - Creates profile when user signs up
    - `sync_user_email()` - Keeps profile email in sync with auth.users

  2. Triggers
    - Trigger on auth.users insert to create profile
    - Trigger on auth.users email update to sync profile

  These ensure user profiles are automatically created and kept in sync.
*/

-- Function to handle new user registration
/*
  # Sync auth.users with profiles

  1. Trigger: handle_new_user()
     - Runs after a new user is inserted into `auth.users`
     - Creates a matching `profiles` row with metadata

  2. Trigger: sync_user_email()
     - Prepared for future email sync (not needed now since `profiles` has no email field)
*/

-- Function: insert profile when new auth.users row is created
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (
    id,
    first_name,
    last_name,
    phone,
    role
  )
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'buyer')::user_role
  )
  ON CONFLICT (id) DO NOTHING; -- safeguard if re-run or retries
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Future-proof function for syncing emails (currently unused)
CREATE OR REPLACE FUNCTION sync_user_email()
RETURNS TRIGGER AS $$
BEGIN
  -- No action: email is managed in auth.users only
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: when a new user registers
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Trigger: when user email changes (ready if needed)
DROP TRIGGER IF EXISTS on_auth_user_updated ON auth.users;
CREATE TRIGGER on_auth_user_updated
  AFTER UPDATE OF email ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION sync_user_email();
