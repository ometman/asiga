import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Auth helpers
export const auth = {
  signUp: async (email: string, password: string, userData?: any) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: userData?.first_name || null,
            last_name: userData?.last_name || null,
            phone: userData?.phone || null,
            role: userData?.role || 'buyer'
          }
        }
      });
      
      if (error) {
        console.error('Signup error:', error);
        throw error;
      }
      
      // If user was created successfully, create their profile
      if (data.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            first_name: userData?.first_name || null,
            last_name: userData?.last_name || null,
            phone: userData?.phone || null,
          });
      }
      
      return { data, error: null };
    } catch (err) {
      console.error('Auth signup failed:', err);
      return { data: null, error: err };
    }
  },

  signIn: async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) {
        console.error('Signin error:', error);
        throw error;
      }
      
      return { data, error: null };
    } catch (err) {
      console.error('Auth signin failed:', err);
      return { data: null, error: err };
    }
  },

  signOut: async () => {
    return await supabase.auth.signOut();
  },

  getCurrentUser: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  },

  getCurrentSession: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  }
};

// Database helpers
export const db = {
  // Profiles
  getProfile: async (userId: string) => {
    return await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
  },

  updateProfile: async (userId: string, updates: any) => {
    return await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId);
  },

  // Categories
  getCategories: async () => {
    return await supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('name');
  },

  // Products
  getProducts: async (filters?: any) => {
    let query = supabase
      .from('products')
      .select(`
        *,
        seller:profiles!seller_id(first_name, last_name, email),
        category:categories(name, slug)
      `)
      .eq('status', 'active');

    if (filters?.category) {
      query = query.eq('category_id', filters.category);
    }

    if (filters?.search) {
      query = query.ilike('name', `%${filters.search}%`);
    }

    return await query.order('created_at', { ascending: false });
  },

  getProduct: async (productId: string) => {
    return await supabase
      .from('products')
      .select(`
        *,
        seller:profiles!seller_id(first_name, last_name, email),
        category:categories(name, slug),
        variants:product_variants(*)
      `)
      .eq('id', productId)
      .single();
  },

  createProduct: async (productData: any) => {
    return await supabase
      .from('products')
      .insert(productData)
      .select()
      .single();
  },

  updateProduct: async (productId: string, updates: any) => {
    return await supabase
      .from('products')
      .update(updates)
      .eq('id', productId);
  },

  deleteProduct: async (productId: string) => {
    return await supabase
      .from('products')
      .delete()
      .eq('id', productId);
  },

  // User's products (for sellers)
  getUserProducts: async (userId: string) => {
    return await supabase
      .from('products')
      .select(`
        *,
        category:categories(name, slug),
        variants:product_variants(*)
      `)
      .eq('seller_id', userId)
      .order('created_at', { ascending: false });
  },

  // Addresses
  getUserAddresses: async (userId: string) => {
    return await supabase
      .from('addresses')
      .select('*')
      .eq('user_id', userId)
      .order('is_default', { ascending: false });
  },

  createAddress: async (addressData: any) => {
    return await supabase
      .from('addresses')
      .insert(addressData)
      .select()
      .single();
  },

  updateAddress: async (addressId: string, updates: any) => {
    return await supabase
      .from('addresses')
      .update(updates)
      .eq('id', addressId);
  },

  deleteAddress: async (addressId: string) => {
    return await supabase
      .from('addresses')
      .delete()
      .eq('id', addressId);
  }
};