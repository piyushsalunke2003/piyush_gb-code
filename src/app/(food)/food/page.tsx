import { UtensilsCrossed } from "lucide-react";

export default function FoodPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-16 text-center">
      <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mx-auto mb-4">
        <UtensilsCrossed className="w-8 h-8 text-orange-500" />
      </div>
      <h1 className="text-2xl font-bold text-gray-900">Food</h1>
      <p className="text-gray-500 mt-2">
        Order from thousands of restaurants near you.
      </p>
      <p className="text-sm text-gray-400 mt-1">Full page coming soon.</p>
    </div>
  );
}
