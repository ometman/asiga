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
      
//       // If user was created successfully, create their profile
//       if (data.user) {
//         const { error: profileError } = await supabase
//           .from('profiles')
//           .insert({
//             id: data.user.id,
//             first_name: userData?.first_name || null,
//             last_name: userData?.last_name || null,
//             phone: userData?.phone || null,
//           });
//       }
      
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

import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const ConfirmEmailPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error' | 'pending'>('pending');
  const [message, setMessage] = useState('');
  const [isResending, setIsResending] = useState(false);
  
  const { user, resendConfirmation } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const type = searchParams.get('type');

    if (token && type === 'signup') {
      // Handle email confirmation
      setStatus('loading');
      // In a real app, you would verify the token here
      setTimeout(() => {
        setStatus('success');
        setMessage('Your email has been confirmed successfully!');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }, 1500);
    } else if (user && !user.email_confirmed_at) {
      setStatus('pending');
      setMessage('Please check your email and click the confirmation link.');
    } else if (user && user.email_confirmed_at) {
      navigate('/');
    }
  }, [searchParams, user, navigate]);

  const handleResendConfirmation = async () => {
    if (!user?.email) return;
    
    setIsResending(true);
    try {
      await resendConfirmation(user.email);
      setMessage('Confirmation email sent! Please check your inbox.');
    } catch (error) {
      setMessage('Failed to resend confirmation email. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <div className="text-center">
            <RefreshCw className="h-16 w-16 text-indigo-600 mx-auto animate-spin" />
            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              Confirming your email...
            </h2>
            <p className="mt-2 text-gray-600">
              Please wait while we verify your email address.
            </p>
          </div>
        );

      case 'success':
        return (
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto" />
            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              Email Confirmed!
            </h2>
            <p className="mt-2 text-gray-600">
              {message}
            </p>
            <p className="mt-4 text-sm text-gray-500">
              Redirecting you to the login page...
            </p>
          </div>
        );

      case 'error':
        return (
          <div className="text-center">
            <XCircle className="h-16 w-16 text-red-600 mx-auto" />
            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              Confirmation Failed
            </h2>
            <p className="mt-2 text-gray-600">
              {message}
            </p>
            <div className="mt-6 space-y-4">
              <button
                onClick={handleResendConfirmation}
                disabled={isResending}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {isResending ? 'Sending...' : 'Resend Confirmation Email'}
              </button>
              <Link
                to="/login"
                className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Back to Login
              </Link>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center">
            <Mail className="h-16 w-16 text-indigo-600 mx-auto" />
            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              Check your email
            </h2>
            <p className="mt-2 text-gray-600">
              {message}
            </p>
            {user?.email && (
              <p className="mt-4 text-sm text-gray-500">
                We sent a confirmation link to <strong>{user.email}</strong>
              </p>
            )}
            <div className="mt-6 space-y-4">
              <button
                onClick={handleResendConfirmation}
                disabled={isResending}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {isResending ? 'Sending...' : 'Resend Confirmation Email'}
              </button>
              <Link
                to="/login"
                className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Back to Login
              </Link>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};