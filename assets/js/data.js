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
  dataVersion: 10,
  profile: {
    name: "Daffa",
    title: "AI-Assisted Web Builder",
    bio: "Mahasiswa Sistem Informasi di Universitas Gunadarma yang senang ngulik pembuatan website dan berbagai tools sederhana sehari-hari dengan bantuan AI.",
    avatar: "assets/img/profile-daffa.jpg",
    resumeUrl: "#",
    location: "Bogor, Indonesia",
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
      title: "Uncle Jo — Sistem QR Ordering Kafe",
      category: "Fullstack",
      status: "Completed",
      thumbnail: "assets/img/project-unclejo.jpg",
      images: [],
      description: "Aplikasi web pemesanan makanan dan minuman mandiri berbasis QR Code / nomor meja untuk memangkas antrean kasir kafe. Dilengkapi katalog menu, keranjang belanja, pelacakan status pesanan real-time untuk pelanggan, serta dashboard admin berautentikasi JWT dengan manajemen CRUD menu dan antrean pesanan berbasis FIFO.",
      githubUrl: "https://github.com/daffadzakwanpratama/Final-Pi",
      demoUrl: "https://unclejo-ordering.vercel.app/",
      featured: true,
      technologies: ["HTML5 & CSS3", "JavaScript", "Node.js", "Express.js", "PostgreSQL", "JWT & Bcrypt"]
    },
    {
      id: "p2",
      title: "Lotus Bali — Private Tour & Car Rental",
      category: "Landing Page",
      status: "Completed",
      thumbnail: "assets/img/project-lotusbali.jpg",
      images: [],
      description: "Website company profile, katalog paket wisata, dan layanan sewa mobil (Private Tour & Travel Premium) di Bali yang terdiri dari 7 halaman lengkap dengan dukungan bilingual (ID/EN). Dilengkapi halaman detail paket & armada dinamis dengan galeri foto, itinerary, kalkulator harga IDR, kalender ketersediaan tanggal, integrasi pemesanan langsung ke WhatsApp, serta Lotus AI Travel Assistant.",
      githubUrl: "https://github.com/daffadzakwanpratama/lotusbali-design",
      demoUrl: "https://daffadzakwanpratama.github.io/lotusbali-design/",
      featured: true,
      technologies: ["HTML5", "CSS3", "Tailwind CSS", "Vanilla JavaScript", "Font Awesome", "GitHub Pages"]
    },
    {
      id: "p3",
      title: "LPH Gesid Halal Indonesia — Website Resmi",
      category: "Landing Page",
      status: "Completed",
      thumbnail: "assets/img/project-gesid.jpg",
      images: [],
      description: "Website resmi Lembaga Pemeriksa Halal (LPH) PT Gesid Halal Indonesia (lphgesidhalal.id) berarsitektur Multi-Page Application (10 halaman utama + 2 halaman error) tanpa framework berat, namun mendukung konten dinamis menggunakan Google Sheets & Google Drive sebagai headless CMS ringan untuk berita, galeri, dan struktur tim. Dilengkapi katalog layanan & berita dinamis, formulir konsultasi langsung ke WhatsApp, pelacakan konversi GA4, bundler Python untuk subset Font Awesome & minifikasi CSS, optimasi WebP, keamanan .htaccess (CSP, HSTS, Clean URLs), serta SEO Schema.org JSON-LD.",
      githubUrl: "https://github.com/daffadzakwanpratama/websiteHSI",
      demoUrl: "https://lphgesidhalal.id/",
      featured: true,
      technologies: ["HTML5", "Tailwind CSS", "Vanilla JavaScript", "Google Sheets CMS", "Python Bundler", "GA4 & SEO"]
    }
  ],
  experiences: [
    {
      id: "e1",
      role: "Freelance Web Developer",
      company: "Self-employed · PT Gesid Halal Center (Hybrid, Jakarta)",
      type: "Contract",
      period: "Okt 2026 - Sekarang",
      description: [
        "Mengembangkan website perusahaan untuk Gesid Halal Center (PT Gesid Halal Center) dengan fokus pada tampilan digital, pengalaman pengguna, dan kemudahan akses layanan."
      ],
      photos: [
        {
          src: "assets/img/exp-gesid-1.jpg",
          caption: "Interior LPH GESID Halal Center"
        },
        {
          src: "assets/img/exp-gesid-2.jpg",
          caption: "Kantor GESID Generasi Emas Indonesia"
        },
        {
          src: "assets/img/exp-gesid-3.jpg",
          caption: "Gedung kantor PT Gesid Halal Center"
        }
      ]
    },
    {
      id: "e2",
      role: "Social Media Manager",
      company: "Lilabali Tour & Travel (Remote, Bali)",
      type: "Freelance",
      period: "Apr 2026 - Okt 2026",
      description: [
        "Mengelola konten media sosial melalui proses penyuntingan, publikasi, dan promosi foto serta video bertema perjalanan untuk Lilabali Tour & Travel."
      ],
      photos: [
        {
          src: "assets/img/exp-lilabali.jpg",
          caption: "Social Media Design & Content Strategy — Lila Bali Tour & Travel"
        }
      ]
    },
    {
      id: "e3",
      role: "Customer Service & Operations Staff",
      company: "Rental PS Cipaku (On-site, Bogor)",
      type: "Part-time",
      period: "Agu 2024 - Okt 2024",
      description: [
        "Mengelola operasional harian rental PlayStation, menjaga kenyamanan area bermain, dan melayani pertanyaan pelanggan.",
        "Mencatat serta menyusun laporan pendapatan harian dan mingguan menggunakan Microsoft Excel.",
        "Melakukan perawatan dasar dan perbaikan ringan pada controller PlayStation serta memantau layanan Wi-Fi koin.",
        "Membantu penjualan makanan dan minuman serta mengikuti perkembangan rilis game terbaru untuk meningkatkan kepuasan pelanggan."
      ],
      photos: [
        {
          src: "assets/img/exp-rentalps.jpg",
          caption: "Operasional harian & perawatan perangkat di Rental PS Cipaku"
        }
      ]
    }
  ],
  educations: [
    {
      id: "edu1",
      institution: "Universitas Gunadarma",
      degree: "S1 Sistem Informasi (Semester 7)",
      period: "2023 - Sekarang",
      description: "Sedang menempuh semester 7, mempelajari pengembangan sistem informasi, pembuatan website, basis data, serta pemanfaatan AI untuk membangun tools digital sehari-hari."
    },
    {
      id: "edu2",
      institution: "SMA YPHB Bogor",
      degree: "Sekolah Menengah Atas",
      period: "2020 - 2023",
      description: "Menyelesaikan pendidikan menengah atas dan mulai membangun ketertarikan pada dunia teknologi, desain digital, dan pengembangan web."
    },
    {
      id: "edu3",
      institution: "SMP Negeri 5 Bogor",
      degree: "Sekolah Menengah Pertama",
      period: "2017 - 2020",
      description: "Menempuh pendidikan menengah pertama di Kota Bogor serta aktif mengenal dasar penggunaan komputer dan kreativitas digital."
    },
    {
      id: "edu4",
      institution: "SD Negeri Kencana 3 Bogor",
      degree: "Sekolah Dasar",
      period: "2011 - 2017",
      description: "Menyelesaikan pendidikan dasar selama enam tahun di Bogor."
    },
    {
      id: "edu5",
      institution: "TK Pertiwi Ciawi, Bogor",
      degree: "Taman Kanak-Kanak",
      period: "2009 - 2011",
      description: "Pendidikan anak usia dini di Ciawi, Bogor."
    }
  ],
  certifications: [
    {
      id: "cert1",
      title: "Dasar-Dasar Sistem Basisdata",
      issuer: "Universitas Gunadarma",
      year: "Sep 2026",
      image: "assets/img/cert-sistem-basisdata.jpg"
    },
    {
      id: "cert2",
      title: "Dasar Bahasa Pemrograman JavaScript",
      issuer: "Universitas Gunadarma",
      year: "Mei 2026",
      image: "assets/img/cert-javascript.jpg"
    },
    {
      id: "cert3",
      title: "Basis Data Untuk Tingkat Pemula",
      issuer: "Universitas Gunadarma",
      year: "Feb 2025",
      image: "assets/img/cert-basisdata-pemula.jpg"
    },
    {
      id: "cert4",
      title: "Pemrograman Web Untuk Tingkat Pemula",
      issuer: "Universitas Gunadarma",
      year: "Agu 2024",
      image: "assets/img/cert-web-pemula.jpg"
    },
    {
      id: "cert5",
      title: "Dasar Basis Data Pemrograman Berbasis Web",
      issuer: "Universitas Gunadarma",
      year: "Feb 2024",
      image: "assets/img/cert-dbms-web.jpg"
    }
  ]
};

window.defaultPortfolioData = defaultPortfolioData;
