import type { Experience } from "@/types/portfolio";

export const experiencesData: Experience[] = [
  {
    id: "metrodata",
    company: "PT Mitra Integrasi Informatika (Metrodata Group)",
    companyLogo: "/metrodata-logo.png",
    position: "Oracle Administrator & System Support",
    startDate: "Juni 2023",
    endDate: "Desember 2023",
    periodLabel: "Juni 2023 – Desember 2023",
    location: "Jakarta, Indonesia",
    companyIntro:
      "Bagian dari Metrodata Group yang menangani solusi infrastruktur dan layanan teknologi informasi berskala enterprise serta pemerintahan.",
    description:
      "Langkah pertama di dunia profesional dimulai dari sisi fondasi sistem. Saya terlibat dalam pemeliharaan lingkungan Oracle Exadata dan ILOM-OS, menyusun otomasi pemeriksaan kesehatan sistem menggunakan Bash/Shell, serta menangani koordinasi insiden melalui Oracle Support untuk mendukung operasional aplikasi berskala nasional.",
    responsibilities: [
      "Memelihara stabilitas dan kesiapan infrastruktur Oracle Exadata serta ILOM-OS pada lingkungan operasional.",
      "Mengembangkan skrip pemeriksaan kesehatan sistem rutin menggunakan Bash/Shell untuk mempercepat deteksi anomali.",
      "Mengelola dokumentasi dan tindak lanjut insiden teknis bersama Oracle Support.",
      "Mendukung ketersediaan operasional aplikasi pada lingkungan Data Center dan Disaster Recovery Center (DC/DRC).",
    ],
    tools: ["Oracle Exadata", "ILOM-OS", "Bash / Shell Scripting", "Oracle Support", "Linux"],
    projectIds: [],
    images: [],
    learnings: [
      "Memahami betapa krusialnya keandalan sistem di balik layar sebelum layanan dapat dirasakan oleh pengguna akhir.",
      "Membiasakan disiplin dokumentasi insiden, verifikasi langkah demi langkah, dan ketelitian membaca log sistem.",
    ],
  },
  {
    id: "ideaco",
    company: "PT Idea Kolaborasi Utama (Ideaco) – BNI",
    companyLogo: "/ideaco-logo.png",
    position: "Quality Assurance & Data Engineer",
    startDate: "Desember 2023",
    endDate: "Juli 2024",
    periodLabel: "Desember 2023 – Juli 2024",
    location: "Jakarta, Indonesia",
    companyIntro:
      "Kolaborasi pengembangan dan penjaminan kualitas sistem data operasional pada lingkungan perbankan Bank Negara Indonesia (BNI).",
    description:
      "Bab ini menjadi jembatan penting menuju spesialisasi Quality Assurance. Di lingkungan perbankan yang menuntut presisi tinggi, saya menyusun rencana pengujian, menjalankan skenario fungsional hingga integrasi, serta memastikan akurasi perpindahan data ETL dari sumber ke target pada Maverick Operational Data Store.",
    responsibilities: [
      "Menyusun test plan dan test scenario berdasarkan kebutuhan bisnis serta arsitektur aliran data.",
      "Melaksanakan pengujian functional, integration, performance, security, dan data validation pada layanan backend serta query basis data.",
      "Melakukan validasi proses ETL lintas platform perbankan menggunakan SQL untuk memastikan konsistensi data.",
      "Mendokumentasikan temuan ketidaksesuaian data dan memverifikasi hasil perbaikan bersama tim pengembang.",
    ],
    tools: ["SQL", "Data Validation", "ETL Validation", "Manual Testing", "Integration Testing", "Performance Testing"],
    projectIds: ["maverick-ods"],
    images: [
      {
        src: "/case-studies/maverick-ods.webp",
        alt: "Ilustrasi arsitektur validasi data Maverick Operational Data Store",
        caption: "Maverick Operational Data Store — Validasi alur ETL dan kualitas data perbankan.",
      },
    ],
    learnings: [
      "Kualitas perangkat lunak bukan hanya terlihat di antarmuka, tetapi juga tercermin dari integritas data di basis data.",
      "Pengujian terstruktur membantu mengurangi risiko kesalahan data pada sistem keuangan dengan tingkat ketergantungan tinggi.",
    ],
  },
  {
    id: "nexsoft",
    company: "PT Paramadaksa Teknologi Nusantara (nexSoft)",
    companyLogo: "/nexsoft-logo.png",
    position: "Software Quality Assurance Engineer",
    startDate: "Agustus 2024",
    endDate: "April 2025",
    periodLabel: "Agustus 2024 – April 2025",
    location: "Tangerang / Jakarta, Indonesia",
    companyIntro:
      "Penyedia solusi perangkat lunak Distribution Management System dan ekosistem aplikasi enterprise yang digunakan secara luas oleh jaringan distribusi.",
    description:
      "Di nexSoft, peran saya berfokus penuh sebagai Software Quality Assurance Engineer. Saya menerjemahkan dokumen Functional Specification Document (FSD) dan Change Request menjadi test scenario menyeluruh untuk aplikasi ND6 dan Nexchief, sekaligus memperluas praktik otomasi dan analisis teknis melalui API, log server, serta SQL.",
    responsibilities: [
      "Menurunkan dokumen FSD dan Change Request menjadi skenario pengujian functional, regression, dan UAT yang terukur.",
      "Menguji layanan API menggunakan Postman serta memeriksa konsistensi data melalui SQL / SQLYog.",
      "Memantau log aplikasi pada JBoss untuk membantu mengidentifikasi akar masalah defect secara lebih akurat.",
      "Membangun skenario otomasi terpilih menggunakan Katalon Studio dan Selenium serta mengelola pelacakan defect di Redmine.",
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
  },
  {
    id: "pgi",
    company: "PT Pusat Gadai Indonesia (PGI)",
    companyLogo: "/pusat-gadai-logo.png",
    position: "Software Quality Assurance Engineer",
    startDate: "April 2025",
    endDate: "November 2026",
    periodLabel: "April 2025 – November 2026*",
    periodConfirmationNote:
      "Catatan: Periode akhir riwayat pekerjaan ini ditandai untuk konfirmasi pembaruan riwayat terbaru.",
    location: "Jakarta, Indonesia",
    companyIntro:
      "Perusahaan layanan keuangan dan gadai berskala nasional dengan ekosistem aplikasi operasional web serta aplikasi mobile bagi nasabah.",
    description:
      "Pada fase Enterprise Quality Engineering, cakupan pengujian meluas lintas platform — mulai dari aplikasi web operasional hingga aplikasi mobile Android dan iOS. Saya memadukan perencanaan pengujian, eksekusi manual, validasi API dan performa, serta otomasi berbasis Playwright dengan pola Page Object Model (POM) dalam TypeScript.",
    responsibilities: [
      "Merencanakan dan menjalankan pengujian aplikasi web serta aplikasi Android dan iOS (functional, regression, integration, UAT, dan end-to-end).",
      "Membangun serta merawat skrip otomasi pengujian menggunakan Playwright (TypeScript, POM), Selenium, Katalon Studio, dan Cucumber BDD.",
      "Melakukan API Testing dengan Postman, pengujian performa menggunakan Apache JMeter, serta inspeksi HTTP & JSON melalui Chrome DevTools.",
      "Melakukan pengujian kompatibilitas lintas perangkat dengan BrowserStack, validasi data, serta pelaporan dan pelacakan bug di ClickUp.",
    ],
    tools: [
      "Playwright",
      "TypeScript",
      "Postman",
      "Apache JMeter",
      "BrowserStack",
      "Chrome DevTools",
      "Katalon Studio",
      "Selenium",
      "Cucumber BDD",
      "ClickUp",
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
  },
  {
    id: "reddog",
    company: "PT Bighot Restaurant Indonesia (REDDOG)",
    position: "Software Quality Assurance Engineer Specialist",
    startDate: "Menunggu konfirmasi",
    endDate: "Menunggu konfirmasi",
    periodLabel: "Periode menunggu konfirmasi",
    periodConfirmationNote:
      "Tanggal pekerjaan dan posisi kronologis akan dikonfirmasi terlebih dahulu sebelum dipublikasikan secara penuh.",
    location: "Indonesia",
    companyIntro:
      "Pengalaman tambahan sebagai Software Quality Assurance Engineer Specialist.",
    description:
      "Catatan pengalaman tambahan yang disiapkan dalam arsip perjalanan karier. Detail periode, kronologi, serta ruang lingkup proyek akan dilengkapi setelah konfirmasi data final agar seluruh informasi portofolio tetap akurat dan faktual.",
    responsibilities: [
      "Detail tanggung jawab spesifik akan diperbarui setelah konfirmasi riwayat pekerjaan melalui CMS.",
    ],
    tools: ["Manual Testing", "Automation Testing", "API Testing"],
    projectIds: [],
    images: [],
    learnings: [],
    isAdditionalUnconfirmed: true,
  },
];
