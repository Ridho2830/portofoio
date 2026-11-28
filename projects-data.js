/**
 * Konfigurasi Data Proyek & Paket Unduhan — RAFLY.OS Portfolio
 * ------------------------------------------------------------
 * Cara menambahkan file asli (APK / ZIP) ke fitur Download:
 *   1. Taruh file .zip atau .apk di folder `downloads/` sesuai nama `localPath` di bawah,
 *      (misalnya: downloads/asak-ar.apk atau downloads/wms-pln-source.zip).
 *      Jika web dijalankan lewat server (XAMPP / Vercel / hosting), sistem akan
 *      OTOMATIS mendeteksi keberadaan file beserta ukurannya!
 *   2. Atau tempel link Google Drive / GitHub Releases pada properti `externalUrl`.
 *   3. Project Brief (.md) selalu aktif & bisa diunduh kapan saja (termasuk saat offline).
 */

window.PORTFOLIO_PROJECTS = [
  {
    id: 'wms-pln',
    code: 'PRJ-01',
    shortLabel: 'WMS PLN',
    title: 'WMS PLN (Warehouse Management System)',
    category: 'Web Enterprise',
    accent: 'cobalt',
    year: '2024 - 2025 (PKL)',
    role: 'Full-Stack Web Developer (PKL Squad)',
    org: 'PT PLN Indonesia Power UBP Jeranjang',
    status: 'DEPLOYED',
    image: 'assets/wms-pln.png',
    summary:
      'Aplikasi manajemen pergudangan untuk mendukung alur keluar-masuk barang, pencatatan stock opname, dan laporan audit logistik di PT PLN Indonesia Power UBP Jeranjang.',
    description:
      'Aplikasi manajemen pergudangan komprehensif untuk mendukung efisiensi alur keluar-masuk barang, pencatatan stock opname, dan laporan audit logistik PLN. Dikembangkan saat Praktik Kerja Lapangan (PKL) di PT PLN Indonesia Power UBP Jeranjang menggunakan stack PHP/Laravel, MySQL, dan JavaScript.',
    highlights: [
      'Pencatatan transaksi barang masuk, keluar, dan mutasi gudang terstruktur',
      'Fitur stock opname berkala serta pelaporan audit logistik siap cetak',
      'Hak akses berbasis peran (role-based access) untuk admin & petugas gudang'
    ],
    tags: ['PHP / Laravel', 'MySQL', 'JavaScript', 'Enterprise Web'],
    liveUrl: '',
    repoUrl: 'https://github.com/ridho2830',
    downloads: [
      {
        id: 'wms-source',
        label: 'Source Code Package (.zip)',
        format: 'ZIP',
        localPath: 'downloads/wms-pln-source.zip',
        externalUrl: '',
        note: 'Arsip source code Laravel + skema database MySQL'
      },
      {
        id: 'wms-brief',
        label: 'Project Dossier & Arsitektur (.md)',
        format: 'MD',
        localPath: 'downloads/wms-pln-brief.md',
        externalUrl: '',
        isBrief: true,
        note: 'Dokumentasi ringkas fitur, stack, dan peran pengembangan'
      }
    ]
  },
  {
    id: 'asak-ar',
    code: 'PRJ-02',
    shortLabel: 'ASAK AR',
    title: 'ASAK (Aksara Sasak Augmented Reality)',
    category: 'AR / Unity',
    accent: 'magenta',
    year: '2025',
    role: 'Lead AR Developer & Unity Programmer',
    org: 'HKI Kemenkumham: 000788321 • Juara Inovasi Daerah',
    status: 'HKI REGISTERED',
    image: 'assets/asak.png',
    summary:
      'Media edukasi pelestarian Aksara Sasak berbasis Augmented Reality (AR) 3D untuk Android. Juara II Inovasi Daerah Kota Mataram 2025 & Juara BudayaGo! 2025.',
    description:
      'Inovasi pembelajaran interaktif berbasis AR untuk mempermudah generasi muda mengenal, menulis, dan melestarikan Aksara Sasak. Meraih Juara II Inovasi Daerah Kota Mataram 2025 dan Juara BudayaGo! 2025. Terdaftar resmi HKI Kemenkumham RI (000788321).',
    highlights: [
      'Pelacakan kartu marker 3D real-time menggunakan Unity 3D & Vuforia Engine',
      'Juara II Inovasi Daerah Kota Mataram 2025 & Juara Bersama BudayaGo! 2025',
      'Terdaftar resmi Hak Kekayaan Intelektual (HKI) Kemenkumham RI No. 000788321'
    ],
    tags: ['Unity 3D', 'C#', 'Vuforia AR', 'Android SDK'],
    liveUrl: '',
    repoUrl: 'https://github.com/ridho2830',
    downloads: [
      {
        id: 'asak-apk',
        label: 'Android Installer (.apk)',
        format: 'APK',
        localPath: 'downloads/asak-ar.apk',
        externalUrl: '',
        note: 'Build aplikasi Android siap instal + marker AR'
      },
      {
        id: 'asak-source',
        label: 'Unity Project / Assets (.zip)',
        format: 'ZIP',
        localPath: 'downloads/asak-ar-project.zip',
        externalUrl: '',
        note: 'Paket skrip C# dan struktur proyek Unity 3D'
      },
      {
        id: 'asak-brief',
        label: 'Project Dossier & Info HKI (.md)',
        format: 'MD',
        localPath: 'downloads/asak-ar-brief.md',
        externalUrl: '',
        isBrief: true,
        note: 'Ringkasan teknis AR, prestasi, dan data pendaftaran HKI'
      }
    ]
  },
  {
    id: 'reservasi-kampus',
    code: 'PRJ-03',
    shortLabel: 'RESERVASI',
    title: 'Reservasi Fasilitas Kampus FT-UNRAM',
    category: 'Web App',
    accent: 'emerald',
    year: '2024',
    role: 'Backend & Full-Stack Developer',
    org: 'Fakultas Teknik Universitas Mataram',
    status: 'IMPLEMENTED',
    image: 'assets/reservasikampus.png',
    summary:
      'Sistem peminjaman ruang kuliah, laboratorium, dan aula kampus FT-UNRAM secara real-time untuk mencegah bentrok jadwal dan mempercepat verifikasi.',
    description:
      'Platform digital untuk mengelola pemesanan ruang kuliah, laboratorium, dan aula kampus secara transparan dan real-time. Mencegah konflik jadwal perkuliahan, praktikum laboratorium, serta kegiatan ormawa dengan alur verifikasi birokrasi digital.',
    highlights: [
      'Deteksi bentrok jadwal otomatis pada slot ruang dan jam yang sama',
      'Alur pengajuan hingga persetujuan peminjaman transparan berbasis status',
      'Dashboard pengelolaan inventaris ruang kuliah, lab, dan aula fakultas'
    ],
    tags: ['PHP / Laravel', 'MySQL', 'HTML5 / CSS3', 'Booking Engine'],
    liveUrl: '',
    repoUrl: 'https://github.com/ridho2830',
    downloads: [
      {
        id: 'reservasi-source',
        label: 'Source Code Package (.zip)',
        format: 'ZIP',
        localPath: 'downloads/reservasi-kampus-source.zip',
        externalUrl: '',
        note: 'Source code aplikasi booking Laravel + migrasi database'
      },
      {
        id: 'reservasi-brief',
        label: 'Project Dossier & Alur Sistem (.md)',
        format: 'MD',
        localPath: 'downloads/reservasi-kampus-brief.md',
        externalUrl: '',
        isBrief: true,
        note: 'Ringkasan modul booking, validasi jadwal, dan tech stack'
      }
    ]
  },
  {
    id: 'kimiar',
    code: 'PRJ-04',
    shortLabel: 'KimiAR',
    title: 'KimiAR — Media Edukasi Kimia AR',
    category: 'AR / Unity 6',
    accent: 'mustard',
    year: '2025',
    role: 'AR & Game Logic Developer (Unity 6.4)',
    org: 'Android Build Release (APK)',
    status: 'COMPLETED',
    image: 'assets/kimiar.png',
    summary:
      'Aplikasi mobile Augmented Reality untuk memvisualisasikan struktur molekul dan reaksi kimia 3D secara gamified menggunakan Unity 6.4.',
    description:
      'Aplikasi mobile berbasis Augmented Reality untuk memvisualisasikan struktur molekul dan reaksi kimia secara interaktif 3D. Dibangun menggunakan Unity 6.4 untuk platform Android dengan fitur Mulai Permainan, Panduan, dan konten edukasi kimia yang gamified.',
    highlights: [
      'Visualisasi model 3D molekul & interaksi reaksi kimia langsung dari kamera Android',
      'Dibangun di Unity 6.4 dengan arsitektur C# modular dan UI ramah pelajar',
      'Dilengkapi mode Mulai Permainan serta Panduan penggunaan interaktif'
    ],
    tags: ['Unity 6.4', 'C#', 'Augmented Reality', 'Android APK'],
    liveUrl: '',
    repoUrl: 'https://github.com/ridho2830',
    downloads: [
      {
        id: 'kimiar-apk',
        label: 'Android Installer (.apk)',
        format: 'APK',
        localPath: 'downloads/kimiar.apk',
        externalUrl: '',
        note: 'Build Android APK KimiAR (Unity 6.4)'
      },
      {
        id: 'kimiar-source',
        label: 'Source & Unity Scripts (.zip)',
        format: 'ZIP',
        localPath: 'downloads/kimiar-source.zip',
        externalUrl: '',
        note: 'Arsip skrip logika C# dan konfigurasi scene Unity'
      },
      {
        id: 'kimiar-brief',
        label: 'Project Dossier & Fitur (.md)',
        format: 'MD',
        localPath: 'downloads/kimiar-brief.md',
        externalUrl: '',
        isBrief: true,
        note: 'Spesifikasi aplikasi KimiAR dan modul pembelajaran'
      }
    ]
  },
  {
    id: 'nongki-mataram',
    code: 'PRJ-05',
    shortLabel: 'NONGKI',
    title: 'Nongki Mataram — Kuliner & Spot Nugas',
    category: 'Next.js Web',
    accent: 'cobalt',
    year: '2026',
    role: 'Frontend & Next.js Developer',
    org: 'Live Production • Vercel',
    status: 'LIVE PRODUCTION',
    image: 'assets/nongki-mataram.png',
    summary:
      'Direktori kuliner dan kurasi tempat nongkrong / cafe nugas dengan filter WiFi, colokan, kawasan, dan harga ramah mahasiswa di Kota Mataram.',
    description:
      'Platform web rekomendasi kuliner dan tempat nongkrong di Mataram, Lombok. Mempermudah mahasiswa dan anak kos menemukan tempat makan enak, cafe nyaman untuk nugas dengan banyak colokan & WiFi cepat, filter kawasan, peta lokasi, serta kategori hemat.',
    highlights: [
      'Filter cerdas berdasarkan kawasan Mataram, fasilitas WiFi/colokan, & kisaran budget',
      'Dirancang cepat & responsif dengan Next.js, React, dan Tailwind CSS di Vercel',
      'Kurasi khusus kebutuhan mahasiswa dan pekerja remote lokal di Lombok'
    ],
    tags: ['Next.js / React', 'Tailwind CSS', 'Vercel', 'Directory Engine'],
    liveUrl: 'https://nongki-mataram.vercel.app',
    repoUrl: 'https://github.com/ridho2830',
    downloads: [
      {
        id: 'nongki-source',
        label: 'Source Code Package (.zip)',
        format: 'ZIP',
        localPath: 'downloads/nongki-mataram-source.zip',
        externalUrl: '',
        note: 'Arsip source code Next.js + Tailwind CSS'
      },
      {
        id: 'nongki-brief',
        label: 'Project Dossier & Link Live (.md)',
        format: 'MD',
        localPath: 'downloads/nongki-mataram-brief.md',
        externalUrl: '',
        isBrief: true,
        note: 'Detail arsitektur direktori, fitur filter, dan URL produksi'
      }
    ]
  },
  {
    id: 'laptopwise',
    code: 'PRJ-06',
    shortLabel: 'LAPTOWISE',
    title: 'LaptoWise — AI Laptop & TCO Advisor',
    category: 'AI / Full-Stack',
    accent: 'magenta',
    year: '2026',
    role: 'Full-Stack Developer & AI Integrator',
    org: 'Live Production • Next.js 16 + Gemini API',
    status: 'LIVE PRODUCTION',
    image: 'assets/laptopwise.png',
    summary:
      'Platform rekomendasi laptop independen dengan Google Gemini API, skor deterministik 5 dimensi hardware, dan kalkulasi Total Cost of Ownership (TCO 2–5 tahun).',
    description:
      'Platform web cerdas independen tanpa sponsor merek berbasis Next.js 16 untuk memilih laptop berdasarkan data spesifikasi riil dan kalkulasi Total Cost of Ownership (TCO 2–5 tahun mencakup biaya pasta termal, servis kipas, baterai, & depresiasi). Terintegrasi penuh dengan Google Gemini API (AI Advisor) dan Supabase.',
    highlights: [
      'Algoritma penilaian deterministik 5 dimensi hardware (skor normalisasi 0–100%)',
      'Kalkulator TCO 2–5 tahun termasuk estimasi servis berkala, baterai, & depresiasi',
      'Konsultasi interaktif real-time menggunakan Google Gemini API + backend Supabase'
    ],
    tags: ['Next.js 16', 'TypeScript', 'Gemini API', 'Supabase', 'Tailwind CSS'],
    liveUrl: 'https://laptopwise01.vercel.app/',
    repoUrl: 'https://github.com/ridho2830',
    downloads: [
      {
        id: 'laptopwise-source',
        label: 'Source Code Package (.zip)',
        format: 'ZIP',
        localPath: 'downloads/laptopwise-source.zip',
        externalUrl: '',
        note: 'Arsip source code Next.js 16, TypeScript, & integrasi Gemini'
      },
      {
        id: 'laptopwise-brief',
        label: 'Project Dossier & TCO Spec (.md)',
        format: 'MD',
        localPath: 'downloads/laptopwise-brief.md',
        externalUrl: '',
        isBrief: true,
        note: 'Dokumentasi algoritma skoring 5 dimensi, TCO, & arsitektur AI'
      }
    ]
  }
];
