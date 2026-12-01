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
      className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#FAFAF8] px-3 py-1.5 font-sans text-xs font-medium text-[#172033] transition-colors hover:border-[#2563EB] hover:bg-[#EAF1FC] hover:text-[#173B70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
    >
      {isFullscreen ? (
        <>
          <Minimize2 className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">Keluar</span>
        </>
      ) : (
        <>
          <Maximize2 className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">Layar Penuh</span>
        </>
      )}
    </button>
  );
}
