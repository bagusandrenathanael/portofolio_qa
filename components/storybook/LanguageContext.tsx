"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import {
  UI_TEXT,
  type StorybookUiText,
  type SupportedLocale,
} from "@/lib/storybook-i18n";

const LOCALE_STORAGE_KEY = "storybook-locale";

interface LanguageContextValue {
  locale: SupportedLocale;
  setLocale: (next: SupportedLocale) => void;
  t: StorybookUiText;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "id",
  setLocale: () => {},
  t: UI_TEXT.id,
});

const localeListeners = new Set<() => void>();

function isValidLocale(value: string | null): value is SupportedLocale {
  return value === "id" || value === "en" || value === "zh" || value === "ja" || value === "ko";
}

function getClientLocale(): SupportedLocale {
  if (typeof window === "undefined") return "id";
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isValidLocale(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return "id";
}

function subscribeLocale(listener: () => void) {
  localeListeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", listener);
  }
  return () => {
    localeListeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", listener);
    }
  };
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocale,
    () => "id" as SupportedLocale,
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = useCallback((next: SupportedLocale) => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
    }
    localeListeners.forEach((listener) => listener());
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: UI_TEXT[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
