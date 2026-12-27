import{t as N,g as Le,S as Oe,a as Ve,b as We,c as Qe,d as Ye,G as Ze,e as et,f as tt,h as at,i as st}from"./shareLink-CR5p3Mh0.js";const Be=["Disetujui","Dikoreksi","Perlu tindak lanjut"],nt=["SELESAI","MENUNGGU","GAGAL","COBA_LAGI","BELUM_DIANTREKAN"];function s(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function rt(){const t=window;return Array.isArray(t.__pkFallbackMediaCatalog)?t.__pkFallbackMediaCatalog:[]}function Ce(t){return String(t["ID Pengumpulan"]??"")}function it(t){if(t["Kelas JSON"])try{const c=JSON.parse(String(t["Kelas JSON"]));if(Array.isArray(c))return c.map(p=>String(p).trim()).filter(Boolean)}catch{}return String(t.Kelas??"").split(",").map(c=>c.trim()).filter(Boolean)}function Pe(t){if(t.classCodes&&typeof t.classCodes=="object")return t.classCodes;if(t["Kode Kelas JSON"])try{const c=JSON.parse(String(t["Kode Kelas JSON"]));if(c&&typeof c=="object")return c}catch{}return{}}function lt(t){if(!t)return"";const c=new Date(t);if(Number.isNaN(c.getTime()))return"";const p=z=>String(z).padStart(2,"0");return`${c.getFullYear()}-${p(c.getMonth()+1)}-${p(c.getDate())}T${p(c.getHours())}:${p(c.getMinutes())}`}function Ge(t){if(!t)return"-";const c=new Date(t);return Number.isNaN(c.getTime())?String(t):c.toLocaleString("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}function Fe(t){return t==="SELESAI"?"status-ok":t==="GAGAL"||t==="COBA_LAGI"?"status-warn":"status-info"}function ot(t){if(Array.isArray(t)){const c=t.map(p=>String(p??"").trim()).filter(Boolean);return c.length?c.join("; "):""}return String(t??"").trim()}function He(t){return Array.isArray(t)?t.filter(c=>c&&typeof c=="object"):t&&typeof t=="object"?Object.entries(t).map(([c,p])=>p&&typeof p=="object"?{id:c,...p}:{id:c,catatan:String(p??"")}):[]}function Re(t,c){if(!t)return;const p=String(t.name||"").trim().toLowerCase(),z=String(t.nis||"").replace(/^'/,"").trim(),J=String(t.className||"").trim();return c.find(R=>{const Y=String(R.taskId||"")===String(t.taskId||""),$=!J||String(R.className||"").trim()===J,W=!!z&&String(R.nis||"").replace(/^'/,"").trim()===z,I=!!p&&String(R.name||"").trim().toLowerCase()===p;return Y&&$&&(W||I)})}function Ie(t){const c=[];t.skor!==void 0&&t.skor!==""&&c.push(`Skor AI: ${String(t.skor)}`),t.status&&c.push(String(t.status));const p=t.catatan||t.komentar||t.umpanBalik||"";return p&&c.push(String(p)),c.join(" - ")}function D(t,c){return t instanceof Error&&t.message?t.message:c}function dt(t){let c="",p={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},z=[],J=[],R=!1,Y=!1,$=!1,W="",I={},Z=[],oe=new Set,_=[],O=[],de=!1,ce=new Set,B="results",ee="practice",me="",ge="",fe="",xe="",he="",ye="",X="",te="",ue=null,Ne=!1;const je=()=>p.media&&p.media.length?p.media:rt(),Ue=()=>p.results.filter(l=>!(me&&l.className!==me||ge&&String(l.taskId||"")!==ge||fe&&l.aiStatus!==fe||xe&&!`${l.name} ${l.nis} ${l.className} ${l.task}`.toLowerCase().includes(xe))),S=(l,r="info")=>{const b=t.querySelector("#teacher-toast");b&&(b.textContent=l,b.className=`p-3 rounded-lg text-xs font-medium border border-hairline ${r==="ok"?"status-ok":r==="warn"?"status-warn":"status-info"}`)},ae=async(l=!1)=>{if(R&&!l)return;const r=await N("taskData",c);z=Array.isArray(r)?r:[],R=!0},Te=async(l=!1)=>{if(Y&&!l)return;const r=await N("studentData",c);J=Array.isArray(r)?r:[],Y=!0},Ee=l=>l.id||l.mediaId||"",qe=l=>l.length>0?l:je().map(r=>({id:r.id,mediaId:r.id,title:r.title,subject:"Kimia",grade:"",topic:"",format:"JSON",url:"",description:"",date:"",folderId:""})),Se=()=>{const l={...I,learningOrder:_.length?_:I.learningOrder,chapterOrder:O.length?O:I.chapterOrder},r=et(Z,l),b=tt(r,l),o=new Set(Oe.map(k=>k.id)),i=Le(l,Z).filter(k=>!o.has(k.id)),L=new Map((l.chapterOrder||[]).map((k,q)=>[k,q])),v={10:{label:"Kelas 10",phase:"Fase E"},11:{label:"Kelas 11",phase:"Fase F"},12:{label:"Kelas 12",phase:"Fase F"},umum:{label:"Lintas Kelas",phase:"Pengayaan"}};for(const k of i){let q=b.find(P=>P.gradeKey===k.gradeKey);q||(q={gradeKey:k.gradeKey,gradeLabel:v[k.gradeKey].label,phaseLabel:v[k.gradeKey].phase,chapters:[]},b.push(q)),q.chapters.some(P=>P.chapter.id===k.id)||(q.chapters.push({gradeKey:k.gradeKey,gradeLabel:k.gradeLabel,chapter:{id:k.id,name:k.name,desc:k.desc,order:k.order},items:[]}),q.chapters.sort((P,V)=>{const U=L.get(P.chapter.id),A=L.get(V.chapter.id);return U!==void 0&&A!==void 0&&U!==A?U-A:P.chapter.order-V.chapter.order}))}const F=k=>k==="10"?1:k==="11"?2:k==="12"?3:4;return b.sort((k,q)=>F(k.gradeKey)-F(q.gradeKey)),b},pe=()=>{const l=Se(),r=[],b=[];for(const o of l)for(const i of o.chapters){r.push(i.chapter.id);for(const L of i.items)b.push(Ee(L))}O=r,_=b},Ke=async(l=!1)=>{if(!($&&!l))try{const[r,b]=await Promise.all([at(!0),st().catch(()=>[])]);I=r||{},Z=qe(Array.isArray(b)?b:[]);const o=new Set;r.hidden&&typeof r.hidden=="object"&&Object.entries(r.hidden).forEach(([i,L])=>{L&&o.add(i)}),oe=o,de=!1,ce=new Set,O=Array.isArray(r.chapterOrder)?r.chapterOrder.map(i=>String(i)):[],_=Array.isArray(r.learningOrder)?r.learningOrder.map(i=>String(i)):[],pe(),$=!0,W=""}catch(r){throw $=!1,W=`Gagal memuat pengaturan katalog (${D(r,"koneksi terputus")}). Penyimpanan dinonaktifkan agar pengaturan lama tidak tertimpa.`,r}},be=()=>{const l=t.querySelector("#results-tbody"),r=t.querySelector("#results-count");if(!l)return;const b=Ue();if(r&&(r.textContent=`Menampilkan ${b.length} dari ${p.results.length} pengumpulan`),!b.length){l.innerHTML='<tr><td colspan="6" class="p-6 text-center text-xs text-muted">Tidak ada pengumpulan yang sesuai filter.</td></tr>';return}l.innerHTML=b.map(o=>`
      <tr data-sub-id="${s(o.id)}" class="cursor-pointer hover:bg-subtle/70 transition-colors">
        <td class="p-3 align-top">
          <div class="font-semibold text-ink">${s(o.name)}</div>
          <div class="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted">
            <span>${s(o.className)}</span>
            ${o.nis?`<span>NIS ${s(o.nis)}</span>`:""}
            ${o.identityConfirmed===!1?'<span class="px-1.5 py-0.5 rounded status-warn">Perlu verifikasi</span>':""}
          </div>
        </td>
        <td class="p-3 align-top">
          <div class="text-ink">${s(o.task)}</div>
          <div class="mt-0.5 font-mono text-[11px] text-muted">${s(Ge(o.time))}${o.late?" - Terlambat":""}</div>
        </td>
        <td class="p-3 align-top text-right font-mono tabular-nums">${s(o.quiz===""||o.quiz===void 0?"-":o.quiz)}</td>
        <td class="p-3 align-top text-right font-mono tabular-nums">${s(o.aiScore===""||o.aiScore===void 0?"-":o.aiScore)}</td>
        <td class="p-3 align-top"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${Fe(String(o.aiStatus||""))}">${s(o.aiStatus||"BELUM_DIANTREKAN")}</span></td>
        <td class="p-3 align-top">
          <div class="text-ink">${s(o.review||"Belum diperiksa")}</div>
          ${o.finalScore!==""&&o.finalScore!==void 0?`<div class="font-mono tabular-nums text-[11px] text-accent font-semibold">Nilai: ${s(o.finalScore)}</div>`:""}
        </td>
      </tr>`).join(""),l.querySelectorAll("tr[data-sub-id]").forEach(o=>o.addEventListener("click",()=>void Je(String(o.dataset.subId||""))))},we=()=>{const l=t.querySelector("#students-tbody");if(!l)return;const r=J.filter(b=>!(he&&b.className!==he||ye&&!`${b.name} ${b.nis} ${b.className}`.toLowerCase().includes(ye)));if(!r.length){l.innerHTML=`<tr><td colspan="5" class="p-6 text-center text-xs text-muted">${Y?"Tidak ada siswa yang sesuai filter.":"Memuat daftar siswa..."}</td></tr>`;return}l.innerHTML=r.map(b=>`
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
      </tr>`).join(""),l.querySelectorAll("[data-toggle-student]").forEach(b=>b.addEventListener("click",async()=>{const o=b,i=String(o.dataset.toggleStudent||""),L=o.dataset.nextActive==="true";o.disabled=!0;try{await N("setStudentActive",c,{id:i,active:L}),J=J.map(v=>v.id===i?{...v,active:L}:v),we(),S(L?"Siswa diaktifkan.":"Siswa dinonaktifkan.","ok"),p=await N("dashboardFast",c)}catch(v){S(D(v,"Gagal memperbarui status siswa."),"warn"),o.disabled=!1}}))},Me=()=>{var U;const l=t.querySelector('[data-role="detail-tab-body"]');if(!l||!ue)return;const r=ue.answers||{},b=r.jawaban||r,o=b.isianLain||{},i=b.esai||{},L=b.lks||{},v=b.refleksi||{},F=Array.isArray(b.kuis)?b.kuis:[];let k=[],q=[];const P=(U=ue.analysis)==null?void 0:U["Detail Penilaian JSON"];if(typeof P=="string"&&P.trim())try{const A=JSON.parse(P);k=He(A.penilaianEsai),q=He(A.catatanLks)}catch{}const V=(A,H)=>A.find(G=>String(G.id||G.item||G.kunci||"").toLowerCase()===H.toLowerCase());if(ee==="practice"){const A=Object.entries(o);l.innerHTML=A.length?A.map(([H,G])=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
              <p class="font-mono text-[11px] text-muted">${s(H)}</p>
              <p class="mt-1 whitespace-pre-wrap text-ink">${s(G)}</p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada isian latihan mandiri.</p>'}else if(ee==="lkpd"){const A=Object.entries(L),H=Object.entries(i),G=new Set,Q=new Set,re=A.map(([E,ne])=>{const K=V(q,E);K&&(K.id||K.item||K.kunci)&&G.add(String(K.id||K.item||K.kunci).toLowerCase());const e=K?Ie(K):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">LKPD &middot; ${s(E)}</p>
              <p class="whitespace-pre-wrap text-ink">${s(ne)}</p>
              ${e?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Catatan AI: ${s(e)}</p>`:""}
            </div>`}).join(""),ie=H.map(([E,ne])=>{const K=V(k,E);K&&(K.id||K.item||K.kunci)&&Q.add(String(K.id||K.item||K.kunci).toLowerCase());const e=K?Ie(K):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">Esai &middot; ${s(E)}</p>
              <p class="whitespace-pre-wrap text-ink">${s(ne)}</p>
              ${e?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Penilaian AI: ${s(e)}</p>`:""}
            </div>`}).join(""),se=[...q.filter(E=>!G.has(String(E.id||E.item||E.kunci||"").toLowerCase())),...k.filter(E=>!Q.has(String(E.id||E.item||E.kunci||"").toLowerCase()))].map(E=>Ie(E)).filter(Boolean),le=se.length?`<div class="p-3 rounded-lg border border-hairline bg-subtle space-y-1"><p class="font-mono text-[11px] text-muted uppercase">Catatan AI Tambahan</p>${se.map(E=>`<p class="text-xs text-ink">${s(E)}</p>`).join("")}</div>`:"";l.innerHTML=re||ie||le?`<div class="space-y-2.5">${re}${ie}${le}</div>`:'<p class="text-xs text-muted">Belum ada data LKPD atau esai analisis.</p>'}else if(ee==="quiz")l.innerHTML=F.length?F.map((A,H)=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1">
              <div class="flex items-start justify-between gap-2">
                <p class="font-mono text-[11px] text-muted">Soal ${s(A.nomor??H+1)}</p>
                <span class="px-2 py-0.5 rounded font-mono text-[11px] ${A.benar?"status-ok":"status-warn"}">${A.benar?"Benar":"Salah"}</span>
              </div>
              <p class="text-sm text-ink">${s(A.pertanyaan||"-")}</p>
              <p class="text-xs text-muted">Jawaban siswa: <span class="font-medium text-ink">${s(A.jawaban||"-")}</span></p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada jawaban evaluasi pilihan ganda.</p>';else{const A=Object.entries(v),H=r.laporanTeks?String(r.laporanTeks):"";A.length?l.innerHTML=A.map(([G,Q])=>`
          <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
            <p class="font-mono text-[11px] text-muted">${s(G)}</p>
            <p class="mt-1 whitespace-pre-wrap text-ink">${s(Q)}</p>
          </div>`).join(""):H?l.innerHTML=`<pre class="p-3 rounded-lg border border-hairline bg-canvas/50 text-xs whitespace-pre-wrap font-mono">${s(H)}</pre>`:l.innerHTML='<p class="text-xs text-muted">Belum ada refleksi siswa.</p>'}},$e=()=>{const l=t.querySelector('[data-role="slide-over"]'),r=t.querySelector('[data-role="slide-backdrop"]');l==null||l.classList.add("hidden"),r==null||r.classList.add("hidden"),te="",ue=null},De=()=>{t.innerHTML=`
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
    `;const l=t.querySelector("#teacher-password"),r=t.querySelector("#btn-login"),b=async()=>{const o=t.querySelector("#teacher-msg");o.textContent="Memeriksa kredensial...",r.disabled=!0;try{const i=await N("loginDashboard","",{password:l.value});c=i.token,p=i.dashboard||{results:[],tasks:[],classes:[],media:[]},z=Array.isArray(p.participants)?p.participants:[],J=Array.isArray(p.students)?p.students:[],R=!1,Y=!1,$=!1,W="",B="results",j()}catch(i){o.textContent=D(i,"Gagal masuk."),r.disabled=!1}};r.addEventListener("click",()=>void b()),l.addEventListener("keydown",o=>{o.key==="Enter"&&b()})},ze=()=>{const l=p.results.length,r=p.results.filter(v=>v.aiStatus==="SELESAI").length,b=p.results.filter(v=>v.review==="Belum diperiksa").length,o=p.results.map(v=>v.finalScore!==""&&v.finalScore!==void 0?Number(v.finalScore):Number(v.quiz)).filter(v=>Number.isFinite(v)),i=o.length?(o.reduce((v,F)=>v+F,0)/o.length).toFixed(1):"0.0",L={total:String(l),aiDone:String(r),unreviewed:String(b),avg:i};Object.entries(L).forEach(([v,F])=>{const k=t.querySelector(`[data-metric="${v}"]`);k&&(k.textContent=F)})},j=()=>{var F,k,q,P,V,U,A,H,G,Q,re,ie,se,le,E,ne,K;const l=p.results.length,r=p.results.filter(e=>e.aiStatus==="SELESAI").length,b=p.results.filter(e=>e.review==="Belum diperiksa").length,o=p.results.map(e=>e.finalScore!==""&&e.finalScore!==void 0?Number(e.finalScore):Number(e.quiz)).filter(e=>Number.isFinite(e)),i=o.length?(o.reduce((e,a)=>e+a,0)/o.length).toFixed(1):"0.0",L=[["results","Hasil & Analisis AI"],["tasks","Tugas & Kode Kelas"],["students","Daftar Siswa"],["catalog","Katalog Media"]];t.innerHTML=`
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div class="flex items-center gap-5 min-w-0">
            <a href="./index.html" class="font-serif text-lg font-bold tracking-tight text-ink whitespace-nowrap">Ruang Guru</a>
            <nav aria-label="Menu Ruang Guru" class="hidden md:flex items-center gap-1 text-xs">
              ${L.map(([e,a])=>`<button type="button" data-tab="${e}" aria-current="${B===e?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${B===e?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${s(a)}</button>`).join("")}
            </nav>
          </div>
          <div class="flex items-center gap-2 text-xs shrink-0">
            <button id="theme-toggle" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Tema</button>
            <button id="btn-refresh" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline hover:border-accent">Segarkan</button>
            <button id="btn-logout" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Keluar</button>
          </div>
        </div>
        <nav aria-label="Menu Ruang Guru Mobile" class="md:hidden border-t border-hairline px-3 py-2 flex items-center gap-1.5 overflow-x-auto text-xs bg-surface">
          ${L.map(([e,a])=>`<button type="button" data-tab="${e}" aria-current="${B===e?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap shrink-0 ${B===e?"bg-accent text-white":"border border-hairline text-muted"}">${s(a)}</button>`).join("")}
        </nav>
      </header>
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <p id="teacher-toast" role="status" class="hidden"></p>
        <div data-role="tab-content" class="space-y-5"></div>
      </main>
      <div data-role="slide-backdrop" class="hidden fixed inset-0 z-30 bg-black/25"></div>
      <aside data-role="slide-over" role="dialog" aria-modal="true" aria-label="Detail Analisis Siswa" class="hidden fixed inset-y-0 right-0 z-40 w-full max-w-xl bg-surface border-l border-hairline shadow-2xl flex flex-col"></aside>
    `;const v=t.querySelector('[data-role="tab-content"]');if(B==="results")v.innerHTML=`
        <section class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Ringkasan Metrik">
          ${[["total","Total Pengumpulan",l,"text-ink"],["aiDone","Analisis AI Selesai",r,"text-accent"],["unreviewed","Belum Diperiksa",b,"text-amberlab"],["avg","Rata-rata Skor",i,"text-ink"]].map(([e,a,d,m])=>`
            <div class="p-4 rounded-xl bg-surface border border-hairline">
              <p class="text-xs text-muted">${s(a)}</p>
              <p data-metric="${e}" class="mt-1 font-mono tabular-nums text-2xl font-bold ${m}">${s(d)}</p>
            </div>`).join("")}
        </section>
        <section class="flex flex-wrap items-center gap-2 text-xs" aria-label="Filter Hasil">
          <select id="filter-class" aria-label="Filter Kelas" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Kelas</option>
            ${p.classes.map(e=>`<option value="${s(e)}" ${me===e?"selected":""}>${s(e)}</option>`).join("")}
          </select>
          <select id="filter-task" aria-label="Filter Tugas" class="px-3 py-2 rounded-lg border border-hairline bg-surface max-w-[220px]">
            <option value="">Semua Tugas</option>
            ${p.tasks.map(e=>{const a=Ce(e),d=String(e.Judul||e.title||a);return`<option value="${s(a)}" ${ge===a?"selected":""}>${s(d)}</option>`}).join("")}
          </select>
          <select id="filter-status" aria-label="Filter Status AI" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Status AI</option>
            ${nt.map(e=>`<option value="${e}" ${fe===e?"selected":""}>${e}</option>`).join("")}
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
      `,be();else if(B==="tasks"){const e=je(),a=X?p.tasks.find(n=>Ce(n)===X):void 0,d=a?it(a):[],m=a?Pe(a):{},g=Object.entries(m).map(([n,f])=>`${n}=${f}`).join(`
`),x=a?String(a["ID Media"]||a.mediaId||""):"",h=a?a.Terbuka===!0:!0,w=a?a["Izinkan Terlambat"]===!0:!1;v.innerHTML=`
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
                ${e.map(n=>`<option value="${s(n.id)}" ${x===n.id?"selected":""}>${s(n.title)}</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label for="task-classes" class="block font-medium text-muted">Kelas (pisahkan dengan koma)</label>
              <input id="task-classes" type="text" value="${s(d.join(", "))}" placeholder="X-1, X-2" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
              ${p.classes.length?`<div class="flex flex-wrap gap-1 pt-1">${p.classes.map(n=>`<button type="button" data-pick-class="${s(n)}" class="px-2 py-0.5 rounded border border-hairline bg-subtle font-mono text-[11px] hover:border-accent">+ ${s(n)}</button>`).join("")}</div>`:""}
            </div>
            <div class="space-y-1">
              <label for="task-due" class="block font-medium text-muted">Tenggat (opsional)</label>
              <input id="task-due" type="datetime-local" value="${s(lt(a==null?void 0:a.Tenggat))}" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
            </div>
            <div class="space-y-1 md:col-span-2">
              <label for="task-custom-codes" class="block font-medium text-muted">Kode Kelas Khusus (opsional, format per baris: Kelas=KODE)</label>
              <textarea id="task-custom-codes" rows="2" placeholder="Kosongkan untuk dibuat otomatis" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono text-xs">${s(g)}</textarea>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex flex-wrap gap-4 text-xs">
              <label class="inline-flex items-center gap-2"><input id="task-open" type="checkbox" ${h?"checked":""} class="accent-[#0F5C59]" /><span>Tugas terbuka</span></label>
              <label class="inline-flex items-center gap-2"><input id="task-allow-late" type="checkbox" ${w?"checked":""} class="accent-[#0F5C59]" /><span>Izinkan terlambat</span></label>
            </div>
            <button id="btn-save-task" type="button" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">${a?"Perbarui Tugas":"Simpan Tugas"}</button>
          </div>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Daftar Tugas">
          ${p.tasks.length?p.tasks.map(n=>{const f=Ce(n),y=Pe(n),u=n.Status==="NONAKTIF",T=z.filter(M=>String(M.taskId)===f),C=T.filter(M=>M.submitted).length;return`
                  <article class="p-5 rounded-xl bg-surface border border-hairline flex flex-col justify-between gap-4">
                    <div class="space-y-2.5">
                      <div class="flex items-start justify-between gap-2">
                        <h3 class="font-serif text-lg font-bold leading-snug text-ink">${s(n.Judul||n.title||"Tugas")}</h3>
                        <span class="px-2 py-0.5 rounded font-mono text-[10px] shrink-0 ${u?"status-warn":"status-ok"}">${u?"NONAKTIF":"AKTIF"}</span>
                      </div>
                      <p class="font-mono text-[11px] text-muted">${s(n["ID Media"]||n.mediaId||"-")}</p>
                      <div class="flex flex-wrap gap-3 text-xs font-mono tabular-nums text-muted">
                        <span>Pengumpulan: ${s(n.submissionCount??0)}</span>
                        ${R?`<span>Peserta: ${C}/${T.length}</span>`:""}
                      </div>
                      ${n.Tenggat?`<p class="text-[11px] font-mono text-muted">Tenggat: ${s(Ge(n.Tenggat))}</p>`:""}
                      <div class="space-y-1.5 pt-1">
                        ${Object.entries(y).map(([M,ve])=>`
                          <div class="flex items-center justify-between gap-2 text-xs px-2.5 py-1.5 rounded bg-subtle font-mono">
                            <span class="truncate">${s(M)}: ${s(ve)}</span>
                            <button type="button" data-copy-code="${s(ve)}" class="text-accent hover:underline shrink-0">Salin</button>
                          </div>`).join("")||'<p class="text-xs text-muted">Belum ada kode kelas.</p>'}
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-2 pt-3 border-t border-hairline text-xs">
                      <button type="button" data-edit-task="${s(f)}" class="px-2.5 py-1 rounded-lg border border-hairline hover:border-accent">Ubah</button>
                      ${u?"":`<button type="button" data-archive-task="${s(f)}" class="px-2.5 py-1 rounded-lg border border-hairline text-amberlab hover:border-amberlab">Arsipkan</button>`}
                      <button type="button" data-delete-task="${s(f)}" class="px-2.5 py-1 rounded-lg border border-hairline text-muted hover:text-ink">Hapus</button>
                    </div>
                  </article>`}).join(""):'<p class="text-sm text-muted col-span-full">Belum ada tugas. Buat tugas baru di formulir di atas.</p>'}
        </section>
      `}else if(B==="students"){const e=Array.from(new Set([...p.classes,...J.map(a=>a.className)].filter(Boolean))).sort();v.innerHTML=`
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
      `,we()}else{Z.length||(Z=qe([]));const e=Se(),a=Le(I,Z),d=new Set(Oe.map(x=>x.id)),m=["10","11","12","umum"].map(x=>{const h=x==="10"?"Kelas 10 (Fase E)":x==="11"?"Kelas 11 (Fase F)":x==="12"?"Kelas 12 (Fase F)":"Lintas Kelas",w=a.filter(n=>n.gradeKey===x);return{label:h,opts:w}}),g=(x,h)=>`
        <select data-move-chapter="${s(x)}" aria-label="Pindahkan bab materi" ${$?"":"disabled"} class="px-2 py-1 rounded-lg border border-hairline bg-canvas text-[11px] text-ink max-w-[200px] sm:max-w-[225px] truncate cursor-pointer disabled:opacity-40">
          ${m.map(w=>`<optgroup label="${s(w.label)}">${w.opts.map(n=>`<option value="${s(n.id)}" ${n.id===h?"selected":""}>${s(n.name)}</option>`).join("")}</optgroup>`).join("")}
        </select>`;v.innerHTML=`
        <section class="p-5 rounded-xl bg-surface border border-hairline space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <h2 class="font-serif text-xl font-bold text-ink">Katalog Media &amp; Urutan Pembelajaran</h2>
              <p class="text-xs text-muted max-w-2xl leading-relaxed">Hanya guru yang dapat memindahkan bab, mengubah urutan bab/materi (<span class="font-mono">learningOrder</span> &amp; <span class="font-mono">chapterOrder</span>), dan mengatur visibilitas. Siswa hanya dapat membintangi dan melihat materi terakhir yang dipelajari.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button id="btn-sync-drive" type="button" class="px-3 py-2 rounded-lg border border-accent/40 bg-subtle/60 text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors">Sinkronisasi Drive</button>
              <button id="btn-reset-catalog-order" type="button" ${$?"":"disabled"} class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-medium text-muted hover:text-ink hover:border-accent disabled:opacity-40 disabled:cursor-not-allowed">Reset Urutan Bawaan</button>
              <button id="btn-save-catalog" type="button" ${$?"":"disabled"} class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed">Simpan Pengaturan Katalog</button>
            </div>
          </div>
          <div class="p-4 rounded-xl border border-hairline bg-canvas space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-xs font-semibold uppercase tracking-wide text-accent">Buat Bab Baru</h3>
              <span class="text-[11px] text-muted">Misalnya: <strong class="text-ink">Persiapan SAS</strong> untuk tiap jenjang kelas</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-[190px_1fr_1fr_auto] gap-2.5 items-center">
              <select id="new-chapter-grade" ${$?"":"disabled"} aria-label="Pilih jenjang kelas untuk bab baru" class="px-3 py-2 rounded-lg border border-hairline bg-surface text-xs text-ink disabled:opacity-40">
                <option value="all-grades">Semua Jenjang (Kelas 10, 11, 12)</option>
                <option value="10">Kelas 10 (Fase E)</option>
                <option value="11">Kelas 11 (Fase F)</option>
                <option value="12">Kelas 12 (Fase F)</option>
                <option value="umum">Lintas Kelas</option>
              </select>
              <input id="new-chapter-name" type="text" maxlength="120" ${$?"":"disabled"} placeholder="Nama bab (cth: Persiapan SAS)" class="px-3 py-2 rounded-lg border border-hairline bg-surface text-xs text-ink disabled:opacity-40" />
              <input id="new-chapter-desc" type="text" maxlength="180" ${$?"":"disabled"} placeholder="Deskripsi singkat (opsional)" class="px-3 py-2 rounded-lg border border-hairline bg-surface text-xs text-ink disabled:opacity-40" />
              <button id="btn-add-chapter" type="button" ${$?"":"disabled"} class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed shrink-0">+ Tambah Bab</button>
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
          ${W?`<p data-role="catalog-settings-note" role="alert" class="p-3 rounded-lg bg-subtle border border-amberlab/40 text-xs font-medium text-amberlab">${s(W)}</p>`:$?"":'<p data-role="catalog-settings-note" class="text-xs text-muted">Memuat pengaturan katalog saat ini sebelum penyimpanan diaktifkan...</p>'}
          <div class="space-y-5">
            ${e.length?e.map(x=>`
                  <div class="space-y-2.5">
                    <h3 class="font-serif text-lg font-bold text-ink pb-1.5 border-b border-hairline flex items-baseline justify-between gap-2">
                      <span>${s(x.gradeLabel)} <span class="font-mono text-[11px] font-semibold text-accent">${s(x.phaseLabel)}</span></span>
                      <span class="font-mono text-[11px] font-normal text-muted">${x.chapters.length} bab</span>
                    </h3>
                    <div class="space-y-3">
                      ${x.chapters.map((h,w)=>{const n=h.chapter.id;return`
                        <div class="rounded-xl border border-hairline bg-canvas overflow-hidden" data-teacher-chapter="${s(n)}">
                          <div class="px-3.5 py-2.5 bg-subtle/60 border-b border-hairline flex flex-wrap items-center justify-between gap-2">
                            <div class="min-w-0">
                              <span class="font-semibold text-sm text-ink">${s(h.chapter.name)}</span>
                              ${d.has(n)?"":`<span class="ml-1.5 px-1.5 py-0.5 rounded bg-accent/15 text-accent font-mono text-[9.5px] font-semibold">${n.startsWith("folder-")?"Folder Drive":"Bab Kustom"}</span>`}
                              <span class="ml-2 font-mono text-[10px] text-muted">${h.items.length} materi</span>
                            </div>
                            <div class="flex items-center gap-1 shrink-0">
                              ${!d.has(n)&&!n.startsWith("folder-")&&h.items.length===0?`<button type="button" data-ch-delete="${s(n)}" ${$?"":"disabled"} title="Hapus bab kustom kosong" class="px-2 py-1 rounded border border-amberlab/40 bg-surface font-mono text-[11px] text-amberlab hover:bg-amberlab/10 disabled:opacity-35">Hapus</button>`:""}
                              <button type="button" data-ch-move="${s(n)}" data-grade-key="${s(x.gradeKey)}" data-dir="up" ${w===0||!$?"disabled":""} title="Naikkan urutan bab" class="px-2 py-1 rounded border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↑ Bab</button>
                              <button type="button" data-ch-move="${s(n)}" data-grade-key="${s(x.gradeKey)}" data-dir="down" ${w===x.chapters.length-1||!$?"disabled":""} title="Turunkan urutan bab" class="px-2 py-1 rounded border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↓ Bab</button>
                            </div>
                          </div>
                          <div class="divide-y divide-hairline bg-surface">
                            ${h.items.length?h.items.map((f,y)=>{const u=Ee(f),T=Ve(f.format);return`
                              <div class="px-3.5 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 text-sm" data-catalog-row="${s(u)}">
                                <label class="flex items-center gap-3 min-w-0 flex-1 cursor-pointer">
                                  <input type="checkbox" ${oe.has(u)?"":"checked"} data-catalog-id="${s(u)}" class="accent-[#0F5C59] shrink-0" />
                                  <span class="font-mono tabular-nums text-[11px] text-muted w-6 shrink-0">${y+1<10?"0":""}${y+1}</span>
                                  <span class="min-w-0 flex-1">
                                    <span class="flex flex-wrap items-center gap-2">
                                      <span class="text-ink font-medium truncate">${s(f.title)}</span>
                                      <span class="px-1.5 py-0.5 rounded font-mono text-[10px] ${T.cls} shrink-0">${s(T.label)}</span>
                                      ${ce.has(u)?'<span class="px-1.5 py-0.5 rounded bg-amberlab/15 text-amberlab font-mono text-[9.5px] font-semibold shrink-0">Belum disimpan</span>':""}
                                    </span>
                                    <span class="block font-mono text-[10.5px] text-muted truncate">${s(u)}${f.mediaId&&f.mediaId!==u?` · ${s(f.mediaId)}`:""}</span>
                                  </span>
                                </label>
                                <div class="flex items-center gap-1.5 shrink-0 pl-9 sm:pl-0">
                                  <button type="button" data-share-catalog-url="${s(Qe(f))}" data-share-catalog-title="${s(f.title)}" title="Salin tautan langsung untuk QA / siswa" class="px-2 py-1 rounded border border-hairline bg-canvas text-[11px] font-medium text-muted hover:text-accent hover:border-accent inline-flex items-center gap-1 shrink-0 cursor-pointer">${We}<span>Bagikan</span></button>
                                  ${g(u,n)}
                                  <button type="button" data-item-move="${s(u)}" data-chapter-id="${s(n)}" data-dir="up" ${y===0||!$?"disabled":""} title="Naikkan urutan materi" class="px-2 py-1 rounded border border-hairline bg-canvas font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↑</button>
                                  <button type="button" data-item-move="${s(u)}" data-chapter-id="${s(n)}" data-dir="down" ${y===h.items.length-1||!$?"disabled":""} title="Turunkan urutan materi" class="px-2 py-1 rounded border border-hairline bg-canvas font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↓</button>
                                </div>
                              </div>`}).join(""):'<p class="px-3.5 py-3 text-xs text-muted">Belum ada materi di bab ini. Gunakan dropdown <strong>Pindah Bab</strong> pada materi lain untuk memindahkannya ke sini.</p>'}
                          </div>
                        </div>`}).join("")}
                    </div>
                  </div>`).join(""):'<p class="py-4 text-xs text-muted">Belum ada media pada katalog aktif.</p>'}
          </div>
        </section>
      `}t.querySelectorAll("[data-tab]").forEach(e=>e.addEventListener("click",()=>{const a=e.dataset.tab;a&&(B=a,j(),a==="tasks"&&!R&&ae().then(()=>{B==="tasks"&&j()}).catch(d=>S(D(d,"Gagal memuat peserta tugas."),"warn")),a==="students"&&!Y&&Te().then(()=>{B==="students"&&j()}).catch(d=>S(D(d,"Gagal memuat daftar siswa."),"warn")),a==="catalog"&&!$&&Ke().then(()=>{B==="catalog"&&j()}).catch(d=>{S(D(d,"Gagal memuat pengaturan katalog."),"warn"),B==="catalog"&&j()}))})),(F=t.querySelector("#theme-toggle"))==null||F.addEventListener("click",()=>{const e=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",e?"dark":"light")}catch{}}),(k=t.querySelector("#btn-refresh"))==null||k.addEventListener("click",async()=>{try{p=await N("dashboardFast",c),B==="tasks"&&await ae(!0),B==="students"&&await Te(!0),B==="catalog"&&await Ke(!0),j(),S("Data diperbarui.","ok")}catch(e){S(D(e,"Gagal menyegarkan data."),"warn")}}),(q=t.querySelector("#btn-logout"))==null||q.addEventListener("click",async()=>{await N("logout",c).catch(()=>{}),c="",p={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},z=[],J=[],R=!1,Y=!1,$=!1,W="",I={},Z=[],oe=new Set,_=[],O=[],de=!1,ce=new Set,me="",ge="",fe="",xe="",he="",ye="",X="",te="",ue=null,De()}),(P=t.querySelector("#filter-class"))==null||P.addEventListener("change",e=>{me=e.target.value,be()}),(V=t.querySelector("#filter-task"))==null||V.addEventListener("change",e=>{ge=e.target.value,be()}),(U=t.querySelector("#filter-status"))==null||U.addEventListener("change",e=>{fe=e.target.value,be()}),(A=t.querySelector("#filter-search"))==null||A.addEventListener("input",e=>{xe=e.target.value.trim().toLowerCase(),be()}),(H=t.querySelector("#student-filter-class"))==null||H.addEventListener("change",e=>{he=e.target.value,we()}),(G=t.querySelector("#student-search"))==null||G.addEventListener("input",e=>{ye=e.target.value.trim().toLowerCase(),we()}),t.querySelectorAll("[data-pick-class]").forEach(e=>e.addEventListener("click",()=>{const a=String(e.dataset.pickClass||""),d=t.querySelector("#task-classes");if(!d||!a)return;const m=d.value.split(",").map(g=>g.trim()).filter(Boolean);m.includes(a)||m.push(a),d.value=m.join(", ")})),(Q=t.querySelector("#btn-cancel-edit-task"))==null||Q.addEventListener("click",()=>{X="",j()}),(re=t.querySelector("#btn-save-task"))==null||re.addEventListener("click",async e=>{const a=e.currentTarget,d=t.querySelector("#task-title").value.trim(),m=t.querySelector("#task-media").value.trim(),g=t.querySelector("#task-classes").value.split(",").map(u=>u.trim()).filter(Boolean),x=t.querySelector("#task-due").value.trim(),h=t.querySelector("#task-open").checked,w=t.querySelector("#task-allow-late").checked,n=t.querySelector("#task-custom-codes").value.trim(),f={};n&&n.split(/\r?\n/).forEach(u=>{const T=u.indexOf("=");if(T>0){const C=u.slice(0,T).trim(),M=u.slice(T+1).trim().toUpperCase();C&&M&&(f[C]=M)}});const y={title:d,mediaId:m,classes:g,open:h,allowLate:w};if(X&&(y.id=X),Object.keys(f).length&&(y.classCodes=f),x){const u=new Date(x);y.due=Number.isNaN(u.getTime())?"":u.toISOString()}else y.due="";a.disabled=!0;try{await N("saveTask",c,{task:y}),X="",p=await N("dashboardFast",c),await ae(!0),j(),S("Tugas berhasil disimpan.","ok")}catch(u){S(D(u,"Gagal menyimpan tugas."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-edit-task]").forEach(e=>e.addEventListener("click",()=>{X=String(e.dataset.editTask||""),j()})),t.querySelectorAll("[data-archive-task]").forEach(e=>e.addEventListener("click",async()=>{const a=e,d=String(a.dataset.archiveTask||"");a.disabled=!0;try{await N("archiveTask",c,{id:d}),p=await N("dashboardFast",c),j(),S("Tugas diarsipkan.","ok")}catch(m){S(D(m,"Gagal mengarsipkan tugas."),"warn"),a.disabled=!1}})),t.querySelectorAll("[data-delete-task]").forEach(e=>e.addEventListener("click",async()=>{if(!window.confirm("Hapus tugas ini secara permanen?"))return;const a=e,d=String(a.dataset.deleteTask||"");a.disabled=!0;try{await N("deleteTask",c,{id:d}),X===d&&(X=""),p=await N("dashboardFast",c),await ae(!0),j(),S("Tugas dihapus.","ok")}catch(m){S(D(m,"Gagal menghapus tugas."),"warn"),a.disabled=!1}})),t.querySelectorAll("[data-copy-code]").forEach(e=>e.addEventListener("click",()=>{var d;const a=String(e.dataset.copyCode||"");(d=navigator.clipboard)==null||d.writeText(a).catch(()=>{}),S(`Kode kelas ${a} disalin.`,"ok")})),(ie=t.querySelector("#btn-save-students"))==null||ie.addEventListener("click",async e=>{const a=e.currentTarget,d=t.querySelector("#students-bulk").value;a.disabled=!0;try{const m=await N("saveStudents",c,{students:d});await Te(!0),p=await N("dashboardFast",c),j(),S(`Daftar siswa tersimpan (${(m==null?void 0:m.saved)??0} baris).`,"ok")}catch(m){S(D(m,"Gagal menyimpan daftar siswa."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-catalog-id]").forEach(e=>{e.addEventListener("change",()=>{const a=e,d=a.dataset.catalogId||"";d&&(a.checked?oe.delete(d):oe.add(d))})}),t.querySelectorAll("[data-item-move]").forEach(e=>{e.addEventListener("click",()=>{if(!$)return;const a=e,d=a.dataset.itemMove||"",m=a.dataset.chapterId||"",g=a.dataset.dir==="up"?-1:1;pe();const h=Se().flatMap(M=>M.chapters).find(M=>M.chapter.id===m);if(!h)return;const w=h.items.map(Ee),n=w.indexOf(d),f=n+g;if(n<0||f<0||f>=w.length)return;const y=w[n],u=w[f],T=_.indexOf(y),C=_.indexOf(u);T<0||C<0||([_[T],_[C]]=[_[C],_[T]],j())})}),t.querySelectorAll("[data-ch-move]").forEach(e=>{e.addEventListener("click",()=>{if(!$)return;const a=e,d=a.dataset.chMove||"",m=a.dataset.gradeKey||"",g=a.dataset.dir==="up"?-1:1;pe();const x=Se().find(C=>C.gradeKey===m);if(!x)return;const h=x.chapters.map(C=>C.chapter.id),w=h.indexOf(d),n=w+g;if(w<0||n<0||n>=h.length)return;const f=h[w],y=h[n],u=O.indexOf(f),T=O.indexOf(y);u<0||T<0||([O[u],O[T]]=[O[T],O[u]],de=!0,j())})}),(se=t.querySelector("#btn-add-chapter"))==null||se.addEventListener("click",async e=>{if(!$)return;const a=e.currentTarget,d=t.querySelector("#new-chapter-grade"),m=t.querySelector("#new-chapter-name"),g=t.querySelector("#new-chapter-desc"),x=((m==null?void 0:m.value)||"").trim();if(!x){S("Isi nama bab terlebih dahulu (misalnya: Persiapan SAS).","warn"),m==null||m.focus();return}const h=((g==null?void 0:g.value)||"").trim(),w=(d==null?void 0:d.value)==="all-grades"?["10","11","12"]:[(d==null?void 0:d.value)||"10"],n=x.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48)||"bab-baru",f=Le(I),y={};for(const u of w){const T=u==="umum"?"umum":`k${u}`;let C=`custom-${T}-${n}`,M=2;for(;f.some(ke=>ke.id===C)||Object.prototype.hasOwnProperty.call(y,`chapter:${C}`);)C=`custom-${T}-${n}-${M++}`;const Ae=f.filter(ke=>ke.gradeKey===u).reduce((ke,Xe)=>Math.max(ke,Xe.order),u==="10"?104:u==="11"?207:u==="12"?308:990);y[`chapter:${C}`]={name:x,desc:h||`Kumpulan materi ${x}${u==="umum"?"":` Kelas ${u}`}.`,gradeKey:u,order:Ae+1}}a.disabled=!0;try{await N("saveCatalogSettings",c,{changes:y}),I={...I,...y},pe(),j(),S(w.length>1?`Bab "${x}" berhasil dibuat untuk Kelas 10, 11, dan 12.`:`Bab "${x}" berhasil dibuat.`,"ok")}catch(u){S(D(u,"Gagal menambahkan bab baru."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-ch-delete]").forEach(e=>{e.addEventListener("click",async()=>{if(!$)return;const a=e,d=a.dataset.chDelete||"";if(d){a.disabled=!0;try{const m={[`chapter:${d}`]:{deleted:!0}};await N("saveCatalogSettings",c,{changes:m}),I={...I,...m},O=O.filter(g=>g!==d),j(),S("Bab kustom dihapus.","ok")}catch(m){S(D(m,"Gagal menghapus bab kustom."),"warn"),a.disabled=!1}}})}),t.querySelectorAll("[data-move-chapter]").forEach(e=>{e.addEventListener("change",()=>{if(!$)return;const a=e,d=a.dataset.moveChapter||"",m=a.value,g=Le(I,Z).find(y=>y.id===m);if(!d||!g)return;const x=`material:${d}`,h=I[x],w=h&&typeof h=="object"&&!Array.isArray(h)?h:{},n=g.gradeKey==="10"?"Kelas 10":g.gradeKey==="11"?"Kelas 11":g.gradeKey==="12"?"Kelas 12":"Semua Kelas (Umum)",f=g.gradeKey==="umum"?"umum":`kelas-${g.gradeKey}`;I={...I,[x]:{...w,grade:n,chapterOverride:{id:g.id,name:g.name,desc:g.desc,order:g.order,gradeKey:f}}},ce.add(d),pe(),j(),S(`Materi dipindahkan ke ${g.name}. Klik Simpan Pengaturan Katalog untuk menyimpan.`,"info")})}),t.querySelectorAll("[data-share-catalog-url]").forEach(e=>{e.addEventListener("click",()=>{const a=e,d=a.dataset.shareCatalogUrl||"",m=a.dataset.shareCatalogTitle||"materi";d&&Ye(d).then(g=>{const x=a.innerHTML,h=a.className;a.textContent="✓ Tersalin",a.className="px-2 py-1 rounded border border-accent/60 bg-accent/10 text-accent text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer",window.setTimeout(()=>{a.innerHTML=x,a.className=h},2e3),S(g?`Tautan langsung "${m}" tersalin. Siap dilampirkan.`:`Salin tautan "${m}" dari jendela yang muncul.`,"ok")})})}),(le=t.querySelector("#btn-sync-drive"))==null||le.addEventListener("click",async e=>{const a=e.currentTarget;a.disabled=!0;const d=a.textContent||"Sinkronisasi Drive";a.textContent="Menyinkronkan Drive...";try{const g=await(await fetch(`${Ze}?action=syncDrive`,{signal:AbortSignal.timeout(15e4)})).json();if(!(g!=null&&g.success))throw new Error(String((g==null?void 0:g.message)||"Sinkronisasi Drive gagal."));await Ke(!0),j(),S(String(g.message||`Sinkronisasi selesai (${g.count??0} materi).`),"ok")}catch(m){S(D(m,"Gagal menyinkronkan folder Google Drive."),"warn")}finally{a.disabled=!1,a.textContent=d}}),(E=t.querySelector("#btn-reset-catalog-order"))==null||E.addEventListener("click",()=>{$&&(I={...I,learningOrder:void 0,chapterOrder:void 0},_=[],O=[],de=!0,pe(),j(),S("Urutan dikembalikan ke urutan bawaan kurikulum. Tekan Simpan untuk menerapkan.","info"))}),(ne=t.querySelector("#btn-save-catalog"))==null||ne.addEventListener("click",async e=>{if(!$)return;const a=e.currentTarget,d=[],m={},g=new Set;t.querySelectorAll("[data-catalog-id]").forEach(h=>{const w=h,n=w.dataset.catalogId||"";n&&(d.push(n),w.checked||(g.add(n),m[n]=!0))});const x={learningOrder:d,hidden:m};de&&O.length&&(x.chapterOrder=O),ce.forEach(h=>{const w=`material:${h}`;I[w]&&(x[w]=I[w])}),a.disabled=!0;try{await N("saveCatalogSettings",c,{changes:x}),oe=g,I={...I,...x},de=!1,ce=new Set,$=!0,W="",j(),S("Perubahan bab, urutan, dan pengaturan katalog tersimpan.","ok")}catch(h){S(D(h,"Gagal menyimpan pengaturan katalog."),"warn")}finally{a.disabled=!$}}),(K=t.querySelector('[data-role="slide-backdrop"]'))==null||K.addEventListener("click",$e),Ne||(Ne=!0,document.addEventListener("keydown",e=>{e.key==="Escape"&&te&&$e()}))},Je=async l=>{var m,g,x,h,w;if(!l)return;te=l,ee="practice";const r=t.querySelector('[data-role="slide-over"]'),b=t.querySelector('[data-role="slide-backdrop"]');if(!r)return;r.classList.remove("hidden"),b==null||b.classList.remove("hidden"),r.innerHTML='<div class="p-6 text-sm text-muted">Memuat detail &amp; analisis AI...</div>';let o;try{o=await N("detail",c,{id:l})}catch(n){r.innerHTML=`
        <div class="p-5 border-b border-hairline flex items-center justify-between">
          <h2 class="font-serif text-xl font-bold">Detail Analisis Siswa</h2>
          <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded border border-hairline text-xs">Tutup</button>
        </div>
        <div class="p-6"><p class="p-3 rounded-lg status-warn text-xs">${s(D(n,"Gagal memuat detail pengumpulan."))}</p></div>
      `,(m=r.querySelector("#btn-close-pane"))==null||m.addEventListener("click",$e);return}if(te!==l)return;ue=o;const i=p.results.find(n=>n.id===l),L=o.analysis||{},v=o.review||{},F=String(L["Status AI"]||(i==null?void 0:i.aiStatus)||"BELUM_DIANTREKAN"),k=L["Skor Rekomendasi AI"]??(i==null?void 0:i.aiScore)??"",q=L["Kelengkapan LKS (%)"]??"",P=String(L["Model AI"]||(i==null?void 0:i.model)||""),V=String(L["Ringkasan AI"]??o.summary??(i==null?void 0:i.summary)??"-"),U=ot(L.Miskonsepsi??o.misconception??(i==null?void 0:i.misconception)),A=String(L["Umpan Balik Siswa"]??""),H=String(L["Saran Guru"]??o.teacherAdvice??"-"),G=String(L["Pesan Error"]??(i==null?void 0:i.error)??""),Q=String(v.Status||(Be.includes(i==null?void 0:i.review)?i==null?void 0:i.review:"Disetujui")),re=v["Nilai Akhir"]!==void 0&&v["Nilai Akhir"]!==""?String(v["Nilai Akhir"]):(i==null?void 0:i.finalScore)!==void 0?String(i.finalScore):"",ie=String(v["Catatan Guru"]??""),se=String(o.name||(i==null?void 0:i.name)||"Siswa"),le=String(o.className||(i==null?void 0:i.className)||""),E=String((i==null?void 0:i.nis)||""),ne=(i==null?void 0:i.identityConfirmed)===!1,K=[["practice","Latihan Mandiri"],["lkpd","LKPD & Esai"],["quiz","Evaluasi PG"],["reflection","Refleksi"]];r.innerHTML=`
      <div class="p-5 border-b border-hairline flex items-start justify-between gap-3 shrink-0">
        <div class="min-w-0">
          <p class="font-mono text-[11px] text-muted truncate">${s(le)}${E?` - NIS ${s(E)}`:""} - ${s(o.media||(i==null?void 0:i.media)||"")}</p>
          <h2 class="font-serif text-xl font-bold text-ink truncate">${s(se)}</h2>
        </div>
        <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded-lg border border-hairline text-xs shrink-0 hover:border-accent">Tutup</button>
      </div>
      <div class="p-5 flex-1 overflow-y-auto space-y-5 text-sm">
        <section class="p-4 rounded-xl bg-subtle border border-hairline space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span class="px-2 py-0.5 rounded ${Fe(F)}">${s(F)}</span>
            <div class="flex flex-wrap gap-3 text-muted tabular-nums">
              ${k!==""?`<span>Skor AI: <strong class="text-ink">${s(k)}</strong></span>`:""}
              ${q!==""?`<span>LKS: <strong class="text-ink">${s(q)}%</strong></span>`:""}
              ${P?`<span>${s(P)}</span>`:""}
            </div>
          </div>
          <p class="text-ink leading-relaxed">${s(V)}</p>
          <p class="p-2.5 rounded-lg ${U?"status-warn":"status-ok"} text-xs font-medium">Miskonsepsi: ${s(U||"Tidak terdeteksi")}</p>
          ${A?`<p class="text-xs text-ink"><span class="font-mono text-muted">Umpan Balik Siswa:</span> ${s(A)}</p>`:""}
          <p class="text-xs text-muted"><span class="font-mono">Saran Guru:</span> ${s(H)}</p>
          ${G?`<p class="p-2 rounded status-warn text-xs font-mono">${s(G)}</p>`:""}
        </section>

        <section class="space-y-3">
          <div class="flex items-center gap-1.5 overflow-x-auto border-b border-hairline pb-2 text-xs" role="tablist">
            ${K.map(([n,f])=>`<button type="button" role="tab" aria-selected="${ee===n?"true":"false"}" data-detail-tab="${n}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${ee===n?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${s(f)}</button>`).join("")}
          </div>
          <div data-role="detail-tab-body" class="space-y-2.5"></div>
        </section>
      </div>
      <div class="p-4 border-t border-hairline bg-surface space-y-3 shrink-0">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <select id="review-status" aria-label="Status Pemeriksaan" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm">
            ${Be.map(n=>`<option value="${n}" ${Q===n?"selected":""}>${n}</option>`).join("")}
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
            <input id="review-student-nis" type="text" value="${s(E)}" placeholder="NIS terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas font-mono text-xs" />
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" id="btn-save-review" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Simpan Review</button>
          <button type="button" id="btn-reopen" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Buka Revisi 1x</button>
          <button type="button" id="btn-retry-ai" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Ulang Analisis AI</button>
        </div>
        <p id="review-feedback" role="status" class="hidden text-xs font-medium px-2.5 py-1.5 rounded-lg"></p>
      </div>
    `;const e=(n,f="ok")=>{const y=r.querySelector("#review-feedback");y&&(y.textContent=n,y.className=`text-xs font-medium px-2.5 py-1.5 rounded-lg ${f==="ok"?"status-ok":f==="warn"?"status-warn":"status-info"}`)};Me(),(g=r.querySelector("#btn-close-pane"))==null||g.addEventListener("click",$e),r.querySelectorAll("[data-detail-tab]").forEach(n=>n.addEventListener("click",()=>{ee=n.dataset.detailTab,r.querySelectorAll("[data-detail-tab]").forEach(f=>{const y=f,u=y.dataset.detailTab===ee;y.setAttribute("aria-selected",u?"true":"false"),y.className=`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${u?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}`}),Me()}));const a=r.querySelector("#review-confirm-identity"),d=r.querySelector("#review-identity-fields");a.addEventListener("change",()=>{d.classList.toggle("hidden",!a.checked)}),(x=r.querySelector("#btn-save-review"))==null||x.addEventListener("click",async n=>{const f=n.currentTarget,y=r.querySelector("#review-status").value,u=r.querySelector("#review-score").value.trim(),T=u===""?"":Number(u),C=r.querySelector("#review-note").value,M={id:te,status:y,score:T,note:C};a.checked&&(M.identityConfirmed=!0,M.studentName=r.querySelector("#review-student-name").value.trim(),M.nis=r.querySelector("#review-student-nis").value.trim()),f.disabled=!0;try{await N("review",c,M),p=await N("dashboardFast",c),a.checked&&await ae(!0),ze(),be(),e("Review guru tersimpan.","ok"),S("Review guru tersimpan.","ok")}catch(ve){const Ae=D(ve,"Gagal menyimpan review guru.");e(Ae,"warn"),S(Ae,"warn")}finally{f.disabled=!1}}),(h=r.querySelector("#btn-reopen"))==null||h.addEventListener("click",async n=>{const f=n.currentTarget;f.disabled=!0;try{const y=R;await ae();const u=p.results.find(C=>C.id===te)||i;let T=Re(u,z);if(!T&&y&&(await ae(!0),T=Re(u,z)),!T){const C="Peserta tugas tidak ditemukan untuk pengumpulan ini.";e(C,"warn"),S(C,"warn");return}await N("reopen",c,{id:T.id}),await ae(!0),e("Izin revisi 1x dibuka.","ok"),S("Izin revisi 1x dibuka.","ok")}catch(y){const u=D(y,"Gagal membuka izin revisi.");e(u,"warn"),S(u,"warn")}finally{f.disabled=!1}}),(w=r.querySelector("#btn-retry-ai"))==null||w.addEventListener("click",async n=>{const f=n.currentTarget;f.disabled=!0;try{await N("retryAI",c,{id:te}),e("Analisis AI diantrekan ulang.","ok"),S("Analisis AI diantrekan ulang.","ok")}catch(y){const u=D(y,"Gagal mengantrekan ulang analisis AI.");e(u,"warn"),S(u,"warn")}finally{f.disabled=!1}})};De()}const _e=document.getElementById("teacher-app");if(_e){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}dt(_e)}
