import type { Chapter } from "@/types/storybook";

export const baseChapters: Chapter[] = [
  // SAMPUL BUKU
  {
    id: "cover",
    chapterNumber: "SAMPUL",
    chapterLabel: "Edisi Karier",
    title: "Perjalanan Karier Saya",
    subtitle: "Dari Pembelajaran Menuju Membangun Kualitas.",
    period: "2023 – Sekarang",
    type: "cover",
    pageContent: {
      eyebrow: "THE JOURNEY — A CAREER STORYBOOK",
      sectionName: "Sampul Buku",
      quote: "Setiap Pengalaman Memiliki Cerita, Setiap Proyek Meninggalkan Jejak.",
    },
    pageOrder: 0,
  },

  // BAB 01 — AWAL PERJALANAN
  {
    id: "bab-01-opener",
    chapterNumber: "BAB 01",
    chapterLabel: "Awal Perjalanan",
    title: "Awal Perjalanan",
    subtitle: "Fondasi Akademis di Bidang Sistem Informasi",
    period: "2023",
    type: "chapter-opener",
    pageContent: {
      eyebrow: "BAB 01 · FONDASI AKADEMIS",
      sectionName: "Pembuka Bab",
      quote:
        "Setiap langkah besar di dunia profesional selalu berawal dari rasa ingin tahu dan dasar keilmuan yang kokoh.",
      paragraphs: [
        "Perjalanan profesional ini dimulai dari penyelesaian pendidikan S1 Sistem Informasi di Universitas Stikubank Semarang pada tahun 2023.",
        "Di bangku kuliah, saya tidak hanya mempelajari teknologi sebagai kode semata, tetapi memahami bagaimana sistem informasi melayani proses bisnis, menjaga ketepatan data, dan memudahkan manusia dalam mengambil keputusan.",
      ],
      calloutTitle: "Universitas Stikubank Semarang",
      calloutBody: "S1 Sistem Informasi · Tahun Kelulusan 2023",
    },
    pageOrder: 1,
  },
  {
    id: "bab-01-transition",
    chapterNumber: "BAB 01",
    chapterLabel: "Awal Perjalanan",
    title: "Dari Ruang Kelas Menuju Dunia Profesional",
    subtitle: "Bekal Belajar & Transisi Karier",
    period: "2023",
    type: "chapter-closing",
    pageContent: {
      eyebrow: "BAB 01 · TRANSISI KARIER",
      sectionName: "Pembelajaran & Transisi",
      paragraphs: [
        "Pemahaman terhadap siklus hidup pengembangan perangkat lunak (SDLC), perancangan basis data relasional, serta analisis alur bisnis menjadi modal utama ketika melangkah ke dunia industri.",
        "Transisi dari akademis ke profesional mengajarkan satu hal penting: perangkat lunak yang baik tidak selesai saat kode berhasil dijalankan, melainkan saat sistem benar-benar andal di tangan pengguna.",
      ],
      highlights: [
        "Analisis kebutuhan sistem dan pemetaan proses bisnis yang terstruktur.",
        "Penguasaan dasar SQL dan pemahaman relasi data pada aplikasi.",
        "Ketelitian analitis dalam mengidentifikasi celah alur dan ketidaksesuaian sistem.",
      ],
      closingTransition:
        "Dengan fondasi tersebut, langkah profesional pertama pun dimulai dari lapisan terdalam sebuah sistem enterprise.",
      nextChapterHint: "Berlanjut ke Bab 02 — Pengalaman Profesional Pertama",
    },
    pageOrder: 2,
  },

  // BAB 02 — PENGALAMAN PROFESIONAL PERTAMA (Metrodata)
  {
    id: "bab-02-opener",
    chapterNumber: "BAB 02",
    chapterLabel: "Pengalaman Profesional Pertama",
    title: "Pengalaman Profesional Pertama",
    subtitle: "Menjaga Fondasi Infrastruktur Enterprise",
    period: "Juni 2023 – Desember 2023",
    type: "chapter-opener",
    experienceId: "metrodata",
    pageContent: {
      eyebrow: "BAB 02 · METRODATA GROUP",
      sectionName: "Pembuka Bab",
      quote:
        "Memahami bagaimana infrastruktur bertahan di bawah tekanan membentuk kepekaan tinggi terhadap stabilitas sistem.",
      paragraphs: [
        "Di PT Mitra Integrasi Informatika (Metrodata Group), saya memulai karier sebagai Oracle Administrator & System Support.",
        "Peran ini membawa saya langsung bersentuhan dengan keandalan sistem enterprise dan disiplin operasional di lingkungan Data Center serta Disaster Recovery Center.",
      ],
    },
    pageOrder: 3,
  },
  {
    id: "bab-02-detail",
    chapterNumber: "BAB 02",
    chapterLabel: "Pengalaman Profesional Pertama",
    title: "Oracle Administrator & System Support",
    subtitle: "PT Mitra Integrasi Informatika (Metrodata Group)",
    period: "Juni 2023 – Desember 2023",
    type: "experience-detail",
    experienceId: "metrodata",
    pageContent: {
      eyebrow: "BAB 02 · DETAIL PENGALAMAN",
      sectionName: "Tanggung Jawab & Pembelajaran",
      nextChapterHint: "Berlanjut ke Bab 03 — Quality Assurance & Data Engineering",
    },
    pageOrder: 4,
  },

  // BAB 03 — QUALITY ASSURANCE DAN DATA ENGINEERING (Ideaco - BNI)
  {
    id: "bab-03-opener",
    chapterNumber: "BAB 03",
    chapterLabel: "Quality Assurance & Data Engineering",
    title: "Quality Assurance dan Data Engineering",
    subtitle: "Presisi Pengujian di Lingkungan Perbankan",
    period: "Desember 2023 – Juli 2024",
    type: "chapter-opener",
    experienceId: "ideaco",
    pageContent: {
      eyebrow: "BAB 03 · IDEACO – BNI",
      sectionName: "Pembuka Bab",
      quote:
        "Di dunia perbankan, satu ketidaksesuaian data kecil dapat berdampak besar. Di sinilah disiplin Quality Assurance benar-benar ditempa.",
      paragraphs: [
        "Bergabung bersama PT Idea Kolaborasi Utama (Ideaco) untuk penugasan di Bank Negara Indonesia (BNI) menjadi titik balik penting menuju dunia Quality Assurance.",
        "Sebagai Quality Assurance & Data Engineer, fokus saya adalah menjaga kualitas layanan backend dan akurasi alur data ETL secara menyeluruh.",
      ],
    },
    pageOrder: 5,
  },
  {
    id: "bab-03-detail",
    chapterNumber: "BAB 03",
    chapterLabel: "Quality Assurance & Data Engineering",
    title: "Quality Assurance & Data Engineer",
    subtitle: "PT Idea Kolaborasi Utama (Ideaco) – BNI",
    period: "Desember 2023 – Juli 2024",
    type: "experience-detail",
    experienceId: "ideaco",
    pageContent: {
      eyebrow: "BAB 03 · DETAIL PENGALAMAN",
      sectionName: "Validasi Data & Pengujian",
      nextChapterHint: "Berlanjut ke Bab 04 — Software Quality Assurance",
    },
    pageOrder: 6,
  },

  // BAB 04 — SOFTWARE QUALITY ASSURANCE (nexSoft)
  {
    id: "bab-04-opener",
    chapterNumber: "BAB 04",
    chapterLabel: "Software Quality Assurance",
    title: "Software Quality Assurance",
    subtitle: "Pengujian Menyeluruh pada Aplikasi Enterprise",
    period: "Agustus 2024 – April 2025",
    type: "chapter-opener",
    experienceId: "nexsoft",
    pageContent: {
      eyebrow: "BAB 04 · NEXSOFT",
      sectionName: "Pembuka Bab",
      quote:
        "Mengubah dokumen spesifikasi yang kompleks menjadi skenario pengujian yang jelas adalah seni menjaga kualitas produk.",
      paragraphs: [
        "Di PT Paramadaksa Teknologi Nusantara (nexSoft), saya memfokuskan langkah sepenuhnya sebagai Software Quality Assurance Engineer.",
        "Tantangan utamanya adalah mengawal kualitas aplikasi Distribution Management System enterprise yang digunakan secara luas, dengan menyeimbangkan pengujian manual, validasi teknis, dan otomasi.",
      ],
    },
    pageOrder: 7,
  },
  {
    id: "bab-04-detail",
    chapterNumber: "BAB 04",
    chapterLabel: "Software Quality Assurance",
    title: "Software Quality Assurance Engineer",
    subtitle: "PT Paramadaksa Teknologi Nusantara (nexSoft)",
    period: "Agustus 2024 – April 2025",
    type: "experience-detail",
    experienceId: "nexsoft",
    pageContent: {
      eyebrow: "BAB 04 · DETAIL PENGALAMAN",
      sectionName: "Functional Testing & Otomasi",
      nextChapterHint: "Berlanjut ke Bab 05 — Enterprise Quality Engineering",
    },
    pageOrder: 8,
  },

  // BAB 05 — ENTERPRISE QUALITY ENGINEERING (PGI + Catatan Tambahan REDDOG)
  {
    id: "bab-05-opener",
    chapterNumber: "BAB 05",
    chapterLabel: "Enterprise Quality Engineering",
    title: "Enterprise Quality Engineering",
    subtitle: "Web, Mobile Android & iOS, API, dan Otomasi Modern",
    period: "April 2025 – November 2026*",
    type: "chapter-opener",
    experienceId: "pgi",
    pageContent: {
      eyebrow: "BAB 05 · PUSAT GADAI INDONESIA (PGI)",
      sectionName: "Pembuka Bab",
      quote:
        "Kualitas modern menuntut pendekatan lintas platform: teliti saat menguji secara manual, disiplin saat membangun otomasi.",
      paragraphs: [
        "Di PT Pusat Gadai Indonesia (PGI), tanggung jawab penjaminan mutu berkembang mencakup aplikasi web operasional, aplikasi mobile Android dan iOS, API Testing, hingga pengujian performa.",
        "Pada fase ini, praktik otomasi pengujian dengan Playwright dan TypeScript semakin matang untuk menjaga kecepatan sekaligus keamanan setiap rilis.",
      ],
    },
    pageOrder: 9,
  },
  {
    id: "bab-05-detail",
    chapterNumber: "BAB 05",
    chapterLabel: "Enterprise Quality Engineering",
    title: "Software Quality Assurance Engineer",
    subtitle: "PT Pusat Gadai Indonesia (PGI)",
    period: "April 2025 – November 2026*",
    type: "experience-detail",
    experienceId: "pgi",
    pageContent: {
      eyebrow: "BAB 05 · DETAIL PENGALAMAN",
      sectionName: "Cakupan QA Lintas Platform",
      nextChapterHint: "Dilanjutkan dengan Catatan Pengalaman Tambahan & Bab 06",
    },
    pageOrder: 10,
  },
  {
    id: "bab-05-additional",
    chapterNumber: "BAB 05",
    chapterLabel: "Pengalaman Tambahan",
    title: "Catatan Pengalaman Tambahan",
    subtitle: "PT Bighot Restaurant Indonesia (REDDOG)",
    period: "Menunggu Konfirmasi Kronologis",
    type: "experience-detail",
    experienceId: "reddog",
    pageContent: {
      eyebrow: "CATATAN PENGALAMAN TAMBAHAN",
      sectionName: "Arsip Menunggu Konfirmasi",
      nextChapterHint: "Berlanjut ke Bab 06 — Dokumentasi Proyek",
    },
    pageOrder: 11,
  },

  // BAB 06 — DOKUMENTASI PROYEK
  {
    id: "bab-06-opener",
    chapterNumber: "BAB 06",
    chapterLabel: "Dokumentasi Proyek",
    title: "Dokumentasi Proyek",
    subtitle: "Jejak Nyata Pengujian dari Setiap Sistem yang Dikawal",
    period: "Arsip Proyek",
    type: "chapter-opener",
    pageContent: {
      eyebrow: "BAB 06 · DOKUMENTASI PROYEK",
      sectionName: "Pembuka Bab Proyek",
      quote:
        "Setiap proyek meninggalkan jejak pembelajaran — mulai dari memahami risiko bisnis hingga memverifikasi perbaikan dengan bukti nyata.",
      paragraphs: [
        "Bab ini mendokumentasikan proyek-proyek nyata yang pernah saya tangani secara terstruktur: konteks bisnis, tujuan pengujian, ruang lingkup, skenario positif dan negatif, teknologi, serta pembelajaran yang diperoleh.",
        "Demi menghormati kerahasiaan data perusahaan, seluruh visual telah disanitasi dan informasi internal sensitif seperti kredensial, data pelanggan, maupun URL internal tidak ditampilkan.",
      ],
      highlights: [
        "Pugindo Web App — PT Pusat Gadai Indonesia (PGI)",
        "GAOL Mobile (Android & iOS) — PT Pusat Gadai Indonesia (PGI)",
        "ND6 & Nexchief — PT Paramadaksa Teknologi Nusantara (nexSoft)",
        "Maverick Operational Data Store — Ideaco – BNI",
      ],
    },
    pageOrder: 12,
  },

  // Project pages will be dynamically generated in lib/storybook-utils.ts right after pageOrder 12,
  // followed by BAB 07 — LANGKAH SELANJUTNYA at the end!
];

export const epilogueChapter: Chapter = {
  id: "bab-07-epilogue",
  chapterNumber: "BAB 07",
  chapterLabel: "Langkah Selanjutnya",
  title: "Langkah Selanjutnya",
  subtitle: "Membangun Kepercayaan di Setiap Rilis Perangkat Lunak",
  period: "Visi & Masa Depan",
  type: "epilogue",
  pageContent: {
    eyebrow: "BAB 07 · PENUTUP & VISI KARIER",
    sectionName: "Langkah Selanjutnya",
    quote:
      "Kualitas bukan hanya tentang menemukan kesalahan, tetapi tentang membangun kepercayaan dalam setiap proses pengembangan perangkat lunak.",
    paragraphs: [
      "Perjalanan ini terus berlanjut. Dari fondasi akademis, keandalan infrastruktur, validasi data perbankan, hingga pengujian lintas platform web dan mobile, setiap bab memperkuat komitmen saya pada rekayasa kualitas perangkat lunak.",
      "Ke depan, saya terus mengasah keahlian di bidang Software Quality Engineering, arsitektur Automation Testing yang mudah dirawat, serta integrasi pengujian berkelanjutan agar tim produk dapat merilis fitur dengan lebih cepat dan percaya diri.",
    ],
    goals: [
      {
        title: "Software Quality Engineering",
        description:
          "Berperan aktif membangun budaya kualitas sejak tahap perencanaan kebutuhan hingga pemantauan pasca-rilis.",
      },
      {
        title: "Automation Testing Berkelanjutan",
        description:
          "Memperdalam arsitektur otomasi dengan Playwright, TypeScript, dan praktik pengujian terintegrasi dalam pipeline pengembangan.",
      },
      {
        title: "Pengembangan Teknis Menyeluruh",
        description:
          "Terus memperluas wawasan pada pengujian API, performa, kualitas data, dan kolaborasi lintas disiplin bersama tim engineering.",
      },
    ],
    closingTransition:
      "Terima kasih telah membaca perjalanan karier saya. Mari berdiskusi untuk membangun produk digital yang lebih andal bersama.",
  },
  pageOrder: 999,
};
