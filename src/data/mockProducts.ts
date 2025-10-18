import { Product } from '../types/product';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    price: 29.99,
    originalPrice: 59.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Electronics',
    rating: 4.5,
    reviewCount: 1247,
    inStock: true,
    seller: {
      name: 'TechGear Pro',
      rating: 4.8
    },
    tags: ['bestseller', 'deal']
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: 89.99,
    originalPrice: 149.99,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Electronics',
    rating: 4.3,
    reviewCount: 892,
    inStock: true,
    seller: {
      name: 'FitTech Solutions',
      rating: 4.6
    },
    tags: ['trending']
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    price: 19.99,
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Fashion',
    rating: 4.7,
    reviewCount: 543,
    inStock: true,
    seller: {
      name: 'EcoWear',
      rating: 4.9
    }
  },
  {
    id: '4',
    name: 'Stainless Steel Water Bottle',
    price: 24.99,
    originalPrice: 34.99,
    image: 'https://images.pexels.com/photos/1000084/pexels-photo-1000084.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Home & Garden',
    rating: 4.6,
    reviewCount: 321,
    inStock: false,
    seller: {
      name: 'HydroLife',
      rating: 4.7
    },
    tags: ['eco-friendly']
  },
  {
    id: '5',
    name: 'LED Desk Lamp',
    price: 39.99,
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Home & Garden',
    rating: 4.4,
    reviewCount: 678,
    inStock: true,
    seller: {
      name: 'BrightHome',
      rating: 4.5
    }
  },
  {
    id: '6',
    name: 'Wireless Phone Charger',
    price: 15.99,
    originalPrice: 25.99,
    image: 'https://images.pexels.com/photos/4526414/pexels-photo-4526414.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Electronics',
    rating: 4.2,
    reviewCount: 456,
    inStock: true,
    seller: {
      name: 'PowerTech',
      rating: 4.4
    },
    tags: ['deal']
  }
];