import type { ProjectShowcaseData, ProjectShowcaseKind } from "@/types/portfolio";

/**
 * Data terstruktur untuk Interactive Anime Character Guided Project Showcase.
 * Seluruh konten dikelola 100% melalui source code (tanpa CMS / database).
 *
 * Prinsip privasi & keakuratan:
 * - Website perusahaan publik dipisahkan jelas dari kontribusi QA pribadi.
 * - Aplikasi publik GAOL memakai aset & informasi publik Google Play + tautan resmi.
 * - Aplikasi internal (Pugindo Web App & NexDist) hanya memakai screenshot aman yang disediakan pemilik (tanpa kredensial).
 * - Proyek BNI / Ideaco menggunakan Confidential Case Study (ilustrasi generik & diagram proses tanpa screenshot internal/data nasabah).
 */
export const projectShowcasesData: ProjectShowcaseData[] = [
  // =========================================================================
  // 1A. PUSAT GADAI INDONESIA — PUBLIC WEBSITE SHOWCASE
  // =========================================================================
  {
    id: "pgi-public-web",
    chapterNumber: "BAB 06 · PGI (1/3)",
    sectionName: "Digital Pawnshop Experience",
    mangaStamp: "PUBLIC WEBSITE!",
    companyId: "pgi",
    companyName: "PT Pusat Gadai Indonesia (PGI)",
    companyLogo: "/pusat-gadai-logo.png",
    position: "Software Quality Assurance Engineer",
    period: "April 2025 – Sekarang",
    title: "Digital Pawnshop Experience",
    subtitle: "Pengenalan Ekosistem Digital Pusat Gadai Indonesia",
    presenterPose: "pointing",
    presenterSpeech:
      "Di sini saya memperkenalkan ekosistem digital Pusat Gadai Indonesia melalui website publik sebelum masuk ke kontribusi QA saya pada aplikasi GAOL dan web operasional internal.",
    presenterNote: "Konteks Produk Perusahaan · Bukan Klaim Kepemilikan Website Publik",
    overview:
      "PT Pusat Gadai Indonesia (PGI) merupakan perusahaan layanan pegadaian swasta berskala nasional yang berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK). Website publik ini menjadi gerbang informasi resmi mengenai layanan gadai elektronik, BPKB kendaraan, emas, serta akses menuju aplikasi mobile GAOL.",
    businessContext:
      "Memahami lini bisnis dan alur layanan nasabah dari sisi produk publik membantu proses penjaminan kualitas agar skenario pengujian selaras dengan kebutuhan nyata pengguna di cabang maupun kanal digital.",
    disclaimer:
      "Catatan keakuratan: Website publik ini ditampilkan sebagai konteks ekosistem produk perusahaan, bukan klaim bahwa seluruh bagian website publik dibangun secara pribadi. Kontribusi QA pribadi saya berfokus pada aplikasi mobile GAOL dan aplikasi web internal Pugindo.",
    externalLink: {
      label: "Buka Website",
      url: "https://www.pusatgadaiindonesia.id/",
      note: "pusatgadaiindonesia.id · Terverifikasi mendukung pratinjau live iframe",
    },
    iframeSupported: true,
    nextHint: "Lanjut ke Bagian 2/3 — GAOL Mobile Application Showcase",
  },

  // =========================================================================
  // 1B. PUSAT GADAI INDONESIA — GAOL MOBILE APPLICATION SHOWCASE
  // =========================================================================
  {
    id: "pgi-gaol-mobile",
    chapterNumber: "BAB 06 · PGI (2/3)",
    sectionName: "GAOL Mobile Showcase",
    mangaStamp: "MOBILE APP!",
    companyId: "pgi",
    companyName: "PT Pusat Gadai Indonesia (PGI)",
    companyLogo: "/pusat-gadai-logo.png",
    position: "Software Quality Assurance Engineer",
    period: "April 2025 – Sekarang",
    title: "GAOL Mobile Application",
    subtitle: "Aplikasi Layanan Digital Nasabah pada Android & iOS",
    presenterPose: "pointing",
    presenterSpeech:
      "Ini adalah GAOL Mobile, aplikasi resmi nasabah Pusat Gadai Indonesia. Peran saya sebagai QA mencakup pengujian lintas Android & iOS, validasi REST API, hingga pengujian performa layanan.",
    overview:
      "GAOL by Pusat Gadai Indonesia menghadirkan pengalaman transaksi gadai digital di genggaman nasabah—mulai dari pembayaran angsuran, perpanjangan transaksi, keamanan login biometrik, hingga pencarian cabang terdekat.",
    externalLink: {
      label: "Lihat di Google Play",
      url: "https://play.google.com/store/apps/details?id=com.pgi.gaol",
      note: "Halaman resmi Google Play Store (com.pgi.gaol)",
    },
    previewImage: {
      src: "/case-studies/gaol-mobile.webp",
      alt: "Tampilan resmi aplikasi GAOL by Pusat Gadai Indonesia",
      caption:
        "Visual publik aplikasi GAOL by Pusat Gadai Indonesia — menampilkan layar beranda, layanan gadai, dan menu transaksi.",
    },
    mobileAppMeta: {
      appName: "GAOL by Pusat Gadai Indonesia",
      developer: "PT Pusat Gadai Indonesia",
      logo: "/pusat-gadai-logo.png",
      regulatorNote: "Berizin & diawasi oleh OJK",
      publicFeatures: [
        "Pembayaran angsuran secara digital",
        "Perpanjangan transaksi gadai",
        "Biometric login (Sidik Jari / Face ID)",
        "Pencarian cabang / outlet terdekat",
        "Riwayat transaksi nasabah",
        "Informasi promosi & penawaran terbaru",
      ],
    },
    responsibilities: [
      "Menjalankan pengujian manual functional, regression, integration, UAT, dan E2E pada platform Android & iOS.",
      "Memvalidasi kontrak endpoint REST API (status code, header, payload JSON) menggunakan Postman.",
      "Melakukan pengujian performa layanan dengan Apache JMeter dan mencatat 100+ defect menggunakan Jam.dev.",
    ],
    nextHint: "Lanjut ke QA Documentation GAOL Mobile (Skenario & Tools)",
  },

  // =========================================================================
  // 1B-2. PUSAT GADAI INDONESIA — GAOL MOBILE QA DOCUMENTATION
  // =========================================================================
  {
    id: "pgi-gaol-qa",
    chapterNumber: "BAB 06 · PGI (2/3)",
    sectionName: "GAOL Mobile · QA Testing",
    mangaStamp: "THE BUG HUNTER!",
    companyId: "pgi",
    companyName: "PT Pusat Gadai Indonesia (PGI)",
    companyLogo: "/pusat-gadai-logo.png",
    position: "Software Quality Assurance Engineer",
    period: "April 2025 – Sekarang",
    title: "GAOL Mobile — QA Testing & Verification",
    subtitle: "Skenario Pengujian Mobile, API & Performa Layanan",
    presenterPose: "working",
    presenterSpeech:
      "Pengujian mobile tidak berhenti di tampilan layar. Saya memastikan sinkronisasi API berjalan konsisten dan aplikasi tetap stabil saat kondisi jaringan kurang ideal.",
    overview:
      "Dokumentasi pendekatan pengujian lintas platform Android & iOS pada GAOL Mobile, memadukan verifikasi antarmuka mobile, validasi kontrak API, dan pengujian performa.",
    modulesTested: [
      "Alur autentikasi dan pengalaman pengguna inti pada Android & iOS",
      "Sinkronisasi data antara layar aplikasi mobile dan layanan backend REST API",
      "Penanganan status jaringan, respons server, serta konsistensi riwayat transaksi",
    ],
    positiveScenarios: [
      "Alur pengguna inti berjalan konsisten pada Android dan iOS dengan sinkronisasi data backend yang akurat.",
      "Endpoint REST API mengembalikan status respons dan struktur payload sesuai kontrak layanan.",
    ],
    negativeScenarios: [
      "Koneksi lambat, timeout, atau respons error API ditangani secara aman tanpa membuat aplikasi crash.",
      "Input tidak valid pada layar transaksi menampilkan pesan validasi yang jelas dan mudah dipahami.",
    ],
    toolsWithUsage: [
      {
        name: "Manual Testing (Android & iOS)",
        usage: "Eksekusi skenario functional, exploratory, regression, dan UAT lintas perangkat.",
        category: "testing",
      },
      {
        name: "Postman",
        usage: "Validasi endpoint REST API, header autentikasi, dan konsistensi payload JSON.",
        category: "api",
      },
      {
        name: "Apache JMeter",
        usage: "Pengamatan stabilitas dan respons waktu layanan pada skenario uji performa.",
        category: "performance",
      },
      {
        name: "ClickUp",
        usage: "Pelaporan dan verifikasi defect dengan klasifikasi severity dan priority.",
        category: "tracking",
      },
      {
        name: "Jam.dev",
        usage: "Dokumentasi dan pelacakan 100+ defect dengan bukti pengujian.",
        category: "tracking",
      },
    ],
    defectPolicy:
      "Defect dilacak dan diverifikasi di ClickUp berdasarkan severity dan priority; 100+ defect didokumentasikan menggunakan Jam.dev.",
    results:
      "Hasil eksekusi skenario mobile, validasi kontrak API, serta observasi performa JMeter terdokumentasi secara terstruktur sebagai acuan kesiapan rilis lintas tim.",
    learnings:
      "Pengujian aplikasi mobile yang solid menuntut kombinasi verifikasi UI lintas OS sekaligus pemeriksaan kontrak API dan ketahanan backend di baliknya.",
    nextHint: "Lanjut ke Bagian 3/3 — Internal Application Quality Assurance (Pugindo Web App)",
  },

  // =========================================================================
  // 1C. PUSAT GADAI INDONESIA — INTERNAL APPLICATION TESTING (PUGINDO)
  // =========================================================================
  {
    id: "pgi-internal-qa",
    chapterNumber: "BAB 06 · PGI (3/3)",
    sectionName: "Internal Application QA",
    mangaStamp: "INTERNAL QA!",
    companyId: "pgi",
    companyName: "PT Pusat Gadai Indonesia (PGI)",
    companyLogo: "/pusat-gadai-logo.png",
    position: "Software Quality Assurance Engineer",
    period: "April 2025 – Sekarang",
    title: "Internal Application Quality Assurance",
    subtitle: "Pugindo Web App — Pengujian Operasional & Otomasi Playwright POM",
    presenterPose: "working",
    presenterSpeech:
      "Pada aplikasi web internal Pugindo ini, saya mengawal kualitas alur operasional mulai dari manual exploratory testing hingga membangun otomasi regression dengan Playwright TypeScript (POM).",
    overview:
      "Penjaminan kualitas aplikasi web operasional internal Pugindo untuk menjaga keandalan proses transaksi dan pengelolaan data setiap kali pembaruan fitur dirilis.",
    disclaimer:
      "Hanya tampilan layar masuk aman yang disediakan pemilik yang ditampilkan—tanpa data operasional, tanpa kredensial, dan tanpa URL internal.",
    previewImage: {
      src: "/case-studies/pugindo-web-app.png",
      alt: "Screenshot aman layar login aplikasi web internal Pugindo Pusat Gadai Indonesia",
      caption:
        "Dokumentasi visual aplikasi internal Pugindo Web App (layar login aman tanpa data sensitif/kredensial).",
    },
    modulesTested: [
      "Autentikasi & manajemen hak akses pengguna operasional",
      "Alur transaksi dan pengelolaan data operasional web",
      "Validasi form, status proses, serta integrasi payload HTTP/JSON",
    ],
    positiveScenarios: [
      "Pengguna berwenang menjalankan alur transaksi dan pembaruan data sesuai aturan bisnis hingga status tersimpan akurat.",
      "Integrasi antarmuka dan backend mengembalikan respons HTTP sukses dengan payload JSON valid.",
    ],
    negativeScenarios: [
      "Input wajib kosong, format data keliru, dan batas karakter ditolak dengan pesan error yang jelas.",
      "Akses tanpa otorisasi atau sesi kedaluwarsa ditangani aman tanpa mengekspos data internal.",
    ],
    toolsWithUsage: [
      {
        name: "Playwright (TypeScript · POM)",
        usage: "Membangun skrip automated regression yang modular dan mudah dirawat.",
        category: "automation",
      },
      {
        name: "Chrome DevTools",
        usage: "Inspeksi request/response HTTP, status code, payload JSON, dan error console.",
        category: "api",
      },
      {
        name: "Manual & Exploratory QA",
        usage: "Analisis kebutuhan bisnis, UAT, dan penemuan edge case sebelum rilis.",
        category: "testing",
      },
      {
        name: "ClickUp",
        usage: "Dokumentasi laporan bug lengkap dengan langkah reproduksi dan verifikasi perbaikan.",
        category: "tracking",
      },
    ],
    defectPolicy:
      "Defect dilacak di ClickUp berdasarkan severity dan priority, serta didokumentasikan menggunakan Jam.dev untuk verifikasi dan re-testing.",
    results:
      "Test scenario dan skrip otomasi Playwright POM terdokumentasi rapi, mempercepat verifikasi regression pada siklus pembaruan fitur berikutnya.",
    learnings:
      "Memadukan ketelitian exploratory testing manual dengan arsitektur Playwright POM memberikan umpan balik kualitas yang cepat dan konsisten bagi tim pengembang.",
    nextHint: "Lanjut ke Showcase Perusahaan Berikutnya — nexSoft (Enterprise DMS)",
  },

  // =========================================================================
  // 2A. NEXSOFT — ENTERPRISE DISTRIBUTION MANAGEMENT SYSTEM SHOWCASE
  // =========================================================================
  {
    id: "nexsoft-dms",
    chapterNumber: "BAB 06 · NEXSOFT (1/2)",
    sectionName: "Enterprise DMS Showcase",
    mangaStamp: "ENTERPRISE DMS!",
    companyId: "nexsoft",
    companyName: "PT Paramadaksa Teknologi Nusantara (nexSoft)",
    companyLogo: "/nexsoft-logo.png",
    position: "Software Quality Assurance Engineer",
    period: "Desember 2023 – April 2025",
    title: "Enterprise Distribution Management System",
    subtitle: "ND6 & NexDist — Penjaminan Mutu Aplikasi Distribusi Enterprise",
    presenterPose: "pointing",
    presenterSpeech:
      "Ini adalah portal sistem distribusi enterprise nexSoft (NexDist / ND6). Karena halaman ini menuju gerbang login dan dilindungi kebijakan X-Frame-Options, saya menampilkannya lewat browser mockup aman beserta tautan resmi.",
    overview:
      "nexSoft menyediakan perangkat lunak Distribution Management System (ND6 / NexDist dan Nexchief) yang melayani operasional jaringan distribusi berskala enterprise dengan aturan bisnis yang saling terhubung antar modul.",
    businessContext:
      "Setiap pembaruan berbasis Functional Specification Document (FSD) dan Change Request harus diuji secara teliti agar tidak memicu regresi pada proses distribusi yang telah berjalan.",
    disclaimer:
      "Portal NexDist mengarah ke halaman login autentikasi (X-Frame-Options: SAMEORIGIN). Tautan disediakan sebagai referensi sistem publik tanpa mengakses data internal maupun menampilkan kredensial.",
    externalLink: {
      label: "Buka NexDist",
      url: "https://nd04.nexcloud.id/nexdist/",
      note: "nd04.nexcloud.id/nexdist · Portal login sistem (tautan eksternal)",
    },
    iframeSupported: false,
    previewImage: {
      src: "/case-studies/nd6-nexchief.webp",
      alt: "Tampilan gerbang login ND6 nexSOFT Distribution Management System",
      caption:
        "ND6 nexSOFT Distribution Management System — Tampilan layar login resmi tanpa kredensial ataupun data klien.",
    },
    responsibilities: [
      "Mengeksekusi 300+ test case manual dan otomatis untuk pengujian functional, regression, dan UAT.",
      "Menerjemahkan dokumen FSD dan Change Request menjadi test scenario functional, regression, dan dukungan UAT.",
      "Melakukan validasi API menggunakan Postman serta memastikan konsistensi data transaksi di database melalui SQL / SQLYog.",
      "Memantau log aplikasi pada server JBoss untuk membantu mengisolasi akar masalah defect secara akurat.",
      "Mengembangkan skenario otomasi terpilih dengan Katalon Studio dan Selenium serta mengelola pelacakan bug di Redmine.",
    ],
    nextHint: "Lanjut ke Halaman 2/2 — Dokumentasi Pengujian, SQL & Otomasi nexSoft",
  },

  // =========================================================================
  // 2B. NEXSOFT — QA DOCUMENTATION, TOOLS & RESULTS
  // =========================================================================
  {
    id: "nexsoft-qa",
    chapterNumber: "BAB 06 · NEXSOFT (2/2)",
    sectionName: "ND6 & Nexchief · QA Detail",
    mangaStamp: "FSD TO QA!",
    companyId: "nexsoft",
    companyName: "PT Paramadaksa Teknologi Nusantara (nexSoft)",
    companyLogo: "/nexsoft-logo.png",
    position: "Software Quality Assurance Engineer",
    period: "Desember 2023 – April 2025",
    title: "ND6 & Nexchief — Testing Documentation & Learnings",
    subtitle: "Traceability FSD, Validasi SQL, Log JBoss & Otomasi",
    presenterPose: "explaining",
    presenterSpeech:
      "Kunci pengujian aplikasi enterprise di nexSoft adalah keterlacakan dari dokumen FSD ke test case, lalu membuktikannya hingga lapisan log JBoss dan tabel database SQL.",
    overview:
      "Ringkasan ruang lingkup pengujian fungsional, integrasi API, pemeriksaan basis data relasional, serta otomasi skenario berulang pada ND6 dan Nexchief.",
    modulesTested: [
      "Modul operasional distribusi ND6 sesuai ruang lingkup FSD & Change Request",
      "Modul manajemen dan integrasi pada platform Nexchief",
      "Layanan API pendukung dan konsistensi data transaksi relasional",
    ],
    positiveScenarios: [
      "Perubahan fitur berjalan sesuai alur FSD dan menghasilkan pencatatan data yang konsisten pada tabel basis data.",
      "Alur regression pada modul terdampak tetap stabil setelah penerapan Change Request.",
    ],
    negativeScenarios: [
      "Batas aturan bisnis dan input tidak sesuai memicu validasi tepat tanpa exception tak tertangani di log JBoss.",
      "Ketidaksesuaian data antar layanan terdeteksi dini melalui pemeriksaan SQL dan respons API Postman.",
    ],
    toolsWithUsage: [
      {
        name: "Manual & Functional QA",
        usage: "Penyusunan traceability matrix dari FSD/Change Request hingga eksekusi UAT.",
        category: "testing",
      },
      {
        name: "Katalon Studio & Selenium",
        usage: "Otomasi skenario regression terpilih untuk mempercepat verifikasi berulang.",
        category: "automation",
      },
      {
        name: "Postman & JBoss Logs",
        usage: "Pengujian layanan API dan penelusuran log server untuk analisis akar masalah.",
        category: "api",
      },
      {
        name: "SQL / SQLYog",
        usage: "Verifikasi integritas data transaksi langsung pada tabel basis data relasional.",
        category: "database",
      },
      {
        name: "Redmine",
        usage: "Pelaporan defect terstruktur, pelacakan status perbaikan, dan verifikasi ulang.",
        category: "tracking",
      },
    ],
    defectPolicy:
      "Seluruh temuan defect didokumentasikan pada Redmine internal lengkap dengan bukti log dan verifikasi tanpa mengekspos data klien.",
    results:
      "300+ test case manual dan otomatis mendukung pengujian functional, regression, UAT, serta evaluasi kesiapan rilis produk enterprise.",
    learnings:
      "Membaca spesifikasi FSD secara menyeluruh lalu memvalidasi langsung hingga lapisan database SQL membuat laporan QA jauh lebih tajam dan langsung membantu tim developer.",
    nextHint: "Lanjut ke Studi Kasus Rahasia — Ideaco – BNI (Confidential Case Study)",
  },

  // =========================================================================
  // 3A. BNI / IDEACO — CONFIDENTIAL CASE STUDY (STORY & ARCHITECTURE)
  // =========================================================================
  {
    id: "bni-confidential-story",
    chapterNumber: "BAB 06 · BNI (1/2)",
    sectionName: "Confidential Case Study",
    mangaStamp: "CONFIDENTIAL!",
    companyId: "ideaco",
    companyName: "PT Idea Kolaborasi Utama (Ideaco) – BNI",
    companyLogo: "/ideaco-logo.png",
    position: "Quality Assurance & Data Engineer",
    period: "Desember 2023 – Juli 2024",
    title: "Quality Assurance & Data Engineering",
    subtitle: "Confidential Case Study — Maverick Operational Data Store (ODS)",
    presenterPose: "thinking",
    presenterSpeech:
      "Karena proyek ini berada di lingkungan perbankan BNI, tidak ada screenshot internal atau data nasabah yang ditampilkan. Sebagai gantinya, saya jelaskan alur kerja QA dan Data Engineering lewat diagram proses generik.",
    overview:
      "Pada penugasan melalui PT Idea Kolaborasi Utama (Ideaco) di Bank Negara Indonesia (BNI), saya berperan sebagai Quality Assurance & Data Engineer untuk menjaga keandalan layanan backend serta keakuratan perpindahan data ETL pada Maverick Operational Data Store.",
    disclaimer:
      "Confidential Case Study: Tidak menampilkan screenshot aplikasi internal, data nasabah, informasi transaksi, URL internal, kredensial, maupun struktur database perusahaan.",
    confidentialSteps: [
      {
        step: "01",
        title: "Latar Belakang Pekerjaan",
        description:
          "Sistem Operational Data Store mengonsolidasikan data operasional lintas platform perbankan sehingga ketepatan setiap alur integrasi dan perpindahan data menjadi prioritas utama.",
      },
      {
        step: "02",
        title: "Ruang Lingkup QA",
        description:
          "Menyusun test plan dan test scenario lalu mengeksekusi 500+ test case functional, integration, performance, security, dan data validation pada layanan backend.",
      },
      {
        step: "03",
        title: "Aktivitas Data Engineering",
        description:
          "Memverifikasi alur transformasi data ETL lintas platform dari sumber (source) menuju target ODS menggunakan query SQL terstruktur untuk memastikan pemetaan nilai berjalan konsisten.",
      },
    ],
    nextHint: "Lanjut ke Halaman 2/2 — Proses Validasi, Tools & Pembelajaran BNI / Ideaco",
  },

  // =========================================================================
  // 3B. BNI / IDEACO — VALIDATION PROCESS, TOOLS & LEARNINGS
  // =========================================================================
  {
    id: "bni-confidential-validation",
    chapterNumber: "BAB 06 · BNI (2/2)",
    sectionName: "Data Validation & Learnings",
    mangaStamp: "DATA QUALITY!",
    companyId: "ideaco",
    companyName: "PT Idea Kolaborasi Utama (Ideaco) – BNI",
    companyLogo: "/ideaco-logo.png",
    position: "Quality Assurance & Data Engineer",
    period: "Desember 2023 – Juli 2024",
    title: "Proses Validasi Data, Tools & Pembelajaran",
    subtitle: "Rekonsiliasi Source-to-Target ETL & Backend Quality Assurance",
    presenterPose: "success",
    presenterSpeech:
      "Pengalaman di lingkungan perbankan mengajarkan satu hal fundamental: kualitas perangkat lunak sejati juga diukur dari integritas setiap baris data di dalam database.",
    overview:
      "Tahapan verifikasi data dan pengujian backend secara generik tanpa mengungkap skema maupun informasi internal perusahaan.",
    confidentialSteps: [
      {
        step: "04",
        title: "Proses Validasi",
        description:
          "Melakukan rekonsiliasi data source-to-target menggunakan SQL untuk memeriksa kelengkapan jumlah record, aturan transformasi, penanganan nilai null, serta konsistensi respons layanan backend.",
      },
      {
        step: "05",
        title: "Tantangan & Pembelajaran",
        description:
          "Tingkat ketergantungan tinggi pada sistem perbankan menuntut presisi tinggi, dokumentasi bukti validasi yang rapi, serta komunikasi teknis yang objektif bersama tim pengembang.",
      },
    ],
    positiveScenarios: [
      "Seluruh record sumber yang valid tertransformasi ke target ODS sesuai aturan pemetaan tanpa kehilangan baris data.",
      "Layanan backend dan query mengembalikan struktur data yang konsisten pada pengujian fungsional dan integrasi.",
    ],
    negativeScenarios: [
      "Nilai kosong (null), duplikasi, atau ketidaksesuaian tipe data terdeteksi lebih awal lewat query rekonsiliasi SQL.",
      "Anomali pemetaan transformasi ETL terdokumentasi dengan bukti objektif untuk perbaikan sebelum tahap lanjutan.",
    ],
    toolsWithUsage: [
      {
        name: "SQL & Data Validation",
        usage: "Query rekonsiliasi source-to-target, cek duplikasi, null handling, dan konsistensi tabel.",
        category: "database",
      },
      {
        name: "ETL Validation",
        usage: "Verifikasi aturan ekstraksi, transformasi, dan pemuatan data lintas platform.",
        category: "database",
      },
      {
        name: "Manual & Integration QA",
        usage: "Penyusunan test plan/scenario serta verifikasi integrasi layanan backend.",
        category: "testing",
      },
      {
        name: "Performance & Security Testing",
        usage: "Pemeriksaan stabilitas respons layanan dan kepatuhan validasi akses data.",
        category: "performance",
      },
    ],
    results:
      "500+ test case untuk validasi functional, integration, performance, security, dan data dijalankan terstruktur demi menjaga konsistensi data operasional.",
    learnings:
      "Presisi pada lapisan data adalah fondasi kepercayaan sistem keuangan; pengujian berbasis SQL memberi bukti kualitas yang jelas dan terukur.",
    nextHint: "Berlanjut ke Bab 07 — Langkah Selanjutnya (Epilogue)",
  },
];

export function getShowcaseById(id: ProjectShowcaseKind): ProjectShowcaseData | undefined {
  return projectShowcasesData.find((item) => item.id === id);
}
