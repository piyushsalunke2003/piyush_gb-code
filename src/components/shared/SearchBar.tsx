"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { searchProducts } from "@/lib/search";

type SearchBarProps = {
  placeholder?: string;
  accentColor?: string;
  buttonBg?: string;
};

export default function SearchBar({
  placeholder = "Search products, food, services…",
  accentColor = "hover:border-green-500 focus-within:border-green-500 focus-within:ring-green-100",
  buttonBg = "bg-green-600 hover:bg-green-700",
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    await searchProducts(query);
  };

  return (
    <form onSubmit={handleSearch} className="flex-1 min-w-0">
      <div
        className={`flex items-center bg-gray-50 border border-gray-200 rounded-lg overflow-hidden ${accentColor} focus-within:ring-2 transition-all`}
      >
        <Search className="w-4 h-4 text-gray-400 ml-2.5 sm:ml-3 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent px-2 sm:px-3 py-2 sm:py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none min-w-0"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="px-1.5 sm:px-2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          className={`hidden sm:block ${buttonBg} text-white px-4 py-2.5 text-sm font-medium transition-colors flex-shrink-0`}
        >
          Search
        </button>
      </div>
    </form>
  );
}
