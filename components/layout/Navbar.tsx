"use client";

import { useState } from "react";
import { BookOpen, Download, Menu, X } from "lucide-react";

interface NavbarProps {
  name: string;
  cvUrl: string;
}

const navItems = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Saya", href: "#tentang" },
  { label: "Keahlian Teknis", href: "#keahlian" },
  { label: "Career Storybook", href: "#storybook" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navbar({ name, cvUrl }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const shortBrand = name.split(" ").slice(0, 2).join(" ");

  return (
    <header className="sticky top-0 z-40 border-b border-[#DED8CC] bg-[#F7F4ED]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#beranda"
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DED8CC] bg-[#EDE7DA] text-[#252525] transition-colors group-hover:border-[#2563EB] group-hover:text-[#2563EB]">
            <BookOpen className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-base font-semibold tracking-tight text-[#252525]">
              {shortBrand}
            </span>
            <span className="mt-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#77736D]">
              The Journey
            </span>
          </div>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-sans text-[13px] font-medium text-[#77736D] transition-colors hover:text-[#252525] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={cvUrl}
            download={cvUrl.endsWith(".pdf") ? "Andre-Nathanael-CV.pdf" : undefined}
            target={cvUrl.startsWith("http") || cvUrl.startsWith("data:") ? "_blank" : undefined}
            rel={cvUrl.startsWith("http") || cvUrl.startsWith("data:") ? "noreferrer" : undefined}
            className="hidden items-center gap-2 rounded-full border border-[#DED8CC] bg-[#EDE7DA] px-4 py-2 font-sans text-xs font-medium text-[#252525] transition-all hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Unduh CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DED8CC] bg-[#EDE7DA] text-[#252525] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DED8CC] bg-[#F7F4ED] px-5 py-5 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-sans text-sm font-medium text-[#252525] transition-colors hover:bg-[#EDE7DA] hover:text-[#2563EB]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={cvUrl}
              download={cvUrl.endsWith(".pdf") ? "Andre-Nathanael-CV.pdf" : undefined}
              target={cvUrl.startsWith("http") || cvUrl.startsWith("data:") ? "_blank" : undefined}
              rel={cvUrl.startsWith("http") || cvUrl.startsWith("data:") ? "noreferrer" : undefined}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-[#2563EB] bg-[#2563EB] px-4 py-2.5 font-sans text-xs font-medium text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh CV</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
