"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { useLanguage } from "@/components/storybook/LanguageContext";
import { LOCALE_OPTIONS } from "@/lib/storybook-i18n";

/**
 * Pure White × Neon Cyan Language Switcher (ID / EN / 中文 / 日本語 / 한국어).
 * Minimalist dropdown in the sticky header — never disrupts book navigation or BGM.
 */
export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const currentOption =
    LOCALE_OPTIONS.find((item) => item.code === locale) || LOCALE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        data-testid="lang-switcher-btn"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t.nav.languageLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="btn-3d-secondary min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 font-sans text-xs font-semibold sm:px-3"
      >
        <Languages className="h-3.5 w-3.5 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
        <span data-testid="lang-current-code">{currentOption.shortLabel}</span>
        <ChevronDown
          className={`h-3 w-3 shrink-0 text-[#737373] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.nav.languageLabel}
          data-testid="lang-dropdown"
          className="card-3d absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden p-1.5 shadow-xl"
        >
          {LOCALE_OPTIONS.map((opt) => {
            const isSelected = opt.code === locale;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                data-testid={`lang-option-${opt.code}`}
                onClick={() => {
                  setLocale(opt.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left font-sans text-xs transition-colors ${
                  isSelected
                    ? "bg-[#00FFFF] font-bold text-[#171717]"
                    : "bg-white font-medium text-[#171717] hover:bg-[#FFFFFF] hover:shadow-[inset_0_0_0_1px_#00FFFF]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={`inline-flex w-10 shrink-0 justify-center rounded-md border px-1 py-0.5 text-[10px] font-bold ${
                      isSelected
                        ? "border-[#171717]/20 bg-white text-[#171717]"
                        : "border-[#EEEEEE] bg-white text-[#525252]"
                    }`}
                  >
                    {opt.shortLabel}
                  </span>
                  <span className="truncate">{opt.nativeLabel}</span>
                </span>
                {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-[#171717]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
