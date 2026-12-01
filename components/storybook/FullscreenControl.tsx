"use client";

import { Maximize2, Minimize2 } from "lucide-react";

interface FullscreenControlProps {
  isFullscreen: boolean;
  onToggle: () => void;
}

export default function FullscreenControl({
  isFullscreen,
  onToggle,
}: FullscreenControlProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isFullscreen ? "Keluar dari mode layar penuh" : "Buka mode layar penuh"}
      title={isFullscreen ? "Keluar layar penuh (Esc)" : "Mode baca layar penuh"}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#DED8CC] bg-[#EDE7DA] px-3 py-1.5 font-sans text-xs font-medium text-[#252525] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
    >
      {isFullscreen ? (
        <>
          <Minimize2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Keluar</span>
        </>
      ) : (
        <>
          <Maximize2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Layar Penuh</span>
        </>
      )}
    </button>
  );
}
