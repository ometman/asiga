import React, { useEffect } from 'react';
import { CheckoutProgress } from '../components/checkout/CheckoutProgress';
import { CartStep } from '../components/checkout/CartStep';
import { ShippingStep } from '../components/checkout/ShippingStep';
import { PaymentStep } from '../components/checkout/PaymentStep';
import { OrderTracking } from '../components/checkout/OrderTracking';
import { useCheckout } from '../hooks/useCheckout';
import { mockProducts } from '../data/mockProducts';
import { CartItem } from '../types/checkout';

export const CheckoutPage: React.FC = () => {
  const {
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
  } = useCheckout();

  // Initialize with mock cart items
  useEffect(() => {
    const mockCartItems: CartItem[] = [
      {
        id: '1',
        productId: '1',
        name: mockProducts[0].name,
        price: mockProducts[0].price,
        originalPrice: mockProducts[0].originalPrice,
        quantity: 2,
        image: mockProducts[0].image,
        seller: mockProducts[0].seller
      },
      {
        id: '2',
        productId: '2',
        name: mockProducts[1].name,
        price: mockProducts[1].price,
        originalPrice: mockProducts[1].originalPrice,
        quantity: 1,
        image: mockProducts[1].image,
        seller: mockProducts[1].seller
      }
    ];
    updateCartItems(mockCartItems);
  }, [updateCartItems]);

  const renderCurrentStep = () => {
    switch (state.step) {
      case 'cart':
        return (
          <CartStep
            items={state.cartItems}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            appliedCoupon={state.appliedCoupon}
            onApplyCoupon={applyCoupon}
            onRemoveCoupon={removeCoupon}
            isGuestCheckout={state.isGuestCheckout}
            onToggleGuestCheckout={toggleGuestCheckout}
            onNext={() => setStep('shipping')}
            orderSummary={state.orderSummary}
          />
        );

      case 'shipping':
        return (
          <ShippingStep
            shippingAddress={state.shippingAddress}
            savedAddresses={state.savedAddresses}
            isGuestCheckout={state.isGuestCheckout}
            onUpdateAddress={updateShippingAddress}
            onNext={() => setStep('payment')}
            onBack={() => setStep('cart')}
            errors={state.errors}
          />
        );

      case 'payment':
        return (
          <PaymentStep
            selectedMethod={state.selectedPaymentMethod}
            savedPaymentMethods={state.savedPaymentMethods}
            paymentData={state.paymentData}
            onSelectMethod={selectPaymentMethod}
            onUpdatePaymentData={updatePaymentData}
            onNext={() => setStep('review')}
            onBack={() => setStep('shipping')}
            isGuestCheckout={state.isGuestCheckout}
            errors={state.errors}
          />
        );

      case 'review':
        return (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Your Order</h2>
            
            {/* Order Summary */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Order Items</h3>
              {state.cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 py-3 border-b border-gray-200 last:border-b-0">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded" />
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${state.orderSummary.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{state.orderSummary.shipping === 0 ? 'Free' : `$${state.orderSummary.shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${state.orderSummary.tax.toFixed(2)}</span>
                  </div>
                  {state.orderSummary.discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({state.appliedCoupon?.code})</span>
                      <span>-${state.orderSummary.discount.toFixed(2)}</span>
                    </div>
                  )}
                </div>
                <hr className="my-3" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${state.orderSummary.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Shipping & Payment Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Shipping Address</h4>
                <div className="text-sm text-gray-600">
                  <p>{state.shippingAddress.firstName} {state.shippingAddress.lastName}</p>
                  <p>{state.shippingAddress.address}</p>
                  {state.shippingAddress.address2 && <p>{state.shippingAddress.address2}</p>}
                  <p>{state.shippingAddress.city}, {state.shippingAddress.state} {state.shippingAddress.postalCode}</p>
                  <p>{state.shippingAddress.country}</p>
                </div>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Payment Method</h4>
                <div className="text-sm text-gray-600">
                  {state.selectedPaymentMethod && (
                    <p>{paymentMethods.find(m => m.id === state.selectedPaymentMethod)?.name}</p>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={processOrder}
              disabled={state.isProcessing}
              className="w-full bg-green-600 text-white py-4 px-4 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 transition-colors"
            >
              {state.isProcessing ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        );

      case 'confirmation':
        return (
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h2>
            <p className="text-gray-600 mb-8">
              Thank you for your purchase. You will receive a confirmation email shortly.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 max-w-md mx-auto">
                <p className="text-green-800 font-medium">
                  Order #{state.completedOrder?.orderNumber}
                </p>
                <p className="text-green-700 text-sm mt-1">
                  Estimated delivery: {state.completedOrder?.estimatedDelivery && 
                    new Date(state.completedOrder.estimatedDelivery).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            {/* Order Tracking */}
            {state.completedOrder && (
              <OrderTracking order={state.completedOrder} />
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <CheckoutProgress currentStep={state.step} />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        {renderCurrentStep()}
      </div>
    </div>
  );
};