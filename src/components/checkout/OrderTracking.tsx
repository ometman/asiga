import React from 'react';
import { Package, Truck, CheckCircle, Clock, MapPin } from 'lucide-react';
import { Order } from '../../types/checkout';

interface OrderTrackingProps {
  order: Order;
}

const statusSteps = [
  { id: 'confirmed', name: 'Order Confirmed', icon: CheckCircle },
  { id: 'processing', name: 'Processing', icon: Package },
  { id: 'shipped', name: 'Shipped', icon: Truck },
  { id: 'delivered', name: 'Delivered', icon: MapPin }
];

export const OrderTracking: React.FC<OrderTrackingProps> = ({ order }) => {
  const currentStepIndex = statusSteps.findIndex(step => step.id === order.status);

  const getStatusColor = (stepIndex: number) => {
    if (stepIndex < currentStepIndex) return 'text-green-600 bg-green-100';
    if (stepIndex === currentStepIndex) return 'text-blue-600 bg-blue-100';
    return 'text-gray-400 bg-gray-100';
  };

  const getConnectorColor = (stepIndex: number) => {
    return stepIndex < currentStepIndex ? 'bg-green-500' : 'bg-gray-300';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Order #{order.orderNumber}</h3>
          <p className="text-sm text-gray-500">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Total</p>
          <p className="text-lg font-bold text-gray-900">${order.orderSummary.total.toFixed(2)}</p>
        </div>
      </div>

      {/* Tracking Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          {statusSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.id} className="flex flex-col items-center flex-1">
                <div className="flex items-center w-full">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${getStatusColor(index)}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  {index < statusSteps.length - 1 && (
                    <div className={`flex-1 h-1 mx-2 ${getConnectorColor(index)}`} />
                  )}
                </div>
                <span className="text-xs text-gray-600 mt-2 text-center">{step.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tracking Information */}
      {order.trackingNumber && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <Truck className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-blue-900">Tracking Information</span>
          </div>
          <p className="text-sm text-blue-800">
            Tracking Number: <span className="font-mono">{order.trackingNumber}</span>
          </p>
          {order.trackingUrl && (
            <a
              href={order.trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-800 underline"
            >
              Track your package →
            </a>
          )}
        </div>
      )}

      {/* Estimated Delivery */}
      {order.estimatedDelivery && (
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
          <Clock className="w-4 h-4" />
          <span>Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}</span>
        </div>
      )}

      {/* Order Items */}
      <div>
        <h4 className="font-medium text-gray-900 mb-3">Items in this order</h4>
        <div className="space-y-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center space-x-3 py-2 border-b border-gray-100 last:border-b-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 object-cover rounded-lg"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900">{item.name}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
              </div>
              <p className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping Address */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h4 className="font-medium text-gray-900 mb-2">Shipping Address</h4>
        <div className="text-sm text-gray-600">
          <p>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
          <p>{order.shippingAddress.address}</p>
          {order.shippingAddress.address2 && <p>{order.shippingAddress.address2}</p>}
          <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
          <p>{order.shippingAddress.country}</p>
        </div>
      </div>
    </div>
  );
};