"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { tabs } from "@/config/navigation";
import { megaMenuData } from "@/config/megamenu";

export default function SubHeader() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isActive = (id: string, href: string) => {
    if (id === "all") return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const openMenu = useCallback((tabId: string) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setActiveMenu(tabId);
  }, []);

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 80);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const closeMenu = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(null);
  }, []);

  const menuData = activeMenu ? megaMenuData[activeMenu] ?? null : null;
  const isOpen = menuData !== null;

  return (
    <div className="sticky top-[57px] z-40">
      {/* ── Tab row ── */}
      <nav className="bg-white border-b border-gray-200 relative z-20">
        <div className="max-w-[1400px] mx-auto px-2 md:px-4">
          <div className="flex items-center overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = isActive(tab.id, tab.href);
              const isAllCategories = tab.id === "all";
              const isHovered = activeMenu === tab.id;

              const borderClass = isHovered
                ? "border-green-600"
                : active
                  ? "border-green-600"
                  : "border-transparent";

              const textClass = isHovered || active
                ? "text-gray-900 font-semibold"
                : "text-gray-500 hover:text-gray-800";

              const iconColor =
                isHovered || active ? "text-green-600" : "text-gray-400";

              const className = `flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-3 text-sm flex-shrink-0 whitespace-nowrap border-b-2 ${borderClass} ${textClass} transition-colors duration-150 cursor-pointer`;

              const content = (
                <>
                  <Icon className={`w-4 h-4 flex-shrink-0 ${iconColor}`} />
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </>
              );

              if (isAllCategories) {
                return (
                  <button
                    key={tab.id}
                    type="button"
                    className={className}
                    onMouseEnter={() => openMenu(tab.id)}
                    onMouseLeave={scheduleClose}
                  >
                    {content}
                  </button>
                );
              }

              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={className}
                  onMouseEnter={() => openMenu(tab.id)}
                  onMouseLeave={scheduleClose}
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ── Mega menu panel (desktop only) ── */}
      <div
        className={`absolute top-full left-0 right-0 z-10 hidden lg:block transition-[opacity,transform] duration-150 ease-out ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-1 pointer-events-none"
        }`}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
      >
        <div className="bg-white border-b border-gray-100 shadow-xl shadow-black/[0.08]">
          <div className="max-w-[1400px] mx-auto px-8 py-6">
            {menuData && (
              <div className="flex gap-8">
                {/* Category groups — 2-col grid with tag-style links */}
                <div className="flex-1 grid grid-cols-2 gap-x-10 gap-y-5">
                  {menuData.columns.map((col) => (
                    <div key={col.title}>
                      <div className="flex items-center gap-2.5 mb-3">
                        <div className="w-1 h-4 rounded-full bg-green-500" />
                        <h4 className="font-display text-[13px] font-bold text-gray-900">
                          {col.title}
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pl-[18px]">
                        {col.links.map((link) => (
                          <Link
                            key={link.name}
                            href={link.href}
                            className="text-[12px] text-gray-500 bg-gray-50/80 hover:bg-green-50 hover:text-green-700 border border-transparent hover:border-green-100 rounded-md px-2.5 py-[5px] transition-all duration-100"
                            onClick={closeMenu}
                          >
                            {link.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Featured banner */}
                <div className="flex-shrink-0 w-[230px]">
                  <div
                    className={`rounded-2xl p-5 h-full flex flex-col justify-between bg-gradient-to-br ${menuData.banner.gradient}`}
                  >
                    <div>
                      <p className="font-display text-white font-extrabold text-[15px] leading-snug">
                        {menuData.banner.title}
                      </p>
                      <p className="text-white/50 text-[11px] mt-2 leading-relaxed">
                        {menuData.banner.subtitle}
                      </p>
                    </div>
                    <Link
                      href={menuData.banner.href}
                      className="inline-flex items-center gap-1.5 bg-white text-gray-900 font-semibold text-[11px] px-3.5 py-[7px] rounded-lg mt-4 w-fit hover:bg-gray-50 transition-colors duration-100"
                      onClick={closeMenu}
                    >
                      {menuData.banner.cta}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Backdrop ── */}
      <div
        className={`fixed inset-0 bg-black/10 z-0 hidden lg:block transition-opacity duration-150 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMenu}
      />
    </div>
  );
}
