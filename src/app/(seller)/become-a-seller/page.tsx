import { Store } from "lucide-react";

export default function BecomeASellerPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-16 text-center">
      <div className="w-16 h-16 rounded-2xl bg-rose-100 flex items-center justify-center mx-auto mb-4">
        <Store className="w-8 h-8 text-rose-500" />
      </div>
      <h1 className="text-2xl font-bold text-gray-900">Become a Seller</h1>
      <p className="text-gray-500 mt-2">
        List your store, products, or services and grow with us.
      </p>
      <p className="text-sm text-gray-400 mt-1">Full page coming soon.</p>
    </div>
  );
}
