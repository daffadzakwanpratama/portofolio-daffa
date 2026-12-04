// Helper: Generate crisp Espresso & Oat SVG UI mockup data URIs (zero external image dependencies)
function makeMockupSvg({ title, tag, variant = "hero", tone = "light" }) {
  const isDark = tone === "dark";
  const bg = isDark ? "#221b17" : "#efe8dd";
  const surface = isDark ? "#2c231e" : "#fcfaf6";
  const block = isDark ? "#43362e" : "#d8cab8";
  const ink = isDark ? "#f5ede3" : "#2c221e";
  const accent = isDark ? "#c88a5b" : "#8c5a3c";
  const muted = isDark ? "#a9988a" : "#7c6b60";
  const line = isDark ? "#3b2f28" : "#ddd2c3";

  let bodyMarkup = "";
  if (variant === "dashboard") {
    bodyMarkup = `
      <rect x="24" y="54" width="110" height="236" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="38" y="72" width="64" height="8" rx="3" fill="${accent}"/>
      <rect x="38" y="96" width="80" height="6" rx="3" fill="${block}"/>
      <rect x="38" y="114" width="72" height="6" rx="3" fill="${block}"/>
      <rect x="38" y="132" width="76" height="6" rx="3" fill="${block}"/>
      <rect x="150" y="54" width="102" height="62" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="264" y="54" width="102" height="62" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="378" y="54" width="102" height="62" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="164" y="70" width="46" height="10" rx="3" fill="${accent}"/>
      <rect x="278" y="70" width="54" height="10" rx="3" fill="${ink}"/>
      <rect x="392" y="70" width="42" height="10" rx="3" fill="${ink}"/>
      <rect x="150" y="130" width="330" height="160" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="172" y="232" width="28" height="38" rx="3" fill="${block}"/>
      <rect x="214" y="206" width="28" height="64" rx="3" fill="${accent}"/>
      <rect x="256" y="220" width="28" height="50" rx="3" fill="${block}"/>
      <rect x="298" y="182" width="28" height="88" rx="3" fill="${accent}"/>
      <rect x="340" y="198" width="28" height="72" rx="3" fill="${block}"/>
      <rect x="382" y="168" width="28" height="102" rx="3" fill="${accent}"/>
      <rect x="424" y="214" width="28" height="56" rx="3" fill="${block}"/>
    `;
  } else if (variant === "catalog") {
    bodyMarkup = `
      <rect x="24" y="54" width="456" height="54" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="40" y="70" width="160" height="10" rx="3" fill="${ink}"/>
      <rect x="40" y="88" width="230" height="6" rx="3" fill="${muted}"/>
      <rect x="24" y="124" width="142" height="166" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="181" y="124" width="142" height="166" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="338" y="124" width="142" height="166" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="36" y="136" width="118" height="88" rx="4" fill="${block}"/>
      <rect x="193" y="136" width="118" height="88" rx="4" fill="${block}"/>
      <rect x="350" y="136" width="118" height="88" rx="4" fill="${block}"/>
      <rect x="36" y="236" width="82" height="8" rx="3" fill="${ink}"/>
      <rect x="193" y="236" width="90" height="8" rx="3" fill="${accent}"/>
      <rect x="350" y="236" width="76" height="8" rx="3" fill="${ink}"/>
      <rect x="36" y="254" width="54" height="6" rx="3" fill="${muted}"/>
      <rect x="193" y="254" width="54" height="6" rx="3" fill="${muted}"/>
      <rect x="350" y="254" width="54" height="6" rx="3" fill="${muted}"/>
    `;
  } else if (variant === "booking") {
    bodyMarkup = `
      <rect x="24" y="54" width="268" height="236" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="42" y="74" width="140" height="12" rx="3" fill="${ink}"/>
      <rect x="42" y="96" width="200" height="6" rx="3" fill="${muted}"/>
      <rect x="42" y="122" width="232" height="42" rx="4" fill="${bg}" stroke="${line}"/>
      <rect x="42" y="174" width="232" height="42" rx="4" fill="${bg}" stroke="${line}"/>
      <rect x="42" y="226" width="232" height="42" rx="4" fill="${accent}"/>
      <rect x="308" y="54" width="172" height="236" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="326" y="76" width="96" height="10" rx="3" fill="${ink}"/>
      <rect x="326" y="102" width="136" height="90" rx="4" fill="${block}"/>
      <rect x="326" y="208" width="136" height="10" rx="3" fill="${muted}"/>
      <rect x="326" y="228" width="96" height="10" rx="3" fill="${muted}"/>
      <rect x="326" y="252" width="136" height="22" rx="4" fill="${accent}"/>
    `;
  } else {
    bodyMarkup = `
      <rect x="24" y="54" width="456" height="154" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="44" y="80" width="176" height="16" rx="3" fill="${ink}"/>
      <rect x="44" y="106" width="196" height="8" rx="3" fill="${muted}"/>
      <rect x="44" y="122" width="154" height="8" rx="3" fill="${muted}"/>
      <rect x="44" y="150" width="94" height="28" rx="4" fill="${accent}"/>
      <rect x="148" y="150" width="84" height="28" rx="4" fill="${block}"/>
      <rect x="276" y="72" width="184" height="118" rx="6" fill="${block}"/>
      <rect x="24" y="222" width="142" height="68" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="181" y="222" width="142" height="68" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="338" y="222" width="142" height="68" rx="6" fill="${surface}" stroke="${line}"/>
      <rect x="40" y="240" width="82" height="8" rx="3" fill="${ink}"/>
      <rect x="197" y="240" width="82" height="8" rx="3" fill="${accent}"/>
      <rect x="354" y="240" width="82" height="8" rx="3" fill="${ink}"/>
      <rect x="40" y="258" width="104" height="6" rx="3" fill="${muted}"/>
      <rect x="197" y="258" width="104" height="6" rx="3" fill="${muted}"/>
      <rect x="354" y="258" width="104" height="6" rx="3" fill="${muted}"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 504 315" width="504" height="315">
    <rect width="504" height="315" fill="${bg}"/>
    <rect x="24" y="16" width="456" height="28" rx="6" fill="${surface}" stroke="${line}"/>
    <circle cx="40" cy="30" r="4" fill="${block}"/>
    <circle cx="54" cy="30" r="4" fill="${block}"/>
    <circle cx="68" cy="30" r="4" fill="${accent}"/>
    <text x="90" y="34" fill="${ink}" font-family="sans-serif" font-size="11" font-weight="700">${title}</text>
    <text x="466" y="34" text-anchor="end" fill="${accent}" font-family="sans-serif" font-size="10" font-weight="700">${tag}</text>
    ${bodyMarkup}
  </svg>`;

  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function makeAvatarSvg() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320">
    <rect width="320" height="320" fill="#ebe2d5"/>
    <circle cx="160" cy="124" r="52" fill="#2c221e"/>
    <path d="M72 288 C72 224 112 192 160 192 C208 192 248 224 248 288 Z" fill="#8c5a3c"/>
    <rect x="128" y="108" width="64" height="34" rx="14" fill="#f6f1e9"/>
    <circle cx="146" cy="125" r="5" fill="#2c221e"/>
    <circle cx="174" cy="125" r="5" fill="#2c221e"/>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function makeCertificateSvg({ title, issuer, year, tone = "light" }) {
  const isDark = tone === "dark";
  const bg = isDark ? "#221b17" : "#f6f1e9";
  const card = isDark ? "#2c231e" : "#fcfaf6";
  const ink = isDark ? "#f5ede3" : "#2c221e";
  const muted = isDark ? "#a9988a" : "#7c6b60";
  const accent = isDark ? "#c88a5b" : "#8c5a3c";
  const line = isDark ? "#43362e" : "#ddd2c3";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360">
    <rect width="480" height="360" fill="${bg}"/>
    <rect x="20" y="20" width="440" height="320" rx="8" fill="${card}" stroke="${line}" stroke-width="1.5"/>
    <rect x="32" y="32" width="416" height="296" rx="4" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
    <text x="240" y="84" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="11" font-weight="700" letter-spacing="3">CERTIFICATE OF COMPLETION</text>
    <line x1="185" y1="98" x2="295" y2="98" stroke="${accent}" stroke-width="1.5"/>
    <text x="240" y="142" text-anchor="middle" fill="${muted}" font-family="sans-serif" font-size="11">Diberikan kepada Daffa atas pencapaian</text>
    <text x="240" y="182" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="21" font-weight="700">${title}</text>
    <text x="240" y="216" text-anchor="middle" fill="${muted}" font-family="sans-serif" font-size="13" font-weight="600">${issuer}</text>
    <line x1="88" y1="264" x2="210" y2="264" stroke="${line}" stroke-width="1.2"/>
    <text x="149" y="284" text-anchor="middle" fill="${muted}" font-family="sans-serif" font-size="10">Tahun ${year}</text>
    <circle cx="356" cy="264" r="24" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.5"/>
    <circle cx="356" cy="264" r="15" fill="${accent}"/>
    <polyline points="349,264 354,269 364,259" fill="none" stroke="${card}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function makeActivitySvg({ label, sub, tone = "light" }) {
  const isDark = tone === "dark";
  const bg = isDark ? "#221b17" : "#ebe2d5";
  const card = isDark ? "#2c231e" : "#fcfaf6";
  const ink = isDark ? "#f5ede3" : "#2c221e";
  const muted = isDark ? "#a9988a" : "#7c6b60";
  const accent = isDark ? "#c88a5b" : "#8c5a3c";
  const line = isDark ? "#43362e" : "#ddd2c3";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" width="400" height="280">
    <rect width="400" height="280" fill="${bg}"/>
    <rect x="24" y="24" width="352" height="232" rx="10" fill="${card}" stroke="${line}" stroke-width="1.5"/>
    <rect x="44" y="46" width="126" height="84" rx="6" fill="${bg}"/>
    <circle cx="84" cy="78" r="14" fill="${accent}" fill-opacity="0.25"/>
    <path d="M54 122 L86 92 L114 114 L136 98 L160 122 Z" fill="${accent}" fill-opacity="0.65"/>
    <rect x="186" y="54" width="150" height="10" rx="5" fill="${ink}" fill-opacity="0.82"/>
    <rect x="186" y="76" width="118" height="7" rx="3.5" fill="${muted}" fill-opacity="0.55"/>
    <rect x="186" y="92" width="134" height="7" rx="3.5" fill="${muted}" fill-opacity="0.45"/>
    <rect x="186" y="110" width="76" height="16" rx="8" fill="${accent}"/>
    <line x1="44" y1="154" x2="356" y2="154" stroke="${line}" stroke-width="1"/>
    <text x="44" y="188" fill="${ink}" font-family="Georgia, serif" font-size="16" font-weight="700">${label}</text>
    <text x="44" y="214" fill="${muted}" font-family="sans-serif" font-size="12" font-weight="500">${sub}</text>
    <text x="44" y="238" fill="${accent}" font-family="sans-serif" font-size="10" font-weight="700" letter-spacing="1.2">DOKUMENTASI KEGIATAN</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// Default dummy portfolio data (AI-Assisted Web Builder)
const defaultPortfolioData = {
  dataVersion: 7,
  profile: {
    name: "Daffa",
    title: "AI-Assisted Web Builder",
    bio: "Saat ini saya sedang berkuliah di jurusan Sistem Informasi, Universitas Gunadarma, sambil mengeksplorasi pembuatan website dan berbagai tools sehari-hari menggunakan AI. Saya senang mengubah ide sederhana menjadi produk web yang rapi, cepat, dan benar-benar berguna untuk dipakai.",
    avatar: "assets/img/profile-daffa.jpg",
    resumeUrl: "#",
    location: "Jakarta, Indonesia",
    email: "daffa.web@example.com",
    github: "https://github.com/daffadzakwanpratama",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
    web3formsKey: "59d79ac1-5395-4856-8f15-6f15f8f522c7",
    experienceYears: "2+"
  },
  projectCategories: ["Landing Page", "Web App", "UI Redesign", "Fullstack"],
  skills: [
    { id: "s1", name: "HTML5 & CSS3", level: 90, category: "Web Development" },
    { id: "s2", name: "JavaScript", level: 85, category: "Web Development" },
    { id: "s3", name: "Responsive Layout", level: 90, category: "Web Development" },

    { id: "s4", name: "Antigravity", level: 95, category: "AI Workflow" },
    { id: "s5", name: "Claude & ChatGPT", level: 92, category: "AI Workflow" },
    { id: "s6", name: "Prompt Structuring", level: 90, category: "AI Workflow" },

    { id: "s7", name: "Firebase Firestore", level: 85, category: "Website Setup" },
    { id: "s8", name: "Web3Forms", level: 90, category: "Website Setup" },
    { id: "s9", name: "Custom Domain & SSL", level: 85, category: "Website Setup" },

    { id: "s10", name: "Figma Reference", level: 82, category: "UI & Layout" },
    { id: "s11", name: "Tailwind CSS", level: 86, category: "UI & Layout" },
    { id: "s12", name: "Clean Typography", level: 88, category: "UI & Layout" },

    { id: "s13", name: "Git & GitHub", level: 88, category: "Deploy & Ops" },
    { id: "s14", name: "Vercel & Netlify", level: 86, category: "Deploy & Ops" },
    { id: "s15", name: "Performance Audit", level: 85, category: "Deploy & Ops" },

    { id: "s16", name: "Admin Panel CMS", level: 84, category: "Backend & Data" },
    { id: "s17", name: "REST API", level: 80, category: "Backend & Data" },
    { id: "s18", name: "LocalStorage Sync", level: 88, category: "Backend & Data" }
  ],
  projects: [
    {
      id: "p1",
      title: "Kopi Senja — Artisan Cafe Website",
      category: "Landing Page",
      status: "Completed",
      thumbnail: makeMockupSvg({ title: "KOPI SENJA", tag: "LANDING PAGE", variant: "hero", tone: "light" }),
      images: [
        makeMockupSvg({ title: "KOPI SENJA — MENU", tag: "KATALOG", variant: "catalog", tone: "light" }),
        makeMockupSvg({ title: "KOPI SENJA — RESERVASI", tag: "BOOKING", variant: "booking", tone: "dark" })
      ],
      description: "Website profil untuk kedai kopi lokal dengan tampilan bersih, daftar menu musiman, jam operasional, serta tombol pemesanan langsung ke WhatsApp. Dibangun dengan fokus pada kecepatan akses di perangkat mobile.",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      featured: true,
      technologies: ["HTML5", "CSS Grid", "JavaScript", "Responsive UI"]
    },
    {
      id: "p2",
      title: "Klinik Sehat — Booking & Antrean Online",
      category: "Web App",
      status: "Completed",
      thumbnail: makeMockupSvg({ title: "KLINIK SEHAT", tag: "WEB APP", variant: "booking", tone: "light" }),
      images: [
        makeMockupSvg({ title: "KLINIK SEHAT — ADMIN", tag: "DASHBOARD", variant: "dashboard", tone: "dark" })
      ],
      description: "Aplikasi web pendaftaran pasien dan antrean klinik berbasis browser. Pasien dapat memilih jadwal dokter dan melihat estimasi giliran secara real-time tanpa perlu menginstal aplikasi tambahan.",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      featured: true,
      technologies: ["Firebase", "JavaScript", "Clean Forms", "Real-time Sync"]
    },
    {
      id: "p3",
      title: "Aruna Studio — Arsitektur & Interior",
      category: "UI Redesign",
      status: "Completed",
      thumbnail: makeMockupSvg({ title: "ARUNA STUDIO", tag: "UI REDESIGN", variant: "catalog", tone: "light" }),
      images: [
        makeMockupSvg({ title: "ARUNA — PROFIL", tag: "EDITORIAL", variant: "hero", tone: "light" })
      ],
      description: "Perancangan ulang tampilan website studio arsitektur agar lebih elegan, ringan, dan menonjolkan galeri proyek rumah tinggal. Memangkas elemen animasi berat dan merapikan hierarki tipografi.",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      featured: true,
      technologies: ["UI Redesign", "CSS Layout", "Lightbox Gallery", "SEO"]
    },
    {
      id: "p4",
      title: "KasirKita — Dashboard Keuangan UMKM",
      category: "Fullstack",
      status: "Completed",
      thumbnail: makeMockupSvg({ title: "KASIRKITA", tag: "FULLSTACK", variant: "dashboard", tone: "dark" }),
      images: [
        makeMockupSvg({ title: "KASIRKITA — LAPORAN", tag: "RINGKASAN", variant: "dashboard", tone: "light" })
      ],
      description: "Aplikasi pencatatan pemasukan, pengeluaran harian, dan rekap stok untuk usaha kecil. Dilengkapi ringkasan grafik bulanan, filter transaksi, dan ekspor laporan sederhana.",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      featured: true,
      technologies: ["React", "Node.js", "REST API", "PostgreSQL"]
    },
    {
      id: "p5",
      title: "NusaEvent — Platform Tiket & Acara",
      category: "Web App",
      status: "Completed",
      thumbnail: makeMockupSvg({ title: "NUSAEVENT", tag: "WEB APP", variant: "catalog", tone: "dark" }),
      images: [
        makeMockupSvg({ title: "NUSAEVENT — CHECKOUT", tag: "FORM", variant: "booking", tone: "light" })
      ],
      description: "Portal informasi acara komunitas dan workshop dengan filter kategori, detail pembicara, serta formulir registrasi peserta yang langsung terhubung ke email penyelenggara.",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      featured: false,
      technologies: ["JavaScript", "Web3Forms", "Filter UI", "Modal System"]
    },
    {
      id: "p6",
      title: "Vela Wear — Katalog Fashion Minimalis",
      category: "Landing Page",
      status: "Completed",
      thumbnail: makeMockupSvg({ title: "VELA WEAR", tag: "KATALOG", variant: "hero", tone: "dark" }),
      images: [
        makeMockupSvg({ title: "VELA — KOLEKSI", tag: "PRODUK", variant: "catalog", tone: "light" })
      ],
      description: "Halaman lookbook dan katalog brand pakaian lokal bernuansa monokrom. Dirancang ringan agar foto koleksi tampil tajam di layar ponsel dengan navigasi kategori yang ringkas.",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      featured: false,
      technologies: ["HTML5", "CSS Variables", "Dark Mode", "Mobile First"]
    },
    {
      id: "p7",
      title: "PromptDesk — Workspace Katalog Prompt AI",
      category: "Fullstack",
      status: "In Progress",
      thumbnail: makeMockupSvg({ title: "PROMPTDESK", tag: "FULLSTACK", variant: "dashboard", tone: "light" }),
      images: [
        makeMockupSvg({ title: "PROMPTDESK — LIBRARY", tag: "KATALOG", variant: "catalog", tone: "dark" })
      ],
      description: "Alat internal untuk menyimpan, mengelompokkan, dan menyalin template prompt AI untuk kebutuhan desain web, copywriting, dan audit kode tim secara terpusat.",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      featured: false,
      technologies: ["Firebase", "CRUD CMS", "JavaScript", "Auth"]
    },
    {
      id: "p8",
      title: "Bima Logistics — Redesign Portal Pelacakan",
      category: "UI Redesign",
      status: "Completed",
      thumbnail: makeMockupSvg({ title: "BIMA LOGISTICS", tag: "UI REDESIGN", variant: "booking", tone: "dark" }),
      images: [
        makeMockupSvg({ title: "BIMA — STATUS", tag: "TRACKING", variant: "hero", tone: "light" })
      ],
      description: "Penyederhanaan halaman pelacakan resi dan kalkulator ongkos kirim agar pelanggan dapat memeriksa status pengiriman hanya dalam dua langkah.",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      featured: false,
      technologies: ["UI Audit", "Minimalist UI", "Accessibility", "CSS"]
    }
  ],
  experiences: [
    {
      id: "e1",
      role: "Freelance AI-Assisted Web Builder",
      company: "Proyek Independen",
      type: "Freelance",
      period: "2025 - Sekarang",
      description: [
        "Membangun website profil bisnis, portofolio, dan katalog produk dengan desain minimalis yang ringan dan responsif.",
        "Mengintegrasikan formulir kontak otomatis, Firebase CMS, serta deployment cepat ke GitHub dan Netlify/Vercel.",
        "Melakukan redesign UI agar tampilan website klien lebih rapi, cepat dimuat, dan nyaman dibaca di ponsel."
      ],
      photos: [
        {
          src: makeActivitySvg({ label: "Membangun UI & Prototyping", sub: "Eksplorasi layout & komponen web dengan AI", tone: "light" }),
          caption: "Sesi desain & prototyping web klien"
        },
        {
          src: makeActivitySvg({ label: "Testing & Deploy Live", sub: "Uji tampilan responsif desktop & mobile", tone: "dark" }),
          caption: "Pengujian responsif sebelum rilis"
        }
      ]
    },
    {
      id: "e2",
      role: "Web Development Intern",
      company: "Tech Solution Indonesia",
      type: "Internship",
      period: "Des 2024 - Mar 2025",
      description: [
        "Membantu merapikan antarmuka panel admin dan halaman produk berbasis web.",
        "Menguji responsivitas tampilan di berbagai ukuran layar serta memperbaiki bug tata letak."
      ],
      photos: [
        {
          src: makeActivitySvg({ label: "Kolaborasi Tim Frontend", sub: "Review tampilan panel admin & perbaikan UI", tone: "light" }),
          caption: "Review antarmuka panel admin"
        }
      ]
    }
  ],
  educations: [
    {
      id: "edu1",
      institution: "Universitas Gunadarma",
      degree: "S1 Sistem Informasi",
      period: "Sekarang",
      description: "Mempelajari pengembangan sistem informasi, pembuatan website, basis data, serta pemanfaatan teknologi dan AI untuk membangun solusi digital sehari-hari."
    }
  ],
  certifications: [
    {
      id: "cert1",
      title: "Web & Frontend Developer",
      issuer: "Dicoding Academy Indonesia",
      year: "2024",
      image: makeCertificateSvg({ title: "Web & Frontend Developer", issuer: "Dicoding Academy Indonesia", year: "2024", tone: "light" })
    },
    {
      id: "cert2",
      title: "Responsive Web & UI Fundamentals",
      issuer: "Sertifikasi Kompetensi Web",
      year: "2025",
      image: makeCertificateSvg({ title: "Responsive Web & UI", issuer: "Sertifikasi Kompetensi Web", year: "2025", tone: "dark" })
    }
  ]
};

window.defaultPortfolioData = defaultPortfolioData;
