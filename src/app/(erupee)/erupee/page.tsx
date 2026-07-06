import { Wallet } from "lucide-react";

export default function ERupeePage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-16 text-center">
      <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto mb-4">
        <Wallet className="w-8 h-8 text-emerald-600" />
      </div>
      <h1 className="text-2xl font-bold text-gray-900">e-₹ wallet</h1>
      <p className="text-gray-500 mt-2">
        Pay, send money, and earn rewards — all in one digital wallet.
      </p>
      <p className="text-sm text-gray-400 mt-1">Full page coming soon.</p>
    </div>
  );
}
