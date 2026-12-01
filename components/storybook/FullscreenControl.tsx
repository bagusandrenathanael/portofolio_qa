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
      data-testid="book-fullscreen-btn"
      className="btn-3d-secondary min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 font-sans text-xs font-medium"
    >
      {isFullscreen ? (
        <>
          <Minimize2 className="h-3.5 w-3.5 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
          <span className="hidden lg:inline">Keluar</span>
        </>
      ) : (
        <>
          <Maximize2 className="h-3.5 w-3.5 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
          <span className="hidden lg:inline">Layar Penuh</span>
        </>
      )}
    </button>
  );
}
