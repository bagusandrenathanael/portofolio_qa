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
      try {
        await navigator.clipboard.writeText(profile.email);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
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
        density="hard"
      >
        <div
          className="space-y-3.5"
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          {/* Header + 08_contact.png */}
          <div className="grid items-center gap-4 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                Halaman Penutup — Kontak
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium leading-tight text-[#172033]">
                Mari Berdiskusi Tentang Kualitas Produk
              </h2>
              <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#697386]">
                Terbuka untuk peluang profesional, diskusi seputar Software Quality Assurance, Test Automation, maupun kolaborasi tim engineering.
              </p>
            </div>

            <div className="sm:col-span-5">
              <MangaCharacterPanel
                src={profile.contactCharacterImage}
                alt="Ilustrasi karakter anime melambaikan tangan dengan ikon Email, LinkedIn, dan GitHub"
                speech="Mari Terhubung!"
                size="sm"
              />
            </div>
          </div>

          {/* Professional Contact Links */}
          <div className="grid gap-2 sm:grid-cols-3">
            <div className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] px-3 py-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="min-w-0 flex-1 pr-2 hover:text-[#2563EB]"
              >
                <p className="flex items-center gap-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#173B70]">
                  <Mail className="h-3 w-3 text-[#2563EB]" />
                  Email
                </p>
                <p className="mt-0.5 truncate font-sans text-[11px] text-[#697386]">
                  {profile.email}
                </p>
              </a>
              <button
                type="button"
                onClick={() => void copyEmail()}
                aria-label="Salin alamat email"
                title={copied ? "Email tersalin" : "Salin email"}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#173B70] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] px-3 py-2.5 transition-colors hover:border-[#2563EB] hover:bg-[#EAF1FC]/60"
            >
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#173B70]">
                  LinkedIn
                </p>
                <p className="mt-0.5 font-sans text-[11px] text-[#697386] group-hover:text-[#172033]">
                  Profil Profesional
                </p>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#697386] group-hover:text-[#2563EB]" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] px-3 py-2.5 transition-colors hover:border-[#2563EB] hover:bg-[#EAF1FC]/60"
            >
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#173B70]">
                  GitHub
                </p>
                <p className="mt-0.5 font-sans text-[11px] text-[#697386] group-hover:text-[#172033]">
                  Repositori QA
                </p>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#697386] group-hover:text-[#2563EB]" />
            </a>
          </div>

          {/* Direct Email Compose Form (No CMS / No Backend Database Required) */}
          <form
            onSubmit={handleComposeMail}
            className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-3.5"
          >
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="book-contact-name"
                  className="mb-1 block font-sans text-[11px] font-medium text-[#172033]"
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
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 font-sans text-xs text-[#172033] placeholder:text-[#697386]/60 focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="book-contact-email"
                  className="mb-1 block font-sans text-[11px] font-medium text-[#172033]"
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
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 font-sans text-xs text-[#172033] placeholder:text-[#697386]/60 focus:border-[#2563EB] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-2.5">
              <label
                htmlFor="book-contact-message"
                className="mb-1 block font-sans text-[11px] font-medium text-[#172033]"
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
                className="w-full resize-none rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 font-sans text-xs text-[#172033] placeholder:text-[#697386]/60 focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#173B70] px-5 py-2 font-sans text-xs font-medium text-white transition-colors hover:bg-[#2563EB]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Kirim via Email</span>
              </button>

              <a
                href={profile.cvUrl}
                download={profile.cvUrl.endsWith(".pdf") ? "Andre-Nathanael-CV.pdf" : undefined}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 font-sans text-[11px] font-medium text-[#172033] transition-colors hover:border-[#2563EB] hover:text-[#173B70]"
              >
                <Download className="h-3 w-3" />
                <span>Unduh CV</span>
              </a>
            </div>

            {sentHint && (
              <p role="status" className="mt-2 font-sans text-[11px] font-medium text-emerald-700">
                {sentHint}
              </p>
            )}
          </form>
        </div>
      </BookPage>
    );
  },
);

ContactBookPage.displayName = "ContactBookPage";

export default ContactBookPage;
