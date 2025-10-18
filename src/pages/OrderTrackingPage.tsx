import React, { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle, Clock, MapPin, Phone, Mail } from 'lucide-react';

interface OrderStatus {
  id: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  timestamp: string;
  description: string;
}

interface TrackingInfo {
  orderId: string;
  trackingNumber: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  estimatedDelivery: string;
  currentLocation: string;
  statusHistory: OrderStatus[];
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
    image: string;
  }>;
}

const OrderTrackingPage: React.FC = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingInfo, setTrackingInfo] = useState<TrackingInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Mock tracking data for demonstration
  const mockTrackingInfo: TrackingInfo = {
    orderId: 'ORD-2024-001',
    trackingNumber: 'TRK123456789',
    status: 'shipped',
    estimatedDelivery: '2024-01-20',
    currentLocation: 'Distribution Center - New York',
    statusHistory: [
      {
        id: '1',
        status: 'pending',
        timestamp: '2024-01-15T10:00:00Z',
        description: 'Order placed and payment confirmed'
      },
      {
        id: '2',
        status: 'confirmed',
        timestamp: '2024-01-16T14:30:00Z',
        description: 'Order confirmed and being prepared'
      },
      {
        id: '3',
        status: 'shipped',
        timestamp: '2024-01-17T09:15:00Z',
        description: 'Package shipped from warehouse'
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      address: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      phone: '+1 (555) 123-4567'
    },
    items: [
      {
        id: '1',
        name: 'Wireless Bluetooth Headphones',
        quantity: 1,
        price: 99.99,
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=300'
      },
      {
        id: '2',
        name: 'Phone Case',
        quantity: 2,
        price: 19.99,
        image: 'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg?auto=compress&cs=tinysrgb&w=300'
      }
    ]
  };

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) {
      setError('Please enter a tracking number');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      if (trackingNumber === 'TRK123456789') {
        setTrackingInfo(mockTrackingInfo);
      } else {
        setError('Tracking number not found. Please check and try again.');
        setTrackingInfo(null);
      }
      setLoading(false);
    }, 1000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5" />;
      case 'confirmed':
        return <Package className="w-5 h-5" />;
      case 'shipped':
        return <Truck className="w-5 h-5" />;
      case 'delivered':
        return <CheckCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string, isActive: boolean = false) => {
    const baseClasses = isActive ? 'text-white' : '';
    switch (status) {
      case 'pending':
        return isActive ? 'bg-yellow-500' : 'text-yellow-600 bg-yellow-100';
      case 'confirmed':
        return isActive ? 'bg-blue-500' : 'text-blue-600 bg-blue-100';
      case 'shipped':
        return isActive ? 'bg-purple-500' : 'text-purple-600 bg-purple-100';
      case 'delivered':
        return isActive ? 'bg-green-500' : 'text-green-600 bg-green-100';
      default:
        return isActive ? 'bg-gray-500' : 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Track Your Order</h1>
          <p className="text-gray-600">Enter your tracking number to see the latest updates</p>
        </div>

        {/* Tracking Form */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <form onSubmit={handleTrackOrder} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Enter tracking number (try: TRK123456789)"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Tracking...' : 'Track Order'}
            </button>
          </form>
          
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600">{error}</p>
            </div>
          )}
        </div>

        {/* Tracking Results */}
        {trackingInfo && (
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Order #{trackingInfo.orderId}</h2>
                  <p className="text-gray-600">Tracking: {trackingInfo.trackingNumber}</p>
                </div>
                <div className="mt-2 sm:mt-0">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(trackingInfo.status, true)}`}>
                    {getStatusIcon(trackingInfo.status)}
                    <span className="ml-2 capitalize">{trackingInfo.status}</span>
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  Current Location: {trackingInfo.currentLocation}
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  Estimated Delivery: {new Date(trackingInfo.estimatedDelivery).toLocaleDateString()}
                </div>
              </div>
            </div>

            {/* Status Timeline */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Order Status</h3>
              
              <div className="relative">
                {trackingInfo.statusHistory.map((status, index) => (
                  <div key={status.id} className="flex items-start mb-6 last:mb-0">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full ${getStatusColor(status.status, true)} flex-shrink-0`}>
                      {getStatusIcon(status.status)}
                    </div>
                    
                    {index < trackingInfo.statusHistory.length - 1 && (
                      <div className="absolute left-5 top-10 w-0.5 h-6 bg-gray-300"></div>
                    )}
                    
                    <div className="ml-4 flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <h4 className="font-medium text-gray-900 capitalize">{status.status}</h4>
                        <span className="text-sm text-gray-500 mt-1 sm:mt-0">
                          {new Date(status.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-gray-600 mt-1">{status.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping Address</h3>
              <div className="text-gray-600">
                <p className="font-medium text-gray-900">{trackingInfo.shippingAddress.name}</p>
                <p>{trackingInfo.shippingAddress.address}</p>
                <p>{trackingInfo.shippingAddress.city}, {trackingInfo.shippingAddress.state} {trackingInfo.shippingAddress.zipCode}</p>
                <div className="flex items-center mt-2">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>{trackingInfo.shippingAddress.phone}</span>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h3>
              <div className="space-y-4">
                {trackingInfo.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{item.name}</h4>
                      <p className="text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Need Help?</h3>
              <p className="text-gray-600 mb-4">
                If you have any questions about your order, our customer support team is here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:support@example.com"
                  className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Support
                </a>
                <a
                  href="tel:+1-555-123-4567"
                  className="flex items-center justify-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Support
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export { OrderTrackingPage };