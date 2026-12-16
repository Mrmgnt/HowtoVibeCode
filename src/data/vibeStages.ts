export const MGNIFY_URL = 'https://mgnify.vercel.app';

export interface PromptTemplate {
  id: string;
  label: string;
  contextNote: string;
  content: string;
}

export interface VibeStage {
  number: number;
  code: string;
  anchorId: string;
  shortTitle: string;
  title: string;
  isOptional?: boolean;
  phaseGroup: 'Perumusan & Desain' | 'Implementasi & Rilis';
  tools: string[];
  summary: string;
  deliverable: string;
  checklist: string[];
  prompts: PromptTemplate[];
}

export interface CorePrinciple {
  index: string;
  title: string;
  summary: string;
  practice: string;
}

export const CODING_AGENTS = ['Gemini', 'Antigravity', 'Codex', 'Windsurf', 'Claude Code'];

export const CORE_PRINCIPLES: CorePrinciple[] = [
  {
    index: 'P-01',
    title: 'Perencanaan Sebelum Penulisan Kode',
    summary:
      'Agen AI bekerja paling akurat ketika memiliki acuan tertulis yang pasti. Mulailah setiap proyek atau fitur besar dari dokumen kebutuhan produk (PRD) dan aktifkan mode perencanaan (seperti Shift + Tab pada Codex atau perintah /plan pada Antigravity) sebelum menyentuh kode.',
    practice: 'Simpan berkas PRD di dalam folder proyek agar agen dapat membacanya langsung tanpa pengulangan instruksi.',
  },
  {
    index: 'P-02',
    title: 'Arah Desain Eksplisit & Penyaring Anti-Slop',
    summary:
      'Tanpa panduan visual yang jelas, model AI cenderung menghasilkan antarmuka seragam yang mudah ditebak. Pisahkan identitas visual produk ke dalam berkas DESIGN.md, lalu gunakan skill anti-slop agar tata letak, kontras warna, dan gaya bahasa tetap terukur.',
    practice: 'Pastikan setiap tombol memiliki fungsi nyata, setiap teks terbaca jelas, dan tidak ada tautan kosong.',
  },
  {
    index: 'P-03',
    title: 'Arsitektur Sederhana & State Terpusat',
    summary:
      'Susun komponen antarmuka secara bertingkat (Atomic Design), kelola data global secara rapi menggunakan Redux Toolkit (RTK), dan terapkan prinsip Caveman: pilih solusi paling ringkas yang menyelesaikan masalah tanpa ketergantungan pustaka berlebih.',
    practice: 'Struktur folder yang konsisten memudahkan agen menelusuri kode dan menekan risiko regresi.',
  },
  {
    index: 'P-04',
    title: 'Disiplin Satu Fokus per Percakapan',
    summary:
      'Percakapan yang terlalu panjang mencampur banyak topik sekaligus sehingga menguras kuota token dan menurunkan ketepatan jawaban. Pisahkan sesi obrolan berdasarkan tahapan kerja, misalnya satu sesi untuk frontend, satu sesi untuk backend, dan sesi baru khusus deployment.',
    practice: 'Lampirkan berkas referensi (@PRD.md atau @uiux/DESIGN.md) di awal sesi baru agar konteks tetap padat.',
  },
];

export const VIBE_STAGES: VibeStage[] = [
  {
    number: 1,
    code: '01',
    anchorId: 'tahap-1',
    shortTitle: 'Perencanaan (PRD)',
    title: 'Perencanaan & Penyusunan Dokumen PRD',
    phaseGroup: 'Perumusan & Desain',
    tools: ['mgnify by Razki', 'ChatGPT', 'Gemini', 'DeepSeek', 'Claude'],
    summary:
      'Tahap pertama menetapkan ruang lingkup aplikasi sebelum satu baris kode pun ditulis. Anda merumuskan gambaran produk, daftar fitur inti, alur pengguna, arsitektur sistem, diagram urutan proses, skema basis data, serta pilihan teknologi ke dalam satu dokumen Product Requirements Document (PRD).',
    deliverable: 'Berkas docs/PRD.md di dalam folder proyek sebagai rujukan utama seluruh tahap berikutnya.',
    checklist: [
      'Anda dapat memakai mgnify by Razki untuk menghasilkan dokumen PRD lengkap melalui sesi tanya-jawab terpandu tanpa merangkai prompt dari awal.',
      'Jika menulis manual di ChatGPT, Gemini, DeepSeek, atau Claude, minta AI mengajukan pertanyaan klarifikasi terlebih dahulu sebelum menyusun dokumen akhir.',
      'Pastikan skema tabel basis data dan pembagian peran pengguna sudah tertulis jelas di dalam PRD.',
    ],
    prompts: [
      {
        id: 'prompt-tahap-1-manual',
        label: 'Templat Prompt Manual (ChatGPT / Gemini / DeepSeek / Claude)',
        contextNote: 'Gunakan templat ini apabila Anda menyusun PRD secara manual melalui percakapan LLM.',
        content: `Saya ingin menyusun Product Requirements Document (PRD) untuk aplikasi web pencatatan keuangan pribadi.

Gambaran alur utamanya adalah sebagai berikut:
1. Pengguna membuka aplikasi dan mencatat transaksi pemasukan atau pengeluaran melalui formulir singkat (contoh: pembelian makan siang Rp25.000 pada kategori konsumsi).
2. Data transaksi tersimpan langsung ke basis data dan memperbarui ringkasan saldo.
3. Aplikasi menyediakan halaman ringkasan bulanan, laporan per kategori, serta daftar riwayat transaksi yang dapat dicari dan difilter.

Susun PRD yang mencakup bagian: Gambaran Umum, Kebutuhan Fungsional, Fitur Utama, Alur Pengguna, Arsitektur Sistem, Sequence Diagram, Skema Basis Data, dan Tech Stack. Sebelum menulis dokumen final, ajukan pertanyaan klarifikasi kepada saya terlebih dahulu agar spesifikasinya tepat.`,
      },
    ],
  },
  {
    number: 2,
    code: '02',
    anchorId: 'tahap-2',
    shortTitle: 'Desain UI/UX',
    title: 'Perancangan Antarmuka & Arah Visual (UI/UX)',
    phaseGroup: 'Perumusan & Desain',
    tools: ['Google Stitch', 'Figma AI', 'Claude Design'],
    summary:
      'Setelah spesifikasi produk selesai, terjemahkan kebutuhan fitur dari PRD menjadi rancangan antarmuka visual. Google Stitch dapat digunakan tanpa biaya untuk menghasilkan referensi layar, struktur HTML awal, serta spesifikasi warna dan tipografi yang konsisten.',
    deliverable: 'Folder uiux/ berisi tangkapan layar referensi, kode kerangka desain, dan berkas uiux/DESIGN.md.',
    checklist: [
      'Gunakan LLM untuk merangkum isi PRD menjadi deskripsi prompt desain yang terperinci sebelum dimasukkan ke Google Stitch.',
      'Unduh hasil rancangan (ZIP, HTML, atau gambar referensi) dan simpan rapi di dalam folder uiux/ pada proyek Anda.',
      'Pastikan uiux/DESIGN.md mencatat palet warna, pilihan tipografi, serta karakter antarmuka agar agen pengkodean memiliki pedoman visual yang tegas.',
    ],
    prompts: [
      {
        id: 'prompt-tahap-2-stitch',
        label: 'Prompt Perumus Instruksi Desain untuk Google Stitch',
        contextNote: 'Lampirkan berkas PRD Anda saat menjalankan prompt ini di ChatGPT, Gemini, atau Claude.',
        content: `Berdasarkan dokumen PRD terlampir, bantu saya menyusun prompt desain antarmuka aplikasi web untuk dijalankan di Google Stitch.

Sebelum memberikan prompt final untuk Google Stitch, tanyakan kepada saya terlebih dahulu mengenai:
1. Karakter visual dan suasana warna yang diinginkan (misalnya editorial hangat, bersih fungsional, atau mode gelap teknis).
2. Prioritas informasi utama pada layar pertama yang dilihat pengguna.
3. Tata letak navigasi untuk layar desktop dan ponsel.

Setelah saya menjawab, berikan prompt Google Stitch yang lengkap beserta draf aturan DESIGN.md untuk proyek ini.`,
      },
    ],
  },
  {
    number: 3,
    code: '03',
    anchorId: 'tahap-3',
    shortTitle: 'Frontend',
    title: 'Implementasi Antarmuka Frontend',
    phaseGroup: 'Implementasi & Rilis',
    tools: [...CODING_AGENTS, 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit'],
    summary:
      'Masuk ke lingkungan agen pengkodean (Antigravity, Codex, Windsurf, atau Claude Code) untuk membangun antarmuka aplikasi berdasarkan PRD dan folder uiux/. Fokus tahap ini adalah menerjemahkan rancangan layar menjadi komponen terstruktur yang responsif di ponsel maupun desktop.',
    deliverable: 'Kode komponen frontend modular (atoms, molecules, organisms), pengaturan state Redux Toolkit, dan tata letak responsif.',
    checklist: [
      'Arahkan agen untuk membaca berkas @docs/PRD.md dan @uiux/DESIGN.md sebelum membuat komponen.',
      'Terapkan pemisahan komponen Atomic Design dan gunakan skill anti-slop agar tidak ada tombol mati, kontras rendah, atau tata letak generik.',
      'Periksa tampilan pada ukuran layar ponsel, tablet, dan desktop sebelum berlanjut ke sisi server.',
    ],
    prompts: [
      {
        id: 'prompt-tahap-3-fe',
        label: 'Prompt Implementasi Frontend di Agen Pengkodean',
        contextNote: 'Jalankan dengan mode perencanaan aktif di Antigravity, Codex, Windsurf, atau Claude Code.',
        content: `Bangun antarmuka frontend aplikasi menggunakan React, TypeScript, Tailwind CSS, dan Redux Toolkit berdasarkan spesifikasi di @docs/PRD.md serta pedoman visual di @uiux/DESIGN.md.

Ketentuan pengerjaan:
1. Susun komponen dengan pola Atomic Design (atoms, molecules, organisms, pages).
2. Terapkan aturan skill antislop (mode during): pastikan kontras teks memenuhi standar WCAG AA, seluruh tombol dan navigasi berfungsi nyata, serta tampilan mobile responsif tanpa horizontal scroll.
3. Siapkan tampilan untuk kondisi memuat data (loading), data kosong (empty state), dan gagal memuat (error state).`,
      },
    ],
  },
  {
    number: 4,
    code: '04',
    anchorId: 'tahap-4',
    shortTitle: 'Backend',
    title: 'Pengembangan Backend & Skema Basis Data',
    phaseGroup: 'Implementasi & Rilis',
    tools: [...CODING_AGENTS, 'PostgreSQL', 'Docker'],
    summary:
      'Bangun fondasi penyimpanan data dan logika bisnis di sisi server sesuai skema yang telah disepakati di PRD. Tahap ini mencakup pembuatan tabel basis data, ORM atau layanan API (seperti Drizzle ORM, PostgreSQL, atau PostgREST), migrasi skema, serta data awal untuk pengujian lokal.',
    deliverable: 'Skema basis data, skrip migrasi dan seed, serta endpoint API yang telah diuji berjalan di lingkungan lokal.',
    checklist: [
      'Gunakan sesi percakapan baru khusus backend agar konteks agen terfokus pada skema data dan keamanan validasi input.',
      'Jalankan layanan basis data lokal (misalnya melalui Docker dengan port terisolasi) dan pastikan skrip migrasi berhasil dijalankan.',
      'Uji setiap endpoint menggunakan data awal (seed) sebelum dihubungkan ke komponen antarmuka.',
    ],
    prompts: [
      {
        id: 'prompt-tahap-4-be-1',
        label: 'Prompt 1: Pembuatan Skema & Endpoint Backend',
        contextNote: 'Membangun struktur layanan API dan definisi tabel berdasarkan PRD.',
        content: `Berdasarkan spesifikasi di @docs/PRD.md, bangun modul backend aplikasi ini menggunakan API route handlers, PostgreSQL / PostgREST, dan Drizzle ORM.

Sertakan validasi input pada setiap endpoint, penanganan pesan galat yang terstruktur, serta penyiapan konfigurasi koneksi basis data melalui variabel lingkungan (.env.example).`,
      },
      {
        id: 'prompt-tahap-4-be-2',
        label: 'Prompt 2: Kontainer Basis Data, Migrasi, & Seeding',
        contextNote: 'Menyiapkan basis data lokal yang siap diuji.',
        content: `Siapkan konfigurasi Docker untuk menjalankan PostgreSQL / PostgREST pada port khusus agar tidak bentrok dengan layanan lokal lain. Setelah kontainer aktif, jalankan migrasi skema, buat skrip data awal (seed) yang realistis untuk pengujian pengembangan, dan tambahkan skrip npm untuk membuka Drizzle Studio.`,
      },
    ],
  },
  {
    number: 5,
    code: '05',
    anchorId: 'tahap-5',
    shortTitle: 'Integrasi API',
    title: 'Integrasi API & Koneksi Data Frontend',
    phaseGroup: 'Implementasi & Rilis',
    tools: [...CODING_AGENTS, 'Redux Toolkit', 'PostgreSQL'],
    summary:
      'Hubungkan antarmuka frontend yang telah dibangun pada Tahap 03 dengan endpoint API nyata dari Tahap 04. Seluruh data contoh statis pada antarmuka dihapus dan digantikan oleh aliran data langsung dari basis data.',
    deliverable: 'Aliran baca-tulis data ujung ke ujung (end-to-end) antara formulir antarmuka, Redux Toolkit / RTK Query, dan basis data.',
    checklist: [
      'Hapus seluruh array atau objek data contoh (dummy data) dari kode komponen frontend.',
      'Pastikan indikator loading, tampilan saat daftar masih kosong, dan pesan pemulihan saat permintaan API gagal bekerja sesuai kondisi sebenarnya.',
      'Verifikasi bahwa aksi tambah, ubah, filter, dan hapus data langsung tercermin pada layar tanpa perlu memuat ulang halaman secara manual.',
    ],
    prompts: [
      {
        id: 'prompt-tahap-5-integrasi',
        label: 'Prompt Integrasi API ke Frontend',
        contextNote: 'Menghapus data statis dan menyambungkan aliran data nyata.',
        content: `Hubungkan seluruh halaman dan formulir frontend ke endpoint API backend yang telah kita buat menggunakan Redux Toolkit / RTK Query.

Ketentuan:
1. Hapus seluruh data statis (dummy data) pada komponen antarmuka dan ganti dengan data asli dari API.
2. Pastikan setiap aksi pengiriman formulir, pencarian, dan pemfilteran memperbarui tampilan secara sinkron.
3. Tampilkan pesan yang jelas pada kondisi loading, ketika belum ada data sama sekali, maupun ketika terjadi gangguan koneksi ke server.`,
      },
    ],
  },
  {
    number: 6,
    code: '06',
    anchorId: 'tahap-6',
    shortTitle: 'Autentikasi',
    title: 'Implementasi Autentikasi & Proteksi Akses',
    phaseGroup: 'Implementasi & Rilis',
    tools: CODING_AGENTS,
    summary:
      'Setelah fitur inti berjalan dengan data nyata, tambahkan lapisan identitas pengguna dan pembatasan hak akses. Pemisahan autentikasi ke tahap tersendiri mencegah kerumitan sesi menghambat pengujian fungsi dasar aplikasi di awal pengembangan.',
    deliverable: 'Alur masuk/daftar pengguna, manajemen sesi aman (misalnya menggunakan Better Auth), serta proteksi halaman dan endpoint API.',
    checklist: [
      'Lindungi baik rute halaman frontend maupun endpoint API backend agar data pengguna terisolasi sesuai sesi yang sah.',
      'Pastikan formulir masuk dan pendaftaran memiliki label yang jelas, pesan validasi spesifik, dan dapat dioperasikan penuh menggunakan papan ketik.',
      'Uji skenario masuk, keluar (logout), serta pengalihan otomatis ketika sesi kedaluwarsa.',
    ],
    prompts: [
      {
        id: 'prompt-tahap-6-auth',
        label: 'Prompt Implementasi Autentikasi Menyeluruh',
        contextNote: 'Mengamankan halaman frontend dan endpoint backend berdasarkan PRD.',
        content: `Implementasikan sistem autentikasi pengguna menggunakan Better Auth sesuai kebutuhan peran pengguna di @docs/PRD.md.

Ketentuan:
1. Buat halaman masuk dan pendaftaran yang mengikuti pedoman visual @uiux/DESIGN.md lengkap dengan validasi input yang jelas.
2. Lindungi seluruh rute aplikasi yang membutuhkan sesi login serta tambahkan pemeriksaan sesi pada setiap endpoint API agar pengguna hanya dapat mengakses datanya sendiri.
3. Sediakan fungsi keluar (logout) yang membersihkan sesi dengan benar.`,
      },
    ],
  },
  {
    number: 7,
    code: '07',
    anchorId: 'tahap-7',
    shortTitle: 'Deployment',
    title: 'Persiapan Rilis & Publikasi (Deployment)',
    phaseGroup: 'Implementasi & Rilis',
    tools: [...CODING_AGENTS, 'GitHub', 'Vercel'],
    summary:
      'Buka sesi percakapan baru khusus untuk proses rilis agar agen berfokus penuh pada kesiapan produksi. Pada tahap ini Anda memastikan proses kompilasi aplikasi bebas dari galat, merapikan konfigurasi variabel lingkungan, mengunggah kode ke GitHub, dan merilisnya ke platform hosting.',
    deliverable: 'Build produksi yang lulus kompilasi tanpa galat, repositori GitHub rapi, dan URL aplikasi aktif di lingkungan produksi.',
    checklist: [
      'Buka obrolan baru di Antigravity atau Codex dengan Planning Mode aktif agar pengecekan konfigurasi rilis berlangsung teliti.',
      'Pastikan berkas rahasia (.env) tercatat di dalam .gitignore dan tidak pernah ikut terunggah ke repositori.',
      'Jalankan kompilasi produksi secara lokal terlebih dahulu dan perbaiki seluruh peringatan tipe data sebelum mendorong kode ke GitHub atau Vercel.',
    ],
    prompts: [
      {
        id: 'prompt-tahap-7-deploy',
        label: 'Prompt Persiapan Rilis Produksi',
        contextNote: 'Gunakan pada sesi percakapan baru dengan mode perencanaan aktif.',
        content: `Kita akan menyiapkan aplikasi ini untuk rilis produksi (deployment). Buat rencana singkat terlebih dahulu, lalu jalankan langkah berikut:
1. Jalankan perintah build produksi dan perbaiki seluruh galat TypeScript, linter, atau bundel hingga lulus bersih.
2. Periksa .gitignore untuk memastikan berkas lingkungan rahasia (.env) aman dan dokumentasikan variabel yang dibutuhkan di .env.example.
3. Siapkan repositori GitHub, lakukan commit dengan pesan yang rapi, lalu unggah kode agar siap dihubungkan ke Vercel / server produksi.`,
      },
    ],
  },
  {
    number: 8,
    code: '08',
    anchorId: 'tahap-8',
    shortTitle: 'Pengujian',
    title: 'Pengujian Aplikasi & Audit Kualitas',
    isOptional: true,
    phaseGroup: 'Implementasi & Rilis',
    tools: CODING_AGENTS,
    summary:
      'Tahap opsional yang sangat dianjurkan apabila aplikasi akan dipakai jangka panjang atau dikelola bersama tim. Anda dapat meminta agen menulis pengujian otomatis pada alur krusial sekaligus menjalankan audit akhir aksesibilitas, responsivitas layar ponsel, dan kebersihan antarmuka.',
    deliverable: 'Rangkaian pengujian otomatis (unit / end-to-end test) pada alur utama serta laporan audit kualitas antarmuka.',
    checklist: [
      'Prioritaskan pengujian pada alur yang paling berdampak bagi pengguna: autentikasi, penyimpanan transaksi utama, dan penanganan galat API.',
      'Jalankan audit skill antislop (mode after) untuk memverifikasi kontras warna, navigasi papan ketik, serta ketiadaan elemen dekoratif tanpa fungsi.',
      'Uji langsung aplikasi yang telah terbit menggunakan perangkat ponsel maupun peramban desktop.',
    ],
    prompts: [
      {
        id: 'prompt-tahap-8-testing',
        label: 'Prompt Pengujian Otomatis & Audit Akhir',
        contextNote: 'Menjaga stabilitas fitur utama setelah rilis.',
        content: `Tambahkan pengujian otomatis untuk memverifikasi alur utama aplikasi ini berdasarkan @docs/PRD.md:
1. Buat pengujian integrasi / end-to-end untuk alur autentikasi, pembuatan data baru, pemfilteran daftar, dan penanganan kondisi galat server.
2. Jalankan seluruh pengujian tersebut dan pastikan semuanya lulus.
3. Lakukan pemeriksaan akhir menggunakan aturan antislop pada tampilan mobile (375px), tablet (768px), dan desktop (1280px) untuk memastikan tidak ada regresi tata letak maupun aksesibilitas.`,
      },
    ],
  },
];

