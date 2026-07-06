"use client";

import Link from "next/link";
import {
  ShoppingBag,
  Zap,
  UtensilsCrossed,
  Wrench,
  Wallet,
  Store,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Shield,
  Truck,
  RefreshCw,
  HeadphonesIcon,
} from "lucide-react";

/* ─── Data ────────────────────────────────────────────────── */

const trustBadges = [
  { icon: Shield, label: "Secure Payments", sub: "256-bit SSL encrypted" },
  { icon: Truck, label: "Fast Delivery", sub: "10 min to 5 days" },
  { icon: RefreshCw, label: "Easy Returns", sub: "7-day hassle-free" },
  { icon: HeadphonesIcon, label: "24/7 Support", sub: "We're always here" },
];

const platformLinks = [
  { name: "Bazaar", href: "/bazaar", icon: ShoppingBag },
  { name: "Instant", href: "/instant", icon: Zap },
  { name: "Food", href: "/food", icon: UtensilsCrossed },
  { name: "Services for You", href: "/services", icon: Wrench },
  { name: "e-₹ wallet", href: "/erupee", icon: Wallet },
  { name: "Become a Seller", href: "/become-a-seller", icon: Store },
];

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Careers", href: "/careers" },
  { name: "Press & Media", href: "/press" },
  { name: "Investor Relations", href: "/investors" },
  { name: "Blog", href: "/blog" },
  { name: "Sustainability", href: "/sustainability" },
];

const helpLinks = [
  { name: "Help Center", href: "/help" },
  { name: "Track your Order", href: "/track" },
  { name: "Returns & Refunds", href: "/returns" },
  { name: "Payment Options", href: "/payments" },
  { name: "Report a Problem", href: "/report" },
  { name: "Community Forum", href: "/community" },
];

const legalLinks = [
  { name: "Terms of Service", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Cookie Policy", href: "/cookies" },
  { name: "Grievance Officer", href: "/grievance" },
];

function VisaLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none">
      <rect width="48" height="32" rx="4" fill="#fff" stroke="#e5e7eb" strokeWidth="1" />
      <path d="M19.5 21h-3l1.9-11.5h3L19.5 21Zm12.8-11.2c-.6-.2-1.5-.5-2.7-.5-3 0-5.1 1.5-5.1 3.7 0 1.6 1.5 2.5 2.6 3.1 1.2.6 1.6.9 1.6 1.4 0 .8-.9 1.1-1.8 1.1-1.2 0-1.9-.2-2.9-.6l-.4-.2-.4 2.5c.7.3 2.1.6 3.5.6 3.2 0 5.2-1.5 5.3-3.8 0-1.3-.8-2.2-2.5-3-.8-.5-1.7-1-1.7-1.5s.6-1 1.7-1c1 0 1.7.2 2.2.4l.3.1.3-2.3Zm7.9-.3h-2.3c-.7 0-1.3.2-1.6.9L32 21h3.2l.6-1.7h3.9l.4 1.7H43L40.2 9.5Zm-3.4 8.3 1.6-4.2.5 2 .4 2.2h-2.5ZM16.4 9.5l-2.8 7.8-.3-1.5c-.5-1.7-2.1-3.6-3.9-4.5l2.7 9.7h3.2l4.8-11.5h-3.7Z" fill="#1a1f71" />
      <path d="M11.1 9.5H6.2l-.1.3c3.8.9 6.3 3.2 7.3 5.9l-1-5.2c-.2-.7-.7-1-1.3-1Z" fill="#f9a51a" />
    </svg>
  );
}

function MastercardLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none">
      <rect width="48" height="32" rx="4" fill="#fff" stroke="#e5e7eb" strokeWidth="1" />
      <circle cx="19" cy="16" r="8" fill="#eb001b" />
      <circle cx="29" cy="16" r="8" fill="#f79e1b" />
      <path d="M24 9.8a8 8 0 0 1 0 12.4 8 8 0 0 1 0-12.4Z" fill="#ff5f00" />
    </svg>
  );
}

function RuPayLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none">
      <rect width="48" height="32" rx="4" fill="#fff" stroke="#e5e7eb" strokeWidth="1" />
      <path d="M6 18.5h3.2c1.5 0 2.4-.8 2.4-2s-.9-2-2.4-2H6v4Zm1.2-3h1.9c.8 0 1.3.4 1.3 1s-.5 1-1.3 1H7.2v-2Z" fill="#097A44" />
      <path d="M12.5 18.5h1.2v-1.7h.8l1.1 1.7h1.4l-1.3-1.9c.7-.2 1.1-.8 1.1-1.5 0-1-.7-1.6-1.8-1.6h-2.5v4.8Zm1.2-3.8h1.2c.5 0 .8.3.8.7s-.3.7-.8.7h-1.2v-1.4Z" fill="#097A44" />
      <text x="19" y="19" fontSize="5.5" fontWeight="700" fill="#097A44" fontFamily="system-ui">pay</text>
      <path d="M6 20h36" stroke="#F37021" strokeWidth="1.5" />
      <path d="M6 22h36" stroke="#097A44" strokeWidth="1.5" />
    </svg>
  );
}

function UPILogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none">
      <rect width="48" height="32" rx="4" fill="#fff" stroke="#e5e7eb" strokeWidth="1" />
      <path d="M14 8l6 3-6 3V8Z" fill="#097A44" />
      <path d="M20 8l6 3-6 3V8Z" fill="#F37021" />
      <text x="14" y="24" fontSize="7" fontWeight="700" fill="#333" fontFamily="system-ui">UPI</text>
    </svg>
  );
}

function NetBankingIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none">
      <rect width="48" height="32" rx="4" fill="#fff" stroke="#e5e7eb" strokeWidth="1" />
      <path d="M24 6l14 7H10l14-7Z" fill="#4f46e5" />
      <rect x="13" y="14" width="3" height="9" rx="0.5" fill="#6366f1" />
      <rect x="19" y="14" width="3" height="9" rx="0.5" fill="#6366f1" />
      <rect x="25" y="14" width="3" height="9" rx="0.5" fill="#6366f1" />
      <rect x="31" y="14" width="3" height="9" rx="0.5" fill="#6366f1" />
      <rect x="10" y="23" width="28" height="3" rx="1" fill="#4f46e5" />
    </svg>
  );
}

function CODIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none">
      <rect width="48" height="32" rx="4" fill="#fff" stroke="#e5e7eb" strokeWidth="1" />
      <rect x="10" y="9" width="28" height="14" rx="2" fill="#16a34a" />
      <circle cx="24" cy="16" r="4" fill="#22c55e" />
      <text x="24" y="17.5" fontSize="4" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="system-ui">₹</text>
      <rect x="12" y="11" width="4" height="3" rx="0.5" fill="#15803d" />
      <rect x="32" y="18" width="4" height="3" rx="0.5" fill="#15803d" />
    </svg>
  );
}

function EMIIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none">
      <rect width="48" height="32" rx="4" fill="#fff" stroke="#e5e7eb" strokeWidth="1" />
      <rect x="8" y="8" width="32" height="16" rx="2.5" fill="#7c3aed" />
      <text x="24" y="19" fontSize="9" fontWeight="800" fill="#fff" textAnchor="middle" fontFamily="system-ui">EMI</text>
    </svg>
  );
}

function WalletIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none">
      <rect width="48" height="32" rx="4" fill="#fff" stroke="#e5e7eb" strokeWidth="1" />
      <rect x="8" y="9" width="26" height="14" rx="2" fill="#f59e0b" />
      <rect x="28" y="13" width="12" height="6" rx="1.5" fill="#d97706" />
      <circle cx="33" cy="16" r="1.5" fill="#fbbf24" />
    </svg>
  );
}

const paymentLogos = [
  { name: "Visa", icon: VisaLogo },
  { name: "Mastercard", icon: MastercardLogo },
  { name: "RuPay", icon: RuPayLogo },
  { name: "UPI", icon: UPILogo },
  { name: "Net Banking", icon: NetBankingIcon },
  { name: "COD", icon: CODIcon },
  { name: "EMI", icon: EMIIcon },
  { name: "Wallet", icon: WalletIcon },
];

/* ─── Social SVG icons ────────────────────────────────────── */

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396v8.01Z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.5 6.507a2.786 2.786 0 0 0-.766-1.27 3.05 3.05 0 0 0-1.338-.742C19.518 4 11.994 4 11.994 4a76.624 76.624 0 0 0-9.39.47 3.16 3.16 0 0 0-1.338.76c-.37.356-.638.795-.766 1.276a29.09 29.09 0 0 0-.494 5.467 29.09 29.09 0 0 0 .494 5.494c.13.486.396.92.762 1.27a3.064 3.064 0 0 0 1.338.742c1.882.494 9.4.494 9.4.494s7.524 0 9.406-.494a3.06 3.06 0 0 0 1.338-.742 2.78 2.78 0 0 0 .765-1.27 28.9 28.9 0 0 0 .494-5.494 28.9 28.9 0 0 0-.5-5.467ZM9.602 15.424V8.577l6.296 3.424-6.296 3.423Z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM6.807 20.452H3.863V9h2.944v11.452Z" />
    </svg>
  );
}

const socialLinks = [
  { name: "X", icon: XIcon, hoverColor: "hover:text-gray-900" },
  {
    name: "Instagram",
    icon: InstagramIcon,
    hoverColor: "hover:text-pink-600",
  },
  {
    name: "Facebook",
    icon: FacebookIcon,
    hoverColor: "hover:text-blue-600",
  },
  { name: "YouTube", icon: YoutubeIcon, hoverColor: "hover:text-red-600" },
  {
    name: "LinkedIn",
    icon: LinkedinIcon,
    hoverColor: "hover:text-sky-600",
  },
];

/* ─── Component ───────────────────────────────────────────── */

export default function Footer() {
  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="mt-0 sm:mt-0">
      {/* ── Trust Badges ── */}
      <div className="bg-gray-50/80 border-y border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-5 sm:py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {trustBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div key={badge.label} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm border border-gray-100">
                    <Icon className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-gray-800 leading-tight truncate">
                      {badge.label}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5 truncate">
                      {badge.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Newsletter ── */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white text-center sm:text-left flex-shrink-0">
            <p className="font-display font-bold text-[15px] sm:text-base md:text-lg leading-snug">
              Get exclusive deals in your inbox
            </p>
            <p className="text-green-100/70 text-xs sm:text-sm mt-0.5">
              Join 10 lakh+ subscribers saving every week
            </p>
          </div>
          <form
            className="flex w-full sm:w-auto sm:min-w-[340px] max-w-md gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 min-w-0 bg-white/15 border border-white/25 text-white placeholder-green-200/60 text-sm rounded-lg px-4 py-2.5 outline-none focus:bg-white/20 focus:border-white/50 transition-all"
            />
            <button
              type="submit"
              className="bg-white text-green-700 font-semibold text-sm px-4 py-2.5 rounded-lg hover:bg-green-50 transition-colors flex items-center gap-1.5 flex-shrink-0"
            >
              Subscribe
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* ── Back to Top ── */}
      <button
        onClick={scrollToTop}
        className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-500 text-xs sm:text-sm font-medium transition-colors text-center cursor-pointer border-b border-gray-100"
      >
        Back to top
      </button>

      {/* ── Main Footer ── */}
      <div className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 pt-10 md:pt-12 pb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-10">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-4 lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-green-600 flex items-center justify-center shadow-sm">
                  <span className="text-white font-bold text-sm">GB</span>
                </div>
                <div>
                  <span className="text-green-700 font-bold text-xl leading-none">
                    Global
                  </span>
                  <span className="text-gray-800 font-bold text-xl leading-none">
                    Baniya
                  </span>
                </div>
              </Link>

              <p className="text-sm text-gray-500 leading-relaxed max-w-xs mb-5">
                India&apos;s super app — shop, order food, book services, and
                pay — all in one place.
              </p>

              {/* Contact */}
              <div className="flex flex-col gap-2.5 mb-6">
                <a
                  href="tel:1800-123-4567"
                  className="inline-flex items-center gap-2.5 text-sm text-gray-500 hover:text-green-700 transition-colors"
                >
                  <Phone className="w-4 h-4 text-green-600 flex-shrink-0" />
                  1800-123-4567 (Toll Free)
                </a>
                <a
                  href="mailto:support@globalbaniya.in"
                  className="inline-flex items-center gap-2.5 text-sm text-gray-500 hover:text-green-700 transition-colors"
                >
                  <Mail className="w-4 h-4 text-green-600 flex-shrink-0" />
                  support@globalbaniya.in
                </a>
                <span className="inline-flex items-center gap-2.5 text-sm text-gray-500">
                  <MapPin className="w-4 h-4 text-green-600 flex-shrink-0" />
                  Pune, Maharashtra, India
                </span>
              </div>

              {/* Social */}
              <div className="flex items-center gap-2">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.name}
                      href="#"
                      aria-label={s.name}
                      className={`w-9 h-9 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 ${s.hoverColor} transition-colors`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Platforms */}
            <div>
              <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Platforms
              </h4>
              <ul className="flex flex-col gap-2.5">
                {platformLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                        {link.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Company
              </h4>
              <ul className="flex flex-col gap-2.5">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help */}
            <div>
              <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Help
              </h4>
              <ul className="flex flex-col gap-2.5">
                {helpLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Download App */}
            <div>
              <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Download App
              </h4>
              <div className="flex flex-col gap-2.5">
                <a
                  href="#"
                  className="flex items-center gap-3 bg-gray-900 text-white rounded-lg px-3.5 py-2.5 hover:bg-gray-800 transition-colors"
                >
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.43c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.39-1.32 2.76-2.53 3.96zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                  </svg>
                  <div>
                    <p className="text-[10px] text-gray-400 leading-none">Download on the</p>
                    <p className="text-[13px] font-semibold leading-tight">App Store</p>
                  </div>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 bg-gray-900 text-white rounded-lg px-3.5 py-2.5 hover:bg-gray-800 transition-colors"
                >
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814 13.445 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92ZM14.445 13l2.064 2.078-8.862 5.112L14.445 13Zm4.65-2.636-2.31 1.33L14.445 12l2.34 .306 2.31 1.33c.57.328.855.826.855 1.364s-.285 1.036-.855 1.364ZM7.647 3.806l8.862 5.112L14.445 11 7.647 3.806Z" />
                  </svg>
                  <div>
                    <p className="text-[10px] text-gray-400 leading-none">Get it on</p>
                    <p className="text-[13px] font-semibold leading-tight">Google Play</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* ── Payment Methods + Made in India ── */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border-t border-gray-100 pt-8 mt-10">
            <div>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                We Accept
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {paymentLogos.map((pm) => {
                  const Icon = pm.icon;
                  return (
                    <span key={pm.name} title={pm.name}>
                      <Icon className="w-12 h-8" />
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <svg width="36" height="24" viewBox="0 0 36 24" className="rounded shadow-sm border border-gray-100">
                <rect width="36" height="8" fill="#FF9933" />
                <rect y="8" width="36" height="8" fill="#fff" />
                <rect y="16" width="36" height="8" fill="#138808" />
                <circle cx="18" cy="12" r="3" fill="none" stroke="#000080" strokeWidth="0.5" />
                <circle cx="18" cy="12" r="0.6" fill="#000080" />
                {[...Array(24)].map((_, i) => (
                  <line
                    key={i}
                    x1="18"
                    y1="12"
                    x2={18 + 2.8 * Math.cos((i * 15 * Math.PI) / 180)}
                    y2={12 + 2.8 * Math.sin((i * 15 * Math.PI) / 180)}
                    stroke="#000080"
                    strokeWidth="0.3"
                  />
                ))}
              </svg>
              <div>
                <p className="text-sm font-semibold text-gray-800 leading-none">Proudly Made in India</p>
                <p className="text-[11px] text-gray-400 mt-0.5">Serving 50+ cities nationwide</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Legal Bar ── */}
        <div className="border-t border-gray-100 bg-gray-50/60">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[11px] text-gray-400 text-center sm:text-left">
              © {new Date().getFullYear()} GlobalBaniya Technologies Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
              {legalLinks.map((link, i) => (
                <span key={link.name} className="flex items-center gap-3 sm:gap-4">
                  <Link href={link.href} className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors">
                    {link.name}
                  </Link>
                  {i < legalLinks.length - 1 && (
                    <span className="hidden sm:inline text-gray-300">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
