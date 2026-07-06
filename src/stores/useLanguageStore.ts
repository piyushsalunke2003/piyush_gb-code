import { create } from "zustand";
import { type Language, defaultLanguage } from "@/config/languages";

interface LanguageState {
  selectedLanguage: Language;
  setLanguage: (lang: Language) => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  selectedLanguage: defaultLanguage,
  setLanguage: (lang) => {
    set({ selectedLanguage: lang });
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang.code;
    }
  },
}));
