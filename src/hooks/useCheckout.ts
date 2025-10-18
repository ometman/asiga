import { useState, useCallback } from 'react';
import { CheckoutState, CartItem, ShippingAddress, OrderSummary, Coupon, Order } from '../types/checkout';
import { mockSavedAddresses, mockSavedPaymentMethods } from '../data/mockData';

const initialState: CheckoutState = {
  step: 'cart',
  cartItems: [],
  shippingAddress: {},
  savedAddresses: mockSavedAddresses,
  selectedPaymentMethod: null,
  savedPaymentMethods: mockSavedPaymentMethods,
  paymentData: {},
  appliedCoupon: null,
  isGuestCheckout: false,
  orderSummary: {
    subtotal: 0,
    shipping: 0,
    tax: 0,
    discount: 0,
    total: 0
  },
  completedOrder: null,
  isProcessing: false,
  errors: {}
};

export const useCheckout = () => {
  const [state, setState] = useState<CheckoutState>(initialState);

  const calculateOrderSummary = useCallback((items: CartItem[], coupon?: Coupon | null): OrderSummary => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 9.99; // Free shipping over $50
    const tax = subtotal * 0.08; // 8% tax
    
    let discount = 0;
    if (coupon) {
      if (coupon.type === 'percentage') {
        discount = (subtotal * coupon.value) / 100;
        if (coupon.maxDiscount) {
          discount = Math.min(discount, coupon.maxDiscount);
        }
      } else {
        discount = coupon.value;
      }
    }
    
    const total = subtotal + shipping + tax - discount;

    return { 
      subtotal, 
      shipping, 
      tax, 
      discount, 
      total,
      couponCode: coupon?.code 
    };
  }, []);

  const updateCartItems = useCallback((items: CartItem[]) => {
    setState(prev => {
      const orderSummary = calculateOrderSummary(items, prev.appliedCoupon);
      return { ...prev, cartItems: items, orderSummary };
    });
  }, [calculateOrderSummary]);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setState(prev => {
      const updatedItems = prev.cartItems.map(item =>
        item.productId === productId ? { ...item, quantity: Math.max(0, quantity) } : item
      ).filter(item => item.quantity > 0);
      
      const orderSummary = calculateOrderSummary(updatedItems, prev.appliedCoupon);
      return { ...prev, cartItems: updatedItems, orderSummary };
    });
  }, [calculateOrderSummary]);

  const removeItem = useCallback((productId: string) => {
    setState(prev => {
      const updatedItems = prev.cartItems.filter(item => item.productId !== productId);
      const orderSummary = calculateOrderSummary(updatedItems, prev.appliedCoupon);
      return { ...prev, cartItems: updatedItems, orderSummary };
    });
  }, [calculateOrderSummary]);

  const applyCoupon = useCallback((coupon: Coupon) => {
    setState(prev => {
      const orderSummary = calculateOrderSummary(prev.cartItems, coupon);
      return { ...prev, appliedCoupon: coupon, orderSummary };
    });
  }, [calculateOrderSummary]);

  const removeCoupon = useCallback(() => {
    setState(prev => {
      const orderSummary = calculateOrderSummary(prev.cartItems, null);
      return { ...prev, appliedCoupon: null, orderSummary };
    });
  }, [calculateOrderSummary]);

  const toggleGuestCheckout = useCallback((isGuest: boolean) => {
    setState(prev => ({ ...prev, isGuestCheckout: isGuest }));
  }, []);
  const setStep = useCallback((step: CheckoutState['step']) => {
    setState(prev => ({ ...prev, step }));
  }, []);

  const updateShippingAddress = useCallback((address: Partial<ShippingAddress>) => {
    setState(prev => ({ 
      ...prev, 
      shippingAddress: { ...prev.shippingAddress, ...address } 
    }));
  }, []);

  const selectPaymentMethod = useCallback((methodId: string) => {
    setState(prev => ({ 
      ...prev, 
      selectedPaymentMethod: methodId,
      paymentData: {} // Clear previous payment data
    }));
  }, []);

  const updatePaymentData = useCallback((data: Record<string, any>) => {
    setState(prev => ({ 
      ...prev, 
      paymentData: { ...prev.paymentData, ...data } 
    }));
  }, []);

  const setProcessing = useCallback((isProcessing: boolean) => {
    setState(prev => ({ ...prev, isProcessing }));
  }, []);

  const setErrors = useCallback((errors: Record<string, string>) => {
    setState(prev => ({ ...prev, errors }));
  }, []);

  const processOrder = useCallback(async () => {
    setProcessing(true);
    setErrors({});

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create completed order
      const completedOrder: Order = {
        id: `order_${Date.now()}`,
        orderNumber: `AS${Date.now().toString().slice(-6)}`,
        status: 'confirmed',
        items: state.cartItems,
        shippingAddress: state.shippingAddress as ShippingAddress,
        paymentMethod: state.selectedPaymentMethod || '',
        orderSummary: state.orderSummary,
        createdAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days
        trackingNumber: `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        trackingUrl: 'https://tracking.example.com'
      };

      // TODO: Implement actual payment processing
      console.log('Processing order:', {
        items: state.cartItems,
        shipping: state.shippingAddress,
        payment: {
          method: state.selectedPaymentMethod,
          data: state.paymentData
        },
        summary: state.orderSummary,
        coupon: state.appliedCoupon
      });

      setState(prev => ({ ...prev, completedOrder }));
      setStep('confirmation');
    } catch (error) {
      setErrors({ general: 'Payment failed. Please try again.' });
    } finally {
      setProcessing(false);
    }
  }, [state, setStep, setProcessing, setErrors]);

  return {
    state,
    updateCartItems,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    toggleGuestCheckout,
    setStep,
    updateShippingAddress,
    selectPaymentMethod,
    updatePaymentData,
    processOrder,
    setErrors
  };
};