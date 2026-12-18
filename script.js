/* ========================================
   Mabe Productions - Vanilla JavaScript
   Converted from React/TypeScript Components
   ======================================== */

(function() {
  'use strict';

  // ========================================
  // Data Definitions (from React components)
  // ========================================

  const karyaList = [
    {
      id: 'pixel',
      title: 'Pixel',
      category: 'E-Commerce',
      description: 'Platform jual beli furniture modern dengan pengalaman pengguna yang intuitif dan sistem pembayaran terintegrasi.',
      image: '/pixel.png',
      link: 'https://pixel-craft.vercel.app/'
    },
    {
      id: 'bhs',
      title: 'BHS (Best Hospital System)',
      category: 'Sistem Informasi',
      description: 'Sistem manajemen rumah sakit komprehensif mencakup rawat jalan, rawat inap, farmasi, dan laporan medis.',
      image: '/bhs.png',
      link: 'https://bhs-system.vercel.app/'
    },
    {
      id: 'astronomi',
      title: 'Astronomi',
      category: 'Educational Platform',
      description: 'Platform pembelajaran astronomi interaktif dengan visualisasi 3D dan simulasi gerak benda langit.',
      image: '/astronomi.png',
      link: 'https://astronomi-app.vercel.app/'
    },
    {
      id: 'game',
      title: 'Game Edukasi',
      category: 'Game Development',
      description: 'Game edukasi berbasis web untuk anak-anak dengan mekanik pembelajaran yang menyenangkan dan interaktif.',
      image: '/game.png',
      link: 'https://game-edukasi.vercel.app/'
    }
  ];

  const productHighlights = [
    {
      icon: 'layout-dashboard',
      title: 'Admin Dashboard',
      desc: 'Panel kontrol intuitif untuk mengelola konten, pengguna, dan analitik secara real-time.'
    },
    {
      icon: 'database',
      title: 'Database Terstruktur',
      desc: 'Arsitektur database yang scalable dengan migrasi otomatis dan backup terjadwal.'
    },
    {
      icon: 'shield-check',
      title: 'Keamanan Enterprise',
      desc: 'Autentikasi multi-faktor, enkripsi end-to-end, dan compliance standar industri.'
    },
    {
      icon: 'zap',
      title: 'Performa Tinggi',
      desc: 'Optimasi caching, CDN global, dan lazy loading untuk kecepatan maksimal.'
    },
    {
      icon: 'users',
      title: 'Manajemen User',
      desc: 'Role-based access control, profil pengguna, dan sistem notifikasi terintegrasi.'
    },
    {
      icon: 'bar-chart-2',
      title: 'Analitik Lengkap',
      desc: 'Dashboard analitik real-time dengan laporan otomatis dan ekspor data fleksibel.'
    }
  ];

  const stats = [
    { value: 50, suffix: '+', label: 'Proyek Selesai' },
    { value: 98, suffix: '%', label: 'Kepuasan Klien' },
    { value: 24, suffix: '/7', label: 'Dukungan Teknis' },
    { value: 5, suffix: '+', label: 'Tahun Pengalaman' }
  ];

  const milestones = [
    { year: '2019', title: 'Mabe Productions Didirikan', desc: 'Dimulai sebagai tim kecil dengan visisi besar: menciptakan solusi digital yang bermakna.' },
    { year: '2020', title: 'Proyek Enterprise Pertama', desc: 'Mengerjakan sistem informasi rumah sakit skala besar (BHS) untuk rumah sakit ternama.' },
    { year: '2021', title: 'Ekspansi Layanan', desc: 'Membuka divisi game development dan platform edukasi interaktif.' },
    { year: '2022', title: 'Tim Berkembang', desc: 'Tim tumbuh jadi 15+ spesialis: developer, designer, QA, dan project manager.' },
    { year: '2023', title: '50+ Proyek Terselesaikan', desc: 'Mencapai milestone proyek dari startup hingga enterprise di berbagai industri.' },
    { year: '2024', title: 'Inovasi Berkelanjutan', desc: 'Mengadopsi AI/ML, arsitektur cloud-native, dan best practice modern development.' }
  ];

  const benefits = [
    {
      icon: 'target',
      iconBg: 'rgba(61, 122, 104, 0.1)',
      iconColor: '#3D7A68',
      title: 'Solusi Terukur',
      desc: 'Setiap fitur dibangun dengan KPI jelas—dari kecepatan load hingga konversi pengguna—bukan sekadar estetika.'
    },
    {
      icon: 'code',
      iconBg: 'rgba(49, 120, 115, 0.1)',
      iconColor: '#317873',
      title: 'Kode Bersih & Scalable',
      desc: 'Arsitektur modular, TypeScript strict, test coverage >80%, dan dokumentasi lengkap untuk pemeliharaan jangka panjang.'
    },
    {
      icon: 'refresh-cw',
      iconBg: 'rgba(230, 138, 73, 0.1)',
      iconColor: '#E68A49',
      title: 'Iterasi Cepat',
      desc: 'CI/CD otomatis, preview deploy per-branch, dan feedback loop <24 jam untuk perubahan fitur.'
    },
    {
      icon: 'headphones',
      iconBg: 'rgba(90, 158, 138, 0.1)',
      iconColor: '#5A9E8A',
      title: 'Dukungan Pasca-Luncurkan',
      desc: 'SLA dukungan 24/7, monitoring proaktif, dan roadmap peningkatan berkala tanpa biaya tersembunyi.'
    }
  ];

  const plans = [
    {
      name: 'Starter',
      badge: 'Populer untuk MVP',
      price: 'Rp 15 Juta',
      period: '/proyek',
      features: [
        'Desain UI/UX Custom (5 Halaman)',
        'Frontend Development (React/Vue)',
        'Backend API (Node.js/Go)',
        'Database Setup & Migration',
        'Admin Panel Basic',
        'Deploy & Domain Setup',
        '2x Revisi Mayor',
        'Dukungan 1 Bulan'
      ],
      badgeTop: false,
      highlight: false,
      ctaText: 'Mulai Proyek',
      ctaVariant: 'default'
    },
    {
      name: 'Professional',
      badge: 'Rekomendasi Kami',
      price: 'Rp 35 Juta',
      period: '/proyek',
      features: [
        'Semua fitur Starter',
        'Desain System & Component Library',
        'Advanced Animations & Micro-interactions',
        'Authentication & Role Management',
        'Real-time Features (WebSocket)',
        'Payment Gateway Integration',
        'Automated Testing (Unit + E2E)',
        'CI/CD Pipeline Setup',
        'Performance Optimization',
        '4x Revisi Mayor',
        'Dukungan 3 Bulan',
        'Dokumentasi Teknis Lengkap'
      ],
      badgeTop: true,
      badgeTopText: 'Best Value',
      highlight: true,
      ctaText: 'Pilih Paket Ini',
      ctaVariant: 'highlight'
    },
    {
      name: 'Enterprise',
      badge: 'Skala Besar',
      price: 'Custom',
      period: '',
      features: [
        'Semua fitur Professional',
        'Arsitektur Microservices',
        'Multi-tenant & White-label Ready',
        'Advanced Security Audit',
        'Load Testing & Stress Testing',
        'Disaster Recovery Planning',
        'Dedicated Team Assignment',
        'SLA 99.9% Uptime',
        'On-premise Deployment Option',
        'Unlimited Revisi',
        'Dukungan 12 Bulan',
        'Knowledge Transfer & Training'
      ],
      badgeTop: false,
      highlight: false,
      ctaText: 'Hubungi Kami',
      ctaVariant: 'default'
    }
  ];

  const faqs = [
    {
      question: 'Berapa lama waktu pengerjaan sebuah proyek?',
      answer: 'Waktu pengerjaan bervariasi tergantung kompleksitas: Starter ~3-6 minggu, Professional ~6-12 minggu, Enterprise ~3-6 bulan. Kami memberikan timeline detail setelah discovery call.'
    },
    {
      question: 'Apakah kami bisa request revisi di tengah pengerjaan?',
      answer: 'Tentu. Kami menerapkan metodologi Agile dengan sprint 2 mingguan. Setiap sprint berakhir dengan demo dan sesi feedback, sehingga revisi bisa dilakukan secara bertahap dan terkontrol.'
    },
    {
      question: 'Teknologi apa yang digunakan Mabe Productions?',
      answer: 'Stack utama: React/Next.js, TypeScript, Node.js/Go, PostgreSQL/MongoDB, Tailwind CSS, Docker, AWS/GCP. Kami juga menggunakan Vue, Flutter, atau stack lain sesuai kebutuhan proyek.'
    },
    {
      question: 'Bagaimana sistem pembayarannya?',
      answer: 'Pembayaran bertahap: 30% upfront (kontrak), 40% midpoint (milestone), 30% delivery. Untuk Enterprise, skema custom tersedia. Kami terima transfer bank & gateway pembayaran digital.'
    },
    {
      question: 'Apakah kode sumber menjadi milik klien?',
      answer: 'Ya, 100%. Seluruh source code, desain, akses repositori, credentials, dan dokumentasi diserahkan penuh kepada klien tanpa lisensi terbatas.'
    },
    {
      question: 'Apakah ada biaya tersembunyi setelah proyek selesai?',
      answer: 'Tidak. Harga yang disepakati di kontrak sudah final. Biaya opsional hanya untuk: perpanjangan dukungan, fitur baru, atau scaling infrastruktur—semua dengan aproval tertulis terlebih dahulu.'
    }
  ];

  const quickLinks = {
    layanan: ['Custom Web App', 'Mobile App', 'Sistem Enterprise', 'Game Development', 'UI/UX Design', 'DevOps & Cloud'],
    perusahaan: ['Tentang Kami', 'Portofolio', 'Tim Kami', 'Karir', 'Blog', 'Kebijakan Privasi'],
    dukungan: ['Pusat Bantuan', 'Dokumentasi', 'Status Sistem', 'Lapor Bug', 'Request Fitur', 'Kontak Sales']
  };

  // ========================================
  // SVG Icons (replacing Lucide React)
  // ========================================

  const icons = {
    'book-open': `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>`,
    'menu': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`,
    'x': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    'arrow-right': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
    'play': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
    'check-circle': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
    'send': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`,
    'message-circle': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
    'chevron-down': `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`,
    'layout-dashboard': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect></svg>`,
    'database': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
    'shield-check': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 12 15 15 9"></polyline></svg>`,
    'zap': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    'users': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
    'bar-chart-2': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
    'target': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>`,
    'code': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    'refresh-cw': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>`,
    'headphones': `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>`,
    'instagram': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    'linkedin': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    'github': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
    'twitter': `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>`,
    'mail': `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="M22 6L12 13L2 6"></path></svg>`,
    'map-pin': `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    'phone': `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
    'clock': `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    'whatsapp': `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`
  };

  // ========================================
  // Utility Functions
  // ========================================

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  function createElement(html) {
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    return template.content.firstChild;
  }

  function debounce(fn, delay) {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function throttle(fn, limit) {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // ========================================
  // Intersection Observer for Scroll Animations
  // ========================================

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  });

  function observeRevealElements() {
    $$('.reveal, .reveal-left, .reveal-right, .reveal-stagger, .section-header, .stats-grid, .timeline-section, .benefits-grid, .pricing-grid, .faq-accordion, .consultation-form-wrapper, .portfolio-grid, .hero-left, .hero-right').forEach(el => {
      revealObserver.observe(el);
    });
  }

  // Timeline item observer (separate for left/right animation)
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        timelineObserver.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -15% 0px',
    threshold: 0.1
  });

  function observeTimelineItems() {
    $$('.timeline-item').forEach(item => {
      timelineObserver.observe(item);
    });
  }

  // ========================================
  // Animated Counter
  // ========================================

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  function animateCounter(element) {
    const valueEl = element.querySelector('.stat-value');
    const suffixEl = element.querySelector('.stat-suffix');
    if (!valueEl) return;

    const targetText = valueEl.textContent;
    const target = parseFloat(targetText);
    const hasDecimal = targetText.includes('.');
    const suffix = suffixEl ? suffixEl.textContent : '';
    const duration = 1800;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      if (hasDecimal) {
        valueEl.textContent = current.toFixed(1);
      } else {
        valueEl.textContent = Math.floor(current);
      }

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        valueEl.textContent = targetText;
      }
    }

    requestAnimationFrame(updateCounter);
  }

  function observeCounters() {
    $$('.stat-card').forEach(card => counterObserver.observe(card));
  }

  // ========================================
  // Progress Bar
  // ========================================

  const progressBarFill = $('.progress-bar-fill');

  function updateProgressBar() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollTop / docHeight;
    if (progressBarFill) {
      progressBarFill.style.transform = `scaleX(${progress})`;
    }
  }

  // ========================================
  // Navbar Scroll Effect
  // ========================================

  const navbar = $('.navbar');
  let lastScrollY = 0;

  function handleNavbarScroll() {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScrollY = currentScrollY;
  }

  // ========================================
  // Mobile Menu Toggle
  // ========================================

  const navToggle = $('#nav-toggle');
  const navMobile = $('#nav-mobile');

  function toggleMobileMenu() {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navMobile.classList.toggle('open');
    document.body.style.overflow = isExpanded ? '' : 'hidden';
  }

  function closeMobileMenu() {
    navToggle.setAttribute('aria-expanded', 'false');
    navMobile.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ========================================
  // Smooth Scroll Navigation
  // ========================================

  function handleSmoothScroll(e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (href === '#') return;

    const target = $(href);
    if (target) {
      e.preventDefault();
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      closeMobileMenu();
    }
  }

  // ========================================
  // Hasil Karya - Infinite Marquee (Desktop)
  // ========================================

  function renderMarquee() {
    const marqueeTrack = $('.marquee-track');
    if (!marqueeTrack) return;

    // Duplicate items for seamless loop
    const items = [...karyaList, ...karyaList];
    marqueeTrack.innerHTML = items.map(item => `
      <article class="karya-card" style="width: 380px; min-width: 380px;">
        <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="karya-card-link">
          <div class="karya-image-wrapper">
            <img src="${item.image}" alt="${item.title}" class="karya-image" loading="lazy">
            <div class="karya-overlay"></div>
            <div class="karya-content">
              <h3 class="karya-title">${item.title}</h3>
              <p class="karya-description">${item.description}</p>
            </div>
          </div>
        </a>
      </article>
    `).join('');
  }

  function renderMobileKaryaCards() {
    const container = $('#karya-mobile-cards');
    if (!container) return;

    container.innerHTML = karyaList.map((item, index) => `
      <article class="karya-card-mobile reveal-stagger" style="transition-delay: ${index * 0.12}s;">
        <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="karya-card-mobile-link">
          <div class="karya-mobile-image-wrapper">
            <img src="${item.image}" alt="${item.title}" class="karya-mobile-image" loading="lazy">
          </div>
          <div class="karya-mobile-content">
            <span class="karya-mobile-category">${item.category}</span>
            <h3 class="karya-mobile-title">${item.title}</h3>
            <p class="karya-mobile-description">${item.description}</p>
          </div>
          <div class="karya-mobile-footer">
            <span class="karya-mobile-footer-label">Lihat Proyek</span>
            <span class="karya-mobile-footer-btn">
              Lihat Detail ${icons['arrow-right']}
            </span>
          </div>
        </a>
      </article>
    `).join('');

    // Re-observe new elements
    observeRevealElements();
  }

  // ========================================
  // Portfolio Highlights
  // ========================================

  function renderPortfolioHighlights() {
    const container = $('#portfolio-highlights');
    if (!container) return;

    container.innerHTML = productHighlights.map(item => `
      <div class="portfolio-highlight">
        <div class="portfolio-highlight-icon">
          ${icons[item.icon]}
        </div>
        <div class="portfolio-highlight-text">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      </div>
    `).join('');
  }

  // ========================================
  // Milestones - Stats & Timeline
  // ========================================

  function renderStats() {
    const container = $('#stats-grid');
    if (!container) return;

    container.innerHTML = stats.map((stat, index) => `
      <div class="stat-card reveal" style="transition-delay: ${index * 0.1}s;">
        <div class="stat-value">${stat.value}</div>
        ${stat.suffix ? `<span class="stat-suffix">${stat.suffix}</span>` : ''}
        <p>${stat.label}</p>
      </div>
    `).join('');

    observeCounters();
  }

  function renderTimeline() {
    const container = $('#timeline-container');
    if (!container) return;

    container.innerHTML = milestones.map((item, index) => `
      <div class="timeline-item ${index % 2 === 1 ? 'timeline-item-reverse' : ''}">
        <div class="timeline-dot">
          <span class="timeline-dot-number">${index + 1}</span>
        </div>
        <article class="timeline-content">
          <span class="timeline-year" style="background: ${index % 2 === 0 ? 'rgba(61, 122, 104, 0.1); color: #3D7A68' : 'rgba(230, 138, 73, 0.15); color: #E68A49'}">${item.year}</span>
          <h3 class="timeline-title">${item.title}</h3>
          <p class="timeline-desc">${item.desc}</p>
        </article>
      </div>
    `).join('');

    observeTimelineItems();
  }

  // ========================================
  // Benefits
  // ========================================

  function renderBenefits() {
    const container = $('#benefits-grid');
    if (!container) return;

    container.innerHTML = benefits.map((benefit, index) => `
      <article class="benefit-card reveal" style="transition-delay: ${index * 0.12}s;">
        <div class="benefit-icon-wrapper" style="background: ${benefit.iconBg};">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${benefit.iconColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[benefit.icon].match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1]}</svg>
        </div>
        <h3 class="benefit-title">${benefit.title}</h3>
        <p class="benefit-desc">${benefit.desc}</p>
      </article>
    `).join('');
  }

  // ========================================
  // Pricing
  // ========================================

  function renderPricing() {
    const container = $('#pricing-grid');
    if (!container) return;

    container.innerHTML = plans.map((plan, index) => `
      <article class="pricing-card ${plan.highlight ? 'highlight' : 'default'} reveal" style="transition-delay: ${index * 0.14}s;">
        ${plan.badgeTop ? `<div class="pricing-badge-top">${plan.badgeTopText || 'Best Value'} ${icons['check-circle']}</div>` : ''}
        <div class="pricing-card-inner">
          ${plan.badge ? `<span class="pricing-badge">${plan.badge}</span>` : ''}
          <h3 class="pricing-title">${plan.name}</h3>
          <div style="margin-bottom: 1.5rem;">
            <span style="font-family: var(--font-heading); font-weight: 800; font-size: 3rem; line-height: 1; color: ${plan.highlight ? 'var(--color-white)' : 'var(--color-slate)'};">${plan.price}</span>
            <span style="font-size: 0.875rem; color: ${plan.highlight ? 'rgba(255,255,255,0.6)' : 'var(--color-muted)'};">${plan.period}</span>
          </div>
          <ul class="pricing-features" style="list-style: none;">
            ${plan.features.map(feature => `
              <li class="pricing-feature">
                <div class="pricing-feature-icon">
                  ${icons['check-circle']}
                </div>
                <span class="pricing-feature-text">${feature}</span>
              </li>
            `).join('')}
          </ul>
          <button class="pricing-btn" data-plan="${plan.name}">${plan.ctaText} ${icons['arrow-right']}</button>
        </div>
      </article>
    `).join('');
  }

  // ========================================
  // FAQ Accordion
  // ========================================

  function renderFAQ() {
    const container = $('#faq-accordion');
    if (!container) return;

    container.innerHTML = faqs.map((faq, index) => `
      <div class="faq-item" data-index="${index}">
        <button class="faq-question" aria-expanded="false" aria-controls="faq-answer-${index}">
          <span>${faq.question}</span>
          ${icons['chevron-down']}
        </button>
        <div class="faq-answer" id="faq-answer-${index}" role="region">
          <div class="faq-answer-inner">
            ${faq.answer}
          </div>
        </div>
      </div>
    `).join('');

    // Add click handlers
    $$('.faq-question').forEach(btn => {
      btn.addEventListener('click', toggleFAQ);
    });
  }

  function toggleFAQ(e) {
    const btn = e.currentTarget;
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // Close all other items
    $$('.faq-item').forEach(otherItem => {
      if (otherItem !== item) {
        otherItem.classList.remove('open');
        otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      }
    });

    // Toggle current item
    item.classList.toggle('open');
    btn.setAttribute('aria-expanded', !isOpen);
  }

  // ========================================
  // Consultation Form
  // ========================================

  let selectedUserType = '';

  function initConsultationForm() {
    const form = $('#consultation-form');
    const successState = $('#form-success');
    const userTypeButtons = $$('.user-type-btn');
    const submitBtn = $('.form-submit');

    if (!form) return;

    // User type selection
    userTypeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        userTypeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedUserType = btn.dataset.type;
        validateForm();
      });
    });

    // Form validation on input
    $$('.form-input, .form-select, .form-textarea').forEach(input => {
      input.addEventListener('input', validateForm);
      input.addEventListener('change', validateForm);
    });

    // Form submission
    form.addEventListener('submit', handleFormSubmit);

    function validateForm() {
      const name = $('#form-name').value.trim();
      const projectType = $('#form-project-type').value;
      const message = $('#form-message').value.trim();

      const isValid = name && projectType && selectedUserType && message;
      submitBtn.disabled = !isValid;
    }

    async function handleFormSubmit(e) {
      e.preventDefault();
      if (submitBtn.disabled) return;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `${icons['spinner']} Mengirim...`;

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Build WhatsApp message
      const formData = {
        name: $('#form-name').value.trim(),
        projectType: $('#form-project-type').value,
        userType: selectedUserType,
        message: $('#form-message').value.trim()
      };

      const waMessage = `Halo Mabe Productions! Saya ${formData.name} (${formData.userType}) tertarik dengan ${formData.projectType || 'layanan Anda'}. ${formData.message}`;

      const encodedMessage = encodeURIComponent(waMessage);
      const waUrl = `https://wa.me/6281234567890?text=${encodedMessage}`;

      // Show success state
      form.style.display = 'none';
      const successState = $('#form-success');
      if (successState) {
        successState.style.display = 'block';
        successState.classList.remove('hidden');
        successState.classList.add('success-state');
        // Update the success message with user's name
        const successName = $('#success-name');
        if (successName) {
          successName.textContent = `Terima kasih, ${formData.name}!`;
        }
      }

      // Update WhatsApp button
      const waBtn = $('#whatsapp-btn');
      if (waBtn) {
        waBtn.href = waUrl;
      }
    }
  }

  // ========================================
  // Footer - Dynamic Year
  // ========================================

  function updateFooterYear() {
    const yearEl = $('#current-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  function renderFooterLinks() {
    // Layanan
    const layananContainer = $('#footer-layanan');
    if (layananContainer) {
      layananContainer.innerHTML = quickLinks.layanan.map(link => `
        <li><a href="#" class="footer-link">${link}</a></li>
      `).join('');
    }

    // Perusahaan
    const perusahaanContainer = $('#footer-perusahaan');
    if (perusahaanContainer) {
      perusahaanContainer.innerHTML = quickLinks.perusahaan.map(link => `
        <li><a href="#" class="footer-link">${link}</a></li>
      `).join('');
    }

    // Dukungan
    const dukunganContainer = $('#footer-dukungan');
    if (dukunganContainer) {
      dukunganContainer.innerHTML = quickLinks.dukungan.map(link => `
        <li><a href="#" class="footer-link">${link}</a></li>
      `).join('');
    }
  }

  // ========================================
  // Parallax Effect for Hero
  // ========================================

  function handleParallax() {
    const heroRight = $('.hero-right');
    if (!heroRight) return;

    const scrollY = window.scrollY;
    const heroSection = $('#beranda');
    if (!heroSection) return;

    const rect = heroSection.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;

    const progress = 1 - (rect.top / window.innerHeight);
    const translateY = Math.min(progress * 80, 80);
    heroRight.style.transform = `translateY(${translateY}px)`;
  }

  // ========================================
  // Initialize Everything
  // ========================================

  function init() {
    // Render all dynamic content
    renderMarquee();
    renderMobileKaryaCards();
    renderPortfolioHighlights();
    renderStats();
    renderTimeline();
    renderBenefits();
    renderPricing();
    renderFAQ();
    renderFooterLinks();
    updateFooterYear();

    // Initialize form
    initConsultationForm();

    // Set up scroll listeners
    const scrollHandler = throttle(() => {
      updateProgressBar();
      handleNavbarScroll();
      handleParallax();
    }, 16); // ~60fps

    window.addEventListener('scroll', scrollHandler, { passive: true });

    // Set up event listeners
    if (navToggle) {
      navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Smooth scroll for all anchor links
    document.addEventListener('click', handleSmoothScroll);

    // Close mobile menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMobileMenu();
      }
    });

    // Close mobile menu when clicking overlay
    if (navMobile) {
      navMobile.addEventListener('click', (e) => {
        if (e.target === navMobile) {
          closeMobileMenu();
        }
      });
    }

    // Handle pricing button clicks
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.pricing-btn');
      if (btn) {
        const planName = btn.dataset.plan;
        // Scroll to consultation form
        const konsultasiSection = $('#konsultasi');
        if (konsultasiSection) {
          const navbarHeight = navbar.offsetHeight;
          const targetPosition = konsultasiSection.getBoundingClientRect().top + window.scrollY - navbarHeight;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }

        // Pre-select project type based on plan
        setTimeout(() => {
          const projectTypeSelect = $('#form-project-type');
          if (projectTypeSelect) {
            if (planName === 'Starter') projectTypeSelect.value = 'web-app';
            else if (planName === 'Professional') projectTypeSelect.value = 'mobile-app';
            else if (planName === 'Enterprise') projectTypeSelect.value = 'enterprise';
            projectTypeSelect.dispatchEvent(new Event('change'));
          }
        }, 500);
      }
    });

    // Initial calls
    updateProgressBar();
    handleNavbarScroll();

    // Observe elements for animations
    observeRevealElements();
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();