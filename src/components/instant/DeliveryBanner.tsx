"use client";

import { Zap, Leaf, Clock, Truck } from "lucide-react";

const highlights = [
  { icon: Zap, text: "10 Min Delivery", color: "text-[#0C831F]" },
  { icon: Leaf, text: "Sourced Fresh", color: "text-green-600" },
  { icon: Clock, text: "Open 24×7", color: "text-amber-600" },
  { icon: Truck, text: "Free Delivery ₹99+", color: "text-blue-600" },
];

export default function DeliveryBanner() {
  return (
    <div className="bg-[#F8F8F8] border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-2">
        <div className="flex items-center justify-center gap-4 md:gap-8 overflow-x-auto scrollbar-hide">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <div
                key={h.text}
                className="flex items-center gap-1.5 flex-shrink-0"
              >
                <Icon className={`w-3.5 h-3.5 ${h.color}`} />
                <span className="text-[12px] font-semibold text-[#363636] whitespace-nowrap">
                  {h.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
