import type { Locale } from "./i18n";

let currentLocale: Locale = "en";

export function subscribeLocale(onChange: () => void) {
  const syncFromStorage = () => {
    try {
      const saved = localStorage.getItem("locale");
      if (saved === "en" || saved === "zh" || saved === "ja") currentLocale = saved;
    } catch {
      // Language switching remains available when browser storage is disabled.
    }
    onChange();
  };
  syncFromStorage();
  window.addEventListener("storage", syncFromStorage);
  window.addEventListener("localechange", onChange);
  return () => {
    window.removeEventListener("storage", syncFromStorage);
    window.removeEventListener("localechange", onChange);
  };
}

export const getLocale = () => currentLocale;
export const getServerLocale = (): Locale => "en";

export function switchLocale(locale: Locale) {
  currentLocale = locale;
  try {
    localStorage.setItem("locale", locale);
  } catch {
    // Storage is optional; the current tab still keeps the selected language.
  }
  window.dispatchEvent(new Event("localechange"));
}
