import Link from "next/link";

export default function BazaarFooter() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Shop</h4>
            <ul className="flex flex-col gap-2">
              {["Electronics", "Fashion", "Home & Kitchen", "Books", "Sports", "Beauty"].map((item) => (
                <li key={item}><Link href={`/bazaar/${item.toLowerCase().replace(/\s+/g, "-")}`} className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Seller</h4>
            <ul className="flex flex-col gap-2">
              {["Become a Seller", "Seller Dashboard", "Seller Policies", "Shipping Guide"].map((item) => (
                <li key={item}><Link href="#" className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Help</h4>
            <ul className="flex flex-col gap-2">
              {["Help Center", "Returns & Refunds", "Track Order", "Payment Options"].map((item) => (
                <li key={item}><Link href="#" className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Other Platforms</h4>
            <ul className="flex flex-col gap-2">
              {[{ name: "Instant", href: "/instant" }, { name: "Food", href: "/food" }, { name: "Services", href: "/services" }, { name: "Home", href: "/" }].map((item) => (
                <li key={item.name}><Link href={item.href} className="text-sm hover:text-white transition-colors">{item.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} GlobalBaniya Technologies Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
