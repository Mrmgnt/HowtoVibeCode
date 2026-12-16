---
name: Editorial Engineering Manual
dial: ENERGY 2 / RHYTHM 3 / MOTION 2
colors:
  light:
    canvas: '#F7F5F0'
    surface: '#FFFFFF'
    surface-muted: '#EDE9E0'
    ink: '#141413'
    ink-secondary: '#4A4741'
    ink-tertiary: '#59554D'
    border-subtle: '#D8D2C6'
    border-strong: '#756F65'
    accent: '#AD2E19'
    accent-soft: '#FAEAE6'
    accent-soft-ink: '#9E2815'
    on-accent: '#FFFFFF'
  dark:
    canvas: '#111110'
    surface: '#1A1917'
    surface-muted: '#23211E'
    ink: '#F5F3EE'
    ink-secondary: '#C2BDB3'
    ink-tertiary: '#ACA69B'
    border-subtle: '#2F2C28'
    border-strong: '#7E786E'
    accent: '#F4765F'
    accent-soft: '#2B1916'
    accent-soft-ink: '#F7907D'
    on-accent: '#111110'
typography:
  sans: Plus Jakarta Sans
  serif: Instrument Serif
  mono: JetBrains Mono
---

## Identity & Mood

Vibe Code adalah buku panduan rekayasa perangkat lunak praktis karya Razki. Gaya visualnya mengadopsi karakter **Editorial Engineering Manual**: lembaran kertas arsip hangat dengan garis batas struktural tegas, indeks penomoran tahap bergaya dokumen teknis (`01` hingga `08`), dan keterbacaan teks bahasa Indonesia yang jernih tanpa ornamen AI generik.

Dial liveliness ditetapkan pada **ENERGY 2 / RHYTHM 3 / MOTION 2**:
- **ENERGY 2 (Balanced):** Pembuka halaman tegas melalui judul berproporsi editorial dan peta arsitektur 8 tahap yang dapat diklik langsung.
- **RHYTHM 3 (Varied):** Setiap seksi memiliki struktur komposisi berbeda sesuai kebutuhan kontennya (Hero + Peta Alur, Kartu Rujukan Asimetris mgnify, Matriks Prinsip 2-Kolom, serta Lembar Kerja Split-Rail 8 Tahap), menghindari pengulangan kartu identik.
- **MOTION 2 (Purposeful Transitions):** Perpindahan tab, penyalinan prompt, pergantian tema, dan navigasi tahap disertai umpan balik transisi singkat tanpa animasi loop tanpa henti.

## Palette & Contrast Rationale

Palet dibatasi pada dua warna dasar netral hangat (kertas dan tinta karbon) ditambah **satu warna aksen sengaja** (Vermilion):
- **Mengapa kertas hangat (`#F7F5F0`) dan karbon (`#111110`):** Mengurangi silau layar saat membaca panduan panjang dan selaras dengan identitas keluarga produk Razki (`mgnify` / `PRDPlanner`).
- **Mengapa Vermilion (`#AD2E19` Terang / `#F4765F` Gelap):** Digunakan khusus sebagai penanda fokus untuk tahap aktif, CTA primer, dan sorotan rujukan `mgnify` dengan rasio kontras teks >= 6.06:1 (melampaui batas WCAG AA 4.5:1).
- **Batas komponen interaktif:** Warna `border-strong` (`#756F65` Terang / `#7E786E` Gelap) memenuhi rasio kontras non-teks >= 3.0:1 terhadap latar kanvas.

## Typography

- **Instrument Serif:** Digunakan untuk aksen editorial pada judul utama serta angka bab besar (`01` s.d. `08`) tanpa bingkai kotak hitam agar hierarki terasa organik dan berkarakter manusia.
- **Plus Jakarta Sans:** Dipilih karena proporsi huruf humanis modern yang sangat nyaman dan akrab untuk teks bahasa Indonesia formal berlajur panjang.
- **JetBrains Mono:** Dibatasi ketat untuk pintasan papan ketik (`Shift + Tab`), nama berkas (`uiux/DESIGN.md`), dan blok contoh prompt yang disalin pengguna.

## Shapes, Borders & Rhythm

- **Kontrol taktil & mengalir:** Tombol utama menggunakan sudut `12px` (`rounded-xl`) dengan transisi elevasi halus saat disentuh, pengubah tema menggunakan *recessed track switch* yang ringkas, dan pemilih metode menggunakan *segmented control* terpadu.
- **Aliran terbuka (tanpa Nested Boxes):** Bab tahapan dan prinsip kerja dipisahkan oleh ruang kosong dan garis pembatas tipis (`1px`), bukan kotak di dalam kotak. Bayangan lembut satu tingkat dipakai secara selektif hanya pada lembar bagan utama dan kontrol aktif untuk menandai kedalaman.
- **Responsivitas 3 Rentang:** Tata letak dirancang spesifik untuk ponsel (`<640px`), tablet (`640px-1024px`), dan desktop (`>1024px`) dengan tinggi area sentuh minimum `44px`.
