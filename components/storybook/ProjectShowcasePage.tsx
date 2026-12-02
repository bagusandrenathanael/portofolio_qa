"use client";

import React from "react";
import {
  ArrowRight,
  Bot,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Gauge,
  Info,
  Layers,
  Network,
  Server,
  ShieldAlert,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import AnimePresenter from "@/components/storybook/AnimePresenter";
import BookPage from "@/components/storybook/BookPage";
import BrowserMockup from "@/components/storybook/BrowserMockup";
import ConfidentialArchitectureDiagram from "@/components/storybook/ConfidentialArchitectureDiagram";
import { useLanguage } from "@/components/storybook/LanguageContext";
import SmartphoneMockup from "@/components/storybook/SmartphoneMockup";
import type { SupportedLocale } from "@/lib/storybook-i18n";
import type {
  MediaAsset,
  ProjectShowcaseData,
  ToolUsage,
} from "@/types/portfolio";

interface ProjectShowcasePageProps {
  showcase: ProjectShowcaseData;
  authorName: string;
  pageNumber: number;
  totalPages: number;
  onPreviewImage: (image: MediaAsset) => void;
}

const toolCategoryIcons: Record<ToolUsage["category"], LucideIcon> = {
  automation: Bot,
  api: Network,
  performance: Gauge,
  database: Database,
  tracking: Bug,
  testing: ClipboardCheck,
  infra: Server,
};

const PGI_PUBLIC_HIGHLIGHTS: Record<SupportedLocale, string[]> = {
  id: [
    "Layanan Gadai Elektronik (HP, Laptop, Kamera, TV)",
    "Layanan Gadai BPKB Kendaraan (Motor & Mobil)",
    "Layanan Gadai Emas & Logam Mulia",
    "Terintegrasi dengan Aplikasi Mobile GAOL (OJK)",
  ],
  en: [
    "Electronics Pawn Services (Phones, Laptops, Cameras, TVs)",
    "Vehicle BPKB Pawn Services (Motorcycles & Cars)",
    "Gold & Precious Metals Pawn Services",
    "Integrated with GAOL Mobile App (OJK Supervised)",
  ],
  zh: [
    "电子产品典当服务（手机、笔记本、相机、电视）",
    "车辆所有权证（BPKB）典当服务（摩托车与汽车）",
    "黄金与贵金属典当服务",
    "与 GAOL 移动应用集成（OJK 监管）",
  ],
  ja: [
    "電子機器の質預かりサービス（スマホ・PC・カメラ・TV）",
    "車両 BPKB 担保サービス（バイク・自動車）",
    "金・貴金属の質預かりサービス",
    "GAOL モバイルアプリと連携（OJK 監督下）",
  ],
  ko: [
    "전자제품 전당 서비스 (스마트폰, 노트북, 카메라, TV)",
    "차량 BPKB 담보 서비스 (오토바이 및 자동차)",
    "금 및 귀금속 전당 서비스",
    "GAOL 모바일 앱과 연동 (OJK 감독)",
  ],
};

const ProjectShowcasePage = React.forwardRef<HTMLDivElement, ProjectShowcasePageProps>(
  ({ showcase, authorName, pageNumber, totalPages, onPreviewImage }, ref) => {
    const { locale, t } = useLanguage();
    const isPgiPublicWeb = showcase.id === "pgi-public-web";
    const isPgiGaolMobile = showcase.id === "pgi-gaol-mobile";
    const isPgiInternalQa = showcase.id === "pgi-internal-qa";
    const isNexsoftDms = showcase.id === "nexsoft-dms";
    const isBniStory = showcase.id === "bni-confidential-story";

    return (
      <BookPage
        ref={ref}
        chapterNumber={showcase.chapterNumber}
        sectionName={showcase.sectionName}
        period={showcase.period}
        authorName={authorName}
        pageNumber={pageNumber}
        totalPages={totalPages}
      >
        <div className="space-y-3.5" data-testid={`showcase-${showcase.id}`}>
          {/* A. COMPANY HEADER */}
          <div className="flex items-start justify-between gap-3 border-b border-[#EEEEEE] pb-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-manga inline-block rounded-md bg-[#00FFFF] px-2.5 py-0.5 text-xs tracking-[0.08em] text-[#171717]">
                  {showcase.mangaStamp}
                </span>
                <span className="font-sans text-[11px] font-semibold text-[#525252]">
                  {showcase.companyName}
                </span>
              </div>

              <h3 className="mt-1.5 font-serif text-xl font-semibold leading-tight text-[#171717] sm:text-2xl">
                {showcase.title}
              </h3>
              <p className="mt-0.5 font-sans text-xs font-medium text-[#737373]">
                {showcase.position} · {showcase.period}
              </p>
            </div>

            {showcase.companyLogo && (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#EEEEEE] bg-white p-1.5">
                <img
                  src={showcase.companyLogo}
                  alt={`Logo ${showcase.companyName}`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            )}
          </div>

          {/* B. ANIME CHARACTER PRESENTER (Tour Guide) */}
          <AnimePresenter
            pose={showcase.presenterPose}
            speech={showcase.presenterSpeech}
            note={showcase.presenterNote}
            compact
          />

          {/* C. PROJECT OVERVIEW */}
          <div className="space-y-2">
            <p className="font-body text-[13.5px] leading-[1.7] text-[#525252] sm:text-[14.5px]">
              {showcase.overview}
            </p>
            {showcase.businessContext && (
              <p className="font-body text-[13px] leading-[1.65] text-[#525252]">
                {showcase.businessContext}
              </p>
            )}
            {showcase.disclaimer && (
              <div className="flex items-start gap-2 rounded-xl border border-[#EEEEEE] border-l-4 border-l-[#00FFFF] bg-white px-3 py-2">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                <p className="font-sans text-[11px] leading-relaxed text-[#525252]">
                  {showcase.disclaimer}
                </p>
              </div>
            )}
          </div>

          {/* D. PROJECT PREVIEW (Tailored strictly per product type!) */}
          {isPgiPublicWeb && showcase.externalLink && (
            <BrowserMockup
              title={`Pusat Gadai Indonesia — ${t.showcase.publicWebsiteLabel}`}
              urlDisplay="https://www.pusatgadaiindonesia.id/"
              externalLink={showcase.externalLink}
              iframeSupported={Boolean(showcase.iframeSupported)}
              fallbackHighlights={PGI_PUBLIC_HIGHLIGHTS[locale]}
              badgeLabel="Live Website · OJK"
            />
          )}

          {isPgiGaolMobile &&
            showcase.mobileAppMeta &&
            showcase.previewImage &&
            showcase.externalLink && (
              <SmartphoneMockup
                appName={showcase.mobileAppMeta.appName}
                developer={showcase.mobileAppMeta.developer}
                logo={showcase.mobileAppMeta.logo}
                regulatorNote={showcase.mobileAppMeta.regulatorNote}
                publicFeatures={showcase.mobileAppMeta.publicFeatures}
                previewImage={showcase.previewImage}
                externalLink={showcase.externalLink}
                onPreviewImage={onPreviewImage}
              />
            )}

          {isPgiInternalQa && showcase.previewImage && (
            <BrowserMockup
              title="Pugindo Web App"
              urlDisplay="internal://pugindo-web-app"
              iframeSupported={false}
              previewImage={showcase.previewImage}
              onPreviewImage={onPreviewImage}
              badgeLabel="Internal QA Preview"
            />
          )}

          {isNexsoftDms && showcase.previewImage && (
            <BrowserMockup
              title="nexSoft NexDist — Enterprise DMS"
              urlDisplay="https://nd04.nexcloud.id/nexdist/"
              externalLink={showcase.externalLink}
              iframeSupported={false}
              previewImage={showcase.previewImage}
              onPreviewImage={onPreviewImage}
              badgeLabel="Login Portal · Public Preview"
            />
          )}

          {isBniStory && <ConfidentialArchitectureDiagram />}

          {/* CONFIDENTIAL STORY STEPS (BNI / Ideaco) */}
          {showcase.confidentialSteps && showcase.confidentialSteps.length > 0 && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {showcase.confidentialSteps.map((item) => (
                <div key={item.step} className="card-3d p-3.5">
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="rounded-full bg-[#00FFFF] px-2 py-0.5 font-sans text-[10px] font-bold text-[#171717]">
                      {item.step}
                    </span>
                    <h4 className="font-chapter text-[11px] uppercase text-[#171717]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="font-body text-[13px] leading-relaxed text-[#525252]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* E. MY RESPONSIBILITIES */}
          {showcase.responsibilities && showcase.responsibilities.length > 0 && (
            <div className="card-3d p-3.5">
              <h4 className="font-chapter mb-2 text-[11px] uppercase text-[#171717]">
                {t.showcase.responsibilities}
              </h4>
              <ul className="space-y-1.5">
                {showcase.responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="font-body flex items-start gap-2 text-[13px] leading-relaxed text-[#171717]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* MODULES TESTED */}
          {showcase.modulesTested && showcase.modulesTested.length > 0 && (
            <div className="card-3d p-3.5">
              <h4 className="font-chapter mb-2 flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                <Layers className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                <span>{t.showcase.modules}</span>
              </h4>
              <ul className="space-y-1.5">
                {showcase.modulesTested.map((mod, idx) => (
                  <li
                    key={idx}
                    className="font-body flex items-start gap-2 text-[13px] leading-relaxed text-[#525252]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FFFF] ring-1 ring-[#171717]/20" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* G. TESTING DOCUMENTATION (Positive & Negative Test Cases) */}
          {(showcase.positiveScenarios?.length || showcase.negativeScenarios?.length) && (
            <div className="grid gap-3 sm:grid-cols-2">
              {showcase.positiveScenarios && showcase.positiveScenarios.length > 0 && (
                <div className="card-3d p-3.5">
                  <p className="font-chapter mb-1.5 flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                    <span>{t.showcase.positiveCase}</span>
                  </p>
                  <ul className="space-y-1.5">
                    {showcase.positiveScenarios.map((sc, idx) => (
                      <li
                        key={idx}
                        className="font-body text-[12.5px] leading-relaxed text-[#171717]"
                      >
                        • {sc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {showcase.negativeScenarios && showcase.negativeScenarios.length > 0 && (
                <div className="card-3d p-3.5">
                  <p className="font-chapter mb-1.5 flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                    <ShieldAlert className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                    <span>{t.showcase.negativeCase}</span>
                  </p>
                  <ul className="space-y-1.5">
                    {showcase.negativeScenarios.map((sc, idx) => (
                      <li
                        key={idx}
                        className="font-body text-[12.5px] leading-relaxed text-[#171717]"
                      >
                        • {sc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* F. TOOLS & TECHNOLOGIES WITH USAGE */}
          {showcase.toolsWithUsage && showcase.toolsWithUsage.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-chapter text-[11px] uppercase text-[#737373]">
                {t.showcase.tools}
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {showcase.toolsWithUsage.map((tool) => {
                  const Icon = toolCategoryIcons[tool.category] || ClipboardCheck;
                  return (
                    <div
                      key={tool.name}
                      className="card-3d flex items-start gap-2.5 p-2.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#171717] text-[#00FFFF]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-sans text-xs font-bold text-[#171717]">
                          {tool.name}
                        </p>
                        <p className="font-body mt-0.5 text-[12px] leading-snug text-[#525252]">
                          {tool.usage}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* H. RESULTS, DEFECT POLICY & LEARNINGS */}
          {(showcase.results || showcase.defectPolicy) && (
            <div className="card-3d space-y-2 p-3.5">
              {showcase.results && (
                <div>
                  <h4 className="font-chapter text-[11px] uppercase text-[#171717]">
                    {t.showcase.verifiedResults}
                  </h4>
                  <p className="font-body mt-1 text-[13px] leading-relaxed text-[#525252]">
                    {showcase.results}
                  </p>
                </div>
              )}
              {showcase.defectPolicy && (
                <p className="font-body border-t border-[#EEEEEE] pt-2 text-[12.5px] leading-relaxed text-[#525252]">
                  <strong className="font-semibold text-[#171717]">
                    {t.showcase.defectManagement}
                  </strong>{" "}
                  {showcase.defectPolicy}
                </p>
              )}
            </div>
          )}

          {showcase.learnings && (
            <div className="card-3d border-l-4 border-l-[#00FFFF] p-3.5">
              <p className="font-chapter mb-1 flex items-center gap-1.5 text-[11px] uppercase text-[#171717]">
                <Sparkles className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                <span>{t.showcase.learning}</span>
              </p>
              <p className="font-serif text-sm italic leading-relaxed text-[#171717]">
                {showcase.learnings}
              </p>
            </div>
          )}

          {showcase.nextHint && (
            <p className="font-comic inline-flex items-center gap-1.5 text-xs font-bold text-[#525252] sm:text-[13px]">
              <span>{showcase.nextHint}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
            </p>
          )}
        </div>
      </BookPage>
    );
  },
);

ProjectShowcasePage.displayName = "ProjectShowcasePage";

export default ProjectShowcasePage;
