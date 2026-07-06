import { Wrench, Calendar, Clock, Shield } from "lucide-react";
import Link from "next/link";

export default function ServicesBookPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Book a Service</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Booking area */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 rounded-2xl bg-purple-50 flex items-center justify-center mb-4">
                <Wrench className="w-10 h-10 text-purple-400" />
              </div>
              <h2 className="text-lg font-semibold text-gray-800">No service selected</h2>
              <p className="text-sm text-gray-400 mt-1 max-w-sm">
                Browse our trusted professionals and book the service you need.
              </p>
              <Link
                href="/services"
                className="mt-6 px-6 py-2.5 bg-purple-600 text-white text-sm font-semibold rounded-lg hover:bg-purple-700 transition-colors"
              >
                Browse Services
              </Link>
            </div>
          </div>
        </div>

        {/* Booking summary sidebar */}
        <div className="w-full lg:w-[340px] flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-32">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-5">Booking Summary</h3>

            <div className="flex items-center gap-3 bg-purple-50 rounded-xl px-3 py-3 mb-3">
              <Calendar className="w-4 h-4 text-purple-600 flex-shrink-0" />
              <div>
                <p className="text-xs text-purple-800 font-semibold">Preferred date</p>
                <p className="text-xs text-purple-600">Select a date</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-purple-50 rounded-xl px-3 py-3 mb-5">
              <Clock className="w-4 h-4 text-purple-600 flex-shrink-0" />
              <div>
                <p className="text-xs text-purple-800 font-semibold">Preferred time slot</p>
                <p className="text-xs text-purple-600">Select a time</p>
              </div>
            </div>

            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Service charge</span>
              <span>₹0.00</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Visiting fee</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
            <div className="border-t border-gray-100 my-3" />
            <div className="flex justify-between text-base font-bold text-gray-900 mb-5">
              <span>Total</span>
              <span>₹0.00</span>
            </div>
            <button
              disabled
              className="w-full py-3 bg-purple-600 text-white text-sm font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Confirm Booking
            </button>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-4 justify-center">
              <Shield className="w-3.5 h-3.5" />
              <span>Verified professionals only</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
