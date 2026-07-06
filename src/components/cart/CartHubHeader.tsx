"use client";

import Logo from "@/components/shared/Logo";
import SearchBar from "@/components/shared/SearchBar";
import AccountMenu from "@/components/shared/AccountMenu";

export default function CartHubHeader() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2 sm:gap-3 md:gap-4">
        <Logo />
        <SearchBar />
        <div className="flex items-center gap-1 md:gap-1.5 flex-shrink-0">
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}
