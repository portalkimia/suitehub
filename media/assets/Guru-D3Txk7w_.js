import{t as y,f as De}from"./gasApi-BnS2aExO.js";const $e=["Disetujui","Dikoreksi","Perlu tindak lanjut"],Ke=["SELESAI","MENUNGGU","GAGAL","COBA_LAGI","BELUM_DIANTREKAN"];function a(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Be(){const t=window;return Array.isArray(t.__pkFallbackMediaCatalog)?t.__pkFallbackMediaCatalog:[]}function xe(t){return String(t["ID Pengumpulan"]??"")}function Ge(t){if(t["Kelas JSON"])try{const l=JSON.parse(String(t["Kelas JSON"]));if(Array.isArray(l))return l.map(o=>String(o).trim()).filter(Boolean)}catch{}return String(t.Kelas??"").split(",").map(l=>l.trim()).filter(Boolean)}function Ae(t){if(t.classCodes&&typeof t.classCodes=="object")return t.classCodes;if(t["Kode Kelas JSON"])try{const l=JSON.parse(String(t["Kode Kelas JSON"]));if(l&&typeof l=="object")return l}catch{}return{}}function Fe(t){if(!t)return"";const l=new Date(t);if(Number.isNaN(l.getTime()))return"";const o=M=>String(M).padStart(2,"0");return`${l.getFullYear()}-${o(l.getMonth()+1)}-${o(l.getDate())}T${o(l.getHours())}:${o(l.getMinutes())}`}function Le(t){if(!t)return"-";const l=new Date(t);return Number.isNaN(l.getTime())?String(t):l.toLocaleString("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}function Te(t){return t==="SELESAI"?"status-ok":t==="GAGAL"||t==="COBA_LAGI"?"status-warn":"status-info"}function Oe(t){if(Array.isArray(t)){const l=t.map(o=>String(o??"").trim()).filter(Boolean);return l.length?l.join("; "):""}return String(t??"").trim()}function Ee(t){return Array.isArray(t)?t.filter(l=>l&&typeof l=="object"):t&&typeof t=="object"?Object.entries(t).map(([l,o])=>o&&typeof o=="object"?{id:l,...o}:{id:l,catatan:String(o??"")}):[]}function Ne(t,l){if(!t)return;const o=String(t.name||"").trim().toLowerCase(),M=String(t.nis||"").replace(/^'/,"").trim(),D=String(t.className||"").trim();return l.find(q=>{const J=String(q.taskId||"")===String(t.taskId||""),E=!D||String(q.className||"").trim()===D,F=!!M&&String(q.nis||"").replace(/^'/,"").trim()===M,te=!!o&&String(q.name||"").trim().toLowerCase()===o;return J&&E&&(F||te)})}function he(t){const l=[];t.skor!==void 0&&t.skor!==""&&l.push(`Skor AI: ${String(t.skor)}`),t.status&&l.push(String(t.status));const o=t.catatan||t.komentar||t.umpanBalik||"";return o&&l.push(String(o)),l.join(" - ")}function A(t,l){return t instanceof Error&&t.message?t.message:l}function He(t){let l="",o={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},M=[],D=[],q=!1,J=!1,E=!1,F="",te=new Set,w="results",U="practice",re="",le="",oe="",de="",ce="",ue="",K="",_="",ae=null,ve=!1;const ge=()=>o.media&&o.media.length?o.media:Be(),qe=()=>o.results.filter(c=>!(re&&c.className!==re||le&&String(c.taskId||"")!==le||oe&&c.aiStatus!==oe||de&&!`${c.name} ${c.nis} ${c.className} ${c.task}`.toLowerCase().includes(de))),x=(c,n="info")=>{const u=t.querySelector("#teacher-toast");u&&(u.textContent=c,u.className=`p-3 rounded-lg text-xs font-medium border border-hairline ${n==="ok"?"status-ok":n==="warn"?"status-warn":"status-info"}`)},X=async(c=!1)=>{if(q&&!c)return;const n=await y("taskData",l);M=Array.isArray(n)?n:[],q=!0},fe=async(c=!1)=>{if(J&&!c)return;const n=await y("studentData",l);D=Array.isArray(n)?n:[],J=!0},ke=async(c=!1)=>{if(!(E&&!c))try{const n=await De(!0),u=ge(),r=new Set;if(Array.isArray(n.learningOrder)){const i=new Set(n.learningOrder.map(g=>String(g)));u.forEach(g=>{i.has(g.id)||r.add(g.id)})}else n.hidden&&typeof n.hidden=="object"&&Object.entries(n.hidden).forEach(([i,g])=>{g&&r.add(i)});te=r,E=!0,F=""}catch(n){throw E=!1,F=`Gagal memuat pengaturan katalog (${A(n,"koneksi terputus")}). Penyimpanan dinonaktifkan agar pengaturan lama tidak tertimpa.`,n}},se=()=>{const c=t.querySelector("#results-tbody"),n=t.querySelector("#results-count");if(!c)return;const u=qe();if(n&&(n.textContent=`Menampilkan ${u.length} dari ${o.results.length} pengumpulan`),!u.length){c.innerHTML='<tr><td colspan="6" class="p-6 text-center text-xs text-muted">Tidak ada pengumpulan yang sesuai filter.</td></tr>';return}c.innerHTML=u.map(r=>`
      <tr data-sub-id="${a(r.id)}" class="cursor-pointer hover:bg-subtle/70 transition-colors">
        <td class="p-3 align-top">
          <div class="font-semibold text-ink">${a(r.name)}</div>
          <div class="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted">
            <span>${a(r.className)}</span>
            ${r.nis?`<span>NIS ${a(r.nis)}</span>`:""}
            ${r.identityConfirmed===!1?'<span class="px-1.5 py-0.5 rounded status-warn">Perlu verifikasi</span>':""}
          </div>
        </td>
        <td class="p-3 align-top">
          <div class="text-ink">${a(r.task)}</div>
          <div class="mt-0.5 font-mono text-[11px] text-muted">${a(Le(r.time))}${r.late?" - Terlambat":""}</div>
        </td>
        <td class="p-3 align-top text-right font-mono tabular-nums">${a(r.quiz===""||r.quiz===void 0?"-":r.quiz)}</td>
        <td class="p-3 align-top text-right font-mono tabular-nums">${a(r.aiScore===""||r.aiScore===void 0?"-":r.aiScore)}</td>
        <td class="p-3 align-top"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${Te(String(r.aiStatus||""))}">${a(r.aiStatus||"BELUM_DIANTREKAN")}</span></td>
        <td class="p-3 align-top">
          <div class="text-ink">${a(r.review||"Belum diperiksa")}</div>
          ${r.finalScore!==""&&r.finalScore!==void 0?`<div class="font-mono tabular-nums text-[11px] text-accent font-semibold">Nilai: ${a(r.finalScore)}</div>`:""}
        </td>
      </tr>`).join(""),c.querySelectorAll("tr[data-sub-id]").forEach(r=>r.addEventListener("click",()=>void Ce(String(r.dataset.subId||""))))},pe=()=>{const c=t.querySelector("#students-tbody");if(!c)return;const n=D.filter(u=>!(ce&&u.className!==ce||ue&&!`${u.name} ${u.nis} ${u.className}`.toLowerCase().includes(ue)));if(!n.length){c.innerHTML=`<tr><td colspan="5" class="p-6 text-center text-xs text-muted">${J?"Tidak ada siswa yang sesuai filter.":"Memuat daftar siswa..."}</td></tr>`;return}c.innerHTML=n.map(u=>`
      <tr>
        <td class="p-3 font-mono tabular-nums text-muted">${a(u.nis)}</td>
        <td class="p-3 font-medium text-ink">${a(u.name)}</td>
        <td class="p-3 font-mono text-muted">${a(u.className)}</td>
        <td class="p-3"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${u.active?"status-ok":"status-warn"}">${u.active?"Aktif":"Nonaktif"}</span></td>
        <td class="p-3 text-right">
          <button
            type="button"
            data-toggle-student="${a(u.id)}"
            data-next-active="${u.active?"false":"true"}"
            class="px-2.5 py-1 rounded-lg border border-hairline text-xs hover:border-accent"
          >${u.active?"Nonaktifkan":"Aktifkan"}</button>
        </td>
      </tr>`).join(""),c.querySelectorAll("[data-toggle-student]").forEach(u=>u.addEventListener("click",async()=>{const r=u,i=String(r.dataset.toggleStudent||""),g=r.dataset.nextActive==="true";r.disabled=!0;try{await y("setStudentActive",l,{id:i,active:g}),D=D.map(b=>b.id===i?{...b,active:g}:b),pe(),x(g?"Siswa diaktifkan.":"Siswa dinonaktifkan.","ok"),o=await y("dashboardFast",l)}catch(b){x(A(b,"Gagal memperbarui status siswa."),"warn"),r.disabled=!1}}))},ye=()=>{var V;const c=t.querySelector('[data-role="detail-tab-body"]');if(!c||!ae)return;const n=ae.answers||{},u=n.jawaban||n,r=u.isianLain||{},i=u.esai||{},g=u.lks||{},b=u.refleksi||{},j=Array.isArray(u.kuis)?u.kuis:[];let C=[],O=[];const H=(V=ae.analysis)==null?void 0:V["Detail Penilaian JSON"];if(typeof H=="string"&&H.trim())try{const h=JSON.parse(H);C=Ee(h.penilaianEsai),O=Ee(h.catatanLks)}catch{}const Y=(h,L)=>h.find($=>String($.id||$.item||$.kunci||"").toLowerCase()===L.toLowerCase());if(U==="practice"){const h=Object.entries(r);c.innerHTML=h.length?h.map(([L,$])=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
              <p class="font-mono text-[11px] text-muted">${a(L)}</p>
              <p class="mt-1 whitespace-pre-wrap text-ink">${a($)}</p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada isian latihan mandiri.</p>'}else if(U==="lkpd"){const h=Object.entries(g),L=Object.entries(i),$=new Set,P=new Set,Z=h.map(([e,s])=>{const d=Y(O,e);d&&(d.id||d.item||d.kunci)&&$.add(String(d.id||d.item||d.kunci).toLowerCase());const m=d?he(d):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">LKPD &middot; ${a(e)}</p>
              <p class="whitespace-pre-wrap text-ink">${a(s)}</p>
              ${m?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Catatan AI: ${a(m)}</p>`:""}
            </div>`}).join(""),Q=L.map(([e,s])=>{const d=Y(C,e);d&&(d.id||d.item||d.kunci)&&P.add(String(d.id||d.item||d.kunci).toLowerCase());const m=d?he(d):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">Esai &middot; ${a(e)}</p>
              <p class="whitespace-pre-wrap text-ink">${a(s)}</p>
              ${m?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Penilaian AI: ${a(m)}</p>`:""}
            </div>`}).join(""),W=[...O.filter(e=>!$.has(String(e.id||e.item||e.kunci||"").toLowerCase())),...C.filter(e=>!P.has(String(e.id||e.item||e.kunci||"").toLowerCase()))].map(e=>he(e)).filter(Boolean),ee=W.length?`<div class="p-3 rounded-lg border border-hairline bg-subtle space-y-1"><p class="font-mono text-[11px] text-muted uppercase">Catatan AI Tambahan</p>${W.map(e=>`<p class="text-xs text-ink">${a(e)}</p>`).join("")}</div>`:"";c.innerHTML=Z||Q||ee?`<div class="space-y-2.5">${Z}${Q}${ee}</div>`:'<p class="text-xs text-muted">Belum ada data LKPD atau esai analisis.</p>'}else if(U==="quiz")c.innerHTML=j.length?j.map((h,L)=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1">
              <div class="flex items-start justify-between gap-2">
                <p class="font-mono text-[11px] text-muted">Soal ${a(h.nomor??L+1)}</p>
                <span class="px-2 py-0.5 rounded font-mono text-[11px] ${h.benar?"status-ok":"status-warn"}">${h.benar?"Benar":"Salah"}</span>
              </div>
              <p class="text-sm text-ink">${a(h.pertanyaan||"-")}</p>
              <p class="text-xs text-muted">Jawaban siswa: <span class="font-medium text-ink">${a(h.jawaban||"-")}</span></p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada jawaban evaluasi pilihan ganda.</p>';else{const h=Object.entries(b),L=n.laporanTeks?String(n.laporanTeks):"";h.length?c.innerHTML=h.map(([$,P])=>`
          <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
            <p class="font-mono text-[11px] text-muted">${a($)}</p>
            <p class="mt-1 whitespace-pre-wrap text-ink">${a(P)}</p>
          </div>`).join(""):L?c.innerHTML=`<pre class="p-3 rounded-lg border border-hairline bg-canvas/50 text-xs whitespace-pre-wrap font-mono">${a(L)}</pre>`:c.innerHTML='<p class="text-xs text-muted">Belum ada refleksi siswa.</p>'}},me=()=>{const c=t.querySelector('[data-role="slide-over"]'),n=t.querySelector('[data-role="slide-backdrop"]');c==null||c.classList.add("hidden"),n==null||n.classList.add("hidden"),_="",ae=null},Se=()=>{t.innerHTML=`
      <div class="min-h-screen flex items-center justify-center p-6">
        <div class="w-full max-w-md p-8 rounded-xl bg-surface border border-hairline space-y-6">
          <div class="space-y-1.5">
            <p class="font-mono text-[11px] text-accent uppercase tracking-widest">PortalKimia &middot; Editorial Lab</p>
            <h1 class="font-serif text-3xl font-bold leading-tight text-ink">Ruang Guru &amp; Analisis AI</h1>
            <p class="text-sm text-muted leading-relaxed">Masuk untuk meninjau hasil belajar mandiri, miskonsepsi terdeteksi AI, manajemen tugas, daftar siswa, dan katalog media.</p>
          </div>
          <div class="space-y-3">
            <label for="teacher-password" class="block text-xs font-medium text-muted">Kata Sandi Guru</label>
            <input id="teacher-password" type="password" autocomplete="current-password" class="w-full px-3.5 py-2.5 rounded-lg border border-hairline bg-canvas text-sm focus:outline-none focus:border-accent" placeholder="Minimal 12 karakter" />
            <button id="btn-login" type="button" class="w-full py-2.5 rounded-lg bg-accent text-white text-sm font-semibold hover:opacity-95 transition-opacity">Masuk ke Ruang Guru</button>
          </div>
          <p id="teacher-msg" role="status" class="text-xs font-medium text-muted"></p>
        </div>
      </div>
    `;const c=t.querySelector("#teacher-password"),n=t.querySelector("#btn-login"),u=async()=>{const r=t.querySelector("#teacher-msg");r.textContent="Memeriksa kredensial...",n.disabled=!0;try{const i=await y("loginDashboard","",{password:c.value});l=i.token,o=i.dashboard||{results:[],tasks:[],classes:[],media:[]},M=Array.isArray(o.participants)?o.participants:[],D=Array.isArray(o.students)?o.students:[],q=!1,J=!1,E=!1,F="",w="results",N()}catch(i){r.textContent=A(i,"Gagal masuk."),n.disabled=!1}};n.addEventListener("click",()=>void u()),c.addEventListener("keydown",r=>{r.key==="Enter"&&u()})},je=()=>{const c=o.results.length,n=o.results.filter(b=>b.aiStatus==="SELESAI").length,u=o.results.filter(b=>b.review==="Belum diperiksa").length,r=o.results.map(b=>b.finalScore!==""&&b.finalScore!==void 0?Number(b.finalScore):Number(b.quiz)).filter(b=>Number.isFinite(b)),i=r.length?(r.reduce((b,j)=>b+j,0)/r.length).toFixed(1):"0.0",g={total:String(c),aiDone:String(n),unreviewed:String(u),avg:i};Object.entries(g).forEach(([b,j])=>{const C=t.querySelector(`[data-metric="${b}"]`);C&&(C.textContent=j)})},N=()=>{var j,C,O,H,Y,V,h,L,$,P,Z,Q,W,ee;const c=o.results.length,n=o.results.filter(e=>e.aiStatus==="SELESAI").length,u=o.results.filter(e=>e.review==="Belum diperiksa").length,r=o.results.map(e=>e.finalScore!==""&&e.finalScore!==void 0?Number(e.finalScore):Number(e.quiz)).filter(e=>Number.isFinite(e)),i=r.length?(r.reduce((e,s)=>e+s,0)/r.length).toFixed(1):"0.0",g=[["results","Hasil & Analisis AI"],["tasks","Tugas & Kode Kelas"],["students","Daftar Siswa"],["catalog","Katalog Media"]];t.innerHTML=`
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div class="flex items-center gap-5 min-w-0">
            <a href="./index.html" class="font-serif text-lg font-bold tracking-tight text-ink whitespace-nowrap">Ruang Guru</a>
            <nav aria-label="Menu Ruang Guru" class="hidden md:flex items-center gap-1 text-xs">
              ${g.map(([e,s])=>`<button type="button" data-tab="${e}" aria-current="${w===e?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${w===e?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${a(s)}</button>`).join("")}
            </nav>
          </div>
          <div class="flex items-center gap-2 text-xs shrink-0">
            <button id="theme-toggle" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Tema</button>
            <button id="btn-refresh" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline hover:border-accent">Segarkan</button>
            <button id="btn-logout" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Keluar</button>
          </div>
        </div>
        <nav aria-label="Menu Ruang Guru Mobile" class="md:hidden border-t border-hairline px-3 py-2 flex items-center gap-1.5 overflow-x-auto text-xs bg-surface">
          ${g.map(([e,s])=>`<button type="button" data-tab="${e}" aria-current="${w===e?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap shrink-0 ${w===e?"bg-accent text-white":"border border-hairline text-muted"}">${a(s)}</button>`).join("")}
        </nav>
      </header>
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <p id="teacher-toast" role="status" class="hidden"></p>
        <div data-role="tab-content" class="space-y-5"></div>
      </main>
      <div data-role="slide-backdrop" class="hidden fixed inset-0 z-30 bg-black/25"></div>
      <aside data-role="slide-over" role="dialog" aria-modal="true" aria-label="Detail Analisis Siswa" class="hidden fixed inset-y-0 right-0 z-40 w-full max-w-xl bg-surface border-l border-hairline shadow-2xl flex flex-col"></aside>
    `;const b=t.querySelector('[data-role="tab-content"]');if(w==="results")b.innerHTML=`
        <section class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Ringkasan Metrik">
          ${[["total","Total Pengumpulan",c,"text-ink"],["aiDone","Analisis AI Selesai",n,"text-accent"],["unreviewed","Belum Diperiksa",u,"text-amberlab"],["avg","Rata-rata Skor",i,"text-ink"]].map(([e,s,d,m])=>`
            <div class="p-4 rounded-xl bg-surface border border-hairline">
              <p class="text-xs text-muted">${a(s)}</p>
              <p data-metric="${e}" class="mt-1 font-mono tabular-nums text-2xl font-bold ${m}">${a(d)}</p>
            </div>`).join("")}
        </section>
        <section class="flex flex-wrap items-center gap-2 text-xs" aria-label="Filter Hasil">
          <select id="filter-class" aria-label="Filter Kelas" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Kelas</option>
            ${o.classes.map(e=>`<option value="${a(e)}" ${re===e?"selected":""}>${a(e)}</option>`).join("")}
          </select>
          <select id="filter-task" aria-label="Filter Tugas" class="px-3 py-2 rounded-lg border border-hairline bg-surface max-w-[220px]">
            <option value="">Semua Tugas</option>
            ${o.tasks.map(e=>{const s=xe(e),d=String(e.Judul||e.title||s);return`<option value="${a(s)}" ${le===s?"selected":""}>${a(d)}</option>`}).join("")}
          </select>
          <select id="filter-status" aria-label="Filter Status AI" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Status AI</option>
            ${Ke.map(e=>`<option value="${e}" ${oe===e?"selected":""}>${e}</option>`).join("")}
          </select>
          <input id="filter-search" type="search" value="${a(de)}" placeholder="Cari nama siswa, NIS, atau tugas..." class="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-hairline bg-surface" />
        </section>
        <p id="results-count" class="font-mono text-[11px] text-muted tabular-nums"></p>
        <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
          <table class="w-full text-left text-xs">
            <thead class="bg-subtle border-b border-hairline font-mono text-[11px] text-muted uppercase">
              <tr>
                <th class="p-3">Siswa &amp; Kelas</th>
                <th class="p-3">Tugas / Materi</th>
                <th class="p-3 text-right">Kuis</th>
                <th class="p-3 text-right">AI</th>
                <th class="p-3">Status AI</th>
                <th class="p-3">Review</th>
              </tr>
            </thead>
            <tbody id="results-tbody" class="divide-y divide-hairline"></tbody>
          </table>
        </div>
      `,se();else if(w==="tasks"){const e=ge(),s=K?o.tasks.find(f=>xe(f)===K):void 0,d=s?Ge(s):[],m=s?Ae(s):{},T=Object.entries(m).map(([f,I])=>`${f}=${I}`).join(`
`),R=s?String(s["ID Media"]||s.mediaId||""):"",B=s?s.Terbuka===!0:!0,ne=s?s["Izinkan Terlambat"]===!0:!1;b.innerHTML=`
        <section class="p-5 rounded-xl bg-surface border border-hairline space-y-4">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-serif text-xl font-bold text-ink">${s?"Ubah Tugas":"Buat Tugas Baru"}</h2>
              <p class="text-xs text-muted">Pilih media, kelas aktif, dan opsional kode kelas khusus (6-24 karakter A-Z, 0-9, -, _).</p>
            </div>
            ${s?'<button id="btn-cancel-edit-task" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted">Batal Ubah</button>':""}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="space-y-1">
              <label for="task-title" class="block font-medium text-muted">Judul Tugas</label>
              <input id="task-title" type="text" value="${a((s==null?void 0:s.Judul)||(s==null?void 0:s.title)||"")}" placeholder="Contoh: Evaluasi Konsep Mol X-1" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm" />
            </div>
            <div class="space-y-1">
              <label for="task-media" class="block font-medium text-muted">Media Pembelajaran</label>
              <select id="task-media" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm">
                <option value="">Pilih media...</option>
                ${e.map(f=>`<option value="${a(f.id)}" ${R===f.id?"selected":""}>${a(f.title)}</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label for="task-classes" class="block font-medium text-muted">Kelas (pisahkan dengan koma)</label>
              <input id="task-classes" type="text" value="${a(d.join(", "))}" placeholder="X-1, X-2" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
              ${o.classes.length?`<div class="flex flex-wrap gap-1 pt-1">${o.classes.map(f=>`<button type="button" data-pick-class="${a(f)}" class="px-2 py-0.5 rounded border border-hairline bg-subtle font-mono text-[11px] hover:border-accent">+ ${a(f)}</button>`).join("")}</div>`:""}
            </div>
            <div class="space-y-1">
              <label for="task-due" class="block font-medium text-muted">Tenggat (opsional)</label>
              <input id="task-due" type="datetime-local" value="${a(Fe(s==null?void 0:s.Tenggat))}" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
            </div>
            <div class="space-y-1 md:col-span-2">
              <label for="task-custom-codes" class="block font-medium text-muted">Kode Kelas Khusus (opsional, format per baris: Kelas=KODE)</label>
              <textarea id="task-custom-codes" rows="2" placeholder="Kosongkan untuk dibuat otomatis" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono text-xs">${a(T)}</textarea>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex flex-wrap gap-4 text-xs">
              <label class="inline-flex items-center gap-2"><input id="task-open" type="checkbox" ${B?"checked":""} class="accent-[#0F5C59]" /><span>Tugas terbuka</span></label>
              <label class="inline-flex items-center gap-2"><input id="task-allow-late" type="checkbox" ${ne?"checked":""} class="accent-[#0F5C59]" /><span>Izinkan terlambat</span></label>
            </div>
            <button id="btn-save-task" type="button" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">${s?"Perbarui Tugas":"Simpan Tugas"}</button>
          </div>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Daftar Tugas">
          ${o.tasks.length?o.tasks.map(f=>{const I=xe(f),G=Ae(f),p=f.Status==="NONAKTIF",k=M.filter(v=>String(v.taskId)===I),S=k.filter(v=>v.submitted).length;return`
                  <article class="p-5 rounded-xl bg-surface border border-hairline flex flex-col justify-between gap-4">
                    <div class="space-y-2.5">
                      <div class="flex items-start justify-between gap-2">
                        <h3 class="font-serif text-lg font-bold leading-snug text-ink">${a(f.Judul||f.title||"Tugas")}</h3>
                        <span class="px-2 py-0.5 rounded font-mono text-[10px] shrink-0 ${p?"status-warn":"status-ok"}">${p?"NONAKTIF":"AKTIF"}</span>
                      </div>
                      <p class="font-mono text-[11px] text-muted">${a(f["ID Media"]||f.mediaId||"-")}</p>
                      <div class="flex flex-wrap gap-3 text-xs font-mono tabular-nums text-muted">
                        <span>Pengumpulan: ${a(f.submissionCount??0)}</span>
                        ${q?`<span>Peserta: ${S}/${k.length}</span>`:""}
                      </div>
                      ${f.Tenggat?`<p class="text-[11px] font-mono text-muted">Tenggat: ${a(Le(f.Tenggat))}</p>`:""}
                      <div class="space-y-1.5 pt-1">
                        ${Object.entries(G).map(([v,z])=>`
                          <div class="flex items-center justify-between gap-2 text-xs px-2.5 py-1.5 rounded bg-subtle font-mono">
                            <span class="truncate">${a(v)}: ${a(z)}</span>
                            <button type="button" data-copy-code="${a(z)}" class="text-accent hover:underline shrink-0">Salin</button>
                          </div>`).join("")||'<p class="text-xs text-muted">Belum ada kode kelas.</p>'}
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-2 pt-3 border-t border-hairline text-xs">
                      <button type="button" data-edit-task="${a(I)}" class="px-2.5 py-1 rounded-lg border border-hairline hover:border-accent">Ubah</button>
                      ${p?"":`<button type="button" data-archive-task="${a(I)}" class="px-2.5 py-1 rounded-lg border border-hairline text-amberlab hover:border-amberlab">Arsipkan</button>`}
                      <button type="button" data-delete-task="${a(I)}" class="px-2.5 py-1 rounded-lg border border-hairline text-muted hover:text-ink">Hapus</button>
                    </div>
                  </article>`}).join(""):'<p class="text-sm text-muted col-span-full">Belum ada tugas. Buat tugas baru di formulir di atas.</p>'}
        </section>
      `}else if(w==="students"){const e=Array.from(new Set([...o.classes,...D.map(s=>s.className)].filter(Boolean))).sort();b.innerHTML=`
        <section class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <div>
            <h2 class="font-serif text-xl font-bold text-ink">Impor Daftar Siswa</h2>
            <p class="text-xs text-muted">Satu siswa per baris dengan pemisah garis tegak: <span class="font-mono">Kelas|NIS|Nama</span>. Data dengan Kelas dan NIS yang sama akan diperbarui.</p>
          </div>
          <textarea id="students-bulk" rows="5" class="w-full p-3 rounded-lg border border-hairline bg-canvas font-mono text-xs" placeholder="X-1|001|Aisyah Putri&#10;X-1|002|Budi Santoso"></textarea>
          <button id="btn-save-students" type="button" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Simpan Daftar Siswa</button>
        </section>
        <section class="space-y-3">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <select id="student-filter-class" aria-label="Filter Kelas Siswa" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
              <option value="">Semua Kelas</option>
              ${e.map(s=>`<option value="${a(s)}" ${ce===s?"selected":""}>${a(s)}</option>`).join("")}
            </select>
            <input id="student-search" type="search" value="${a(ue)}" placeholder="Cari nama atau NIS siswa..." class="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-hairline bg-surface" />
          </div>
          <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
            <table class="w-full text-left text-xs">
              <thead class="bg-subtle border-b border-hairline font-mono text-[11px] text-muted uppercase">
                <tr>
                  <th class="p-3">NIS</th>
                  <th class="p-3">Nama Siswa</th>
                  <th class="p-3">Kelas</th>
                  <th class="p-3">Status</th>
                  <th class="p-3 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody id="students-tbody" class="divide-y divide-hairline"></tbody>
            </table>
          </div>
        </section>
      `,pe()}else{const e=ge();b.innerHTML=`
        <section class="p-5 rounded-xl bg-surface border border-hairline space-y-4">
          <div>
            <h2 class="font-serif text-xl font-bold text-ink">Katalog Media</h2>
            <p class="text-xs text-muted">Atur media yang tampil dalam urutan katalog pembelajaran (<span class="font-mono">learningOrder</span>).</p>
          </div>
          <div class="divide-y divide-hairline">
            ${e.length?e.map(s=>`
                  <label class="py-2.5 flex items-center justify-between gap-4 text-sm cursor-pointer">
                    <span class="min-w-0">
                      <span class="block text-ink font-medium truncate">${a(s.title)}</span>
                      <span class="block font-mono text-[11px] text-muted truncate">${a(s.id)}</span>
                    </span>
                    <input type="checkbox" ${te.has(s.id)?"":"checked"} data-catalog-id="${a(s.id)}" class="accent-[#0F5C59] shrink-0" />
                  </label>`).join(""):'<p class="py-4 text-xs text-muted">Belum ada media pada katalog aktif.</p>'}
          </div>
          ${F?`<p data-role="catalog-settings-note" role="alert" class="text-xs font-medium text-amberlab">${a(F)}</p>`:E?"":'<p data-role="catalog-settings-note" class="text-xs text-muted">Memuat pengaturan katalog saat ini sebelum penyimpanan diaktifkan...</p>'}
          <button id="btn-save-catalog" type="button" ${E?"":"disabled"} class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed">Simpan Pengaturan Katalog</button>
        </section>
      `}t.querySelectorAll("[data-tab]").forEach(e=>e.addEventListener("click",()=>{const s=e.dataset.tab;s&&(w=s,N(),s==="tasks"&&!q&&X().then(()=>{w==="tasks"&&N()}).catch(d=>x(A(d,"Gagal memuat peserta tugas."),"warn")),s==="students"&&!J&&fe().then(()=>{w==="students"&&N()}).catch(d=>x(A(d,"Gagal memuat daftar siswa."),"warn")),s==="catalog"&&!E&&ke().then(()=>{w==="catalog"&&N()}).catch(d=>{x(A(d,"Gagal memuat pengaturan katalog."),"warn"),w==="catalog"&&N()}))})),(j=t.querySelector("#theme-toggle"))==null||j.addEventListener("click",()=>{const e=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",e?"dark":"light")}catch{}}),(C=t.querySelector("#btn-refresh"))==null||C.addEventListener("click",async()=>{try{o=await y("dashboardFast",l),w==="tasks"&&await X(!0),w==="students"&&await fe(!0),w==="catalog"&&await ke(!0),N(),x("Data diperbarui.","ok")}catch(e){x(A(e,"Gagal menyegarkan data."),"warn")}}),(O=t.querySelector("#btn-logout"))==null||O.addEventListener("click",async()=>{await y("logout",l).catch(()=>{}),l="",o={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},M=[],D=[],q=!1,J=!1,E=!1,F="",te=new Set,re="",le="",oe="",de="",ce="",ue="",K="",_="",ae=null,Se()}),(H=t.querySelector("#filter-class"))==null||H.addEventListener("change",e=>{re=e.target.value,se()}),(Y=t.querySelector("#filter-task"))==null||Y.addEventListener("change",e=>{le=e.target.value,se()}),(V=t.querySelector("#filter-status"))==null||V.addEventListener("change",e=>{oe=e.target.value,se()}),(h=t.querySelector("#filter-search"))==null||h.addEventListener("input",e=>{de=e.target.value.trim().toLowerCase(),se()}),(L=t.querySelector("#student-filter-class"))==null||L.addEventListener("change",e=>{ce=e.target.value,pe()}),($=t.querySelector("#student-search"))==null||$.addEventListener("input",e=>{ue=e.target.value.trim().toLowerCase(),pe()}),t.querySelectorAll("[data-pick-class]").forEach(e=>e.addEventListener("click",()=>{const s=String(e.dataset.pickClass||""),d=t.querySelector("#task-classes");if(!d||!s)return;const m=d.value.split(",").map(T=>T.trim()).filter(Boolean);m.includes(s)||m.push(s),d.value=m.join(", ")})),(P=t.querySelector("#btn-cancel-edit-task"))==null||P.addEventListener("click",()=>{K="",N()}),(Z=t.querySelector("#btn-save-task"))==null||Z.addEventListener("click",async e=>{const s=e.currentTarget,d=t.querySelector("#task-title").value.trim(),m=t.querySelector("#task-media").value.trim(),T=t.querySelector("#task-classes").value.split(",").map(p=>p.trim()).filter(Boolean),R=t.querySelector("#task-due").value.trim(),B=t.querySelector("#task-open").checked,ne=t.querySelector("#task-allow-late").checked,f=t.querySelector("#task-custom-codes").value.trim(),I={};f&&f.split(/\r?\n/).forEach(p=>{const k=p.indexOf("=");if(k>0){const S=p.slice(0,k).trim(),v=p.slice(k+1).trim().toUpperCase();S&&v&&(I[S]=v)}});const G={title:d,mediaId:m,classes:T,open:B,allowLate:ne};if(K&&(G.id=K),Object.keys(I).length&&(G.classCodes=I),R){const p=new Date(R);G.due=Number.isNaN(p.getTime())?"":p.toISOString()}else G.due="";s.disabled=!0;try{await y("saveTask",l,{task:G}),K="",o=await y("dashboardFast",l),await X(!0),N(),x("Tugas berhasil disimpan.","ok")}catch(p){x(A(p,"Gagal menyimpan tugas."),"warn"),s.disabled=!1}}),t.querySelectorAll("[data-edit-task]").forEach(e=>e.addEventListener("click",()=>{K=String(e.dataset.editTask||""),N()})),t.querySelectorAll("[data-archive-task]").forEach(e=>e.addEventListener("click",async()=>{const s=e,d=String(s.dataset.archiveTask||"");s.disabled=!0;try{await y("archiveTask",l,{id:d}),o=await y("dashboardFast",l),N(),x("Tugas diarsipkan.","ok")}catch(m){x(A(m,"Gagal mengarsipkan tugas."),"warn"),s.disabled=!1}})),t.querySelectorAll("[data-delete-task]").forEach(e=>e.addEventListener("click",async()=>{if(!window.confirm("Hapus tugas ini secara permanen?"))return;const s=e,d=String(s.dataset.deleteTask||"");s.disabled=!0;try{await y("deleteTask",l,{id:d}),K===d&&(K=""),o=await y("dashboardFast",l),await X(!0),N(),x("Tugas dihapus.","ok")}catch(m){x(A(m,"Gagal menghapus tugas."),"warn"),s.disabled=!1}})),t.querySelectorAll("[data-copy-code]").forEach(e=>e.addEventListener("click",()=>{var d;const s=String(e.dataset.copyCode||"");(d=navigator.clipboard)==null||d.writeText(s).catch(()=>{}),x(`Kode kelas ${s} disalin.`,"ok")})),(Q=t.querySelector("#btn-save-students"))==null||Q.addEventListener("click",async e=>{const s=e.currentTarget,d=t.querySelector("#students-bulk").value;s.disabled=!0;try{const m=await y("saveStudents",l,{students:d});await fe(!0),o=await y("dashboardFast",l),N(),x(`Daftar siswa tersimpan (${(m==null?void 0:m.saved)??0} baris).`,"ok")}catch(m){x(A(m,"Gagal menyimpan daftar siswa."),"warn"),s.disabled=!1}}),(W=t.querySelector("#btn-save-catalog"))==null||W.addEventListener("click",async e=>{if(!E)return;const s=e.currentTarget,d=[],m=new Set;t.querySelectorAll("[data-catalog-id]").forEach(T=>{const R=T,B=R.dataset.catalogId||"";B&&(R.checked?d.push(B):m.add(B))}),s.disabled=!0;try{await y("saveCatalogSettings",l,{changes:{learningOrder:d}}),te=m,E=!0,F="",x("Pengaturan katalog tersimpan.","ok")}catch(T){x(A(T,"Gagal menyimpan pengaturan katalog."),"warn")}finally{s.disabled=!E}}),(ee=t.querySelector('[data-role="slide-backdrop"]'))==null||ee.addEventListener("click",me),ve||(ve=!0,document.addEventListener("keydown",e=>{e.key==="Escape"&&_&&me()}))},Ce=async c=>{var B,ne,f,I,G;if(!c)return;_=c,U="practice";const n=t.querySelector('[data-role="slide-over"]'),u=t.querySelector('[data-role="slide-backdrop"]');if(!n)return;n.classList.remove("hidden"),u==null||u.classList.remove("hidden"),n.innerHTML='<div class="p-6 text-sm text-muted">Memuat detail &amp; analisis AI...</div>';let r;try{r=await y("detail",l,{id:c})}catch(p){n.innerHTML=`
        <div class="p-5 border-b border-hairline flex items-center justify-between">
          <h2 class="font-serif text-xl font-bold">Detail Analisis Siswa</h2>
          <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded border border-hairline text-xs">Tutup</button>
        </div>
        <div class="p-6"><p class="p-3 rounded-lg status-warn text-xs">${a(A(p,"Gagal memuat detail pengumpulan."))}</p></div>
      `,(B=n.querySelector("#btn-close-pane"))==null||B.addEventListener("click",me);return}if(_!==c)return;ae=r;const i=o.results.find(p=>p.id===c),g=r.analysis||{},b=r.review||{},j=String(g["Status AI"]||(i==null?void 0:i.aiStatus)||"BELUM_DIANTREKAN"),C=g["Skor Rekomendasi AI"]??(i==null?void 0:i.aiScore)??"",O=g["Kelengkapan LKS (%)"]??"",H=String(g["Model AI"]||(i==null?void 0:i.model)||""),Y=String(g["Ringkasan AI"]??r.summary??(i==null?void 0:i.summary)??"-"),V=Oe(g.Miskonsepsi??r.misconception??(i==null?void 0:i.misconception)),h=String(g["Umpan Balik Siswa"]??""),L=String(g["Saran Guru"]??r.teacherAdvice??"-"),$=String(g["Pesan Error"]??(i==null?void 0:i.error)??""),P=String(b.Status||($e.includes(i==null?void 0:i.review)?i==null?void 0:i.review:"Disetujui")),Z=b["Nilai Akhir"]!==void 0&&b["Nilai Akhir"]!==""?String(b["Nilai Akhir"]):(i==null?void 0:i.finalScore)!==void 0?String(i.finalScore):"",Q=String(b["Catatan Guru"]??""),W=String(r.name||(i==null?void 0:i.name)||"Siswa"),ee=String(r.className||(i==null?void 0:i.className)||""),e=String((i==null?void 0:i.nis)||""),s=(i==null?void 0:i.identityConfirmed)===!1,d=[["practice","Latihan Mandiri"],["lkpd","LKPD & Esai"],["quiz","Evaluasi PG"],["reflection","Refleksi"]];n.innerHTML=`
      <div class="p-5 border-b border-hairline flex items-start justify-between gap-3 shrink-0">
        <div class="min-w-0">
          <p class="font-mono text-[11px] text-muted truncate">${a(ee)}${e?` - NIS ${a(e)}`:""} - ${a(r.media||(i==null?void 0:i.media)||"")}</p>
          <h2 class="font-serif text-xl font-bold text-ink truncate">${a(W)}</h2>
        </div>
        <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded-lg border border-hairline text-xs shrink-0 hover:border-accent">Tutup</button>
      </div>
      <div class="p-5 flex-1 overflow-y-auto space-y-5 text-sm">
        <section class="p-4 rounded-xl bg-subtle border border-hairline space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span class="px-2 py-0.5 rounded ${Te(j)}">${a(j)}</span>
            <div class="flex flex-wrap gap-3 text-muted tabular-nums">
              ${C!==""?`<span>Skor AI: <strong class="text-ink">${a(C)}</strong></span>`:""}
              ${O!==""?`<span>LKS: <strong class="text-ink">${a(O)}%</strong></span>`:""}
              ${H?`<span>${a(H)}</span>`:""}
            </div>
          </div>
          <p class="text-ink leading-relaxed">${a(Y)}</p>
          <p class="p-2.5 rounded-lg ${V?"status-warn":"status-ok"} text-xs font-medium">Miskonsepsi: ${a(V||"Tidak terdeteksi")}</p>
          ${h?`<p class="text-xs text-ink"><span class="font-mono text-muted">Umpan Balik Siswa:</span> ${a(h)}</p>`:""}
          <p class="text-xs text-muted"><span class="font-mono">Saran Guru:</span> ${a(L)}</p>
          ${$?`<p class="p-2 rounded status-warn text-xs font-mono">${a($)}</p>`:""}
        </section>

        <section class="space-y-3">
          <div class="flex items-center gap-1.5 overflow-x-auto border-b border-hairline pb-2 text-xs" role="tablist">
            ${d.map(([p,k])=>`<button type="button" role="tab" aria-selected="${U===p?"true":"false"}" data-detail-tab="${p}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${U===p?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${a(k)}</button>`).join("")}
          </div>
          <div data-role="detail-tab-body" class="space-y-2.5"></div>
        </section>
      </div>
      <div class="p-4 border-t border-hairline bg-surface space-y-3 shrink-0">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <select id="review-status" aria-label="Status Pemeriksaan" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm">
            ${$e.map(p=>`<option value="${p}" ${P===p?"selected":""}>${p}</option>`).join("")}
          </select>
          <input id="review-score" type="number" min="0" max="100" value="${a(Z)}" placeholder="Nilai Akhir (0-100)" aria-label="Nilai Akhir" class="px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono tabular-nums text-sm" />
          <input id="review-note" type="text" value="${a(Q)}" placeholder="Catatan guru" aria-label="Catatan Guru" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm" />
        </div>
        <div class="space-y-2 text-xs">
          <label class="inline-flex items-center gap-2 text-muted">
            <input id="review-confirm-identity" type="checkbox" class="accent-[#0F5C59]" />
            <span>Konfirmasi identitas siswa${s?" (disarankan)":""}</span>
          </label>
          <div id="review-identity-fields" class="hidden grid grid-cols-2 gap-2">
            <input id="review-student-name" type="text" value="${a(W)}" placeholder="Nama terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas text-xs" />
            <input id="review-student-nis" type="text" value="${a(e)}" placeholder="NIS terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas font-mono text-xs" />
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" id="btn-save-review" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Simpan Review</button>
          <button type="button" id="btn-reopen" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Buka Revisi 1x</button>
          <button type="button" id="btn-retry-ai" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Ulang Analisis AI</button>
        </div>
        <p id="review-feedback" role="status" class="hidden text-xs font-medium px-2.5 py-1.5 rounded-lg"></p>
      </div>
    `;const m=(p,k="ok")=>{const S=n.querySelector("#review-feedback");S&&(S.textContent=p,S.className=`text-xs font-medium px-2.5 py-1.5 rounded-lg ${k==="ok"?"status-ok":k==="warn"?"status-warn":"status-info"}`)};ye(),(ne=n.querySelector("#btn-close-pane"))==null||ne.addEventListener("click",me),n.querySelectorAll("[data-detail-tab]").forEach(p=>p.addEventListener("click",()=>{U=p.dataset.detailTab,n.querySelectorAll("[data-detail-tab]").forEach(k=>{const S=k,v=S.dataset.detailTab===U;S.setAttribute("aria-selected",v?"true":"false"),S.className=`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${v?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}`}),ye()}));const T=n.querySelector("#review-confirm-identity"),R=n.querySelector("#review-identity-fields");T.addEventListener("change",()=>{R.classList.toggle("hidden",!T.checked)}),(f=n.querySelector("#btn-save-review"))==null||f.addEventListener("click",async p=>{const k=p.currentTarget,S=n.querySelector("#review-status").value,v=n.querySelector("#review-score").value.trim(),z=v===""?"":Number(v),ie=n.querySelector("#review-note").value,be={id:_,status:S,score:z,note:ie};T.checked&&(be.identityConfirmed=!0,be.studentName=n.querySelector("#review-student-name").value.trim(),be.nis=n.querySelector("#review-student-nis").value.trim()),k.disabled=!0;try{await y("review",l,be),o=await y("dashboardFast",l),T.checked&&await X(!0),je(),se(),m("Review guru tersimpan.","ok"),x("Review guru tersimpan.","ok")}catch(Me){const we=A(Me,"Gagal menyimpan review guru.");m(we,"warn"),x(we,"warn")}finally{k.disabled=!1}}),(I=n.querySelector("#btn-reopen"))==null||I.addEventListener("click",async p=>{const k=p.currentTarget;k.disabled=!0;try{const S=q;await X();const v=o.results.find(ie=>ie.id===_)||i;let z=Ne(v,M);if(!z&&S&&(await X(!0),z=Ne(v,M)),!z){const ie="Peserta tugas tidak ditemukan untuk pengumpulan ini.";m(ie,"warn"),x(ie,"warn");return}await y("reopen",l,{id:z.id}),await X(!0),m("Izin revisi 1x dibuka.","ok"),x("Izin revisi 1x dibuka.","ok")}catch(S){const v=A(S,"Gagal membuka izin revisi.");m(v,"warn"),x(v,"warn")}finally{k.disabled=!1}}),(G=n.querySelector("#btn-retry-ai"))==null||G.addEventListener("click",async p=>{const k=p.currentTarget;k.disabled=!0;try{await y("retryAI",l,{id:_}),m("Analisis AI diantrekan ulang.","ok"),x("Analisis AI diantrekan ulang.","ok")}catch(S){const v=A(S,"Gagal mengantrekan ulang analisis AI.");m(v,"warn"),x(v,"warn")}finally{k.disabled=!1}})};Se()}const Ie=document.getElementById("teacher-app");if(Ie){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}He(Ie)}
