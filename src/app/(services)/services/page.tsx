import { Wrench } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-16 text-center">
      <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-4">
        <Wrench className="w-8 h-8 text-purple-600" />
      </div>
      <h1 className="text-2xl font-bold text-gray-900">Services for You</h1>
      <p className="text-gray-500 mt-2">
        Book trusted professionals for any home or business service.
      </p>
      <p className="text-sm text-gray-400 mt-1">Full page coming soon.</p>
    </div>
  );
}
