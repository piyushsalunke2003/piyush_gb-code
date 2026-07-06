import { ShoppingBag, Truck, RotateCcw } from "lucide-react";
import Link from "next/link";

export default function BazaarCartPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Your Bazaar Cart</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cart items */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-blue-400" />
              </div>
              <h2 className="text-lg font-semibold text-gray-800">Your cart is empty</h2>
              <p className="text-sm text-gray-400 mt-1 max-w-sm">
                Browse millions of products on Bazaar and add items to your cart.
              </p>
              <Link
                href="/bazaar"
                className="mt-6 px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          </div>
        </div>

        {/* Order summary sidebar */}
        <div className="w-full lg:w-[340px] flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-32">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Order Summary</h3>
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Subtotal</span>
              <span>₹0.00</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
            <div className="border-t border-gray-100 my-3" />
            <div className="flex justify-between text-base font-bold text-gray-900 mb-5">
              <span>Total</span>
              <span>₹0.00</span>
            </div>
            <button
              disabled
              className="w-full py-3 bg-blue-600 text-white text-sm font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Proceed to Checkout
            </button>
            <div className="flex items-center gap-4 mt-5 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <Truck className="w-3.5 h-3.5" />
                <span>Free delivery over ₹499</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <RotateCcw className="w-3.5 h-3.5" />
                <span>7-day returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
