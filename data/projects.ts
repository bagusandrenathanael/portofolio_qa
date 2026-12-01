import type { Project } from "@/types/portfolio";

/**
 * Pengelolaan dokumentasi proyek melalui source code.
 * Setiap proyek dapat dihubungkan ke perusahaan melalui companyId.
 */
export const projectsData: Project[] = [
  {
    id: "pugindo-web-app",
    title: "Pugindo Web App",
    companyId: "pgi",
    companyName: "PT Pusat Gadai Indonesia (PGI)",
    category: "Aplikasi Web · Quality Assurance & Otomasi",
    overview:
      "Penjaminan kualitas untuk aplikasi web operasional Pugindo, mulai dari analisis kebutuhan bisnis, penyusunan test scenario, eksplorasi manual, hingga otomasi regression menggunakan Playwright POM.",
    businessProblem:
      "Aplikasi web operasional menerima pembaruan fitur secara berkala sehingga dibutuhkan cakupan pengujian yang konsisten agar perubahan baru tidak mengganggu alur operasional yang sudah berjalan.",
    objectives: [
      "Memastikan setiap fitur baru dan perubahan selaras dengan kebutuhan fungsional serta aturan bisnis.",
      "Membangun fondasi regression automation yang dapat dijalankan ulang secara konsisten sebelum rilis.",
    ],
    scope: [
      "Functional Testing & Exploratory Testing",
      "Regression Testing (Manual & Automated)",
      "Integration, UAT, & End-to-End Flow Verification",
      "HTTP & JSON Network Inspection via Chrome DevTools",
    ],
    modules: [
      "Alur autentikasi dan hak akses pengguna operasional",
      "Transaksi dan pengelolaan data operasional web",
      "Validasi form, status proses, dan pelaporan data",
    ],
    methodology: [
      "STLC terstruktur berbasis analisis kebutuhan bisnis",
      "Manual exploratory testing untuk menemukan edge case sejak dini",
      "Otomasi Playwright dengan pola Page Object Model (POM) dalam TypeScript",
    ],
    positiveScenarios: [
      "Pengguna berwenang menjalankan alur transaksi dan pembaruan data sesuai aturan bisnis hingga status tersimpan dengan benar.",
      "Integrasi antarmuka dan layanan backend mengembalikan respons HTTP sukses dengan struktur payload JSON yang valid.",
    ],
    negativeScenarios: [
      "Validasi input wajib, format data tidak sesuai, dan batas karakter ditolak dengan pesan error yang jelas.",
      "Akses tanpa otorisasi atau sesi kedaluwarsa ditangani aman tanpa mengekspos data internal.",
    ],
    tools: [
      "Playwright",
      "TypeScript",
      "Manual Testing",
      "Chrome DevTools",
      "BrowserStack",
      "ClickUp",
    ],
    images: [
      {
        src: "/case-studies/pugindo-web-app.png",
        alt: "Ilustrasi dokumentasi pengujian aplikasi Pugindo Web App yang telah disanitasi",
        caption: "Pugindo Web App — Dokumentasi visual yang telah disanitasi untuk menjaga kerahasiaan data operasional.",
      },
    ],
    results:
      "Seluruh skenario pengujian dan hasil eksekusi terdokumentasi secara terstruktur. Defect yang ditemukan dilaporkan beserta langkah reproduksi dan bukti visual melalui ClickUp, lalu diverifikasi ulang pada tahap regression.",
    defectsFound:
      "Temuan defect bersifat internal perusahaan dan dicatat pada board pelacakan internal (ClickUp) untuk proses perbaikan dan re-testing.",
    improvements:
      "Memperkuat keterlacakan kasus uji serta menghadirkan skrip Playwright POM yang dapat digunakan ulang pada siklus rilis berikutnya.",
    learnings:
      "Menggabungkan kejelian pengujian eksploratori manual dengan stabilitas otomasi POM menghasilkan umpan balik kualitas yang lebih cepat bagi tim pengembang.",
    characterImage: "/assets/storybook/characters/06_project_documentation.png",
    qaCharacterImage: "/assets/storybook/characters/05_qa_testing.png",
  },
  {
    id: "gaol-mobile",
    title: "GAOL Mobile",
    companyId: "pgi",
    companyName: "PT Pusat Gadai Indonesia (PGI)",
    category: "Aplikasi Android & iOS · Mobile, API & Performance QA",
    overview:
      "Pengujian menyeluruh untuk aplikasi GAOL Mobile pada platform Android dan iOS, mencakup alur pengguna utama, integrasi layanan API, serta pengamatan performa layanan pendukung.",
    businessProblem:
      "Perbedaan perilaku perangkat Android dan iOS serta ketergantungan pada layanan API menuntut verifikasi lintas platform agar pengalaman pengguna tetap stabil saat digunakan di lapangan.",
    objectives: [
      "Memverifikasi keandalan alur utama aplikasi pada perangkat Android dan iOS.",
      "Memastikan kontrak respons API dan ketahanan layanan tetap konsisten pada skenario pengujian.",
    ],
    scope: [
      "Pengujian aplikasi Android dan iOS (Functional, Regression, Integration, UAT, E2E)",
      "REST API Testing menggunakan Postman",
      "Pengamatan performa layanan dengan Apache JMeter",
      "Pengujian kompatibilitas perangkat",
    ],
    modules: [
      "Alur pengguna inti pada aplikasi Android dan iOS",
      "Sinkronisasi data antara aplikasi mobile dan layanan backend API",
      "Penanganan status jaringan, respons server, dan alur transaksi mobile",
    ],
    methodology: [
      "Pengujian manual lintas platform Android dan iOS",
      "Validasi endpoint, header, dan payload respons melalui koleksi Postman",
      "Pengujian beban dan performa menggunakan skenario Apache JMeter",
    ],
    positiveScenarios: [
      "Alur pengguna inti berjalan konsisten pada Android dan iOS dengan sinkronisasi data backend yang akurat.",
      "Endpoint API mengembalikan status respons yang sesuai kontrak beserta data yang tepat.",
    ],
    negativeScenarios: [
      "Penanganan koneksi lambat, timeout, atau respons error API tidak menyebabkan aplikasi crash.",
      "Input tidak valid pada layar mobile ditangani dengan pesan validasi yang ramah pengguna.",
    ],
    tools: [
      "Manual Testing",
      "Postman",
      "REST API Testing",
      "Apache JMeter",
      "BrowserStack",
      "ClickUp",
    ],
    images: [
      {
        src: "/case-studies/gaol-mobile.webp",
        alt: "Ilustrasi dokumentasi pengujian aplikasi GAOL Mobile Android dan iOS",
        caption: "GAOL Mobile — Visualisasi disanitasi untuk pengujian lintas Android, iOS, API, dan performa.",
      },
    ],
    results:
      "Hasil eksekusi skenario mobile, verifikasi kontrak API, serta observasi performa JMeter terdokumentasi sebagai bahan evaluasi kesiapan rilis lintas tim.",
    defectsFound:
      "Detail temuan bug dan tiket perbaikan disimpan pada sistem pelacakan internal perusahaan demi menjaga kerahasiaan sistem.",
    improvements:
      "Memberikan bukti pengujian yang lebih lengkap dari sisi UI mobile hingga respons layanan backend sebelum rilis produksi.",
    learnings:
      "Pengujian aplikasi mobile yang matang tidak cukup hanya memeriksa tampilan layar, tetapi juga perilaku API dan ketahanan layanan di belakangnya.",
    characterImage: "/assets/storybook/characters/06_project_documentation.png",
    qaCharacterImage: "/assets/storybook/characters/05_qa_testing.png",
  },
  {
    id: "nd6-nexchief",
    title: "ND6 & Nexchief",
    companyId: "nexsoft",
    companyName: "PT Paramadaksa Teknologi Nusantara (nexSoft)",
    category: "Enterprise DMS · QA Manual, API, SQL & Otomasi",
    overview:
      "Penjaminan kualitas untuk aplikasi Distribution Management System ND6 dan Nexchief melalui penurunan spesifikasi FSD serta Change Request menjadi test case manual dan otomatis.",
    businessProblem:
      "Aplikasi distribusi enterprise memiliki aturan bisnis yang kompleks dan saling terhubung antar modul sehingga setiap Change Request berisiko memunculkan regresi pada modul lain.",
    objectives: [
      "Memastikan implementasi perubahan sesuai Functional Specification Document (FSD) dan Change Request yang disetujui.",
      "Memverifikasi integritas data transaksi pada basis data serta kestabilan API dan log aplikasi.",
    ],
    scope: [
      "Functional Testing, Regression Testing, dan dukungan UAT",
      "API Testing dengan Postman dan pemantauan log server JBoss",
      "Validasi konsistensi basis data menggunakan SQL",
      "Otomasi skenario terpilih dengan Katalon Studio dan Selenium",
    ],
    modules: [
      "Modul operasional distribusi ND6 sesuai ruang lingkup FSD & Change Request",
      "Modul manajemen dan integrasi pada platform Nexchief",
      "Layanan API pendukung dan konsistensi data relasional",
    ],
    methodology: [
      "Traceability dari FSD dan Change Request ke skenario uji",
      "Black-box functional testing dikombinasikan dengan pemeriksaan log JBoss dan query SQL",
      "Otomasi skenario berulang menggunakan Katalon Studio dan Selenium",
    ],
    positiveScenarios: [
      "Perubahan fitur berjalan sesuai alur pada FSD dan menghasilkan catatan data yang konsisten pada tabel basis data.",
      "Alur regression pada modul terdampak tetap berjalan normal setelah penerapan Change Request.",
    ],
    negativeScenarios: [
      "Skenario batas aturan bisnis dan input tidak sesuai menghasilkan validasi yang benar tanpa memunculkan exception tak tertangani di log JBoss.",
      "Ketidaksesuaian data antar layanan terdeteksi lebih awal melalui validasi SQL dan API.",
    ],
    tools: [
      "Manual Testing",
      "Katalon Studio",
      "Selenium",
      "Postman",
      "SQL",
      "JBoss",
      "Redmine",
    ],
    images: [
      {
        src: "/case-studies/nd6-nexchief.webp",
        alt: "Ilustrasi dokumentasi pengujian enterprise ND6 dan Nexchief",
        caption: "ND6 & Nexchief — Ringkasan visual disanitasi untuk pengujian FSD, API, SQL, dan otomasi.",
      },
    ],
    results:
      "Test case manual dan otomatis dijalankan secara terstruktur, temuan dicatat dengan lengkap di Redmine, dan hasil pengujian mendukung proses UAT serta evaluasi kesiapan rilis.",
    defectsFound:
      "Setiap defect didokumentasikan pada Redmine lengkap dengan log dan bukti verifikasi tanpa mengekspos data klien.",
    improvements:
      "Mempercepat penelusuran akar masalah melalui kombinasi bukti UI, payload API, log JBoss, dan hasil query SQL.",
    learnings:
      "Membaca spesifikasi fungsional secara mendalam dan memvalidasi langsung ke lapisan database membuat kualitas temuan QA jauh lebih bernilai bagi developer.",
    characterImage: "/assets/storybook/characters/06_project_documentation.png",
    qaCharacterImage: "/assets/storybook/characters/05_qa_testing.png",
  },
  {
    id: "maverick-ods",
    title: "Maverick Operational Data Store",
    companyId: "ideaco",
    companyName: "PT Idea Kolaborasi Utama (Ideaco) – BNI",
    category: "Perbankan · Data Quality & Backend QA",
    overview:
      "Pengujian kualitas data dan layanan backend pada sistem Maverick Operational Data Store (ODS) di lingkungan perbankan BNI, berfokus pada akurasi proses ETL dan validasi query basis data.",
    businessProblem:
      "Perpindahan dan transformasi data lintas platform perbankan memerlukan tingkat akurasi yang ketat agar tidak terjadi kehilangan baris data, kesalahan pemetaan nilai, atau anomali performa.",
    objectives: [
      "Memastikan kesesuaian data antara sumber (source) dan target pada proses ETL.",
      "Memverifikasi fungsi layanan backend, integrasi, performa, dan keamanan query data.",
    ],
    scope: [
      "Test Planning dan penyusunan skenario pengujian data",
      "Functional, Integration, Performance, Security, & Data Validation",
      "Rekonsiliasi source-to-target ETL menggunakan SQL",
    ],
    modules: [
      "Alur pemrosesan dan transformasi data ETL lintas platform",
      "Layanan backend Operational Data Store",
      "Validasi struktur tabel, null handling, dan konsistensi nilai data",
    ],
    methodology: [
      "Rekonsiliasi data source-to-target berbasis query SQL",
      "Pengujian berlapis pada layanan backend dan integrasi sistem data",
      "Dokumentasi bukti validasi terstruktur sesuai standar lingkungan perbankan",
    ],
    positiveScenarios: [
      "Seluruh record sumber yang valid berpindah dan tertransformasi ke target ODS sesuai aturan pemetaan tanpa kehilangan data.",
      "Query layanan backend mengembalikan data konsisten sesuai skenario fungsional dan integrasi.",
    ],
    negativeScenarios: [
      "Record kosong (null), duplikasi, atau ketidaksesuaian tipe data terdeteksi melalui query rekonsiliasi SQL sebelum masuk tahap berikutnya.",
      "Anomali transformasi data teridentifikasi dan dilaporkan untuk perbaikan skrip ETL.",
    ],
    tools: [
      "SQL",
      "Manual Testing",
      "Data Validation",
      "ETL Validation",
      "Integration Testing",
      "Performance Testing",
    ],
    images: [
      {
        src: "/case-studies/maverick-ods.webp",
        alt: "Ilustrasi arsitektur pengujian kualitas data Maverick Operational Data Store",
        caption: "Maverick Operational Data Store — Ilustrasi disanitasi proses validasi ETL dan rekonsiliasi SQL.",
      },
    ],
    results:
      "Rangkaian skenario validasi fungsional, integrasi, performa, keamanan, serta rekonsiliasi ETL berhasil dijalankan untuk memastikan konsistensi data lintas platform perbankan.",
    defectsFound:
      "Seluruh catatan ketidaksesuaian data dan temuan teknis dikelola secara internal dengan menjaga kerahasiaan penuh terhadap data perbankan.",
    improvements:
      "Meningkatkan keyakinan terhadap akurasi data operasional melalui pengecekan rekonsiliasi SQL yang sistematis.",
    learnings:
      "Presisi pada lapisan data adalah fondasi kepercayaan sistem perbankan; pengujian berbasis SQL memberi bukti objektif yang tak terbantahkan.",
    characterImage: "/assets/storybook/characters/06_project_documentation.png",
    qaCharacterImage: "/assets/storybook/characters/05_qa_testing.png",
  },
];
