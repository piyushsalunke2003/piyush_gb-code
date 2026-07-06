import { UtensilsCrossed, Clock, MapPin } from "lucide-react";
import Link from "next/link";

export default function FoodCartPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Your Food Order</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cart items */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 rounded-2xl bg-orange-50 flex items-center justify-center mb-4">
                <UtensilsCrossed className="w-10 h-10 text-orange-400" />
              </div>
              <h2 className="text-lg font-semibold text-gray-800">No items in your order</h2>
              <p className="text-sm text-gray-400 mt-1 max-w-sm">
                Explore restaurants near you and add your favorite dishes.
              </p>
              <Link
                href="/food"
                className="mt-6 px-6 py-2.5 bg-orange-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-600 transition-colors"
              >
                Browse Restaurants
              </Link>
            </div>
          </div>
        </div>

        {/* Order summary sidebar */}
        <div className="w-full lg:w-[340px] flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-32">
            <div className="flex items-center gap-2 bg-orange-50 rounded-xl px-3 py-2.5 mb-5">
              <MapPin className="w-4 h-4 text-orange-600 flex-shrink-0" />
              <div>
                <p className="text-xs text-orange-800 font-semibold">Delivery address</p>
                <p className="text-xs text-orange-600">Select address</p>
              </div>
            </div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Bill Details</h3>
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Item total</span>
              <span>₹0.00</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Delivery fee</span>
              <span>₹30.00</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Platform fee</span>
              <span>₹5.00</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>GST & charges</span>
              <span>₹0.00</span>
            </div>
            <div className="border-t border-gray-100 my-3" />
            <div className="flex justify-between text-base font-bold text-gray-900 mb-3">
              <span>To pay</span>
              <span>₹35.00</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-5">
              <Clock className="w-3.5 h-3.5" />
              <span>Estimated delivery: 30-40 min</span>
            </div>
            <button
              disabled
              className="w-full py-3 bg-orange-500 text-white text-sm font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Place Order
            </button>
            <p className="text-[10px] text-gray-400 text-center mt-3">
              Tip your delivery partner after checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
