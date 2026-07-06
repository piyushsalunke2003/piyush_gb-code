import Link from "next/link";

export default function FoodFooter() {
  return (
    <footer className="bg-orange-950 text-orange-200/60 mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Cuisines</h4>
            <ul className="flex flex-col gap-2">
              {["Biryani", "Pizza", "Chinese", "South Indian", "Burgers", "Desserts"].map((item) => (
                <li key={item}><Link href={`/food/${item.toLowerCase().replace(/\s+/g, "-")}`} className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">For Restaurants</h4>
            <ul className="flex flex-col gap-2">
              {["Partner with Us", "Restaurant Dashboard", "Promotions", "Guidelines"].map((item) => (
                <li key={item}><Link href="#" className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Help</h4>
            <ul className="flex flex-col gap-2">
              {["Help Center", "Refunds", "Track Order", "Report Issue"].map((item) => (
                <li key={item}><Link href="#" className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Other Platforms</h4>
            <ul className="flex flex-col gap-2">
              {[{ name: "Bazaar", href: "/bazaar" }, { name: "Instant", href: "/instant" }, { name: "Services", href: "/services" }, { name: "Home", href: "/" }].map((item) => (
                <li key={item.name}><Link href={item.href} className="text-sm hover:text-white transition-colors">{item.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-orange-800/50 mt-8 pt-6 text-center text-xs text-orange-200/40">
          © {new Date().getFullYear()} GlobalBaniya Technologies Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
