import type {
  HardSkillItem,
  SkillCategory,
  SoftSkillItem,
} from "@/types/portfolio";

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
    title: "Programming & Development",
    description:
      "Bahasa pemrograman serta framework frontend dan backend yang digunakan dalam otomasi pengujian dan pengembangan aplikasi web.",
    items: [
      "TypeScript",
      "JavaScript",
      "React.js",
      "Vue.js",
      "Spring Boot (Java)",
      "Node.js Native",
    ],
  },
  {
    id: "database",
    title: "Database",
    description:
      "Validasi konsistensi tabel relasional, rekonsiliasi data ETL source-to-target, serta verifikasi query backend.",
    items: ["SQL", "SQLYog"],
  },
  {
    id: "workflow",
    title: "Development Workflow",
    description:
      "Kolaborasi tim engineering, version control, inspeksi jaringan, dan manajemen siklus pengujian.",
    items: ["Git", "Agile", "Scrum", "Chrome DevTools", "BrowserStack"],
  },
];

/**
 * Daftar Hard Skills terstruktur dengan logo teknologi resmi lokal (Devicon / Simple Icons)
 * atau ikon Lucide relevan apabila logo resmi tidak tersedia.
 * Tidak menampilkan persentase fiktif — setiap skill disertai contoh penerapan nyata & referensi proyek.
 */
export const hardSkillsData: HardSkillItem[] = [
  {
    id: "playwright",
    name: "Playwright",
    categoryId: "automation-testing",
    categoryLabel: "Automation Testing",
    logoSrc: "/assets/tech-logos/playwright.svg",
    description: "Framework end-to-end dan regression automation modern lintas browser.",
    workExample: "Membangun skrip automated regression dengan arsitektur Page Object Model (POM) dalam TypeScript.",
    relatedProjects: ["Pugindo Web App (PGI)"],
  },
  {
    id: "selenium",
    name: "Selenium",
    categoryId: "automation-testing",
    categoryLabel: "Automation Testing",
    logoSrc: "/assets/tech-logos/selenium.svg",
    description: "Otomasi pengujian antarmuka web untuk skenario fungsional dan regresi.",
    workExample: "Mengotomasi skenario verifikasi berulang pada aplikasi web enterprise dan operasional.",
    relatedProjects: ["ND6 & Nexchief (nexSoft)", "Pugindo Web App (PGI)"],
  },
  {
    id: "katalon-studio",
    name: "Katalon Studio",
    categoryId: "automation-testing",
    categoryLabel: "Automation Testing",
    fallbackIcon: "bot",
    description: "Platform test automation berbasis Groovy untuk skenario web dan API enterprise.",
    workExample: "Menyusun skrip otomasi untuk modul Distribution Management System berbasis FSD & Change Request.",
    relatedProjects: ["ND6 & Nexchief (nexSoft)", "Pugindo Web App (PGI)"],
  },
  {
    id: "cucumber",
    name: "Cucumber BDD",
    categoryId: "automation-testing",
    categoryLabel: "Automation Testing",
    logoSrc: "/assets/tech-logos/cucumber.svg",
    description: "Pendekatan Behavior-Driven Development dengan skenario Gherkin yang mudah dibaca lintas tim.",
    workExample: "Menyelaraskan skenario pengujian otomatis dengan alur acceptance criteria bisnis.",
    relatedProjects: ["Pugindo Web App (PGI)"],
  },
  {
    id: "postman",
    name: "Postman",
    categoryId: "api-testing",
    categoryLabel: "API Testing",
    logoSrc: "/assets/tech-logos/postman.svg",
    description: "Pengujian endpoint layanan backend, header autentikasi, dan validasi struktur respons JSON.",
    workExample: "Menjalankan koleksi uji kontrak API untuk aplikasi mobile dan sistem distribusi enterprise.",
    relatedProjects: ["GAOL Mobile (PGI)", "ND6 & Nexchief (nexSoft)"],
  },
  {
    id: "rest-api",
    name: "REST API Testing",
    categoryId: "api-testing",
    categoryLabel: "API Testing",
    fallbackIcon: "network",
    description: "Verifikasi status HTTP, payload request/response, serta skenario negatif kontrak layanan.",
    workExample: "Memastikan integrasi antara layar mobile/web dan backend mengembalikan respons valid.",
    relatedProjects: ["GAOL Mobile (PGI)", "Pugindo Web App (PGI)"],
  },
  {
    id: "apache-jmeter",
    name: "Apache JMeter",
    categoryId: "performance-testing",
    categoryLabel: "Performance Testing",
    logoSrc: "/assets/tech-logos/jmeter.svg",
    description: "Pengujian beban (load testing) dan analisis waktu respons serta stabilitas layanan.",
    workExample: "Mengamati perilaku performa endpoint layanan pendukung sebelum evaluasi kesiapan rilis.",
    relatedProjects: ["GAOL Mobile (PGI)"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    categoryId: "programming",
    categoryLabel: "Programming",
    logoSrc: "/assets/tech-logos/typescript.svg",
    description: "Bahasa bertipe statis untuk membangun kode otomasi yang terstruktur dan aman dari error tipe.",
    workExample: "Mengembangkan Page Object Model dan helper assertion pada suite otomasi Playwright.",
    relatedProjects: ["Pugindo Web App (PGI)"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    categoryId: "programming",
    categoryLabel: "Programming",
    logoSrc: "/assets/tech-logos/javascript.svg",
    description: "Bahasa pemrograman untuk skrip pengujian web, assertion API Postman, dan inspeksi browser.",
    workExample: "Menulis test script validasi respons JSON di Postman dan otomasi skenario antarmuka web.",
    relatedProjects: ["Pugindo Web App (PGI)", "GAOL Mobile (PGI)"],
  },
  {
    id: "react-js",
    name: "React.js",
    categoryId: "web-backend",
    categoryLabel: "Web & Backend",
    logoSrc: "/assets/tech-logos/react.svg",
    description: "Library frontend berbasis komponen untuk membangun antarmuka web modern dan interaktif.",
    workExample: "Mengembangkan antarmuka web berbasis komponen serta memahami struktur DOM, state, dan alur UI untuk pengujian web yang lebih tajam.",
    relatedProjects: ["Pengalaman Pengembangan Web"],
  },
  {
    id: "vue-js",
    name: "Vue.js",
    categoryId: "web-backend",
    categoryLabel: "Web & Backend",
    logoSrc: "/assets/tech-logos/vue.svg",
    description: "Framework JavaScript progresif untuk membangun antarmuka web reaktif yang ringan dan modular.",
    workExample: "Membangun tampilan aplikasi web reaktif dengan komponen terstruktur dan integrasi konsumsi REST API.",
    relatedProjects: ["Pengalaman Pengembangan Web"],
  },
  {
    id: "spring-boot",
    name: "Spring Boot (Java)",
    categoryId: "web-backend",
    categoryLabel: "Web & Backend",
    logoSrc: "/assets/tech-logos/springboot.svg",
    description: "Framework backend Java untuk membangun RESTful API, business logic, dan layanan enterprise.",
    workExample: "Mengembangkan layanan backend Java berbasis REST API serta memahami pola controller-service-repository dan unit/integration testing.",
    relatedProjects: ["Pengalaman Pengembangan Backend"],
  },
  {
    id: "nodejs-native",
    name: "Node.js Native",
    categoryId: "web-backend",
    categoryLabel: "Web & Backend",
    logoSrc: "/assets/tech-logos/nodejs.svg",
    description: "Runtime JavaScript sisi server untuk membangun HTTP service dan API secara native tanpa overhead framework.",
    workExample: "Membangun endpoint layanan HTTP/JSON native dan utilitas otomasi backend yang memperkuat analisis integrasi API.",
    relatedProjects: ["Pengalaman Pengembangan Backend"],
  },
  {
    id: "sql",
    name: "SQL",
    categoryId: "database",
    categoryLabel: "Database",
    fallbackIcon: "database",
    description: "Query basis data relasional untuk validasi integritas transaksi dan rekonsiliasi data ETL.",
    workExample: "Menjalankan query rekonsiliasi source-to-target, cek null/duplikasi, dan verifikasi tabel transaksi.",
    relatedProjects: ["Maverick ODS (Ideaco – BNI)", "ND6 & Nexchief (nexSoft)"],
  },
  {
    id: "git",
    name: "Git",
    categoryId: "workflow",
    categoryLabel: "Development Workflow",
    logoSrc: "/assets/tech-logos/git.svg",
    description: "Sistem version control untuk mengelola perubahan kode test automation dan kolaborasi tim.",
    workExample: "Mengelola branch skrip otomasi dan dokumentasi pengujian bersama tim engineering.",
    relatedProjects: ["Pugindo Web App (PGI)"],
  },
  {
    id: "agile-scrum",
    name: "Agile & Scrum",
    categoryId: "workflow",
    categoryLabel: "Development Workflow",
    fallbackIcon: "refresh",
    description: "Kerangka kerja kolaboratif iteratif untuk penyelarasan STLC dengan jadwal sprint dan rilis.",
    workExample: "Berpartisipasi dalam perencanaan skenario uji, pelacakan defect di ClickUp/Redmine, hingga UAT.",
    relatedProjects: ["Pugindo Web App (PGI)", "GAOL Mobile (PGI)", "ND6 & Nexchief (nexSoft)"],
  },
  {
    id: "chrome-devtools",
    name: "Chrome DevTools",
    categoryId: "workflow",
    categoryLabel: "Development Workflow",
    logoSrc: "/assets/tech-logos/chrome.svg",
    description: "Inspeksi request/response HTTP, payload JSON, console error, serta performa antarmuka web.",
    workExample: "Menganalisis anomali jaringan dan melampirkan bukti teknis akurat pada setiap laporan bug.",
    relatedProjects: ["Pugindo Web App (PGI)"],
  },
  {
    id: "browserstack",
    name: "BrowserStack",
    categoryId: "workflow",
    categoryLabel: "Development Workflow",
    fallbackIcon: "smartphone",
    description: "Pengujian kompatibilitas lintas perangkat dan browser untuk aplikasi web dan mobile.",
    workExample: "Memverifikasi konsistensi tampilan dan fungsionalitas aplikasi pada berbagai model perangkat.",
    relatedProjects: ["Pugindo Web App (PGI)", "GAOL Mobile (PGI)"],
  },
];

/**
 * Daftar Soft Skills profesional dengan ikon Lucide yang relevan dan contoh nyata di pekerjaan.
 */
export const softSkillsData: SoftSkillItem[] = [
  {
    id: "analytical-thinking",
    name: "Analytical Thinking",
    icon: "brain",
    description:
      "Mengurai spesifikasi bisnis yang kompleks menjadi skenario pengujian terstruktur berbasis risiko.",
    workExample:
      "Menerjemahkan dokumen FSD dan Change Request di nexSoft menjadi ratusan test case fungsional serta merancang validasi ETL di BNI.",
  },
  {
    id: "problem-solving",
    name: "Problem Solving",
    icon: "lightbulb",
    description:
      "Menelusuri akar masalah defect secara sistematis dari lapisan antarmuka hingga backend dan database.",
    workExample:
      "Menggabungkan inspeksi HTTP/JSON di Chrome DevTools, pembacaan log server JBoss, dan query SQL untuk mempercepat perbaikan bug.",
  },
  {
    id: "attention-to-detail",
    name: "Attention to Detail",
    icon: "search-check",
    description:
      "Teliti mendeteksi ketidaksesuaian kecil pada alur pengguna, validasi input, maupun integritas data.",
    workExample:
      "Memeriksa skenario negatif, edge case transaksi web & mobile di PGI, serta penanganan nilai null dan duplikasi pada Maverick ODS.",
  },
  {
    id: "communication",
    name: "Communication",
    icon: "messages",
    description:
      "Menyampaikan laporan temuan, risiko rilis, dan langkah reproduksi secara objektif serta mudah dipahami.",
    workExample:
      "Mendokumentasikan laporan bug yang runtut lengkap dengan bukti visual dan log teknis melalui ClickUp dan Redmine.",
  },
  {
    id: "team-collaboration",
    name: "Team Collaboration",
    icon: "users",
    description:
      "Bekerja selaras dengan developer, business analyst, dan tim operasional sepanjang siklus rilis.",
    workExample:
      "Mendampingi proses SIT, UAT, dan re-testing perbaikan bersama tim lintas fungsi di PGI, nexSoft, dan Ideaco – BNI.",
  },
  {
    id: "time-management",
    name: "Time Management",
    icon: "clock",
    description:
      "Mengatur prioritas cakupan pengujian agar kualitas tetap terjaga sesuai target jadwal rilis.",
    workExample:
      "Memprioritaskan alur transaksi kritis untuk manual exploratory testing dan mengotomasi regression berulang dengan Playwright POM.",
  },
  {
    id: "adaptability",
    name: "Adaptability",
    icon: "refresh-cw",
    description:
      "Cepat beradaptasi pada domain industri, arsitektur sistem, serta perangkat pengujian yang beragam.",
    workExample:
      "Bertransisi efektif dari dukungan infrastruktur Oracle Exadata (Metrodata), Data QA perbankan (BNI), Enterprise DMS (nexSoft), hingga Web & Mobile QA (PGI).",
  },
];
