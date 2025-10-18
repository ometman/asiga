export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image: string;
  seller: {
    name: string;
    id: string;
  };
  variant?: {
    size?: string;
    color?: string;
  };
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  address2?: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  isDefault?: boolean;
  addressType?: 'home' | 'work' | 'other';
}

export interface SavedPaymentMethod {
  id: string;
  type: 'card' | 'mobile_money';
  name: string;
  lastFour?: string;
  expiryMonth?: string;
  expiryYear?: string;
  brand?: string;
  phoneNumber?: string;
  country?: string;
  isDefault: boolean;
}

export interface Coupon {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  description: string;
  minOrderAmount?: number;
  maxDiscount?: number;
  expiresAt?: string;
  usageLimit?: number;
  usedCount?: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: CartItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  orderSummary: OrderSummary;
  createdAt: string;
  estimatedDelivery?: string;
  trackingNumber?: string;
  trackingUrl?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'mobile_money' | 'digital_wallet' | 'bank_transfer';
  name: string;
  icon: string;
  description: string;
  fields: PaymentField[];
}

export interface PaymentField {
  name: string;
  label: string;
  type: 'text' | 'tel' | 'email' | 'select';
  required: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
}

export interface OrderSummary {
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  couponCode?: string;
  total: number;
}

export interface CheckoutState {
  step: 'cart' | 'shipping' | 'payment' | 'review' | 'confirmation';
  cartItems: CartItem[];
  shippingAddress: Partial<ShippingAddress>;
  savedAddresses: ShippingAddress[];
  selectedPaymentMethod: string | null;
  savedPaymentMethods: SavedPaymentMethod[];
  paymentData: Record<string, any>;
  appliedCoupon: Coupon | null;
  isGuestCheckout: boolean;
  orderSummary: OrderSummary;
  completedOrder: Order | null;
  isProcessing: boolean;
  errors: Record<string, string>;
}