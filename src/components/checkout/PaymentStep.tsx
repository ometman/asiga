import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CreditCard, Smartphone, Wallet } from 'lucide-react';
import { SavedPaymentMethod } from '../../types/checkout';
import { paymentMethods } from '../../data/paymentMethods';

interface PaymentStepProps {
  selectedMethod: string | null;
  savedPaymentMethods: SavedPaymentMethod[];
  paymentData: Record<string, any>;
  onSelectMethod: (methodId: string) => void;
  onUpdatePaymentData: (data: Record<string, any>) => void;
  onNext: () => void;
  onBack: () => void;
  isGuestCheckout: boolean;
  errors: Record<string, string>;
}

export const PaymentStep: React.FC<PaymentStepProps> = ({
  selectedMethod,
  savedPaymentMethods,
  paymentData,
  onSelectMethod,
  onUpdatePaymentData,
  onNext,
  onBack,
  isGuestCheckout,
  errors
}) => {
  const [useNewPayment, setUseNewPayment] = useState(savedPaymentMethods.length === 0 || isGuestCheckout);
  const [selectedSavedMethodId, setSelectedSavedMethodId] = useState<string>('');

  const handleFieldChange = (field: string, value: string) => {
    onUpdatePaymentData({ [field]: value });
  };

  const handleSelectSavedMethod = (method: SavedPaymentMethod) => {
    setSelectedSavedMethodId(method.id);
    onSelectMethod(method.type);
    setUseNewPayment(false);
  };

  const handleSelectNewMethod = (methodId: string) => {
    onSelectMethod(methodId);
    setUseNewPayment(true);
    setSelectedSavedMethodId('');
  };

  const validateAndNext = () => {
    if (!selectedMethod) {
      return;
    }

    const selectedPaymentMethod = paymentMethods.find(m => m.id === selectedMethod);
    if (!selectedPaymentMethod) return;

    const newErrors: Record<string, string> = {};

    // Validate required fields for new payment methods
    if (useNewPayment) {
      selectedPaymentMethod.fields.forEach(field => {
        if (field.required && !paymentData[field.name]) {
          newErrors[field.name] = `${field.label} is required`;
        }
      });
    }

    if (Object.keys(newErrors).length === 0) {
      onNext();
    }
  };

  const getPaymentIcon = (type: string) => {
    switch (type) {
      case 'card':
        return <CreditCard className="w-5 h-5" />;
      case 'mobile_money':
        return <Smartphone className="w-5 h-5" />;
      case 'digital_wallet':
        return <Wallet className="w-5 h-5" />;
      default:
        return <CreditCard className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>

      {/* Guest Checkout Notice */}
      {isGuestCheckout && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-blue-800 text-sm">
            👤 Checking out as guest. <button className="text-blue-600 underline">Sign in</button> to save payment methods.
          </p>
        </div>
      )}

      {/* Saved Payment Methods */}
      {!isGuestCheckout && savedPaymentMethods.length > 0 && (
        <div className="mb-8">
          <h3 className="font-semibold text-gray-900 mb-4">Choose a saved payment method</h3>
          <div className="space-y-3">
            {savedPaymentMethods.map((method) => (
              <div
                key={method.id}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedSavedMethodId === method.id && !useNewPayment
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleSelectSavedMethod(method)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getPaymentIcon(method.type)}
                    <div>
                      <p className="font-medium text-gray-900">
                        {method.name}
                        {method.isDefault && (
                          <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                            Default
                          </span>
                        )}
                      </p>
                      {method.type === 'card' && method.lastFour && (
                        <p className="text-sm text-gray-600">
                          •••• •••• •••• {method.lastFour}
                        </p>
                      )}
                      {method.type === 'mobile_money' && method.phoneNumber && (
                        <p className="text-sm text-gray-600">
                          {method.phoneNumber}
                        </p>
                      )}
                    </div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 ${
                      selectedSavedMethodId === method.id && !useNewPayment
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {selectedSavedMethodId === method.id && !useNewPayment && (
                      <div className="w-full h-full rounded-full bg-white scale-50"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setUseNewPayment(true)}
            className="mt-4 flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            <span>Add new payment method</span>
          </button>
        </div>
      )}

      {/* New Payment Method */}
      {(useNewPayment || isGuestCheckout || savedPaymentMethods.length === 0) && (
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            {useNewPayment ? 'New payment method' : 'Payment method'}
          </h3>

          {/* Payment Method Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedMethod === method.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleSelectNewMethod(method.id)}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{method.icon}</span>
                  <div>
                    <p className="font-medium text-gray-900">{method.name}</p>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Payment Form Fields */}
          {selectedMethod && (
            <div>
              {(() => {
                const selectedPaymentMethod = paymentMethods.find(m => m.id === selectedMethod);
                if (!selectedPaymentMethod || selectedPaymentMethod.fields.length === 0) {
                  return (
                    <div className="text-center py-8">
                      <p className="text-gray-600">
                        You'll be redirected to complete payment with {selectedPaymentMethod?.name}
                      </p>
                    </div>
                  );
                }

                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedPaymentMethod.fields.map((field) => (
                      <div key={field.name} className={field.name === 'cardNumber' || field.name === 'phoneNumber' ? 'md:col-span-2' : ''}>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {field.label} {field.required && <span className="text-red-500">*</span>}
                        </label>
                        {field.type === 'select' ? (
                          <select
                            value={paymentData[field.name] || ''}
                            onChange={(e) => handleFieldChange(field.name, e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Select {field.label.toLowerCase()}</option>
                            {field.options?.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type}
                            value={paymentData[field.name] || ''}
                            onChange={(e) => handleFieldChange(field.name, e.target.value)}
                            placeholder={field.placeholder}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        )}
                        {errors[field.name] && (
                          <p className="text-red-500 text-sm mt-1">{errors[field.name]}</p>
                        )}
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          )}

          {/* Save Payment Method Option */}
          {!isGuestCheckout && selectedMethod && (
            <div className="mt-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">Save this payment method for future orders</span>
              </label>
            </div>
          )}
        </div>
      )}

      {/* Security Notice */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">✓</span>
          </div>
          <div>
            <p className="text-green-800 font-medium text-sm">Secure Payment</p>
            <p className="text-green-700 text-sm">Your payment information is encrypted and secure</p>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Shipping</span>
        </button>

        <button
          onClick={validateAndNext}
          disabled={!selectedMethod}
          className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          <span>Review Order</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};