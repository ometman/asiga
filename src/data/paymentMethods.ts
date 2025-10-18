import { PaymentMethod } from '../types/checkout';

export const paymentMethods: PaymentMethod[] = [
  {
    id: 'card',
    type: 'card',
    name: 'Credit/Debit Card',
    icon: '💳',
    description: 'Visa, Mastercard, American Express',
    fields: [
      { name: 'cardNumber', label: 'Card Number', type: 'text', required: true, placeholder: '1234 5678 9012 3456' },
      { name: 'expiryDate', label: 'Expiry Date', type: 'text', required: true, placeholder: 'MM/YY' },
      { name: 'cvv', label: 'CVV', type: 'text', required: true, placeholder: '123' },
      { name: 'cardName', label: 'Name on Card', type: 'text', required: true, placeholder: 'John Doe' }
    ]
  },
  {
    id: 'mtn_momo',
    type: 'mobile_money',
    name: 'MTN Mobile Money',
    icon: '📱',
    description: 'Pay with your MTN Mobile Money account',
    fields: [
      { name: 'phoneNumber', label: 'Phone Number', type: 'tel', required: true, placeholder: '+256 700 123 456' },
      { 
        name: 'country', 
        label: 'Country', 
        type: 'select', 
        required: true,
        options: [
          { value: 'UG', label: 'Uganda' },
          { value: 'GH', label: 'Ghana' },
          { value: 'RW', label: 'Rwanda' },
          { value: 'ZM', label: 'Zambia' }
        ]
      }
    ]
  },
  {
    id: 'airtel_money',
    type: 'mobile_money',
    name: 'Airtel Money',
    icon: '📲',
    description: 'Pay with your Airtel Money account',
    fields: [
      { name: 'phoneNumber', label: 'Phone Number', type: 'tel', required: true, placeholder: '+256 750 123 456' },
      { 
        name: 'country', 
        label: 'Country', 
        type: 'select', 
        required: true,
        options: [
          { value: 'UG', label: 'Uganda' },
          { value: 'KE', label: 'Kenya' },
          { value: 'TZ', label: 'Tanzania' },
          { value: 'RW', label: 'Rwanda' }
        ]
      }
    ]
  },
  {
    id: 'mpesa',
    type: 'mobile_money',
    name: 'M-Pesa',
    icon: '💚',
    description: 'Pay with M-Pesa mobile money',
    fields: [
      { name: 'phoneNumber', label: 'Phone Number', type: 'tel', required: true, placeholder: '+254 700 123 456' },
      { 
        name: 'country', 
        label: 'Country', 
        type: 'select', 
        required: true,
        options: [
          { value: 'KE', label: 'Kenya' },
          { value: 'TZ', label: 'Tanzania' },
          { value: 'MZ', label: 'Mozambique' }
        ]
      }
    ]
  },
  {
    id: 'paypal',
    type: 'digital_wallet',
    name: 'PayPal',
    icon: '🅿️',
    description: 'Pay with your PayPal account',
    fields: [
      { name: 'email', label: 'PayPal Email', type: 'email', required: true, placeholder: 'your@email.com' }
    ]
  },
  {
    id: 'apple_pay',
    type: 'digital_wallet',
    name: 'Apple Pay',
    icon: '🍎',
    description: 'Pay with Touch ID or Face ID',
    fields: []
  },
  {
    id: 'google_pay',
    type: 'digital_wallet',
    name: 'Google Pay',
    icon: '🔵',
    description: 'Pay with Google Pay',
    fields: []
  }
];