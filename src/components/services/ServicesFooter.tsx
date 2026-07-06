import Link from "next/link";

export default function ServicesFooter() {
  return (
    <footer className="bg-purple-950 text-purple-200/60 mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Services</h4>
            <ul className="flex flex-col gap-2">
              {["Plumber", "Electrician", "Cleaning", "Salon", "AC Repair", "Carpenter"].map((item) => (
                <li key={item}><Link href={`/services/${item.toLowerCase()}`} className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">For Professionals</h4>
            <ul className="flex flex-col gap-2">
              {["Join as Expert", "Professional Dashboard", "Training", "Guidelines"].map((item) => (
                <li key={item}><Link href="#" className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Help</h4>
            <ul className="flex flex-col gap-2">
              {["Help Center", "Reschedule Booking", "Refunds", "Safety Guidelines"].map((item) => (
                <li key={item}><Link href="#" className="text-sm hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Other Platforms</h4>
            <ul className="flex flex-col gap-2">
              {[{ name: "Bazaar", href: "/bazaar" }, { name: "Instant", href: "/instant" }, { name: "Food", href: "/food" }, { name: "Home", href: "/" }].map((item) => (
                <li key={item.name}><Link href={item.href} className="text-sm hover:text-white transition-colors">{item.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-purple-800/50 mt-8 pt-6 text-center text-xs text-purple-200/40">
          © {new Date().getFullYear()} GlobalBaniya Technologies Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
