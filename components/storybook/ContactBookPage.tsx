"use client";

import React, { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail, Send } from "lucide-react";
import BookPage from "@/components/storybook/BookPage";
import MangaCharacterPanel from "@/components/storybook/MangaCharacterPanel";
import type { Profile } from "@/types/portfolio";

interface ContactBookPageProps {
  profile: Profile;
  pageNumber: number;
  totalPages: number;
}

const ContactBookPage = React.forwardRef<HTMLDivElement, ContactBookPageProps>(
  ({ profile, pageNumber, totalPages }, ref) => {
    const [copied, setCopied] = useState(false);
    const [sentHint, setSentHint] = useState("");

    async function copyEmail() {
      let ok = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(profile.email);
          ok = true;
        }
      } catch {
        ok = false;
      }

      if (!ok) {
        try {
          const textarea = document.createElement("textarea");
          textarea.value = profile.email;
          textarea.setAttribute("readonly", "");
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          ok = document.execCommand("copy");
          document.body.removeChild(textarea);
        } catch {
          ok = false;
        }
      }

      if (ok) {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      }
    }

    function handleComposeMail(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();
      const form = event.currentTarget;
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const senderEmail = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !senderEmail || !message) return;

      const subject = encodeURIComponent(`Diskusi Portofolio — ${name}`);
      const body = encodeURIComponent(
        `Halo ${profile.name},\n\n${message}\n\nSalam,\n${name} (${senderEmail})`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setSentHint("Aplikasi email Anda dibuka dengan pesan yang sudah disiapkan.");
      form.reset();
    }

    return (
      <BookPage
        ref={ref}
        chapterNumber="KONTAK"
        sectionName="Korespondensi & Kolaborasi"
        period="Hubungi Saya"
        authorName={profile.name}
        pageNumber={pageNumber}
        totalPages={totalPages}
        density="soft"
      >
        <div
          data-no-flip="true"
          className="space-y-4"
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          {/* Header + 08_contact.png */}
          <div className="grid min-w-0 items-center gap-4 sm:grid-cols-12">
            <div className="min-w-0 sm:col-span-7">
              <p className="font-chapter inline-flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                <span className="h-2 w-2 rounded-xs bg-[#00FFFF] ring-1 ring-[#171717]/15" />
                Halaman Penutup — Kontak
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold leading-tight text-[#171717] sm:text-[26px]">
                Mari Berdiskusi Tentang Kualitas Produk
              </h2>
              <p className="font-body mt-1.5 text-[13.5px] leading-relaxed text-[#525252] sm:text-[14.5px]">
                Terbuka untuk peluang profesional, diskusi seputar Software Quality Assurance, Test Automation, maupun kolaborasi tim engineering.
              </p>
            </div>

            <div className="min-w-0 sm:col-span-5">
              <MangaCharacterPanel
                src={profile.contactCharacterImage}
                alt="Ilustrasi karakter anime melambaikan tangan dengan ikon Email, LinkedIn, dan GitHub"
                speech="Mari Terhubung!"
                size="sm"
              />
            </div>
          </div>

          {/* 3D Pure White Professional Contact Cards */}
          <div className="grid gap-2.5 sm:grid-cols-3">
            <div className="card-3d flex items-center justify-between px-3.5 py-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="min-w-0 flex-1 pr-2 hover:underline hover:decoration-[#00FFFF] hover:decoration-2"
              >
                <p className="flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]">
                  <Mail className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                  Email
                </p>
                <p className="mt-0.5 truncate font-sans text-xs text-[#525252]">
                  {profile.email}
                </p>
              </a>
              <button
                type="button"
                data-testid="contact-copy-email-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  void copyEmail();
                }}
                aria-label={copied ? "Email tersalin" : "Salin alamat email"}
                title={copied ? "Email tersalin" : "Salin email"}
                className={`h-8 shrink-0 rounded-lg font-sans text-[11px] font-bold ${
                  copied ? "btn-3d-primary px-2.5" : "btn-3d-secondary w-8 p-0"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#171717]" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#171717]" />
                )}
              </button>
            </div>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="card-3d group flex items-center justify-between px-3.5 py-2.5"
            >
              <div>
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]">
                  LinkedIn
                </p>
                <p className="mt-0.5 font-sans text-xs text-[#525252] group-hover:text-[#171717]">
                  Profil Profesional
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="card-3d group flex items-center justify-between px-3.5 py-2.5"
            >
              <div>
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]">
                  GitHub
                </p>
                <p className="mt-0.5 font-sans text-xs text-[#525252] group-hover:text-[#171717]">
                  Repositori QA
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
            </a>
          </div>

          {/* 3D Pure White Direct Email Compose Form */}
          <form onSubmit={handleComposeMail} className="card-3d p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="book-contact-name"
                  className="mb-1 block font-sans text-xs font-semibold text-[#171717]"
                >
                  Nama Lengkap
                </label>
                <input
                  id="book-contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  autoComplete="name"
                  placeholder="Nama Anda"
                  className="w-full rounded-lg border border-[#EEEEEE] bg-white px-3 py-2 font-sans text-xs text-[#171717] placeholder:text-[#737373] focus:border-[#00FFFF] focus:outline-none focus:ring-2 focus:ring-[#00FFFF]/40"
                />
              </div>

              <div>
                <label
                  htmlFor="book-contact-email"
                  className="mb-1 block font-sans text-xs font-semibold text-[#171717]"
                >
                  Alamat Email
                </label>
                <input
                  id="book-contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={320}
                  autoComplete="email"
                  placeholder="nama@perusahaan.com"
                  className="w-full rounded-lg border border-[#EEEEEE] bg-white px-3 py-2 font-sans text-xs text-[#171717] placeholder:text-[#737373] focus:border-[#00FFFF] focus:outline-none focus:ring-2 focus:ring-[#00FFFF]/40"
                />
              </div>
            </div>

            <div className="mt-3">
              <label
                htmlFor="book-contact-message"
                className="mb-1 block font-sans text-xs font-semibold text-[#171717]"
              >
                Pesan
              </label>
              <textarea
                id="book-contact-message"
                name="message"
                rows={2}
                required
                minLength={5}
                maxLength={2000}
                placeholder="Tuliskan pesan atau topik diskusi Anda..."
                className="w-full resize-none rounded-lg border border-[#EEEEEE] bg-white px-3 py-2 font-sans text-xs text-[#171717] placeholder:text-[#737373] focus:border-[#00FFFF] focus:outline-none focus:ring-2 focus:ring-[#00FFFF]/40"
              />
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="submit"
                className="btn-3d-primary min-h-[40px] rounded-full px-5 py-2 font-sans text-xs font-bold"
              >
                <Send className="h-3.5 w-3.5 text-[#171717]" />
                <span>Kirim via Email</span>
              </button>

              <a
                href={profile.cvUrl}
                download={profile.cvUrl.endsWith(".pdf") ? "Andre-Nathanael-CV.pdf" : undefined}
                className="btn-3d-secondary min-h-[40px] rounded-full px-4 py-2 font-sans text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                <span>Unduh CV</span>
              </a>
            </div>

            {sentHint && (
              <p role="status" className="mt-2 font-sans text-xs font-semibold text-[#171717]">
                {sentHint}
              </p>
            )}
          </form>

          {/* Closing Manga Note in Comic Neue */}
          <p className="font-comic text-center text-xs font-bold italic text-[#525252] sm:text-[13px]">
            “Terima kasih telah membaca The Journey — sampai jumpa di kolaborasi berikutnya!”
          </p>
        </div>
      </BookPage>
    );
  },
);

ContactBookPage.displayName = "ContactBookPage";

export default ContactBookPage;
