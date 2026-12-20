# Spesifikasi Desain: Perombakan Portal Media Pembelajaran & Laman Analisis AI (`Guru.html`)

**Tanggal:** 20 Desember 2026  
**Status:** Draf siap tinjau pengguna  
**Pendekatan:** Single Modern Web App (Vite + TypeScript + Tailwind CSS terkompilasi ke GitHub Pages) + Konten `*.media.json` di Google Drive dengan *fallback* HTML lama  

---

## 1. Ringkasan Tujuan, Batasan & Non-Goals

### 1.1 Tujuan
Merombak **Portal Media Pembelajaran** (katalog materi siswa + pembaca materi) dan **Laman Analisis AI (`Guru.html`)** pada ekosistem PortalKimia agar:
1. **Tidak lagi berupa "tembok teks" tanpa visual**: materi diubah menjadi langkah belajar pendek berbasis visual (*Editorial Science Textbook + Interactive Steps*), memadukan ilustrasi nyata lingkungan sekitar dan diagram kimia interaktif.
2. **Bebas dari tampilan generik *"AI slop"***: meninggalkan tema *dark-violet* seragam, kartu bersarang, dan emoji UI; digantikan *design system* editorial hangat yang bersih, akademis, dan nyaman dibaca di HP maupun laptop.
3. **Menjaga ketepatan pedagogis belajar mandiri**: hanya bagian **Contoh Soal Terbimbing** yang menampilkan langkah penyelesaian dan jawaban. **Tabel/Esai LKPD**, **Latihan Soal Mandiri (1–6)**, dan **Evaluasi Pilihan Ganda** tidak menampilkan kunci jawaban maupun skor langsung saat dikerjakan siswa.
4. **Menyelaraskan Laman Analisis AI (`Guru.html`)**: memakai bahasa visual terang yang sama dengan Portal Siswa dan ergonomi baca yang memudahkan guru memindai miskonsepsi serta meninjau jawaban siswa.
5. **Menghilangkan duplikasi 74+ file HTML monolitik**: memisahkan konten kimia (`*.media.json`) dari antarmuka/logika aplikasi sehingga perbaikan UI cukup dilakukan di satu tempat.

### 1.2 Batasan Infrastruktur (100% Ekosistem Google + GitHub Pages)
- **Hosting Frontend Statis:** Repositori `https://github.com/portalkimia/suitehub.git` (`C:\Users\Tito\Desktop\PortalKimia-Suite\`), dipublikasikan di `https://portalkimia.github.io/suitehub/media/`.
- **Penyimpanan Konten:** Folder Google Drive `1oJQYW7QxMvbBhyNmKBNQZrE-yh6cdXBk` (tersinkron lokal dari `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Media_Pembelajaran_Kimia_Drive\`).
- **Backend / API / Proxy:** Google Apps Script `Code.gs` (CLASP Script ID: `14XhFnxrriK_JKNMcSdJvmONikKFvxkR9ES2XWZSfpMmwsKCv8ocYmxjt`).
- **Database & Antrean AI:** Google Spreadsheet `1fFEdFx-J7nYSUpNLIpZVwsO2HpWtM8cqBCF0vn_I9ZI` (tab `BahanAjar`, `RekapPengumpulan`, `Analisis_AI`, `Daftar_Tugas`, `Daftar_Siswa`, `Peserta_Tugas`, `Pemeriksaan_Guru`, dan `Tugas_*`).
- **Tanpa layanan berbayar atau akun backend eksternal baru.**

### 1.3 Non-Goals (Di Luar Ruang Lingkup)
- Tidak merombak modul lain di `PortalKimia-Suite`: `lms`, `ujian`, `soal`, `generator`, `asesmen`, dan `olimpiade`.
- Tidak mengubah isi, struktur, maupun lokasi `LaboratoriumVirtual.html` dan 27 berkas `Lab_*_DeepDive.html` yang sudah ada di `PortalKimia-Suite/media/`.
- Tidak menambah fitur backend baru pada `teacher-backend.js` (tidak ada endpoint ekspor CSV/Excel baru, tidak ada aksi *batch* ulang analisis AI baru, dan tidak mengubah skema kolom Spreadsheet). `Guru.html` dirancang ulang sepenuhnya menggunakan aksi `portalTeacherApi` yang sudah tersedia.
- Tidak langsung menulis ulang seluruh 74 bab secara manual dalam satu tahap; fase perdana menuntaskan aplikasi utama, `Guru.html`, skrip migrasi kerangka JSON, serta kurasi penuh **5 Bab Pilot**.

---

## 2. Identitas Visual & Design System (*Editorial Lab — Anti-AI-Slop*)

Satu berkas token CSS tunggal (`src/styles/tokens.css`) digunakan bersama oleh **Katalog Siswa (`index.html`)**, **Interactive Step Reader (`reader.html`)**, dan **Laman Analisis AI (`Guru.html`)**.

### 2.1 Palet Warna (*Light-First*)
| Token CSS | Mode Terang (*Lab Paper*, Default) | Mode Gelap Opsional (*Warm Graphite*) | Peran |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F8F7F4` | `#141619` | Latar halaman utama hangat (tidak menyilaukan) |
| `--bg-surface` | `#FFFFFF` | `#1C1F24` | Permukaan panel, lembar baca, dan tabel |
| `--bg-subtle` | `#F1EFEA` | `#23272E` | Area visual, header tabel, dan sorotan lembut |
| `--border-hairline` | `#E5E2DC` | `#2A2F37` | Garis pemisah tipis `1px` |
| `--ink-primary` | `#17191C` | `#F1F3F5` | Teks utama dan rumus |
| `--ink-secondary` | `#575B63` | `#A1A7B3` | Keterangan, label, dan metadata |
| `--accent-primary` | `#0F5C59` | `#38B2AC` | *Prussian Teal* — aksi utama, progres aktif, fokus |
| `--accent-amber` | `#B45309` | `#F59E0B` | *Indicator Amber* — konsep kunci & kotak miskonsepsi |
| `--status-ok` | `#15803D` / `#ECFDF5` | `#4ADE80` / `#0F291E` | Status selesai / terkonfirmasi |
| `--status-warn` | `#B91C1C` / `#FEF2F2` | `#F87171` / `#2E1515` | Miskonsepsi terdeteksi / error / gagal AI |
| `--status-info` | `#1D4ED8` / `#EFF6FF` | `#60A5FA` / `#13223A` | Status diproses / informasi netral |

Preferensi tema disimpan di kunci `localStorage` `chemportal_theme` (default: terang/mengikuti pilihan terakhir pengguna).

### 2.2 Tipografi 3 Peran
- **Judul Bab & Konsep Utama:** `Newsreader` (serif editorial modern, karakter buku teks sains).
- **Teks Bacaan & Navigasi UI:** `Plus Jakarta Sans` (keterbacaan tinggi pada layar HP, laptop, dan proyektor).
- **Rumus, Satuan, Angka Tabel & Kode Kelas:** `JetBrains Mono` dengan `font-variant-numeric: tabular-nums` agar angka sejajar lurus.
- **Kutipan Ayat / Integrasi Keislaman:** `Amiri` (teks Arab RTL dengan ukuran lega dan spasi baris `1.9`).

### 2.3 Empat Aturan Ketat Anti-AI-Slop
1. **Tanpa emoji di judul, navigasi, dan tombol UI** — diganti nomor langkah tipografis (`01`–`06`) dan ikon garis tipis konsisten (`Lucide` SVG).
2. **Tanpa kartu bersarang berlapis (*no card-in-card*)** — hirarki dibangun melalui *whitespace*, kontras ukuran tipografi, dan garis pemisah *hairline* `1px`.
3. **Layout *Split Visual-First*** — di layar lebar (`>= 1024px`), narasi mikro berada di kolom kiri (`~45%`) dan visual/diagram kimia interaktif menempel (*sticky*) di kolom kanan (`~55%`); di layar HP, visual tampil lebih dulu di atas narasi.
4. **Paragraf mikro & notasi kimia bersih** — tiap layar konsep dibatasi 2–3 paragraf pendek (masing-masing 3–4 baris) dengan satu fokus gagasan. Seluruh rumus kimia wajib memakai Unicode/HTML (`H₂O`, `SO₄²⁻`, `ΔH`, `<sub>`, `<sup>`) dengan **0% teks LaTeX mentah** (`$...$`, `\frac`, `\text`).

---

## 3. Arsitektur *Interactive Step Reader* (6 Tahap Belajar)

Setiap materi `.media.json` dirender di `reader.html?id=<media-id>` dengan bilah progres 6 tahap di bagian atas dan tombol pindah tahap di bagian bawah:

| Tahap | Nama | Isi & Perilaku Utama | Kunci Jawaban / Skor? |
| :--- | :--- | :--- | :--- |
| `01` | **Fenomena & Pemantik** | Ilustrasi nyata lingkungan sekitar lengkap dengan titik anotasi interaktif (*hotspots*), pertanyaan pemantik, dan kutipan integrasi keislaman (`Amiri`). | Tidak relevan |
| `02` | **Konsep Bertahap** | 3–5 layar *split 2-kolom*: kiri berisi 1 gagasan utama + kotak *Luruskan Miskonsepsi* (bila ada) + *micro-check* reflektif non-skor; kanan berisi visual kimia interaktif *sticky*. Navigasi `← Sebelumnya` / `Lanjut →`. | Tidak ada skor |
| `03` | **Contoh Soal Terbimbing** | 2–3 contoh soal dengan alur *Diketahui → Strategi → Penyelesaian Step-by-Step* yang dapat dibuka per langkah agar siswa mencoba menebak terlebih dahulu. | **YA — satu-satunya bagian dengan jawaban** |
| `04` | **Praktikum Virtual & LKPD** | Tautan terverifikasi ke `https://portalkimia.github.io/suitehub/media/Lab_<Nama>_DeepDive.html` (panel inline lipat atau tab baru), tabel pengamatan kosong (`id="lkpd-obs-r{r}-c{c}"`), dan esai analisis kosong (`id="essay-..."`). | **TIDAK ADA** |
| `05` | **Latihan Soal Mandiri** | Tepat 6 soal uraian terbuka dengan `<textarea id="latihan-mandiri-1">` s.d. `<textarea id="latihan-mandiri-6">` yang dikirim ke `jawaban.isianLain` untuk dianalisis AI. | **TIDAK ADA** |
| `06` | **Evaluasi & Pengumpulan Final** | Soal pilihan ganda tanpa warna benar/salah, tanpa pembahasan, dan tanpa skor langsung (hanya menampilkan `Terjawab: X / N`), kolom refleksi (`id="ref-1"`, dst.), dan panel verifikasi **Kode Kelas + Nama Lengkap** (`PortalSubmission` v3, 1 kali kirim final). | **TIDAK ADA di layar siswa** |

Seluruh ketikan pada tahap `04`, `05`, `06` (dan pilihan PG) tersimpan otomatis sebagai draf di `localStorage` dan dipulihkan saat halaman dimuat ulang sebelum pengumpulan final. Draf otomatis dihapus begitu server mengonfirmasi penyimpanan final.

### Fallback HTML Lama (*Zero-Downtime*)
Jika suatu materi di katalog `BahanAjar` belum memiliki berkas `.media.json` (masih berupa `.html` lama di Drive), `reader.html` tetap membukanya menggunakan mode *legacy viewer* (`iframe srcdoc` yang disanitasi agar tautan `Lab_*_DeepDive.html` selalu mengarah ke `https://portalkimia.github.io/suitehub/media/Lab_<Nama>_DeepDive.html` tanpa duplikasi URL).

---

## 4. Pustaka Komponen Visual Kimia (`src/visuals/`) & 5 Bab Pilot

### 4.1 Delapan Komponen Visual *Data-Driven*
Semua komponen menerima kontrak `{ tipe, config, caption }` dari JSON dan dirender murni dengan SVG/Canvas responsif (tajam di layar Retina maupun proyektor):

1. **`PhenomenonFigure`**: Menampilkan foto/ilustrasi nyata (`.webp` atau URL) dengan tombol titik *hotspot* bernomor (`x%`, `y%`). Mengklik titik membuka penjelasan hubungan makroskopis ke sub-mikroskopis di samping/bawah gambar.
2. **`ParticleScene`**: Simulasi partikel/ion/molekul 2D berbasis Canvas untuk konsep rasio mol, ionisasi kuat vs lemah, penurunan tekanan uap/osmosis, dan efek koloid. Mendukung kontrol konsentrasi/jumlah zat terlarut.
3. **`AtomOrbitalDiagram`**: Visualisasi model kulit Bohr (K, L, M, N) interaktif dengan pemilih nomor atom `Z`, warna spektrum uji nyala, serta diagram kotak orbital dan konfigurasi subkulit.
4. **`MoleculeVseprView`**: Penggambar struktur Lewis, pasangan elektron ikatan/bebas (PEI/PEB), sudut ikatan geometri VSEPR, dan penyorotan gugus fungsi organik.
5. **`EnergyProfileChart`**: Kurva profil entalpi reaksi eksoterm/endoterm (`ΔH`), energi aktivasi (`Eₐ`), dan perbandingan lintasan dengan/tanpa katalis.
6. **`PhTitrationPlot`**: Skala pH interaktif (0–14) yang mengubah warna indikator universal/fenolftalein/lakmus secara dinamis, dilengkapi kurva titrasi asam-basa dan daerah penyangga.
7. **`ReactionEquilibriumSim`**: Simulator pergeseran kesetimbangan (*Asas Le Chatelier*) dengan slider suhu, tekanan/volume, serta konsentrasi yang langsung memperbarui kurva laju/komposisi dan indikator warna sistem.
8. **`ElectrochemCell`**: Skema interaktif Sel Volta dan Elektrolisis yang memvisualisasikan anoda, katoda, arah aliran elektron pada kawat luar, migrasi ion jembatan garam, serta pembacaan `E°sel`.

### 4.2 Strategi Aset Gambar Nyata
- Berkas gambar/ilustrasi nyata disimpan dalam format **`.webp` ringan (`< 120 KB` per gambar)** di `PortalKimia-Suite/media/assets/img/<media-id>/` agar termuat instan melalui GitHub Pages CDN tanpa kendala kuota maupun CORS Google Drive.
- Field `src` pada JSON tetap menerima URL absolut eksternal/Google Drive sehingga guru tetap dapat mengganti gambar kapan saja melalui berkas JSON di Drive tanpa membangun ulang aplikasi.
- Setiap gambar wajib menyertakan `alt` deskriptif dan `credit` / keterangan sumber atau label ilustrasi.

### 4.3 Daftar 5 Bab Pilot Percontohan
Kelima bab lintas jenjang ini menjadi standar kualitas pertama sebelum pengayaan bab lainnya:

| # | Jenjang | Nama Berkas Sumber | ID `PK_MEDIA` (Terverifikasi di `Code.gs`) | Komponen Visual Utama | Konteks Ilustrasi Nyata |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Kelas 10 (Fase E) | `Konsep_Mol_dan_Stoikiometri_10_Fase_E` | `konsep-mol-stoikiometri-10` | `PhenomenonFigure`, `ParticleScene` | Penakaran bahan pangan/obat & analogi lusin ke bilangan Avogadro |
| 2 | Kelas 10 (Fase E) | `Konfigurasi_Elektron_Model_Bohr_10_Fase_E` | `konfigurasi-bohr` | `PhenomenonFigure`, `AtomOrbitalDiagram` | Warna kembang api & uji nyala logam alkali/alkali tanah |
| 3 | Kelas 11 (Fase F) | `Teori_Asam_Basa_dan_pH_11_Fase_F` | `teori-asam-basa-ph-11` | `PhenomenonFigure`, `PhTitrationPlot`, `ParticleScene` | Cuka dapur, obat maag, dan indikator alami kunyit/kubis ungu |
| 4 | Kelas 11 (Fase F) | `Asas_Le_Chatelier_Suhu_dan_Tekanan_11_Fase_F` | `asas-le-chatelier-suhu-tekanan-11` | `PhenomenonFigure`, `ReactionEquilibriumSim`, `EnergyProfileChart` | Kesetimbangan gas `NO₂`/`N₂O₄` & aplikasi industri Haber-Bosch |
| 5 | Kelas 12 (Fase F) | `Sifat_Koligatif_Larutan_12_Fase_F` | `sifat-koligatif-larutan-12` | `PhenomenonFigure`, `ParticleScene` | Pembuatan es puter garam-es & cairan infus isotonik medis |

---

## 5. Skema `*.media.json`, Sinkronisasi Drive/GAS & *Zero-Downtime Fallback*

### 5.1 Skema Data `MediaDocumentV1`
Nama berkas di Google Drive mengikuti pola `<Nama_Berkas_Dasar>.media.json` (contoh: `Teori_Asam_Basa_dan_pH_11_Fase_F.media.json`).

```ts
export interface MediaDocumentV1 {
  schemaVersion: 1;
  id: string; // Wajib identik dengan kunci PK_MEDIA di Code.gs
  meta: {
    judul: string;
    subjudul: string;
    kelas: '10' | '11' | '12';
    fase: 'E' | 'F';
    topik: string;
    estimasiMenit: number;
    prasyarat: string[];
    kataKunci: string[];
  };
  fenomena: {
    pertanyaanPemantik: string;
    narasi: string[];
    gambar: {
      src: string;
      alt: string;
      caption: string;
      credit?: string;
      hotspots: Array<{ id: string; x: number; y: number; label: string; penjelasan: string }>;
    };
    integrasiIslam?: { arab: string; arti: string; sumber: string };
  };
  langkahKonsep: Array<{
    id: string;
    judul: string;
    paragraf: string[]; // Maks 3 paragraf pendek
    poinKunci?: string[];
    miskonsepsi?: { salah: string; benar: string; alasan: string };
    cekPaham?: { pertanyaan: string; petunjuk: string }; // Reflektif, non-skor
    visual: { tipe: VisualType; config: Record<string, unknown>; caption: string };
  }>;
  contohSoal: Array<{
    id: string;
    judul: string;
    soal: string;
    diketahui: string[];
    strategi: string;
    langkahPenyelesaian: string[];
    jawabanAkhir: string;
  }>;
  praktikum: {
    labFile?: string; // Nama berkas saja, mis. 'Lab_Sifat_Koligatif_DeepDive.html'
    judulLab?: string;
    petunjuk: string;
    tabelLkpd: {
      kolom: string[];
      baris: Array<{ label: string; sublabel?: string; jumlahInput: number }>;
    };
    esaiAnalisis: Array<{ id: string; pertanyaan: string; placeholder: string }>;
  };
  latihanMandiri: Array<{
    id: 'latihan-mandiri-1' | 'latihan-mandiri-2' | 'latihan-mandiri-3' | 'latihan-mandiri-4' | 'latihan-mandiri-5' | 'latihan-mandiri-6';
    kategori: string;
    soal: string;
  }>; // Tanpa field jawaban/pembahasan
  evaluasi: Array<{
    q: string;
    options: string[];
    answer: number; // Hanya dipakai internal saat pengiriman payload ke backend
  }>;
  refleksi: Array<{ id: string; pertanyaan: string }>;
}
```

### 5.2 Pembaruan Minimal pada `Code.gs`
1. **`syncDriveFolder(folderInput)`**:
   - Memindai berkas `.media.json` dan `.html` (tetap menyaring keluar `Lab_*`, `Laboratorium*`, `*DeepDive*`, `index.html`, `Guru.html`, serta berkas D-Chem lama).
   - Bila satu nama dasar memiliki `.media.json` dan `.html` sekaligus, **`*.media.json` diprioritaskan** dan `.html` pasangannya dilewati agar tidak muncul ganda di sheet `BahanAjar`.
   - Metadata `Judul`, `Kelas`, `Fase`, dan `Topik` untuk `.media.json` dibaca langsung dari objek `meta` di dalam JSON.
2. **Endpoint `action=fetchMaterial` / `fetchMaterialContent(target, fileParam, titleParam)`** (serta menjaga kompatibilitas `action=fetchHtml`):
   - Jika berkas yang ditemukan berakhiran `.media.json`, parse JSON di server dan kembalikan:
     `{ success: true, format: 'json', content: parsedJson, title, fileId, url, source: 'drive' }`.
   - Jika berkas berakhiran `.html`, kembalikan:
     `{ success: true, format: 'html', html: rewriteMediaHtmlLinks_(rawHtml), title, fileId, url, source: 'drive' }`.
3. **Pengelolaan URL Lab Virtual**: `reader.html` menyelesaikan `praktikum.labFile` selalu menjadi `https://portalkimia.github.io/suitehub/media/<nama_lab.html>` menggunakan satu fungsi *resolver* murni tanpa duplikasi prefix.

### 5.3 Strategi Cache Browser (*Stale-While-Revalidate*)
- Katalog (`getMaterials`) dan setiap berkas `.media.json` disimpan di `localStorage` dengan stempel waktu.
- Saat siswa membuka portal atau materi yang pernah dibuka, konten langsung dirender dari cache (*instant load*), sementara permintaan ke GAS berjalan di latar belakang untuk menyegarkan data jika ada pembaruan.

### 5.4 Kompatibilitas 100% dengan `PortalSubmission` & Backend AI
- Modul `src/services/submission.ts` mengimplementasikan ulang kontrak persis dari `submission-client.js`:
  - `schemaVersion: 3`, `mediaVersion: 'submission-v3-final'`.
  - Pengelompokan ID identik: `/essay|esai/i` → `jawaban.esai`, `/^(obs-|lks-|lkpd-)/` → `jawaban.lks`, `/reflec|refleksi|^ref-/` → `jawaban.refleksi`, sisanya (termasuk `latihan-mandiri-1..6`) → `jawaban.isianLain`.
  - Tetap memakai endpoint `POST` yang sama (`simpanTugasSiswa`, `portalStudentAccess`) serta pengecekan tanda terima JSONP `submissionStatus`.
- Tidak ada perubahan struktur pada `submission-backend.js`, `teacher-backend.js`, maupun tab Google Sheets yang sudah aktif.

### 5.5 Skrip Migrasi Otomatis (`scripts/migrate-html-to-json.cjs`)
Skrip Node.js deterministik mengekstrak 74 berkas HTML lama di `Media_Pembelajaran_Kimia_Drive` menjadi kerangka `.media.json` (memetakan `id`, `meta`, narasi `#section-materi`, contoh soal, struktur LKPD, 6 soal `latihan-mandiri`, dan array `evaluasi`). Seluruh teks dibersihkan dari duplikasi tombol pembahasan/`<details>` dan diverifikasi 0% LaTeX mentah. Kerangka ini dapat diuji di Reader baru segera setelah migrasi, sementara **5 Bab Pilot** diperkaya penuh dengan ilustrasi nyata dan konfigurasi komponen visual interaktif.

---

## 6. Desain Ulang Laman Analisis AI (`Guru.html` — *Editorial Teacher Desk*)

### 6.1 Bahasa Visual & Navigasi 4 Area Kerja
`Guru.html` dirombak total dengan *design system* *Lab Paper* + *Prussian Teal* (serta dukungan mode gelap *Warm Graphite*) dan bilah navigasi header bersih berisi 4 tab:

1. **Hasil & Analisis AI** *(default setelah login)*:
   - **4 kartu metrik ringkas** dalam satu baris (*Total Pengumpulan*, *Analisis AI Selesai*, *Belum Diperiksa*, *Rata-rata Skor*) berangka monospasi.
   - **Baris filter ramping**: Kelas, Tugas, Status AI, dan kolom cari Nama Siswa.
   - **Tabel hasil lega** dengan pemisah *hairline* `1px`: Nama & Kelas, Materi/Tugas, Skor Kuis, Skor AI, Status AI (pill lembut), Status Review, Waktu.
   - **Panel Detail Geser (*Slide-over Reading Pane*)** di sisi kanan saat 1 baris siswa diklik:
     - *Header*: Nama, Kelas, NIS, Materi, Revisi, indikator identitas, tombol tutup.
     - *Blok Analisis AI*: Ringkasan pemahaman, daftar **Miskonsepsi Terdeteksi** (sorotan lembut amber/merah), dan Saran Guru.
     - *Tab Jawaban Siswa*: *Latihan Mandiri (1–6)*, *LKPD & Esai*, *Evaluasi PG*, dan *Refleksi*, berdampingan dengan catatan penilaian AI per butir (`penilaianEsai`, `catatanLks`).
     - *Footer Sticky*: Input Nilai Akhir, Catatan Guru, tombol **Simpan Review**, **Buka Revisi 1×**, dan **Ulang Analisis AI**.
2. **Tugas & Kode Kelas**: Kartu tugas rapi menampilkan judul, media terkait, tenggat, progres jumlah pengumpulan, **Kode Kelas** monospasi dengan tombol salin 1-klik, serta form buat/edit/arsip/hapus tugas.
3. **Daftar Siswa**: Pengelolaan daftar siswa per kelas (`saveStudents`, aktif/nonaktif `setStudentActive`).
4. **Katalog Media**: Pengaturan tampil/sembunyi setiap materi pada portal siswa (`saveCatalogSettings`).

### 6.2 Pemetaan API `portalTeacherApi` (Tanpa Endpoint Baru)
Seluruh interaksi `Guru.html` menggunakan tepat 15 aksi yang sudah tersedia di `teacher-backend.js`:
`loginDashboard`, `logout`, `dashboardFast`, `detail`, `review`, `reopen`, `retryAI`, `taskData`, `saveTask`, `archiveTask`, `deleteTask`, `studentData`, `saveStudents`, `setStudentActive`, dan `saveCatalogSettings`. (Aksi `login` dan `dashboard` tetap didukung oleh backend tanpa perlu diubah.)

### 6.3 Kompatibilitas Publikasi Ganda
- Dipublikasikan ke `C:\Users\Tito\Desktop\PortalKimia-Suite\media\Guru.html` (untuk akses GitHub Pages).
- Build juga menghasilkan bundel kompatibel untuk `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Guru.html` dan `C:\Users\Tito\Desktop\Backend-GAS-PortalKimia-Suite\Media_GAS\Guru.html` agar akses lewat Web App GAS (`?page=Guru`) tetap bekerja tanpa kendala.

---

## 7. Struktur Proyek Sumber, Alur Build & Strategi Verifikasi

### 7.1 Struktur Folder `portal-media-app/`
Sumber aplikasi disimpan rapi di `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\`:

```text
portal-media-app/
├── package.json
├── tsconfig.json
├── vite.config.ts                # Multi-page build: index.html, reader.html, Guru.html
├── index.html                    # Entry Katalog Portal Media Siswa
├── reader.html                   # Entry Interactive Step Reader (+ fallback HTML lama)
├── Guru.html                     # Entry Laman Analisis AI & Ruang Guru
├── src/
│   ├── styles/
│   │   └── tokens.css            # Design system tunggal (Lab Paper / Warm Graphite)
│   ├── types/
│   │   └── media.ts              # Definisi tipe MediaDocumentV1 & kontrak API
│   ├── services/
│   │   ├── gasApi.ts             # Klien GAS + cache stale-while-revalidate
│   │   ├── submission.ts         # Kontrak PortalSubmission v3 + auto-save localStorage
│   │   └── labResolver.ts        # Resolver URL Lab_*_DeepDive.html bebas duplikasi
│   ├── visuals/
│   │   ├── registry.ts           # Pemetaan tipe visual JSON → komponen renderer
│   │   ├── phenomenonFigure.ts
│   │   ├── particleScene.ts
│   │   ├── atomOrbitalDiagram.ts
│   │   ├── moleculeVseprView.ts
│   │   ├── energyProfileChart.ts
│   │   ├── phTitrationPlot.ts
│   │   ├── reactionEquilibriumSim.ts
│   │   └── electrochemCell.ts
│   ├── catalog/
│   │   └── main.ts               # Logika pencarian, filter kelas/fase, status katalog
│   ├── reader/
│   │   ├── main.ts               # State 6 tahap, navigasi, fallback legacy iframe
│   │   └── steps.ts              # Renderer tiap tahap (01–06)
│   └── teacher/
│       └── main.ts               # UI Editorial Teacher Desk + slide-over pane
├── scripts/
│   ├── migrate-html-to-json.cjs  # Ekstraktor 74 HTML lama → kerangka .media.json
│   └── validate-media-json.cjs   # Validator skema, 0% LaTeX, 6 latihan tanpa kunci
└── tests/
    └── visuals-and-schema.test.cjs
```

### 7.2 Alur Build & Publikasi Aman
- Perintah `npm run build` di `portal-media-app/` menghasilkan bundel statis terkompilasi ke `dist/`, lalu skrip publikasi menyalin **hanya** `index.html`, `reader.html`, `Guru.html`, `assets/` (JS/CSS/img) ke `C:\Users\Tito\Desktop\PortalKimia-Suite\media\` — **tanpa menghapus atau menimpa** `LaboratoriumVirtual.html` maupun ke-27 berkas `Lab_*_DeepDive.html`.
- `Guru.html` versi *single-file* (inline JS/CSS hasil build) ikut disalin ke `Portal-Bahan-Ajar-Kimia/Guru.html` dan `Backend-GAS-PortalKimia-Suite/Media_GAS/Guru.html` bila akan di-push via CLASP.

### 7.3 Matriks Verifikasi & Pengujian
1. **Validasi Skema Konten (`validate-media-json.cjs`):**
   - Setiap `.media.json` lolos validasi `MediaDocumentV1`.
   - `id` cocok dengan kunci `PK_MEDIA` di `Code.gs`.
   - `0%` raw LaTeX pada seluruh teks.
   - Tepat `6` soal `latihanMandiri` (`latihan-mandiri-1..6`) tanpa properti kunci jawaban/pembahasan.
   - Tabel LKPD dan esai analisis tidak memuat jawaban bawaan.
2. **Tes Regresi Backend & Penyimpanan Lama:**
   - `node test-submissions.cjs` di `Portal-Bahan-Ajar-Kimia` — wajib **85 / 85 PASS**.
   - `node test-teacher.cjs` di `Portal-Bahan-Ajar-Kimia` — wajib **25 / 25 PASS**.
   - Uji unit tambahan untuk prioritas deduplikasi `.media.json` vs `.html` pada `syncDriveFolder` dan respons `fetchMaterialContent`.
3. **Verifikasi Browser End-to-End (Desktop 1280px & Mobile 390px):**
   - Katalog memuat dari cache dan menyegarkan dari GAS; filter kelas X/XI/XII dan pencarian bekerja mulus.
   - Seluruh **5 Bab Pilot** menampilkan ilustrasi nyata ber-hotspot, visual interaktif merespons input pengguna, langkah contoh soal bisa dibuka bertahap, tautan Lab Virtual tidak ganda, *auto-save* draf `latihan-mandiri-1..6` & `lkpd-obs-*` bertahan setelah refresh, dan evaluasi tidak membocorkan skor/kunci.
   - Satu bab non-pilot yang masih berformat `.html` terbuka normal lewat *fallback legacy viewer*.
   - `Guru.html`: login, filter tabel, buka/tutup *slide-over reading pane*, tab jawaban siswa, simpan review, serta perpindahan ke tab Tugas, Siswa, dan Katalog tanpa error konsol.
