import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "automation-testing",
    title: "Automation Testing",
    description:
      "Membangun skrip pengujian terstruktur dan mudah dirawat untuk mempercepat pemeriksaan regression berulang.",
    items: ["Playwright", "Selenium", "Katalon Studio", "Cucumber BDD"],
  },
  {
    id: "api-testing",
    title: "API Testing",
    description:
      "Memverifikasi kontrak layanan, status respons, struktur payload JSON, serta integrasi antar layanan backend.",
    items: ["Postman", "REST API Testing"],
  },
  {
    id: "performance-testing",
    title: "Performance Testing",
    description:
      "Mengamati ketahanan layanan, waktu respons, dan kestabilan sistem pada skenario beban pengujian.",
    items: ["Apache JMeter"],
  },
  {
    id: "programming",
    title: "Programming",
    description:
      "Bahasa pemrograman yang digunakan secara langsung dalam pengembangan test script otomasi dan utilitas pengujian.",
    items: ["TypeScript", "JavaScript"],
  },
  {
    id: "supporting-tools",
    title: "Supporting Tools",
    description:
      "Perangkat pendukung pengujian lintas perangkat, inspeksi jaringan, validasi basis data, dan kolaborasi kode.",
    items: ["BrowserStack", "Chrome DevTools", "Git", "SQL"],
  },
  {
    id: "methodology",
    title: "Methodology",
    description:
      "Kerangka kerja dan praktik pengujian perangkat lunak untuk menjaga keselarasan antara kualitas dan jadwal rilis.",
    items: [
      "SDLC",
      "STLC",
      "Agile",
      "Scrum",
      "Manual Testing",
      "Regression Testing",
      "Functional Testing",
    ],
  },
];
