"use client";

import { Maximize2, Minimize2 } from "lucide-react";
import { useLanguage } from "@/components/storybook/LanguageContext";

interface FullscreenControlProps {
  isFullscreen: boolean;
  onToggle: () => void;
}

export default function FullscreenControl({
  isFullscreen,
  onToggle,
}: FullscreenControlProps) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isFullscreen ? t.nav.exitFullscreen : t.nav.fullscreen}
      title={isFullscreen ? t.nav.exitFullscreen : t.nav.fullscreen}
      data-testid="book-fullscreen-btn"
      className="btn-3d-secondary min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 font-sans text-xs font-medium sm:px-3"
    >
      {isFullscreen ? (
        <>
          <Minimize2 className="h-3.5 w-3.5 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
          <span className="hidden 2xl:inline">{t.nav.exitFullscreen}</span>
        </>
      ) : (
        <>
          <Maximize2 className="h-3.5 w-3.5 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
          <span className="hidden 2xl:inline">{t.nav.fullscreen}</span>
        </>
      )}
    </button>
  );
}
