const fs = require('node:fs');
const path = require('node:path');

const GENERATOR_DIR = __dirname;
const MEDIA_DIR = 'C:\\Users\\Tito\\Desktop\\PortalKimia-Suite\\media';
const DATA_DIR = path.join(MEDIA_DIR, 'data');
const MANIFEST_PATH = path.join(GENERATOR_DIR, 'portal_media_manifest.json');
const INDEX_HTML_PATH = path.join(GENERATOR_DIR, 'index.html');

function cleanText(raw, maxLen = 0) {
  let s = String(raw ?? '')
    .replace(/==([\s\S]*?)==/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  if (maxLen > 0 && s.length > maxLen) {
    s = s.slice(0, maxLen - 1).trimEnd() + '…';
  }
  return s;
}

function shortTopicFromTitle(judul, fallback = '') {
  const full = cleanText(judul || fallback);
  const head = full.split(':')[0].trim();
  if (head.length <= 52) return head;
  return cleanText(head, 52);
}

function inferLabGrade(fileName, title) {
  const s = `${fileName} ${title}`.toLowerCase();
  if (/keselamatan|pemisahan|kromatografi|kualitas_air|uji_nyala|struktur_atom|stoikiometri|pereaksi_pembatas/.test(s)) {
    return '10';
  }
  if (/geometri|vsepr|kalorimeter|termokimia|laju_reaksi|kesetimbangan|titrasi|elektrolit|pembuatan_pengenceran|hidrolisis|penyangga|buffer|ksp|kelarutan|koloid/.test(s)) {
    return '11';
  }
  if (/koligatif|redoks|volta|elektrolisis|faraday|gugus_fungsi|biomolekul|kimia_unsur|halogen|radioaktivitas|peluruhan|gravimetri|spektrofotometri/.test(s)) {
    return '12';
  }
  return 'Umum';
}

function inferLabFeatures(fileName, html) {
  const clean = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&bull;/g, '•')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/\s+/g, ' ')
    .trim();
  const headings = [...html.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)]
    .map(m => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
    .filter(h => h.length >= 4 && h.length <= 90 && !/^(menu|navigasi|pengaturan|bantuan)$/i.test(h));
  const uniqueHeadings = [...new Set(headings)].slice(0, 6);
  const featSummary = uniqueHeadings.length ? uniqueHeadings.join('; ') : cleanText(clean, 260);
  return featSummary;
}

function extractVisuals(doc) {
  const steps = Array.isArray(doc.langkahKonsep) ? doc.langkahKonsep : [];
  const visuals = [];
  for (const s of steps) {
    if (s && s.visual && s.visual.tipe) {
      const cap = cleanText(s.visual.caption || s.judul || s.visual.tipe, 140);
      visuals.push(`${cap} [${s.visual.tipe}]`);
    }
  }
  return visuals;
}

function buildMateriInti(doc) {
  const steps = Array.isArray(doc.langkahKonsep) ? doc.langkahKonsep : [];
  const lines = steps.map((s, i) => {
    const title = cleanText(s.judul || `Langkah ${i + 1}`, 90);
    const rumus = Array.isArray(s.blok)
      ? s.blok
          .filter(b => b && (b.tipe === 'rumus' || b.formula || b.rumus))
          .map(b => cleanText(b.rumus || b.formula || b.isi || '', 80))
          .filter(Boolean)
          .slice(0, 2)
      : [];
    const visCap = s.visual && s.visual.caption ? ` | Visual: ${cleanText(s.visual.caption, 80)}` : '';
    const rTxt = rumus.length ? ` | Rumus: ${rumus.join('; ')}` : '';
    return `${i + 1}. ${title}${rTxt}${visCap}`;
  });
  const rumusList = Array.isArray(doc.ringkasanRumus)
    ? doc.ringkasanRumus.slice(0, 6).map(r => `${cleanText(r.label, 45)}: ${cleanText(r.rumus, 65)}`).join('; ')
    : '';
  const konstList = Array.isArray(doc.konstanta)
    ? doc.konstanta.slice(0, 5).map(k => `${cleanText(k.simbol, 25)}=${cleanText(k.nilai, 30)}`).join('; ')
    : '';
  const parts = [];
  if (lines.length) parts.push(`Langkah Konsep (${lines.length}): ${lines.join(' | ')}`);
  if (rumusList) parts.push(`Drawer Rumus: ${rumusList}`);
  if (konstList) parts.push(`Konstanta: ${konstList}`);
  return cleanText(parts.join(' || '), 1600);
}

function buildMediaItem(filePath) {
  const doc = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const meta = doc.meta || {};
  const id = String(doc.id || path.basename(filePath, '.media.json')).trim();
  const title = cleanText(meta.judul || id);
  const gradeRaw = String(meta.kelas || 'Umum').trim();
  const grade = ['10', '11', '12'].includes(gradeRaw) ? gradeRaw : 'Umum';
  const faseRaw = String(meta.fase || (grade === '10' ? 'E' : grade === '11' || grade === '12' ? 'F' : '')).trim().toUpperCase();
  const fase = faseRaw ? `Fase ${faseRaw}` : 'Umum';
  const topic = shortTopicFromTitle(title, meta.topik || id);
  const prasyarat = Array.isArray(meta.prasyarat) ? meta.prasyarat.map(x => cleanText(x)).filter(Boolean).join('; ') : '';
  const tujuanList = Array.isArray(meta.tujuanPembelajaran) ? meta.tujuanPembelajaran.map(x => cleanText(x)).filter(Boolean) : [];
  const tujuan = tujuanList.length
    ? tujuanList.join(' ')
    : `Murid mampu memahami dan menerapkan konsep ${topic} melalui eksplorasi media interaktif PortalKimia, contoh soal terbimbing, latihan mandiri uraian, dan evaluasi pilihan ganda.`;

  const ayat = doc.ayatOfTheDay || {};
  const faithRef = cleanText(ayat.sumber || '');
  const faithParts = [];
  if (faithRef) faithParts.push(faithRef);
  if (ayat.arab) faithParts.push(String(ayat.arab).trim());
  if (ayat.arti) faithParts.push(`Artinya: "${cleanText(ayat.arti)}"`);
  if (ayat.tadabbur) faithParts.push(`Hikmah Tadabbur: ${cleanText(ayat.tadabbur)}`);
  const faithText = faithParts.join('\n');

  const fen = doc.fenomena || {};
  const hotspots = Array.isArray(fen.gambar?.hotspots)
    ? fen.gambar.hotspots.map(h => `${cleanText(h.label, 40)} (${cleanText(h.penjelasan, 80)})`).join('; ')
    : '';
  const fenParts = [];
  if (fen.narasi) fenParts.push(cleanText(fen.narasi, 450));
  if (fen.pertanyaanPemantik) fenParts.push(`Pertanyaan pemantik: ${cleanText(fen.pertanyaanPemantik, 220)}`);
  if (hotspots) fenParts.push(`Hotspot gambar: ${cleanText(hotspots, 320)}`);
  const fenomena = fenParts.join(' | ');

  const pk = doc.petaKonsep || {};
  const pkNodes = Array.isArray(pk.nodes)
    ? pk.nodes.map(n => `${cleanText(n.label, 45)} (${cleanText(n.ringkasan, 90)})`).join('; ')
    : '';
  const petaKonsep = pkNodes ? `${cleanText(pk.judul || 'Peta Konsep', 70)}: ${pkNodes}` : '';

  const visuals = extractVisuals(doc);
  const virtualLab = visuals.length
    ? `Visual/Simulasi Interaktif dalam Media (${visuals.length} visual): ${visuals.join('; ')}`
    : '';

  const contohArr = Array.isArray(doc.contohSoal) ? doc.contohSoal : [];
  const contohSoal = contohArr.length
    ? contohArr.map((c, i) => `${i + 1}. ${cleanText(c.judul || c.kategori || `Contoh ${i + 1}`, 95)}`).join(' | ')
    : '';

  const latihanArr = Array.isArray(doc.latihanMandiri) ? doc.latihanMandiri : [];
  const latihanMandiri = latihanArr.length
    ? `${latihanArr.length} soal uraian terstruktur (tanpa kunci di media; dikumpulkan untuk analisis AI Guru): ` +
      latihanArr.map((l, i) => `${i + 1}. [${cleanText(l.kategori || l.tipe || 'Uraian', 30)}] ${cleanText(l.soal, 110)}`).join(' | ')
    : '';

  const hasPraktikum = Boolean(doc.praktikum);
  const lkpd = hasPraktikum ? cleanText(doc.praktikum.judul || 'LKPD praktikum bawaan media', 250) : '';
  const evalCount = Array.isArray(doc.evaluasi) ? doc.evaluasi.length : 10;
  const kuis = `${evalCount} soal Evaluasi Pilihan Ganda tunggal (A–E) mandiri pada media PortalKimia yang langsung terekap di Ruang Guru.`;
  const materiInti = buildMateriInti(doc);
  const chapterMeta = cleanText(meta.topik || '');
  const chapterNumMatch = chapterMeta.match(/bab\s*(\d+)/i);
  const chapterOrder = chapterNumMatch ? Number(chapterNumMatch[1]) : 99;

  return {
    id,
    title,
    grade,
    fase,
    category: 'Media Pembelajaran',
    topic,
    format: 'JSON',
    file: `data/${id}.media.json`,
    url: `../media/reader.html?id=${id}&media=${id}`,
    description: cleanText(meta.subjudul || `Media interaktif PortalKimia untuk ${title}.`),
    digital: `Media Interaktif PortalKimia (Edisi Pendalaman): ${title}, dilengkapi Ayat of the Day, fenomena hotspot interaktif, peta konsep, drawer rumus & konstanta, ${contohArr.length} contoh soal terbimbing, ${latihanArr.length} soal latihan mandiri uraian (analisis AI), dan ${evalCount} soal evaluasi PG (A–E).`,
    tujuan,
    prasyarat,
    petaKonsep,
    materiInti,
    contohSoal,
    latihanMandiri,
    kegiatan: {
      awal: `1. Pendidik mengondisikan kerapian kelas dan atribut sekolah murid.\n2. Murid berdoa bersama sebelum memulai pembelajaran.\n3. Pendidik memeriksa kehadiran murid, kemudian murid menyiapkan alat tulis dan perangkat digital untuk membuka media PortalKimia.\n4. Murid menjawab pertanyaan diagnostik awal (review prasyarat: ${prasyarat || topic}).\n5. Pendidik menampilkan fenomena kontekstual dan hotspot gambar pada media serta mengajukan pertanyaan pemantik.\n6. Murid menyimak dan merenungkan pesan ayat/hadits yang telah ditentukan.\n7. Pendidik menyampaikan tujuan pembelajaran dan menayangkan peta konsep ${topic} pada media.`,
      memahami: `1. Murid menelaah Peta Konsep dan langkah-langkah konsep bertahap pada media PortalKimia (${cleanText((doc.langkahKonsep || []).map(s => s.judul).join(', '), 240)}).\n2. Murid mengeksplorasi visual/simulasi interaktif yang tersedia di dalam media dan membuka Drawer Referensi Cepat (ringkasan rumus dan konstanta) untuk mencatat inti materi.\n3. Murid mempelajari contoh soal terbimbing (${contohArr.length} contoh) bersama kelompok untuk memahami strategi penyelesaian konsep dan perhitungan.`,
      mengaplikasi: hasPraktikum
        ? `1. Murid menjalankan aktivitas praktikum sesuai panduan pada media.\n2. Murid mengerjakan ${latihanArr.length} soal Latihan Mandiri uraian pada media.`
        : `1. Murid berdiskusi secara kolaboratif membedah contoh soal dan mengaitkan konsep dengan fenomena nyata di media.\n2. Murid mengerjakan ${latihanArr.length} soal Latihan Mandiri uraian langsung pada kolom jawaban media PortalKimia (tanpa kunci di media) dan mengirimkannya ke Ruang Guru untuk dianalisis oleh AI.`,
      merefleksi: `1. Murid mengerjakan ${evalCount} soal Evaluasi Pilihan Ganda (A–E) mandiri pada media untuk mengecek penguasaan konsep.\n2. Murid mengisi refleksi pemahaman diri dan mendiskusikan bagian yang masih menantang bersama pendidik.`,
      penutup: `1. Murid bersama pendidik menyimpulkan konsep utama ${topic}.\n2. Pendidik memberikan umpan balik umum atas hasil latihan dan evaluasi.\n3. Pendidik menyampaikan rencana pembelajaran pertemuan berikutnya.\n4. Murid membaca hamdalah dan do'a kafaratul majlis untuk menutup kegiatan pembelajaran.`,
    },
    asesmen: {
      awal: `Diagnostik awal: review materi sebelumnya dan tanya jawab singkat konsep prasyarat (${prasyarat || topic}).`,
      proses: hasPraktikum
        ? `Formatif 1: Penyelesaian aktivitas praktikum dan ${latihanArr.length} soal Latihan Mandiri uraian.`
        : `Formatif 1: Pengerjaan ${latihanArr.length} soal Latihan Mandiri uraian pada media PortalKimia dengan analisis AI Guru (Kriteria Rubrik: ketepatan konsep/rumus, kelengkapan langkah penalaran, dan ketepatan jawaban akhir).`,
      hasil: `Formatif 2: Skor ${evalCount} soal Evaluasi Pilihan Ganda (A–E) mandiri pada media PortalKimia (Kriteria Rubrik: ketuntasan menjawab benar sesuai indikator tujuan pembelajaran).`,
    },
    keislaman: {
      ref: faithRef,
      text: faithText,
    },
    fenomena,
    virtualLab,
    lkpd,
    kuis,
    _chapterOrder: chapterOrder,
  };
}

function buildLabItem(filePath) {
  const name = path.basename(filePath);
  const html = fs.readFileSync(filePath, 'utf8');
  const rawTitle = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || name.replace(/\.html$/i, '');
  const title = cleanText(
    rawTitle
      .replace(/&amp;/g, '&')
      .replace(/&bull;/g, '•')
      .replace(/&ndash;/g, '–')
      .replace(/&mdash;/g, '—')
      .replace(/\s*(?:[—•-]\s*)?(?:PortalKimia(?:\s*DeepDive)?|Standar PhET\s*\/\s*Labster|Edisi Standar PhET\s*\/\s*Labster)\s*$/i, '')
  );
  const slug = name
    .replace(/\.html$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const grade = inferLabGrade(name, title);
  const fase = grade === '10' ? 'Fase E' : grade === '11' || grade === '12' ? 'Fase F' : 'Umum';
  const topic = shortTopicFromTitle(
    title.replace(/^(?:Virtual Lab|Laboratorium Virtual)\s*:?\s*/i, ''),
    name
  );
  const features = inferLabFeatures(name, html);

  return {
    id: `lab-${slug}`,
    title,
    grade,
    fase,
    category: 'Praktikum Virtual',
    topic,
    format: 'HTML',
    file: name,
    url: `../media/${name}`,
    description: `Praktikum virtual interaktif PortalKimia untuk menyelidiki ${topic} melalui manipulasi variabel, pengamatan instrumen digital, dan pencatatan data eksperimen.`,
    digital: `Laboratorium Virtual PortalKimia: ${title}, dilengkapi kontrol instrumen eksperimen virtual dan visualisasi data hasil pengamatan.`,
    tujuan: `Murid mampu merancang percobaan virtual, memanipulasi variabel, mencatat dan menganalisis data hasil eksperimen ${topic}, serta menarik kesimpulan berbasis bukti.`,
    prasyarat: `Konsep dasar ${topic} dan prosedur penyelidikan ilmiah laboratorium.`,
    petaKonsep: '',
    materiInti: `Eksperimen Virtual: ${topic}. Fitur/panel utama lab: ${features}.`,
    contohSoal: '',
    latihanMandiri: '',
    kegiatan: {
      awal: `1. Pendidik mengondisikan kerapian kelas dan atribut sekolah murid.\n2. Murid berdoa bersama sebelum memulai pembelajaran.\n3. Pendidik memeriksa kehadiran murid, lalu murid menyiapkan perangkat digital untuk membuka ${title}.\n4. Murid menjawab pertanyaan diagnostik awal terkait konsep dasar ${topic}.\n5. Pendidik menyajikan masalah penyelidikan eksperimen dan mengajukan pertanyaan pemantik.\n6. Murid menyimak dan merenungkan pesan ayat/hadits yang telah ditentukan.\n7. Pendidik menyampaikan tujuan praktikum virtual dan alur pengambilan data.`,
      memahami: `1. Murid mengenali fungsi alat, instrumen ukur, serta variabel bebas, terikat, dan kontrol pada ${title}.\n2. Murid merumuskan hipotesis penyelidikan ${topic} secara berkelompok.`,
      mengaplikasi: `1. Murid menjalankan percobaan virtual dengan memvariasikan parameter instrumen sesuai fitur lab (${cleanText(features, 220)}).\n2. Murid mengamati perubahan respons sistem dan mencatat data hasil pengukuran ke dalam tabel pengamatan.`,
      merefleksi: `1. Murid menganalisis pola data percobaan untuk memverifikasi hipotesis dan menjawab pertanyaan analisis.\n2. Murid mempresentasikan simpulan berbasis bukti eksperimen serta merefleksikan keterkaitan konsep dengan aplikasi nyata.`,
      penutup: `1. Murid bersama pendidik merangkum temuan kunci praktikum ${topic}.\n2. Pendidik memberikan umpan balik atas ketepatan data dan kesimpulan kelompok.\n3. Pendidik menyampaikan rencana pembelajaran pertemuan berikutnya.\n4. Murid membaca hamdalah dan do'a kafaratul majlis untuk menutup kegiatan pembelajaran.`,
    },
    asesmen: {
      awal: `Diagnostik awal: tanya jawab singkat mengenai konsep prasyarat dan hipotesis awal ${topic}.`,
      proses: `Formatif 1: Kelengkapan tabel data pengamatan dan ketepatan manipulasi variabel pada ${title} (Kriteria Rubrik: kelengkapan variasi data, ketelitian pencatatan satuan/besaran, dan kesesuaian variabel).`,
      hasil: `Formatif 2: Analisis data dan penarikan kesimpulan ilmiah berbasis bukti eksperimen (Kriteria Rubrik: ketepatan analisis pola data, logika hubungan sebab-akibat, dan kesesuaian simpulan dengan hipotesis).`,
    },
    keislaman: {
      ref: '',
      text: '',
    },
    fenomena: '',
    virtualLab: `Praktikum Virtual Mandiri (${title}): ${features}`,
    lkpd: `Tabel pengamatan & analisis data eksperimen langsung pada ${title}.`,
    kuis: '',
  };
}

function main() {
  const jsonFiles = fs
    .readdirSync(DATA_DIR)
    .filter(f => f.endsWith('.media.json'))
    .sort();
  const labFiles = fs
    .readdirSync(MEDIA_DIR)
    .filter(f => /^Lab_.*\.html$/i.test(f))
    .sort();

  const mediaItems = jsonFiles.map(f => buildMediaItem(path.join(DATA_DIR, f)));
  const gradeRank = g => (g === '10' ? 1 : g === '11' ? 2 : g === '12' ? 3 : 4);
  mediaItems.sort((a, b) => {
    const g = gradeRank(a.grade) - gradeRank(b.grade);
    if (g !== 0) return g;
    const c = (a._chapterOrder || 99) - (b._chapterOrder || 99);
    if (c !== 0) return c;
    return a.title.localeCompare(b.title, 'id');
  });
  mediaItems.forEach(m => delete m._chapterOrder);

  const labItems = labFiles.map(f => buildLabItem(path.join(MEDIA_DIR, f)));
  labItems.sort((a, b) => {
    const g = gradeRank(a.grade) - gradeRank(b.grade);
    if (g !== 0) return g;
    return a.title.localeCompare(b.title, 'id');
  });

  const manifest = [...mediaItems, ...labItems];

  // Validate uniqueness & safe URLs
  const ids = new Set();
  for (const m of manifest) {
    if (!m.id || ids.has(m.id)) {
      throw new Error(`Duplicate or empty ID: ${m.id}`);
    }
    ids.add(m.id);
    if (!/^\.\.\/media\/[A-Za-z0-9_./-]+\.html(?:\?[A-Za-z0-9_=&%.+-]+)?$/.test(m.url) || m.url.slice(9).includes('..')) {
      throw new Error(`Unsafe URL: ${m.url}`);
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');

  // Update embedded DEFAULT_PORTALKIMIA_MEDIA inside index.html
  const html = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
  const startMarker = 'const DEFAULT_PORTALKIMIA_MEDIA = [';
  const endMarker = '\n    let portalMediaCatalog = [...DEFAULT_PORTALKIMIA_MEDIA];';
  const sIdx = html.indexOf(startMarker);
  const eIdx = html.indexOf(endMarker);
  if (sIdx < 0 || eIdx < 0 || eIdx <= sIdx) {
    throw new Error('Could not locate DEFAULT_PORTALKIMIA_MEDIA block in index.html');
  }
  const replacement = `const DEFAULT_PORTALKIMIA_MEDIA = ${JSON.stringify(manifest, null, 2)};\n`;
  const updatedHtml = html.slice(0, sIdx) + replacement + html.slice(eIdx);
  fs.writeFileSync(INDEX_HTML_PATH, updatedHtml, 'utf8');

  console.log(`PASS sync-portal-manifest.cjs: ${mediaItems.length} Media Pembelajaran (.media.json) + ${labItems.length} Praktikum Virtual (Lab_*.html) = ${manifest.length} item.`);
  console.log(`Manifest size: ${(fs.statSync(MANIFEST_PATH).size / 1024).toFixed(1)} KB`);
}

main();
