import { SavedPaymentMethod, ShippingAddress, Coupon } from '../types/checkout';

export const mockSavedAddresses: ShippingAddress[] = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street',
    address2: 'Apt 4B',
    city: 'New York',
    state: 'NY',
    country: 'United States',
    postalCode: '10001',
    isDefault: true,
    addressType: 'home'
  },
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1 (555) 987-6543',
    address: '456 Business Ave',
    city: 'New York',
    state: 'NY',
    country: 'United States',
    postalCode: '10002',
    isDefault: false,
    addressType: 'work'
  }
];

export const mockSavedPaymentMethods: SavedPaymentMethod[] = [
  {
    id: '1',
    type: 'card',
    name: 'Visa ending in 4242',
    lastFour: '4242',
    expiryMonth: '12',
    expiryYear: '25',
    brand: 'visa',
    isDefault: true
  },
  {
    id: '2',
    type: 'mobile_money',
    name: 'MTN Mobile Money',
    phoneNumber: '+256 700 123 456',
    country: 'UG',
    isDefault: false
  }
];

export const mockCoupons: Coupon[] = [
  {
    code: 'WELCOME10',
    type: 'percentage',
    value: 10,
    description: '10% off your first order',
    minOrderAmount: 50,
    maxDiscount: 20
  },
  {
    code: 'SAVE20',
    type: 'fixed',
    value: 20,
    description: '$20 off orders over $100',
    minOrderAmount: 100
  },
  {
    code: 'FREESHIP',
    type: 'fixed',
    value: 9.99,
    description: 'Free shipping on any order',
    minOrderAmount: 0
  }
];

export const countries = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'UG', name: 'Uganda' },
  { code: 'KE', name: 'Kenya' },
  { code: 'GH', name: 'Ghana' },
  { code: 'NG', name: 'Nigeria' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'TZ', name: 'Tanzania' },
  { code: 'RW', name: 'Rwanda' }
];