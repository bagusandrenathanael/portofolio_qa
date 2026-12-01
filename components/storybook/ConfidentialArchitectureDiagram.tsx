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

const PILLARS = [
  {
    icon: Database,
    title: "Database Layer",
    desc: "Rekonsiliasi tabel & struktur data relasional",
  },
  {
    icon: Server,
    title: "API & Backend",
    desc: "Integrasi layanan & validasi respons",
  },
  {
    icon: CheckSquare,
    title: "Data Validation",
    desc: "Cek null, duplikasi & source-to-target SQL",
  },
  {
    icon: ShieldCheck,
    title: "Software Testing",
    desc: "Functional, integration, performance & security",
  },
];

const PIPELINE = [
  { step: "01", label: "Source Systems", sub: "Data Operasional" },
  { step: "02", label: "ETL Pipeline", sub: "Extract · Transform" },
  { step: "03", label: "SQL Validation", sub: "QA Reconciliation" },
  { step: "04", label: "Verified ODS", sub: "Data Siap Pakai" },
];

/**
 * Diagram Proses Generik & Ilustrasi Teknis untuk BNI / Ideaco Confidential Case Study.
 * Strictly zero internal screenshots, zero customer data, zero internal URLs, zero credentials.
 */
export default function ConfidentialArchitectureDiagram() {
  return (
    <div className="card-3d space-y-3.5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEEEEE] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#171717] text-[#00FFFF]">
            <Workflow className="h-4 w-4" />
          </span>
          <div>
            <p className="font-chapter text-[11px] uppercase text-[#171717]">
              Diagram Proses Generik · QA & Data Engineering
            </p>
            <p className="font-sans text-[11px] text-[#737373]">
              Ilustrasi konseptual tanpa data internal maupun screenshot sistem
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
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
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
          Alur Validasi Data Generik (Source-to-Target)
        </p>
        <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:items-center sm:justify-between">
          {PIPELINE.map((node, index) => (
            <React.Fragment key={node.step}>
              <div className="flex flex-1 flex-col rounded-lg border border-[#EEEEEE] bg-white px-2.5 py-2 shadow-[inset_0_-2px_0_#00FFFF]">
                <span className="font-sans text-[10px] font-bold text-[#737373]">
                  TAHAP {node.step}
                </span>
                <span className="font-sans text-xs font-bold text-[#171717]">
                  {node.label}
                </span>
                <span className="font-body text-[11px] text-[#525252]">
                  {node.sub}
                </span>
              </div>
              {index < PIPELINE.length - 1 && (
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
