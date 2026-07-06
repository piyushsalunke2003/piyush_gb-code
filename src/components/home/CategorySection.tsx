"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { getCollectionHref } from "@/data/instant-products";

// ─── Shared Section Header ───────────────────────────────────────────────────

type SectionHeaderProps = {
  title: string;
  subtitle: string;
  platform: string;
  href: string;
  accentColor: string;
  badgeBg: string;
};

function SectionHeader({
  title,
  subtitle,
  platform,
  href,
  accentColor,
  badgeBg,
}: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span
            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide uppercase ${badgeBg}`}
          >
            {platform}
          </span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">
          {title}
        </h2>
        <p className="text-gray-400 text-sm mt-0.5">{subtitle}</p>
      </div>
      <a
        href={href}
        className={`flex items-center gap-1.5 text-sm font-semibold ${accentColor} hover:underline flex-shrink-0`}
      >
        See all
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  );
}

// ─── 1. FOOD — Circular thumbnails in horizontal scroll row ──────────────────

type FoodCategory = {
  name: string;
  image: string;
  borderColor: string;
  count: string;
};

const foodCategories: FoodCategory[] = [
  { name: "Biryani", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80", borderColor: "group-hover:border-orange-300", count: "500+ places" },
  { name: "Pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80", borderColor: "group-hover:border-red-300", count: "300+ places" },
  { name: "Chinese", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200&q=80", borderColor: "group-hover:border-yellow-300", count: "400+ places" },
  { name: "South Indian", image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=200&q=80", borderColor: "group-hover:border-green-300", count: "350+ places" },
  { name: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80", borderColor: "group-hover:border-amber-300", count: "250+ places" },
  { name: "Desserts", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&q=80", borderColor: "group-hover:border-pink-300", count: "200+ places" },
  { name: "Healthy", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80", borderColor: "group-hover:border-teal-300", count: "150+ places" },
  { name: "North Indian", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&q=80", borderColor: "group-hover:border-purple-300", count: "600+ places" },
  { name: "Rolls", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=200&q=80", borderColor: "group-hover:border-lime-300", count: "180+ places" },
  { name: "Thali", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&q=80", borderColor: "group-hover:border-indigo-300", count: "120+ places" },
  { name: "Ice Cream", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200&q=80", borderColor: "group-hover:border-cyan-300", count: "90+ places" },
  { name: "Momos", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=200&q=80", borderColor: "group-hover:border-rose-300", count: "200+ places" },
];

function FoodSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === "left" ? -280 : 280;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section className="mt-12">
      <SectionHeader
        title="What are you craving?"
        subtitle="Order from restaurants near you"
        platform="Food"
        href="/food"
        accentColor="text-orange-600"
        badgeBg="bg-orange-100 text-orange-700"
      />
      <div className="relative group/scroll">
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover/scroll:opacity-100 transition-opacity hover:bg-gray-50"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
        )}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover/scroll:opacity-100 transition-opacity hover:bg-gray-50"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        )}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-5 overflow-x-auto scrollbar-hide pb-2 -mx-1 px-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {foodCategories.map((cat) => (
            <motion.a
              key={cat.name}
              href={`/food/${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="flex flex-col items-center gap-3 flex-shrink-0 group"
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div
                className={`w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-[3px] border-gray-100 ${cat.borderColor} group-hover:shadow-xl transition-all duration-200`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="text-center">
                <p className="text-sm md:text-[15px] font-semibold text-gray-800 leading-tight">
                  {cat.name}
                </p>
                <p className="text-[11px] text-gray-400 mt-0.5">{cat.count}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 2. BAZAAR — Rectangular cards with product photos in 2-row grid ─────────

type BazaarCategory = {
  name: string;
  image: string;
  count: string;
  iconBg: string;
  iconColor: string;
};

const bazaarCategories: BazaarCategory[] = [
  { name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&q=80", count: "2L+ items", iconBg: "bg-blue-50", iconColor: "text-blue-600" },
  { name: "Fashion", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&q=80", count: "5L+ items", iconBg: "bg-pink-50", iconColor: "text-pink-600" },
  { name: "Home & Kitchen", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&q=80", count: "1L+ items", iconBg: "bg-amber-50", iconColor: "text-amber-600" },
  { name: "Books", image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&q=80", count: "80K+ items", iconBg: "bg-emerald-50", iconColor: "text-emerald-600" },
  { name: "Sports", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=300&q=80", count: "50K+ items", iconBg: "bg-orange-50", iconColor: "text-orange-600" },
  { name: "Beauty", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&q=80", count: "30K+ items", iconBg: "bg-rose-50", iconColor: "text-rose-600" },
  { name: "Toys", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80", count: "20K+ items", iconBg: "bg-purple-50", iconColor: "text-purple-600" },
  { name: "Automotive", image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=300&q=80", count: "15K+ items", iconBg: "bg-slate-50", iconColor: "text-slate-600" },
];

function BazaarSection() {
  return (
    <section className="mt-12">
      <SectionHeader
        title="Shop by category"
        subtitle="Millions of products across all departments"
        platform="Bazaar"
        href="/bazaar"
        accentColor="text-blue-600"
        badgeBg="bg-blue-100 text-blue-700"
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
        {bazaarCategories.map((cat) => (
          <motion.a
            key={cat.name}
            href={`/bazaar/${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
            className="group flex flex-col rounded-2xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-md overflow-hidden transition-colors"
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <div className="w-full aspect-[4/3] overflow-hidden">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-3 md:p-4">
              <p className="text-sm font-semibold text-gray-900 leading-tight">
                {cat.name}
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">{cat.count}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

// ─── 3. INSTANT — Rounded-rectangle pastel cards with delivery badge ─────────

type InstantCategory = {
  categoryId: string;
  name: string;
  image: string;
  count: string;
  bgColor: string;
  textColor: string;
};

const instantCategories: InstantCategory[] = [
  { categoryId: "pc-veggies", name: "Fruits & Veggies", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=300&q=80", count: "200+ items", bgColor: "bg-green-50", textColor: "text-green-700" },
  { categoryId: "pc-dairy", name: "Dairy & Bread", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&q=80", count: "80+ items", bgColor: "bg-blue-50", textColor: "text-blue-700" },
  { categoryId: "pc-chips", name: "Munchies", image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=300&q=80", count: "300+ items", bgColor: "bg-yellow-50", textColor: "text-yellow-700" },
  { categoryId: "pc-drinks", name: "Cold Drinks & Juices", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80", count: "150+ items", bgColor: "bg-orange-50", textColor: "text-orange-700" },
  { categoryId: "pc-bakery", name: "Bakery & Biscuits", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&q=80", count: "60+ items", bgColor: "bg-amber-50", textColor: "text-amber-700" },
  { categoryId: "pc-icecream", name: "Frozen & Ice Cream", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&q=80", count: "100+ items", bgColor: "bg-sky-50", textColor: "text-sky-700" },
  { categoryId: "pc-bath", name: "Bath & Body", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&q=80", count: "200+ items", bgColor: "bg-purple-50", textColor: "text-purple-700" },
  { categoryId: "pc-health", name: "Health & Pharma", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80", count: "50+ items", bgColor: "bg-rose-50", textColor: "text-rose-700" },
];

function InstantSection() {
  return (
    <section className="mt-12">
      <SectionHeader
        title="Get it in 10 minutes"
        subtitle="Daily essentials delivered instantly"
        platform="Instant"
        href="/instant"
        accentColor="text-yellow-600"
        badgeBg="bg-yellow-100 text-yellow-700"
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
        {instantCategories.map((cat) => (
          <motion.a
            key={cat.name}
            href={`/instant/nearby-stores?type=category&id=${encodeURIComponent(cat.categoryId)}&redirect=${encodeURIComponent(getCollectionHref(cat.categoryId))}`}
            className={`group flex flex-row items-stretch rounded-2xl ${cat.bgColor} h-[88px] md:h-[96px] overflow-hidden hover:shadow-md transition-shadow`}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <div className="flex-1 flex flex-col justify-center px-3.5 py-2.5 md:px-4 md:py-3">
              <div className="flex items-center gap-1 mb-1">
                <Clock className="w-3 h-3 text-green-600" />
                <span className="text-[9px] font-bold text-green-700 uppercase tracking-wide">
                  10 min
                </span>
              </div>
              <p className={`text-[13px] md:text-sm font-bold ${cat.textColor} leading-tight`}>
                {cat.name}
              </p>
              <p className="text-[10px] text-gray-500 mt-0.5">{cat.count}</p>
            </div>
            <div className="w-24 md:w-28 flex-shrink-0">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

// ─── 4. SERVICES — Color-coded circular icon grid (2 rows) ───────────────────

type ServiceCategory = {
  name: string;
  image: string;
  count: string;
  accentBorder: string;
};

const serviceCategories: ServiceCategory[] = [
  { name: "Plumber", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&q=80", count: "500+ experts", accentBorder: "hover:border-blue-400" },
  { name: "Electrician", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=80", count: "400+ experts", accentBorder: "hover:border-yellow-400" },
  { name: "Cleaning", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80", count: "300+ experts", accentBorder: "hover:border-green-400" },
  { name: "Tutor", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80", count: "1000+ experts", accentBorder: "hover:border-indigo-400" },
  { name: "Designer", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80", count: "800+ experts", accentBorder: "hover:border-pink-400" },
  { name: "Carpenter", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80", count: "200+ experts", accentBorder: "hover:border-amber-400" },
  { name: "Salon", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80", count: "600+ experts", accentBorder: "hover:border-rose-400" },
  { name: "AC Repair", image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&q=80", count: "150+ experts", accentBorder: "hover:border-sky-400" },
  { name: "Painting", image: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=400&q=80", count: "100+ experts", accentBorder: "hover:border-amber-400" },
  { name: "Pest Control", image: "https://plus.unsplash.com/premium_photo-1682126104327-ef7d5f260cf7?w=400&q=80", count: "80+ experts", accentBorder: "hover:border-emerald-400" },
];

function ServicesSection() {
  return (
    <section className="mt-12">
      <SectionHeader
        title="Book a service"
        subtitle="Trusted professionals at your doorstep"
        platform="Services for You"
        href="/services"
        accentColor="text-purple-600"
        badgeBg="bg-purple-100 text-purple-700"
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
        {serviceCategories.map((cat) => (
          <motion.a
            key={cat.name}
            href={`/services/${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
            className={`group flex flex-col rounded-xl bg-white border border-gray-100 ${cat.accentBorder} hover:shadow-lg overflow-hidden transition-all`}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <div className="w-full aspect-[3/2] overflow-hidden">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold text-gray-900 leading-tight">
                {cat.name}
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">{cat.count}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

// ─── Export: All Category Sections ───────────────────────────────────────────

export default function AllCategorySections() {
  return (
    <>
      <BazaarSection />
      <InstantSection />
      <FoodSection />
      <ServicesSection />
    </>
  );
}
