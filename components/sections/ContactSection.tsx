"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Send } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Profile } from "@/types/portfolio";

interface ContactSectionProps {
  profile: Profile;
}

export default function ContactSection({ profile }: ContactSectionProps) {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null,
  );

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
        text: "Pesan Anda telah tersimpan dan diterima. Terima kasih telah menghubungi saya.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Terjadi kendala saat mengirim pesan. Silakan coba kembali.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="kontak" className="bg-[#F7F4ED] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Kontak & Kolaborasi"
          title="Mari Berdiskusi Tentang Kualitas Produk"
          description="Terbuka untuk peluang kerja sama, diskusi seputar Software Quality Assurance, Test Automation, maupun kebutuhan tim engineering Anda."
          indexLabel="Bagian 04 — Hubungi"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Channels */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="font-serif text-xl italic leading-relaxed text-[#252525]">
                “Kualitas terbaik lahir dari komunikasi yang jelas dan kolaborasi yang saling percaya.”
              </p>
              <p className="font-sans text-sm leading-relaxed text-[#77736D]">
                Anda dapat mengirim pesan langsung melalui formulir di samping (terhubung langsung ke CMS portofolio) atau melalui tautan profesional di bawah ini.
              </p>
            </div>

            <div className="divide-y divide-[#DED8CC] rounded-2xl border border-[#DED8CC] bg-[#EDE7DA]/70 px-5">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center justify-between py-4 transition-colors hover:text-[#2563EB]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <div className="min-w-0">
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-[#77736D]">
                      Email
                    </p>
                    <p className="truncate font-sans text-sm font-medium text-[#252525] group-hover:text-[#2563EB]">
                      {profile.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#77736D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between py-4 transition-colors hover:text-[#2563EB]"
              >
                <div>
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-[#77736D]">
                    LinkedIn
                  </p>
                  <p className="font-sans text-sm font-medium text-[#252525] group-hover:text-[#2563EB]">
                    Profil Profesional LinkedIn
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#77736D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]" />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between py-4 transition-colors hover:text-[#2563EB]"
              >
                <div>
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-[#77736D]">
                    GitHub
                  </p>
                  <p className="font-sans text-sm font-medium text-[#252525] group-hover:text-[#2563EB]">
                    Repositori & Eksperimen Otomasi
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#77736D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]" />
              </a>
            </div>
          </div>

          {/* Contact Form (connected to existing /api/messages CMS inbox) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#DED8CC] bg-[#EDE7DA]/60 p-6 sm:p-8"
            >
              <h3 className="font-serif text-2xl font-medium text-[#252525]">
                Kirim Pesan Langsung
              </h3>
              <p className="mt-1.5 font-sans text-sm text-[#77736D]">
                Sampaikan kebutuhan posisi, proyek, atau pertanyaan seputar pengalaman QA saya.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="storybook-contact-name"
                    className="mb-1.5 block font-sans text-xs font-medium text-[#252525]"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="storybook-contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="name"
                    placeholder="Nama Anda"
                    className="w-full rounded-xl border border-[#DED8CC] bg-[#F7F4ED] px-4 py-3 font-sans text-sm text-[#252525] placeholder:text-[#77736D]/60 focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="storybook-contact-email"
                    className="mb-1.5 block font-sans text-xs font-medium text-[#252525]"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="storybook-contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={320}
                    autoComplete="email"
                    placeholder="nama@perusahaan.com"
                    className="w-full rounded-xl border border-[#DED8CC] bg-[#F7F4ED] px-4 py-3 font-sans text-sm text-[#252525] placeholder:text-[#77736D]/60 focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="storybook-contact-message"
                  className="mb-1.5 block font-sans text-xs font-medium text-[#252525]"
                >
                  Pesan
                </label>
                <textarea
                  id="storybook-contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={5}
                  maxLength={4000}
                  placeholder="Tuliskan pesan atau topik diskusi Anda di sini..."
                  className="w-full resize-none rounded-xl border border-[#DED8CC] bg-[#F7F4ED] px-4 py-3 font-sans text-sm text-[#252525] placeholder:text-[#77736D]/60 focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              {/* Honeypot field compatible with existing /api/messages */}
              <label className="sr-only" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 font-sans text-sm font-medium text-white transition-all hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <Send className="h-4 w-4" />
                  <span>{sending ? "Mengirim..." : "Kirim Pesan"}</span>
                </button>

                {feedback && (
                  <p
                    role="status"
                    className={`inline-flex items-center gap-1.5 font-sans text-xs font-medium ${
                      feedback.type === "success" ? "text-emerald-700" : "text-red-700"
                    }`}
                  >
                    {feedback.type === "success" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    <span>{feedback.text}</span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
