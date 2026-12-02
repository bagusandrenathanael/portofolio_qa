"use client";

import React from "react";
import {
  ArrowRight,
  CheckSquare,
  Database,
  Lock,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { useLanguage } from "@/components/storybook/LanguageContext";

const PILLAR_ICONS = [Database, Server, CheckSquare, ShieldCheck];

/**
 * Diagram Proses Generik & Ilustrasi Teknis untuk BNI / Ideaco Confidential Case Study.
 * Strictly zero internal screenshots, zero customer data, zero internal URLs, zero credentials.
 */
export default function ConfidentialArchitectureDiagram() {
  const { t } = useLanguage();

  return (
    <div className="card-3d space-y-3.5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEEEEE] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#171717] text-[#00FFFF]">
            <Workflow className="h-4 w-4" />
          </span>
          <div>
            <p className="font-chapter text-[11px] uppercase text-[#171717]">
              {t.showcase.confidentialTitle}
            </p>
            <p className="font-sans text-[11px] text-[#737373]">
              {t.showcase.confidentialSub}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#00FFFF] px-2.5 py-0.5 font-sans text-[10px] font-bold text-[#171717]">
          <Lock className="h-3 w-3 text-[#171717]" />
          NDA / Confidential
        </span>
      </div>

      {/* 4 Conceptual Technical Illustration Pillars */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {t.showcase.pillars.map((pillar, index) => {
          const Icon = PILLAR_ICONS[index] || Database;
          return (
            <div
              key={pillar.title}
              className="flex flex-col items-start rounded-xl border border-[#EEEEEE] bg-white p-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#171717] text-[#00FFFF]">
                <Icon className="h-4 w-4" />
              </span>
              <p className="mt-2 font-sans text-xs font-bold text-[#171717]">
                {pillar.title}
              </p>
              <p className="font-body mt-0.5 text-[11px] leading-snug text-[#525252]">
                {pillar.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Generic ETL + QA Flow Diagram */}
      <div className="rounded-xl border border-[#EEEEEE] bg-white p-3">
        <p className="font-chapter mb-2 text-[10px] uppercase text-[#737373]">
          {t.showcase.genericFlowTitle}
        </p>
        <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:items-center sm:justify-between">
          {t.showcase.pipeline.map((node, index) => (
            <React.Fragment key={node.step}>
              <div className="flex flex-1 flex-col rounded-lg border border-[#EEEEEE] bg-white px-2.5 py-2 shadow-[inset_0_-2px_0_#00FFFF]">
                <span className="font-sans text-[10px] font-bold text-[#737373]">
                  {t.showcase.stageLabel} {node.step}
                </span>
                <span className="font-sans text-xs font-bold text-[#171717]">
                  {node.label}
                </span>
                <span className="font-body text-[11px] text-[#525252]">
                  {node.sub}
                </span>
              </div>
              {index < t.showcase.pipeline.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-4 w-4 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)] sm:block"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
