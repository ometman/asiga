// import { createClient } from '@supabase/supabase-js';
// import { Database } from '../../types/database';

// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// if (!supabaseUrl || !supabaseAnonKey) {
//   throw new Error('Missing Supabase environment variables');
// }

// export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
//   auth: {
//     autoRefreshToken: true,
//     persistSession: true,
//     detectSessionInUrl: true
//   }
// });

// // Auth helpers
// export const auth = {
//   // signUp: async (email: string, password: string, userData?: any) => {
//   //   try {
//   //     const { data, error } = await supabase.auth.signUp({
//   //       email,
//   //       password,
//   //       options: {
//   //         data: {
//   //           first_name: userData?.first_name || null,
//   //           last_name: userData?.last_name || null,
//   //           phone: userData?.phone || null,
//   //           role: userData?.role || 'buyer'
//   //         }
//   //       }
//   //     });
      
//   //     if (error) {
//   //       console.error('Signup error:', error);
//   //       throw error;
//   //     }
      
//   //     // If user was created successfully, create their profile
//   //     if (data.user) {
//   //       const { error: profileError } = await supabase
//   //         .from('profiles')
//   //         .insert({
//   //           id: data.user.id,
//   //           first_name: userData?.first_name || null,
//   //           last_name: userData?.last_name || null,
//   //           phone: userData?.phone || null,
//   //         });
//   //     }
      
//   //     return { data, error: null };
//   //   } catch (err) {
//   //     console.error('Auth signup failed:', err);
//   //     return { data: null, error: err };
//   //   }
//   signUp: async (email: string, password: string, userData?: any) => {
//     try {
//       const { data, error } = await supabase.auth.signUp({
//         email,
//         password,
//         options: {
//           data: {
//             first_name: userData?.first_name || null,
//             last_name: userData?.last_name || null,
//             phone: userData?.phone || null,
//             role: userData?.role || 'buyer'
//           }
//         }
//       });
  
//       if (error) {
//         console.error('Signup error:', error);
//         throw error;
//       }
  
//       // No need to insert into profiles manually here
//       return { data, error: null };
//     } catch (err) {
//       console.error('Auth signup failed:', err);
//       return { data: null, error: err };
//     } 
//   },

//   signIn: async (email: string, password: string) => {
//     try {
//       const { data, error } = await supabase.auth.signInWithPassword({
//         email,
//         password
//       });
      
//       if (error) {
//         console.error('Signin error:', error);
//         throw error;
//       }
      
//       return { data, error: null };
//     } catch (err) {
//       console.error('Auth signin failed:', err);
//       return { data: null, error: err };
//     }
//   },

//   signOut: async () => {
//     return await supabase.auth.signOut();
//   },

//   getCurrentUser: async () => {
//     const { data: { user } } = await supabase.auth.getUser();
//     return user;
//   },

//   getCurrentSession: async () => {
//     const { data: { session } } = await supabase.auth.getSession();
//     return session;
//   }
// };

// // Database helpers
// export const db = {
//   // Profiles
//   getProfile: async (userId: string) => {
//     return await supabase
//       .from('profiles')
//       .select('*')
//       .eq('id', userId)
//       .single();
//   },

//   updateProfile: async (userId: string, updates: any) => {
//     return await supabase
//       .from('profiles')
//       .update(updates)
//       .eq('id', userId);
//   },

//   // Categories
//   getCategories: async () => {
//     return await supabase
//       .from('categories')
//       .select('*')
//       .eq('is_active', true)
//       .order('name');
//   },

//   // Products
//   getProducts: async (filters?: any) => {
//     let query = supabase
//       .from('products')
//       .select(`
//         *,
//         seller:profiles!seller_id(first_name, last_name, email),
//         category:categories(name, slug)
//       `)
//       .eq('status', 'active');

//     if (filters?.category) {
//       query = query.eq('category_id', filters.category);
//     }

//     if (filters?.search) {
//       query = query.ilike('name', `%${filters.search}%`);
//     }

//     return await query.order('created_at', { ascending: false });
//   },

//   getProduct: async (productId: string) => {
//     return await supabase
//       .from('products')
//       .select(`
//         *,
//         seller:profiles!seller_id(first_name, last_name, email),
//         category:categories(name, slug),
//         variants:product_variants(*)
//       `)
//       .eq('id', productId)
//       .single();
//   },

//   createProduct: async (productData: any) => {
//     return await supabase
//       .from('products')
//       .insert(productData)
//       .select()
//       .single();
//   },

//   updateProduct: async (productId: string, updates: any) => {
//     return await supabase
//       .from('products')
//       .update(updates)
//       .eq('id', productId);
//   },

//   deleteProduct: async (productId: string) => {
//     return await supabase
//       .from('products')
//       .delete()
//       .eq('id', productId);
//   },

//   // User's products (for sellers)
//   getUserProducts: async (userId: string) => {
//     return await supabase
//       .from('products')
//       .select(`
//         *,
//         category:categories(name, slug),
//         variants:product_variants(*)
//       `)
//       .eq('seller_id', userId)
//       .order('created_at', { ascending: false });
//   },

//   // Addresses
//   getUserAddresses: async (userId: string) => {
//     return await supabase
//       .from('addresses')
//       .select('*')
//       .eq('user_id', userId)
//       .order('is_default', { ascending: false });
//   },

//   createAddress: async (addressData: any) => {
//     return await supabase
//       .from('addresses')
//       .insert(addressData)
//       .select()
//       .single();
//   },

//   updateAddress: async (addressId: string, updates: any) => {
//     return await supabase
//       .from('addresses')
//       .update(updates)
//       .eq('id', addressId);
//   },

//   deleteAddress: async (addressId: string) => {
//     return await supabase
//       .from('addresses')
//       .delete()
//       .eq('id', addressId);
//   }
// };


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Phone, UserPlus } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'buyer' as 'buyer' | 'seller'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsLoading(false);
      return;
    }

    try {
      await signUp(formData.email, formData.password, {
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone,
        role: formData.role
      });
      navigate('/confirm-email');
    } catch (err: any) {
      setError(err.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <UserPlus className="h-12 w-12 text-indigo-600" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Or{' '}
          <Link
            to="/login"
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            sign in to your existing account
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                  First name
                </label>
                <div className="mt-1 relative">
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="appearance-none block w-full px-3 py-2 pl-10 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="First name"
                  />
                  <User className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
                </div>
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                  Last name
                </label>
                <div className="mt-1 relative">
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="appearance-none block w-full px-3 py-2 pl-10 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="Last name"
                  />
                  <User className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div className="mt-1 relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 pl-10 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Enter your email"
                />
                <Mail className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                Phone number (optional)
              </label>
              <div className="mt-1 relative">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 pl-10 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Enter your phone number"
                />
                <Phone className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                Account type
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <option value="buyer">Buyer</option>
                <option value="seller">Seller</option>
              </select>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-1 relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 pl-10 pr-10 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Enter your password"
                />
                <Lock className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                Confirm password
              </label>
              <div className="mt-1 relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 pl-10 pr-10 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Confirm your password"
                />
                <Lock className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Creating account...' : 'Create account'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};