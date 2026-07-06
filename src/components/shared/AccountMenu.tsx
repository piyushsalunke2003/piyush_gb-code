"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { User, ChevronDown } from "lucide-react";
import { useClickOutside } from "@/hooks/useClickOutside";
import { loginMenuItems } from "@/config/navigation";

type AccountMenuProps = {
  hoverBorder?: string;
  hoverBg?: string;
  hoverText?: string;
  signupColor?: string;
};

export default function AccountMenu({
  hoverBorder = "hover:border-green-500",
  hoverBg = "hover:bg-green-50",
  hoverText = "hover:text-green-700",
  signupColor = "text-green-600 hover:text-green-700",
}: AccountMenuProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useClickOutside<HTMLDivElement>(close);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-lg border border-gray-200 ${hoverBorder} ${hoverBg} transition-all text-gray-700 ${hoverText}`}
      >
        <User className="w-4 h-4" />
        <span className="text-sm font-medium hidden md:block">Login</span>
        <ChevronDown className="w-3 h-3 text-gray-400 hidden md:block" />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg w-56 z-50">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-800">New customer?</p>
            <Link
              href="/signup"
              className={`text-sm font-medium ${signupColor}`}
              onClick={close}
            >
              Sign Up
            </Link>
          </div>
          <div className="py-1">
            {loginMenuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={close}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Icon className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
