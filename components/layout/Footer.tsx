import { ArrowUp, Settings } from "lucide-react";
import type { Profile } from "@/types/portfolio";

interface FooterProps {
  profile: Profile;
}

export default function Footer({ profile }: FooterProps) {
  return (
    <footer className="border-t border-[#DED8CC] bg-[#EDE7DA]/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-md">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#2563EB]">
              The Journey — A Career Storybook
            </p>
            <p className="mt-2 font-serif text-xl italic leading-relaxed text-[#252525]">
              “Setiap Pengalaman Memiliki Cerita, Setiap Proyek Meninggalkan Jejak.”
            </p>
            <p className="mt-3 font-sans text-xs text-[#77736D]">
              © {new Date().getFullYear()} {profile.name} · {profile.professionalTitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-sans text-xs font-medium text-[#77736D]">
            <a
              href="#beranda"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#252525]"
            >
              <span>Kembali ke Atas</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
            <a
              href="#storybook"
              className="transition-colors hover:text-[#2563EB]"
            >
              Buka Buku Perjalanan
            </a>
            <a
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DED8CC] bg-[#F7F4ED] px-3.5 py-1.5 text-[#252525] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              <Settings className="h-3.5 w-3.5" />
              <span>Kelola CMS</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
