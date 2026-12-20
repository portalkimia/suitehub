# Portal Media Pembelajaran & Laman Analisis AI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun ulang **Portal Media Pembelajaran** (`index.html` katalog + `reader.html` pembaca interaktif 6 tahap + pustaka 8 visual kimia + 5 bab pilot berilustrasi `.webp`) dan **Laman Analisis AI (`Guru.html`)** dengan *design system* editorial terang (*Lab Paper* + *Prussian Teal*) di atas arsitektur konten `*.media.json` di Google Drive dengan *fallback* HTML lama.

**Architecture:** Aplikasi multi-halaman modern dibangun terisolasi di `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\` memakai Vite + TypeScript + Tailwind CSS terkompilasi, menghasilkan 3 *entry point* statis (`index.html`, `reader.html`, `Guru.html`) yang dipublikasikan secara aman ke `C:\Users\Tito\Desktop\PortalKimia-Suite\media\` tanpa menyentuh `LaboratoriumVirtual.html` maupun 27 berkas `Lab_*_DeepDive.html`. Backend `Code.gs` diperbarui secara minimal agar `syncDriveFolder` memprioritaskan `*.media.json` di atas `*.html` dan menyediakan `fetchMaterialContent` berformat ganda (`json` / `html`), sementara kontrak `PortalSubmission` v3 dan 15 aksi `portalTeacherApi` dipertahankan 100% tanpa perubahan skema Spreadsheet.

**Tech Stack:** Vite 6, TypeScript 5, Tailwind CSS 3 (PostCSS/terkompilasi), Vitest + jsdom, Node.js v26 (`npm.cmd`/`npx.cmd` pada Windows PowerShell 5.1), Google Apps Script / CLASP, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-20-portal-media-redesign-design.md`

## Global Constraints

- Infrastruktur 100% Ekosistem Google + GitHub Pages: Drive Folder `1oJQYW7QxMvbBhyNmKBNQZrE-yh6cdXBk`, Spreadsheet `1fFEdFx-J7nYSUpNLIpZVwsO2HpWtM8cqBCF0vn_I9ZI`, GAS Endpoint `https://script.google.com/macros/s/AKfycbwobr0k-44HFrf3B5YUroeEK-_U13AGVe2urQYDAmL0U43arTQHTvKjUEeM6CuZQvOE/exec`, CLASP ID `14XhFnxrriK_JKNMcSdJvmONikKFvxkR9ES2XWZSfpMmwsKCv8ocYmxjt`, Hosting `https://portalkimia.github.io/suitehub/media/`.
- Token warna Editorial Lab (*Light-First*): `--bg-canvas: #F8F7F4`, `--bg-surface: #FFFFFF`, `--bg-subtle: #F1EFEA`, `--border-hairline: #E5E2DC`, `--ink-primary: #17191C`, `--ink-secondary: #575B63`, `--accent-primary: #0F5C59`, `--accent-amber: #B45309`, status ok `#15803D`/`#ECFDF5`, warn `#B91C1C`/`#FEF2F2`, info `#1D4ED8`/`#EFF6FF`; mode gelap opsional Warm Graphite (`#141619` / `#1C1F24` / `#2A2F37` / `#38B2AC`); kunci tema `localStorage` `chemportal_theme`.
- Tipografi 3 peran + Arab: `Newsreader` (judul), `Plus Jakarta Sans` (bacaan/UI), `JetBrains Mono` (`tabular-nums` untuk rumus/satuan/tabel/kode kelas), `Amiri` (kutipan keislaman RTL).
- Empat aturan Anti-AI-Slop: tanpa emoji di judul/navigasi/tombol UI (gunakan nomor tipografis `01`–`06` dan ikon garis tipis SVG), tanpa kartu bersarang berlapis, layout *split visual-first* (`>= 1024px` kiri narasi ~45%, kanan visual *sticky* ~55%), paragraf mikro maks 3–4 baris, dan `0%` raw LaTeX (`$...$`, `\frac`, `\text`).
- Kaidah pedagogis belajar mandiri: **hanya** `contohSoal` yang boleh menampilkan langkah penyelesaian dan jawaban. `praktikum.tabelLkpd` (`lkpd-obs-r{r}-c{c}`), `praktikum.esaiAnalisis`, `latihanMandiri` (tepat 6 soal `latihan-mandiri-1..6`), dan `evaluasi` tidak boleh menampilkan kunci jawaban, warna benar/salah, pembahasan, atau skor langsung.
- Non-goals: tidak mengubah `lms`, `ujian`, `soal`, `generator`, `asesmen`, `olimpiade`; tidak mengubah `LaboratoriumVirtual.html` dan 27 berkas `Lab_*_DeepDive.html`; tidak menambah endpoint baru di `teacher-backend.js` (tidak ada ekspor CSV atau *batch* AI baru).
- Lingkungan Windows PowerShell 5.1: selalu gunakan `npm.cmd` / `npx.cmd` (karena execution policy memblokir `npm.ps1`) dan pemisah perintah `;` (bukan `&&`).
- Kompatibilitas `build-submissions.cjs`: berkas `Guru.html` hasil build wajib mempertahankan blok `const fallbackMediaCatalog = [\n    ];` agar `build-submissions.cjs` dan `test-teacher.cjs` tetap 100% PASS.
- Lima ID `PK_MEDIA` bab pilot (terverifikasi di `Code.gs`): `konsep-mol-stoikiometri-10`, `konfigurasi-bohr`, `teori-asam-basa-ph-11`, `asas-le-chatelier-suhu-tekanan-11`, `sifat-koligatif-larutan-12`.

---

## File Structure Map

- **Create (`C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\`):**
  - `package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js` — konfigurasi build multi-halaman & Vitest.
  - `src/styles/tokens.css` — token CSS Editorial Lab (Light Paper / Warm Graphite) + utility Tailwind.
  - `src/types/media.ts` — kontrak TypeScript `MediaDocumentV1`, `VisualSpec`, `CatalogItem`, `TeacherApiAction`, `SubmissionPayloadV3`.
  - `src/services/labResolver.ts` — resolver URL tunggal `Lab_*_DeepDive.html` bebas duplikasi prefix & aman dari protokol berbahaya.
  - `src/services/gasApi.ts` — klien GAS dengan cache *stale-while-revalidate* (`localStorage`) + transport ganda `teacherApi` (`google.script.run` dan `fetch POST`).
  - `src/services/submission.ts` — implementasi `PortalSubmission` v3 + `saveFieldDrafts`/`restoreFieldDrafts` + pengecekan tanda terima JSONP `submissionStatus`.
  - `src/visuals/registry.ts` + 8 modul visual: `phenomenonFigure.ts`, `particleScene.ts`, `atomOrbitalDiagram.ts`, `moleculeVseprView.ts`, `energyProfileChart.ts`, `phTitrationPlot.ts`, `reactionEquilibriumSim.ts`, `electrochemCell.ts`.
  - `src/catalog/main.ts` & `index.html` — katalog siswa Editorial Lab.
  - `src/reader/steps.ts`, `src/reader/main.ts`, & `reader.html` — pembaca interaktif 6 tahap + *fallback* `iframe srcdoc` untuk `.html` lama.
  - `src/teacher/main.ts` & `Guru.html` — *Editorial Teacher Desk* (4 tab + *slide-over reading pane* memakai tepat 15 aksi `portalTeacherApi`).
  - `scripts/migrate-html-to-json.cjs` — ekstraktor deterministik 74 HTML lama ke kerangka `*.media.json`.
  - `scripts/validate-media-json.cjs` — validator skema `MediaDocumentV1`, `PK_MEDIA`, `0%` raw LaTeX, 6 latihan tanpa kunci, LKPD kosong, dan batas ukuran `.webp`.
  - `scripts/publish-media.cjs` — penyalin aman hasil build ke `PortalKimia-Suite/media/` (menjaga `Lab_*.html` & `LaboratoriumVirtual.html`) serta ekspor `Guru.html` *single-file* ke `Portal-Bahan-Ajar-Kimia/` dan `Media_GAS/`.
  - `tests/core.test.ts`, `tests/services.test.ts`, `tests/visuals.test.ts`, `tests/reader.test.ts`, `tests/catalog.test.ts`, `tests/teacher-ui.test.ts`.
- **Modify:**
  - `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Code.gs` (`doGet`, `findDriveFileInPortalFolder`, `fetchMaterialContent`, `fetchHtmlContent`, `syncDriveFolder`, `getMaterials`).
- **Create (Konten & Aset 5 Bab Pilot):**
  - `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Media_Pembelajaran_Kimia_Drive\Konsep_Mol_dan_Stoikiometri_10_Fase_E.media.json`
  - `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Media_Pembelajaran_Kimia_Drive\Konfigurasi_Elektron_Model_Bohr_10_Fase_E.media.json`
  - `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Media_Pembelajaran_Kimia_Drive\Teori_Asam_Basa_dan_pH_11_Fase_F.media.json`
  - `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Media_Pembelajaran_Kimia_Drive\Asas_Le_Chatelier_Suhu_dan_Tekanan_11_Fase_F.media.json`
  - `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Media_Pembelajaran_Kimia_Drive\Sifat_Koligatif_Larutan_12_Fase_F.media.json`
  - `C:\Users\Tito\Desktop\PortalKimia-Suite\media\assets\img\<media-id>\fenomena.webp` (`< 120 KB` per berkas).
- **Create (Test Backend GAS):**
  - `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\test-media-json-gas.cjs`.

---

### Task 1: Project Scaffold, Editorial Lab Design System, `MediaDocumentV1` Types & `labResolver.ts`

**Files:**
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\package.json`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\tsconfig.json`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\vite.config.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\tailwind.config.js`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\postcss.config.js`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\styles\tokens.css`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\types\media.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\services\labResolver.ts`
- Test: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\tests\core.test.ts`

**Interfaces:**
- Consumes: none (fondasi).
- Produces:
  - `src/types/media.ts`: `VisualType`, `VisualSpec`, `MediaDocumentV1`, `CatalogItem`, `CatalogSettings`, `MaterialResponse`, `TeacherApiAction`, `SubmissionPayloadV3`, `GAS_ENDPOINT`, `LAB_BASE_URL`, `DRIVE_FOLDER_ID`.
  - `src/services/labResolver.ts`: `resolveLabUrl(raw: string): string | null`, `sanitizeLegacyHtml(html: string): string`.
  - `src/styles/tokens.css`: token warna Editorial Lab + class utilitas `.editorial-paper`, `.tabular-nums`, `.font-arabic`.

- [ ] **Step 1: Buat konfigurasi proyek (`package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`) dan install dependensi**

```json
{
  "name": "portalkimia-media-app",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "build": "vite build"
  },
  "devDependencies": {
    "autoprefixer": "^10.4.20",
    "jsdom": "^25.0.1",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.16",
    "typescript": "^5.7.2",
    "vite": "^6.0.5",
    "vitest": "^2.1.8"
  }
}
```

`tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "skipLibCheck": true,
    "noEmit": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "types": ["vitest/globals"]
  },
  "include": ["src", "tests"]
}
```

`vite.config.ts`:
```ts
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        reader: resolve(__dirname, 'reader.html'),
        Guru: resolve(__dirname, 'Guru.html'),
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
```

`tailwind.config.js`:
```js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './reader.html', './Guru.html', './src/**/*.{ts,js}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        subtle: 'var(--bg-subtle)',
        hairline: 'var(--border-hairline)',
        ink: 'var(--ink-primary)',
        muted: 'var(--ink-secondary)',
        accent: 'var(--accent-primary)',
        amberlab: 'var(--accent-amber)',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        arabic: ['Amiri', 'serif'],
      },
    },
  },
  plugins: [],
};
```

`postcss.config.js`:
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

Jalankan instalasi:
```powershell
cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd install
```
Expected: `node_modules` terpasang tanpa error.

- [ ] **Step 2: Tulis `src/styles/tokens.css` dan `src/types/media.ts`**

`src/styles/tokens.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg-canvas: #F8F7F4;
  --bg-surface: #FFFFFF;
  --bg-subtle: #F1EFEA;
  --border-hairline: #E5E2DC;
  --ink-primary: #17191C;
  --ink-secondary: #575B63;
  --accent-primary: #0F5C59;
  --accent-amber: #B45309;
  --status-ok-ink: #15803D;
  --status-ok-bg: #ECFDF5;
  --status-warn-ink: #B91C1C;
  --status-warn-bg: #FEF2F2;
  --status-info-ink: #1D4ED8;
  --status-info-bg: #EFF6FF;
}

html.dark {
  --bg-canvas: #141619;
  --bg-surface: #1C1F24;
  --bg-subtle: #23272E;
  --border-hairline: #2A2F37;
  --ink-primary: #F1F3F5;
  --ink-secondary: #A1A7B3;
  --accent-primary: #38B2AC;
  --accent-amber: #F59E0B;
  --status-ok-ink: #4ADE80;
  --status-ok-bg: #0F291E;
  --status-warn-ink: #F87171;
  --status-warn-bg: #2E1515;
  --status-info-ink: #60A5FA;
  --status-info-bg: #13223A;
}

html, body {
  margin: 0;
  padding: 0;
  background-color: var(--bg-canvas);
  color: var(--ink-primary);
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}

.font-arabic {
  font-family: 'Amiri', serif;
  direction: rtl;
  line-height: 1.9;
}

.status-ok {
  color: var(--status-ok-ink);
  background-color: var(--status-ok-bg);
}

.status-warn {
  color: var(--status-warn-ink);
  background-color: var(--status-warn-bg);
}

.status-info {
  color: var(--status-info-ink);
  background-color: var(--status-info-bg);
}
```

`src/types/media.ts`:
```ts
export const GAS_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbwobr0k-44HFrf3B5YUroeEK-_U13AGVe2urQYDAmL0U43arTQHTvKjUEeM6CuZQvOE/exec';
export const LAB_BASE_URL = 'https://portalkimia.github.io/suitehub/media/';
export const DRIVE_FOLDER_ID = '1oJQYW7QxMvbBhyNmKBNQZrE-yh6cdXBk';

export type VisualType =
  | 'phenomenonFigure'
  | 'particleScene'
  | 'atomOrbitalDiagram'
  | 'moleculeVseprView'
  | 'energyProfileChart'
  | 'phTitrationPlot'
  | 'reactionEquilibriumSim'
  | 'electrochemCell';

export interface VisualSpec {
  tipe: VisualType;
  config: Record<string, unknown>;
  caption: string;
}

export interface Hotspot {
  id: string;
  x: number;
  y: number;
  label: string;
  penjelasan: string;
}

export interface MediaDocumentV1 {
  schemaVersion: 1;
  id: string;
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
      hotspots: Hotspot[];
    };
    integrasiIslam?: { arab: string; arti: string; sumber: string };
  };
  langkahKonsep: Array<{
    id: string;
    judul: string;
    paragraf: string[];
    poinKunci?: string[];
    miskonsepsi?: { salah: string; benar: string; alasan: string };
    cekPaham?: { pertanyaan: string; petunjuk: string };
    visual: VisualSpec;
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
    labFile?: string;
    judulLab?: string;
    petunjuk: string;
    tabelLkpd: {
      kolom: string[];
      baris: Array<{ label: string; sublabel?: string; jumlahInput: number }>;
    };
    esaiAnalisis: Array<{ id: string; pertanyaan: string; placeholder: string }>;
  };
  latihanMandiri: Array<{
    id:
      | 'latihan-mandiri-1'
      | 'latihan-mandiri-2'
      | 'latihan-mandiri-3'
      | 'latihan-mandiri-4'
      | 'latihan-mandiri-5'
      | 'latihan-mandiri-6';
    kategori: string;
    soal: string;
  }>;
  evaluasi: Array<{
    q: string;
    options: string[];
    answer: number;
  }>;
  refleksi: Array<{ id: string; pertanyaan: string }>;
}

export interface CatalogItem {
  id: string;
  mediaId?: string;
  title: string;
  subject: string;
  grade: string;
  topic: string;
  format: 'JSON' | 'HTML' | 'PDF' | 'PPT' | 'VIDEO' | string;
  url: string;
  embedUrl?: string;
  description: string;
  date: string;
  folderId: string;
}

export interface CatalogSettings {
  hidden?: Record<string, boolean>;
  [key: string]: unknown;
}

export type MaterialResponse =
  | {
      success: true;
      format: 'json';
      content: MediaDocumentV1;
      title: string;
      fileId: string;
      url: string;
      source: string;
    }
  | {
      success: true;
      format: 'html';
      html: string;
      title: string;
      fileId: string;
      url: string;
      source: string;
    }
  | { success: false; message: string };

export type TeacherApiAction =
  | 'loginDashboard'
  | 'logout'
  | 'dashboardFast'
  | 'detail'
  | 'review'
  | 'reopen'
  | 'retryAI'
  | 'taskData'
  | 'saveTask'
  | 'archiveTask'
  | 'deleteTask'
  | 'studentData'
  | 'saveStudents'
  | 'setStudentActive'
  | 'saveCatalogSettings';

export interface SubmissionPayloadV3 {
  schemaVersion: 3;
  mediaVersion: 'submission-v3-final';
  mediaId: string;
  materi: string;
  assignmentId: string;
  classCode: string;
  studentName: string;
  studentAccessCode: string;
  assignmentRevision: number;
  submissionId: string;
  receiptToken: string;
  submittedAt: string;
  siswa: { nama: string; kelas: string; nis: string; tanggal: string };
  nilai: { skorKuis: number; benar: number; total: number };
  jawaban: {
    kuis: Array<{
      nomor: number;
      pertanyaan: string;
      pilihan: number | null;
      jawaban: string;
      benar: boolean;
    }>;
    esai: Record<string, string>;
    lks: Record<string, string>;
    refleksi: Record<string, string | number>;
    isianLain: Record<string, string>;
  };
  laporanTeks: string;
}
```

- [ ] **Step 3: Tulis failing test di `tests/core.test.ts`**

```ts
import { describe, expect, it } from 'vitest';
import { resolveLabUrl, sanitizeLegacyHtml } from '../src/services/labResolver';

describe('labResolver', () => {
  it('resolves bare Lab filename to canonical GitHub Pages URL', () => {
    expect(resolveLabUrl('Lab_Sifat_Koligatif_DeepDive.html')).toBe(
      'https://portalkimia.github.io/suitehub/media/Lab_Sifat_Koligatif_DeepDive.html'
    );
  });

  it('deduplicates repeated suitehub/media prefix', () => {
    expect(
      resolveLabUrl(
        'https://portalkimia.github.io/suitehub/media/https://portalkimia.github.io/suitehub/media/Lab_Sel_Volta_DeepDive.html'
      )
    ).toBe('https://portalkimia.github.io/suitehub/media/Lab_Sel_Volta_DeepDive.html');
  });

  it('rejects javascript: and non-lab invalid URLs', () => {
    expect(resolveLabUrl('javascript:alert(1)')).toBeNull();
    expect(resolveLabUrl('')).toBeNull();
  });

  it('normalizes duplicated Lab href inside legacy HTML', () => {
    const raw =
      '<a href="https://portalkimia.github.io/suitehub/media/https://portalkimia.github.io/suitehub/media/Lab_Reaksi_Redoks_DeepDive.html">Buka</a>';
    expect(sanitizeLegacyHtml(raw)).toContain(
      'href="https://portalkimia.github.io/suitehub/media/Lab_Reaksi_Redoks_DeepDive.html"'
    );
  });
});
```

- [ ] **Step 4: Jalankan test untuk memastikan gagal**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/core.test.ts`
Expected: FAIL karena `src/services/labResolver.ts` belum dibuat.

- [ ] **Step 5: Implementasi minimal `src/services/labResolver.ts`**

```ts
import { LAB_BASE_URL } from '../types/media';

const LAB_FILE_RE = /(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;

export function resolveLabUrl(raw: string): string | null {
  const input = String(raw || '').trim();
  if (!input || /^javascript:/i.test(input) || /^data:/i.test(input)) return null;

  const labMatch = input.match(LAB_FILE_RE);
  if (labMatch && labMatch[1]) {
    return LAB_BASE_URL + labMatch[1];
  }

  const stripped = input
    .replace(new RegExp(`^(${escapeRegExp(LAB_BASE_URL)})+`, 'i'), '')
    .replace(/^\.?\//, '');

  if (/^https?:\/\//i.test(stripped)) {
    return stripped;
  }

  if (/^[A-Za-z0-9_-]+\.html$/i.test(stripped)) {
    return LAB_BASE_URL + stripped;
  }

  return null;
}

export function sanitizeLegacyHtml(html: string): string {
  return String(html || '').replace(
    /href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,
    (_m, quote: string, href: string) => {
      const clean = resolveLabUrl(href);
      return clean ? `href=${quote}${clean}${quote}` : _m;
    }
  );
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
```

- [ ] **Step 6: Jalankan verifikasi test & typecheck**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/core.test.ts; npm.cmd run typecheck`
Expected: 4/4 tests PASS, `tsc --noEmit` exit 0.

---

### Task 2: GAS Backend Support for `*.media.json` & Zero-Downtime Fallback (`Code.gs`)

**Files:**
- Modify: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Code.gs:93-102` (`doGet`), `:532-652` (`findDriveFileInPortalFolder`, `fetchMaterialContent`, `fetchHtmlContent`), `:903-1203` (`syncDriveFolder`), `:357-371` (`getMaterials`).
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\test-media-json-gas.cjs`

**Interfaces:**
- Consumes: `MediaDocumentV1` JSON structure di folder Google Drive `1oJQYW7QxMvbBhyNmKBNQZrE-yh6cdXBk`.
- Produces:
  - `doGet` action `fetchMaterial` / `fetchMaterialContent` (dan `fetchHtml` tetap didukung).
  - `fetchMaterialContent(target, fileParam, titleParam)` → `{ success: true, format: 'json', content, title, fileId, url, source }` atau `{ success: true, format: 'html', html, title, fileId, url, source }`.
  - `syncDriveFolder(folderInput)` memprioritaskan `<base>.media.json` di atas `<base>.html` (format kolom `'JSON'`, metadata `judul`, `kelas`, `fase`, `topik` dibaca dari JSON `meta`).

- [ ] **Step 1: Tulis test `test-media-json-gas.cjs` (harus gagal dulu)**

```js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const assert = require('assert/strict');

function makeFile(id, name, content, mimeType) {
  return {
    getId: () => id,
    getName: () => name,
    getMimeType: () => mimeType,
    getBlob: () => ({ getDataAsString: () => content }),
  };
}

function makeSheet(initialRows) {
  const rows = initialRows.map(r => r.slice());
  return {
    rows,
    getLastRow: () => rows.length,
    getLastColumn: () => rows.reduce((m, r) => Math.max(m, r.length), 0),
    getDataRange: () => ({ getValues: () => rows.map(r => r.slice()) }),
    getRange: (r, c, n = 1, m = 1) => ({
      getValues: () => Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => rows[r + i - 1]?.[c + j - 1] ?? '')),
      setValues: vals => vals.forEach((row, i) => row.forEach((v, j) => {
        rows[r + i - 1] ||= [];
        rows[r + i - 1][c + j - 1] = v;
      })),
    }),
    appendRow: row => rows.push(row.slice()),
    deleteRow: idx => rows.splice(idx - 1, 1),
  };
}

const sampleJson = JSON.stringify({
  schemaVersion: 1,
  id: 'konsep-mol-stoikiometri-10',
  meta: {
    judul: 'Konsep Mol & Stoikiometri',
    subjudul: 'Dari partikel ke gram',
    kelas: '10',
    fase: 'E',
    topik: 'Hukum Dasar & Stoikiometri',
    estimasiMenit: 35,
    prasyarat: [],
    kataKunci: ['mol'],
  },
});

const driveFiles = [
  makeFile('id-mol-json', 'Konsep_Mol_dan_Stoikiometri_10_Fase_E.media.json', sampleJson, 'application/json'),
  makeFile('id-mol-html', 'Konsep_Mol_dan_Stoikiometri_10_Fase_E.html', '<title>Konsep Mol Lama</title>', 'text/html'),
  makeFile('id-old-html', 'Ikatan_Ion_Kovalen_dan_Logam_11_Fase_F.html', '<title>Ikatan Ion</title><a href="https://portalkimia.github.io/suitehub/media/https://portalkimia.github.io/suitehub/media/Lab_Geometri_Molekul_VSEPR_DeepDive.html">Lab</a>', 'text/html'),
  makeFile('id-lab', 'Lab_Sel_Volta_DeepDive.html', '<html></html>', 'text/html'),
  makeFile('id-index', 'index.html', '<html></html>', 'text/html'),
  makeFile('id-guru', 'Guru.html', '<html></html>', 'text/html'),
];

const sheet = makeSheet([['ID', 'Judul', 'Pelajaran', 'Tingkat/Kelas', 'Bab/Topik', 'Format', 'URL Asli', 'Deskripsi', 'Tanggal', 'ID Folder Drive']]);
const ss = { getSheetByName: n => (n === 'BahanAjar' ? sheet : null), insertSheet: () => sheet };
const folder = {
  getName: () => 'Media_Pembelajaran_Kimia_Drive',
  getFiles: () => {
    let i = 0;
    return { hasNext: () => i < driveFiles.length, next: () => driveFiles[i++] };
  },
  getFilesByName: name => {
    const matched = driveFiles.filter(f => f.getName() === name);
    let i = 0;
    return { hasNext: () => i < matched.length, next: () => matched[i++] };
  },
};

const ctx = vm.createContext({
  console,
  SpreadsheetApp: { openById: () => ss, getActiveSpreadsheet: () => ss, flush() {} },
  DriveApp: { getFolderById: () => folder, getFileById: id => driveFiles.find(f => f.getId() === id) },
  MimeType: { HTML: 'text/html', PDF: 'application/pdf', GOOGLE_SLIDES: 'slides', MICROSOFT_POWERPOINT: 'ppt' },
  Utilities: { formatDate: () => '2026-12-21', getUuid: () => crypto.randomUUID() },
  Session: { getScriptTimeZone: () => 'Asia/Jakarta' },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: t => ({ t, setMimeType() { return this; } }) },
  HtmlService: { XFrameOptionsMode: { ALLOWALL: 'ALLOWALL' } },
});
vm.runInContext(fs.readFileSync(path.join(__dirname, 'Code.gs'), 'utf8'), ctx);

const syncRes = ctx.syncDriveFolder('1oJQYW7QxMvbBhyNmKBNQZrE-yh6cdXBk');
assert.equal(syncRes.success, true);
const titles = sheet.rows.slice(1).map(r => ({ judul: r[1], format: r[5], grade: r[3], topic: r[4] }));
assert.equal(titles.length, 2, 'Should deduplicate .media.json over .html and ignore index/Guru/Lab: ' + JSON.stringify(titles));
assert.equal(titles.find(t => t.format === 'JSON').judul, 'Konsep Mol & Stoikiometri');
assert.equal(titles.find(t => t.format === 'JSON').grade, 'Kelas 10 (Fase E)');
assert.equal(titles.find(t => t.format === 'HTML').judul, 'Ikatan Ion Kovalen dan Logam');

const jsonMat = ctx.fetchMaterialContent('id-mol-json', 'Konsep_Mol_dan_Stoikiometri_10_Fase_E.media.json', '');
assert.equal(jsonMat.success, true);
assert.equal(jsonMat.format, 'json');
assert.equal(jsonMat.content.id, 'konsep-mol-stoikiometri-10');

const htmlMat = ctx.fetchMaterialContent('id-old-html', 'Ikatan_Ion_Kovalen_dan_Logam_11_Fase_F.html', '');
assert.equal(htmlMat.success, true);
assert.equal(htmlMat.format, 'html');
assert.ok(htmlMat.html.includes('href="https://portalkimia.github.io/suitehub/media/Lab_Geometri_Molekul_VSEPR_DeepDive.html"'));
console.log('PASS test-media-json-gas.cjs');
```

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

Run: `node "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\test-media-json-gas.cjs"`
Expected: FAIL (`ctx.fetchMaterialContent is not a function` atau duplikasi baris JSON + HTML).

- [ ] **Step 3: Perbarui `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Code.gs`**

1. Pada `doGet(e)` tepat setelah blok `action === 'fetchHtml'`:
```js
  if (action === 'fetchMaterial' || action === 'fetchMaterialContent') {
    const target = e.parameter.target || e.parameter.url || e.parameter.id || '';
    const fileParam = e.parameter.file || e.parameter.name || '';
    const titleParam = e.parameter.title || '';
    const result = fetchMaterialContent(target, fileParam, titleParam);
    return ContentService.createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  }
```
2. Pada `findDriveFileInPortalFolder(targetId, targetFile, targetTitle)`: ubah normalisasi nama agar mengenali `.media.json` dan memprioritaskan berkas `.media.json` dibanding `.html` untuk nama dasar yang sama:
```js
  const stripMediaExt = function(s) {
    return String(s || '').replace(/\.media\.json$/i, '').replace(/\.html?$/i, '');
  };
  const normalizeKey = function(str) {
    return stripMediaExt(String(str || '').replace(/^.*\/+/g, ''))
      .replace(/_+(?:kelas_*)?(?:10|11|12|umum)(?:_+fase_[ef][12]?)?$/i, '')
      .replace(/[^a-zA-Z0-9]+/g, ' ')
      .trim()
      .toLowerCase();
  };
```
Pada pencarian eksak, cek `base + '.media.json'` terlebih dahulu sebelum `base + '.html'`; pada pemindaian `allFiles`, izinkan `/\.media\.json$/i.test(fName) || /\.html?$/i.test(fName)` dan dahulukan match `.media.json`.
3. Tambahkan `fetchMaterialContent(target, fileParam, titleParam)` tepat di atas `fetchHtmlContent`:
```js
function fetchMaterialContent(target, fileParam, titleParam) {
  try {
    target = String(target || '').trim();
    fileParam = String(fileParam || '').trim();
    titleParam = String(titleParam || '').trim();
    if (!target && !fileParam && !titleParam) {
      return { success: false, message: 'Target URL/ID/Nama berkas kosong.' };
    }
    const driveFile = findDriveFileInPortalFolder(target, fileParam, titleParam);
    if (driveFile) {
      const fName = driveFile.getName();
      const rawText = driveFile.getBlob().getDataAsString('UTF-8');
      const fileUrl = 'https://drive.google.com/file/d/' + driveFile.getId() + '/view?usp=sharing';
      if (/\.media\.json$/i.test(fName)) {
        return {
          success: true,
          format: 'json',
          content: JSON.parse(rawText),
          title: fName,
          fileId: driveFile.getId(),
          url: fileUrl,
          source: 'drive'
        };
      }
      return {
        success: true,
        format: 'html',
        html: rewriteMediaHtmlLinks_(rawText),
        title: fName,
        fileId: driveFile.getId(),
        url: fileUrl,
        source: 'drive'
      };
    }
    const htmlRes = fetchHtmlContent(target, fileParam, titleParam);
    if (htmlRes && htmlRes.success) return Object.assign({ format: 'html' }, htmlRes);
    return htmlRes;
  } catch (err) {
    return { success: false, message: 'Gagal membaca materi dari Google Drive: ' + err.toString() };
  }
}
```
4. Pada `syncDriveFolder(folderInput)`:
   - Abaikan berkas shell app: `if (/^(index|reader|Guru)\.html$/i.test(fName)) continue;`
   - Kumpulkan `jsonBaseNames = new Set()` dari semua berkas berakhiran `.media.json`.
   - Saat memproses daftar berkas, jika `rawName` berakhiran `.html` dan `jsonBaseNames.has(rawName.replace(/\.html?$/i, '').toLowerCase())`, lewati berkas `.html` itu (dan bersihkan baris lamanya dari `BahanAjar` bila perlu).
   - Untuk berkas `.media.json`, set `format = 'JSON'`, parse JSON lalu isi `cleanTitle = parsed.meta.judul`, `grade = 'Kelas ' + parsed.meta.kelas + ' (Fase ' + parsed.meta.fase + ')'`, `topic = parsed.meta.topik || topic`, dan `desc = parsed.meta.subjudul || desc`.

- [ ] **Step 4: Jalankan test baru dan seluruh tes regresi backend**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia"; node test-media-json-gas.cjs; node test-submissions.cjs; node test-teacher.cjs`
Expected: `PASS test-media-json-gas.cjs`, `TOTAL 85 storage/media regression checks passed`, `TOTAL 25 teacher/task checks passed`.

---

### Task 3: Client Services — `gasApi.ts` (SWR Cache & Dual-Transport Teacher API) & `submission.ts` (`PortalSubmission` v3)

**Files:**
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\services\gasApi.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\services\submission.ts`
- Test: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\tests\services.test.ts`

**Interfaces:**
- Consumes: `GAS_ENDPOINT`, `CatalogItem`, `CatalogSettings`, `MaterialResponse`, `TeacherApiAction`, `SubmissionPayloadV3`, `MediaDocumentV1` dari `src/types/media.ts`.
- Produces:
  - `gasApi.ts`:
    - `fetchCatalog(onFresh?: (items: CatalogItem[]) => void): Promise<CatalogItem[]>`
    - `fetchCatalogSettings(): Promise<CatalogSettings>`
    - `fetchMaterial(params: { id?: string; file?: string; title?: string }, onFresh?: (res: MaterialResponse) => void): Promise<MaterialResponse>`
    - `teacherApi<T = unknown>(action: TeacherApiAction, token: string, body?: Record<string, unknown>): Promise<T>`
  - `submission.ts`:
    - `collectSubmission(mediaId: string, title: string, answers: Array<number | null>, questions: MediaDocumentV1['evaluasi'], activeStudent?: { name: string; className: string; nis: string } | null): Omit<SubmissionPayloadV3, 'assignmentId' | 'classCode' | 'studentName' | 'studentAccessCode' | 'assignmentRevision' | 'submissionId' | 'receiptToken' | 'submittedAt'>`
    - `saveFieldDrafts(mediaId: string): void`
    - `restoreFieldDrafts(mediaId: string): void`
    - `clearFieldDrafts(mediaId: string): void`
    - `checkStudentAccess(mediaId: string, classCode: string, studentName: string): Promise<Record<string, unknown>>`
    - `submitFinalPacket(payload: SubmissionPayloadV3): Promise<{ success: boolean; stored: boolean; submissionId: string; message?: string }>`

- [ ] **Step 1: Tulis failing test di `tests/services.test.ts`**

```ts
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchCatalog, teacherApi } from '../src/services/gasApi';
import { collectSubmission, restoreFieldDrafts, saveFieldDrafts } from '../src/services/submission';

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('gasApi', () => {
  it('returns cached catalog immediately and refreshes in background', async () => {
    localStorage.setItem(
      'pk_swr_catalog_v1',
      JSON.stringify({
        ts: Date.now(),
        data: [{ id: 'old', title: 'Lama', subject: 'Kimia', grade: 'Kelas 10 (Fase E)', topic: 'Mol', format: 'JSON', url: '', description: '', date: '', folderId: '' }],
      })
    );
    const freshData = [{ id: 'new', title: 'Baru', subject: 'Kimia', grade: 'Kelas 10 (Fase E)', topic: 'Mol', format: 'JSON', url: '', description: '', date: '', folderId: '' }];
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true, data: freshData }) }));
    let refreshed: unknown = null;
    const initial = await fetchCatalog(items => { refreshed = items; });
    expect(initial[0].id).toBe('old');
    await new Promise(r => setTimeout(r, 20));
    expect((refreshed as Array<{ id: string }>)[0].id).toBe('new');
  });

  it('calls GAS teacherApi via POST fetch outside Apps Script', async () => {
    const mockFetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true, data: { token: 'abc' } }) });
    vi.stubGlobal('fetch', mockFetch);
    const res = await teacherApi<{ token: string }>('loginDashboard', '', { password: 'secret-password-12' });
    expect(res.token).toBe('abc');
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.action).toBe('teacherApi');
    expect(body.teacherAction).toBe('loginDashboard');
  });
});

describe('submission', () => {
  it('groups fields identically to PortalSubmission v3 and persists drafts', () => {
    document.body.innerHTML = `
      <input id="student-name" value="Aisyah" />
      <input id="student-class" value="XI-1" />
      <input id="student-nis" value="007" />
      <input id="lkpd-obs-r1-c1" value="pH = 3" />
      <textarea id="essay-analisis-1">Karena terionisasi sempurna.</textarea>
      <textarea id="latihan-mandiri-1">n = m / Mr</textarea>
      <textarea id="ref-1">Sudah memahami asam-basa.</textarea>
    `;
    saveFieldDrafts('teori-asam-basa-ph-11');
    const payload = collectSubmission(
      'teori-asam-basa-ph-11',
      'Teori Asam-Basa',
      [1],
      [{ q: 'pH HCl?', options: ['7', '1'], answer: 1 }]
    );
    expect(payload.nilai.skorKuis).toBe(100);
    expect(payload.jawaban.lks['lkpd-obs-r1-c1']).toBe('pH = 3');
    expect(payload.jawaban.esai['essay-analisis-1']).toBe('Karena terionisasi sempurna.');
    expect(payload.jawaban.isianLain['latihan-mandiri-1']).toBe('n = m / Mr');
    expect(payload.jawaban.refleksi['ref-1']).toBe('Sudah memahami asam-basa.');
    expect(payload.laporanTeks).toContain('ISIANLAIN');

    (document.getElementById('latihan-mandiri-1') as HTMLTextAreaElement).value = '';
    restoreFieldDrafts('teori-asam-basa-ph-11');
    expect((document.getElementById('latihan-mandiri-1') as HTMLTextAreaElement).value).toBe('n = m / Mr');
  });
});
```

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/services.test.ts`
Expected: FAIL karena `gasApi.ts` dan `submission.ts` belum dibuat.

- [ ] **Step 3: Implementasi `src/services/gasApi.ts` dan `src/services/submission.ts`**

`src/services/gasApi.ts`:
```ts
import {
  GAS_ENDPOINT,
  type CatalogItem,
  type CatalogSettings,
  type MaterialResponse,
  type TeacherApiAction,
} from '../types/media';

const CATALOG_CACHE_KEY = 'pk_swr_catalog_v1';

interface CacheEnvelope<T> {
  ts: number;
  data: T;
}

function readCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEnvelope<T>;
    return parsed?.data ?? null;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Abaikan jika kuota localStorage penuh
  }
}

export async function fetchCatalog(onFresh?: (items: CatalogItem[]) => void): Promise<CatalogItem[]> {
  const cached = readCache<CatalogItem[]>(CATALOG_CACHE_KEY);
  const refresh = fetch(`${GAS_ENDPOINT}?action=getMaterials`)
    .then(r => r.json())
    .then((res: { success?: boolean; data?: CatalogItem[] }) => {
      if (res?.success && Array.isArray(res.data)) {
        writeCache(CATALOG_CACHE_KEY, res.data);
        if (onFresh) onFresh(res.data);
        return res.data;
      }
      return cached ?? [];
    })
    .catch(() => cached ?? []);

  if (cached) {
    void refresh;
    return cached;
  }
  return refresh;
}

export async function fetchCatalogSettings(): Promise<CatalogSettings> {
  try {
    const res = await fetch(`${GAS_ENDPOINT}?action=catalogSettings`).then(r => r.json());
    return (res?.data || res || {}) as CatalogSettings;
  } catch {
    return {};
  }
}

export async function fetchMaterial(
  params: { id?: string; file?: string; title?: string },
  onFresh?: (res: MaterialResponse) => void
): Promise<MaterialResponse> {
  const cacheKey = `pk_swr_mat_v1_${params.id || params.file || params.title || ''}`;
  const cached = readCache<MaterialResponse>(cacheKey);
  const qs = new URLSearchParams({ action: 'fetchMaterial' });
  if (params.id) qs.set('target', params.id);
  if (params.file) qs.set('file', params.file);
  if (params.title) qs.set('title', params.title);

  const refresh = fetch(`${GAS_ENDPOINT}?${qs.toString()}`)
    .then(r => r.json())
    .then((res: MaterialResponse) => {
      if (res?.success) {
        writeCache(cacheKey, res);
        if (onFresh) onFresh(res);
      }
      return res;
    })
    .catch((err: unknown) => ({
      success: false as const,
      message: err instanceof Error ? err.message : 'Gagal menghubungi server.',
    }));

  if (cached && cached.success) {
    void refresh;
    return cached;
  }
  return refresh;
}

declare global {
  interface Window {
    google?: {
      script?: {
        run?: {
          withSuccessHandler: (cb: (res: { success?: boolean; data?: unknown; message?: string }) => void) => {
            withFailureHandler: (errCb: (e: Error) => void) => {
              portalTeacherApi: (payload: Record<string, unknown>) => void;
            };
          };
        };
      };
    };
  }
}

export function teacherApi<T = unknown>(
  action: TeacherApiAction,
  token: string,
  body: Record<string, unknown> = {}
): Promise<T> {
  return new Promise((resolve, reject) => {
    if (window.google?.script?.run) {
      window.google.script.run
        .withSuccessHandler(r =>
          r?.success ? resolve(r.data as T) : reject(new Error(r?.message || 'Permintaan gagal.'))
        )
        .withFailureHandler(e => reject(new Error(e.message || 'Koneksi gagal.')))
        .portalTeacherApi({ action, token, ...body });
      return;
    }

    fetch(GAS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({ action: 'teacherApi', teacherAction: action, token, ...body }),
    })
      .then(res => res.json())
      .then((r: { success?: boolean; data?: T; message?: string }) =>
        r?.success ? resolve(r.data as T) : reject(new Error(r?.message || 'Permintaan server ditolak.'))
      )
      .catch((e: unknown) =>
        reject(new Error('Koneksi server gagal: ' + (e instanceof Error ? e.message : String(e))))
      );
  });
}
```

`src/services/submission.ts`:
```ts
import { GAS_ENDPOINT, type MediaDocumentV1, type SubmissionPayloadV3 } from '../types/media';

const DRAFT_PREFIX = 'pk_draft_fields_';

function val(id: string): string {
  const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null;
  return (el?.value || '').trim();
}

function stripTags(html: string): string {
  const div = document.createElement('div');
  div.innerHTML = String(html || '');
  return (div.textContent || '').trim();
}

export function saveFieldDrafts(mediaId: string): void {
  try {
    const data: Record<string, string> = {};
    document.querySelectorAll('input[id], textarea[id], select[id]').forEach(node => {
      const el = node as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
      if (/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(el.type || '')) return;
      if (/^(student-(name|class|nis|no|date)$|pk-)/.test(el.id)) return;
      if (el.value) data[el.id] = el.value;
    });
    localStorage.setItem(DRAFT_PREFIX + mediaId, JSON.stringify(data));
  } catch {
    // Abaikan error kuota
  }
}

export function restoreFieldDrafts(mediaId: string): void {
  try {
    const raw = localStorage.getItem(DRAFT_PREFIX + mediaId);
    if (!raw) return;
    const data = JSON.parse(raw) as Record<string, string>;
    Object.entries(data).forEach(([id, v]) => {
      const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null;
      if (el && !el.value && typeof v === 'string') el.value = v;
    });
  } catch {
    // Abaikan JSON rusak
  }
}

export function clearFieldDrafts(mediaId: string): void {
  try {
    localStorage.removeItem(DRAFT_PREFIX + mediaId);
  } catch {
    // Abaikan error
  }
}

export function collectSubmission(
  mediaId: string,
  title: string,
  answers: Array<number | null>,
  questions: MediaDocumentV1['evaluasi'],
  activeStudent?: { name: string; className: string; nis: string } | null
): Omit<
  SubmissionPayloadV3,
  | 'assignmentId'
  | 'classCode'
  | 'studentName'
  | 'studentAccessCode'
  | 'assignmentRevision'
  | 'submissionId'
  | 'receiptToken'
  | 'submittedAt'
> {
  const siswa = {
    nama: val('student-name') || val('pk-student-name') || activeStudent?.name || '',
    kelas: val('student-class') || activeStudent?.className || val('pk-class-code') || '',
    nis: val('student-nis') || val('student-no') || activeStudent?.nis || '',
    tanggal: val('student-date'),
  };
  if (!siswa.nama || !siswa.kelas) {
    throw new Error('Isi nama lengkap dan kelas sebelum mengirim.');
  }

  const jawaban: SubmissionPayloadV3['jawaban'] = {
    kuis: [],
    esai: {},
    lks: {},
    refleksi: {},
    isianLain: {},
  };

  let correct = 0;
  questions.forEach((q, i) => {
    const selected = answers[i] ?? null;
    const benar = selected !== null && selected === q.answer;
    if (benar) correct++;
    jawaban.kuis.push({
      nomor: i + 1,
      pertanyaan: stripTags(q.q),
      pilihan: selected,
      jawaban: selected === null ? '' : stripTags(q.options[selected] || ''),
      benar,
    });
  });

  document.querySelectorAll('input[id], textarea[id], select[id]').forEach(node => {
    const el = node as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    if (/^(password|file|hidden|button|submit|reset)$/i.test(el.type || '')) return;
    if (/^(student-(name|class|nis|no|date)$|pk-)/.test(el.id)) return;
    const id = el.id.replace(/^mob-/, '');
    const v =
      /^(checkbox|radio)$/.test(el.type)
        ? (el as HTMLInputElement).checked
          ? el.value
          : ''
        : el.value;
    const group = /essay|esai/i.test(id)
      ? jawaban.esai
      : /^(obs-|lks-|lkpd-)/.test(id)
        ? jawaban.lks
        : /reflec|refleksi|^ref-/.test(id)
          ? jawaban.refleksi
          : jawaban.isianLain;
    if (!(id in group) || v !== '') group[id] = v;
  });

  const score = questions.length ? Math.round((correct / questions.length) * 100) : 0;
  const laporanTeks = [
    title,
    `${siswa.nama} | ${siswa.kelas}`,
    `Nilai kuis: ${score}`,
    ...(['esai', 'lks', 'isianLain', 'refleksi'] as const).map(
      k =>
        `${k.toUpperCase()}\n` +
        Object.entries(jawaban[k])
          .map(([id, v]) => `${id}: ${v}`)
          .join('\n')
    ),
  ].join('\n\n');

  return {
    schemaVersion: 3,
    mediaVersion: 'submission-v3-final',
    mediaId,
    materi: title,
    siswa,
    nilai: { skorKuis: score, benar: correct, total: questions.length },
    jawaban,
    laporanTeks,
  };
}

export async function sha256Hex48(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 48);
}

export async function checkStudentAccess(
  mediaId: string,
  classCode: string,
  studentName: string
): Promise<Record<string, unknown>> {
  const res = await fetch(GAS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: JSON.stringify({
      action: 'studentAccess',
      mediaId,
      classCode: classCode.toUpperCase(),
      studentAccessCode: classCode.toUpperCase(),
      studentName,
    }),
  });
  return res.json();
}

export async function submitFinalPacket(
  payload: SubmissionPayloadV3
): Promise<{ success: boolean; stored: boolean; submissionId: string; message?: string }> {
  const res = await fetch(GAS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: JSON.stringify(payload),
  });
  return res.json();
}
```

- [ ] **Step 4: Jalankan test & typecheck**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/services.test.ts; npm.cmd run typecheck`
Expected: 3/3 tests PASS, `tsc --noEmit` exit 0.

---

### Task 4: Data-Driven Chemistry Visuals Library (`src/visuals/` — 8 Interactive Components)

**Files:**
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\visuals\phenomenonFigure.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\visuals\particleScene.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\visuals\atomOrbitalDiagram.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\visuals\moleculeVseprView.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\visuals\energyProfileChart.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\visuals\phTitrationPlot.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\visuals\reactionEquilibriumSim.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\visuals\electrochemCell.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\visuals\registry.ts`
- Test: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\tests\visuals.test.ts`

**Interfaces:**
- Consumes: `VisualSpec`, `VisualType`, `Hotspot` dari `src/types/media.ts`.
- Produces: `renderVisual(spec: VisualSpec, container: HTMLElement): () => void` (mengembalikan fungsi *cleanup* untuk menghapus listener/timer).

- [ ] **Step 1: Tulis failing test di `tests/visuals.test.ts` untuk seluruh 8 komponen visual**

```ts
import { describe, expect, it } from 'vitest';
import { renderVisual } from '../src/visuals/registry';
import type { VisualSpec } from '../src/types/media';

const allSpecs: VisualSpec[] = [
  {
    tipe: 'phenomenonFigure',
    caption: 'Es puter',
    config: {
      src: './assets/img/sifat-koligatif-larutan-12/fenomena.webp',
      alt: 'Es puter garam',
      hotspots: [{ id: 'h1', x: 35, y: 40, label: 'Garam + Es', penjelasan: 'Menurunkan titik beku.' }],
    },
  },
  {
    tipe: 'particleScene',
    caption: 'Partikel terlarut',
    config: { labelSolvent: 'Air (H₂O)', labelSolute: 'NaCl', defaultSolute: 8, maxSolute: 20 },
  },
  {
    tipe: 'atomOrbitalDiagram',
    caption: 'Model Bohr',
    config: { defaultZ: 11 },
  },
  {
    tipe: 'moleculeVseprView',
    caption: 'Geometri VSEPR',
    config: { defaultShape: 'tetrahedral' },
  },
  {
    tipe: 'energyProfileChart',
    caption: 'Profil Entalpi',
    config: { deltaH: -57.2, ea: 80, eaCatalyst: 45 },
  },
  {
    tipe: 'phTitrationPlot',
    caption: 'Skala pH',
    config: { defaultPh: 3 },
  },
  {
    tipe: 'reactionEquilibriumSim',
    caption: 'Kesetimbangan NO₂/N₂O₄',
    config: { reaction: '2 NO₂(g) ⇌ N₂O₄(g)', deltaH: -57.2 },
  },
  {
    tipe: 'electrochemCell',
    caption: 'Sel Volta Daniell',
    config: { anode: 'Zn', cathode: 'Cu', eCell: 1.1 },
  },
];

describe('chemistry visuals registry', () => {
  it.each(allSpecs)('renders and cleans up %s', spec => {
    const el = document.createElement('div');
    const cleanup = renderVisual(spec, el);
    expect(el.textContent?.trim().length).toBeGreaterThan(0);
    expect(el.innerHTML).not.toContain('undefined');
    cleanup();
  });

  it('toggles hotspot detail on phenomenonFigure click', () => {
    const el = document.createElement('div');
    renderVisual(allSpecs[0], el);
    (el.querySelector('button[data-hotspot="h1"]') as HTMLButtonElement).click();
    expect(el.textContent).toContain('Menurunkan titik beku.');
  });

  it('updates Bohr shell distribution when atomic number changes', () => {
    const el = document.createElement('div');
    renderVisual(allSpecs[2], el);
    const input = el.querySelector('input[type="range"]') as HTMLInputElement;
    input.value = '17';
    input.dispatchEvent(new Event('input'));
    expect(el.textContent).toContain('2, 8, 7');
  });
});
```

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/visuals.test.ts`
Expected: FAIL karena `src/visuals/registry.ts` belum dibuat.

- [ ] **Step 3: Implementasi ke-8 komponen visual & `src/visuals/registry.ts`**

`src/visuals/phenomenonFigure.ts`:
```ts
import type { Hotspot } from '../types/media';

export function renderPhenomenonFigure(config: Record<string, unknown>, container: HTMLElement): () => void {
  const src = String(config.src || '');
  const alt = String(config.alt || 'Ilustrasi fenomena kimia');
  const credit = config.credit ? String(config.credit) : '';
  const hotspots = Array.isArray(config.hotspots) ? (config.hotspots as Hotspot[]) : [];

  container.innerHTML = `
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${src}" alt="${alt}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${hotspots
          .map(
            (h, i) => `
          <button type="button" data-hotspot="${h.id}"
            style="left:${h.x}%;top:${h.y}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${h.label}">${i + 1}</button>`
          )
          .join('')}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${hotspots.length ? `Klik nomor 1–${hotspots.length} pada gambar untuk melihat penjelasan molekulernya.` : alt}
      </div>
      ${credit ? `<p class="text-[11px] font-mono text-muted">${credit}</p>` : ''}
    </div>
  `;

  const panel = container.querySelector('[data-role="hotspot-panel"]') as HTMLElement;
  const onClick = (e: Event) => {
    const btn = (e.target as HTMLElement).closest('button[data-hotspot]') as HTMLButtonElement | null;
    if (!btn) return;
    const h = hotspots.find(item => item.id === btn.dataset.hotspot);
    if (!h) return;
    panel.innerHTML = `<strong class="text-ink font-semibold">${h.label}:</strong> ${h.penjelasan}`;
  };
  container.addEventListener('click', onClick);
  return () => container.removeEventListener('click', onClick);
}
```

`src/visuals/particleScene.ts`:
```ts
export function renderParticleScene(config: Record<string, unknown>, container: HTMLElement): () => void {
  const labelSolvent = String(config.labelSolvent || 'Pelarut (H₂O)');
  const labelSolute = String(config.labelSolute || 'Zat Terlarut');
  const maxSolute = Number(config.maxSolute || 24);
  let soluteCount = Number(config.defaultSolute ?? 8);

  const renderSvg = () => {
    const dots: string[] = [];
    for (let i = 0; i < 28; i++) {
      const cx = 24 + ((i * 53) % 352);
      const cy = 24 + ((i * 37) % 152);
      dots.push(`<circle cx="${cx}" cy="${cy}" r="5" fill="#94A3B8" opacity="0.65" />`);
    }
    for (let i = 0; i < soluteCount; i++) {
      const cx = 30 + ((i * 67 + 19) % 340);
      const cy = 28 + ((i * 43 + 13) % 144);
      dots.push(`<circle cx="${cx}" cy="${cy}" r="6.5" fill="var(--accent-primary)" />`);
    }
    const svg = container.querySelector('[data-role="scene"]') as SVGElement;
    const out = container.querySelector('[data-role="readout"]') as HTMLElement;
    svg.innerHTML = dots.join('');
    out.textContent = `Jumlah ${labelSolute}: ${soluteCount} partikel · Rasio terhadap ${labelSolvent}: ${(soluteCount / 28).toFixed(2)}`;
  };

  container.innerHTML = `
    <div class="space-y-3">
      <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${labelSolute}</label>
        <input type="range" min="0" max="${maxSolute}" value="${soluteCount}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;

  const range = container.querySelector('input[type="range"]') as HTMLInputElement;
  const onInput = () => {
    soluteCount = Number(range.value);
    renderSvg();
  };
  range.addEventListener('input', onInput);
  renderSvg();
  return () => range.removeEventListener('input', onInput);
}
```

`src/visuals/atomOrbitalDiagram.ts`:
```ts
const SYMBOLS = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];

function bohrShells(z: number): number[] {
  const caps = [2, 8, 8, 2];
  const out: number[] = [];
  let rem = z;
  for (let i = 0; i < caps.length && rem > 0; i++) {
    const take = Math.min(rem, caps[i]);
    out.push(take);
    rem -= take;
  }
  return out;
}

export function renderAtomOrbitalDiagram(config: Record<string, unknown>, container: HTMLElement): () => void {
  let z = Math.min(20, Math.max(1, Number(config.defaultZ ?? 11)));

  const update = () => {
    const shells = bohrShells(z);
    const svg = container.querySelector('[data-role="bohr-svg"]') as SVGElement;
    const rings = shells
      .map((count, idx) => {
        const r = 34 + idx * 24;
        const electrons = Array.from({ length: count }, (_, e) => {
          const angle = (2 * Math.PI * e) / count - Math.PI / 2;
          return `<circle cx="${140 + r * Math.cos(angle)}" cy="${130 + r * Math.sin(angle)}" r="4.5" fill="var(--accent-primary)" />`;
        }).join('');
        return `<circle cx="140" cy="130" r="${r}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" />${electrons}`;
      })
      .join('');
    svg.innerHTML = `${rings}<circle cx="140" cy="130" r="14" fill="var(--accent-amber)" /><text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11" font-family="JetBrains Mono" font-weight="700">${SYMBOLS[z] || 'X'}</text>`;
    const info = container.querySelector('[data-role="bohr-info"]') as HTMLElement;
    info.textContent = `Z = ${z} (${SYMBOLS[z] || 'Unsur'}) · Kulit (K,L,M,N): ${shells.join(', ')} · Elektron valensi: ${shells[shells.length - 1]}`;
  };

  container.innerHTML = `
    <div class="space-y-3">
      <svg data-role="bohr-svg" viewBox="0 0 280 260" class="w-full max-w-[300px] mx-auto block rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink">Nomor Atom (Z)</span>
        <input type="range" min="1" max="20" value="${z}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="bohr-info" class="font-mono tabular-nums text-xs text-muted text-center"></p>
    </div>
  `;
  const range = container.querySelector('input[type="range"]') as HTMLInputElement;
  range.addEventListener('input', () => { z = Number(range.value); update(); });
  update();
  return () => {};
}
```

`src/visuals/moleculeVseprView.ts`:
```ts
const SHAPES: Record<string, { label: string; angle: string; example: string; bonds: Array<[number, number]> }> = {
  linear: { label: 'Linear (AX₂)', angle: '180°', example: 'CO₂', bonds: [[70, 100], [210, 100]] },
  trigonal: { label: 'Trigonal Planar (AX₃)', angle: '120°', example: 'BF₃', bonds: [[140, 35], [80, 145], [200, 145]] },
  tetrahedral: { label: 'Tetrahedral (AX₄)', angle: '109,5°', example: 'CH₄', bonds: [[140, 35], [75, 140], [205, 140], [140, 165]] },
  bent: { label: 'Bengkok / V (AX₂E₂)', angle: '104,5°', example: 'H₂O', bonds: [[85, 145], [195, 145]] },
};

export function renderMoleculeVseprView(config: Record<string, unknown>, container: HTMLElement): () => void {
  const initial = String(config.defaultShape || 'tetrahedral');
  container.innerHTML = `
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(SHAPES).map(([k, v]) => `<button type="button" data-shape="${k}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${v.example}</button>`).join('')}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;
  const draw = (key: string) => {
    const s = SHAPES[key] || SHAPES.tetrahedral;
    const svg = container.querySelector('[data-role="vsepr-svg"]') as SVGElement;
    svg.innerHTML =
      s.bonds.map(([x, y]) => `<line x1="140" y1="100" x2="${x}" y2="${y}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${x}" cy="${y}" r="12" fill="var(--accent-primary)" />`).join('') +
      `<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />`;
    (container.querySelector('[data-role="vsepr-info"]') as HTMLElement).textContent =
      `${s.label} · Sudut ikatan: ${s.angle} · Contoh: ${s.example}`;
  };
  const onClick = (e: Event) => {
    const btn = (e.target as HTMLElement).closest('button[data-shape]') as HTMLButtonElement | null;
    if (btn?.dataset.shape) draw(btn.dataset.shape);
  };
  container.addEventListener('click', onClick);
  draw(initial);
  return () => container.removeEventListener('click', onClick);
}
```

`src/visuals/energyProfileChart.ts`:
```ts
export function renderEnergyProfileChart(config: Record<string, unknown>, container: HTMLElement): () => void {
  const deltaH = Number(config.deltaH ?? -57.2);
  const ea = Number(config.ea ?? 80);
  const eaCat = Number(config.eaCatalyst ?? 45);
  let useCatalyst = false;

  const draw = () => {
    const startY = deltaH < 0 ? 90 : 145;
    const endY = deltaH < 0 ? 150 : 90;
    const peakY = Math.max(20, startY - (useCatalyst ? eaCat : ea) * 0.7);
    const svg = container.querySelector('[data-role="energy-svg"]') as SVGElement;
    svg.innerHTML = `
      <line x1="36" y1="18" x2="36" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="36" y1="178" x2="375" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <path d="M 50 ${startY} L 120 ${startY} Q 200 ${peakY} 280 ${endY} L 360 ${endY}" fill="none" stroke="var(--accent-primary)" stroke-width="3" />
      <text x="54" y="${startY - 8}" font-size="11" fill="var(--ink-primary)">Reaktan</text>
      <text x="292" y="${endY - 8}" font-size="11" fill="var(--ink-primary)">Produk</text>
      <text x="200" y="${Math.max(14, peakY + 4)}" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-amber)">Eₐ = ${useCatalyst ? eaCat : ea} kJ/mol</text>
    `;
    (container.querySelector('[data-role="energy-info"]') as HTMLElement).textContent =
      `${deltaH < 0 ? 'Reaksi Eksoterm' : 'Reaksi Endoterm'} · ΔH = ${deltaH} kJ/mol · Lintasan: ${useCatalyst ? 'dengan katalis' : 'tanpa katalis'}`;
  };

  container.innerHTML = `
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 195" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="accent-[#0F5C59]" /> Tambahkan katalis (menurunkan Eₐ)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;
  const cb = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
  cb.addEventListener('change', () => { useCatalyst = cb.checked; draw(); });
  draw();
  return () => {};
}
```

`src/visuals/phTitrationPlot.ts`:
```ts
function phColor(ph: number): string {
  if (ph <= 2) return '#DC2626';
  if (ph <= 4) return '#EA580C';
  if (ph <= 6) return '#CA8A04';
  if (ph < 8) return '#16A34A';
  if (ph <= 10) return '#0284C7';
  return '#1E3A8A';
}

export function renderPhTitrationPlot(config: Record<string, unknown>, container: HTMLElement): () => void {
  let ph = Math.min(14, Math.max(0, Number(config.defaultPh ?? 7)));

  const draw = () => {
    const hConc = Math.pow(10, -ph);
    const ohConc = Math.pow(10, -(14 - ph));
    const nature = ph < 7 ? 'Asam' : ph > 7 ? 'Basa' : 'Netral';
    const swatch = container.querySelector('[data-role="ph-swatch"]') as HTMLElement;
    swatch.style.backgroundColor = phColor(ph);
    swatch.textContent = `pH ${ph.toFixed(1)} · ${nature}`;
    (container.querySelector('[data-role="ph-info"]') as HTMLElement).textContent =
      `[H⁺] = ${hConc.toExponential(2)} M · [OH⁻] = ${ohConc.toExponential(2)} M · pOH = ${(14 - ph).toFixed(1)}`;
  };

  container.innerHTML = `
    <div class="space-y-3">
      <div data-role="ph-swatch" class="h-16 rounded-xl flex items-center justify-center text-white font-mono tabular-nums font-bold text-lg"></div>
      <input type="range" min="0" max="14" step="0.5" value="${ph}" class="w-full accent-[#0F5C59]" />
      <p data-role="ph-info" class="font-mono tabular-nums text-xs text-muted text-center"></p>
    </div>
  `;
  const range = container.querySelector('input[type="range"]') as HTMLInputElement;
  range.addEventListener('input', () => { ph = Number(range.value); draw(); });
  draw();
  return () => {};
}
```

`src/visuals/reactionEquilibriumSim.ts`:
```ts
export function renderReactionEquilibriumSim(config: Record<string, unknown>, container: HTMLElement): () => void {
  const reaction = String(config.reaction || '2 NO₂(g) ⇌ N₂O₄(g)');
  const deltaH = Number(config.deltaH ?? -57.2);
  let temp = 300;
  let pressure = 1;

  const draw = () => {
    const tempShiftRight = deltaH < 0 ? (300 - temp) * 0.25 : (temp - 300) * 0.25;
    const pressureShiftRight = (pressure - 1) * 10;
    const productPct = Math.min(92, Math.max(8, Math.round(50 + tempShiftRight + pressureShiftRight)));
    const reactantPct = 100 - productPct;
    (container.querySelector('[data-role="bar-r"]') as HTMLElement).style.width = `${reactantPct}%`;
    (container.querySelector('[data-role="bar-p"]') as HTMLElement).style.width = `${productPct}%`;
    (container.querySelector('[data-role="eq-info"]') as HTMLElement).textContent =
      `T = ${temp} K · P = ${pressure} atm · Reaktan ${reactantPct}% : Produk ${productPct}%`;
  };

  container.innerHTML = `
    <div class="space-y-3">
      <p class="font-mono text-xs font-semibold text-ink">${reaction} (ΔH = ${deltaH} kJ/mol)</p>
      <div class="space-y-2 text-xs">
        <div>
          <span class="text-muted">Reaktan</span>
          <div class="h-4 rounded bg-subtle overflow-hidden"><div data-role="bar-r" class="h-full bg-amberlab transition-all"></div></div>
        </div>
        <div>
          <span class="text-muted">Produk</span>
          <div class="h-4 rounded bg-subtle overflow-hidden"><div data-role="bar-p" class="h-full bg-accent transition-all"></div></div>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1"><span class="text-muted">Suhu (K)</span><input data-role="temp" type="range" min="250" max="450" value="300" class="w-full accent-[#0F5C59]" /></label>
        <label class="space-y-1"><span class="text-muted">Tekanan (atm)</span><input data-role="press" type="range" min="1" max="5" step="0.5" value="1" class="w-full accent-[#0F5C59]" /></label>
      </div>
      <p data-role="eq-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;
  const tempEl = container.querySelector('[data-role="temp"]') as HTMLInputElement;
  const pressEl = container.querySelector('[data-role="press"]') as HTMLInputElement;
  tempEl.addEventListener('input', () => { temp = Number(tempEl.value); draw(); });
  pressEl.addEventListener('input', () => { pressure = Number(pressEl.value); draw(); });
  draw();
  return () => {};
}
```

`src/visuals/electrochemCell.ts`:
```ts
export function renderElectrochemCell(config: Record<string, unknown>, container: HTMLElement): () => void {
  const anode = String(config.anode || 'Zn');
  const cathode = String(config.cathode || 'Cu');
  const eCell = Number(config.eCell ?? 1.1);
  container.innerHTML = `
    <div class="space-y-3">
      <svg viewBox="0 0 380 180" class="w-full rounded-xl border border-hairline bg-surface">
        <rect x="30" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="240" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="65" y="40" width="22" height="95" rx="3" fill="var(--ink-secondary)" />
        <rect x="293" y="40" width="22" height="95" rx="3" fill="var(--accent-amber)" />
        <path d="M 76 40 L 76 20 L 304 20 L 304 40" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" />
        <path d="M 115 95 L 115 55 L 265 55 L 265 95" fill="none" stroke="#64748B" stroke-width="10" stroke-linecap="round" />
        <text x="190" y="15" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-primary)">e⁻ → (${eCell.toFixed(2)} V)</text>
        <text x="76" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Anoda (−): ${anode}</text>
        <text x="304" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Katoda (+): ${cathode}</text>
      </svg>
      <p class="font-mono tabular-nums text-xs text-muted text-center">Oksidasi di anoda (${anode}) · Reduksi di katoda (${cathode}) · E°sel = +${eCell.toFixed(2)} V</p>
    </div>
  `;
  return () => {};
}
```

`src/visuals/registry.ts`:
```ts
import type { VisualSpec, VisualType } from '../types/media';
import { renderPhenomenonFigure } from './phenomenonFigure';
import { renderParticleScene } from './particleScene';
import { renderAtomOrbitalDiagram } from './atomOrbitalDiagram';
import { renderMoleculeVseprView } from './moleculeVseprView';
import { renderEnergyProfileChart } from './energyProfileChart';
import { renderPhTitrationPlot } from './phTitrationPlot';
import { renderReactionEquilibriumSim } from './reactionEquilibriumSim';
import { renderElectrochemCell } from './electrochemCell';

type VisualRenderer = (config: Record<string, unknown>, container: HTMLElement) => () => void;

const REGISTRY: Record<VisualType, VisualRenderer> = {
  phenomenonFigure: renderPhenomenonFigure,
  particleScene: renderParticleScene,
  atomOrbitalDiagram: renderAtomOrbitalDiagram,
  moleculeVseprView: renderMoleculeVseprView,
  energyProfileChart: renderEnergyProfileChart,
  phTitrationPlot: renderPhTitrationPlot,
  reactionEquilibriumSim: renderReactionEquilibriumSim,
  electrochemCell: renderElectrochemCell,
};

export function renderVisual(spec: VisualSpec, container: HTMLElement): () => void {
  const fn = REGISTRY[spec.tipe];
  if (!fn) {
    container.textContent = spec.caption || 'Visual tidak tersedia.';
    return () => {};
  }
  const wrapper = document.createElement('div');
  wrapper.className = 'space-y-2';
  const stage = document.createElement('div');
  const caption = document.createElement('p');
  caption.className = 'text-xs text-muted leading-relaxed';
  caption.textContent = spec.caption;
  wrapper.append(stage, caption);
  container.replaceChildren(wrapper);
  return fn(spec.config || {}, stage);
}
```

- [ ] **Step 4: Jalankan test visuals & typecheck**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/visuals.test.ts; npm.cmd run typecheck`
Expected: 10/10 tests PASS, `tsc --noEmit` exit 0.

---

### Task 5: Editorial Interactive Step Reader (`reader.html`, `src/reader/`) & Legacy HTML Fallback

**Files:**
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\reader.html`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\reader\steps.ts`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\reader\main.ts`
- Test: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\tests\reader.test.ts`

**Interfaces:**
- Consumes: `MediaDocumentV1` (`src/types/media.ts`), `fetchMaterial` (`src/services/gasApi.ts`), `resolveLabUrl`/`sanitizeLegacyHtml` (`src/services/labResolver.ts`), `renderVisual` (`src/visuals/registry.ts`), `collectSubmission`/`saveFieldDrafts`/`restoreFieldDrafts`/`clearFieldDrafts`/`checkStudentAccess`/`submitFinalPacket`/`sha256Hex48` (`src/services/submission.ts`).
- Produces: `mountReader(doc: MediaDocumentV1, root: HTMLElement): void` (dipanggil oleh `src/reader/main.ts` dan diuji langsung di `tests/reader.test.ts`).

- [ ] **Step 1: Tulis failing test di `tests/reader.test.ts`**

```ts
import { describe, expect, it } from 'vitest';
import { mountReader } from '../src/reader/steps';
import type { MediaDocumentV1 } from '../src/types/media';

const pilotDoc: MediaDocumentV1 = {
  schemaVersion: 1,
  id: 'sifat-koligatif-larutan-12',
  meta: {
    judul: 'Sifat Koligatif Larutan',
    subjudul: 'Partikel terlarut dan perubahan sifat fisis',
    kelas: '12',
    fase: 'F',
    topik: 'Sifat Koligatif Larutan',
    estimasiMenit: 40,
    prasyarat: ['Konsep Mol'],
    kataKunci: ['osmosis'],
  },
  fenomena: {
    pertanyaanPemantik: 'Mengapa garam dicampur ke es pada pembuatan es puter?',
    narasi: ['Penjual es puter menaburkan garam di sekeliling tabung.'],
    gambar: { src: './assets/img/sifat-koligatif-larutan-12/fenomena.webp', alt: 'Es puter', caption: 'Es puter', hotspots: [] },
  },
  langkahKonsep: [
    {
      id: 'k1',
      judul: 'Penurunan Tekanan Uap',
      paragraf: ['Partikel zat terlarut menghalangi pelarut menguap.'],
      miskonsepsi: { salah: 'Massa sama = ΔTf sama', benar: 'Molalitas sama (dan faktor i sama) = ΔTf sama', alasan: 'Koligatif bergantung jumlah partikel.' },
      visual: { tipe: 'particleScene', config: { defaultSolute: 8, maxSolute: 20 }, caption: 'Partikel terlarut' },
    },
  ],
  contohSoal: [
    { id: 'c1', judul: 'Contoh 1', soal: 'Hitung ΔTf urea 0,5 m.', diketahui: ['m = 0,5 m', 'Kf = 1,86'], strategi: 'Gunakan ΔTf = m · Kf', langkahPenyelesaian: ['ΔTf = 0,5 × 1,86'], jawabanAkhir: '0,93 °C' },
  ],
  praktikum: {
    labFile: 'Lab_Sifat_Koligatif_DeepDive.html',
    judulLab: 'Lab Sifat Koligatif',
    petunjuk: 'Catat hasil simulasi.',
    tabelLkpd: { kolom: ['Sampel', 'ΔTf'], baris: [{ label: 'Urea 0,5 m', jumlahInput: 1 }] },
    esaiAnalisis: [{ id: 'essay-1', pertanyaan: 'Mengapa NaCl berbeda dari urea?', placeholder: 'Tulis alasan...' }],
  },
  latihanMandiri: [
    { id: 'latihan-mandiri-1', kategori: 'Konsep', soal: 'Soal 1' },
    { id: 'latihan-mandiri-2', kategori: 'Konsep', soal: 'Soal 2' },
    { id: 'latihan-mandiri-3', kategori: 'Hitung', soal: 'Soal 3' },
    { id: 'latihan-mandiri-4', kategori: 'Hitung', soal: 'Soal 4' },
    { id: 'latihan-mandiri-5', kategori: 'Aplikasi', soal: 'Soal 5' },
    { id: 'latihan-mandiri-6', kategori: 'Evaluasi', soal: 'Soal 6' },
  ],
  evaluasi: [{ q: 'Zat yang memiliki i = 2 adalah...', options: ['Urea', 'NaCl'], answer: 1 }],
  refleksi: [{ id: 'ref-1', pertanyaan: 'Bagian mana yang paling jelas?' }],
};

describe('Interactive Step Reader', () => {
  it('renders all 6 stages with answers ONLY inside Contoh Soal', () => {
    const root = document.createElement('div');
    document.body.replaceChildren(root);
    mountReader(pilotDoc, root);
    expect(root.querySelectorAll('[data-stage-btn]').length).toBe(6);

    // Stage 04: Praktikum & LKPD has blank input and canonical lab URL
    (root.querySelector('[data-stage-btn="3"]') as HTMLButtonElement).click();
    const labLink = root.querySelector('a[data-role="lab-link"]') as HTMLAnchorElement;
    expect(labLink.href).toBe('https://portalkimia.github.io/suitehub/media/Lab_Sifat_Koligatif_DeepDive.html');
    expect((root.querySelector('#lkpd-obs-r1-c1') as HTMLInputElement).value).toBe('');

    // Stage 05: Exactly 6 blank latihan-mandiri textareas
    (root.querySelector('[data-stage-btn="4"]') as HTMLButtonElement).click();
    for (let i = 1; i <= 6; i++) {
      expect(root.querySelector(`#latihan-mandiri-${i}`)).not.toBeNull();
    }

    // Stage 06: Evaluasi hides correctness/score and only shows Terjawab: X / N
    (root.querySelector('[data-stage-btn="5"]') as HTMLButtonElement).click();
    (root.querySelector('button[data-quiz-opt="0-1"]') as HTMLButtonElement).click();
    expect(root.textContent).toContain('Terjawab: 1 / 1');
    expect(root.textContent).not.toMatch(/Benar|Salah|Skor:\s*100/i);
  });
});
```

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/reader.test.ts`
Expected: FAIL karena `src/reader/steps.ts` belum dibuat.

- [ ] **Step 3: Implementasi `reader.html`, `src/reader/steps.ts`, dan `src/reader/main.ts`**

`reader.html`:
```html
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Pembaca Materi &middot; PortalKimia</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=JetBrains+Mono:wght@400;600;700&family=Newsreader:opsz,wght@6..72,500;6..72,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
</head>
<body class="min-h-screen bg-canvas text-ink">
  <div id="reader-app"></div>
  <script type="module" src="/src/reader/main.ts"></script>
</body>
</html>
```

`src/reader/steps.ts`:
```ts
import type { MediaDocumentV1, SubmissionPayloadV3 } from '../types/media';
import { resolveLabUrl } from '../services/labResolver';
import {
  checkStudentAccess,
  clearFieldDrafts,
  collectSubmission,
  restoreFieldDrafts,
  saveFieldDrafts,
  sha256Hex48,
  submitFinalPacket,
} from '../services/submission';
import { renderVisual } from '../visuals/registry';

const STAGES = ['Fenomena', 'Konsep', 'Contoh Soal', 'Praktikum & LKPD', 'Latihan Mandiri', 'Evaluasi & Kirim'];

export function mountReader(doc: MediaDocumentV1, root: HTMLElement): void {
  let stageIdx = 0;
  let conceptIdx = 0;
  let activeCleanup: (() => void) | null = null;
  const quizAnswers: Array<number | null> = doc.evaluasi.map(() => null);
  let activeTask: {
    assignmentId: string;
    classCode: string;
    studentAccessCode: string;
    name: string;
    className: string;
    nis: string;
    revision: number;
  } | null = null;

  root.innerHTML = `
    <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div class="min-w-0">
          <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Katalog</a>
          <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${doc.meta.judul}</h1>
        </div>
        <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
      </div>
      <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto">
        ${STAGES.map(
          (name, i) => `
          <button type="button" data-stage-btn="${i}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
            <span class="font-mono tabular-nums mr-1.5">0${i + 1}</span>${name}
          </button>`
        ).join('')}
      </nav>
    </header>
    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <section data-stage-panel="0" class="space-y-6"></section>
      <section data-stage-panel="1" class="hidden"></section>
      <section data-stage-panel="2" class="hidden space-y-6"></section>
      <section data-stage-panel="3" class="hidden space-y-6"></section>
      <section data-stage-panel="4" class="hidden space-y-5"></section>
      <section data-stage-panel="5" class="hidden space-y-6"></section>
      <div class="mt-10 pt-5 border-t border-hairline flex items-center justify-between">
        <button type="button" data-nav="prev" class="px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium">Sebelumnya</button>
        <span data-role="stage-indicator" class="font-mono text-xs text-muted"></span>
        <button type="button" data-nav="next" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium">Lanjut</button>
      </div>
    </main>
  `;

  // Stage 01: Fenomena
  const p0 = root.querySelector('[data-stage-panel="0"]') as HTMLElement;
  p0.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono text-xs uppercase tracking-wider text-accent">Kelas ${doc.meta.kelas} &middot; Fase ${doc.meta.fase} &middot; ${doc.meta.estimasiMenit} menit</p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${doc.fenomena.pertanyaanPemantik}</h2>
        ${doc.fenomena.narasi.map(t => `<p class="text-[15px] leading-relaxed text-ink/90">${t}</p>`).join('')}
        ${
          doc.fenomena.integrasiIslam
            ? `<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${doc.fenomena.integrasiIslam.arab}</p>
                <p class="text-xs italic text-muted">${doc.fenomena.integrasiIslam.arti} (${doc.fenomena.integrasiIslam.sumber})</p>
              </blockquote>`
            : ''
        }
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
  `;
  const p0Slot = p0.querySelector('[data-role="phenomenon-slot"]') as HTMLElement;
  renderVisual({ tipe: 'phenomenonFigure', config: doc.fenomena.gambar as unknown as Record<string, unknown>, caption: doc.fenomena.gambar.caption }, p0Slot);

  // Stage 02: Konsep Bertahap (split sticky)
  const p1 = root.querySelector('[data-stage-panel="1"]') as HTMLElement;
  const renderConceptStep = () => {
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    const step = doc.langkahKonsep[conceptIdx];
    p1.innerHTML = `
      <div class="mb-4 flex items-center justify-between gap-2">
        <p class="font-mono text-xs text-muted">Langkah Konsep ${conceptIdx + 1} / ${doc.langkahKonsep.length}</p>
        <div class="flex gap-1.5">
          ${doc.langkahKonsep.map((_, idx) => `<button type="button" data-concept-btn="${idx}" class="w-7 h-7 rounded border text-xs font-mono ${idx === conceptIdx ? 'bg-accent text-white border-accent' : 'border-hairline bg-surface text-muted'}">${idx + 1}</button>`).join('')}
        </div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-5 space-y-4 order-2 lg:order-1">
          <h2 class="font-serif text-2xl font-bold leading-snug">${step.judul}</h2>
          ${step.paragraf.map(p => `<p class="text-[15px] leading-relaxed text-ink/90">${p}</p>`).join('')}
          ${step.poinKunci?.length ? `<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${step.poinKunci.map(k => `<li>${k}</li>`).join('')}</ul>` : ''}
          ${
            step.miskonsepsi
              ? `<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
                  <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
                  <p class="text-xs text-muted line-through">${step.miskonsepsi.salah}</p>
                  <p class="text-sm font-semibold text-ink">${step.miskonsepsi.benar}</p>
                  <p class="text-xs text-muted">${step.miskonsepsi.alasan}</p>
                </div>`
              : ''
          }
          ${
            step.cekPaham
              ? `<div class="pt-3 border-t border-hairline text-xs space-y-1">
                  <p class="font-semibold text-ink">Cek Pikiran: ${step.cekPaham.pertanyaan}</p>
                  <p class="text-muted">${step.cekPaham.petunjuk}</p>
                </div>`
              : ''
          }
        </div>
        <div class="lg:col-span-7 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>
      </div>
    `;
    const slot = p1.querySelector('[data-role="concept-visual"]') as HTMLElement;
    activeCleanup = renderVisual(step.visual, slot);
  };
  renderConceptStep();

  // Stage 03: Contoh Soal Terbimbing (satu-satunya dengan jawaban)
  const p2 = root.querySelector('[data-stage-panel="2"]') as HTMLElement;
  p2.innerHTML = `
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap. Buka tiap tahap setelah Anda mencoba menalar terlebih dahulu.</p>
    </div>
    ${doc.contohSoal
      .map(
        (ex, i) => `
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <p class="font-mono text-xs text-accent">Contoh ${i + 1} &middot; ${ex.judul}</p>
        <p class="text-[15px] leading-relaxed font-medium">${ex.soal}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2 text-sm">
            <p><strong class="text-ink">Diketahui:</strong> ${ex.diketahui.join('; ')}</p>
            <p><strong class="text-ink">Strategi:</strong> ${ex.strategi}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs">${ex.langkahPenyelesaian.map(s => `<li>${s}</li>`).join('')}</ol>
            <p class="pt-2 font-semibold text-accent font-mono">Jawaban Akhir: ${ex.jawabanAkhir}</p>
          </div>
        </details>
      </article>`
      )
      .join('')}
  `;

  // Stage 04: Praktikum Virtual & LKPD (kosong, tanpa kunci)
  const labUrl = doc.praktikum.labFile ? resolveLabUrl(doc.praktikum.labFile) : null;
  const p3 = root.querySelector('[data-stage-panel="3"]') as HTMLElement;
  p3.innerHTML = `
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
      <p class="text-sm text-muted">${doc.praktikum.petunjuk}</p>
    </div>
    ${
      labUrl
        ? `<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="font-semibold text-sm">${doc.praktikum.judulLab || 'Laboratorium Virtual Terkait'}</p>
              <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
            </div>
            <div class="flex gap-2">
              <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
              <a data-role="lab-link" href="${labUrl}" target="_blank" rel="noopener" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
            </div>
            <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
              <iframe data-role="inline-lab-frame" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
            </div>
          </div>`
        : ''
    }
    <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
      <table class="w-full text-left text-xs">
        <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
          <tr>${doc.praktikum.tabelLkpd.kolom.map(k => `<th class="p-3">${k}</th>`).join('')}</tr>
        </thead>
        <tbody class="divide-y divide-hairline">
          ${doc.praktikum.tabelLkpd.baris
            .map(
              (row, rIdx) => `
            <tr>
              <td class="p-3 font-medium text-ink">${row.label}${row.sublabel ? `<div class="text-[11px] text-muted">${row.sublabel}</div>` : ''}</td>
              ${Array.from({ length: row.jumlahInput }, (_, cIdx) => `<td class="p-2"><input type="text" id="lkpd-obs-r${rIdx + 1}-c${cIdx + 1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join('')}
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
    <div class="space-y-4">
      ${doc.praktikum.esaiAnalisis
        .map(
          e => `
        <div class="space-y-1.5">
          <label for="${e.id}" class="block text-sm font-semibold">${e.pertanyaan}</label>
          <textarea id="${e.id}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${e.placeholder}"></textarea>
        </div>`
        )
        .join('')}
    </div>
  `;

  // Stage 05: Latihan Mandiri (6 isian terbuka tanpa kunci)
  const p4 = root.querySelector('[data-stage-panel="4"]') as HTMLElement;
  p4.innerHTML = `
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Latihan Soal Mandiri</h2>
      <p class="text-sm text-muted">Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.</p>
    </div>
    ${doc.latihanMandiri
      .map(
        (item, i) => `
      <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
        <div class="flex items-center justify-between text-xs">
          <span class="font-mono text-accent font-semibold">Latihan ${i + 1}</span>
          <span class="text-muted">${item.kategori}</span>
        </div>
        <label for="${item.id}" class="block text-[15px] leading-relaxed">${item.soal}</label>
        <textarea id="${item.id}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan langkah penyelesaian dan alasan ilmiah Anda..."></textarea>
      </div>`
      )
      .join('')}
  `;

  // Stage 06: Evaluasi PG (tanpa bocoran kunci/skor) + Refleksi + Pengumpulan Final
  const p5 = root.querySelector('[data-stage-panel="5"]') as HTMLElement;
  p5.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-serif text-2xl font-bold">Evaluasi &amp; Pengumpulan Final</h2>
        <p class="text-sm text-muted">Kunci jawaban dan skor tidak ditampilkan saat pengerjaan.</p>
      </div>
      <span data-role="quiz-progress" class="font-mono tabular-nums text-xs px-3 py-1.5 rounded-full bg-subtle border border-hairline">Terjawab: 0 / ${doc.evaluasi.length}</span>
    </div>
    <div class="space-y-4">
      ${doc.evaluasi
        .map(
          (q, qIdx) => `
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <p class="text-[15px] font-medium"><span class="font-mono text-accent mr-2">${qIdx + 1}.</span>${q.q}</p>
          <div class="grid grid-cols-1 gap-2">
            ${q.options
              .map(
                (opt, oIdx) => `
              <button type="button" data-quiz-opt="${qIdx}-${oIdx}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65 + oIdx)}.</span>${opt}
              </button>`
              )
              .join('')}
          </div>
        </div>`
        )
        .join('')}
    </div>
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${doc.refleksi
        .map(
          r => `
        <div class="space-y-1">
          <label for="${r.id}" class="block text-sm font-medium">${r.pertanyaan}</label>
          <textarea id="${r.id}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
        </div>`
        )
        .join('')}
    </div>
    <div class="p-5 rounded-xl bg-surface border border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Verifikasi &amp; Kirim ke Database Guru</h3>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <input id="pk-class-code" placeholder="Kode Kelas" class="px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono uppercase" />
        <input id="pk-student-name" placeholder="Nama Lengkap" class="px-3 py-2 rounded-lg border border-hairline bg-canvas" />
        <button type="button" id="pk-check" class="px-4 py-2 rounded-lg border border-accent text-accent font-semibold hover:bg-accent hover:text-white transition-colors">Periksa Tugas</button>
      </div>
      <div class="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm" data-role="verified-fields">
        <input id="student-name" readonly class="px-3 py-2 rounded-lg border border-hairline bg-subtle" />
        <input id="student-class" readonly class="px-3 py-2 rounded-lg border border-hairline bg-subtle" />
        <input id="student-nis" readonly class="px-3 py-2 rounded-lg border border-hairline bg-subtle" />
      </div>
      <button type="button" id="btn-submit-db" disabled class="px-5 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold disabled:opacity-40">Kirim Jawaban Final</button>
      <p id="portal-submission-status" role="status" class="text-xs font-medium text-muted"></p>
    </div>
  `;

  restoreFieldDrafts(doc.id);

  const syncUi = () => {
    root.querySelectorAll('[data-stage-panel]').forEach((el, i) => {
      el.classList.toggle('hidden', i !== stageIdx);
    });
    root.querySelectorAll('[data-stage-btn]').forEach((btn, i) => {
      btn.className =
        i === stageIdx
          ? 'shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white'
          : 'shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink';
    });
    (root.querySelector('[data-role="stage-indicator"]') as HTMLElement).textContent =
      `Tahap ${stageIdx + 1} / ${STAGES.length}`;
  };

  root.addEventListener('input', () => saveFieldDrafts(doc.id));
  root.addEventListener('click', async e => {
    const target = e.target as HTMLElement;
    const stageBtn = target.closest('[data-stage-btn]') as HTMLButtonElement | null;
    if (stageBtn) {
      stageIdx = Number(stageBtn.dataset.stageBtn);
      syncUi();
      return;
    }
    const conceptBtn = target.closest('[data-concept-btn]') as HTMLButtonElement | null;
    if (conceptBtn) {
      conceptIdx = Number(conceptBtn.dataset.conceptBtn);
      renderConceptStep();
      return;
    }
    const navBtn = target.closest('[data-nav]') as HTMLButtonElement | null;
    if (navBtn) {
      if (navBtn.dataset.nav === 'prev' && stageIdx > 0) stageIdx--;
      if (navBtn.dataset.nav === 'next' && stageIdx < STAGES.length - 1) stageIdx++;
      syncUi();
      return;
    }
    if (target.closest('[data-role="toggle-lab"]') && labUrl) {
      const wrap = root.querySelector('[data-role="inline-lab-wrap"]') as HTMLElement;
      const frame = root.querySelector('[data-role="inline-lab-frame"]') as HTMLIFrameElement;
      const isHidden = wrap.classList.contains('hidden');
      wrap.classList.toggle('hidden', !isHidden);
      if (isHidden && !frame.src) frame.src = labUrl;
      return;
    }
    const qBtn = target.closest('[data-quiz-opt]') as HTMLButtonElement | null;
    if (qBtn) {
      const [qi, oi] = String(qBtn.dataset.quizOpt).split('-').map(Number);
      quizAnswers[qi] = oi;
      root.querySelectorAll(`[data-quiz-opt^="${qi}-"]`).forEach(el => {
        const b = el as HTMLButtonElement;
        const selected = b.dataset.quizOpt === `${qi}-${oi}`;
        b.className = selected
          ? 'text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold'
          : 'text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent';
      });
      const answered = quizAnswers.filter(x => x !== null).length;
      (root.querySelector('[data-role="quiz-progress"]') as HTMLElement).textContent =
        `Terjawab: ${answered} / ${doc.evaluasi.length}`;
      return;
    }
    if (target.id === 'theme-toggle') {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('chemportal_theme', isDark ? 'dark' : 'light');
      return;
    }
    if (target.id === 'pk-check') {
      const status = root.querySelector('#portal-submission-status') as HTMLElement;
      const code = (root.querySelector('#pk-class-code') as HTMLInputElement).value.trim();
      const name = (root.querySelector('#pk-student-name') as HTMLInputElement).value.trim();
      status.textContent = 'Memeriksa kode kelas dan nama...';
      try {
        const resp = await checkStudentAccess(doc.id, code, name);
        if (!resp.success) throw new Error(String(resp.message || 'Verifikasi gagal.'));
        activeTask = {
          assignmentId: String(resp.assignmentId || ''),
          classCode: code.toUpperCase(),
          studentAccessCode: String(resp.studentAccessCode || code.toUpperCase()),
          name: String(resp.name || name),
          className: String(resp.className || ''),
          nis: String(resp.nis || ''),
          revision: Number(resp.revision || 0),
        };
        (root.querySelector('#student-name') as HTMLInputElement).value = activeTask.name;
        (root.querySelector('#student-class') as HTMLInputElement).value = activeTask.className;
        (root.querySelector('#student-nis') as HTMLInputElement).value = activeTask.nis;
        root.querySelector('[data-role="verified-fields"]')?.classList.remove('hidden');
        (root.querySelector('#btn-submit-db') as HTMLButtonElement).disabled = Boolean(resp.stored);
        status.textContent = resp.stored
          ? `Jawaban atas nama ${activeTask.name} sudah final (${resp.submissionId}).`
          : `Terverifikasi: ${activeTask.name} (${activeTask.className}). Siap mengumpulkan.`;
      } catch (err) {
        status.textContent = err instanceof Error ? err.message : 'Verifikasi gagal.';
      }
      return;
    }
    if (target.id === 'btn-submit-db' && activeTask) {
      const status = root.querySelector('#portal-submission-status') as HTMLElement;
      try {
        const base = collectSubmission(doc.id, doc.meta.judul, quizAnswers, doc.evaluasi, activeTask);
        const seed = `${activeTask.assignmentId}|${activeTask.name.toLowerCase()}|${activeTask.studentAccessCode}|${activeTask.revision}`;
        const packet: SubmissionPayloadV3 = {
          ...base,
          assignmentId: activeTask.assignmentId,
          classCode: activeTask.classCode,
          studentName: activeTask.name,
          studentAccessCode: activeTask.studentAccessCode,
          assignmentRevision: activeTask.revision,
          submissionId: await sha256Hex48(seed),
          receiptToken: await sha256Hex48('receipt|' + seed),
          submittedAt: new Date().toISOString(),
        };
        status.textContent = 'Mengirim jawaban final...';
        const res = await submitFinalPacket(packet);
        if (!res.success || !res.stored) throw new Error(res.message || 'Server menolak kiriman.');
        clearFieldDrafts(doc.id);
        (target as HTMLButtonElement).disabled = true;
        status.textContent = `Tersimpan dan dikunci. Bukti: ${res.submissionId}`;
      } catch (err) {
        status.textContent = err instanceof Error ? err.message : 'Pengiriman gagal.';
      }
    }
  });

  syncUi();
}
```

`src/reader/main.ts`:
```ts
import '../styles/tokens.css';
import { fetchMaterial } from '../services/gasApi';
import { sanitizeLegacyHtml } from '../services/labResolver';
import { mountReader } from './steps';

try {
  if (localStorage.getItem('chemportal_theme') === 'dark') {
    document.documentElement.classList.add('dark');
  }
} catch {
  // Abaikan
}

const app = document.getElementById('reader-app') as HTMLElement;
const params = new URLSearchParams(window.location.search);
const id = params.get('id') || '';
const file = params.get('file') || '';
const title = params.get('title') || '';

app.innerHTML = `<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>`;

fetchMaterial({ id, file, title }).then(res => {
  if (!res.success) {
    app.innerHTML = `<div class="max-w-2xl mx-auto p-10 space-y-3"><h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1><p class="text-sm text-muted">${res.message}</p><a href="./index.html" class="inline-block px-4 py-2 rounded-lg bg-accent text-white text-sm">Kembali ke Katalog</a></div>`;
    return;
  }
  if (res.format === 'json') {
    document.title = `${res.content.meta.judul} · PortalKimia`;
    mountReader(res.content, app);
    return;
  }
  document.title = `${res.title} · PortalKimia (Edisi Klasik)`;
  app.innerHTML = `
    <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between text-xs">
      <a href="./index.html" class="text-accent font-medium hover:underline">Kembali ke Katalog</a>
      <span class="font-mono text-muted">Mode Edisi Klasik (HTML)</span>
    </div>
    <iframe id="legacy-frame" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
  `;
  const frame = document.getElementById('legacy-frame') as HTMLIFrameElement;
  frame.srcdoc = sanitizeLegacyHtml(res.html);
});
```

- [ ] **Step 4: Jalankan test reader & typecheck**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/reader.test.ts; npm.cmd run typecheck`
Expected: PASS, `tsc --noEmit` exit 0.

---

### Task 6: Editorial Student Catalog (`index.html`, `src/catalog/main.ts`)

**Files:**
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\index.html`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\catalog\main.ts`
- Test: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\tests\catalog.test.ts`

**Interfaces:**
- Consumes: `fetchCatalog`, `fetchCatalogSettings` (`src/services/gasApi.ts`), `CatalogItem` (`src/types/media.ts`).
- Produces: `mountCatalog(root: HTMLElement): Promise<void>`.

- [ ] **Step 1: Tulis failing test di `tests/catalog.test.ts`**

```ts
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mountCatalog } from '../src/catalog/main';

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('Editorial Catalog', () => {
  it('filters hidden items, separates JSON vs HTML badges, and filters by grade', async () => {
    vi.stubGlobal('fetch', vi.fn().mockImplementation((url: string) => {
      if (url.includes('catalogSettings')) {
        return Promise.resolve({ json: async () => ({ success: true, data: { hidden: { 'mat-hide': true } } }) });
      }
      return Promise.resolve({
        json: async () => ({
          success: true,
          data: [
            { id: 'mat-1', title: 'Konsep Mol', subject: 'Kimia', grade: 'Kelas 10 (Fase E)', topic: 'Stoikiometri', format: 'JSON', url: 'https://drive.google.com/file/d/abc/view', description: 'Belajar mol', date: '2026-12-21', folderId: 'f1' },
            { id: 'mat-2', title: 'Sifat Koligatif', subject: 'Kimia', grade: 'Kelas 12 (Fase F)', topic: 'Larutan', format: 'HTML', url: 'https://drive.google.com/file/d/def/view', description: 'Edisi lama', date: '2026-10-20', folderId: 'f1' },
            { id: 'mat-hide', title: 'Disembunyikan', subject: 'Kimia', grade: 'Kelas 10 (Fase E)', topic: 'Umum', format: 'HTML', url: '', description: '', date: '', folderId: 'f1' },
          ],
        }),
      });
    }));

    const root = document.createElement('div');
    await mountCatalog(root);
    expect(root.textContent).toContain('Konsep Mol');
    expect(root.textContent).toContain('Interaktif Visual');
    expect(root.textContent).toContain('Edisi Klasik');
    expect(root.textContent).not.toContain('Disembunyikan');

    (root.querySelector('button[data-grade="12"]') as HTMLButtonElement).click();
    expect(root.textContent).toContain('Sifat Koligatif');
    expect(root.textContent).not.toContain('Konsep Mol');
  });
});
```

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/catalog.test.ts`
Expected: FAIL karena `src/catalog/main.ts` belum dibuat.

- [ ] **Step 3: Implementasi `index.html` dan `src/catalog/main.ts`**

`index.html`:
```html
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Portal Media Pembelajaran Kimia &middot; PortalKimia</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=JetBrains+Mono:wght@400;600;700&family=Newsreader:opsz,wght@6..72,500;6..72,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
</head>
<body class="min-h-screen bg-canvas text-ink">
  <div id="catalog-app"></div>
  <script type="module" src="/src/catalog/main.ts"></script>
</body>
</html>
```

`src/catalog/main.ts`:
```ts
import '../styles/tokens.css';
import { fetchCatalog, fetchCatalogSettings } from '../services/gasApi';
import type { CatalogItem } from '../types/media';

export async function mountCatalog(root: HTMLElement): Promise<void> {
  let allItems: CatalogItem[] = [];
  let hiddenMap: Record<string, boolean> = {};
  let activeGrade = 'all';
  let query = '';

  root.innerHTML = `
    <header class="border-b border-hairline bg-surface">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div>
          <span class="font-serif text-xl font-bold tracking-tight">PortalKimia</span>
          <span class="ml-2 font-mono text-[11px] text-muted hidden sm:inline">Media Pembelajaran SMA</span>
        </div>
        <div class="flex items-center gap-2 text-xs">
          <a href="./LaboratoriumVirtual.html" class="px-3 py-1.5 rounded-lg border border-hairline hover:border-accent">Lab Virtual</a>
          <a href="./Guru.html" class="px-3 py-1.5 rounded-lg border border-hairline hover:border-accent">Ruang Guru</a>
          <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Tema</button>
        </div>
      </div>
    </header>
    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div class="max-w-2xl space-y-2">
        <h1 class="font-serif text-3xl sm:text-4xl font-bold leading-tight">Buku Sains Interaktif Kimia SMA</h1>
        <p class="text-sm sm:text-[15px] text-muted leading-relaxed">Pilih materi sesuai kelas untuk belajar mandiri melalui fenomena nyata, diagram interaktif, contoh soal terbimbing, LKPD, dan evaluasi.</p>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
        <div class="flex flex-wrap gap-1.5">
          ${[
            ['all', 'Semua Kelas'],
            ['10', 'Kelas 10 · E'],
            ['11', 'Kelas 11 · F'],
            ['12', 'Kelas 12 · F'],
          ]
            .map(
              ([val, lbl]) =>
                `<button type="button" data-grade="${val}" class="px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface">${lbl}</button>`
            )
            .join('')}
        </div>
        <input id="catalog-search" type="search" placeholder="Cari judul atau topik..." class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-hairline bg-surface text-sm" />
      </div>
      <div data-role="grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <p class="text-sm text-muted">Memuat katalog materi...</p>
      </div>
    </main>
  `;

  const renderGrid = () => {
    root.querySelectorAll('[data-grade]').forEach(btn => {
      const b = btn as HTMLButtonElement;
      b.className =
        b.dataset.grade === activeGrade
          ? 'px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white'
          : 'px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink';
    });

    const filtered = allItems.filter(item => {
      if (hiddenMap[item.id]) return false;
      if (activeGrade !== 'all' && !item.grade.includes(activeGrade)) return false;
      if (query) {
        const hay = `${item.title} ${item.topic} ${item.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const grid = root.querySelector('[data-role="grid"]') as HTMLElement;
    if (!filtered.length) {
      grid.innerHTML = `<p class="text-sm text-muted col-span-full">Tidak ada materi yang cocok dengan filter.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(item => {
        const isJson = item.format.toUpperCase() === 'JSON';
        const fileIdMatch = item.url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
        const targetId = fileIdMatch ? fileIdMatch[1] : item.id;
        const href = `./reader.html?id=${encodeURIComponent(targetId)}&title=${encodeURIComponent(item.title)}`;
        return `
          <a href="${href}" class="group block p-5 rounded-xl bg-surface border border-hairline hover:border-accent transition-colors space-y-3">
            <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
              <span class="text-muted">${item.grade}</span>
              <span class="px-2 py-0.5 rounded ${isJson ? 'status-ok' : 'bg-subtle text-muted'}">${isJson ? 'Interaktif Visual' : 'Edisi Klasik'}</span>
            </div>
            <div class="space-y-1">
              <h2 class="font-serif text-xl font-bold leading-snug group-hover:text-accent transition-colors">${item.title}</h2>
              <p class="text-xs text-muted line-clamp-2">${item.description || item.topic}</p>
            </div>
            <p class="text-[11px] font-mono text-muted pt-2 border-t border-hairline">${item.topic}</p>
          </a>`;
      })
      .join('');
  };

  root.addEventListener('click', e => {
    const target = e.target as HTMLElement;
    const gBtn = target.closest('[data-grade]') as HTMLButtonElement | null;
    if (gBtn?.dataset.grade) {
      activeGrade = gBtn.dataset.grade;
      renderGrid();
    } else if (target.id === 'theme-toggle') {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('chemportal_theme', isDark ? 'dark' : 'light');
    }
  });

  (root.querySelector('#catalog-search') as HTMLInputElement).addEventListener('input', e => {
    query = (e.target as HTMLInputElement).value.trim().toLowerCase();
    renderGrid();
  });

  const [items, settings] = await Promise.all([
    fetchCatalog(fresh => { allItems = fresh; renderGrid(); }),
    fetchCatalogSettings(),
  ]);
  allItems = items;
  hiddenMap = (settings?.hidden || {}) as Record<string, boolean>;
  renderGrid();
}

const el = document.getElementById('catalog-app');
if (el) {
  try {
    if (localStorage.getItem('chemportal_theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch {
    // Abaikan
  }
  void mountCatalog(el);
}
```

- [ ] **Step 4: Jalankan test catalog & typecheck**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/catalog.test.ts; npm.cmd run typecheck`
Expected: PASS, `tsc --noEmit` exit 0.

---

### Task 7: HTML-to-JSON Extractor, Validator & 5 Curated Pilot Chapters + WebP Illustrations

**Files:**
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\scripts\migrate-html-to-json.cjs`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\scripts\validate-media-json.cjs`
- Create: 5 `.media.json` files di `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\Media_Pembelajaran_Kimia_Drive\`:
  - `Konsep_Mol_dan_Stoikiometri_10_Fase_E.media.json` (`konsep-mol-stoikiometri-10`)
  - `Konfigurasi_Elektron_Model_Bohr_10_Fase_E.media.json` (`konfigurasi-bohr`)
  - `Teori_Asam_Basa_dan_pH_11_Fase_F.media.json` (`teori-asam-basa-ph-11`)
  - `Asas_Le_Chatelier_Suhu_dan_Tekanan_11_Fase_F.media.json` (`asas-le-chatelier-suhu-tekanan-11`)
  - `Sifat_Koligatif_Larutan_12_Fase_F.media.json` (`sifat-koligatif-larutan-12`)
- Create: 5 ilustrasi `.webp` (`< 120 KB` tiap berkas) di `C:\Users\Tito\Desktop\PortalKimia-Suite\media\assets\img\<media-id>\fenomena.webp`.

**Interfaces:**
- Consumes: `MediaDocumentV1` (`src/types/media.ts`), `PK_MEDIA` (`Code.gs`), 74 HTML lama di `Media_Pembelajaran_Kimia_Drive/`.
- Produces: 5 berkas pilot `.media.json` tervalidasi penuh + aset `.webp` lokal + utilitas `migrate-html-to-json.cjs` & `validate-media-json.cjs`.

- [ ] **Step 1: Tulis `scripts/validate-media-json.cjs` terlebih dahulu**

```js
const fs = require('node:fs');
const path = require('node:path');

const driveDir = 'C:\\Users\\Tito\\Desktop\\Portal-Bahan-Ajar-Kimia\\Media_Pembelajaran_Kimia_Drive';
const codeGsPath = 'C:\\Users\\Tito\\Desktop\\Portal-Bahan-Ajar-Kimia\\Code.gs';
const suiteMediaDir = 'C:\\Users\\Tito\\Desktop\\PortalKimia-Suite\\media';

const VALID_VISUALS = new Set([
  'phenomenonFigure', 'particleScene', 'atomOrbitalDiagram', 'moleculeVseprView',
  'energyProfileChart', 'phTitrationPlot', 'reactionEquilibriumSim', 'electrochemCell',
]);

const codeGs = fs.readFileSync(codeGsPath, 'utf8');
const pkMediaBlock = codeGs.match(/const PK_MEDIA = \{([\s\S]*?)\n\};/);
const pkIds = new Set([...pkMediaBlock[1].matchAll(/^\s*['"]([^'"]+)['"]\s*:/gm)].map(m => m[1]));

const files = fs.readdirSync(driveDir).filter(f => f.endsWith('.media.json')).sort();
if (!files.length) {
  console.error('FAIL: Tidak ada berkas .media.json di ' + driveDir);
  process.exit(1);
}

const errors = [];
for (const file of files) {
  const full = path.join(driveDir, file);
  const raw = fs.readFileSync(full, 'utf8');
  if (/\\frac|\\text|\\begin\{|\$\$|\$[^$\s]+\$/.test(raw)) {
    errors.push(`${file}: mengandung raw LaTeX`);
  }
  const doc = JSON.parse(raw);
  if (doc.schemaVersion !== 1) errors.push(`${file}: schemaVersion bukan 1`);
  if (!pkIds.has(doc.id)) errors.push(`${file}: id "${doc.id}" tidak ditemukan di PK_MEDIA Code.gs`);
  if (!Array.isArray(doc.latihanMandiri) || doc.latihanMandiri.length !== 6) {
    errors.push(`${file}: wajib tepat 6 latihanMandiri`);
  } else {
    doc.latihanMandiri.forEach((l, i) => {
      if (l.id !== `latihan-mandiri-${i + 1}`) errors.push(`${file}: id latihan ke-${i + 1} salah (${l.id})`);
      if ('jawaban' in l || 'pembahasan' in l || 'answer' in l) errors.push(`${file}: ${l.id} membocorkan kunci`);
    });
  }
  if (!Array.isArray(doc.contohSoal) || doc.contohSoal.length < 1) {
    errors.push(`${file}: minimal 1 contohSoal`);
  }
  (doc.langkahKonsep || []).forEach((s, i) => {
    if (!VALID_VISUALS.has(s.visual?.tipe)) errors.push(`${file}: langkahKonsep[${i}] visual.tipe invalid`);
  });
  const imgSrc = doc.fenomena?.gambar?.src || '';
  if (imgSrc.startsWith('./assets/')) {
    const imgPath = path.join(suiteMediaDir, imgSrc.replace(/^\.\//, ''));
    if (!fs.existsSync(imgPath)) {
      errors.push(`${file}: aset gambar tidak ditemukan (${imgPath})`);
    } else if (fs.statSync(imgPath).size > 120 * 1024) {
      errors.push(`${file}: aset gambar melebihi 120 KB`);
    }
  }
}

if (errors.length) {
  console.error('VALIDATION FAILED:\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`PASS validate-media-json.cjs (${files.length} berkas .media.json valid)`);
```

- [ ] **Step 2: Buat `scripts/migrate-html-to-json.cjs` (ekstraktor deterministik untuk migrasi bertahap 74 HTML lama)**

```js
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const driveDir = 'C:\\Users\\Tito\\Desktop\\Portal-Bahan-Ajar-Kimia\\Media_Pembelajaran_Kimia_Drive';
const targetFilter = process.argv.slice(2);
const htmlFiles = fs.readdirSync(driveDir).filter(f => f.endsWith('.html') && !/^(Lab_|Laboratorium|index|Guru)/i.test(f));

function stripTags(s) {
  return String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

for (const f of htmlFiles) {
  if (targetFilter.length && !targetFilter.some(t => f.includes(t))) continue;
  const html = fs.readFileSync(path.join(driveDir, f), 'utf8');
  const installMatch = html.match(/PortalSubmission\.install\((\{[^\n]+?\})/);
  const cfg = installMatch ? JSON.parse(installMatch[1]) : { id: path.basename(f, '.html').toLowerCase(), title: f };
  const gradeMatch = f.match(/_(10|11|12)_Fase_([EF])/i);
  const kelas = gradeMatch ? gradeMatch[1] : '10';
  const fase = gradeMatch ? gradeMatch[2].toUpperCase() : 'E';
  const qMatch = html.match(/const (questions|quizQuestions|soalKuis|quizData|QUIZ_QUESTIONS)\s*=\s*(\[[\s\S]*?^\s*\];)/m);
  const rawQuiz = qMatch ? vm.runInNewContext(qMatch[2].replace(/;$/, '')) : [];
  const evaluasi = rawQuiz.map(q => ({
    q: stripTags(q.question || q.q),
    options: (q.options || q.opts || []).map(stripTags),
    answer: Number(q.answer ?? q.correct ?? q.ans ?? 0),
  }));
  const labMatch = html.match(/Lab_[A-Za-z0-9_]+_DeepDive\.html/);
  const skeleton = {
    schemaVersion: 1,
    id: cfg.id,
    meta: {
      judul: stripTags(cfg.title),
      subjudul: 'Kerangka hasil ekstraksi otomatis — siap diperkaya visual.',
      kelas,
      fase,
      topik: stripTags(cfg.title),
      estimasiMenit: 40,
      prasyarat: [],
      kataKunci: [],
    },
    fenomena: {
      pertanyaanPemantik: `Bagaimana penerapan ${stripTags(cfg.title)} di lingkungan sekitar?`,
      narasi: ['Narasi fenomena siap dilengkapi gambar nyata dan hotspot.'],
      gambar: { src: `./assets/img/${cfg.id}/fenomena.webp`, alt: stripTags(cfg.title), caption: stripTags(cfg.title), hotspots: [] },
    },
    langkahKonsep: [{
      id: 'k1',
      judul: stripTags(cfg.title),
      paragraf: ['Ringkasan konsep utama akan dipecah menjadi 3–5 layar visual pendek.'],
      visual: { tipe: 'particleScene', config: { defaultSolute: 8, maxSolute: 20 }, caption: 'Diagram interaktif konsep' },
    }],
    contohSoal: [{
      id: 'c1',
      judul: 'Contoh Terbimbing 1',
      soal: 'Lengkapi dari bagian Contoh Soal HTML sumber.',
      diketahui: ['-'],
      strategi: '-',
      langkahPenyelesaian: ['-'],
      jawabanAkhir: '-',
    }],
    praktikum: {
      labFile: labMatch ? labMatch[0] : undefined,
      petunjuk: 'Lakukan pengamatan di Laboratorium Virtual lalu catat pada tabel di bawah.',
      tabelLkpd: { kolom: ['Percobaan', 'Hasil Pengamatan'], baris: [{ label: 'Sampel 1', jumlahInput: 1 }] },
      esaiAnalisis: [{ id: 'essay-1', pertanyaan: 'Jelaskan kesimpulan dari hasil praktikum.', placeholder: 'Tuliskan analisis...' }],
    },
    latihanMandiri: Array.from({ length: 6 }, (_, i) => ({
      id: `latihan-mandiri-${i + 1}`,
      kategori: 'Mandiri',
      soal: `Lengkapi Latihan ${i + 1} dari berkas sumber.`,
    })),
    evaluasi,
    refleksi: [{ id: 'ref-1', pertanyaan: 'Apa hal terpenting yang Anda pelajari hari ini?' }],
  };
  const outName = f.replace(/\.html$/i, '.media.json');
  fs.writeFileSync(path.join(driveDir, outName), JSON.stringify(skeleton, null, 2), 'utf8');
  console.log('Extracted skeleton:', outName);
}
```

- [ ] **Step 3: Buat 5 ilustrasi nyata `.webp` (< 120 KB) untuk 5 Bab Pilot**

Gunakan `image-generator` subagent untuk membuat 5 ilustrasi sains editorial hangat (latar terang bersih, tanpa teks rusak) untuk:
1. `konsep-mol-stoikiometri-10/fenomena.webp` (takaran bahan kimia/pangan dengan timbangan digital & analogi lusin)
2. `konfigurasi-bohr/fenomena.webp` (warna uji nyala logam alkali/alkali tanah & kembang api)
3. `teori-asam-basa-ph-11/fenomena.webp` (cuka dapur, tablet antasida, dan perubahan warna indikator kubis ungu/kunyit)
4. `asas-le-chatelier-suhu-tekanan-11/fenomena.webp` (dua tabung gas `NO₂`/`N₂O₄` pada suhu dingin vs panas)
5. `sifat-koligatif-larutan-12/fenomena.webp` (es puter garam-es tradisional dan kantong infus isotonik medis)

Konversi tiap gambar menjadi `.webp` berukuran `< 120 KB` di `C:\Users\Tito\Desktop\PortalKimia-Suite\media\assets\img\<media-id>\fenomena.webp` (mis. lewat `sharp`/skrip Node atau Python Pillow).

- [ ] **Step 4: Ekstrak dan kurasi penuh 5 berkas pilot `.media.json`**

Jalankan `migrate-html-to-json.cjs` khusus untuk 5 bab pilot:
```powershell
node "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\scripts\migrate-html-to-json.cjs" Konsep_Mol_dan_Stoikiometri_10_Fase_E Konfigurasi_Elektron_Model_Bohr_10_Fase_E Teori_Asam_Basa_dan_pH_11_Fase_F Asas_Le_Chatelier_Suhu_dan_Tekanan_11_Fase_F Sifat_Koligatif_Larutan_12_Fase_F
```
Lalu kurasi isi tiap berkas `.media.json` pilot langsung dari konten ilmiah HTML aslinya sehingga memiliki:
- 2–4 *hotspots* akurat pada `fenomena.gambar`,
- kutipan `integrasiIslam` yang sudah ada di HTML sumber,
- 3–5 layar `langkahKonsep` (maks 3 paragraf pendek/layar, kotak `miskonsepsi` dari `pelurus-miskonsepsi-box`, `visual` sesuai tabel 4.3 di spesifikasi),
- 2–3 `contohSoal` lengkap dengan jawaban,
- `praktikum.labFile` terverifikasi, tabel LKPD kosong, dan esai analisis kosong,
- tepat 6 `latihanMandiri` (`latihan-mandiri-1..6`) tanpa kunci jawaban,
- seluruh butir `evaluasi` asli dan `refleksi`.

- [ ] **Step 5: Jalankan validator skema**

Run: `node "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\scripts\validate-media-json.cjs"`
Expected: `PASS validate-media-json.cjs (5 berkas .media.json valid)`.

---

### Task 8: Editorial Teacher Desk Redesign (`Guru.html`, `src/teacher/main.ts`)

**Files:**
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\Guru.html`
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\src\teacher\main.ts`
- Test: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\tests\teacher-ui.test.ts`

**Interfaces:**
- Consumes: `teacherApi` (`src/services/gasApi.ts`), `TeacherApiAction` (`src/types/media.ts`).
- Produces: `mountTeacherDesk(root: HTMLElement): void`. Wajib mempertahankan `const fallbackMediaCatalog = [\n    ];` di dalam `Guru.html` untuk kompatibilitas `build-submissions.cjs`. Menggunakan tepat 15 aksi `portalTeacherApi`: `loginDashboard`, `logout`, `dashboardFast`, `detail`, `review`, `reopen`, `retryAI`, `taskData`, `saveTask`, `archiveTask`, `deleteTask`, `studentData`, `saveStudents`, `setStudentActive`, `saveCatalogSettings`.

- [ ] **Step 1: Tulis failing test di `tests/teacher-ui.test.ts`**

```ts
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mountTeacherDesk } from '../src/teacher/main';

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('Editorial Teacher Desk', () => {
  it('logs in via loginDashboard, shows 4 metric cards, opens slide-over detail, and saves review', async () => {
    const fetchMock = vi.fn().mockImplementation((_url: string, opts?: RequestInit) => {
      const body = JSON.parse(String(opts?.body || '{}'));
      if (body.teacherAction === 'loginDashboard') {
        return Promise.resolve({
          json: async () => ({
            success: true,
            data: {
              token: 'tok-123',
              dashboard: {
                results: [{ id: 'sub-1', taskId: 't1', task: 'Tugas Mol', name: 'Budi', className: 'X-1', nis: '01', media: 'konsep-mol-stoikiometri-10', time: '2026-12-21T08:00:00Z', quiz: 80, aiStatus: 'SELESAI', aiScore: 84, summary: 'Cukup baik', misconception: 'Konsep mol gas STP', review: 'Belum diperiksa', finalScore: '' }],
                tasks: [{ 'ID Pengumpulan': 't1', Judul: 'Tugas Mol', classCodes: { 'X-1': 'KIM-X1-ABCD' }, submissionCount: 1 }],
                classes: ['X-1'],
                media: [{ id: 'konsep-mol-stoikiometri-10', title: 'Konsep Mol' }],
              },
            },
          }),
        });
      }
      if (body.teacherAction === 'detail') {
        return Promise.resolve({
          json: async () => ({
            success: true,
            data: {
              summary: 'Cukup baik',
              misconception: 'Konsep mol gas STP',
              teacherAdvice: 'Ulas 22,4 L/mol.',
              answers: { isianLain: { 'latihan-mandiri-1': 'n = m / Mr' }, esai: {}, lks: {}, refleksi: {}, kuis: [] },
            },
          }),
        });
      }
      if (body.teacherAction === 'review') {
        return Promise.resolve({ json: async () => ({ success: true, data: {} }) });
      }
      return Promise.resolve({ json: async () => ({ success: true, data: [] }) });
    });
    vi.stubGlobal('fetch', fetchMock);

    const root = document.createElement('div');
    mountTeacherDesk(root);
    (root.querySelector('#teacher-password') as HTMLInputElement).value = 'password-guru-123';
    (root.querySelector('#btn-login') as HTMLButtonElement).click();
    await new Promise(r => setTimeout(r, 20));

    expect(root.textContent).toContain('Total Pengumpulan');
    expect(root.textContent).toContain('Budi');

    (root.querySelector('tr[data-sub-id="sub-1"]') as HTMLTableRowElement).click();
    await new Promise(r => setTimeout(r, 20));
    expect(root.textContent).toContain('Konsep mol gas STP');
    expect(root.textContent).toContain('n = m / Mr');

    (root.querySelector('#review-score') as HTMLInputElement).value = '88';
    (root.querySelector('#btn-save-review') as HTMLButtonElement).click();
    await new Promise(r => setTimeout(r, 20));
    expect(fetchMock.mock.calls.some(c => JSON.parse(String(c[1].body)).teacherAction === 'review')).toBe(true);
  });
});
```

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/teacher-ui.test.ts`
Expected: FAIL karena `src/teacher/main.ts` belum dibuat.

- [ ] **Step 3: Implementasi `Guru.html` dan `src/teacher/main.ts`**

`Guru.html` (mempertahankan blok `fallbackMediaCatalog` untuk `build-submissions.cjs`):
```html
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Ruang Guru &middot; Analisis AI &middot; PortalKimia</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Newsreader:opsz,wght@6..72,500;6..72,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
</head>
<body class="min-h-screen bg-canvas text-ink">
  <div id="teacher-app"></div>
  <script>
    const fallbackMediaCatalog = [
    ];
    window.__pkFallbackMediaCatalog = fallbackMediaCatalog;
  </script>
  <script type="module" src="/src/teacher/main.ts"></script>
</body>
</html>
```

`src/teacher/main.ts`:
```ts
import '../styles/tokens.css';
import { teacherApi } from '../services/gasApi';

interface ResultRow {
  id: string;
  taskId: string;
  task: string;
  name: string;
  className: string;
  nis: string;
  media: string;
  time: string;
  quiz: number | string;
  aiStatus: string;
  aiScore: number | string;
  summary: string;
  misconception: string;
  review: string;
  finalScore: number | string;
}

interface DashboardData {
  results: ResultRow[];
  tasks: Array<Record<string, unknown>>;
  classes: string[];
  media: Array<{ id: string; title: string }>;
}

export function mountTeacherDesk(root: HTMLElement): void {
  let token = '';
  let dash: DashboardData = { results: [], tasks: [], classes: [], media: [] };
  let activeTab: 'results' | 'tasks' | 'students' | 'catalog' = 'results';
  let filterClass = '';
  let filterStatus = '';
  let search = '';
  let activeSubId = '';

  const renderLogin = () => {
    root.innerHTML = `
      <div class="min-h-screen flex items-center justify-center p-6">
        <div class="w-full max-w-md p-8 rounded-xl bg-surface border border-hairline space-y-5">
          <div class="space-y-1">
            <p class="font-mono text-xs text-accent uppercase tracking-wider">PortalKimia</p>
            <h1 class="font-serif text-3xl font-bold">Ruang Guru &amp; Analisis AI</h1>
            <p class="text-sm text-muted">Masuk untuk meninjau hasil belajar mandiri, miskonsepsi terdeteksi AI, tugas, dan katalog media.</p>
          </div>
          <div class="space-y-3">
            <label for="teacher-password" class="block text-xs font-medium text-muted">Kata Sandi Guru</label>
            <input id="teacher-password" type="password" class="w-full px-3.5 py-2.5 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Minimal 12 karakter" />
            <button id="btn-login" type="button" class="w-full py-2.5 rounded-lg bg-accent text-white text-sm font-semibold">Masuk ke Ruang Guru</button>
          </div>
          <p id="teacher-msg" class="text-xs font-medium text-muted"></p>
        </div>
      </div>
    `;
    (root.querySelector('#btn-login') as HTMLButtonElement).addEventListener('click', async () => {
      const pw = (root.querySelector('#teacher-password') as HTMLInputElement).value;
      const msg = root.querySelector('#teacher-msg') as HTMLElement;
      msg.textContent = 'Memeriksa kredensial...';
      try {
        const res = await teacherApi<{ token: string; dashboard: DashboardData }>('loginDashboard', '', { password: pw });
        token = res.token;
        dash = res.dashboard;
        renderShell();
      } catch (err) {
        msg.textContent = err instanceof Error ? err.message : 'Gagal masuk.';
      }
    });
  };

  const renderShell = () => {
    const total = dash.results.length;
    const aiDone = dash.results.filter(r => r.aiStatus === 'SELESAI').length;
    const unreviewed = dash.results.filter(r => r.review === 'Belum diperiksa').length;
    const scored = dash.results.map(r => Number(r.finalScore !== '' ? r.finalScore : r.quiz)).filter(n => !Number.isNaN(n));
    const avg = scored.length ? (scored.reduce((a, b) => a + b, 0) / scored.length).toFixed(1) : '0.0';

    root.innerHTML = `
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div class="flex items-center gap-6">
            <span class="font-serif text-lg font-bold">Ruang Guru</span>
            <nav class="hidden md:flex gap-1.5 text-xs">
              ${[
                ['results', 'Hasil & Analisis AI'],
                ['tasks', 'Tugas & Kode Kelas'],
                ['students', 'Daftar Siswa'],
                ['catalog', 'Katalog Media'],
              ]
                .map(
                  ([id, lbl]) =>
                    `<button type="button" data-tab="${id}" class="px-3 py-1.5 rounded-lg font-medium ${activeTab === id ? 'bg-accent text-white' : 'text-muted hover:text-ink'}">${lbl}</button>`
                )
                .join('')}
            </nav>
          </div>
          <div class="flex items-center gap-2 text-xs">
            <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-muted">Tema</button>
            <button id="btn-refresh" type="button" class="px-3 py-1.5 rounded-lg border border-hairline">Segarkan</button>
            <button id="btn-logout" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-muted">Keluar</button>
          </div>
        </div>
      </header>
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <p id="teacher-toast" class="hidden p-3 rounded-lg text-xs font-medium status-info"></p>
        <div data-role="tab-content"></div>
      </main>
      <aside data-role="slide-over" class="hidden fixed inset-y-0 right-0 z-40 w-full max-w-xl bg-surface border-l border-hairline shadow-2xl flex flex-col"></aside>
    `;

    const content = root.querySelector('[data-role="tab-content"]') as HTMLElement;

    if (activeTab === 'results') {
      const rows = dash.results.filter(r => {
        if (filterClass && r.className !== filterClass) return false;
        if (filterStatus && r.aiStatus !== filterStatus) return false;
        if (search && !`${r.name} ${r.task}`.toLowerCase().includes(search)) return false;
        return true;
      });
      content.innerHTML = `
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          ${[
            ['Total Pengumpulan', total],
            ['Analisis AI Selesai', aiDone],
            ['Belum Diperiksa', unreviewed],
            ['Rata-rata Skor', avg],
          ]
            .map(
              ([label, value]) => `
            <div class="p-4 rounded-xl bg-surface border border-hairline">
              <p class="text-xs text-muted">${label}</p>
              <p class="mt-1 font-mono tabular-nums text-2xl font-bold">${value}</p>
            </div>`
            )
            .join('')}
        </div>
        <div class="mt-5 flex flex-wrap gap-2 text-xs">
          <select id="filter-class" class="px-3 py-1.5 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Kelas</option>
            ${dash.classes.map(c => `<option value="${c}" ${filterClass === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
          <select id="filter-status" class="px-3 py-1.5 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Status AI</option>
            ${['SELESAI', 'MENUNGGU', 'GAGAL', 'BELUM_DIANTREKAN'].map(s => `<option value="${s}" ${filterStatus === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
          <input id="filter-search" type="search" value="${search}" placeholder="Cari nama siswa atau tugas..." class="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-hairline bg-surface" />
        </div>
        <div class="mt-4 overflow-x-auto rounded-xl border border-hairline bg-surface">
          <table class="w-full text-left text-xs">
            <thead class="bg-subtle border-b border-hairline font-mono text-muted uppercase">
              <tr>
                <th class="p-3">Siswa &amp; Kelas</th>
                <th class="p-3">Tugas / Materi</th>
                <th class="p-3 text-right">Kuis</th>
                <th class="p-3 text-right">AI</th>
                <th class="p-3">Status AI</th>
                <th class="p-3">Review</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-hairline">
              ${rows
                .map(
                  r => `
                <tr data-sub-id="${r.id}" class="cursor-pointer hover:bg-subtle/60 transition-colors">
                  <td class="p-3"><div class="font-semibold text-ink">${r.name}</div><div class="font-mono text-muted">${r.className}</div></td>
                  <td class="p-3">${r.task}</td>
                  <td class="p-3 text-right font-mono tabular-nums">${r.quiz}</td>
                  <td class="p-3 text-right font-mono tabular-nums">${r.aiScore}</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded font-mono ${r.aiStatus === 'SELESAI' ? 'status-ok' : r.aiStatus === 'GAGAL' ? 'status-warn' : 'status-info'}">${r.aiStatus}</span></td>
                  <td class="p-3 text-muted">${r.review}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (activeTab === 'tasks') {
      content.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${dash.tasks
            .map(t => {
              const codes = (t.classCodes || {}) as Record<string, string>;
              return `
                <article class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
                  <h2 class="font-serif text-lg font-bold">${String(t.Judul || t.title || 'Tugas')}</h2>
                  <p class="text-xs font-mono tabular-nums text-muted">Pengumpulan: ${String(t.submissionCount ?? 0)}</p>
                  <div class="space-y-1">
                    ${Object.entries(codes)
                      .map(
                        ([cls, code]) =>
                          `<div class="flex items-center justify-between text-xs px-2.5 py-1 rounded bg-subtle font-mono"><span>${cls}: ${code}</span><button type="button" data-copy-code="${code}" class="text-accent hover:underline">Salin</button></div>`
                      )
                      .join('')}
                  </div>
                </article>`;
            })
            .join('')}
        </div>
      `;
    } else if (activeTab === 'students') {
      content.innerHTML = `<div class="p-5 rounded-xl bg-surface border border-hairline space-y-3"><h2 class="font-serif text-xl font-bold">Daftar Siswa</h2><textarea id="students-bulk" rows="6" class="w-full p-3 rounded-lg border border-hairline bg-canvas font-mono text-xs" placeholder="Format per baris: Kelas;NIS;Nama"></textarea><button id="btn-save-students" type="button" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Simpan Daftar Siswa</button></div>`;
    } else {
      const list = dash.media.length ? dash.media : ((window as unknown as { __pkFallbackMediaCatalog?: Array<{ id: string; title: string }> }).__pkFallbackMediaCatalog || []);
      content.innerHTML = `<div class="p-5 rounded-xl bg-surface border border-hairline space-y-3"><h2 class="font-serif text-xl font-bold">Katalog Media</h2><div class="divide-y divide-hairline">${list.map(m => `<label class="py-2 flex items-center justify-between text-sm"><span>${m.title}</span><input type="checkbox" checked data-catalog-id="${m.id}" class="accent-[#0F5C59]" /></label>`).join('')}</div><button id="btn-save-catalog" type="button" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Simpan Pengaturan Katalog</button></div>`;
    }

    root.querySelectorAll('[data-tab]').forEach(btn =>
      btn.addEventListener('click', () => {
        activeTab = (btn as HTMLButtonElement).dataset.tab as typeof activeTab;
        renderShell();
      })
    );
    root.querySelector('#theme-toggle')?.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('chemportal_theme', isDark ? 'dark' : 'light');
    });
    root.querySelector('#btn-refresh')?.addEventListener('click', async () => {
      dash = await teacherApi<DashboardData>('dashboardFast', token);
      renderShell();
    });
    root.querySelector('#btn-logout')?.addEventListener('click', async () => {
      await teacherApi('logout', token).catch(() => {});
      token = '';
      renderLogin();
    });
    root.querySelector('#filter-class')?.addEventListener('change', e => { filterClass = (e.target as HTMLSelectElement).value; renderShell(); });
    root.querySelector('#filter-status')?.addEventListener('change', e => { filterStatus = (e.target as HTMLSelectElement).value; renderShell(); });
    root.querySelector('#filter-search')?.addEventListener('input', e => { search = (e.target as HTMLInputElement).value.trim().toLowerCase(); renderShell(); });
    root.querySelectorAll('tr[data-sub-id]').forEach(tr =>
      tr.addEventListener('click', () => openDetail(String((tr as HTMLTableRowElement).dataset.subId)))
    );
    root.querySelectorAll('[data-copy-code]').forEach(btn =>
      btn.addEventListener('click', () => navigator.clipboard?.writeText(String((btn as HTMLButtonElement).dataset.copyCode)))
    );
    root.querySelector('#btn-save-students')?.addEventListener('click', async () => {
      const raw = (root.querySelector('#students-bulk') as HTMLTextAreaElement).value;
      await teacherApi('saveStudents', token, { students: raw });
      toast('Daftar siswa tersimpan.');
    });
    root.querySelector('#btn-save-catalog')?.addEventListener('click', async () => {
      const hidden: Record<string, boolean> = {};
      root.querySelectorAll('[data-catalog-id]').forEach(el => {
        const cb = el as HTMLInputElement;
        if (!cb.checked && cb.dataset.catalogId) hidden[cb.dataset.catalogId] = true;
      });
      await teacherApi('saveCatalogSettings', token, { changes: { hidden } });
      toast('Pengaturan katalog tersimpan.');
    });
  };

  const toast = (msg: string) => {
    const el = root.querySelector('#teacher-toast') as HTMLElement | null;
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
  };

  const openDetail = async (id: string) => {
    activeSubId = id;
    const pane = root.querySelector('[data-role="slide-over"]') as HTMLElement;
    pane.classList.remove('hidden');
    pane.innerHTML = `<div class="p-6 text-sm text-muted">Memuat detail &amp; analisis AI...</div>`;
    const d = await teacherApi<Record<string, unknown>>('detail', token, { id });
    const answers = (d.answers || {}) as Record<string, Record<string, unknown>>;
    const isianLain = answers.isianLain || {};
    pane.innerHTML = `
      <div class="p-5 border-b border-hairline flex items-center justify-between">
        <h2 class="font-serif text-xl font-bold">Detail Analisis Siswa</h2>
        <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded border border-hairline text-xs">Tutup</button>
      </div>
      <div class="p-5 flex-1 overflow-y-auto space-y-5 text-sm">
        <div class="p-4 rounded-xl bg-subtle space-y-2">
          <p class="font-mono text-xs text-accent font-semibold">Ringkasan AI</p>
          <p>${String(d.summary || '-')}</p>
          <p class="p-2.5 rounded-lg status-warn text-xs font-medium">Miskonsepsi: ${String(d.misconception || 'Tidak terdeteksi')}</p>
          <p class="text-xs text-muted">Saran Guru: ${String(d.teacherAdvice || '-')}</p>
        </div>
        <div class="space-y-2">
          <h3 class="font-mono text-xs uppercase text-muted">Latihan Mandiri &amp; Isian Siswa</h3>
          ${Object.entries(isianLain).map(([k, v]) => `<div class="p-3 rounded-lg border border-hairline"><p class="font-mono text-[11px] text-muted">${k}</p><p class="mt-1">${String(v)}</p></div>`).join('') || '<p class="text-xs text-muted">Belum ada isian.</p>'}
        </div>
      </div>
      <div class="p-4 border-t border-hairline bg-surface space-y-3">
        <div class="grid grid-cols-3 gap-2">
          <input id="review-score" type="number" min="0" max="100" placeholder="Nilai Akhir" class="px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono text-sm" />
          <input id="review-note" placeholder="Catatan guru" class="col-span-2 px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm" />
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" id="btn-save-review" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Simpan Review</button>
          <button type="button" id="btn-reopen" class="px-3 py-2 rounded-lg border border-hairline text-xs">Buka Revisi 1x</button>
          <button type="button" id="btn-retry-ai" class="px-3 py-2 rounded-lg border border-hairline text-xs">Ulang Analisis AI</button>
        </div>
      </div>
    `;
    pane.querySelector('#btn-close-pane')?.addEventListener('click', () => pane.classList.add('hidden'));
    pane.querySelector('#btn-save-review')?.addEventListener('click', async () => {
      await teacherApi('review', token, {
        id: activeSubId,
        finalScore: (pane.querySelector('#review-score') as HTMLInputElement).value,
        note: (pane.querySelector('#review-note') as HTMLInputElement).value,
      });
      toast('Review guru tersimpan.');
      dash = await teacherApi<DashboardData>('dashboardFast', token);
      renderShell();
    });
    pane.querySelector('#btn-reopen')?.addEventListener('click', async () => {
      await teacherApi('reopen', token, { id: activeSubId });
      toast('Izin revisi 1x dibuka.');
    });
    pane.querySelector('#btn-retry-ai')?.addEventListener('click', async () => {
      await teacherApi('retryAI', token, { id: activeSubId });
      toast('Analisis AI diantrekan ulang.');
    });
  };

  renderLogin();
}

const el = document.getElementById('teacher-app');
if (el) {
  try {
    if (localStorage.getItem('chemportal_theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch {
    // Abaikan
  }
  mountTeacherDesk(el);
}
```

- [ ] **Step 4: Jalankan test teacher UI & typecheck**

Run: `cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test -- tests/teacher-ui.test.ts; npm.cmd run typecheck`
Expected: PASS, `tsc --noEmit` exit 0.

---

### Task 9: Safe Publication Pipeline, Single-File GAS `Guru.html` Export & End-to-End Verification

**Files:**
- Create: `C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app\scripts\publish-media.cjs`
- Copy (generated output): `dist/{index.html,reader.html,Guru.html,assets/*}` → `C:\Users\Tito\Desktop\PortalKimia-Suite\media\` (tanpa menyentuh `LaboratoriumVirtual.html` dan 27 berkas `Lab_*_DeepDive.html`).
- Copy: `Code.gs` → `C:\Users\Tito\Desktop\Backend-GAS-PortalKimia-Suite\Media_GAS\Kode.js`.

**Interfaces:**
- Consumes: `dist/` dari `npm.cmd run build`.
- Produces: situs terpublikasi di `PortalKimia-Suite/media/` dan bundel `Guru.html` kompatibel GAS.

- [ ] **Step 1: Tulis `scripts/publish-media.cjs`**

```js
const fs = require('node:fs');
const path = require('node:path');

const appDir = path.resolve(__dirname, '..');
const distDir = path.join(appDir, 'dist');
const suiteMediaDir = 'C:\\Users\\Tito\\Desktop\\PortalKimia-Suite\\media';
const rootDir = 'C:\\Users\\Tito\\Desktop\\Portal-Bahan-Ajar-Kimia';
const gasDir = 'C:\\Users\\Tito\\Desktop\\Backend-GAS-PortalKimia-Suite\\Media_GAS';
const verifyOnly = process.argv.includes('--verify');

const labCountBefore = fs.readdirSync(suiteMediaDir).filter(f => /^Lab_.*\.html$/i.test(f)).length;
if (labCountBefore !== 27) {
  throw new Error(`Ekspektasi 27 berkas Lab_*.html, ditemukan ${labCountBefore}`);
}

if (!verifyOnly) {
  for (const name of ['index.html', 'reader.html', 'Guru.html']) {
    fs.copyFileSync(path.join(distDir, name), path.join(suiteMediaDir, name));
  }
  const srcAssets = path.join(distDir, 'assets');
  const dstAssets = path.join(suiteMediaDir, 'assets');
  if (fs.existsSync(srcAssets)) {
    fs.mkdirSync(dstAssets, { recursive: true });
    for (const file of fs.readdirSync(srcAssets)) {
      const s = path.join(srcAssets, file);
      const d = path.join(dstAssets, file);
      if (fs.statSync(s).isFile()) fs.copyFileSync(s, d);
    }
  }
  // Ekspor single-file Guru.html untuk akses GAS ?page=Guru
  let guruSingle = fs.readFileSync(path.join(distDir, 'Guru.html'), 'utf8');
  guruSingle = guruSingle.replace(
    /<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*\/?>/gi,
    (_m, href) => {
      const cssFile = path.join(distDir, href.replace(/^\.\//, ''));
      if (!fs.existsSync(cssFile)) return _m;
      return `<style>\n${fs.readFileSync(cssFile, 'utf8')}\n</style>`;
    }
  );
  guruSingle = guruSingle.replace(
    /<script\b[^>]*type="module"[^>]*src="([^"]+)"[^>]*><\/script>/gi,
    (_m, src) => {
      const jsFile = path.join(distDir, src.replace(/^\.\//, ''));
      if (!fs.existsSync(jsFile)) return _m;
      return `<script type="module">\n${fs.readFileSync(jsFile, 'utf8')}\n</script>`;
    }
  );
  fs.writeFileSync(path.join(rootDir, 'Guru.html'), guruSingle, 'utf8');
  fs.writeFileSync(path.join(gasDir, 'Guru.html'), guruSingle, 'utf8');
  // Pertahankan kompatibilitas Code.gs → Media_GAS/Kode.js
  fs.copyFileSync(path.join(rootDir, 'Code.gs'), path.join(gasDir, 'Kode.js'));
}

const labCountAfter = fs.readdirSync(suiteMediaDir).filter(f => /^Lab_.*\.html$/i.test(f)).length;
if (labCountAfter !== 27 || !fs.existsSync(path.join(suiteMediaDir, 'LaboratoriumVirtual.html'))) {
  throw new Error('Berkas Virtual Lab terganggu!');
}
for (const req of ['index.html', 'reader.html', 'Guru.html']) {
  if (!fs.existsSync(path.join(suiteMediaDir, req))) throw new Error(`Missing published file: ${req}`);
}
console.log('PASS publish-media.cjs (27 Lab_* & LaboratoriumVirtual.html utuh)');
```

- [ ] **Step 2: Jalankan build penuh, seluruh pengujian unit & regresi, dan publikasi**

Run:
```powershell
cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia\portal-media-app"; npm.cmd test; npm.cmd run typecheck; npm.cmd run build; node scripts/validate-media-json.cjs; node scripts/publish-media.cjs; cd "C:\Users\Tito\Desktop\Portal-Bahan-Ajar-Kimia"; node test-media-json-gas.cjs; node test-submissions.cjs; node test-teacher.cjs
```
Expected:
- Semua suite Vitest PASS (`core`, `services`, `visuals`, `reader`, `catalog`, `teacher-ui`)
- `tsc --noEmit` exit 0
- `vite build` exit 0
- `PASS validate-media-json.cjs (5 berkas .media.json valid)`
- `PASS publish-media.cjs (27 Lab_* & LaboratoriumVirtual.html utuh)`
- `PASS test-media-json-gas.cjs`
- `TOTAL 85 storage/media regression checks passed`
- `TOTAL 25 teacher/task checks passed`

- [ ] **Step 3: Verifikasi browser desktop (`1280px`) & mobile (`390px`)**

Jalankan server statis lokal pada `C:\Users\Tito\Desktop\PortalKimia-Suite\media` lalu delegasikan pemeriksaan visual ke browser subagent untuk memverifikasi:
1. Katalog `index.html` tampil dengan palet terang *Lab Paper* (`#F8F7F4`) + aksen *Prussian Teal* (`#0F5C59`), tanpa emoji UI, filter Kelas X/XI/XII bekerja.
2. Kelima Bab Pilot (`konsep-mol-stoikiometri-10`, `konfigurasi-bohr`, `teori-asam-basa-ph-11`, `asas-le-chatelier-suhu-tekanan-11`, `sifat-koligatif-larutan-12`) memuat ilustrasi `.webp`, hotspot interaktif, visual kimia interaktif, contoh soal step-reveal, tautan Lab Virtual tidak ganda, 6 textarea latihan mandiri kosong, dan evaluasi tanpa bocoran skor/kunci.
3. `Guru.html` menampilkan layar login bersih, dashboard 4 metrik, *slide-over reading pane*, dan perpindahan 4 tab tanpa error konsol.
4. Uji responsif pada lebar `390px` (tidak ada horizontal overflow).

- [ ] **Step 4: Catatan Deployment ke GAS & GitHub**

Setelah verifikasi pengguna selesai (dan hanya bila pengguna menyetujui *push/deploy*):
- Deploy GAS: `cd "C:\Users\Tito\Desktop\Backend-GAS-PortalKimia-Suite\Media_GAS"; clasp.cmd push -f; clasp.cmd deploy -i AKfycbwobr0k-44HFrf3B5YUroeEK-_U13AGVe2urQYDAmL0U43arTQHTvKjUEeM6CuZQvOE -d "Editorial Lab reader & .media.json support"`
- Sinkronkan Drive (otomatis oleh Google Drive for Desktop) lalu panggil `?action=syncDrive` sekali.
- Commit dan push `PortalKimia-Suite/media/` ke `https://github.com/portalkimia/suitehub.git`.
