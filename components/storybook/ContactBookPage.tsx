"use client";

import React, { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Send, Settings } from "lucide-react";
import BookPage from "@/components/storybook/BookPage";
import type { Profile } from "@/types/portfolio";

interface ContactBookPageProps {
  profile: Profile;
  pageNumber: number;
  totalPages: number;
}

const ContactBookPage = React.forwardRef<HTMLDivElement, ContactBookPageProps>(
  ({ profile, pageNumber, totalPages }, ref) => {
    const [sending, setSending] = useState(false);
    const [feedback, setFeedback] = useState<{
      type: "success" | "error";
      text: string;
    } | null>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();
      setSending(true);
      setFeedback(null);

      const form = event.currentTarget;
      const formData = new FormData(form);
      const body = {
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        message: String(formData.get("message") || ""),
        website: String(formData.get("website") || ""),
      };

      try {
        const response = await fetch("/api/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || "Pesan belum dapat dikirim.");
        }
        form.reset();
        setFeedback({
          type: "success",
          text: "Pesan terkirim ke kotak masuk CMS. Terima kasih telah menghubungi saya.",
        });
      } catch (error) {
        setFeedback({
          type: "error",
          text:
            error instanceof Error
              ? error.message
              : "Terjadi kendala saat mengirim pesan. Silakan coba lagi.",
        });
      } finally {
        setSending(false);
      }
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
          className="space-y-4"
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Halaman Penutup — Kontak
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium leading-tight text-[#172033]">
              Mari Berdiskusi Tentang Kualitas Produk
            </h2>
            <p className="mt-1 font-sans text-xs leading-relaxed text-[#697386]">
              Terbuka untuk diskusi seputar Software Quality Assurance, Test Automation, maupun kolaborasi tim engineering.
            </p>
          </div>

          {/* Direct Links Row */}
          <div className="grid gap-2 sm:grid-cols-3">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] px-3 py-2.5 transition-colors hover:border-[#2563EB] hover:bg-[#EAF1FC]/60"
            >
              <div className="min-w-0">
                <p className="flex items-center gap-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#173B70]">
                  <Mail className="h-3 w-3 text-[#2563EB]" />
                  Email
                </p>
                <p className="mt-0.5 truncate font-sans text-[11px] text-[#697386] group-hover:text-[#172033]">
                  {profile.email}
                </p>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#697386] group-hover:text-[#2563EB]" />
            </a>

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

          {/* Live CMS Contact Form (/api/messages) */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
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

            <div className="mt-3">
              <label
                htmlFor="book-contact-message"
                className="mb-1 block font-sans text-[11px] font-medium text-[#172033]"
              >
                Pesan
              </label>
              <textarea
                id="book-contact-message"
                name="message"
                rows={3}
                required
                minLength={5}
                maxLength={4000}
                placeholder="Tuliskan pesan atau topik diskusi Anda di sini..."
                className="w-full resize-none rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 font-sans text-xs text-[#172033] placeholder:text-[#697386]/60 focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            {/* Honeypot compatible with /api/messages */}
            <label className="sr-only" aria-hidden="true">
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-full bg-[#173B70] px-5 py-2 font-sans text-xs font-medium text-white transition-colors hover:bg-[#2563EB] disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{sending ? "Mengirim..." : "Kirim Pesan"}</span>
              </button>

              <a
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 font-sans text-[11px] font-medium text-[#697386] transition-colors hover:border-[#2563EB] hover:text-[#173B70]"
              >
                <Settings className="h-3 w-3" />
                <span>Kelola CMS</span>
              </a>
            </div>

            {feedback && (
              <p
                role="status"
                className={`mt-2.5 inline-flex items-center gap-1.5 font-sans text-[11px] font-medium ${
                  feedback.type === "success" ? "text-emerald-700" : "text-red-700"
                }`}
              >
                {feedback.type === "success" && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                <span>{feedback.text}</span>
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
