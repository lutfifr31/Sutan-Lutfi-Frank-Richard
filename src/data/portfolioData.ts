import type {
  ArsenalGroup,
  CertificationItem,
  DarkShowcaseCard,
  EducationItem,
  ProjectFilter,
  ProjectItem,
  ServiceItem,
} from '../types/portfolio';

export const UI_COPY = {
  en: {
    nav: {
      home: 'HOME',
      about: 'ABOUT',
      projects: 'PROJECTS',
      credentials: 'CREDENTIALS',
      contact: 'CONTACT',
      startProject: 'START A PROJECT',
    },
    hero: {
      topLeft: 'INDEX 001 // PORTFOLIO & ENGINEERING ARCHIVE',
      topMid: "06°12'S 106°49'E — SUDIRMAN, SOUTH JAKARTA",
      eyebrow: 'INFORMATICS ENGINEER & CREATIVE TECHNOLOGIST — JAKARTA, ID',
      subRight: 'SWISS EDITORIAL × DETERMINISTIC AI',
      dotHint: 'MOVE CURSOR OR TOUCH ACROSS DOT MATRIX TO DISPLACE',
      dotHeadlinePre: 'AN ENGINEER WHO ',
      dotHeadlineAccent: 'BUILDS',
      dotHeadlinePost: ' WHAT HE DESIGNS',
      dotBioLeft:
        'Informatics engineer and builder. Crafting deterministic AI, computer vision systems, and full-stack web architectures in real code.',
      dotBioRight:
        "Based in Jakarta / Bogor, ID. Universitas Cakrawala CS '30.",
      scrollCue: 'SCROLL',
      dragHint: 'CLICK CARD TO INSPECT CASE STUDY — DRAG OR SCROLL',
      meta: [
        { label: 'BASED IN', value: 'JAKARTA / BOGOR, ID' },
        { label: 'UNIVERSITY', value: 'UNIVERSITAS CAKRAWALA — ID 26110300033' },
        { label: 'GITHUB', value: '@LUTFIFR31' },
        { label: 'STATUS', value: 'OPEN FOR 2027 INTERNSHIPS & FREELANCE' },
      ],
    },
    about: {
      headerLeft: '01 // CORE DISCIPLINES & ENGINEERING CAPABILITIES',
      headerRight: 'SUTAN LUTFI FRANK RICHARD — SEMESTER 1 CS @ CAKRAWALA',
      bioLead:
        '1st-semester Computer Science (Ilmu Komputer) undergraduate at Universitas Cakrawala (Faculty of AI & Computer Science) building deterministic AI systems, computer vision prototypes, and full-stack web products.',
      bioSub:
        'Targeting 2027 Software Engineering & AI internships (Google STEP, Google Cloud Customer Solutions, Google Summer of Code, Samsung R&D) alongside high-craft freelance web & brand design commissions.',
    },
    projects: {
      headerLeft: '02 // SELECTED ENGINEERING & DESIGN WORKS (08)',
      headerRight: 'CLICK ANY ARTIFACT FOR FULL CASE STUDY ↗',
      inspectCta: 'INSPECT CASE STUDY ↗',
      filters: [
        { key: 'ALL' as ProjectFilter, label: 'ALL (08)' },
        { key: 'AI / CV' as ProjectFilter, label: 'AI / CV' },
        { key: 'WEB / FULL-STACK' as ProjectFilter, label: 'WEB / FULL-STACK' },
        { key: 'SYSTEMS / CLI' as ProjectFilter, label: 'SYSTEMS / CLI' },
      ],
    },
    darkLab: {
      headerLeft: '03 // EXPERIMENTAL LAB — THREE ENGINEERING PILLARS',
      leftEyebrow: 'ENGINEERING PHILOSOPHY',
      leftTitle: 'DETERMINISTIC LOGIC & TACTILE FORM',
      leftBody:
        'Combining rigorous computer science fundamentals at Universitas Cakrawala with rapid prototyping, verifiable Python pipelines, and expressive 3D web craft.',
      rightEyebrow: 'SYSTEMS & VISION // @LUTFIFR31',
      rightTitle: 'BUILT FOR REAL-WORLD DEPLOYMENT',
      rightBody:
        'From neighborhood gotong royong computer vision apps to relational SQL hospitality systems and custom SVG game engines—engineered with precision.',
    },
    credentials: {
      headerLeft: '04 // EDUCATION, CREDENTIALS & TECHNICAL ARSENAL',
      headerRight: 'ACADEMIC RECORD & VERIFIED CERTIFICATIONS',
      eduTitle: 'EDUCATION TIMELINE',
      certTitle: 'PROGRAMS & VERIFIED CERTIFICATES',
      arsenalTitle: 'TECHNICAL ARSENAL MATRIX',
    },
    contact: {
      headerLeft: '05 // INITIATE COLLABORATION & INTERNSHIP INQUIRIES',
      headerRight: 'TARGETING 2027 SWE / AI INTERNSHIPS & FREELANCE',
      ctaTitle: "LET'S BUILD TOGETHER",
      ctaSub:
        'Open for 2027 Software Engineering & AI internships (Google STEP, GSoC, Samsung R&D) as well as bespoke full-stack web, UI/UX, and creative coding commissions.',
      copyBtn: 'COPY @LUTFIFR31',
      copiedBtn: 'COPIED TO CLIPBOARD',
      startBtn: 'OPEN COLLABORATION BRIEF ↗',
      footerNote: 'SWISS BRUTALIST ENGINEERING PORTFOLIO',
    },
    modal: {
      role: 'ROLE & CONTEXT',
      stack: 'TECHNOLOGY STACK',
      arch: 'ARCHITECTURE & IMPLEMENTATION',
      highlights: 'KEY DELIVERABLES',
      repoBtn: 'VIEW ON GITHUB (@LUTFIFR31) ↗',
      closeBtn: 'CLOSE CASE STUDY',
    },
  },
  id: {
    nav: {
      home: 'BERANDA',
      about: 'TENTANG',
      projects: 'PROYEK',
      credentials: 'KREDENSIAL',
      contact: 'KONTAK',
      startProject: 'MULAI PROYEK',
    },
    hero: {
      topLeft: 'INDEKS 001 // PORTOFOLIO & ARSIP REKAYASA',
      topMid: "06°12'S 106°49'E — SUDIRMAN, JAKARTA SELATAN",
      eyebrow: 'INFORMATICS ENGINEER & CREATIVE TECHNOLOGIST — JAKARTA, ID',
      subRight: 'EDITORIAL SWISS × AI DETERMINISTIK',
      dotHint: 'GERAKKAN KURSOR ATAU SENTUH MATRIKS TITIK',
      dotHeadlinePre: 'ENGINEER YANG ',
      dotHeadlineAccent: 'MEMBANGUN',
      dotHeadlinePost: ' APA YANG IA RANCANG',
      dotBioLeft:
        'Mahasiswa Ilmu Komputer dan developer. Merancang AI deterministik, sistem computer vision, dan arsitektur web full-stack dalam kode nyata.',
      dotBioRight:
        "Berbasis di Jakarta / Bogor, ID. Universitas Cakrawala CS '30.",
      scrollCue: 'GULIR',
      dragHint: 'KLIK KARTU UNTUK STUDI KASUS — GESER ATAU SCROLL',
      meta: [
        { label: 'DOMISILI', value: 'JAKARTA / BOGOR, ID' },
        { label: 'UNIVERSITAS', value: 'UNIVERSITAS CAKRAWALA — ID 26110300033' },
        { label: 'GITHUB', value: '@LUTFIFR31' },
        { label: 'STATUS', value: 'TERBUKA UNTUK MAGANG 2027 & FREELANCE' },
      ],
    },
    about: {
      headerLeft: '01 // DISIPLIN UTAMA & KAPABILITAS REKAYASA',
      headerRight: 'SUTAN LUTFI FRANK RICHARD — SEMESTER 1 ILMU KOMPUTER',
      bioLead:
        'Mahasiswa S1 Ilmu Komputer semester 1 di Universitas Cakrawala (Fakultas AI & Ilmu Komputer) yang membangun sistem AI deterministik, prototipe computer vision, dan produk web full-stack.',
      bioSub:
        'Menargetkan magang Software Engineering & AI 2027 (Google STEP, Google Cloud Customer Solutions, Google Summer of Code, Samsung R&D) serta proyek freelance web & desain identitas.',
    },
    projects: {
      headerLeft: '02 // KARYA REKAYASA & DESAIN PILIHAN (08)',
      headerRight: 'KLIK KARTU PROYEK UNTUK STUDI KASUS LENGKAP ↗',
      inspectCta: 'LIHAT STUDI KASUS ↗',
      filters: [
        { key: 'ALL' as ProjectFilter, label: 'SEMUA (08)' },
        { key: 'AI / CV' as ProjectFilter, label: 'AI / CV' },
        { key: 'WEB / FULL-STACK' as ProjectFilter, label: 'WEB / FULL-STACK' },
        { key: 'SYSTEMS / CLI' as ProjectFilter, label: 'SISTEM / CLI' },
      ],
    },
    darkLab: {
      headerLeft: '03 // LABORATORIUM EKSPERIMENTAL — TIGA PILAR REKAYASA',
      leftEyebrow: 'FILOSOFI REKAYASA',
      leftTitle: 'LOGIKA DETERMINISTIK & BENTUK TAKTIL',
      leftBody:
        'Memadukan fondasi ilmu komputer di Universitas Cakrawala dengan prototipe cepat, pipeline Python terverifikasi, dan eksplorasi web 3D interaktif.',
      rightEyebrow: 'SISTEM & VISI // @LUTFIFR31',
      rightTitle: 'DIRANCANG UNTUK IMPLEMENTASI NYATA',
      rightBody:
        'Mulai dari aplikasi computer vision gotong royong warga hingga sistem reservasi SQL relasional dan mesin game SVG—dibangun dengan presisi.',
    },
    credentials: {
      headerLeft: '04 // PENDIDIKAN, KREDENSIAL & SENJATA TEKNIS',
      headerRight: 'REKAM AKADEMIK & SERTIFIKASI TERVERIFIKASI',
      eduTitle: 'LINIMASA PENDIDIKAN',
      certTitle: 'PROGRAM & SERTIFIKAT TERVERIFIKASI',
      arsenalTitle: 'MATRIKS SENJATA TEKNIS',
    },
    contact: {
      headerLeft: '05 // KOLABORASI & PELUANG MAGANG 2027',
      headerRight: 'MENARGETKAN MAGANG SWE / AI 2027 & FREELANCE',
      ctaTitle: 'MARI BERKOLABORASI',
      ctaSub:
        'Terbuka untuk peluang magang Software Engineering & AI 2027 (Google STEP, GSoC, Samsung R&D) serta proyek web full-stack, UI/UX, dan creative coding.',
      copyBtn: 'SALIN @LUTFIFR31',
      copiedBtn: 'TERSALIN KE CLIPBOARD',
      startBtn: 'BUKA FORM KOLABORASI ↗',
      footerNote: 'PORTOFOLIO REKAYASA SWISS BRUTALIST',
    },
    modal: {
      role: 'PERAN & KONTEKS',
      stack: 'TEKNOLOGI YANG DIGUNAKAN',
      arch: 'ARSITEKTUR & IMPLEMENTASI',
      highlights: 'HASIL UTAMA',
      repoBtn: 'LIHAT DI GITHUB (@LUTFIFR31) ↗',
      closeBtn: 'TUTUP STUDI KASUS',
    },
  },
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    index: '01',
    artKey: 'srv-ai',
    title: 'AI & COMPUTER VISION',
    caption: {
      en: 'OpenCV, MediaPipe Gesture Tracking, Deterministic AI Verification & Python 3.14',
      id: 'OpenCV, Pelacakan Gestur MediaPipe, Verifikasi AI Deterministik & Python 3.14',
    },
    tag: 'CV / AI',
  },
  {
    index: '02',
    artKey: 'srv-web',
    title: 'FULL-STACK WEB DEV',
    caption: {
      en: 'React, Vite, Tailwind CSS, JavaScript ES6+, PostgreSQL & Supabase Systems',
      id: 'React, Vite, Tailwind CSS, JavaScript ES6+, Sistem PostgreSQL & Supabase',
    },
    tag: 'REACT / SQL',
  },
  {
    index: '03',
    artKey: 'srv-arch',
    title: 'SYSTEM ARCHITECTURE',
    caption: {
      en: 'PlantUML / PlantText Diagrams, Relational DB Modeling, Unit Testing & Git CLI',
      id: 'Diagram PlantUML / PlantText, Pemodelan DB Relasional, Unit Testing & Git CLI',
    },
    tag: 'UML / DB',
  },
  {
    index: '04',
    artKey: 'srv-ui',
    title: 'UI/UX & BRAND IDENTITY',
    caption: {
      en: 'Figma, Canva Pro, Custom SVG Systems, Logos, Banners & Editorial Layouts',
      id: 'Figma, Canva Pro, Sistem SVG Kustom, Logo, Banner & Tata Letak Editorial',
    },
    tag: 'FIGMA / SVG',
  },
  {
    index: '05',
    artKey: 'srv-3d',
    title: 'CREATIVE CODING & 3D',
    caption: {
      en: 'Three.js, Framer Motion, Interactive Prototypes & JSON Game Mechanics',
      id: 'Three.js, Framer Motion, Prototipe Interaktif & Mekanika Game JSON',
    },
    tag: 'WEBGL / 3D',
  },
  {
    index: '06',
    artKey: 'srv-auto',
    title: 'AUTOMATION & SCRAPING',
    caption: {
      en: 'Python Market Scrapers, CLI Billing Systems & Cloud Lab Deployments',
      id: 'Scraper Pasar Python, Sistem Penagihan CLI & Deployment Cloud Lab',
    },
    tag: 'CLI / CLOUD',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'bingo',
    artKey: 'bingo',
    index: '01',
    title: 'BINGO (ECO-ATTEND)',
    year: '2026',
    filterCategory: 'AI / CV',
    category: {
      en: 'AI & COMPUTER VISION / CIVIC TECH MVP',
      id: 'AI & COMPUTER VISION / CIVIC TECH MVP',
    },
    role: {
      en: 'Creator & Full-Stack CV Engineer',
      id: 'Kreator & Full-Stack CV Engineer',
    },
    stack: ['Vite', 'Tailwind CSS', 'MediaPipe', 'Computer Vision', 'JavaScript'],
    summary: {
      en: 'Smart waste-sorting and attendance web platform featuring custom 3D mascot BinBin, circular-economy conversion of plastic waste into paving blocks and fertilizer, and real-time MediaPipe hand-gesture photo capture.',
      id: 'Platform web pemilahan sampah pintar dan absensi warga dengan maskot 3D BinBin, konversi limbah plastik ekonomi sirkular menjadi paving block & pupuk, serta pengambilan foto gestur tangan MediaPipe real-time.',
    },
    architecture: {
      en: 'Pivoted for neighborhood gotong royong community deployment. Integrates browser-native MediaPipe hand-landmark tracking for touchless attendance verification alongside an interactive circular-economy calculator translating collected plastic mass into tangible paving block and organic fertilizer outputs.',
      id: 'Diadaptasi untuk penerapan komunitas gotong royong warga. Mengintegrasikan pelacakan landmark tangan MediaPipe di browser untuk verifikasi absensi tanpa sentuh serta kalkulator ekonomi sirkular interaktif yang mengonversi sampah plastik menjadi paving block dan pupuk organik.',
    },
    highlights: {
      en: [
        'Real-time MediaPipe hand-gesture trigger for hands-free attendance photo capture',
        'Custom 3D mascot BinBin guiding circular-economy waste sorting',
        'Plastic-to-paving-block & fertilizer conversion impact metrics',
      ],
      id: [
        'Pemicu gestur tangan MediaPipe real-time untuk foto absensi tanpa sentuh',
        'Maskot 3D kustom BinBin memandu pemilahan sampah ekonomi sirkular',
        'Metrik konversi limbah plastik menjadi paving block & pupuk organik',
      ],
    },
    repo: 'https://github.com/lutfifr31/bingo-eco-attend-mvp',
  },
  {
    id: 'momozzy',
    artKey: 'momozzy',
    index: '02',
    title: 'MOMOZZY PET CARE',
    year: '2026',
    filterCategory: 'WEB / FULL-STACK',
    category: {
      en: 'FULL-STACK WEB APP & BRAND IDENTITY',
      id: 'APLIKASI WEB FULL-STACK & IDENTITAS MEREK',
    },
    role: {
      en: 'Full-Stack Developer & Brand Designer',
      id: 'Full-Stack Developer & Desainer Merek',
    },
    stack: ['React', 'Tailwind CSS', 'PostgreSQL', 'SQL', 'Custom SVG'],
    summary: {
      en: 'Multi-page cat hotel & boarding web platform in Sudirman, South Jakarta inspired by Sutan’s three family cats (Mozzy, Momo, and Morry). Features custom SVG illustrations, booking UI, and normalized relational database modeling.',
      id: 'Platform web hotel & penitipan kucing multi-halaman di Sudirman, Jakarta Selatan yang terinspirasi oleh tiga kucing keluarga Sutan (Mozzy, Momo, dan Morry). Menampilkan ilustrasi SVG kustom, UI reservasi, dan pemodelan database relasional.',
    },
    architecture: {
      en: 'Built as a responsive multi-page React & Tailwind CSS hospitality experience backed by normalized relational SQL schemas (verified in DBeaver) modeling feline profiles, suite capacity tiers, grooming add-ons, and reservation schedules.',
      id: 'Dibangun sebagai pengalaman hospitalitas multi-halaman React & Tailwind CSS yang didukung skema SQL relasional ternormalisasi (diverifikasi di DBeaver) untuk profil kucing, kapasitas kamar, layanan grooming, dan jadwal reservasi.',
    },
    highlights: {
      en: [
        'Bespoke SVG brand illustrations inspired by Mozzy, Momo, and Morry',
        'Multi-step suite booking & feline care preference flow',
        'Normalized relational SQL schema designed for Sudirman operations',
      ],
      id: [
        'Ilustrasi merek SVG kustom terinspirasi dari Mozzy, Momo, dan Morry',
        'Alur pemesanan suite multi-langkah & preferensi perawatan kucing',
        'Skema SQL relasional ternormalisasi untuk operasional di Sudirman',
      ],
    },
    repo: 'https://github.com/lutfifr31/mozzy-pet-care',
  },
  {
    id: 'vericite',
    artKey: 'vericite',
    index: '03',
    title: 'VERICITE',
    year: 'NOV 2026',
    filterCategory: 'AI / CV',
    category: {
      en: 'DETERMINISTIC AI VERIFICATION ENGINE',
      id: 'MESIN VERIFIKASI AI DETERMINISTIK',
    },
    role: {
      en: 'AI Systems Engineer (SDF Coursework)',
      id: 'AI Systems Engineer (Software Development Fundamentals)',
    },
    stack: ['Python 3.14', 'Pytest', 'Deterministic NLP', 'GitHub Issues/PR'],
    summary: {
      en: 'Modular AI claim and citation verification engine built for the Software Development Fundamentals course, complete with unit testing suites and structured GitHub Issue & PR documentation.',
      id: 'Mesin verifikasi klaim dan sitasi AI modular yang dibangun untuk mata kuliah Software Development Fundamentals, dilengkapi rangkaian unit testing serta dokumentasi GitHub Issue & PR terstruktur.',
    },
    architecture: {
      en: 'Separates claim extraction, bibliographic source normalization, and deterministic verification scoring into cleanly decoupled Python 3.14 modules. Backed by automated unit tests and disciplined Git issue-to-PR workflows.',
      id: 'Memisahkan ekstraksi klaim, normalisasi sumber bibliografi, dan penilaian verifikasi deterministik ke dalam modul Python 3.14 yang terpisah rapi. Didukung unit test otomatis dan alur kerja Git issue-ke-PR yang disiplin.',
    },
    highlights: {
      en: [
        'Zero-hallucination deterministic citation cross-checking pipeline',
        'Comprehensive unit test coverage validating edge-case references',
        'Structured GitHub Issue tracking and Pull Request documentation',
      ],
      id: [
        'Pipeline pemeriksaan silang sitasi deterministik tanpa halusinasi',
        'Cakupan unit test komprehensif untuk validasi format referensi',
        'Pelacakan GitHub Issue terstruktur dan dokumentasi Pull Request',
      ],
    },
    repo: 'https://github.com/lutfifr31',
  },
  {
    id: 'lokerku',
    artKey: 'lokerku',
    index: '04',
    title: 'LOKERKU DIGITAL',
    year: 'OCT 2026',
    filterCategory: 'SYSTEMS / CLI',
    category: {
      en: 'PYTHON CLI SMART-LOCKER SYSTEM',
      id: 'SISTEM LOKER PINTAR PYTHON CLI',
    },
    role: {
      en: 'Co-Author & Systems Developer (with Ryandra Yusuf)',
      id: 'Co-Author & Pengembang Sistem (bersama Ryandra Yusuf)',
    },
    stack: ['Python 3.14', 'CLI State Machine', 'Barcode Passes', 'QRIS Simulation'],
    summary: {
      en: 'Campus smart-locker rental prototype featuring dynamic hourly billing, 30-day barcode subscriptions, and simulated QRIS / e-wallet payment flows. Co-authored with Cakrawala CS classmate Ryandra Yusuf.',
      id: 'Prototipe penyewaan loker pintar kampus dengan penagihan per jam dinamis, langganan barcode 30 hari, serta simulasi alur pembayaran QRIS / e-wallet. Dikembangkan bersama rekan CS Cakrawala Ryandra Yusuf.',
    },
    architecture: {
      en: 'Interactive Python 3.14 command-line state machine managing locker slot inventory, duration-based dynamic tariffs, 30-day recurring student barcode passes, and simulated QRIS / e-wallet payment confirmations.',
      id: 'State machine command-line Python 3.14 interaktif yang mengelola inventaris slot loker, tarif dinamis berbasis durasi, tiket barcode mahasiswa 30 hari, dan simulasi konfirmasi pembayaran QRIS / e-wallet.',
    },
    highlights: {
      en: [
        'Dynamic hourly billing engine + 30-day student barcode subscription mode',
        'Simulated QRIS and e-wallet checkout verification states',
        'Collaborative CS engineering build with Ryandra Yusuf',
      ],
      id: [
        'Mesin penagihan per jam dinamis + mode langganan barcode 30 hari',
        'Simulasi status verifikasi pembayaran QRIS dan e-wallet',
        'Kolaborasi rekayasa CS bersama Ryandra Yusuf',
      ],
    },
    repo: 'https://github.com/lutfifr31',
  },
  {
    id: 'perpusku',
    artKey: 'perpusku',
    index: '05',
    title: 'PERPUSKU SYSTEM DOCS',
    year: 'OCT 2026',
    filterCategory: 'SYSTEMS / CLI',
    category: {
      en: 'SOFTWARE ARCHITECTURE & UML',
      id: 'ARSITEKTUR PERANGKAT LUNAK & UML',
    },
    role: {
      en: 'Systems Analyst & Architecture Lead',
      id: 'Analis Sistem & Arsitek Dokumentasi',
    },
    stack: ['PlantUML', 'PlantText', 'UML Diagrams', 'GitHub Issues'],
    summary: {
      en: 'Complete campus library specification repository (perpusku-docs-26110300033) with GitHub issue tracking, modular specs, and PlantUML / PlantText Use Case, Activity, and Sequence diagrams.',
      id: 'Repositori spesifikasi perpustakaan kampus lengkap (perpusku-docs-26110300033) dengan pelacakan issue GitHub, spesifikasi modular, serta diagram Use Case, Activity, dan Sequence PlantUML / PlantText.',
    },
    architecture: {
      en: 'Treats system documentation as versioned code using PlantUML / PlantText syntax. Maps actor interactions, book circulation state transitions, and member authentication flows across Use Case, Activity, and Sequence blueprints.',
      id: 'Memperlakukan dokumentasi sistem sebagai kode terversi menggunakan sintaks PlantUML / PlantText. Memetakan interaksi aktor, transisi status sirkulasi buku, dan alur autentikasi anggota dalam cetak biru Use Case, Activity, dan Sequence.',
    },
    highlights: {
      en: [
        'Diagrams-as-code authored in PlantUML & PlantText',
        'Complete Use Case, Activity, and Sequence UML modeling',
        'Traceable GitHub Issue & modular specification hierarchy',
      ],
      id: [
        'Diagram-as-code ditulis menggunakan PlantUML & PlantText',
        'Pemodelan UML Use Case, Activity, dan Sequence lengkap',
        'Hierarki spesifikasi modular & pelacakan GitHub Issue',
      ],
    },
    repo: 'https://github.com/lutfifr31/perpusku-docs-26110300033',
  },
  {
    id: 'ragnarok',
    artKey: 'ragnarok',
    index: '06',
    title: 'RECORD OF RAGNAROK: STICKMAN ARENA',
    year: 'NOV 2026',
    filterCategory: 'WEB / FULL-STACK',
    category: {
      en: 'GAME SYSTEMS & JSON MECHANICS',
      id: 'SISTEM GAME & MEKANIKA JSON',
    },
    role: {
      en: 'Game Systems Architect & Vector Illustrator',
      id: 'Arsitek Sistem Game & Ilustrator Vektor',
    },
    stack: ['JSON Move-Tables', 'Frame Data Logic', 'Custom SVG', 'JavaScript'],
    summary: {
      en: '2D stickman fighting game architecture with structured JSON move tables, frame-data combat logic for Muhammad Ali, Sasaki Kojiro, Okita Soji, Raiden Tameemon, Napoleon, and Jack the Ripper, plus custom SVG hero banner art.',
      id: 'Arsitektur game pertarungan stickman 2D dengan move-table JSON terstruktur, logika pertarungan frame-data untuk Muhammad Ali, Sasaki Kojiro, Okita Soji, Raiden Tameemon, Napoleon, dan Jack the Ripper, plus seni banner SVG kustom.',
    },
    architecture: {
      en: 'Data-driven combat engine separating fighter frame data, hitbox timings, combo cancels, and signature techniques into declarative JSON move tables paired with custom SVG fighter silhouettes and hero arena banners.',
      id: 'Mesin pertarungan berbasis data yang memisahkan frame data petarung, timing hitbox, pembatalan kombo, dan teknik khas ke dalam move-table JSON deklaratif beserta siluet petarung dan banner arena SVG kustom.',
    },
    highlights: {
      en: [
        '6 historical fighters: Muhammad Ali, Sasaki Kojiro, Okita Soji, Raiden Tameemon, Napoleon & Jack the Ripper',
        'Structured JSON move-tables with startup, active & recovery frame logic',
        'Hand-crafted custom SVG hero banner & character silhouettes',
      ],
      id: [
        '6 petarung historis: Muhammad Ali, Sasaki Kojiro, Okita Soji, Raiden Tameemon, Napoleon & Jack the Ripper',
        'Move-table JSON terstruktur dengan logika frame startup, active & recovery',
        'Banner hero SVG kustom & siluet karakter buatan sendiri',
      ],
    },
    repo: 'https://github.com/lutfifr31',
  },
  {
    id: 'cv-scraper-labs',
    artKey: 'cv-crypto',
    index: '07',
    title: 'CV & CRYPTO SCRAPER LABS',
    year: '2026',
    filterCategory: 'SYSTEMS / CLI',
    category: {
      en: 'PYTHON AUTOMATION & VISION EXPERIMENTS',
      id: 'OTOMASI PYTHON & EKSPERIMEN COMPUTER VISION',
    },
    role: {
      en: 'Python Developer & Creative Coder',
      id: 'Python Developer & Creative Coder',
    },
    stack: ['Python 3.14', 'OpenCV', 'MediaPipe', 'Web Scraping', 'Turtle Graphics'],
    summary: {
      en: 'Suite of VS Code Python tools including cryptocurrency data scrapers, OpenCV + MediaPipe gesture experiments, a text-based RPG battle mini-game, and neon Turtle graphics animations.',
      id: 'Rangkaian alat Python di VS Code meliputi scraper data mata uang kripto, eksperimen gestur OpenCV + MediaPipe, mini-game pertarungan RPG berbasis teks, dan animasi grafis Turtle neon.',
    },
    architecture: {
      en: 'Collection of modular Python 3.14 scripts exploring real-time webcam skeletal tracking with OpenCV & MediaPipe, automated cryptocurrency market extraction, turn-based RPG state engines, and procedural neon geometric loops.',
      id: 'Koleksi skrip Python 3.14 modular yang mengeksplorasi pelacakan gestur webcam real-time dengan OpenCV & MediaPipe, ekstraksi data pasar kripto otomatis, mesin state RPG berbasis giliran, dan loop geometris neon prosedural.',
    },
    highlights: {
      en: [
        'Automated cryptocurrency market price & metric scraper scripts',
        'Real-time OpenCV + MediaPipe hand & pose detection sandboxes',
        'Turn-based CLI RPG battle engine & neon Turtle procedural art',
      ],
      id: [
        'Skrip scraper otomatis untuk harga & metrik pasar mata uang kripto',
        'Sandbox deteksi tangan & pose OpenCV + MediaPipe real-time',
        'Mesin pertarungan RPG CLI berbasis giliran & seni prosedural Turtle neon',
      ],
    },
    repo: 'https://github.com/lutfifr31',
  },
  {
    id: 'gsa-gemini',
    artKey: 'gsa-gemini',
    index: '08',
    title: 'GOOGLE STUDENT AMBASSADOR & GEMINI CHALLENGE',
    year: 'SEP 2026',
    filterCategory: 'AI / CV',
    category: {
      en: 'CREATIVE AI & VISUAL STORYTELLING',
      id: 'AI KREATIF & PENUTURAN VISUAL',
    },
    role: {
      en: 'GSA Batch 2 Applicant & Visual Storyteller',
      id: 'Kandidat GSA Batch 2 & Kreator Visual',
    },
    stack: ['Gemini AI', 'Figma', 'Canva Pro', 'Pixel Art', 'Comic Storytelling'],
    summary: {
      en: 'Official GSA Batch 2 creative submission featuring a 4-minute unedited pitch video alongside pixel-art and comic-art visual campaigns crafted in Figma and Canva Pro.',
      id: 'Karya kreatif resmi GSA Batch 2 yang menampilkan video pitch 4 menit tanpa suntingan bersama kampanye visual pixel-art dan comic-art yang dirancang di Figma dan Canva Pro.',
    },
    architecture: {
      en: 'Combines authentic single-take technical communication (4-minute unedited pitch) with custom pixel-art and sequential comic-panel storytelling demonstrating practical Gemini AI workflows for university students.',
      id: 'Memadukan komunikasi teknis satu kali rekam yang autentik (video pitch 4 menit tanpa edit) dengan penuturan visual pixel-art dan panel komik kustom yang mendemonstrasikan alur kerja praktis Gemini AI bagi mahasiswa.',
    },
    highlights: {
      en: [
        '4-minute continuous unedited technical & community leadership pitch',
        'Custom pixel-art & comic-style Gemini AI educational visual campaigns',
        'Designed end-to-end in Figma and Canva Pro',
      ],
      id: [
        'Video pitch kepemimpinan komunitas & teknis 4 menit tanpa suntingan',
        'Kampanye visual edukatif Gemini AI bergaya pixel-art & komik kustom',
        'Dirancang menyeluruh menggunakan Figma dan Canva Pro',
      ],
    },
    repo: 'https://github.com/lutfifr31',
  },
];

export const DARK_SHOWCASE_CARDS: DarkShowcaseCard[] = [
  {
    id: 'pillar-01',
    artKey: 'dark-01',
    badge: '01 // DETERMINISTIC AI & VISION',
    title: 'DETERMINISTIC AI & VISION',
    subtitle: 'OpenCV • MediaPipe • VeriCite • Python 3.14',
    glow: 'rgba(16, 185, 129, 0.48)',
    borderHover: 'rgba(56, 189, 248, 0.72)',
  },
  {
    id: 'pillar-02',
    artKey: 'dark-02',
    badge: '02 // CIVIC & FULL-STACK SYSTEMS',
    title: 'CIVIC & FULL-STACK SYSTEMS',
    subtitle: 'BINGO Eco-Attend • Momozzy Pet Care • PostgreSQL',
    glow: 'rgba(59, 130, 246, 0.48)',
    borderHover: 'rgba(245, 158, 11, 0.72)',
  },
  {
    id: 'pillar-03',
    artKey: 'dark-03',
    badge: '03 // SWISS INTERFACE & 3D CRAFT',
    title: 'SWISS INTERFACE & 3D CRAFT',
    subtitle: 'Three.js • Framer Motion • Figma • Custom SVG',
    glow: 'rgba(236, 72, 153, 0.48)',
    borderHover: 'rgba(251, 191, 36, 0.72)',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    period: '2026 – PRESENT',
    institution: 'UNIVERSITAS CAKRAWALA (SUDIRMAN, JAKARTA)',
    degree: {
      en: 'S1 Computer Science (Ilmu Komputer) — ID 26110300033',
      id: 'S1 Ilmu Komputer (Computer Science) — ID 26110300033',
    },
    note: {
      en: 'Faculty of AI & Computer Science • Semester 1 Undergraduate focusing on Deterministic AI Systems, Software Engineering & Computer Vision.',
      id: 'Fakultas AI & Ilmu Komputer • Mahasiswa Sarjana Semester 1 berfokus pada Sistem AI Deterministik, Rekayasa Perangkat Lunak & Computer Vision.',
    },
  },
  {
    period: '2025',
    institution: 'UNIVERSITAS ISLAM NEGERI (UIN) JAKARTA',
    degree: {
      en: 'Mining Engineering (Teknik Pertambangan)',
      id: 'Teknik Pertambangan (Mining Engineering)',
    },
    note: {
      en: 'Admitted via Academic Report Card (Rapor) Merit Track prior to pursuing Computer Science.',
      id: 'Diterima melalui jalur prestasi nilai rapor akademik sebelum menempuh studi Ilmu Komputer.',
    },
  },
  {
    period: 'GRADUATED 2025',
    institution: 'HIGH SCHOOL (SMA — SCIENCE / IPA TRACK)',
    degree: {
      en: 'Natural Sciences (IPA) • 87.6 GPA Average',
      id: 'Jurusan Ilmu Pengetahuan Alam (IPA) • Rata-rata Nilai 87.6',
    },
    note: {
      en: 'Ranked 56th among eligible students; built early foundations in mathematics, algorithms, and programming.',
      id: 'Peringkat ke-56 di antara siswa eligible; membangun fondasi awal matematika, algoritma, dan pemrograman.',
    },
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    date: 'NOV 2026',
    title: 'ASPIRE LEADERS PROGRAM',
    detail: {
      en: 'Cohort 1 (2027) Applicant — Global Leadership & Tech Track',
      id: 'Kandidat Cohort 1 (2027) — Jalur Kepemimpinan Global & Teknologi',
    },
  },
  {
    date: 'SEP 2026',
    title: 'GOOGLE STUDENT AMBASSADOR (GSA)',
    detail: {
      en: 'Batch 2 Applicant & Gemini Challenge Visual Creator',
      id: 'Kandidat Batch 2 & Kreator Visual Gemini Challenge',
    },
  },
  {
    date: 'AUG – SEP 2026',
    title: 'GOOGLE CLOUD SKILLS BOOST ("THE ARCADE" 2026)',
    detail: {
      en: 'Participant & Facilitator — Verified Cloud & AI Skill Badges',
      id: 'Peserta & Fasilitator — Lencana Keterampilan Cloud & AI Terverifikasi',
    },
  },
  {
    date: 'JUL 2026',
    title: 'EKSPEDISI SAPA PAPUA #8',
    detail: {
      en: 'Qualified Selection Phase — Yayasan Arah Pemuda Indonesia',
      id: 'Lolos Tahap Seleksi — Yayasan Arah Pemuda Indonesia',
    },
  },
  {
    date: 'MAY 2026',
    title: 'GEORGIA INSTITUTE OF TECHNOLOGY (COURSERA)',
    detail: {
      en: 'Verified Certificate: Speak English Professionally',
      id: 'Sertifikat Terverifikasi: Speak English Professionally',
    },
  },
  {
    date: 'MAY 2026',
    title: 'YONSEI UNIVERSITY (COURSERA)',
    detail: {
      en: 'Verified Certificate: First Step Korean',
      id: 'Sertifikat Terverifikasi: First Step Korean',
    },
  },
];

export const TECHNICAL_ARSENAL: ArsenalGroup[] = [
  {
    index: '01',
    group: 'LANGUAGES',
    items: ['Python 3.14', 'JavaScript (ES6+)', 'SQL', 'HTML5 / CSS3', 'JSON'],
  },
  {
    index: '02',
    group: 'FRONTEND & MOTION',
    items: ['React', 'Vite', 'Tailwind CSS', 'PostCSS', 'Three.js', 'Framer Motion'],
  },
  {
    index: '03',
    group: 'AI & DATA',
    items: ['OpenCV', 'MediaPipe', 'Google Cloud', 'Deterministic NLP', 'Web Scraping'],
  },
  {
    index: '04',
    group: 'TOOLS & DESIGN',
    items: [
      'VS Code',
      'Git / GitHub (@lutfifr31)',
      'DBeaver',
      'PostgreSQL',
      'Supabase',
      'Vercel',
      'PlantUML',
      'Figma',
      'Canva Pro',
    ],
  },
];