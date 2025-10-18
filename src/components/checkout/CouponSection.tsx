import React, { useState } from 'react';
import { Tag, X, Check } from 'lucide-react';
import { Coupon } from '../../types/checkout';
import { mockCoupons } from '../../data/mockData';

interface CouponSectionProps {
  appliedCoupon: Coupon | null;
  onApplyCoupon: (coupon: Coupon) => void;
  onRemoveCoupon: () => void;
  orderSubtotal: number;
}

export const CouponSection: React.FC<CouponSectionProps> = ({
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  orderSubtotal
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [error, setError] = useState('');

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;

    setIsApplying(true);
    setError('');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const coupon = mockCoupons.find(c => c.code.toLowerCase() === couponCode.toLowerCase());

    if (!coupon) {
      setError('Invalid coupon code');
      setIsApplying(false);
      return;
    }

    if (coupon.minOrderAmount && orderSubtotal < coupon.minOrderAmount) {
      setError(`Minimum order amount is $${coupon.minOrderAmount}`);
      setIsApplying(false);
      return;
    }

    onApplyCoupon(coupon);
    setCouponCode('');
    setIsApplying(false);
  };

  const calculateDiscount = (coupon: Coupon, subtotal: number): number => {
    if (coupon.type === 'percentage') {
      const discount = (subtotal * coupon.value) / 100;
      return coupon.maxDiscount ? Math.min(discount, coupon.maxDiscount) : discount;
    }
    return coupon.value;
  };

  return (
    <div className="border-t border-gray-200 pt-4">
      {appliedCoupon ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5 text-green-600" />
              <div>
                <p className="font-medium text-green-800">Coupon Applied!</p>
                <p className="text-sm text-green-700">
                  {appliedCoupon.code} - {appliedCoupon.description}
                </p>
                <p className="text-sm text-green-600">
                  You saved ${calculateDiscount(appliedCoupon, orderSubtotal).toFixed(2)}
                </p>
              </div>
            </div>
            <button
              onClick={onRemoveCoupon}
              className="p-1 text-green-600 hover:text-green-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Tag className="w-5 h-5 text-gray-400" />
            <span className="font-medium text-gray-700">Have a coupon code?</span>
          </div>
          
          <div className="flex space-x-2">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              placeholder="Enter coupon code"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              onKeyPress={(e) => e.key === 'Enter' && handleApplyCoupon()}
            />
            <button
              onClick={handleApplyCoupon}
              disabled={!couponCode.trim() || isApplying}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm"
            >
              {isApplying ? 'Applying...' : 'Apply'}
            </button>
          </div>

          {error && (
            <p className="text-red-500 text-sm mt-2">{error}</p>
          )}

          {/* Available Coupons Hint */}
          <div className="mt-3 text-xs text-gray-500">
            <p>Try: WELCOME10, SAVE20, or FREESHIP</p>
          </div>
        </div>
      )}
    </div>
  );
};