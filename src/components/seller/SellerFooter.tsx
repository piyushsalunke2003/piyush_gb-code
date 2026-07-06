import Link from "next/link";

export default function SellerFooter() {
  return (
    <footer className="bg-rose-950 text-rose-200/60 mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Getting Started</h4>
            <ul className="flex flex-col gap-2">
              {["Register as Seller", "Upload Products", "Set Up Store", "Pricing Plans", "Verification", "Go Live"].map((item) => (
                <li key={item}><Link href="#" className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Grow Your Business</h4>
            <ul className="flex flex-col gap-2">
              {["Advertising", "Analytics", "Promotions", "Seller University"].map((item) => (
                <li key={item}><Link href="#" className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Support</h4>
            <ul className="flex flex-col gap-2">
              {["Seller Help Center", "Policies", "Shipping Guide", "Returns Policy"].map((item) => (
                <li key={item}><Link href="#" className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Other Platforms</h4>
            <ul className="flex flex-col gap-2">
              {[{ name: "Bazaar", href: "/bazaar" }, { name: "Instant", href: "/instant" }, { name: "Food", href: "/food" }, { name: "Services", href: "/services" }, { name: "Home", href: "/" }].map((item) => (
                <li key={item.name}><Link href={item.href} className="text-sm hover:text-white transition-colors">{item.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-rose-800/50 mt-8 pt-6 text-center text-xs text-rose-200/40">
          © {new Date().getFullYear()} GlobalBaniya Technologies Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
