"use client";

import React, { useMemo, useState } from "react";
import { Award, Calendar, ExternalLink, Maximize2 } from "lucide-react";
import AnimePresenter from "@/components/storybook/AnimePresenter";
import BookPage from "@/components/storybook/BookPage";
import { useLanguage } from "@/components/storybook/LanguageContext";
import { STORYBOOK_CHARACTERS } from "@/lib/storybook-utils";
import type { CertificationItem, MediaAsset } from "@/types/portfolio";

interface CertificationsBookPageProps {
  authorName: string;
  certifications: CertificationItem[];
  pageNumber: number;
  totalPages: number;
  onPreviewImage: (image: MediaAsset) => void;
}

type CertCategoryKey = "qa" | "automation" | "development" | "other";

function categoryKeyForCertification(item: CertificationItem): CertCategoryKey {
  const text = `${item.title} ${item.issuer}`.toLowerCase();
  if (/playwright|appium|automation|selenium|devops|github actions/.test(text)) {
    return "automation";
  }
  if (/testing|software testing|qa|quality assurance|bug writing/.test(text)) {
    return "qa";
  }
  if (/development|java|spring|programming|databricks|machine learning/.test(text)) {
    return "development";
  }
  return "other";
}

function resolveCertificateLogo(item: CertificationItem): string {
  if (item.logo) return item.logo;
  if (/linkedin/i.test(item.issuer)) return "/issuer-linkedin-learning.svg";
  if (/cisco/i.test(item.issuer)) return "/issuer-cisco.svg";
  if (/british council|etsr/i.test(item.issuer)) return "/issuer-british-council.svg";
  return "/issuer-credential.svg";
}

const CertificationsBookPage = React.forwardRef<
  HTMLDivElement,
  CertificationsBookPageProps
>(({ authorName, certifications, pageNumber, totalPages, onPreviewImage }, ref) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<"all" | CertCategoryKey>("all");

  const categories = useMemo(() => {
    const order: CertCategoryKey[] = ["qa", "automation", "development", "other"];
    return order
      .map((key) => ({
        key,
        label: t.certifications.categories[key],
        count: certifications.filter((item) => categoryKeyForCertification(item) === key)
          .length,
      }))
      .filter((group) => group.count > 0);
  }, [certifications, t]);

  const filteredCertifications = useMemo(() => {
    if (activeCategory === "all") return certifications;
    return certifications.filter(
      (item) => categoryKeyForCertification(item) === activeCategory,
    );
  }, [activeCategory, certifications]);

  return (
    <BookPage
      ref={ref}
      chapterNumber={t.certifications.chapterNumber}
      sectionName={t.certifications.sectionName}
      period={`${certifications.length} ${t.certifications.periodUnit}`}
      authorName={authorName}
      pageNumber={pageNumber}
      totalPages={totalPages}
    >
      <div className="space-y-3.5" data-testid="page-certifications">
        {/* Header */}
        <div className="border-b border-[#EEEEEE] pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-chapter inline-flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
              <span className="h-2 w-2 rounded-xs bg-[#00FFFF] ring-1 ring-[#171717]/15" />
              {t.certifications.eyebrow}
            </span>
            <span className="font-manga rounded-md bg-[#00FFFF] px-2.5 py-0.5 text-xs tracking-[0.08em] text-[#171717]">
              VERIFIED LEARNING!
            </span>
          </div>
          <h2 className="mt-1 font-serif text-xl font-semibold leading-tight text-[#171717] sm:text-2xl">
            {t.certifications.heading}
          </h2>
        </div>

        {/* Anime Character Presenter showing credentials */}
        <AnimePresenter
          pose="explaining"
          customSrc={STORYBOOK_CHARACTERS.projectDocumentation}
          customAlt="Karakter anime memperlihatkan dokumentasi sertifikasi dan kredensial profesional"
          speech={t.certifications.speech}
          compact
        />

        {/* Category Filters (matching existing credentials-showcase behavior) */}
        <div
          data-no-flip="true"
          role="group"
          aria-label={t.certifications.sectionName}
          className="flex flex-wrap gap-1.5"
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            data-testid="cert-filter-all"
            onClick={(e) => {
              e.stopPropagation();
              setActiveCategory("all");
            }}
            className={`min-h-[32px] rounded-full border px-3 py-1 font-sans text-[11px] font-semibold transition-all ${
              activeCategory === "all"
                ? "border-[#00FFFF] bg-[#00FFFF] text-[#171717]"
                : "border-[#EEEEEE] bg-white text-[#525252] hover:border-[#00FFFF] hover:text-[#171717]"
            }`}
          >
            {t.certifications.allFilter} ({certifications.length})
          </button>

          {categories.map((group) => {
            const isActive = activeCategory === group.key;
            return (
              <button
                key={group.key}
                type="button"
                data-testid={`cert-filter-${group.key}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveCategory(group.key);
                }}
                className={`min-h-[32px] rounded-full border px-3 py-1 font-sans text-[11px] font-semibold transition-all ${
                  isActive
                    ? "border-[#00FFFF] bg-[#00FFFF] text-[#171717]"
                    : "border-[#EEEEEE] bg-white text-[#525252] hover:border-[#00FFFF] hover:text-[#171717]"
                }`}
              >
                {group.label} ({group.count})
              </button>
            );
          })}
        </div>

        {/* Modern Pure White × Neon Cyan Certificate Cards (100% Exact Existing Data) */}
        <div
          data-no-flip="true"
          className="grid gap-3 sm:grid-cols-2"
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          {filteredCertifications.map((cert, index) => {
            const logoSrc = resolveCertificateLogo(cert);
            const categoryKey = categoryKeyForCertification(cert);
            const category = t.certifications.categories[categoryKey];

            return (
              <article
                key={`${cert.title}-${cert.issuer}-${index}`}
                data-testid={`cert-card-${index}`}
                className="card-3d flex items-start gap-3 p-3.5"
              >
                {/* Clickable Original Certificate Image -> Opens Lightbox */}
                <button
                  type="button"
                  data-testid={`cert-zoom-${index}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onPreviewImage({
                      src: logoSrc,
                      alt: `Sertifikat ${cert.title} — ${cert.issuer}`,
                      caption: `${cert.title} · ${cert.issuer}${cert.year ? ` (${cert.year})` : ""}`,
                    });
                  }}
                  aria-label={`Perbesar gambar sertifikat: ${cert.title}`}
                  className="group relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#EEEEEE] bg-white p-1.5 transition-all hover:border-[#00FFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <img
                    src={logoSrc}
                    alt={`${cert.issuer} — ${cert.title}`}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#00FFFF] text-[#171717] opacity-0 shadow-xs transition-opacity group-hover:opacity-100"
                  >
                    <Maximize2 className="h-2.5 w-2.5" />
                  </span>
                </button>

                {/* Exact Existing Certificate Info */}
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#00FFFF] px-2 py-0.5 font-sans text-[10px] font-bold text-[#171717]">
                        <Award className="h-2.5 w-2.5 text-[#171717]" />
                        {category}
                      </span>
                      {cert.year && (
                        <span className="inline-flex items-center gap-1 font-sans text-[10px] font-semibold text-[#737373]">
                          <Calendar className="h-2.5 w-2.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                          {cert.year}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1 font-serif text-[13.5px] font-semibold leading-snug text-[#171717]">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 font-sans text-[11px] font-medium text-[#525252]">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPreviewImage({
                          src: logoSrc,
                          alt: `Sertifikat ${cert.title} — ${cert.issuer}`,
                          caption: `${cert.title} · ${cert.issuer}${cert.year ? ` (${cert.year})` : ""}`,
                        });
                      }}
                      className="btn-3d-secondary rounded-full px-2.5 py-0.5 font-sans text-[10px] font-semibold"
                    >
                      <Maximize2 className="h-2.5 w-2.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                      <span>{t.certifications.zoom}</span>
                    </button>

                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        data-testid={`cert-verify-${index}`}
                        className="btn-3d-primary rounded-full px-2.5 py-0.5 font-sans text-[10px] font-bold"
                      >
                        <span>{t.certifications.verify}</span>
                        <ExternalLink className="h-2.5 w-2.5 text-[#171717]" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </BookPage>
  );
});

CertificationsBookPage.displayName = "CertificationsBookPage";

export default CertificationsBookPage;
