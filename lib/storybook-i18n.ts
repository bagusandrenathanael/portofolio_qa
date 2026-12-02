export type SupportedLocale = "id" | "en" | "zh" | "ja" | "ko";

export interface LocaleOption {
  code: SupportedLocale;
  shortLabel: string;
  nativeLabel: string;
  englishLabel: string;
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: "en", shortLabel: "EN", nativeLabel: "English", englishLabel: "English" },
  { code: "id", shortLabel: "ID", nativeLabel: "Bahasa Indonesia", englishLabel: "Indonesian" },
  { code: "zh", shortLabel: "中文", nativeLabel: "中文", englishLabel: "Chinese" },
  { code: "ko", shortLabel: "한국어", nativeLabel: "한국어", englishLabel: "Korean" },
  { code: "ja", shortLabel: "日本語", nativeLabel: "日本語", englishLabel: "Japanese" },
];

export interface StorybookUiText {
  nav: {
    hero: string;
    about: string;
    skills: string;
    certifications: string;
    experience: string;
    projects: string;
    contact: string;
    toc: string;
    fullscreen: string;
    exitFullscreen: string;
    downloadCv: string;
    backToHome: string;
    languageLabel: string;
  };
  pagination: {
    prev: string;
    next: string;
    page: string;
    pageShort: string;
    hint: string;
  };
  toc: {
    title: string;
    subtitle: string;
    close: string;
  };
  bgm: {
    play: string;
    pause: string;
    resume: string;
    stop: string;
    nowPlaying: string;
    paused: string;
    stopped: string;
    muted: string;
    autoReady: string;
    trackTitle: string;
    chapters: {
      opening: string;
      about: string;
      education: string;
      skills: string;
      experience: string;
      projects: string;
      certificates: string;
      contact: string;
    };
  };
  hero: {
    chapterNumber: string;
    period: string;
    prologueBadge: string;
    tagline: string;
    exploreBtn: string;
    openToWork: string;
    idHintTitle: string;
    idHintBody: string;
  };
  about: {
    chapterNumber: string;
    sectionName: string;
    period: string;
    eyebrow: string;
    heading: string;
    speech: string;
    educationBadge: string;
    graduated: string;
    expertiseTitle: string;
    interestsTitle: string;
  };
  hardSkills: {
    chapterNumber: string;
    sectionName: string;
    period: string;
    eyebrow: string;
    heading: string;
    speech: string;
    workExampleLabel: string;
    filters: {
      all: string;
      "automation-testing": string;
      "api-testing": string;
      "performance-testing": string;
      programming: string;
      "web-backend": string;
      database: string;
      workflow: string;
    };
  };
  softSkills: {
    chapterNumber: string;
    sectionName: string;
    period: string;
    eyebrow: string;
    heading: string;
    speech: string;
    exampleLabel: string;
  };
  certifications: {
    chapterNumber: string;
    sectionName: string;
    periodUnit: string;
    eyebrow: string;
    heading: string;
    speech: string;
    allFilter: string;
    categories: {
      qa: string;
      automation: string;
      development: string;
      other: string;
    };
    zoom: string;
    verify: string;
  };
  cover: {
    title: string;
    quote: string;
    startBtn: string;
  };
  chapter: {
    projectsInChapter: string;
    flipHint: string;
    takeaways: string;
    openContactBtn: string;
  };
  experience: {
    responsibilities: string;
    tools: string;
    keyLearning: string;
  };
  showcase: {
    responsibilities: string;
    modules: string;
    positiveCase: string;
    negativeCase: string;
    tools: string;
    verifiedResults: string;
    defectManagement: string;
    learning: string;
    livePreview: string;
    openNewTab: string;
    zoom: string;
    publicFeatures: string;
    developerLabel: string;
    publicWebsiteLabel: string;
    publicPreviewHint: string;
    confidentialTitle: string;
    confidentialSub: string;
    genericFlowTitle: string;
    stageLabel: string;
    pillars: { title: string; desc: string }[];
    pipeline: { step: string; label: string; sub: string }[];
  };
  contact: {
    chapterNumber: string;
    sectionName: string;
    period: string;
    eyebrow: string;
    heading: string;
    description: string;
    speech: string;
    copied: string;
    copyEmail: string;
    linkedinSub: string;
    githubSub: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    sentHint: string;
    closingNote: string;
  };
  lightbox: {
    sanitizedHeader: string;
    closeLabel: string;
  };
  loading: {
    openingBook: string;
  };
}

export const UI_TEXT: Record<SupportedLocale, StorybookUiText> = {
  id: {
    nav: {
      hero: "Beranda",
      about: "Tentang",
      skills: "Keahlian",
      certifications: "Sertifikasi",
      experience: "Pengalaman",
      projects: "Proyek",
      contact: "Kontak",
      toc: "Daftar Isi",
      fullscreen: "Layar Penuh",
      exitFullscreen: "Keluar",
      downloadCv: "Unduh CV",
      backToHome: "Kembali ke Beranda",
      languageLabel: "Pilih Bahasa",
    },
    pagination: {
      prev: "Sebelumnya",
      next: "Berikutnya",
      page: "Halaman",
      pageShort: "Hal.",
      hint: "Geser layar sentuh, klik tombol navigasi, atau gunakan tombol ← →",
    },
    toc: {
      title: "Daftar Isi Buku",
      subtitle: "Pilih bagian atau bab untuk berpindah langsung",
      close: "Tutup daftar isi",
    },
    bgm: {
      play: "Play",
      pause: "Pause",
      resume: "Resume",
      stop: "Stop",
      nowPlaying: "Now Playing",
      paused: "Paused",
      stopped: "Stopped",
      muted: "Muted",
      autoReady: "Auto-Play Siap · Klik layar / Play",
      trackTitle: "The Journey — Main Theme",
      chapters: {
        opening: "Opening",
        about: "About Me",
        education: "Education",
        skills: "Hard Skills",
        experience: "Experience",
        projects: "Projects",
        certificates: "Certificates",
        contact: "Contact",
      },
    },
    hero: {
      chapterNumber: "BERANDA",
      period: "Edisi Editorial",
      prologueBadge: "Prolog Karier",
      tagline: "“Setiap Pengalaman Memiliki Cerita, Setiap Proyek Meninggalkan Jejak.”",
      exploreBtn: "Jelajahi Perjalanan Saya",
      openToWork: "TERSEDIA UNTUK PELUANG",
      idHintTitle: "Tarik & Putar ID Card 3D",
      idHintBody: "Seret kartu untuk interaksi pegas",
    },
    about: {
      chapterNumber: "TENTANG SAYA",
      sectionName: "Profil & Pendidikan",
      period: "Latar Belakang",
      eyebrow: "Bagian 01 — Tentang Saya",
      heading: "Latar Belakang Profesional & Fondasi Kualitas",
      speech: "Fondasi Sistem Informasi!",
      educationBadge: "Riwayat Pendidikan",
      graduated: "Lulus",
      expertiseTitle: "Bidang Keahlian",
      interestsTitle: "Minat Profesional",
    },
    hardSkills: {
      chapterNumber: "HARD SKILLS",
      sectionName: "Teknologi & Perangkat QA",
      period: "Tech Stack",
      eyebrow: "Bagian 02 — Hard Skills",
      heading: "Perangkat Otomasi, API, Performa & Pengembangan",
      speech:
        "Setiap teknologi di bawah ini saya gunakan langsung dalam pengujian maupun pengembangan—mulai dari Playwright, Postman, JMeter, SQL, hingga React.js, Vue.js, Spring Boot, dan Node.js.",
      workExampleLabel: "Penerapan di Pekerjaan",
      filters: {
        all: "Semua",
        "automation-testing": "Automation",
        "api-testing": "API",
        "performance-testing": "Performance",
        programming: "Programming",
        "web-backend": "Web & Backend",
        database: "Database",
        workflow: "Workflow",
      },
    },
    softSkills: {
      chapterNumber: "SOFT SKILLS",
      sectionName: "Kompetensi Profesional",
      period: "Cara Kerja",
      eyebrow: "Bagian 03 — Soft Skills",
      heading: "Kolaborasi, Analisis & Komunikasi Kualitas",
      speech:
        "Keahlian teknis perlu ditopang pola pikir analitis, komunikasi bug report yang jelas, dan kolaborasi aktif bersama tim developer maupun bisnis.",
      exampleLabel: "Contoh Penerapan Nyata",
    },
    certifications: {
      chapterNumber: "SERTIFIKASI",
      sectionName: "Kredensial & Pelatihan",
      periodUnit: "Kredensial",
      eyebrow: "Bagian 04 — Sertifikasi & Kredensial",
      heading: "Sertifikasi Profesional & Pembelajaran Berkelanjutan",
      speech:
        "Berikut seluruh sertifikasi dan kredensial pelatihan yang saya miliki untuk memperkuat keahlian QA, otomasi pengujian, pengembangan, dan kompetensi profesional. Klik gambar sertifikat untuk memperbesar.",
      allFilter: "Semua Kredensial",
      categories: {
        qa: "QA & Pengujian",
        automation: "Otomasi",
        development: "Pengembangan",
        other: "Lainnya",
      },
      zoom: "Perbesar",
      verify: "Verifikasi",
    },
    cover: {
      title: "Perjalanan Karier Saya",
      quote: "“Dari Pembelajaran Menuju Membangun Kualitas.”",
      startBtn: "Mulai Membaca Bab 01",
    },
    chapter: {
      projectsInChapter: "Daftar Proyek Dalam Bab Ini",
      flipHint: "Balik halaman untuk melanjutkan cerita",
      takeaways: "Bekal Utama Yang Dibawa",
      openContactBtn: "Buka Halaman Kontak",
    },
    experience: {
      responsibilities: "Tanggung Jawab Utama",
      tools: "Tools & Teknologi",
      keyLearning: "Pembelajaran Penting",
    },
    showcase: {
      responsibilities: "Kontribusi & Tanggung Jawab QA Saya",
      modules: "Modul & Area yang Diuji",
      positiveCase: "Positive Test Case",
      negativeCase: "Negative Test Case",
      tools: "Tools & Teknologi yang Digunakan",
      verifiedResults: "Hasil Pengujian Terverifikasi",
      defectManagement: "Pengelolaan Defect:",
      learning: "Pembelajaran Profesional",
      livePreview: "Live Preview",
      openNewTab: "Buka di Tab Baru",
      zoom: "Perbesar",
      publicFeatures: "Fitur Publik Aplikasi",
      developerLabel: "Developer",
      publicWebsiteLabel: "Website Publik Perusahaan",
      publicPreviewHint:
        "Klik Live Preview untuk membuka pratinjau langsung di jendela pratinjau, atau klik tombol Buka Website untuk membuka di tab baru.",
      confidentialTitle: "Diagram Proses Generik · QA & Data Engineering",
      confidentialSub: "Ilustrasi konseptual tanpa data internal maupun screenshot sistem",
      genericFlowTitle: "Alur Validasi Data Generik (Source-to-Target)",
      stageLabel: "TAHAP",
      pillars: [
        { title: "Database Layer", desc: "Rekonsiliasi tabel & struktur data relasional" },
        { title: "API & Backend", desc: "Integrasi layanan & validasi respons" },
        { title: "Data Validation", desc: "Cek null, duplikasi & source-to-target SQL" },
        { title: "Software Testing", desc: "Functional, integration, performance & security" },
      ],
      pipeline: [
        { step: "01", label: "Source Systems", sub: "Data Operasional" },
        { step: "02", label: "ETL Pipeline", sub: "Extract · Transform" },
        { step: "03", label: "SQL Validation", sub: "QA Reconciliation" },
        { step: "04", label: "Verified ODS", sub: "Data Siap Pakai" },
      ],
    },
    contact: {
      chapterNumber: "KONTAK",
      sectionName: "Korespondensi & Kolaborasi",
      period: "Hubungi Saya",
      eyebrow: "Halaman Penutup — Kontak",
      heading: "Mari Berdiskusi Tentang Kualitas Produk",
      description:
        "Terbuka untuk peluang profesional, diskusi seputar Software Quality Assurance, Test Automation, maupun kolaborasi tim engineering.",
      speech: "Mari Terhubung!",
      copied: "Tersalin",
      copyEmail: "Salin alamat email",
      linkedinSub: "Profil Profesional",
      githubSub: "Repositori QA",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Nama Anda",
      emailLabel: "Alamat Email",
      emailPlaceholder: "nama@perusahaan.com",
      messageLabel: "Pesan",
      messagePlaceholder: "Tuliskan pesan atau topik diskusi Anda...",
      sendBtn: "Kirim via Email",
      sentHint: "Aplikasi email Anda dibuka dengan pesan yang sudah disiapkan.",
      closingNote: "“Terima kasih telah membaca The Journey — sampai jumpa di kolaborasi berikutnya!”",
    },
    lightbox: {
      sanitizedHeader: "Dokumentasi Visual Disanitasi",
      closeLabel: "Tutup pratinjau gambar",
    },
    loading: {
      openingBook: "Membuka Buku Portofolio...",
    },
  },

  en: {
    nav: {
      hero: "Home",
      about: "About",
      skills: "Skills",
      certifications: "Certificates",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      toc: "Contents",
      fullscreen: "Fullscreen",
      exitFullscreen: "Exit",
      downloadCv: "Download CV",
      backToHome: "Back to Home",
      languageLabel: "Select Language",
    },
    pagination: {
      prev: "Previous",
      next: "Next",
      page: "Page",
      pageShort: "Pg.",
      hint: "Swipe on touchscreens, click navigation buttons, or press ← → keys",
    },
    toc: {
      title: "Table of Contents",
      subtitle: "Jump directly to any section or chapter",
      close: "Close table of contents",
    },
    bgm: {
      play: "Play",
      pause: "Pause",
      resume: "Resume",
      stop: "Stop",
      nowPlaying: "Now Playing",
      paused: "Paused",
      stopped: "Stopped",
      muted: "Muted",
      autoReady: "Auto-Play Ready · Click anywhere / Play",
      trackTitle: "The Journey — Main Theme",
      chapters: {
        opening: "Opening",
        about: "About Me",
        education: "Education",
        skills: "Hard Skills",
        experience: "Experience",
        projects: "Projects",
        certificates: "Certificates",
        contact: "Contact",
      },
    },
    hero: {
      chapterNumber: "HOME",
      period: "Editorial Edition",
      prologueBadge: "Career Prologue",
      tagline: "“Every Experience Tells a Story, Every Project Leaves a Mark.”",
      exploreBtn: "Explore My Journey",
      openToWork: "OPEN TO OPPORTUNITIES",
      idHintTitle: "Drag & Spin 3D ID Card",
      idHintBody: "Pull the card for spring physics",
    },
    about: {
      chapterNumber: "ABOUT ME",
      sectionName: "Profile & Education",
      period: "Background",
      eyebrow: "Section 01 — About Me",
      heading: "Professional Background & Quality Foundation",
      speech: "Information Systems Foundation!",
      educationBadge: "Education History",
      graduated: "Graduated",
      expertiseTitle: "Areas of Expertise",
      interestsTitle: "Professional Interests",
    },
    hardSkills: {
      chapterNumber: "HARD SKILLS",
      sectionName: "QA Tech & Engineering Stack",
      period: "Tech Stack",
      eyebrow: "Section 02 — Hard Skills",
      heading: "Automation, API, Performance & Development Stack",
      speech:
        "Every technology listed here comes from hands-on QA and engineering work—from Playwright, Postman, JMeter, and SQL to React.js, Vue.js, Spring Boot, and Node.js.",
      workExampleLabel: "Work Application",
      filters: {
        all: "All",
        "automation-testing": "Automation",
        "api-testing": "API",
        "performance-testing": "Performance",
        programming: "Programming",
        "web-backend": "Web & Backend",
        database: "Database",
        workflow: "Workflow",
      },
    },
    softSkills: {
      chapterNumber: "SOFT SKILLS",
      sectionName: "Professional Competencies",
      period: "Way of Working",
      eyebrow: "Section 03 — Soft Skills",
      heading: "Collaboration, Analysis & Quality Communication",
      speech:
        "Technical skills work best alongside analytical thinking, clear bug reporting, and active collaboration with developers and business teams.",
      exampleLabel: "Real-World Example",
    },
    certifications: {
      chapterNumber: "CERTIFICATES",
      sectionName: "Credentials & Training",
      periodUnit: "Credentials",
      eyebrow: "Section 04 — Certifications & Credentials",
      heading: "Professional Certifications & Continuous Learning",
      speech:
        "Here are my existing certifications and training credentials supporting QA engineering, test automation, software development, and professional readiness. Click any certificate image to enlarge.",
      allFilter: "All Credentials",
      categories: {
        qa: "QA & Testing",
        automation: "Automation",
        development: "Development",
        other: "Other",
      },
      zoom: "Zoom",
      verify: "Verify",
    },
    cover: {
      title: "My Career Journey",
      quote: "“From Learning Foundations to Engineering Quality.”",
      startBtn: "Start Reading Chapter 01",
    },
    chapter: {
      projectsInChapter: "Projects Covered in This Chapter",
      flipHint: "Turn the page to continue the story",
      takeaways: "Key Takeaways Carried Forward",
      openContactBtn: "Open Contact Page",
    },
    experience: {
      responsibilities: "Core Responsibilities",
      tools: "Tools & Technologies",
      keyLearning: "Key Learning",
    },
    showcase: {
      responsibilities: "My QA Contribution & Responsibilities",
      modules: "Modules & Scope Tested",
      positiveCase: "Positive Test Cases",
      negativeCase: "Negative Test Cases",
      tools: "Tools & Technologies Used",
      verifiedResults: "Verified Testing Results",
      defectManagement: "Defect Tracking:",
      learning: "Professional Learning",
      livePreview: "Live Preview",
      openNewTab: "Open in New Tab",
      zoom: "Zoom",
      publicFeatures: "Public App Features",
      developerLabel: "Developer",
      publicWebsiteLabel: "Public Company Website",
      publicPreviewHint:
        "Click Live Preview to open an interactive window preview, or click Open Website to visit in a new tab.",
      confidentialTitle: "Generic Process Diagram · QA & Data Engineering",
      confidentialSub: "Conceptual illustration without internal data or system screenshots",
      genericFlowTitle: "Generic Data Validation Pipeline (Source-to-Target)",
      stageLabel: "STAGE",
      pillars: [
        { title: "Database Layer", desc: "Relational table & schema reconciliation" },
        { title: "API & Backend", desc: "Service integration & response checks" },
        { title: "Data Validation", desc: "Null, duplicate & source-to-target SQL" },
        { title: "Software Testing", desc: "Functional, integration, performance & security" },
      ],
      pipeline: [
        { step: "01", label: "Source Systems", sub: "Operational Data" },
        { step: "02", label: "ETL Pipeline", sub: "Extract · Transform" },
        { step: "03", label: "SQL Validation", sub: "QA Reconciliation" },
        { step: "04", label: "Verified ODS", sub: "Ready Data Store" },
      ],
    },
    contact: {
      chapterNumber: "CONTACT",
      sectionName: "Correspondence & Collaboration",
      period: "Get in Touch",
      eyebrow: "Closing Page — Contact",
      heading: "Let's Talk About Product Quality",
      description:
        "Open to professional opportunities, discussions on Software Quality Assurance, Test Automation, and engineering team collaboration.",
      speech: "Let's Connect!",
      copied: "Copied",
      copyEmail: "Copy email address",
      linkedinSub: "Professional Profile",
      githubSub: "QA Repositories",
      nameLabel: "Full Name",
      namePlaceholder: "Your Name",
      emailLabel: "Email Address",
      emailPlaceholder: "name@company.com",
      messageLabel: "Message",
      messagePlaceholder: "Write your message or discussion topic...",
      sendBtn: "Send via Email",
      sentHint: "Your email app has been opened with your drafted message.",
      closingNote: "“Thank you for reading The Journey — see you in our next collaboration!”",
    },
    lightbox: {
      sanitizedHeader: "Sanitized Visual Documentation",
      closeLabel: "Close image preview",
    },
    loading: {
      openingBook: "Opening Portfolio Book...",
    },
  },

  zh: {
    nav: {
      hero: "首页",
      about: "关于",
      skills: "技能",
      certifications: "证书",
      experience: "经历",
      projects: "项目",
      contact: "联系",
      toc: "目录",
      fullscreen: "全屏",
      exitFullscreen: "退出",
      downloadCv: "下载简历",
      backToHome: "返回首页",
      languageLabel: "选择语言",
    },
    pagination: {
      prev: "上一页",
      next: "下一页",
      page: "第",
      pageShort: "页",
      hint: "支持触屏滑动、点击翻页按钮或使用键盘 ← → 方向键",
    },
    toc: {
      title: "作品集目录",
      subtitle: "点击任意章节快速跳转",
      close: "关闭目录",
    },
    bgm: {
      play: "播放",
      pause: "暂停",
      resume: "继续",
      stop: "停止",
      nowPlaying: "正在播放",
      paused: "已暂停",
      stopped: "已停止",
      muted: "已静音",
      autoReady: "自动播放就绪 · 点击页面/播放",
      trackTitle: "The Journey — 主题背景音乐",
      chapters: {
        opening: "开篇",
        about: "关于我",
        education: "教育背景",
        skills: "技术技能",
        experience: "工作经历",
        projects: "项目展示",
        certificates: "专业证书",
        contact: "联系我",
      },
    },
    hero: {
      chapterNumber: "首页",
      period: "精选画册版",
      prologueBadge: "职业序章",
      tagline: "“每一段经历都有故事，每一个项目都留下印记。”",
      exploreBtn: "探索我的职业旅程",
      openToWork: "开放职业机会",
      idHintTitle: "拖拽旋转 3D 身份卡",
      idHintBody: "轻拉卡片体验弹簧物理效果",
    },
    about: {
      chapterNumber: "关于我",
      sectionName: "个人简介与教育",
      period: "背景简介",
      eyebrow: "第 01 节 — 关于我",
      heading: "专业背景与质量工程基础",
      speech: "信息系统专业根基！",
      educationBadge: "教育经历",
      graduated: "毕业年份",
      expertiseTitle: "核心专长",
      interestsTitle: "专业兴趣方向",
    },
    hardSkills: {
      chapterNumber: "技术技能",
      sectionName: "QA 工具与开发技术栈",
      period: "技术栈",
      eyebrow: "第 02 节 — 硬技能",
      heading: "自动化测试、接口性能与全栈开发能力",
      speech:
        "以下每项技术均来自真实工作与项目实践——涵盖 Playwright、Postman、JMeter、SQL，以及 React.js、Vue.js、Spring Boot 与 Node.js。",
      workExampleLabel: "工作实践应用",
      filters: {
        all: "全部",
        "automation-testing": "自动化测试",
        "api-testing": "接口测试",
        "performance-testing": "性能测试",
        programming: "编程语言",
        "web-backend": "前后端开发",
        database: "数据库",
        workflow: "协作流程",
      },
    },
    softSkills: {
      chapterNumber: "软技能",
      sectionName: "职业素养与协作",
      period: "工作方式",
      eyebrow: "第 03 节 — 软技能",
      heading: "分析思维、沟通与跨团队协作",
      speech: "扎实的技术能力需要分析思维、清晰的缺陷报告以及与开发和业务团队的高效协作共同支撑。",
      exampleLabel: "实际工作示例",
    },
    certifications: {
      chapterNumber: "专业证书",
      sectionName: "资质与持续学习",
      periodUnit: "项证书",
      eyebrow: "第 04 节 — 专业认证与证书",
      heading: "专业认证与持续学习记录",
      speech: "以下保留了我全部已获得的 QA 测试、自动化、开发及专业能力认证。点击证书图标可放大查看。",
      allFilter: "全部证书",
      categories: {
        qa: "QA 与测试",
        automation: "自动化",
        development: "软件开发",
        other: "其他",
      },
      zoom: "放大查看",
      verify: "验证链接",
    },
    cover: {
      title: "我的职业成长故事",
      quote: "“从夯实学习基础，到守护产品质量。”",
      startBtn: "开始阅读第一章",
    },
    chapter: {
      projectsInChapter: "本章涵盖项目",
      flipHint: "翻至下一页继续阅读",
      takeaways: "核心收获与沉淀",
      openContactBtn: "前往联系页面",
    },
    experience: {
      responsibilities: "核心职责",
      tools: "使用工具与技术",
      keyLearning: "关键收获",
    },
    showcase: {
      responsibilities: "我的 QA 贡献与职责",
      modules: "已测试模块与范围",
      positiveCase: "正向测试用例",
      negativeCase: "负向测试用例",
      tools: "使用的工具与技术",
      verifiedResults: "可验证的测试结果",
      defectManagement: "缺陷管理方式：",
      learning: "专业收获",
      livePreview: "实时预览",
      openNewTab: "新标签页打开",
      zoom: "放大",
      publicFeatures: "公开应用功能",
      developerLabel: "开发者",
      publicWebsiteLabel: "企业官方网站",
      publicPreviewHint: "点击“实时预览”在弹窗中查看官网，或点击“打开网站”在新标签页访问。",
      confidentialTitle: "通用流程架构图 · QA 与数据工程",
      confidentialSub: "概念流程示意，不包含任何内部数据或系统截图",
      genericFlowTitle: "通用数据校验流程（Source-to-Target）",
      stageLabel: "阶段",
      pillars: [
        { title: "数据库层", desc: "关系型表结构与数据对账校验" },
        { title: "API 与后端", desc: "服务集成与响应契约验证" },
        { title: "数据校验", desc: "空值、重复项与源到目标 SQL 核对" },
        { title: "软件测试", desc: "功能、集成、性能与安全测试" },
      ],
      pipeline: [
        { step: "01", label: "源业务系统", sub: "运营数据源" },
        { step: "02", label: "ETL 管道", sub: "抽取与转换" },
        { step: "03", label: "SQL 校验", sub: "QA 数据核对" },
        { step: "04", label: "ODS 数据仓", sub: "可靠数据存储" },
      ],
    },
    contact: {
      chapterNumber: "联系我",
      sectionName: "交流与合作",
      period: "欢迎联系",
      eyebrow: "终章 — 联系方式",
      heading: "一起探讨如何打造更可靠的产品质量",
      description: "欢迎就软件质量保障（QA）、自动化测试或工程团队合作机会与我交流。",
      speech: "欢迎联系交流！",
      copied: "已复制",
      copyEmail: "复制邮箱地址",
      linkedinSub: "职业主页",
      githubSub: "QA 代码仓库",
      nameLabel: "姓名",
      namePlaceholder: "您的姓名",
      emailLabel: "电子邮箱",
      emailPlaceholder: "name@company.com",
      messageLabel: "留言内容",
      messagePlaceholder: "请输入您想交流的话题或合作意向...",
      sendBtn: "通过邮件发送",
      sentHint: "已打开您的邮件客户端并预填邮件内容。",
      closingNote: "“感谢阅读《The Journey》——期待下一次精彩合作！”",
    },
    lightbox: {
      sanitizedHeader: "脱敏可视化文档",
      closeLabel: "关闭图片预览",
    },
    loading: {
      openingBook: "正在打开作品集画册...",
    },
  },

  ja: {
    nav: {
      hero: "ホーム",
      about: "自己紹介",
      skills: "スキル",
      certifications: "資格",
      experience: "経歴",
      projects: "実績",
      contact: "連絡先",
      toc: "目次",
      fullscreen: "全画面",
      exitFullscreen: "終了",
      downloadCv: "履歴書DL",
      backToHome: "ホームへ戻る",
      languageLabel: "言語を選択",
    },
    pagination: {
      prev: "前へ",
      next: "次へ",
      page: "ページ",
      pageShort: "P.",
      hint: "スワイプ、ナビゲーションボタン、または ← → キーでページをめくれます",
    },
    toc: {
      title: "ブック目次",
      subtitle: "読みたいセクションや章へ直接移動できます",
      close: "目次を閉じる",
    },
    bgm: {
      play: "再生",
      pause: "一時停止",
      resume: "再開",
      stop: "停止",
      nowPlaying: "再生中",
      paused: "一時停止中",
      stopped: "停止中",
      muted: "ミュート",
      autoReady: "自動再生準備完了・画面クリック/再生",
      trackTitle: "The Journey — メインテーマ",
      chapters: {
        opening: "オープニング",
        about: "自己紹介",
        education: "学歴",
        skills: "技術スキル",
        experience: "職務経歴",
        projects: "プロジェクト",
        certificates: "資格・認定",
        contact: "お問い合わせ",
      },
    },
    hero: {
      chapterNumber: "ホーム",
      period: "エディトリアル版",
      prologueBadge: "キャリア・プロローグ",
      tagline: "「すべての経験に物語があり、すべてのプロジェクトが足跡を残す。」",
      exploreBtn: "キャリアの旅を見る",
      openToWork: "新しい機会を歓迎中",
      idHintTitle: "3D IDカードをドラッグ＆回転",
      idHintBody: "引っ張ってスプリング動作を体験",
    },
    about: {
      chapterNumber: "自己紹介",
      sectionName: "プロフィール・学歴",
      period: "バックグラウンド",
      eyebrow: "セクション 01 — 自己紹介",
      heading: "プロフェッショナルの背景と品質の礎",
      speech: "情報システムの基礎！",
      educationBadge: "学歴",
      graduated: "卒業",
      expertiseTitle: "専門領域",
      interestsTitle: "関心領域",
    },
    hardSkills: {
      chapterNumber: "技術スキル",
      sectionName: "QA・開発技術スタック",
      period: "技術スタック",
      eyebrow: "セクション 02 — ハードスキル",
      heading: "テスト自動化・API・性能試験・開発技術",
      speech:
        "ここに掲載している技術はすべて実務や開発で活用してきたものです。Playwright、Postman、JMeter、SQLからReact.js、Vue.js、Spring Boot、Node.jsまで対応しています。",
      workExampleLabel: "実務での活用例",
      filters: {
        all: "すべて",
        "automation-testing": "自動化",
        "api-testing": "API",
        "performance-testing": "性能試験",
        programming: "言語",
        "web-backend": "Web・開発",
        database: "DB",
        workflow: "開発フロー",
      },
    },
    softSkills: {
      chapterNumber: "ソフトスキル",
      sectionName: "ビジネススキル",
      period: "ワークスタイル",
      eyebrow: "セクション 03 — ソフトスキル",
      heading: "分析力・コミュニケーション・チーム協業",
      speech: "技術力に加えて、論理的な分析力、分かりやすいバグ報告、開発・ビジネスチームとの密な連携を大切にしています。",
      exampleLabel: "実務での実践例",
    },
    certifications: {
      chapterNumber: "資格・認定",
      sectionName: "認定資格・トレーニング",
      periodUnit: "件の資格",
      eyebrow: "セクション 04 — 資格・認定",
      heading: "保有資格と継続的な学習記録",
      speech: "QAテスト、自動化、ソフトウェア開発および専門知識の裏付けとなる保有資格一覧です。画像をクリックすると拡大できます。",
      allFilter: "すべての資格",
      categories: {
        qa: "QA・テスト",
        automation: "自動化",
        development: "開発",
        other: "その他",
      },
      zoom: "拡大",
      verify: "認証を確認",
    },
    cover: {
      title: "キャリアストーリーブック",
      quote: "「学びの土台から、確かな品質づくりへ。」",
      startBtn: "第01章を読み始める",
    },
    chapter: {
      projectsInChapter: "本章で紹介するプロジェクト",
      flipHint: "ページをめくって続きを読む",
      takeaways: "次へ活かした主な学び",
      openContactBtn: "お問い合わせページへ",
    },
    experience: {
      responsibilities: "主な担当業務",
      tools: "使用ツール・技術",
      keyLearning: "重要な学び",
    },
    showcase: {
      responsibilities: "私のQA貢献・担当領域",
      modules: "テスト対象モジュール・範囲",
      positiveCase: "正常系テストケース",
      negativeCase: "異常系テストケース",
      tools: "使用ツールと役割",
      verifiedResults: "検証済みの成果",
      defectManagement: "不具合管理：",
      learning: "プロフェッショナルの学び",
      livePreview: "ライブプレビュー",
      openNewTab: "新しいタブで開く",
      zoom: "拡大",
      publicFeatures: "公開アプリの主な機能",
      developerLabel: "提供元",
      publicWebsiteLabel: "企業公式ウェブサイト",
      publicPreviewHint: "「ライブプレビュー」でモーダル表示、またはボタンから新しいタブで公式サイトを開けます。",
      confidentialTitle: "汎用プロセス図・QA＆データエンジニアリング",
      confidentialSub: "社内データや画面を含まない概念的なアーキテクチャ図",
      genericFlowTitle: "汎用データ検証フロー（Source-to-Target）",
      stageLabel: "工程",
      pillars: [
        { title: "DBレイヤー", desc: "リレーショナルテーブルと整合性の照合" },
        { title: "API・バックエンド", desc: "サービス連携とレスポンス仕様検証" },
        { title: "データ検証", desc: "Null・重複チェックとSQLソース照合" },
        { title: "ソフトウェアテスト", desc: "機能・結合・性能・セキュリティ試験" },
      ],
      pipeline: [
        { step: "01", label: "ソースシステム", sub: "業務データ" },
        { step: "02", label: "ETL処理", sub: "抽出・変換" },
        { step: "03", label: "SQL検証", sub: "QA照合チェック" },
        { step: "04", label: "検証済みODS", sub: "高品質データ基盤" },
      ],
    },
    contact: {
      chapterNumber: "連絡先",
      sectionName: "お問い合わせ・協業",
      period: "ご連絡",
      eyebrow: "最終ページ — お問い合わせ",
      heading: "プロダクト品質についてお話ししましょう",
      description: "ソフトウェアQA、テスト自動化、エンジニアリングチームでの協業や新しい機会についてお気軽にご連絡ください。",
      speech: "お気軽にご連絡ください！",
      copied: "コピー完了",
      copyEmail: "メールアドレスをコピー",
      linkedinSub: "プロフィール",
      githubSub: "QAリポジトリ",
      nameLabel: "お名前",
      namePlaceholder: "お名前をご入力ください",
      emailLabel: "メールアドレス",
      emailPlaceholder: "name@company.com",
      messageLabel: "メッセージ",
      messagePlaceholder: "ご相談内容やメッセージをご記入ください...",
      sendBtn: "メールで送信",
      sentHint: "メールアプリが下書き状態で開かれました。",
      closingNote: "「The Journeyをお読みいただきありがとうございます。次の協業でお会いしましょう！」",
    },
    lightbox: {
      sanitizedHeader: "サニタイズ済みビジュアル資料",
      closeLabel: "画像プレビューを閉じる",
    },
    loading: {
      openingBook: "ポートフォリオブックを開いています...",
    },
  },

  ko: {
    nav: {
      hero: "홈",
      about: "소개",
      skills: "기술",
      certifications: "자격증",
      experience: "경력",
      projects: "프로젝트",
      contact: "연락처",
      toc: "목차",
      fullscreen: "전체화면",
      exitFullscreen: "나가기",
      downloadCv: "이력서",
      backToHome: "홈으로 돌아가기",
      languageLabel: "언어 선택",
    },
    pagination: {
      prev: "이전",
      next: "다음",
      page: "페이지",
      pageShort: "P.",
      hint: "터치 스와이프, 버튼 클릭 또는 키보드 ← → 키로 페이지를 넘길 수 있습니다",
    },
    toc: {
      title: "포트폴리오 목차",
      subtitle: "원하는 섹션이나 챕터로 바로 이동하세요",
      close: "목차 닫기",
    },
    bgm: {
      play: "재생",
      pause: "일시정지",
      resume: "이어듣기",
      stop: "정지",
      nowPlaying: "재생 중",
      paused: "일시정지",
      stopped: "정지됨",
      muted: "음소거",
      autoReady: "자동 재생 대기 · 화면 클릭/재생",
      trackTitle: "The Journey — 메인 테마",
      chapters: {
        opening: "오프닝",
        about: "소개",
        education: "학력",
        skills: "하드 스킬",
        experience: "경력",
        projects: "프로젝트",
        certificates: "자격증",
        contact: "연락처",
      },
    },
    hero: {
      chapterNumber: "홈",
      period: "에디토리얼 에디션",
      prologueBadge: "커리어 프롤로그",
      tagline: "“모든 경험에는 이야기가 있고, 모든 프로젝트는 흔적을 남깁니다.”",
      exploreBtn: "커리어 여정 살펴보기",
      openToWork: "새로운 기회 열려 있음",
      idHintTitle: "3D ID 카드 드래그 & 회전",
      idHintBody: "카드를 당겨 스프링 인터랙션을 체험해 보세요",
    },
    about: {
      chapterNumber: "자기소개",
      sectionName: "프로필 및 학력",
      period: "배경",
      eyebrow: "섹션 01 — 자기소개",
      heading: "전문 배경과 품질 엔지니어링의 토대",
      speech: "정보시스템 전공 기반!",
      educationBadge: "학력 사항",
      graduated: "졸업",
      expertiseTitle: "전문 분야",
      interestsTitle: "관심 분야",
    },
    hardSkills: {
      chapterNumber: "하드 스킬",
      sectionName: "QA 및 개발 기술 스택",
      period: "기술 스택",
      eyebrow: "섹션 02 — 하드 스킬",
      heading: "테스트 자동화·API·성능·개발 기술 스택",
      speech:
        "아래 기술들은 실제 테스트와 개발 경험에서 직접 활용했습니다. Playwright, Postman, JMeter, SQL부터 React.js, Vue.js, Spring Boot, Node.js까지 다룹니다.",
      workExampleLabel: "실무 적용 사례",
      filters: {
        all: "전체",
        "automation-testing": "자동화",
        "api-testing": "API",
        "performance-testing": "성능",
        programming: "프로그래밍",
        "web-backend": "웹·백엔드",
        database: "DB",
        workflow: "협업",
      },
    },
    softSkills: {
      chapterNumber: "소프트 스킬",
      sectionName: "직무 역량",
      period: "일하는 방식",
      eyebrow: "섹션 03 — 소프트 스킬",
      heading: "분석력, 커뮤니케이션 및 팀 협업",
      speech: "기술 역량과 함께 분석적 사고, 명확한 버그 리포트 작성, 개발·비즈니스 팀과의 긴밀한 협업을 중요하게 생각합니다.",
      exampleLabel: "실무 적용 예시",
    },
    certifications: {
      chapterNumber: "자격증",
      sectionName: "자격 및 수료 내역",
      periodUnit: "개 자격",
      eyebrow: "섹션 04 — 자격증 및 수료",
      heading: "전문 자격증 및 지속적 학습 기록",
      speech: "QA, 테스트 자동화, 개발 및 직무 전문성을 위해 취득한 기존 자격증 전체 목록입니다. 이미지를 클릭하면 크게 볼 수 있습니다.",
      allFilter: "전체 자격증",
      categories: {
        qa: "QA·테스팅",
        automation: "자동화",
        development: "개발",
        other: "기타",
      },
      zoom: "확대",
      verify: "인증 확인",
    },
    cover: {
      title: "나의 커리어 여정",
      quote: "“배움의 기초에서 신뢰할 수 있는 품질 구축으로.”",
      startBtn: "01장 읽기 시작",
    },
    chapter: {
      projectsInChapter: "이 챕터에 포함된 프로젝트",
      flipHint: "페이지를 넘겨 다음 이야기를 확인하세요",
      takeaways: "다음 단계로 이어진 핵심 배움",
      openContactBtn: "연락처 페이지 열기",
    },
    experience: {
      responsibilities: "주요 담당 업무",
      tools: "사용 도구 및 기술",
      keyLearning: "핵심 배움",
    },
    showcase: {
      responsibilities: "나의 QA 기여 및 담당 업무",
      modules: "테스트한 모듈 및 범위",
      positiveCase: "정상 테스트 케이스",
      negativeCase: "예외 테스트 케이스",
      tools: "사용한 도구 및 역할",
      verifiedResults: "검증된 테스트 결과",
      defectManagement: "결함 관리:",
      learning: "전문적 배움",
      livePreview: "라이브 미리보기",
      openNewTab: "새 탭에서 열기",
      zoom: "확대",
      publicFeatures: "공개 앱 주요 기능",
      developerLabel: "개발사",
      publicWebsiteLabel: "기업 공식 웹사이트",
      publicPreviewHint: "‘라이브 미리보기’로 팝업 창에서 확인하거나 버튼으로 새 탭에서 웹사이트를 열 수 있습니다.",
      confidentialTitle: "일반 프로세스 다이어그램 · QA & 데이터 엔지니어링",
      confidentialSub: "내부 데이터나 시스템 화면이 없는 개념 아키텍처 다이어그램",
      genericFlowTitle: "일반 데이터 검증 파이프라인 (Source-to-Target)",
      stageLabel: "단계",
      pillars: [
        { title: "데이터베이스 계층", desc: "관계형 테이블 및 스키마 대조 검증" },
        { title: "API & 백엔드", desc: "서비스 연동 및 응답 계약 검증" },
        { title: "데이터 검증", desc: "Null·중복 점검 및 소스-타겟 SQL 검증" },
        { title: "소프트웨어 테스트", desc: "기능·통합·성능·보안 테스트" },
      ],
      pipeline: [
        { step: "01", label: "소스 시스템", sub: "운영 데이터" },
        { step: "02", label: "ETL 파이프라인", sub: "추출·변환" },
        { step: "03", label: "SQL 검증", sub: "QA 데이터 대조" },
        { step: "04", label: "검증된 ODS", sub: "신뢰 데이터 저장소" },
      ],
    },
    contact: {
      chapterNumber: "연락처",
      sectionName: "문의 및 협업",
      period: "연락하기",
      eyebrow: "마무리 페이지 — 연락처",
      heading: "제품 품질에 대해 함께 이야기해요",
      description: "소프트웨어 QA, 테스트 자동화, 엔지니어링 팀 협업 및 새로운 기회에 열려 있습니다.",
      speech: "편하게 연락 주세요!",
      copied: "복사됨",
      copyEmail: "이메일 주소 복사",
      linkedinSub: "전문 프로필",
      githubSub: "QA 저장소",
      nameLabel: "이름",
      namePlaceholder: "성함을 입력하세요",
      emailLabel: "이메일 주소",
      emailPlaceholder: "name@company.com",
      messageLabel: "메시지",
      messagePlaceholder: "문의 내용이나 협업 주제를 입력해 주세요...",
      sendBtn: "이메일로 보내기",
      sentHint: "작성된 내용으로 이메일 앱이 열렸습니다.",
      closingNote: "“The Journey를 읽어 주셔서 감사합니다 — 다음 협업에서 만나요!”",
    },
    lightbox: {
      sanitizedHeader: "민감 정보 제거 시각 자료",
      closeLabel: "이미지 미리보기 닫기",
    },
    loading: {
      openingBook: "포트폴리오 북을 여는 중...",
    },
  },
};
