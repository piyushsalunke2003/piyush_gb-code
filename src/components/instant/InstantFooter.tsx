"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const categoryLinks = [
  { name: "Fruits & Vegetables", href: "/instant/fruits-and-veggies" },
  { name: "Dairy & Bread", href: "/instant/dairy-and-bread" },
  { name: "Munchies & Snacks", href: "/instant/munchies" },
  { name: "Cold Drinks & Juices", href: "/instant/cold-drinks-and-juices" },
  { name: "Bakery & Biscuits", href: "/instant/bakery-and-biscuits" },
  { name: "Frozen & Ice Cream", href: "/instant/frozen-and-ice-cream" },
  { name: "Bath & Body Care", href: "/instant/bath-and-body" },
  { name: "Pet Care", href: "/instant/pet-care" },
  { name: "Atta, Rice & Dal", href: "#" },
  { name: "Masala, Oil & More", href: "#" },
  { name: "Baby Care", href: "#" },
  { name: "Cleaning Essentials", href: "#" },
];

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Careers", href: "/careers" },
  { name: "Blog", href: "/blog" },
  { name: "Press", href: "/press" },
  { name: "Investor Relations", href: "/investors" },
];

const partnerLinks = [
  { name: "Deliver with Us", href: "#" },
  { name: "Warehouse Partner", href: "#" },
  { name: "Franchise with Us", href: "#" },
  { name: "Sell on Instant", href: "/become-a-seller" },
];

const helpLinks = [
  { name: "Help Center", href: "/help" },
  { name: "Track Order", href: "#" },
  { name: "Returns & Refunds", href: "#" },
  { name: "FAQ", href: "#" },
  { name: "Report Issue", href: "#" },
];

const socialLinks = [
  { name: "Instagram", href: "#", icon: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )},
  { name: "Twitter", href: "#", icon: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )},
  { name: "Facebook", href: "#", icon: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396v8.01Z" />
    </svg>
  )},
  { name: "LinkedIn", href: "#", icon: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM6.807 20.452H3.863V9h2.944v11.452Z" />
    </svg>
  )},
];

const cities = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Pune",
  "Chennai", "Kolkata", "Ahmedabad", "Jaipur", "Lucknow",
  "Chandigarh", "Indore", "Kochi", "Noida", "Gurugram",
];

export default function InstantFooter() {
  return (
    <footer className="bg-[#1C1C1C] text-gray-400 mt-auto">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 pt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/instant" className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#F8CB46] flex items-center justify-center">
                <span className="text-[#1C1C1C] font-extrabold text-sm">GB</span>
              </div>
              <span className="text-white font-extrabold text-lg">Instant</span>
            </Link>
            <p className="text-sm text-[#e4e5e5] leading-relaxed mb-5 max-w-xs">
              Groceries & essentials delivered to your door in 10 minutes.
            </p>
            <div className="flex flex-col gap-2 mb-5">
              <a href="tel:1800-123-4567" className="flex items-center gap-2 text-sm text-[#e4e5e5] hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5" /> 1800-123-4567
              </a>
              <a href="mailto:instant@globalbaniya.in" className="flex items-center gap-2 text-sm text-[#e4e5e5] hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5" /> instant@globalbaniya.in
              </a>
            </div>
            {/* Social links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="w-8 h-8 rounded-lg bg-[#2A2A2A] flex items-center justify-center text-[#e4e5e5] hover:text-white hover:bg-[#333] transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Categories
            </h4>
            <ul className="flex flex-col gap-2">
              {categoryLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#e4e5e5] hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="flex flex-col gap-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#e4e5e5] hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4 mt-8">
              Partner
            </h4>
            <ul className="flex flex-col gap-2">
              {partnerLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#e4e5e5] hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help + Download */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Help
            </h4>
            <ul className="flex flex-col gap-2 mb-8">
              {helpLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#e4e5e5] hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
              Download App
            </h4>
            <div className="flex flex-col gap-2">
              <a href="#" className="flex items-center gap-2.5 bg-[#2A2A2A] hover:bg-[#333] text-white rounded-lg px-3 py-2 transition-colors w-fit">
                <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.43c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.39-1.32 2.76-2.53 3.96zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                <div>
                  <p className="text-[9px] text-gray-400 leading-none">Download on</p>
                  <p className="text-[12px] font-semibold leading-tight">App Store</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-2.5 bg-[#2A2A2A] hover:bg-[#333] text-white rounded-lg px-3 py-2 transition-colors w-fit">
                <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814 13.445 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92ZM14.445 13l2.064 2.078-8.862 5.112L14.445 13Zm4.65-2.636-2.31 1.33L14.445 12l2.34.306 2.31 1.33c.57.328.855.826.855 1.364s-.285 1.036-.855 1.364ZM7.647 3.806l8.862 5.112L14.445 11 7.647 3.806Z" />
                </svg>
                <div>
                  <p className="text-[9px] text-gray-400 leading-none">Get it on</p>
                  <p className="text-[12px] font-semibold leading-tight">Google Play</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Cities */}
        <div className="border-t border-[#2A2A2A] mt-10 pt-6">
          <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
            We deliver in
          </h4>
          <div className="flex flex-wrap gap-x-1.5 gap-y-1">
            {cities.map((city, i) => (
              <span key={city} className="text-xs text-[#e4e5e5]">
                {city}{i < cities.length - 1 && <span className="text-gray-700 ml-1.5">·</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Other platforms */}
        <div className="border-t border-[#2A2A2A] mt-6 pt-6">
          <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
            Other GlobalBaniya Platforms
          </h4>
          <div className="flex flex-wrap gap-3">
            {[
              { name: "Bazaar", href: "/bazaar", desc: "E-commerce" },
              { name: "Food", href: "/food", desc: "Restaurant delivery" },
              { name: "Services", href: "/services", desc: "Home services" },
              { name: "e-₹ wallet", href: "/erupee", desc: "Digital wallet" },
            ].map((p) => (
              <Link
                key={p.name}
                href={p.href}
                className="flex items-center gap-2 bg-[#2A2A2A] hover:bg-[#333] px-3 py-2 rounded-lg transition-colors"
              >
                <span className="text-sm text-white font-medium">{p.name}</span>
                <span className="text-[11px] text-[#e4e5e5]">{p.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2A2A2A]">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-[#afafaf]">
            © {new Date().getFullYear()} GlobalBaniya Technologies Pvt. Ltd. All rights reserved. FSSAI Lic. No. 10024011000123
          </p>
          <div className="flex items-center gap-4">
            {["Terms", "Privacy", "Cookies", "Responsible Disclosure"].map((link, i) => (
              <span key={link} className="flex items-center gap-4">
                <Link href="#" className="text-[11px] text-gray-600 hover:text-white transition-colors">
                  {link}
                </Link>
                {i < 3 && <span className="text-gray-700">·</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
