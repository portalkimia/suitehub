import{t as j,g as Ee,S as Oe,a as Ve,G as We,b as Ze,c as Ye,f as Qe,d as et}from"./curriculum-CfeYvAMF.js";const Be=["Disetujui","Dikoreksi","Perlu tindak lanjut"],tt=["SELESAI","MENUNGGU","GAGAL","COBA_LAGI","BELUM_DIANTREKAN"];function s(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function at(){const t=window;return Array.isArray(t.__pkFallbackMediaCatalog)?t.__pkFallbackMediaCatalog:[]}function Ie(t){return String(t["ID Pengumpulan"]??"")}function st(t){if(t["Kelas JSON"])try{const d=JSON.parse(String(t["Kelas JSON"]));if(Array.isArray(d))return d.map(p=>String(p).trim()).filter(Boolean)}catch{}return String(t.Kelas??"").split(",").map(d=>d.trim()).filter(Boolean)}function Pe(t){if(t.classCodes&&typeof t.classCodes=="object")return t.classCodes;if(t["Kode Kelas JSON"])try{const d=JSON.parse(String(t["Kode Kelas JSON"]));if(d&&typeof d=="object")return d}catch{}return{}}function nt(t){if(!t)return"";const d=new Date(t);if(Number.isNaN(d.getTime()))return"";const p=U=>String(U).padStart(2,"0");return`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`}function Fe(t){if(!t)return"-";const d=new Date(t);return Number.isNaN(d.getTime())?String(t):d.toLocaleString("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}function Ge(t){return t==="SELESAI"?"status-ok":t==="GAGAL"||t==="COBA_LAGI"?"status-warn":"status-info"}function rt(t){if(Array.isArray(t)){const d=t.map(p=>String(p??"").trim()).filter(Boolean);return d.length?d.join("; "):""}return String(t??"").trim()}function He(t){return Array.isArray(t)?t.filter(d=>d&&typeof d=="object"):t&&typeof t=="object"?Object.entries(t).map(([d,p])=>p&&typeof p=="object"?{id:d,...p}:{id:d,catatan:String(p??"")}):[]}function Re(t,d){if(!t)return;const p=String(t.name||"").trim().toLowerCase(),U=String(t.nis||"").replace(/^'/,"").trim(),J=String(t.className||"").trim();return d.find(R=>{const Q=String(R.taskId||"")===String(t.taskId||""),A=!J||String(R.className||"").trim()===J,W=!!U&&String(R.nis||"").replace(/^'/,"").trim()===U,N=!!p&&String(R.name||"").trim().toLowerCase()===p;return Q&&A&&(W||N)})}function Ne(t){const d=[];t.skor!==void 0&&t.skor!==""&&d.push(`Skor AI: ${String(t.skor)}`),t.status&&d.push(String(t.status));const p=t.catatan||t.komentar||t.umpanBalik||"";return p&&d.push(String(p)),d.join(" - ")}function D(t,d){return t instanceof Error&&t.message?t.message:d}function it(t){let d="",p={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},U=[],J=[],R=!1,Q=!1,A=!1,W="",N={},Z=[],oe=new Set,_=[],B=[],de=!1,ce=new Set,P="results",ee="practice",me="",ge="",fe="",xe="",he="",ye="",X="",te="",ue=null,Ce=!1;const je=()=>p.media&&p.media.length?p.media:at(),ze=()=>p.results.filter(o=>!(me&&o.className!==me||ge&&String(o.taskId||"")!==ge||fe&&o.aiStatus!==fe||xe&&!`${o.name} ${o.nis} ${o.className} ${o.task}`.toLowerCase().includes(xe))),S=(o,r="info")=>{const b=t.querySelector("#teacher-toast");b&&(b.textContent=o,b.className=`p-3 rounded-lg text-xs font-medium border border-hairline ${r==="ok"?"status-ok":r==="warn"?"status-warn":"status-info"}`)},ae=async(o=!1)=>{if(R&&!o)return;const r=await j("taskData",d);U=Array.isArray(r)?r:[],R=!0},Te=async(o=!1)=>{if(Q&&!o)return;const r=await j("studentData",d);J=Array.isArray(r)?r:[],Q=!0},Se=o=>o.id||o.mediaId||"",qe=o=>o.length>0?o:je().map(r=>({id:r.id,mediaId:r.id,title:r.title,subject:"Kimia",grade:"",topic:"",format:"JSON",url:"",description:"",date:"",folderId:""})),we=()=>{const o={...N,learningOrder:_.length?_:N.learningOrder,chapterOrder:B.length?B:N.chapterOrder},r=Ze(Z,o),b=Ye(r,o),l=new Set(Oe.map(k=>k.id)),i=Ee(o,Z).filter(k=>!l.has(k.id)),w=new Map((o.chapterOrder||[]).map((k,C)=>[k,C])),y={10:{label:"Kelas 10",phase:"Fase E"},11:{label:"Kelas 11",phase:"Fase F"},12:{label:"Kelas 12",phase:"Fase F"},umum:{label:"Lintas Kelas",phase:"Pengayaan"}};for(const k of i){let C=b.find(F=>F.gradeKey===k.gradeKey);C||(C={gradeKey:k.gradeKey,gradeLabel:y[k.gradeKey].label,phaseLabel:y[k.gradeKey].phase,chapters:[]},b.push(C)),C.chapters.some(F=>F.chapter.id===k.id)||(C.chapters.push({gradeKey:k.gradeKey,gradeLabel:k.gradeLabel,chapter:{id:k.id,name:k.name,desc:k.desc,order:k.order},items:[]}),C.chapters.sort((F,V)=>{const z=w.get(F.chapter.id),L=w.get(V.chapter.id);return z!==void 0&&L!==void 0&&z!==L?z-L:F.chapter.order-V.chapter.order}))}const O=k=>k==="10"?1:k==="11"?2:k==="12"?3:4;return b.sort((k,C)=>O(k.gradeKey)-O(C.gradeKey)),b},pe=()=>{const o=we(),r=[],b=[];for(const l of o)for(const i of l.chapters){r.push(i.chapter.id);for(const w of i.items)b.push(Se(w))}B=r,_=b},Ke=async(o=!1)=>{if(!(A&&!o))try{const[r,b]=await Promise.all([Qe(!0),et().catch(()=>[])]);N=r||{},Z=qe(Array.isArray(b)?b:[]);const l=new Set;if(Array.isArray(r.learningOrder)){const i=new Set(r.learningOrder.map(w=>String(w)));Z.forEach(w=>{var C;const y=Se(w),O=((C=String(w.url??"").match(/\/file\/d\/([a-zA-Z0-9_-]+)/))==null?void 0:C[1])||"";i.has(y)||O&&i.has(O)||w.mediaId&&i.has(w.mediaId)||l.add(y)})}else r.hidden&&typeof r.hidden=="object"&&Object.entries(r.hidden).forEach(([i,w])=>{w&&l.add(i)});oe=l,de=!1,ce=new Set,B=Array.isArray(r.chapterOrder)?r.chapterOrder.map(i=>String(i)):[],_=Array.isArray(r.learningOrder)?r.learningOrder.map(i=>String(i)):[],pe(),A=!0,W=""}catch(r){throw A=!1,W=`Gagal memuat pengaturan katalog (${D(r,"koneksi terputus")}). Penyimpanan dinonaktifkan agar pengaturan lama tidak tertimpa.`,r}},be=()=>{const o=t.querySelector("#results-tbody"),r=t.querySelector("#results-count");if(!o)return;const b=ze();if(r&&(r.textContent=`Menampilkan ${b.length} dari ${p.results.length} pengumpulan`),!b.length){o.innerHTML='<tr><td colspan="6" class="p-6 text-center text-xs text-muted">Tidak ada pengumpulan yang sesuai filter.</td></tr>';return}o.innerHTML=b.map(l=>`
      <tr data-sub-id="${s(l.id)}" class="cursor-pointer hover:bg-subtle/70 transition-colors">
        <td class="p-3 align-top">
          <div class="font-semibold text-ink">${s(l.name)}</div>
          <div class="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted">
            <span>${s(l.className)}</span>
            ${l.nis?`<span>NIS ${s(l.nis)}</span>`:""}
            ${l.identityConfirmed===!1?'<span class="px-1.5 py-0.5 rounded status-warn">Perlu verifikasi</span>':""}
          </div>
        </td>
        <td class="p-3 align-top">
          <div class="text-ink">${s(l.task)}</div>
          <div class="mt-0.5 font-mono text-[11px] text-muted">${s(Fe(l.time))}${l.late?" - Terlambat":""}</div>
        </td>
        <td class="p-3 align-top text-right font-mono tabular-nums">${s(l.quiz===""||l.quiz===void 0?"-":l.quiz)}</td>
        <td class="p-3 align-top text-right font-mono tabular-nums">${s(l.aiScore===""||l.aiScore===void 0?"-":l.aiScore)}</td>
        <td class="p-3 align-top"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${Ge(String(l.aiStatus||""))}">${s(l.aiStatus||"BELUM_DIANTREKAN")}</span></td>
        <td class="p-3 align-top">
          <div class="text-ink">${s(l.review||"Belum diperiksa")}</div>
          ${l.finalScore!==""&&l.finalScore!==void 0?`<div class="font-mono tabular-nums text-[11px] text-accent font-semibold">Nilai: ${s(l.finalScore)}</div>`:""}
        </td>
      </tr>`).join(""),o.querySelectorAll("tr[data-sub-id]").forEach(l=>l.addEventListener("click",()=>void Je(String(l.dataset.subId||""))))},$e=()=>{const o=t.querySelector("#students-tbody");if(!o)return;const r=J.filter(b=>!(he&&b.className!==he||ye&&!`${b.name} ${b.nis} ${b.className}`.toLowerCase().includes(ye)));if(!r.length){o.innerHTML=`<tr><td colspan="5" class="p-6 text-center text-xs text-muted">${Q?"Tidak ada siswa yang sesuai filter.":"Memuat daftar siswa..."}</td></tr>`;return}o.innerHTML=r.map(b=>`
      <tr>
        <td class="p-3 font-mono tabular-nums text-muted">${s(b.nis)}</td>
        <td class="p-3 font-medium text-ink">${s(b.name)}</td>
        <td class="p-3 font-mono text-muted">${s(b.className)}</td>
        <td class="p-3"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${b.active?"status-ok":"status-warn"}">${b.active?"Aktif":"Nonaktif"}</span></td>
        <td class="p-3 text-right">
          <button
            type="button"
            data-toggle-student="${s(b.id)}"
            data-next-active="${b.active?"false":"true"}"
            class="px-2.5 py-1 rounded-lg border border-hairline text-xs hover:border-accent"
          >${b.active?"Nonaktifkan":"Aktifkan"}</button>
        </td>
      </tr>`).join(""),o.querySelectorAll("[data-toggle-student]").forEach(b=>b.addEventListener("click",async()=>{const l=b,i=String(l.dataset.toggleStudent||""),w=l.dataset.nextActive==="true";l.disabled=!0;try{await j("setStudentActive",d,{id:i,active:w}),J=J.map(y=>y.id===i?{...y,active:w}:y),$e(),S(w?"Siswa diaktifkan.":"Siswa dinonaktifkan.","ok"),p=await j("dashboardFast",d)}catch(y){S(D(y,"Gagal memperbarui status siswa."),"warn"),l.disabled=!1}}))},Me=()=>{var z;const o=t.querySelector('[data-role="detail-tab-body"]');if(!o||!ue)return;const r=ue.answers||{},b=r.jawaban||r,l=b.isianLain||{},i=b.esai||{},w=b.lks||{},y=b.refleksi||{},O=Array.isArray(b.kuis)?b.kuis:[];let k=[],C=[];const F=(z=ue.analysis)==null?void 0:z["Detail Penilaian JSON"];if(typeof F=="string"&&F.trim())try{const L=JSON.parse(F);k=He(L.penilaianEsai),C=He(L.catatanLks)}catch{}const V=(L,H)=>L.find(G=>String(G.id||G.item||G.kunci||"").toLowerCase()===H.toLowerCase());if(ee==="practice"){const L=Object.entries(l);o.innerHTML=L.length?L.map(([H,G])=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
              <p class="font-mono text-[11px] text-muted">${s(H)}</p>
              <p class="mt-1 whitespace-pre-wrap text-ink">${s(G)}</p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada isian latihan mandiri.</p>'}else if(ee==="lkpd"){const L=Object.entries(w),H=Object.entries(i),G=new Set,Y=new Set,re=L.map(([T,ne])=>{const K=V(C,T);K&&(K.id||K.item||K.kunci)&&G.add(String(K.id||K.item||K.kunci).toLowerCase());const e=K?Ne(K):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">LKPD &middot; ${s(T)}</p>
              <p class="whitespace-pre-wrap text-ink">${s(ne)}</p>
              ${e?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Catatan AI: ${s(e)}</p>`:""}
            </div>`}).join(""),ie=H.map(([T,ne])=>{const K=V(k,T);K&&(K.id||K.item||K.kunci)&&Y.add(String(K.id||K.item||K.kunci).toLowerCase());const e=K?Ne(K):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">Esai &middot; ${s(T)}</p>
              <p class="whitespace-pre-wrap text-ink">${s(ne)}</p>
              ${e?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Penilaian AI: ${s(e)}</p>`:""}
            </div>`}).join(""),se=[...C.filter(T=>!G.has(String(T.id||T.item||T.kunci||"").toLowerCase())),...k.filter(T=>!Y.has(String(T.id||T.item||T.kunci||"").toLowerCase()))].map(T=>Ne(T)).filter(Boolean),le=se.length?`<div class="p-3 rounded-lg border border-hairline bg-subtle space-y-1"><p class="font-mono text-[11px] text-muted uppercase">Catatan AI Tambahan</p>${se.map(T=>`<p class="text-xs text-ink">${s(T)}</p>`).join("")}</div>`:"";o.innerHTML=re||ie||le?`<div class="space-y-2.5">${re}${ie}${le}</div>`:'<p class="text-xs text-muted">Belum ada data LKPD atau esai analisis.</p>'}else if(ee==="quiz")o.innerHTML=O.length?O.map((L,H)=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1">
              <div class="flex items-start justify-between gap-2">
                <p class="font-mono text-[11px] text-muted">Soal ${s(L.nomor??H+1)}</p>
                <span class="px-2 py-0.5 rounded font-mono text-[11px] ${L.benar?"status-ok":"status-warn"}">${L.benar?"Benar":"Salah"}</span>
              </div>
              <p class="text-sm text-ink">${s(L.pertanyaan||"-")}</p>
              <p class="text-xs text-muted">Jawaban siswa: <span class="font-medium text-ink">${s(L.jawaban||"-")}</span></p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada jawaban evaluasi pilihan ganda.</p>';else{const L=Object.entries(y),H=r.laporanTeks?String(r.laporanTeks):"";L.length?o.innerHTML=L.map(([G,Y])=>`
          <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
            <p class="font-mono text-[11px] text-muted">${s(G)}</p>
            <p class="mt-1 whitespace-pre-wrap text-ink">${s(Y)}</p>
          </div>`).join(""):H?o.innerHTML=`<pre class="p-3 rounded-lg border border-hairline bg-canvas/50 text-xs whitespace-pre-wrap font-mono">${s(H)}</pre>`:o.innerHTML='<p class="text-xs text-muted">Belum ada refleksi siswa.</p>'}},Ae=()=>{const o=t.querySelector('[data-role="slide-over"]'),r=t.querySelector('[data-role="slide-backdrop"]');o==null||o.classList.add("hidden"),r==null||r.classList.add("hidden"),te="",ue=null},De=()=>{t.innerHTML=`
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
    `;const o=t.querySelector("#teacher-password"),r=t.querySelector("#btn-login"),b=async()=>{const l=t.querySelector("#teacher-msg");l.textContent="Memeriksa kredensial...",r.disabled=!0;try{const i=await j("loginDashboard","",{password:o.value});d=i.token,p=i.dashboard||{results:[],tasks:[],classes:[],media:[]},U=Array.isArray(p.participants)?p.participants:[],J=Array.isArray(p.students)?p.students:[],R=!1,Q=!1,A=!1,W="",P="results",q()}catch(i){l.textContent=D(i,"Gagal masuk."),r.disabled=!1}};r.addEventListener("click",()=>void b()),o.addEventListener("keydown",l=>{l.key==="Enter"&&b()})},Ue=()=>{const o=p.results.length,r=p.results.filter(y=>y.aiStatus==="SELESAI").length,b=p.results.filter(y=>y.review==="Belum diperiksa").length,l=p.results.map(y=>y.finalScore!==""&&y.finalScore!==void 0?Number(y.finalScore):Number(y.quiz)).filter(y=>Number.isFinite(y)),i=l.length?(l.reduce((y,O)=>y+O,0)/l.length).toFixed(1):"0.0",w={total:String(o),aiDone:String(r),unreviewed:String(b),avg:i};Object.entries(w).forEach(([y,O])=>{const k=t.querySelector(`[data-metric="${y}"]`);k&&(k.textContent=O)})},q=()=>{var O,k,C,F,V,z,L,H,G,Y,re,ie,se,le,T,ne,K;const o=p.results.length,r=p.results.filter(e=>e.aiStatus==="SELESAI").length,b=p.results.filter(e=>e.review==="Belum diperiksa").length,l=p.results.map(e=>e.finalScore!==""&&e.finalScore!==void 0?Number(e.finalScore):Number(e.quiz)).filter(e=>Number.isFinite(e)),i=l.length?(l.reduce((e,a)=>e+a,0)/l.length).toFixed(1):"0.0",w=[["results","Hasil & Analisis AI"],["tasks","Tugas & Kode Kelas"],["students","Daftar Siswa"],["catalog","Katalog Media"]];t.innerHTML=`
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div class="flex items-center gap-5 min-w-0">
            <a href="./index.html" class="font-serif text-lg font-bold tracking-tight text-ink whitespace-nowrap">Ruang Guru</a>
            <nav aria-label="Menu Ruang Guru" class="hidden md:flex items-center gap-1 text-xs">
              ${w.map(([e,a])=>`<button type="button" data-tab="${e}" aria-current="${P===e?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${P===e?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${s(a)}</button>`).join("")}
            </nav>
          </div>
          <div class="flex items-center gap-2 text-xs shrink-0">
            <button id="theme-toggle" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Tema</button>
            <button id="btn-refresh" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline hover:border-accent">Segarkan</button>
            <button id="btn-logout" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Keluar</button>
          </div>
        </div>
        <nav aria-label="Menu Ruang Guru Mobile" class="md:hidden border-t border-hairline px-3 py-2 flex items-center gap-1.5 overflow-x-auto text-xs bg-surface">
          ${w.map(([e,a])=>`<button type="button" data-tab="${e}" aria-current="${P===e?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap shrink-0 ${P===e?"bg-accent text-white":"border border-hairline text-muted"}">${s(a)}</button>`).join("")}
        </nav>
      </header>
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <p id="teacher-toast" role="status" class="hidden"></p>
        <div data-role="tab-content" class="space-y-5"></div>
      </main>
      <div data-role="slide-backdrop" class="hidden fixed inset-0 z-30 bg-black/25"></div>
      <aside data-role="slide-over" role="dialog" aria-modal="true" aria-label="Detail Analisis Siswa" class="hidden fixed inset-y-0 right-0 z-40 w-full max-w-xl bg-surface border-l border-hairline shadow-2xl flex flex-col"></aside>
    `;const y=t.querySelector('[data-role="tab-content"]');if(P==="results")y.innerHTML=`
        <section class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Ringkasan Metrik">
          ${[["total","Total Pengumpulan",o,"text-ink"],["aiDone","Analisis AI Selesai",r,"text-accent"],["unreviewed","Belum Diperiksa",b,"text-amberlab"],["avg","Rata-rata Skor",i,"text-ink"]].map(([e,a,c,m])=>`
            <div class="p-4 rounded-xl bg-surface border border-hairline">
              <p class="text-xs text-muted">${s(a)}</p>
              <p data-metric="${e}" class="mt-1 font-mono tabular-nums text-2xl font-bold ${m}">${s(c)}</p>
            </div>`).join("")}
        </section>
        <section class="flex flex-wrap items-center gap-2 text-xs" aria-label="Filter Hasil">
          <select id="filter-class" aria-label="Filter Kelas" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Kelas</option>
            ${p.classes.map(e=>`<option value="${s(e)}" ${me===e?"selected":""}>${s(e)}</option>`).join("")}
          </select>
          <select id="filter-task" aria-label="Filter Tugas" class="px-3 py-2 rounded-lg border border-hairline bg-surface max-w-[220px]">
            <option value="">Semua Tugas</option>
            ${p.tasks.map(e=>{const a=Ie(e),c=String(e.Judul||e.title||a);return`<option value="${s(a)}" ${ge===a?"selected":""}>${s(c)}</option>`}).join("")}
          </select>
          <select id="filter-status" aria-label="Filter Status AI" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Status AI</option>
            ${tt.map(e=>`<option value="${e}" ${fe===e?"selected":""}>${e}</option>`).join("")}
          </select>
          <input id="filter-search" type="search" value="${s(xe)}" placeholder="Cari nama siswa, NIS, atau tugas..." class="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-hairline bg-surface" />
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
      `,be();else if(P==="tasks"){const e=je(),a=X?p.tasks.find(n=>Ie(n)===X):void 0,c=a?st(a):[],m=a?Pe(a):{},g=Object.entries(m).map(([n,x])=>`${n}=${x}`).join(`
`),f=a?String(a["ID Media"]||a.mediaId||""):"",h=a?a.Terbuka===!0:!0,$=a?a["Izinkan Terlambat"]===!0:!1;y.innerHTML=`
        <section class="p-5 rounded-xl bg-surface border border-hairline space-y-4">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-serif text-xl font-bold text-ink">${a?"Ubah Tugas":"Buat Tugas Baru"}</h2>
              <p class="text-xs text-muted">Pilih media, kelas aktif, dan opsional kode kelas khusus (6-24 karakter A-Z, 0-9, -, _).</p>
            </div>
            ${a?'<button id="btn-cancel-edit-task" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted">Batal Ubah</button>':""}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="space-y-1">
              <label for="task-title" class="block font-medium text-muted">Judul Tugas</label>
              <input id="task-title" type="text" value="${s((a==null?void 0:a.Judul)||(a==null?void 0:a.title)||"")}" placeholder="Contoh: Evaluasi Konsep Mol X-1" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm" />
            </div>
            <div class="space-y-1">
              <label for="task-media" class="block font-medium text-muted">Media Pembelajaran</label>
              <select id="task-media" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm">
                <option value="">Pilih media...</option>
                ${e.map(n=>`<option value="${s(n.id)}" ${f===n.id?"selected":""}>${s(n.title)}</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label for="task-classes" class="block font-medium text-muted">Kelas (pisahkan dengan koma)</label>
              <input id="task-classes" type="text" value="${s(c.join(", "))}" placeholder="X-1, X-2" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
              ${p.classes.length?`<div class="flex flex-wrap gap-1 pt-1">${p.classes.map(n=>`<button type="button" data-pick-class="${s(n)}" class="px-2 py-0.5 rounded border border-hairline bg-subtle font-mono text-[11px] hover:border-accent">+ ${s(n)}</button>`).join("")}</div>`:""}
            </div>
            <div class="space-y-1">
              <label for="task-due" class="block font-medium text-muted">Tenggat (opsional)</label>
              <input id="task-due" type="datetime-local" value="${s(nt(a==null?void 0:a.Tenggat))}" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
            </div>
            <div class="space-y-1 md:col-span-2">
              <label for="task-custom-codes" class="block font-medium text-muted">Kode Kelas Khusus (opsional, format per baris: Kelas=KODE)</label>
              <textarea id="task-custom-codes" rows="2" placeholder="Kosongkan untuk dibuat otomatis" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono text-xs">${s(g)}</textarea>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex flex-wrap gap-4 text-xs">
              <label class="inline-flex items-center gap-2"><input id="task-open" type="checkbox" ${h?"checked":""} class="accent-[#0F5C59]" /><span>Tugas terbuka</span></label>
              <label class="inline-flex items-center gap-2"><input id="task-allow-late" type="checkbox" ${$?"checked":""} class="accent-[#0F5C59]" /><span>Izinkan terlambat</span></label>
            </div>
            <button id="btn-save-task" type="button" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">${a?"Perbarui Tugas":"Simpan Tugas"}</button>
          </div>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Daftar Tugas">
          ${p.tasks.length?p.tasks.map(n=>{const x=Ie(n),v=Pe(n),u=n.Status==="NONAKTIF",E=U.filter(M=>String(M.taskId)===x),I=E.filter(M=>M.submitted).length;return`
                  <article class="p-5 rounded-xl bg-surface border border-hairline flex flex-col justify-between gap-4">
                    <div class="space-y-2.5">
                      <div class="flex items-start justify-between gap-2">
                        <h3 class="font-serif text-lg font-bold leading-snug text-ink">${s(n.Judul||n.title||"Tugas")}</h3>
                        <span class="px-2 py-0.5 rounded font-mono text-[10px] shrink-0 ${u?"status-warn":"status-ok"}">${u?"NONAKTIF":"AKTIF"}</span>
                      </div>
                      <p class="font-mono text-[11px] text-muted">${s(n["ID Media"]||n.mediaId||"-")}</p>
                      <div class="flex flex-wrap gap-3 text-xs font-mono tabular-nums text-muted">
                        <span>Pengumpulan: ${s(n.submissionCount??0)}</span>
                        ${R?`<span>Peserta: ${I}/${E.length}</span>`:""}
                      </div>
                      ${n.Tenggat?`<p class="text-[11px] font-mono text-muted">Tenggat: ${s(Fe(n.Tenggat))}</p>`:""}
                      <div class="space-y-1.5 pt-1">
                        ${Object.entries(v).map(([M,ve])=>`
                          <div class="flex items-center justify-between gap-2 text-xs px-2.5 py-1.5 rounded bg-subtle font-mono">
                            <span class="truncate">${s(M)}: ${s(ve)}</span>
                            <button type="button" data-copy-code="${s(ve)}" class="text-accent hover:underline shrink-0">Salin</button>
                          </div>`).join("")||'<p class="text-xs text-muted">Belum ada kode kelas.</p>'}
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-2 pt-3 border-t border-hairline text-xs">
                      <button type="button" data-edit-task="${s(x)}" class="px-2.5 py-1 rounded-lg border border-hairline hover:border-accent">Ubah</button>
                      ${u?"":`<button type="button" data-archive-task="${s(x)}" class="px-2.5 py-1 rounded-lg border border-hairline text-amberlab hover:border-amberlab">Arsipkan</button>`}
                      <button type="button" data-delete-task="${s(x)}" class="px-2.5 py-1 rounded-lg border border-hairline text-muted hover:text-ink">Hapus</button>
                    </div>
                  </article>`}).join(""):'<p class="text-sm text-muted col-span-full">Belum ada tugas. Buat tugas baru di formulir di atas.</p>'}
        </section>
      `}else if(P==="students"){const e=Array.from(new Set([...p.classes,...J.map(a=>a.className)].filter(Boolean))).sort();y.innerHTML=`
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
              ${e.map(a=>`<option value="${s(a)}" ${he===a?"selected":""}>${s(a)}</option>`).join("")}
            </select>
            <input id="student-search" type="search" value="${s(ye)}" placeholder="Cari nama atau NIS siswa..." class="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-hairline bg-surface" />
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
      `,$e()}else{Z.length||(Z=qe([]));const e=we(),a=Ee(N,Z),c=new Set(Oe.map(f=>f.id)),m=["10","11","12","umum"].map(f=>{const h=f==="10"?"Kelas 10 (Fase E)":f==="11"?"Kelas 11 (Fase F)":f==="12"?"Kelas 12 (Fase F)":"Lintas Kelas",$=a.filter(n=>n.gradeKey===f);return{label:h,opts:$}}),g=(f,h)=>`
        <select data-move-chapter="${s(f)}" aria-label="Pindahkan bab materi" ${A?"":"disabled"} class="px-2 py-1 rounded-lg border border-hairline bg-canvas text-[11px] text-ink max-w-[200px] sm:max-w-[225px] truncate cursor-pointer disabled:opacity-40">
          ${m.map($=>`<optgroup label="${s($.label)}">${$.opts.map(n=>`<option value="${s(n.id)}" ${n.id===h?"selected":""}>${s(n.name)}</option>`).join("")}</optgroup>`).join("")}
        </select>`;y.innerHTML=`
        <section class="p-5 rounded-xl bg-surface border border-hairline space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <h2 class="font-serif text-xl font-bold text-ink">Katalog Media &amp; Urutan Pembelajaran</h2>
              <p class="text-xs text-muted max-w-2xl leading-relaxed">Hanya guru yang dapat memindahkan bab, mengubah urutan bab/materi (<span class="font-mono">learningOrder</span> &amp; <span class="font-mono">chapterOrder</span>), dan mengatur visibilitas. Siswa hanya dapat membintangi dan melihat materi terakhir yang dipelajari.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button id="btn-sync-drive" type="button" class="px-3 py-2 rounded-lg border border-accent/40 bg-subtle/60 text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors">Sinkronisasi Drive</button>
              <button id="btn-reset-catalog-order" type="button" ${A?"":"disabled"} class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-medium text-muted hover:text-ink hover:border-accent disabled:opacity-40 disabled:cursor-not-allowed">Reset Urutan Bawaan</button>
              <button id="btn-save-catalog" type="button" ${A?"":"disabled"} class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed">Simpan Pengaturan Katalog</button>
            </div>
          </div>
          <div class="p-4 rounded-xl border border-hairline bg-canvas space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-xs font-semibold uppercase tracking-wide text-accent">Buat Bab Baru</h3>
              <span class="text-[11px] text-muted">Misalnya: <strong class="text-ink">Persiapan SAS</strong> untuk tiap jenjang kelas</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-[190px_1fr_1fr_auto] gap-2.5 items-center">
              <select id="new-chapter-grade" ${A?"":"disabled"} aria-label="Pilih jenjang kelas untuk bab baru" class="px-3 py-2 rounded-lg border border-hairline bg-surface text-xs text-ink disabled:opacity-40">
                <option value="all-grades">Semua Jenjang (Kelas 10, 11, 12)</option>
                <option value="10">Kelas 10 (Fase E)</option>
                <option value="11">Kelas 11 (Fase F)</option>
                <option value="12">Kelas 12 (Fase F)</option>
                <option value="umum">Lintas Kelas</option>
              </select>
              <input id="new-chapter-name" type="text" maxlength="120" ${A?"":"disabled"} placeholder="Nama bab (cth: Persiapan SAS)" class="px-3 py-2 rounded-lg border border-hairline bg-surface text-xs text-ink disabled:opacity-40" />
              <input id="new-chapter-desc" type="text" maxlength="180" ${A?"":"disabled"} placeholder="Deskripsi singkat (opsional)" class="px-3 py-2 rounded-lg border border-hairline bg-surface text-xs text-ink disabled:opacity-40" />
              <button id="btn-add-chapter" type="button" ${A?"":"disabled"} class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed shrink-0">+ Tambah Bab</button>
            </div>
          </div>
          <details class="rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-xs text-muted">
            <summary class="cursor-pointer font-semibold text-ink select-none">Cara menambahkan PDF, PPTX, Video, HTML, atau JSON baru (melalui Google Drive)</summary>
            <ol class="mt-2 ml-4 list-decimal space-y-1 leading-relaxed">
              <li>Unggah berkas (<span class="font-mono">.pdf</span>, <span class="font-mono">.ppt/.pptx</span>, Google Slides, <span class="font-mono">.mp4/.webm</span>, <span class="font-mono">.html</span>, atau <span class="font-mono">.media.json</span>) ke folder Google Drive <span class="font-mono">Media_Pembelajaran_Kimia_Drive</span> — boleh langsung ditaruh di dalam <strong>subfolder bab</strong> (misalnya <span class="font-mono">Soal OSN/</span> atau <span class="font-mono">Kelas 10/Persiapan SAS/</span>), nama subfolder akan otomatis menjadi judul bab.</li>
              <li>Pastikan izin berbagi folder diatur ke <strong>Siapa saja yang memiliki link</strong> (Viewer).</li>
              <li>Klik tombol <strong>Sinkronisasi Drive</strong> di atas agar berkas baru langsung terdeteksi otomatis. Setelah muncul di daftar, Anda bisa memindahkan babnya lewat menu <strong>Pindah Bab</strong> lalu klik <strong>Simpan Pengaturan Katalog</strong>.</li>
            </ol>
          </details>
          ${W?`<p data-role="catalog-settings-note" role="alert" class="p-3 rounded-lg bg-subtle border border-amberlab/40 text-xs font-medium text-amberlab">${s(W)}</p>`:A?"":'<p data-role="catalog-settings-note" class="text-xs text-muted">Memuat pengaturan katalog saat ini sebelum penyimpanan diaktifkan...</p>'}
          <div class="space-y-5">
            ${e.length?e.map(f=>`
                  <div class="space-y-2.5">
                    <h3 class="font-serif text-lg font-bold text-ink pb-1.5 border-b border-hairline flex items-baseline justify-between gap-2">
                      <span>${s(f.gradeLabel)} <span class="font-mono text-[11px] font-semibold text-accent">${s(f.phaseLabel)}</span></span>
                      <span class="font-mono text-[11px] font-normal text-muted">${f.chapters.length} bab</span>
                    </h3>
                    <div class="space-y-3">
                      ${f.chapters.map((h,$)=>{const n=h.chapter.id;return`
                        <div class="rounded-xl border border-hairline bg-canvas overflow-hidden" data-teacher-chapter="${s(n)}">
                          <div class="px-3.5 py-2.5 bg-subtle/60 border-b border-hairline flex flex-wrap items-center justify-between gap-2">
                            <div class="min-w-0">
                              <span class="font-semibold text-sm text-ink">${s(h.chapter.name)}</span>
                              ${c.has(n)?"":`<span class="ml-1.5 px-1.5 py-0.5 rounded bg-accent/15 text-accent font-mono text-[9.5px] font-semibold">${n.startsWith("folder-")?"Folder Drive":"Bab Kustom"}</span>`}
                              <span class="ml-2 font-mono text-[10px] text-muted">${h.items.length} materi</span>
                            </div>
                            <div class="flex items-center gap-1 shrink-0">
                              ${!c.has(n)&&!n.startsWith("folder-")&&h.items.length===0?`<button type="button" data-ch-delete="${s(n)}" ${A?"":"disabled"} title="Hapus bab kustom kosong" class="px-2 py-1 rounded border border-amberlab/40 bg-surface font-mono text-[11px] text-amberlab hover:bg-amberlab/10 disabled:opacity-35">Hapus</button>`:""}
                              <button type="button" data-ch-move="${s(n)}" data-grade-key="${s(f.gradeKey)}" data-dir="up" ${$===0||!A?"disabled":""} title="Naikkan urutan bab" class="px-2 py-1 rounded border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↑ Bab</button>
                              <button type="button" data-ch-move="${s(n)}" data-grade-key="${s(f.gradeKey)}" data-dir="down" ${$===f.chapters.length-1||!A?"disabled":""} title="Turunkan urutan bab" class="px-2 py-1 rounded border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↓ Bab</button>
                            </div>
                          </div>
                          <div class="divide-y divide-hairline bg-surface">
                            ${h.items.length?h.items.map((x,v)=>{const u=Se(x),E=Ve(x.format);return`
                              <div class="px-3.5 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 text-sm" data-catalog-row="${s(u)}">
                                <label class="flex items-center gap-3 min-w-0 flex-1 cursor-pointer">
                                  <input type="checkbox" ${oe.has(u)?"":"checked"} data-catalog-id="${s(u)}" class="accent-[#0F5C59] shrink-0" />
                                  <span class="font-mono tabular-nums text-[11px] text-muted w-6 shrink-0">${v+1<10?"0":""}${v+1}</span>
                                  <span class="min-w-0 flex-1">
                                    <span class="flex flex-wrap items-center gap-2">
                                      <span class="text-ink font-medium truncate">${s(x.title)}</span>
                                      <span class="px-1.5 py-0.5 rounded font-mono text-[10px] ${E.cls} shrink-0">${s(E.label)}</span>
                                      ${ce.has(u)?'<span class="px-1.5 py-0.5 rounded bg-amberlab/15 text-amberlab font-mono text-[9.5px] font-semibold shrink-0">Belum disimpan</span>':""}
                                    </span>
                                    <span class="block font-mono text-[10.5px] text-muted truncate">${s(u)}${x.mediaId&&x.mediaId!==u?` · ${s(x.mediaId)}`:""}</span>
                                  </span>
                                </label>
                                <div class="flex items-center gap-1.5 shrink-0 pl-9 sm:pl-0">
                                  ${g(u,n)}
                                  <button type="button" data-item-move="${s(u)}" data-chapter-id="${s(n)}" data-dir="up" ${v===0||!A?"disabled":""} title="Naikkan urutan materi" class="px-2 py-1 rounded border border-hairline bg-canvas font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↑</button>
                                  <button type="button" data-item-move="${s(u)}" data-chapter-id="${s(n)}" data-dir="down" ${v===h.items.length-1||!A?"disabled":""} title="Turunkan urutan materi" class="px-2 py-1 rounded border border-hairline bg-canvas font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↓</button>
                                </div>
                              </div>`}).join(""):'<p class="px-3.5 py-3 text-xs text-muted">Belum ada materi di bab ini. Gunakan dropdown <strong>Pindah Bab</strong> pada materi lain untuk memindahkannya ke sini.</p>'}
                          </div>
                        </div>`}).join("")}
                    </div>
                  </div>`).join(""):'<p class="py-4 text-xs text-muted">Belum ada media pada katalog aktif.</p>'}
          </div>
        </section>
      `}t.querySelectorAll("[data-tab]").forEach(e=>e.addEventListener("click",()=>{const a=e.dataset.tab;a&&(P=a,q(),a==="tasks"&&!R&&ae().then(()=>{P==="tasks"&&q()}).catch(c=>S(D(c,"Gagal memuat peserta tugas."),"warn")),a==="students"&&!Q&&Te().then(()=>{P==="students"&&q()}).catch(c=>S(D(c,"Gagal memuat daftar siswa."),"warn")),a==="catalog"&&!A&&Ke().then(()=>{P==="catalog"&&q()}).catch(c=>{S(D(c,"Gagal memuat pengaturan katalog."),"warn"),P==="catalog"&&q()}))})),(O=t.querySelector("#theme-toggle"))==null||O.addEventListener("click",()=>{const e=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",e?"dark":"light")}catch{}}),(k=t.querySelector("#btn-refresh"))==null||k.addEventListener("click",async()=>{try{p=await j("dashboardFast",d),P==="tasks"&&await ae(!0),P==="students"&&await Te(!0),P==="catalog"&&await Ke(!0),q(),S("Data diperbarui.","ok")}catch(e){S(D(e,"Gagal menyegarkan data."),"warn")}}),(C=t.querySelector("#btn-logout"))==null||C.addEventListener("click",async()=>{await j("logout",d).catch(()=>{}),d="",p={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},U=[],J=[],R=!1,Q=!1,A=!1,W="",N={},Z=[],oe=new Set,_=[],B=[],de=!1,ce=new Set,me="",ge="",fe="",xe="",he="",ye="",X="",te="",ue=null,De()}),(F=t.querySelector("#filter-class"))==null||F.addEventListener("change",e=>{me=e.target.value,be()}),(V=t.querySelector("#filter-task"))==null||V.addEventListener("change",e=>{ge=e.target.value,be()}),(z=t.querySelector("#filter-status"))==null||z.addEventListener("change",e=>{fe=e.target.value,be()}),(L=t.querySelector("#filter-search"))==null||L.addEventListener("input",e=>{xe=e.target.value.trim().toLowerCase(),be()}),(H=t.querySelector("#student-filter-class"))==null||H.addEventListener("change",e=>{he=e.target.value,$e()}),(G=t.querySelector("#student-search"))==null||G.addEventListener("input",e=>{ye=e.target.value.trim().toLowerCase(),$e()}),t.querySelectorAll("[data-pick-class]").forEach(e=>e.addEventListener("click",()=>{const a=String(e.dataset.pickClass||""),c=t.querySelector("#task-classes");if(!c||!a)return;const m=c.value.split(",").map(g=>g.trim()).filter(Boolean);m.includes(a)||m.push(a),c.value=m.join(", ")})),(Y=t.querySelector("#btn-cancel-edit-task"))==null||Y.addEventListener("click",()=>{X="",q()}),(re=t.querySelector("#btn-save-task"))==null||re.addEventListener("click",async e=>{const a=e.currentTarget,c=t.querySelector("#task-title").value.trim(),m=t.querySelector("#task-media").value.trim(),g=t.querySelector("#task-classes").value.split(",").map(u=>u.trim()).filter(Boolean),f=t.querySelector("#task-due").value.trim(),h=t.querySelector("#task-open").checked,$=t.querySelector("#task-allow-late").checked,n=t.querySelector("#task-custom-codes").value.trim(),x={};n&&n.split(/\r?\n/).forEach(u=>{const E=u.indexOf("=");if(E>0){const I=u.slice(0,E).trim(),M=u.slice(E+1).trim().toUpperCase();I&&M&&(x[I]=M)}});const v={title:c,mediaId:m,classes:g,open:h,allowLate:$};if(X&&(v.id=X),Object.keys(x).length&&(v.classCodes=x),f){const u=new Date(f);v.due=Number.isNaN(u.getTime())?"":u.toISOString()}else v.due="";a.disabled=!0;try{await j("saveTask",d,{task:v}),X="",p=await j("dashboardFast",d),await ae(!0),q(),S("Tugas berhasil disimpan.","ok")}catch(u){S(D(u,"Gagal menyimpan tugas."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-edit-task]").forEach(e=>e.addEventListener("click",()=>{X=String(e.dataset.editTask||""),q()})),t.querySelectorAll("[data-archive-task]").forEach(e=>e.addEventListener("click",async()=>{const a=e,c=String(a.dataset.archiveTask||"");a.disabled=!0;try{await j("archiveTask",d,{id:c}),p=await j("dashboardFast",d),q(),S("Tugas diarsipkan.","ok")}catch(m){S(D(m,"Gagal mengarsipkan tugas."),"warn"),a.disabled=!1}})),t.querySelectorAll("[data-delete-task]").forEach(e=>e.addEventListener("click",async()=>{if(!window.confirm("Hapus tugas ini secara permanen?"))return;const a=e,c=String(a.dataset.deleteTask||"");a.disabled=!0;try{await j("deleteTask",d,{id:c}),X===c&&(X=""),p=await j("dashboardFast",d),await ae(!0),q(),S("Tugas dihapus.","ok")}catch(m){S(D(m,"Gagal menghapus tugas."),"warn"),a.disabled=!1}})),t.querySelectorAll("[data-copy-code]").forEach(e=>e.addEventListener("click",()=>{var c;const a=String(e.dataset.copyCode||"");(c=navigator.clipboard)==null||c.writeText(a).catch(()=>{}),S(`Kode kelas ${a} disalin.`,"ok")})),(ie=t.querySelector("#btn-save-students"))==null||ie.addEventListener("click",async e=>{const a=e.currentTarget,c=t.querySelector("#students-bulk").value;a.disabled=!0;try{const m=await j("saveStudents",d,{students:c});await Te(!0),p=await j("dashboardFast",d),q(),S(`Daftar siswa tersimpan (${(m==null?void 0:m.saved)??0} baris).`,"ok")}catch(m){S(D(m,"Gagal menyimpan daftar siswa."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-catalog-id]").forEach(e=>{e.addEventListener("change",()=>{const a=e,c=a.dataset.catalogId||"";c&&(a.checked?oe.delete(c):oe.add(c))})}),t.querySelectorAll("[data-item-move]").forEach(e=>{e.addEventListener("click",()=>{if(!A)return;const a=e,c=a.dataset.itemMove||"",m=a.dataset.chapterId||"",g=a.dataset.dir==="up"?-1:1;pe();const h=we().flatMap(M=>M.chapters).find(M=>M.chapter.id===m);if(!h)return;const $=h.items.map(Se),n=$.indexOf(c),x=n+g;if(n<0||x<0||x>=$.length)return;const v=$[n],u=$[x],E=_.indexOf(v),I=_.indexOf(u);E<0||I<0||([_[E],_[I]]=[_[I],_[E]],q())})}),t.querySelectorAll("[data-ch-move]").forEach(e=>{e.addEventListener("click",()=>{if(!A)return;const a=e,c=a.dataset.chMove||"",m=a.dataset.gradeKey||"",g=a.dataset.dir==="up"?-1:1;pe();const f=we().find(I=>I.gradeKey===m);if(!f)return;const h=f.chapters.map(I=>I.chapter.id),$=h.indexOf(c),n=$+g;if($<0||n<0||n>=h.length)return;const x=h[$],v=h[n],u=B.indexOf(x),E=B.indexOf(v);u<0||E<0||([B[u],B[E]]=[B[E],B[u]],de=!0,q())})}),(se=t.querySelector("#btn-add-chapter"))==null||se.addEventListener("click",async e=>{if(!A)return;const a=e.currentTarget,c=t.querySelector("#new-chapter-grade"),m=t.querySelector("#new-chapter-name"),g=t.querySelector("#new-chapter-desc"),f=((m==null?void 0:m.value)||"").trim();if(!f){S("Isi nama bab terlebih dahulu (misalnya: Persiapan SAS).","warn"),m==null||m.focus();return}const h=((g==null?void 0:g.value)||"").trim(),$=(c==null?void 0:c.value)==="all-grades"?["10","11","12"]:[(c==null?void 0:c.value)||"10"],n=f.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48)||"bab-baru",x=Ee(N),v={};for(const u of $){const E=u==="umum"?"umum":`k${u}`;let I=`custom-${E}-${n}`,M=2;for(;x.some(ke=>ke.id===I)||Object.prototype.hasOwnProperty.call(v,`chapter:${I}`);)I=`custom-${E}-${n}-${M++}`;const Le=x.filter(ke=>ke.gradeKey===u).reduce((ke,Xe)=>Math.max(ke,Xe.order),u==="10"?104:u==="11"?207:u==="12"?308:990);v[`chapter:${I}`]={name:f,desc:h||`Kumpulan materi ${f}${u==="umum"?"":` Kelas ${u}`}.`,gradeKey:u,order:Le+1}}a.disabled=!0;try{await j("saveCatalogSettings",d,{changes:v}),N={...N,...v},pe(),q(),S($.length>1?`Bab "${f}" berhasil dibuat untuk Kelas 10, 11, dan 12.`:`Bab "${f}" berhasil dibuat.`,"ok")}catch(u){S(D(u,"Gagal menambahkan bab baru."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-ch-delete]").forEach(e=>{e.addEventListener("click",async()=>{if(!A)return;const a=e,c=a.dataset.chDelete||"";if(c){a.disabled=!0;try{const m={[`chapter:${c}`]:{deleted:!0}};await j("saveCatalogSettings",d,{changes:m}),N={...N,...m},B=B.filter(g=>g!==c),q(),S("Bab kustom dihapus.","ok")}catch(m){S(D(m,"Gagal menghapus bab kustom."),"warn"),a.disabled=!1}}})}),t.querySelectorAll("[data-move-chapter]").forEach(e=>{e.addEventListener("change",()=>{if(!A)return;const a=e,c=a.dataset.moveChapter||"",m=a.value,g=Ee(N,Z).find(v=>v.id===m);if(!c||!g)return;const f=`material:${c}`,h=N[f],$=h&&typeof h=="object"&&!Array.isArray(h)?h:{},n=g.gradeKey==="10"?"Kelas 10":g.gradeKey==="11"?"Kelas 11":g.gradeKey==="12"?"Kelas 12":"Semua Kelas (Umum)",x=g.gradeKey==="umum"?"umum":`kelas-${g.gradeKey}`;N={...N,[f]:{...$,grade:n,chapterOverride:{id:g.id,name:g.name,desc:g.desc,order:g.order,gradeKey:x}}},ce.add(c),pe(),q(),S(`Materi dipindahkan ke ${g.name}. Klik Simpan Pengaturan Katalog untuk menyimpan.`,"info")})}),(le=t.querySelector("#btn-sync-drive"))==null||le.addEventListener("click",async e=>{const a=e.currentTarget;a.disabled=!0;const c=a.textContent||"Sinkronisasi Drive";a.textContent="Menyinkronkan Drive...";try{const g=await(await fetch(`${We}?action=syncDrive`,{signal:AbortSignal.timeout(15e4)})).json();if(!(g!=null&&g.success))throw new Error(String((g==null?void 0:g.message)||"Sinkronisasi Drive gagal."));await Ke(!0),q(),S(String(g.message||`Sinkronisasi selesai (${g.count??0} materi).`),"ok")}catch(m){S(D(m,"Gagal menyinkronkan folder Google Drive."),"warn")}finally{a.disabled=!1,a.textContent=c}}),(T=t.querySelector("#btn-reset-catalog-order"))==null||T.addEventListener("click",()=>{A&&(N={...N,learningOrder:void 0,chapterOrder:void 0},_=[],B=[],de=!0,pe(),q(),S("Urutan dikembalikan ke urutan bawaan kurikulum. Tekan Simpan untuk menerapkan.","info"))}),(ne=t.querySelector("#btn-save-catalog"))==null||ne.addEventListener("click",async e=>{if(!A)return;const a=e.currentTarget,c=[],m=new Set;t.querySelectorAll("[data-catalog-id]").forEach(f=>{const h=f,$=h.dataset.catalogId||"";$&&(h.checked?c.push($):m.add($))});const g={learningOrder:c};de&&B.length&&(g.chapterOrder=B),ce.forEach(f=>{const h=`material:${f}`;N[h]&&(g[h]=N[h])}),a.disabled=!0;try{await j("saveCatalogSettings",d,{changes:g}),oe=m,N={...N,...g},de=!1,ce=new Set,A=!0,W="",q(),S("Perubahan bab, urutan, dan pengaturan katalog tersimpan.","ok")}catch(f){S(D(f,"Gagal menyimpan pengaturan katalog."),"warn")}finally{a.disabled=!A}}),(K=t.querySelector('[data-role="slide-backdrop"]'))==null||K.addEventListener("click",Ae),Ce||(Ce=!0,document.addEventListener("keydown",e=>{e.key==="Escape"&&te&&Ae()}))},Je=async o=>{var m,g,f,h,$;if(!o)return;te=o,ee="practice";const r=t.querySelector('[data-role="slide-over"]'),b=t.querySelector('[data-role="slide-backdrop"]');if(!r)return;r.classList.remove("hidden"),b==null||b.classList.remove("hidden"),r.innerHTML='<div class="p-6 text-sm text-muted">Memuat detail &amp; analisis AI...</div>';let l;try{l=await j("detail",d,{id:o})}catch(n){r.innerHTML=`
        <div class="p-5 border-b border-hairline flex items-center justify-between">
          <h2 class="font-serif text-xl font-bold">Detail Analisis Siswa</h2>
          <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded border border-hairline text-xs">Tutup</button>
        </div>
        <div class="p-6"><p class="p-3 rounded-lg status-warn text-xs">${s(D(n,"Gagal memuat detail pengumpulan."))}</p></div>
      `,(m=r.querySelector("#btn-close-pane"))==null||m.addEventListener("click",Ae);return}if(te!==o)return;ue=l;const i=p.results.find(n=>n.id===o),w=l.analysis||{},y=l.review||{},O=String(w["Status AI"]||(i==null?void 0:i.aiStatus)||"BELUM_DIANTREKAN"),k=w["Skor Rekomendasi AI"]??(i==null?void 0:i.aiScore)??"",C=w["Kelengkapan LKS (%)"]??"",F=String(w["Model AI"]||(i==null?void 0:i.model)||""),V=String(w["Ringkasan AI"]??l.summary??(i==null?void 0:i.summary)??"-"),z=rt(w.Miskonsepsi??l.misconception??(i==null?void 0:i.misconception)),L=String(w["Umpan Balik Siswa"]??""),H=String(w["Saran Guru"]??l.teacherAdvice??"-"),G=String(w["Pesan Error"]??(i==null?void 0:i.error)??""),Y=String(y.Status||(Be.includes(i==null?void 0:i.review)?i==null?void 0:i.review:"Disetujui")),re=y["Nilai Akhir"]!==void 0&&y["Nilai Akhir"]!==""?String(y["Nilai Akhir"]):(i==null?void 0:i.finalScore)!==void 0?String(i.finalScore):"",ie=String(y["Catatan Guru"]??""),se=String(l.name||(i==null?void 0:i.name)||"Siswa"),le=String(l.className||(i==null?void 0:i.className)||""),T=String((i==null?void 0:i.nis)||""),ne=(i==null?void 0:i.identityConfirmed)===!1,K=[["practice","Latihan Mandiri"],["lkpd","LKPD & Esai"],["quiz","Evaluasi PG"],["reflection","Refleksi"]];r.innerHTML=`
      <div class="p-5 border-b border-hairline flex items-start justify-between gap-3 shrink-0">
        <div class="min-w-0">
          <p class="font-mono text-[11px] text-muted truncate">${s(le)}${T?` - NIS ${s(T)}`:""} - ${s(l.media||(i==null?void 0:i.media)||"")}</p>
          <h2 class="font-serif text-xl font-bold text-ink truncate">${s(se)}</h2>
        </div>
        <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded-lg border border-hairline text-xs shrink-0 hover:border-accent">Tutup</button>
      </div>
      <div class="p-5 flex-1 overflow-y-auto space-y-5 text-sm">
        <section class="p-4 rounded-xl bg-subtle border border-hairline space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span class="px-2 py-0.5 rounded ${Ge(O)}">${s(O)}</span>
            <div class="flex flex-wrap gap-3 text-muted tabular-nums">
              ${k!==""?`<span>Skor AI: <strong class="text-ink">${s(k)}</strong></span>`:""}
              ${C!==""?`<span>LKS: <strong class="text-ink">${s(C)}%</strong></span>`:""}
              ${F?`<span>${s(F)}</span>`:""}
            </div>
          </div>
          <p class="text-ink leading-relaxed">${s(V)}</p>
          <p class="p-2.5 rounded-lg ${z?"status-warn":"status-ok"} text-xs font-medium">Miskonsepsi: ${s(z||"Tidak terdeteksi")}</p>
          ${L?`<p class="text-xs text-ink"><span class="font-mono text-muted">Umpan Balik Siswa:</span> ${s(L)}</p>`:""}
          <p class="text-xs text-muted"><span class="font-mono">Saran Guru:</span> ${s(H)}</p>
          ${G?`<p class="p-2 rounded status-warn text-xs font-mono">${s(G)}</p>`:""}
        </section>

        <section class="space-y-3">
          <div class="flex items-center gap-1.5 overflow-x-auto border-b border-hairline pb-2 text-xs" role="tablist">
            ${K.map(([n,x])=>`<button type="button" role="tab" aria-selected="${ee===n?"true":"false"}" data-detail-tab="${n}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${ee===n?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${s(x)}</button>`).join("")}
          </div>
          <div data-role="detail-tab-body" class="space-y-2.5"></div>
        </section>
      </div>
      <div class="p-4 border-t border-hairline bg-surface space-y-3 shrink-0">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <select id="review-status" aria-label="Status Pemeriksaan" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm">
            ${Be.map(n=>`<option value="${n}" ${Y===n?"selected":""}>${n}</option>`).join("")}
          </select>
          <input id="review-score" type="number" min="0" max="100" value="${s(re)}" placeholder="Nilai Akhir (0-100)" aria-label="Nilai Akhir" class="px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono tabular-nums text-sm" />
          <input id="review-note" type="text" value="${s(ie)}" placeholder="Catatan guru" aria-label="Catatan Guru" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm" />
        </div>
        <div class="space-y-2 text-xs">
          <label class="inline-flex items-center gap-2 text-muted">
            <input id="review-confirm-identity" type="checkbox" class="accent-[#0F5C59]" />
            <span>Konfirmasi identitas siswa${ne?" (disarankan)":""}</span>
          </label>
          <div id="review-identity-fields" class="hidden grid grid-cols-2 gap-2">
            <input id="review-student-name" type="text" value="${s(se)}" placeholder="Nama terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas text-xs" />
            <input id="review-student-nis" type="text" value="${s(T)}" placeholder="NIS terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas font-mono text-xs" />
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" id="btn-save-review" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Simpan Review</button>
          <button type="button" id="btn-reopen" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Buka Revisi 1x</button>
          <button type="button" id="btn-retry-ai" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Ulang Analisis AI</button>
        </div>
        <p id="review-feedback" role="status" class="hidden text-xs font-medium px-2.5 py-1.5 rounded-lg"></p>
      </div>
    `;const e=(n,x="ok")=>{const v=r.querySelector("#review-feedback");v&&(v.textContent=n,v.className=`text-xs font-medium px-2.5 py-1.5 rounded-lg ${x==="ok"?"status-ok":x==="warn"?"status-warn":"status-info"}`)};Me(),(g=r.querySelector("#btn-close-pane"))==null||g.addEventListener("click",Ae),r.querySelectorAll("[data-detail-tab]").forEach(n=>n.addEventListener("click",()=>{ee=n.dataset.detailTab,r.querySelectorAll("[data-detail-tab]").forEach(x=>{const v=x,u=v.dataset.detailTab===ee;v.setAttribute("aria-selected",u?"true":"false"),v.className=`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${u?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}`}),Me()}));const a=r.querySelector("#review-confirm-identity"),c=r.querySelector("#review-identity-fields");a.addEventListener("change",()=>{c.classList.toggle("hidden",!a.checked)}),(f=r.querySelector("#btn-save-review"))==null||f.addEventListener("click",async n=>{const x=n.currentTarget,v=r.querySelector("#review-status").value,u=r.querySelector("#review-score").value.trim(),E=u===""?"":Number(u),I=r.querySelector("#review-note").value,M={id:te,status:v,score:E,note:I};a.checked&&(M.identityConfirmed=!0,M.studentName=r.querySelector("#review-student-name").value.trim(),M.nis=r.querySelector("#review-student-nis").value.trim()),x.disabled=!0;try{await j("review",d,M),p=await j("dashboardFast",d),a.checked&&await ae(!0),Ue(),be(),e("Review guru tersimpan.","ok"),S("Review guru tersimpan.","ok")}catch(ve){const Le=D(ve,"Gagal menyimpan review guru.");e(Le,"warn"),S(Le,"warn")}finally{x.disabled=!1}}),(h=r.querySelector("#btn-reopen"))==null||h.addEventListener("click",async n=>{const x=n.currentTarget;x.disabled=!0;try{const v=R;await ae();const u=p.results.find(I=>I.id===te)||i;let E=Re(u,U);if(!E&&v&&(await ae(!0),E=Re(u,U)),!E){const I="Peserta tugas tidak ditemukan untuk pengumpulan ini.";e(I,"warn"),S(I,"warn");return}await j("reopen",d,{id:E.id}),await ae(!0),e("Izin revisi 1x dibuka.","ok"),S("Izin revisi 1x dibuka.","ok")}catch(v){const u=D(v,"Gagal membuka izin revisi.");e(u,"warn"),S(u,"warn")}finally{x.disabled=!1}}),($=r.querySelector("#btn-retry-ai"))==null||$.addEventListener("click",async n=>{const x=n.currentTarget;x.disabled=!0;try{await j("retryAI",d,{id:te}),e("Analisis AI diantrekan ulang.","ok"),S("Analisis AI diantrekan ulang.","ok")}catch(v){const u=D(v,"Gagal mengantrekan ulang analisis AI.");e(u,"warn"),S(u,"warn")}finally{x.disabled=!1}})};De()}const _e=document.getElementById("teacher-app");if(_e){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}it(_e)}
