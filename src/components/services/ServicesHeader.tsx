"use client";

import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import Logo from "@/components/shared/Logo";
import SearchBar from "@/components/shared/SearchBar";
import AccountMenu from "@/components/shared/AccountMenu";

const serviceTypes = [
  { name: "Plumber", href: "/services/plumber" },
  { name: "Electrician", href: "/services/electrician" },
  { name: "Cleaning", href: "/services/cleaning" },
  { name: "Salon", href: "/services/salon" },
  { name: "AC Repair", href: "/services/ac-repair" },
  { name: "Carpenter", href: "/services/carpenter" },
  { name: "Painting", href: "/services/painting" },
  { name: "Tutor", href: "/services/tutor" },
];

export default function ServicesHeader() {
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-purple-600">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2 sm:gap-3 md:gap-4">
          <Logo accentColor="text-white" />
          <SearchBar
            placeholder="Search services & professionals…"
            accentColor="hover:border-purple-300 focus-within:border-purple-300 focus-within:ring-purple-200"
            buttonBg="bg-purple-800 hover:bg-purple-900"
          />
          <div className="flex items-center gap-1 md:gap-1.5 flex-shrink-0">
            <AccountMenu
              hoverBorder="hover:border-purple-300"
              hoverBg="hover:bg-purple-500"
              hoverText="hover:text-white"
              signupColor="text-purple-600 hover:text-purple-700"
            />
            <Link
              href="/services/book"
              className="flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              <span className="text-sm font-medium hidden md:block">Bookings</span>
            </Link>
          </div>
        </div>
      </div>
      <nav className="bg-purple-700/90 backdrop-blur-sm border-b border-purple-500/30">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {serviceTypes.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="text-purple-100 hover:text-white text-sm px-3 py-2.5 whitespace-nowrap hover:bg-white/10 rounded-md transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
