import type { Experience } from "@/types/portfolio";

/**
 * Pengelolaan riwayat pengalaman kerja melalui source code.
 * Ubah atau tambahkan entri baru secara langsung di array ini.
 * Catatan: Hanya masukkan pengalaman yang tanggal & detailnya sudah terkonfirmasi.
 */
export const experiencesData: Experience[] = [
  {
    id: "metrodata",
    company: "PT Mitra Integrasi Informatika (Metrodata Group)",
    companyLogo: "/metrodata-logo.png",
    position: "Oracle Administrator & System Support",
    startDate: "Juni 2023",
    endDate: "Desember 2023",
    periodLabel: "Juni 2023 – Desember 2023",
    location: "APL Tower, Podomoro City, Jakarta Barat & DJPb Kemenkeu, Jl. Budi Utomo No. 4, Jakarta Pusat",
    companyIntro:
      "Bagian dari Metrodata Group yang menangani solusi infrastruktur dan layanan teknologi informasi berskala enterprise serta pemerintahan.",
    description:
      "Langkah pertama di dunia profesional dimulai dari sisi fondasi sistem. Saya terlibat dalam pemeliharaan lingkungan Oracle Exadata dan ILOM-OS, menyusun otomasi pemeriksaan kesehatan sistem menggunakan Bash/Shell, serta menangani koordinasi insiden melalui Oracle Support untuk mendukung operasional aplikasi berskala nasional.",
    responsibilities: [
      "Memelihara stabilitas dan kesiapan infrastruktur Oracle Exadata serta ILOM-OS pada lingkungan operasional.",
      "Mengembangkan skrip pemeriksaan kesehatan sistem rutin menggunakan Bash/Shell untuk mempercepat deteksi anomali.",
      "Mengelola dokumentasi dan tindak lanjut insiden teknis bersama Oracle Support.",
      "Mendukung aplikasi Sakti pada lingkungan Data Center dan Disaster Recovery Center (DC/DRC) Kemenkeu DJPB RI.",
    ],
    tools: ["Oracle Exadata", "ILOM-OS", "Bash / Shell Scripting", "Oracle Support", "Linux"],
    projectIds: [],
    images: [],
    learnings: [
      "Memahami betapa krusialnya keandalan sistem di balik layar sebelum layanan dapat dirasakan oleh pengguna akhir.",
      "Membiasakan disiplin dokumentasi insiden, verifikasi langkah demi langkah, dan ketelitian membaca log sistem.",
    ],
    characterImage: "/assets/storybook/characters/04_experience_team.png",
    presenterPose: "introducing",
    presenterSpeech:
      "Karier profesional saya dimulai di Metrodata Group dari lapisan infrastruktur Oracle Exadata—belajar disiplin stabilitas dan dokumentasi insiden sistem.",
  },
  {
    id: "ideaco",
    company: "PT Idea Kolaborasi Utama (Ideaco) – BNI",
    companyLogo: "/ideaco-logo.png",
    position: "QA & Data Engineering (Bootcamp)",
    startDate: "Desember 2023",
    endDate: "Juli 2024",
    periodLabel: "Desember 2023 – Juli 2024",
    location: "Proyek BNI, Indonesia",
    companyIntro:
      "Kolaborasi pengembangan dan penjaminan kualitas sistem data operasional pada lingkungan perbankan Bank Negara Indonesia (BNI).",
    description:
      "Bab ini menjadi jembatan penting menuju spesialisasi Quality Assurance. Di lingkungan perbankan yang menuntut presisi tinggi, saya menyusun rencana pengujian, menjalankan skenario fungsional hingga integrasi, serta memastikan akurasi perpindahan data ETL dari sumber ke target pada Maverick Operational Data Store.",
    responsibilities: [
      "Menyusun test plan dan skenario QA serta mengeksekusi 500+ test case untuk proyek Maverick ODS.",
      "Menyusun test plan dan test scenario berdasarkan kebutuhan bisnis serta arsitektur aliran data.",
      "Melaksanakan pengujian functional, integration, performance, security, dan data validation pada layanan backend serta query basis data.",
      "Melakukan validasi proses ETL lintas platform perbankan menggunakan SQL untuk memastikan konsistensi data.",
      "Mendokumentasikan temuan ketidaksesuaian data dan memverifikasi hasil perbaikan bersama tim pengembang.",
    ],
    tools: ["SQL", "Data Validation", "ETL Validation", "Manual Testing", "Integration Testing", "Performance Testing"],
    projectIds: ["maverick-ods"],
    images: [],
    learnings: [
      "Kualitas perangkat lunak bukan hanya terlihat di antarmuka, tetapi juga tercermin dari integritas data di basis data.",
      "Pengujian terstruktur membantu mengurangi risiko kesalahan data pada sistem keuangan dengan tingkat ketergantungan tinggi.",
    ],
    characterImage: "/assets/storybook/characters/05_qa_testing.png",
    presenterPose: "thinking",
    presenterSpeech:
      "Di lingkungan perbankan BNI melalui Ideaco, saya terlibat langsung dalam pengujian backend dan validasi data ETL. Demi kerahasiaan, tidak ada screenshot internal yang ditampilkan.",
  },
  {
    id: "nexsoft",
    company: "PT Paramadaksa Teknologi Nusantara (nexSoft)",
    companyLogo: "/nexsoft-logo.png",
    position: "Software Quality Assurance Engineer",
    startDate: "Desember 2023",
    endDate: "April 2025",
    periodLabel: "Desember 2023 – April 2025",
    location: "Scientia Business Park Tower 2, Jl. Boulevard Raya Gading Serpong, Kabupaten Tangerang",
    companyIntro:
      "Penyedia solusi perangkat lunak Distribution Management System dan ekosistem aplikasi enterprise yang digunakan secara luas oleh jaringan distribusi.",
    description:
      "Di nexSoft, peran saya berfokus penuh sebagai Software Quality Assurance Engineer. Saya menerjemahkan dokumen Functional Specification Document (FSD) dan Change Request menjadi test scenario menyeluruh untuk aplikasi ND6 dan Nexchief, sekaligus memperluas praktik otomasi dan analisis teknis melalui API, log server, serta SQL.",
    responsibilities: [
      "Melaksanakan 300+ test case manual dan otomatis untuk pengujian functional, regression, dan User Acceptance Testing (UAT).",
      "Menurunkan dokumen FSD dan Change Request menjadi skenario pengujian functional, regression, dan UAT yang terukur.",
      "Menguji layanan API menggunakan Postman serta memeriksa konsistensi data melalui SQL / SQLYog.",
      "Memantau log aplikasi pada JBoss untuk membantu mengidentifikasi akar masalah defect secara lebih akurat.",
      "Mengembangkan dan menjalankan skrip otomatisasi menggunakan Katalon Studio (Groovy) dan Selenium.",
      "Mengelola defect di Redmine bersama Customer Service, Business Analyst, dan Developer; mengikuti UAT serta menyiapkan laporan QA sebelum deployment.",
      "Berpartisipasi dalam UAT dan menyiapkan laporan QA untuk menilai kesiapan fitur sebelum deployment.",
    ],
    tools: [
      "Manual Testing",
      "Functional Testing",
      "Katalon Studio",
      "Selenium",
      "Postman",
      "SQL",
      "JBoss",
      "Redmine",
    ],
    projectIds: ["nd6-nexchief"],
    images: [
      {
        src: "/case-studies/nd6-nexchief.webp",
        alt: "Dokumentasi pengujian aplikasi enterprise ND6 dan Nexchief",
        caption: "ND6 & Nexchief — Pengujian fungsional, API, validasi SQL, dan otomasi skenario enterprise.",
      },
    ],
    learnings: [
      "Keterlacakan antara FSD, test case, dan defect report mempercepat koordinasi antara QA, developer, dan tim bisnis.",
      "Kombinasi pengujian manual yang tajam dan otomasi terarah menjaga stabilitas aplikasi enterprise yang terus berkembang.",
    ],
    characterImage: "/assets/storybook/characters/05_qa_testing.png",
    presenterPose: "working",
    presenterSpeech:
      "Di nexSoft, saya berfokus penuh sebagai QA Engineer—menerjemahkan FSD dan Change Request untuk sistem distribusi ND6 & Nexchief menjadi skenario uji manual, API, SQL, dan otomasi.",
  },
  {
    id: "pgi",
    company: "PT Pusat Gadai Indonesia (PGI)",
    companyLogo: "/pusat-gadai-logo.png",
    position: "Software Quality Assurance Engineer",
    startDate: "April 2025",
    endDate: "Sekarang",
    periodLabel: "April 2025 – Sekarang",
    location: "Head Office, AKR Tower, Jakarta Barat",
    companyIntro:
      "Perusahaan layanan keuangan dan gadai berskala nasional dengan ekosistem aplikasi operasional web serta aplikasi mobile bagi nasabah.",
    description:
      "Pada fase Enterprise Quality Engineering, cakupan pengujian meluas lintas platform — mulai dari aplikasi web operasional hingga aplikasi mobile Android dan iOS. Saya memadukan perencanaan pengujian, eksekusi manual, validasi API dan performa, serta otomasi berbasis Playwright dengan pola Page Object Model (POM) dalam TypeScript.",
    responsibilities: [
      "Menyusun test plan dan skenario berdasarkan kebutuhan fungsional dan bisnis untuk Pugindo Web App serta GAOL Mobile (Android & iOS).",
      "Merencanakan dan menjalankan pengujian aplikasi web serta aplikasi Android dan iOS (functional, regression, integration, UAT, dan end-to-end).",
      "Mengembangkan dan memelihara test case, menjalankan skenario, serta mendokumentasikan hasil pengujian; menggunakan Playwright (POM) untuk otomasi.",
      "Melakukan API Testing dengan Postman, pengujian performa menggunakan Apache JMeter, serta inspeksi HTTP & JSON melalui Chrome DevTools.",
      "Melacak dan memverifikasi defect di ClickUp dengan klasifikasi severity dan priority, serta mendokumentasikan 100+ defect menggunakan Jam.dev.",
      "Berkolaborasi dengan tim lintas fungsi dalam lingkungan Agile/Scrum untuk menjaga kualitas dan keandalan sistem.",
      "Menggunakan Chrome DevTools untuk memeriksa HTTP request/response, header, payload, struktur JSON, dan menelusuri isu frontend/API.",
    ],
    tools: [
      "Playwright (POM)",
      "Postman",
      "Apache JMeter",
      "Chrome DevTools",
      "ClickUp",
      "Jam.dev",
    ],
    projectIds: ["pugindo-web-app", "gaol-mobile"],
    images: [
      {
        src: "/case-studies/pugindo-web-app.png",
        alt: "Tampilan dokumentasi pengujian Pugindo Web App",
        caption: "Pugindo Web App — Pengujian web operasional dan otomasi Playwright POM.",
      },
      {
        src: "/case-studies/gaol-mobile.webp",
        alt: "Tampilan dokumentasi pengujian GAOL Mobile Android dan iOS",
        caption: "GAOL Mobile — Pengujian aplikasi Android & iOS, API Testing, dan performa.",
      },
    ],
    learnings: [
      "Menjaga kualitas pada produk lintas web dan mobile menuntut konsistensi skenario bisnis dari sisi antarmuka hingga backend.",
      "Otomasi Playwright dengan arsitektur Page Object Model membuat pemeriksaan regression lebih stabil, bersih, dan mudah dikembangkan.",
    ],
    characterImage: "/assets/storybook/characters/04_experience_team.png",
    presenterPose: "explaining",
    presenterSpeech:
      "Di Pusat Gadai Indonesia, saya mengawal kualitas lintas platform—mulai dari web operasional Pugindo hingga aplikasi mobile GAOL Android & iOS dengan Playwright POM, Postman, dan JMeter.",
  },
];

/*
 * Template Pengalaman Tambahan (Tambahkan ke experiencesData setelah tanggal & kronologi terkonfirmasi):
 * {
 *   id: "reddog",
 *   company: "PT Bighot Restaurant Indonesia (REDDOG)",
 *   position: "Software Quality Assurance Engineer Specialist",
 *   startDate: "...",
 *   endDate: "...",
 *   periodLabel: "...",
 *   ...
 * }
 */
