import{t as N,g as Te,S as Be,a as Qe,b as Ye,c as Je,d as et,G as tt,e as at,f as st,h as nt,i as rt}from"./shareLink-CR5p3Mh0.js";const Ge=["Disetujui","Dikoreksi","Perlu tindak lanjut"],it=["SELESAI","MENUNGGU","GAGAL","COBA_LAGI","BELUM_DIANTREKAN"];function s(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function lt(){const t=window;return Array.isArray(t.__pkFallbackMediaCatalog)?t.__pkFallbackMediaCatalog:[]}function Ce(t){return String(t["ID Pengumpulan"]??"")}function ot(t){if(t["Kelas JSON"])try{const d=JSON.parse(String(t["Kelas JSON"]));if(Array.isArray(d))return d.map(l=>String(l).trim()).filter(Boolean)}catch{}return String(t.Kelas??"").split(",").map(d=>d.trim()).filter(Boolean)}const Ke="https://portalkimia.github.io/suitehub/generator/";function Pe(t){const d=t.filter(Boolean).slice(0,9);if(!d.length)return Ke;const l=new URLSearchParams;l.set("portalkimia","on"),l.set("from","guru");const j=d[0],_=String(j.format??"JSON").trim().toUpperCase();if(d.length===1&&_!=="JSON"&&!j.mediaId){const k=String(j.url??"").match(/\/file\/d\/([a-zA-Z0-9_-]+)/),X=k?k[1]:String(j.id||""),A=String(j.grade??"").toLowerCase(),V=A.includes("10")||/fase\s*e\b/.test(A)?"10":A.includes("11")?"11":A.includes("12")?"12":"Umum";return l.set("driveId",X),l.set("title",String(j.title||"Dokumen Pembelajaran")),l.set("grade",V),l.set("format",_||"PDF"),j.topic&&l.set("topic",String(j.topic)),l.set("materialUrl",Je(j)),`${Ke}?${l.toString()}`}const W=d.map(k=>String(k.mediaId||k.id||"").trim()).filter(Boolean);return l.set("media",W.join(",")),`${Ke}?${l.toString()}`}function Fe(t){if(t.classCodes&&typeof t.classCodes=="object")return t.classCodes;if(t["Kode Kelas JSON"])try{const d=JSON.parse(String(t["Kode Kelas JSON"]));if(d&&typeof d=="object")return d}catch{}return{}}function dt(t){if(!t)return"";const d=new Date(t);if(Number.isNaN(d.getTime()))return"";const l=j=>String(j).padStart(2,"0");return`${d.getFullYear()}-${l(d.getMonth()+1)}-${l(d.getDate())}T${l(d.getHours())}:${l(d.getMinutes())}`}function He(t){if(!t)return"-";const d=new Date(t);return Number.isNaN(d.getTime())?String(t):d.toLocaleString("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}function Re(t){return t==="SELESAI"?"status-ok":t==="GAGAL"||t==="COBA_LAGI"?"status-warn":"status-info"}function ct(t){if(Array.isArray(t)){const d=t.map(l=>String(l??"").trim()).filter(Boolean);return d.length?d.join("; "):""}return String(t??"").trim()}function _e(t){return Array.isArray(t)?t.filter(d=>d&&typeof d=="object"):t&&typeof t=="object"?Object.entries(t).map(([d,l])=>l&&typeof l=="object"?{id:d,...l}:{id:d,catatan:String(l??"")}):[]}function Ue(t,d){if(!t)return;const l=String(t.name||"").trim().toLowerCase(),j=String(t.nis||"").replace(/^'/,"").trim(),_=String(t.className||"").trim();return d.find(U=>{const W=String(U.taskId||"")===String(t.taskId||""),k=!_||String(U.className||"").trim()===_,X=!!j&&String(U.nis||"").replace(/^'/,"").trim()===j,A=!!l&&String(U.name||"").trim().toLowerCase()===l;return W&&k&&(X||A)})}function Ne(t){const d=[];t.skor!==void 0&&t.skor!==""&&d.push(`Skor AI: ${String(t.skor)}`),t.status&&d.push(String(t.status));const l=t.catatan||t.komentar||t.umpanBalik||"";return l&&d.push(String(l)),d.join(" - ")}function O(t,d){return t instanceof Error&&t.message?t.message:d}function ut(t){let d="",l={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},j=[],_=[],U=!1,W=!1,k=!1,X="",A={},V=[],re=new Set,z=[],B=[],de=!1,ce=new Set,G="results",ee="practice",me="",ge="",fe="",xe="",he="",ye="",Z="",te="",ue=null,je=!1;const Me=()=>l.media&&l.media.length?l.media:lt(),Xe=()=>l.results.filter(c=>!(me&&c.className!==me||ge&&String(c.taskId||"")!==ge||fe&&c.aiStatus!==fe||xe&&!`${c.name} ${c.nis} ${c.className} ${c.task}`.toLowerCase().includes(xe))),S=(c,r="info")=>{const m=t.querySelector("#teacher-toast");m&&(m.textContent=c,m.className=`p-3 rounded-lg text-xs font-medium border border-hairline ${r==="ok"?"status-ok":r==="warn"?"status-warn":"status-info"}`)},ae=async(c=!1)=>{if(U&&!c)return;const r=await N("taskData",d);j=Array.isArray(r)?r:[],U=!0},Ee=async(c=!1)=>{if(W&&!c)return;const r=await N("studentData",d);_=Array.isArray(r)?r:[],W=!0},ve=c=>c.id||c.mediaId||"",qe=c=>c.length>0?c:Me().map(r=>({id:r.id,mediaId:r.id,title:r.title,subject:"Kimia",grade:"",topic:"",format:"JSON",url:"",description:"",date:"",folderId:""})),ke=()=>{const c={...A,learningOrder:z.length?z:A.learningOrder,chapterOrder:B.length?B:A.chapterOrder},r=at(V,c),m=st(r,c),u=new Set(Be.map($=>$.id)),i=Te(c,V).filter($=>!u.has($.id)),T=new Map((c.chapterOrder||[]).map(($,q)=>[$,q])),w={10:{label:"Kelas 10",phase:"Fase E"},11:{label:"Kelas 11",phase:"Fase F"},12:{label:"Kelas 12",phase:"Fase F"},umum:{label:"Lintas Kelas",phase:"Pengayaan"}};for(const $ of i){let q=m.find(P=>P.gradeKey===$.gradeKey);q||(q={gradeKey:$.gradeKey,gradeLabel:w[$.gradeKey].label,phaseLabel:w[$.gradeKey].phase,chapters:[]},m.push(q)),q.chapters.some(P=>P.chapter.id===$.id)||(q.chapters.push({gradeKey:$.gradeKey,gradeLabel:$.gradeLabel,chapter:{id:$.id,name:$.name,desc:$.desc,order:$.order},items:[]}),q.chapters.sort((P,Q)=>{const J=T.get(P.chapter.id),L=T.get(Q.chapter.id);return J!==void 0&&L!==void 0&&J!==L?J-L:P.chapter.order-Q.chapter.order}))}const H=$=>$==="10"?1:$==="11"?2:$==="12"?3:4;return m.sort(($,q)=>H($.gradeKey)-H(q.gradeKey)),m},pe=()=>{const c=ke(),r=[],m=[];for(const u of c)for(const i of u.chapters){r.push(i.chapter.id);for(const T of i.items)m.push(ve(T))}B=r,z=m},Ie=async(c=!1)=>{if(!(k&&!c))try{const[r,m]=await Promise.all([nt(!0),rt().catch(()=>[])]);A=r||{},V=qe(Array.isArray(m)?m:[]);const u=new Set;r.hidden&&typeof r.hidden=="object"&&Object.entries(r.hidden).forEach(([i,T])=>{T&&u.add(i)}),re=u,de=!1,ce=new Set,B=Array.isArray(r.chapterOrder)?r.chapterOrder.map(i=>String(i)):[],z=Array.isArray(r.learningOrder)?r.learningOrder.map(i=>String(i)):[],pe(),k=!0,X=""}catch(r){throw k=!1,X=`Gagal memuat pengaturan katalog (${O(r,"koneksi terputus")}). Penyimpanan dinonaktifkan agar pengaturan lama tidak tertimpa.`,r}},be=()=>{const c=t.querySelector("#results-tbody"),r=t.querySelector("#results-count");if(!c)return;const m=Xe();if(r&&(r.textContent=`Menampilkan ${m.length} dari ${l.results.length} pengumpulan`),!m.length){c.innerHTML='<tr><td colspan="6" class="p-6 text-center text-xs text-muted">Tidak ada pengumpulan yang sesuai filter.</td></tr>';return}c.innerHTML=m.map(u=>`
      <tr data-sub-id="${s(u.id)}" class="cursor-pointer hover:bg-subtle/70 transition-colors">
        <td class="p-3 align-top">
          <div class="font-semibold text-ink">${s(u.name)}</div>
          <div class="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted">
            <span>${s(u.className)}</span>
            ${u.nis?`<span>NIS ${s(u.nis)}</span>`:""}
            ${u.identityConfirmed===!1?'<span class="px-1.5 py-0.5 rounded status-warn">Perlu verifikasi</span>':""}
          </div>
        </td>
        <td class="p-3 align-top">
          <div class="text-ink">${s(u.task)}</div>
          <div class="mt-0.5 font-mono text-[11px] text-muted">${s(He(u.time))}${u.late?" - Terlambat":""}</div>
        </td>
        <td class="p-3 align-top text-right font-mono tabular-nums">${s(u.quiz===""||u.quiz===void 0?"-":u.quiz)}</td>
        <td class="p-3 align-top text-right font-mono tabular-nums">${s(u.aiScore===""||u.aiScore===void 0?"-":u.aiScore)}</td>
        <td class="p-3 align-top"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${Re(String(u.aiStatus||""))}">${s(u.aiStatus||"BELUM_DIANTREKAN")}</span></td>
        <td class="p-3 align-top">
          <div class="text-ink">${s(u.review||"Belum diperiksa")}</div>
          ${u.finalScore!==""&&u.finalScore!==void 0?`<div class="font-mono tabular-nums text-[11px] text-accent font-semibold">Nilai: ${s(u.finalScore)}</div>`:""}
        </td>
      </tr>`).join(""),c.querySelectorAll("tr[data-sub-id]").forEach(u=>u.addEventListener("click",()=>void We(String(u.dataset.subId||""))))},$e=()=>{const c=t.querySelector("#students-tbody");if(!c)return;const r=_.filter(m=>!(he&&m.className!==he||ye&&!`${m.name} ${m.nis} ${m.className}`.toLowerCase().includes(ye)));if(!r.length){c.innerHTML=`<tr><td colspan="5" class="p-6 text-center text-xs text-muted">${W?"Tidak ada siswa yang sesuai filter.":"Memuat daftar siswa..."}</td></tr>`;return}c.innerHTML=r.map(m=>`
      <tr>
        <td class="p-3 font-mono tabular-nums text-muted">${s(m.nis)}</td>
        <td class="p-3 font-medium text-ink">${s(m.name)}</td>
        <td class="p-3 font-mono text-muted">${s(m.className)}</td>
        <td class="p-3"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${m.active?"status-ok":"status-warn"}">${m.active?"Aktif":"Nonaktif"}</span></td>
        <td class="p-3 text-right">
          <button
            type="button"
            data-toggle-student="${s(m.id)}"
            data-next-active="${m.active?"false":"true"}"
            class="px-2.5 py-1 rounded-lg border border-hairline text-xs hover:border-accent"
          >${m.active?"Nonaktifkan":"Aktifkan"}</button>
        </td>
      </tr>`).join(""),c.querySelectorAll("[data-toggle-student]").forEach(m=>m.addEventListener("click",async()=>{const u=m,i=String(u.dataset.toggleStudent||""),T=u.dataset.nextActive==="true";u.disabled=!0;try{await N("setStudentActive",d,{id:i,active:T}),_=_.map(w=>w.id===i?{...w,active:T}:w),$e(),S(T?"Siswa diaktifkan.":"Siswa dinonaktifkan.","ok"),l=await N("dashboardFast",d)}catch(w){S(O(w,"Gagal memperbarui status siswa."),"warn"),u.disabled=!1}}))},De=()=>{var J;const c=t.querySelector('[data-role="detail-tab-body"]');if(!c||!ue)return;const r=ue.answers||{},m=r.jawaban||r,u=m.isianLain||{},i=m.esai||{},T=m.lks||{},w=m.refleksi||{},H=Array.isArray(m.kuis)?m.kuis:[];let $=[],q=[];const P=(J=ue.analysis)==null?void 0:J["Detail Penilaian JSON"];if(typeof P=="string"&&P.trim())try{const L=JSON.parse(P);$=_e(L.penilaianEsai),q=_e(L.catatanLks)}catch{}const Q=(L,R)=>L.find(F=>String(F.id||F.item||F.kunci||"").toLowerCase()===R.toLowerCase());if(ee==="practice"){const L=Object.entries(u);c.innerHTML=L.length?L.map(([R,F])=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
              <p class="font-mono text-[11px] text-muted">${s(R)}</p>
              <p class="mt-1 whitespace-pre-wrap text-ink">${s(F)}</p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada isian latihan mandiri.</p>'}else if(ee==="lkpd"){const L=Object.entries(T),R=Object.entries(i),F=new Set,Y=new Set,ie=L.map(([I,ne])=>{const C=Q(q,I);C&&(C.id||C.item||C.kunci)&&F.add(String(C.id||C.item||C.kunci).toLowerCase());const e=C?Ne(C):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">LKPD &middot; ${s(I)}</p>
              <p class="whitespace-pre-wrap text-ink">${s(ne)}</p>
              ${e?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Catatan AI: ${s(e)}</p>`:""}
            </div>`}).join(""),le=R.map(([I,ne])=>{const C=Q($,I);C&&(C.id||C.item||C.kunci)&&Y.add(String(C.id||C.item||C.kunci).toLowerCase());const e=C?Ne(C):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">Esai &middot; ${s(I)}</p>
              <p class="whitespace-pre-wrap text-ink">${s(ne)}</p>
              ${e?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Penilaian AI: ${s(e)}</p>`:""}
            </div>`}).join(""),se=[...q.filter(I=>!F.has(String(I.id||I.item||I.kunci||"").toLowerCase())),...$.filter(I=>!Y.has(String(I.id||I.item||I.kunci||"").toLowerCase()))].map(I=>Ne(I)).filter(Boolean),oe=se.length?`<div class="p-3 rounded-lg border border-hairline bg-subtle space-y-1"><p class="font-mono text-[11px] text-muted uppercase">Catatan AI Tambahan</p>${se.map(I=>`<p class="text-xs text-ink">${s(I)}</p>`).join("")}</div>`:"";c.innerHTML=ie||le||oe?`<div class="space-y-2.5">${ie}${le}${oe}</div>`:'<p class="text-xs text-muted">Belum ada data LKPD atau esai analisis.</p>'}else if(ee==="quiz")c.innerHTML=H.length?H.map((L,R)=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1">
              <div class="flex items-start justify-between gap-2">
                <p class="font-mono text-[11px] text-muted">Soal ${s(L.nomor??R+1)}</p>
                <span class="px-2 py-0.5 rounded font-mono text-[11px] ${L.benar?"status-ok":"status-warn"}">${L.benar?"Benar":"Salah"}</span>
              </div>
              <p class="text-sm text-ink">${s(L.pertanyaan||"-")}</p>
              <p class="text-xs text-muted">Jawaban siswa: <span class="font-medium text-ink">${s(L.jawaban||"-")}</span></p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada jawaban evaluasi pilihan ganda.</p>';else{const L=Object.entries(w),R=r.laporanTeks?String(r.laporanTeks):"";L.length?c.innerHTML=L.map(([F,Y])=>`
          <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
            <p class="font-mono text-[11px] text-muted">${s(F)}</p>
            <p class="mt-1 whitespace-pre-wrap text-ink">${s(Y)}</p>
          </div>`).join(""):R?c.innerHTML=`<pre class="p-3 rounded-lg border border-hairline bg-canvas/50 text-xs whitespace-pre-wrap font-mono">${s(R)}</pre>`:c.innerHTML='<p class="text-xs text-muted">Belum ada refleksi siswa.</p>'}},Ae=()=>{const c=t.querySelector('[data-role="slide-over"]'),r=t.querySelector('[data-role="slide-backdrop"]');c==null||c.classList.add("hidden"),r==null||r.classList.add("hidden"),te="",ue=null},Oe=()=>{t.innerHTML=`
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
    `;const c=t.querySelector("#teacher-password"),r=t.querySelector("#btn-login"),m=async()=>{const u=t.querySelector("#teacher-msg");u.textContent="Memeriksa kredensial...",r.disabled=!0;try{const i=await N("loginDashboard","",{password:c.value});d=i.token,l=i.dashboard||{results:[],tasks:[],classes:[],media:[]},j=Array.isArray(l.participants)?l.participants:[],_=Array.isArray(l.students)?l.students:[],U=!1,W=!1,k=!1,X="",G="results",M()}catch(i){u.textContent=O(i,"Gagal masuk."),r.disabled=!1}};r.addEventListener("click",()=>void m()),c.addEventListener("keydown",u=>{u.key==="Enter"&&m()})},Ve=()=>{const c=l.results.length,r=l.results.filter(w=>w.aiStatus==="SELESAI").length,m=l.results.filter(w=>w.review==="Belum diperiksa").length,u=l.results.map(w=>w.finalScore!==""&&w.finalScore!==void 0?Number(w.finalScore):Number(w.quiz)).filter(w=>Number.isFinite(w)),i=u.length?(u.reduce((w,H)=>w+H,0)/u.length).toFixed(1):"0.0",T={total:String(c),aiDone:String(r),unreviewed:String(m),avg:i};Object.entries(T).forEach(([w,H])=>{const $=t.querySelector(`[data-metric="${w}"]`);$&&($.textContent=H)})},M=()=>{var H,$,q,P,Q,J,L,R,F,Y,ie,le,se,oe,I,ne,C;const c=l.results.length,r=l.results.filter(e=>e.aiStatus==="SELESAI").length,m=l.results.filter(e=>e.review==="Belum diperiksa").length,u=l.results.map(e=>e.finalScore!==""&&e.finalScore!==void 0?Number(e.finalScore):Number(e.quiz)).filter(e=>Number.isFinite(e)),i=u.length?(u.reduce((e,a)=>e+a,0)/u.length).toFixed(1):"0.0",T=[["results","Hasil & Analisis AI"],["tasks","Tugas & Kode Kelas"],["students","Daftar Siswa"],["catalog","Katalog Media"]];t.innerHTML=`
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div class="flex items-center gap-5 min-w-0">
            <a href="./index.html" class="font-serif text-lg font-bold tracking-tight text-ink whitespace-nowrap">Ruang Guru</a>
            <nav aria-label="Menu Ruang Guru" class="hidden md:flex items-center gap-1 text-xs">
              ${T.map(([e,a])=>`<button type="button" data-tab="${e}" aria-current="${G===e?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${G===e?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${s(a)}</button>`).join("")}
            </nav>
          </div>
          <div class="flex items-center gap-2 text-xs shrink-0">
            <button id="theme-toggle" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Tema</button>
            <button id="btn-refresh" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline hover:border-accent">Segarkan</button>
            <button id="btn-logout" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Keluar</button>
          </div>
        </div>
        <nav aria-label="Menu Ruang Guru Mobile" class="md:hidden border-t border-hairline px-3 py-2 flex items-center gap-1.5 overflow-x-auto text-xs bg-surface">
          ${T.map(([e,a])=>`<button type="button" data-tab="${e}" aria-current="${G===e?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap shrink-0 ${G===e?"bg-accent text-white":"border border-hairline text-muted"}">${s(a)}</button>`).join("")}
        </nav>
      </header>
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <p id="teacher-toast" role="status" class="hidden"></p>
        <div data-role="tab-content" class="space-y-5"></div>
      </main>
      <div data-role="slide-backdrop" class="hidden fixed inset-0 z-30 bg-black/25"></div>
      <aside data-role="slide-over" role="dialog" aria-modal="true" aria-label="Detail Analisis Siswa" class="hidden fixed inset-y-0 right-0 z-40 w-full max-w-xl bg-surface border-l border-hairline shadow-2xl flex flex-col"></aside>
    `;const w=t.querySelector('[data-role="tab-content"]');if(G==="results")w.innerHTML=`
        <section class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Ringkasan Metrik">
          ${[["total","Total Pengumpulan",c,"text-ink"],["aiDone","Analisis AI Selesai",r,"text-accent"],["unreviewed","Belum Diperiksa",m,"text-amberlab"],["avg","Rata-rata Skor",i,"text-ink"]].map(([e,a,o,p])=>`
            <div class="p-4 rounded-xl bg-surface border border-hairline">
              <p class="text-xs text-muted">${s(a)}</p>
              <p data-metric="${e}" class="mt-1 font-mono tabular-nums text-2xl font-bold ${p}">${s(o)}</p>
            </div>`).join("")}
        </section>
        <section class="flex flex-wrap items-center gap-2 text-xs" aria-label="Filter Hasil">
          <select id="filter-class" aria-label="Filter Kelas" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Kelas</option>
            ${l.classes.map(e=>`<option value="${s(e)}" ${me===e?"selected":""}>${s(e)}</option>`).join("")}
          </select>
          <select id="filter-task" aria-label="Filter Tugas" class="px-3 py-2 rounded-lg border border-hairline bg-surface max-w-[220px]">
            <option value="">Semua Tugas</option>
            ${l.tasks.map(e=>{const a=Ce(e),o=String(e.Judul||e.title||a);return`<option value="${s(a)}" ${ge===a?"selected":""}>${s(o)}</option>`}).join("")}
          </select>
          <select id="filter-status" aria-label="Filter Status AI" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Status AI</option>
            ${it.map(e=>`<option value="${e}" ${fe===e?"selected":""}>${e}</option>`).join("")}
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
      `,be();else if(G==="tasks"){const e=Me(),a=Z?l.tasks.find(n=>Ce(n)===Z):void 0,o=a?ot(a):[],p=a?Fe(a):{},g=Object.entries(p).map(([n,x])=>`${n}=${x}`).join(`
`),f=a?String(a["ID Media"]||a.mediaId||""):"",h=a?a.Terbuka===!0:!0,y=a?a["Izinkan Terlambat"]===!0:!1;w.innerHTML=`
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
              <input id="task-classes" type="text" value="${s(o.join(", "))}" placeholder="X-1, X-2" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
              ${l.classes.length?`<div class="flex flex-wrap gap-1 pt-1">${l.classes.map(n=>`<button type="button" data-pick-class="${s(n)}" class="px-2 py-0.5 rounded border border-hairline bg-subtle font-mono text-[11px] hover:border-accent">+ ${s(n)}</button>`).join("")}</div>`:""}
            </div>
            <div class="space-y-1">
              <label for="task-due" class="block font-medium text-muted">Tenggat (opsional)</label>
              <input id="task-due" type="datetime-local" value="${s(dt(a==null?void 0:a.Tenggat))}" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
            </div>
            <div class="space-y-1 md:col-span-2">
              <label for="task-custom-codes" class="block font-medium text-muted">Kode Kelas Khusus (opsional, format per baris: Kelas=KODE)</label>
              <textarea id="task-custom-codes" rows="2" placeholder="Kosongkan untuk dibuat otomatis" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono text-xs">${s(g)}</textarea>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex flex-wrap gap-4 text-xs">
              <label class="inline-flex items-center gap-2"><input id="task-open" type="checkbox" ${h?"checked":""} class="accent-[#0F5C59]" /><span>Tugas terbuka</span></label>
              <label class="inline-flex items-center gap-2"><input id="task-allow-late" type="checkbox" ${y?"checked":""} class="accent-[#0F5C59]" /><span>Izinkan terlambat</span></label>
            </div>
            <button id="btn-save-task" type="button" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">${a?"Perbarui Tugas":"Simpan Tugas"}</button>
          </div>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Daftar Tugas">
          ${l.tasks.length?l.tasks.map(n=>{const x=Ce(n),v=Fe(n),b=n.Status==="NONAKTIF",E=j.filter(D=>String(D.taskId)===x),K=E.filter(D=>D.submitted).length;return`
                  <article class="p-5 rounded-xl bg-surface border border-hairline flex flex-col justify-between gap-4">
                    <div class="space-y-2.5">
                      <div class="flex items-start justify-between gap-2">
                        <h3 class="font-serif text-lg font-bold leading-snug text-ink">${s(n.Judul||n.title||"Tugas")}</h3>
                        <span class="px-2 py-0.5 rounded font-mono text-[10px] shrink-0 ${b?"status-warn":"status-ok"}">${b?"NONAKTIF":"AKTIF"}</span>
                      </div>
                      <p class="font-mono text-[11px] text-muted">${s(n["ID Media"]||n.mediaId||"-")}</p>
                      <div class="flex flex-wrap gap-3 text-xs font-mono tabular-nums text-muted">
                        <span>Pengumpulan: ${s(n.submissionCount??0)}</span>
                        ${U?`<span>Peserta: ${K}/${E.length}</span>`:""}
                      </div>
                      ${n.Tenggat?`<p class="text-[11px] font-mono text-muted">Tenggat: ${s(He(n.Tenggat))}</p>`:""}
                      <div class="space-y-1.5 pt-1">
                        ${Object.entries(v).map(([D,Se])=>`
                          <div class="flex items-center justify-between gap-2 text-xs px-2.5 py-1.5 rounded bg-subtle font-mono">
                            <span class="truncate">${s(D)}: ${s(Se)}</span>
                            <button type="button" data-copy-code="${s(Se)}" class="text-accent hover:underline shrink-0">Salin</button>
                          </div>`).join("")||'<p class="text-xs text-muted">Belum ada kode kelas.</p>'}
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-2 pt-3 border-t border-hairline text-xs">
                      <button type="button" data-edit-task="${s(x)}" class="px-2.5 py-1 rounded-lg border border-hairline hover:border-accent">Ubah</button>
                      ${b?"":`<button type="button" data-archive-task="${s(x)}" class="px-2.5 py-1 rounded-lg border border-hairline text-amberlab hover:border-amberlab">Arsipkan</button>`}
                      <button type="button" data-delete-task="${s(x)}" class="px-2.5 py-1 rounded-lg border border-hairline text-muted hover:text-ink">Hapus</button>
                    </div>
                  </article>`}).join(""):'<p class="text-sm text-muted col-span-full">Belum ada tugas. Buat tugas baru di formulir di atas.</p>'}
        </section>
      `}else if(G==="students"){const e=Array.from(new Set([...l.classes,..._.map(a=>a.className)].filter(Boolean))).sort();w.innerHTML=`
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
      `,$e()}else{V.length||(V=qe([]));const e=ke(),a=Te(A,V),o=new Set(Be.map(f=>f.id)),p=["10","11","12","umum"].map(f=>{const h=f==="10"?"Kelas 10 (Fase E)":f==="11"?"Kelas 11 (Fase F)":f==="12"?"Kelas 12 (Fase F)":"Lintas Kelas",y=a.filter(n=>n.gradeKey===f);return{label:h,opts:y}}),g=(f,h)=>`
        <select data-move-chapter="${s(f)}" aria-label="Pindahkan bab materi" ${k?"":"disabled"} class="px-2 py-1 rounded-lg border border-hairline bg-canvas text-[11px] text-ink max-w-[200px] sm:max-w-[225px] truncate cursor-pointer disabled:opacity-40">
          ${p.map(y=>`<optgroup label="${s(y.label)}">${y.opts.map(n=>`<option value="${s(n.id)}" ${n.id===h?"selected":""}>${s(n.name)}</option>`).join("")}</optgroup>`).join("")}
        </select>`;w.innerHTML=`
        <section class="p-5 rounded-xl bg-surface border border-hairline space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <h2 class="font-serif text-xl font-bold text-ink">Katalog Media &amp; Urutan Pembelajaran</h2>
              <p class="text-xs text-muted max-w-2xl leading-relaxed">Hanya guru yang dapat memindahkan bab, mengubah urutan bab/materi (<span class="font-mono">learningOrder</span> &amp; <span class="font-mono">chapterOrder</span>), dan mengatur visibilitas. Siswa hanya dapat membintangi dan melihat materi terakhir yang dipelajari.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button id="btn-sync-drive" type="button" class="px-3 py-2 rounded-lg border border-accent/40 bg-subtle/60 text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors">Sinkronisasi Drive</button>
              <button id="btn-reset-catalog-order" type="button" ${k?"":"disabled"} class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-medium text-muted hover:text-ink hover:border-accent disabled:opacity-40 disabled:cursor-not-allowed">Reset Urutan Bawaan</button>
              <button id="btn-save-catalog" type="button" ${k?"":"disabled"} class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed">Simpan Pengaturan Katalog</button>
            </div>
          </div>
          <div class="p-4 rounded-xl border border-hairline bg-canvas space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-xs font-semibold uppercase tracking-wide text-accent">Buat Bab Baru</h3>
              <span class="text-[11px] text-muted">Misalnya: <strong class="text-ink">Persiapan SAS</strong> untuk tiap jenjang kelas</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-[190px_1fr_1fr_auto] gap-2.5 items-center">
              <select id="new-chapter-grade" ${k?"":"disabled"} aria-label="Pilih jenjang kelas untuk bab baru" class="px-3 py-2 rounded-lg border border-hairline bg-surface text-xs text-ink disabled:opacity-40">
                <option value="all-grades">Semua Jenjang (Kelas 10, 11, 12)</option>
                <option value="10">Kelas 10 (Fase E)</option>
                <option value="11">Kelas 11 (Fase F)</option>
                <option value="12">Kelas 12 (Fase F)</option>
                <option value="umum">Lintas Kelas</option>
              </select>
              <input id="new-chapter-name" type="text" maxlength="120" ${k?"":"disabled"} placeholder="Nama bab (cth: Persiapan SAS)" class="px-3 py-2 rounded-lg border border-hairline bg-surface text-xs text-ink disabled:opacity-40" />
              <input id="new-chapter-desc" type="text" maxlength="180" ${k?"":"disabled"} placeholder="Deskripsi singkat (opsional)" class="px-3 py-2 rounded-lg border border-hairline bg-surface text-xs text-ink disabled:opacity-40" />
              <button id="btn-add-chapter" type="button" ${k?"":"disabled"} class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed shrink-0">+ Tambah Bab</button>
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
          ${X?`<p data-role="catalog-settings-note" role="alert" class="p-3 rounded-lg bg-subtle border border-amberlab/40 text-xs font-medium text-amberlab">${s(X)}</p>`:k?"":'<p data-role="catalog-settings-note" class="text-xs text-muted">Memuat pengaturan katalog saat ini sebelum penyimpanan diaktifkan...</p>'}
          <div class="space-y-5">
            ${e.length?e.map(f=>`
                  <div class="space-y-2.5">
                    <h3 class="font-serif text-lg font-bold text-ink pb-1.5 border-b border-hairline flex items-baseline justify-between gap-2">
                      <span>${s(f.gradeLabel)} <span class="font-mono text-[11px] font-semibold text-accent">${s(f.phaseLabel)}</span></span>
                      <span class="font-mono text-[11px] font-normal text-muted">${f.chapters.length} bab</span>
                    </h3>
                    <div class="space-y-3">
                      ${f.chapters.map((h,y)=>{const n=h.chapter.id;return`
                        <div class="rounded-xl border border-hairline bg-canvas overflow-hidden" data-teacher-chapter="${s(n)}">
                          <div class="px-3.5 py-2.5 bg-subtle/60 border-b border-hairline flex flex-wrap items-center justify-between gap-2">
                            <div class="min-w-0">
                              <span class="font-semibold text-sm text-ink">${s(h.chapter.name)}</span>
                              ${o.has(n)?"":`<span class="ml-1.5 px-1.5 py-0.5 rounded bg-accent/15 text-accent font-mono text-[9.5px] font-semibold">${n.startsWith("folder-")?"Folder Drive":"Bab Kustom"}</span>`}
                              <span class="ml-2 font-mono text-[10px] text-muted">${h.items.length} materi</span>
                            </div>
                            <div class="flex items-center gap-1 shrink-0">
                              ${h.items.length>0?`<button type="button" data-send-generator-chapter="${s(n)}" ${k?"":"disabled"} title="Teruskan materi bab ini ke Generator Modul Ajar (maks 9 pertemuan)" class="px-2 py-1 rounded border border-accent/45 bg-surface text-[11px] font-medium text-accent hover:bg-accent hover:text-white transition-colors disabled:opacity-35 cursor-pointer">Modul Bab ↗</button>`:""}
                              ${!o.has(n)&&!n.startsWith("folder-")&&h.items.length===0?`<button type="button" data-ch-delete="${s(n)}" ${k?"":"disabled"} title="Hapus bab kustom kosong" class="px-2 py-1 rounded border border-amberlab/40 bg-surface font-mono text-[11px] text-amberlab hover:bg-amberlab/10 disabled:opacity-35">Hapus</button>`:""}
                              <button type="button" data-ch-move="${s(n)}" data-grade-key="${s(f.gradeKey)}" data-dir="up" ${y===0||!k?"disabled":""} title="Naikkan urutan bab" class="px-2 py-1 rounded border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↑ Bab</button>
                              <button type="button" data-ch-move="${s(n)}" data-grade-key="${s(f.gradeKey)}" data-dir="down" ${y===f.chapters.length-1||!k?"disabled":""} title="Turunkan urutan bab" class="px-2 py-1 rounded border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↓ Bab</button>
                            </div>
                          </div>
                          <div class="divide-y divide-hairline bg-surface">
                            ${h.items.length?h.items.map((x,v)=>{const b=ve(x),E=Qe(x.format);return`
                              <div class="px-3.5 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 text-sm" data-catalog-row="${s(b)}">
                                <label class="flex items-center gap-3 min-w-0 flex-1 cursor-pointer">
                                  <input type="checkbox" ${re.has(b)?"":"checked"} data-catalog-id="${s(b)}" class="accent-[#0F5C59] shrink-0" />
                                  <span class="font-mono tabular-nums text-[11px] text-muted w-6 shrink-0">${v+1<10?"0":""}${v+1}</span>
                                  <span class="min-w-0 flex-1">
                                    <span class="flex flex-wrap items-center gap-2">
                                      <span class="text-ink font-medium truncate">${s(x.title)}</span>
                                      <span class="px-1.5 py-0.5 rounded font-mono text-[10px] ${E.cls} shrink-0">${s(E.label)}</span>
                                      ${ce.has(b)?'<span class="px-1.5 py-0.5 rounded bg-amberlab/15 text-amberlab font-mono text-[9.5px] font-semibold shrink-0">Belum disimpan</span>':""}
                                    </span>
                                    <span class="block font-mono text-[10.5px] text-muted truncate">${s(b)}${x.mediaId&&x.mediaId!==b?` · ${s(x.mediaId)}`:""}</span>
                                  </span>
                                </label>
                                <div class="flex items-center gap-1.5 shrink-0 pl-9 sm:pl-0">
                                  <button type="button" data-send-generator-item="${s(b)}" title="Teruskan materi ini ke Generator Modul Ajar / Lesson Plan" class="px-2 py-1 rounded border border-accent/45 bg-canvas text-[11px] font-medium text-accent hover:bg-accent hover:text-white transition-colors shrink-0 cursor-pointer">Modul Ajar ↗</button>
                                  <button type="button" data-share-catalog-url="${s(Je(x))}" data-share-catalog-title="${s(x.title)}" title="Salin tautan langsung untuk QA / siswa" class="px-2 py-1 rounded border border-hairline bg-canvas text-[11px] font-medium text-muted hover:text-accent hover:border-accent inline-flex items-center gap-1 shrink-0 cursor-pointer">${Ye}<span>Bagikan</span></button>
                                  ${g(b,n)}
                                  <button type="button" data-item-move="${s(b)}" data-chapter-id="${s(n)}" data-dir="up" ${v===0||!k?"disabled":""} title="Naikkan urutan materi" class="px-2 py-1 rounded border border-hairline bg-canvas font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↑</button>
                                  <button type="button" data-item-move="${s(b)}" data-chapter-id="${s(n)}" data-dir="down" ${v===h.items.length-1||!k?"disabled":""} title="Turunkan urutan materi" class="px-2 py-1 rounded border border-hairline bg-canvas font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↓</button>
                                </div>
                              </div>`}).join(""):'<p class="px-3.5 py-3 text-xs text-muted">Belum ada materi di bab ini. Gunakan dropdown <strong>Pindah Bab</strong> pada materi lain untuk memindahkannya ke sini.</p>'}
                          </div>
                        </div>`}).join("")}
                    </div>
                  </div>`).join(""):'<p class="py-4 text-xs text-muted">Belum ada media pada katalog aktif.</p>'}
          </div>
        </section>
      `}t.querySelectorAll("[data-tab]").forEach(e=>e.addEventListener("click",()=>{const a=e.dataset.tab;a&&(G=a,M(),a==="tasks"&&!U&&ae().then(()=>{G==="tasks"&&M()}).catch(o=>S(O(o,"Gagal memuat peserta tugas."),"warn")),a==="students"&&!W&&Ee().then(()=>{G==="students"&&M()}).catch(o=>S(O(o,"Gagal memuat daftar siswa."),"warn")),a==="catalog"&&!k&&Ie().then(()=>{G==="catalog"&&M()}).catch(o=>{S(O(o,"Gagal memuat pengaturan katalog."),"warn"),G==="catalog"&&M()}))})),(H=t.querySelector("#theme-toggle"))==null||H.addEventListener("click",()=>{const e=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",e?"dark":"light")}catch{}}),($=t.querySelector("#btn-refresh"))==null||$.addEventListener("click",async()=>{try{l=await N("dashboardFast",d),G==="tasks"&&await ae(!0),G==="students"&&await Ee(!0),G==="catalog"&&await Ie(!0),M(),S("Data diperbarui.","ok")}catch(e){S(O(e,"Gagal menyegarkan data."),"warn")}}),(q=t.querySelector("#btn-logout"))==null||q.addEventListener("click",async()=>{await N("logout",d).catch(()=>{}),d="",l={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},j=[],_=[],U=!1,W=!1,k=!1,X="",A={},V=[],re=new Set,z=[],B=[],de=!1,ce=new Set,me="",ge="",fe="",xe="",he="",ye="",Z="",te="",ue=null,Oe()}),(P=t.querySelector("#filter-class"))==null||P.addEventListener("change",e=>{me=e.target.value,be()}),(Q=t.querySelector("#filter-task"))==null||Q.addEventListener("change",e=>{ge=e.target.value,be()}),(J=t.querySelector("#filter-status"))==null||J.addEventListener("change",e=>{fe=e.target.value,be()}),(L=t.querySelector("#filter-search"))==null||L.addEventListener("input",e=>{xe=e.target.value.trim().toLowerCase(),be()}),(R=t.querySelector("#student-filter-class"))==null||R.addEventListener("change",e=>{he=e.target.value,$e()}),(F=t.querySelector("#student-search"))==null||F.addEventListener("input",e=>{ye=e.target.value.trim().toLowerCase(),$e()}),t.querySelectorAll("[data-pick-class]").forEach(e=>e.addEventListener("click",()=>{const a=String(e.dataset.pickClass||""),o=t.querySelector("#task-classes");if(!o||!a)return;const p=o.value.split(",").map(g=>g.trim()).filter(Boolean);p.includes(a)||p.push(a),o.value=p.join(", ")})),(Y=t.querySelector("#btn-cancel-edit-task"))==null||Y.addEventListener("click",()=>{Z="",M()}),(ie=t.querySelector("#btn-save-task"))==null||ie.addEventListener("click",async e=>{const a=e.currentTarget,o=t.querySelector("#task-title").value.trim(),p=t.querySelector("#task-media").value.trim(),g=t.querySelector("#task-classes").value.split(",").map(b=>b.trim()).filter(Boolean),f=t.querySelector("#task-due").value.trim(),h=t.querySelector("#task-open").checked,y=t.querySelector("#task-allow-late").checked,n=t.querySelector("#task-custom-codes").value.trim(),x={};n&&n.split(/\r?\n/).forEach(b=>{const E=b.indexOf("=");if(E>0){const K=b.slice(0,E).trim(),D=b.slice(E+1).trim().toUpperCase();K&&D&&(x[K]=D)}});const v={title:o,mediaId:p,classes:g,open:h,allowLate:y};if(Z&&(v.id=Z),Object.keys(x).length&&(v.classCodes=x),f){const b=new Date(f);v.due=Number.isNaN(b.getTime())?"":b.toISOString()}else v.due="";a.disabled=!0;try{await N("saveTask",d,{task:v}),Z="",l=await N("dashboardFast",d),await ae(!0),M(),S("Tugas berhasil disimpan.","ok")}catch(b){S(O(b,"Gagal menyimpan tugas."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-edit-task]").forEach(e=>e.addEventListener("click",()=>{Z=String(e.dataset.editTask||""),M()})),t.querySelectorAll("[data-archive-task]").forEach(e=>e.addEventListener("click",async()=>{const a=e,o=String(a.dataset.archiveTask||"");a.disabled=!0;try{await N("archiveTask",d,{id:o}),l=await N("dashboardFast",d),M(),S("Tugas diarsipkan.","ok")}catch(p){S(O(p,"Gagal mengarsipkan tugas."),"warn"),a.disabled=!1}})),t.querySelectorAll("[data-delete-task]").forEach(e=>e.addEventListener("click",async()=>{if(!window.confirm("Hapus tugas ini secara permanen?"))return;const a=e,o=String(a.dataset.deleteTask||"");a.disabled=!0;try{await N("deleteTask",d,{id:o}),Z===o&&(Z=""),l=await N("dashboardFast",d),await ae(!0),M(),S("Tugas dihapus.","ok")}catch(p){S(O(p,"Gagal menghapus tugas."),"warn"),a.disabled=!1}})),t.querySelectorAll("[data-copy-code]").forEach(e=>e.addEventListener("click",()=>{var o;const a=String(e.dataset.copyCode||"");(o=navigator.clipboard)==null||o.writeText(a).catch(()=>{}),S(`Kode kelas ${a} disalin.`,"ok")})),(le=t.querySelector("#btn-save-students"))==null||le.addEventListener("click",async e=>{const a=e.currentTarget,o=t.querySelector("#students-bulk").value;a.disabled=!0;try{const p=await N("saveStudents",d,{students:o});await Ee(!0),l=await N("dashboardFast",d),M(),S(`Daftar siswa tersimpan (${(p==null?void 0:p.saved)??0} baris).`,"ok")}catch(p){S(O(p,"Gagal menyimpan daftar siswa."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-catalog-id]").forEach(e=>{e.addEventListener("change",()=>{const a=e,o=a.dataset.catalogId||"";o&&(a.checked?re.delete(o):re.add(o))})}),t.querySelectorAll("[data-item-move]").forEach(e=>{e.addEventListener("click",()=>{if(!k)return;const a=e,o=a.dataset.itemMove||"",p=a.dataset.chapterId||"",g=a.dataset.dir==="up"?-1:1;pe();const h=ke().flatMap(D=>D.chapters).find(D=>D.chapter.id===p);if(!h)return;const y=h.items.map(ve),n=y.indexOf(o),x=n+g;if(n<0||x<0||x>=y.length)return;const v=y[n],b=y[x],E=z.indexOf(v),K=z.indexOf(b);E<0||K<0||([z[E],z[K]]=[z[K],z[E]],M())})}),t.querySelectorAll("[data-ch-move]").forEach(e=>{e.addEventListener("click",()=>{if(!k)return;const a=e,o=a.dataset.chMove||"",p=a.dataset.gradeKey||"",g=a.dataset.dir==="up"?-1:1;pe();const f=ke().find(K=>K.gradeKey===p);if(!f)return;const h=f.chapters.map(K=>K.chapter.id),y=h.indexOf(o),n=y+g;if(y<0||n<0||n>=h.length)return;const x=h[y],v=h[n],b=B.indexOf(x),E=B.indexOf(v);b<0||E<0||([B[b],B[E]]=[B[E],B[b]],de=!0,M())})}),(se=t.querySelector("#btn-add-chapter"))==null||se.addEventListener("click",async e=>{if(!k)return;const a=e.currentTarget,o=t.querySelector("#new-chapter-grade"),p=t.querySelector("#new-chapter-name"),g=t.querySelector("#new-chapter-desc"),f=((p==null?void 0:p.value)||"").trim();if(!f){S("Isi nama bab terlebih dahulu (misalnya: Persiapan SAS).","warn"),p==null||p.focus();return}const h=((g==null?void 0:g.value)||"").trim(),y=(o==null?void 0:o.value)==="all-grades"?["10","11","12"]:[(o==null?void 0:o.value)||"10"],n=f.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48)||"bab-baru",x=Te(A),v={};for(const b of y){const E=b==="umum"?"umum":`k${b}`;let K=`custom-${E}-${n}`,D=2;for(;x.some(we=>we.id===K)||Object.prototype.hasOwnProperty.call(v,`chapter:${K}`);)K=`custom-${E}-${n}-${D++}`;const Le=x.filter(we=>we.gradeKey===b).reduce((we,Ze)=>Math.max(we,Ze.order),b==="10"?104:b==="11"?207:b==="12"?308:990);v[`chapter:${K}`]={name:f,desc:h||`Kumpulan materi ${f}${b==="umum"?"":` Kelas ${b}`}.`,gradeKey:b,order:Le+1}}a.disabled=!0;try{await N("saveCatalogSettings",d,{changes:v}),A={...A,...v},pe(),M(),S(y.length>1?`Bab "${f}" berhasil dibuat untuk Kelas 10, 11, dan 12.`:`Bab "${f}" berhasil dibuat.`,"ok")}catch(b){S(O(b,"Gagal menambahkan bab baru."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-ch-delete]").forEach(e=>{e.addEventListener("click",async()=>{if(!k)return;const a=e,o=a.dataset.chDelete||"";if(o){a.disabled=!0;try{const p={[`chapter:${o}`]:{deleted:!0}};await N("saveCatalogSettings",d,{changes:p}),A={...A,...p},B=B.filter(g=>g!==o),M(),S("Bab kustom dihapus.","ok")}catch(p){S(O(p,"Gagal menghapus bab kustom."),"warn"),a.disabled=!1}}})}),t.querySelectorAll("[data-move-chapter]").forEach(e=>{e.addEventListener("change",()=>{if(!k)return;const a=e,o=a.dataset.moveChapter||"",p=a.value,g=Te(A,V).find(v=>v.id===p);if(!o||!g)return;const f=`material:${o}`,h=A[f],y=h&&typeof h=="object"&&!Array.isArray(h)?h:{},n=g.gradeKey==="10"?"Kelas 10":g.gradeKey==="11"?"Kelas 11":g.gradeKey==="12"?"Kelas 12":"Semua Kelas (Umum)",x=g.gradeKey==="umum"?"umum":`kelas-${g.gradeKey}`;A={...A,[f]:{...y,grade:n,chapterOverride:{id:g.id,name:g.name,desc:g.desc,order:g.order,gradeKey:x}}},ce.add(o),pe(),M(),S(`Materi dipindahkan ke ${g.name}. Klik Simpan Pengaturan Katalog untuk menyimpan.`,"info")})}),t.querySelectorAll("[data-send-generator-item]").forEach(e=>{e.addEventListener("click",()=>{const a=e.dataset.sendGeneratorItem||"",o=V.find(g=>ve(g)===a);if(!o)return;const p=Pe([o]);window.open(p,"_blank","noopener,noreferrer"),S(`Membuka Generator Modul Ajar untuk "${o.title}"...`,"ok")})}),t.querySelectorAll("[data-send-generator-chapter]").forEach(e=>{e.addEventListener("click",()=>{const a=e.dataset.sendGeneratorChapter||"",p=ke().flatMap(y=>y.chapters).find(y=>y.chapter.id===a);if(!p||!p.items.length)return;const g=p.items.filter(y=>!re.has(ve(y))),f=(g.length?g:p.items).slice(0,9),h=Pe(f);window.open(h,"_blank","noopener,noreferrer"),S(`Membuka Generator Modul Ajar untuk ${f.length} materi dari ${p.chapter.name}...`,"ok")})}),t.querySelectorAll("[data-share-catalog-url]").forEach(e=>{e.addEventListener("click",()=>{const a=e,o=a.dataset.shareCatalogUrl||"",p=a.dataset.shareCatalogTitle||"materi";o&&et(o).then(g=>{const f=a.innerHTML,h=a.className;a.textContent="✓ Tersalin",a.className="px-2 py-1 rounded border border-accent/60 bg-accent/10 text-accent text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer",window.setTimeout(()=>{a.innerHTML=f,a.className=h},2e3),S(g?`Tautan langsung "${p}" tersalin. Siap dilampirkan.`:`Salin tautan "${p}" dari jendela yang muncul.`,"ok")})})}),(oe=t.querySelector("#btn-sync-drive"))==null||oe.addEventListener("click",async e=>{const a=e.currentTarget;a.disabled=!0;const o=a.textContent||"Sinkronisasi Drive";a.textContent="Menyinkronkan Drive...";try{const g=await(await fetch(`${tt}?action=syncDrive`,{signal:AbortSignal.timeout(15e4)})).json();if(!(g!=null&&g.success))throw new Error(String((g==null?void 0:g.message)||"Sinkronisasi Drive gagal."));await Ie(!0),M(),S(String(g.message||`Sinkronisasi selesai (${g.count??0} materi).`),"ok")}catch(p){S(O(p,"Gagal menyinkronkan folder Google Drive."),"warn")}finally{a.disabled=!1,a.textContent=o}}),(I=t.querySelector("#btn-reset-catalog-order"))==null||I.addEventListener("click",()=>{k&&(A={...A,learningOrder:void 0,chapterOrder:void 0},z=[],B=[],de=!0,pe(),M(),S("Urutan dikembalikan ke urutan bawaan kurikulum. Tekan Simpan untuk menerapkan.","info"))}),(ne=t.querySelector("#btn-save-catalog"))==null||ne.addEventListener("click",async e=>{if(!k)return;const a=e.currentTarget,o=[],p={},g=new Set;t.querySelectorAll("[data-catalog-id]").forEach(h=>{const y=h,n=y.dataset.catalogId||"";n&&(o.push(n),y.checked||(g.add(n),p[n]=!0))});const f={learningOrder:o,hidden:p};de&&B.length&&(f.chapterOrder=B),ce.forEach(h=>{const y=`material:${h}`;A[y]&&(f[y]=A[y])}),a.disabled=!0;try{await N("saveCatalogSettings",d,{changes:f}),re=g,A={...A,...f},de=!1,ce=new Set,k=!0,X="",M(),S("Perubahan bab, urutan, dan pengaturan katalog tersimpan.","ok")}catch(h){S(O(h,"Gagal menyimpan pengaturan katalog."),"warn")}finally{a.disabled=!k}}),(C=t.querySelector('[data-role="slide-backdrop"]'))==null||C.addEventListener("click",Ae),je||(je=!0,document.addEventListener("keydown",e=>{e.key==="Escape"&&te&&Ae()}))},We=async c=>{var p,g,f,h,y;if(!c)return;te=c,ee="practice";const r=t.querySelector('[data-role="slide-over"]'),m=t.querySelector('[data-role="slide-backdrop"]');if(!r)return;r.classList.remove("hidden"),m==null||m.classList.remove("hidden"),r.innerHTML='<div class="p-6 text-sm text-muted">Memuat detail &amp; analisis AI...</div>';let u;try{u=await N("detail",d,{id:c})}catch(n){r.innerHTML=`
        <div class="p-5 border-b border-hairline flex items-center justify-between">
          <h2 class="font-serif text-xl font-bold">Detail Analisis Siswa</h2>
          <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded border border-hairline text-xs">Tutup</button>
        </div>
        <div class="p-6"><p class="p-3 rounded-lg status-warn text-xs">${s(O(n,"Gagal memuat detail pengumpulan."))}</p></div>
      `,(p=r.querySelector("#btn-close-pane"))==null||p.addEventListener("click",Ae);return}if(te!==c)return;ue=u;const i=l.results.find(n=>n.id===c),T=u.analysis||{},w=u.review||{},H=String(T["Status AI"]||(i==null?void 0:i.aiStatus)||"BELUM_DIANTREKAN"),$=T["Skor Rekomendasi AI"]??(i==null?void 0:i.aiScore)??"",q=T["Kelengkapan LKS (%)"]??"",P=String(T["Model AI"]||(i==null?void 0:i.model)||""),Q=String(T["Ringkasan AI"]??u.summary??(i==null?void 0:i.summary)??"-"),J=ct(T.Miskonsepsi??u.misconception??(i==null?void 0:i.misconception)),L=String(T["Umpan Balik Siswa"]??""),R=String(T["Saran Guru"]??u.teacherAdvice??"-"),F=String(T["Pesan Error"]??(i==null?void 0:i.error)??""),Y=String(w.Status||(Ge.includes(i==null?void 0:i.review)?i==null?void 0:i.review:"Disetujui")),ie=w["Nilai Akhir"]!==void 0&&w["Nilai Akhir"]!==""?String(w["Nilai Akhir"]):(i==null?void 0:i.finalScore)!==void 0?String(i.finalScore):"",le=String(w["Catatan Guru"]??""),se=String(u.name||(i==null?void 0:i.name)||"Siswa"),oe=String(u.className||(i==null?void 0:i.className)||""),I=String((i==null?void 0:i.nis)||""),ne=(i==null?void 0:i.identityConfirmed)===!1,C=[["practice","Latihan Mandiri"],["lkpd","LKPD & Esai"],["quiz","Evaluasi PG"],["reflection","Refleksi"]];r.innerHTML=`
      <div class="p-5 border-b border-hairline flex items-start justify-between gap-3 shrink-0">
        <div class="min-w-0">
          <p class="font-mono text-[11px] text-muted truncate">${s(oe)}${I?` - NIS ${s(I)}`:""} - ${s(u.media||(i==null?void 0:i.media)||"")}</p>
          <h2 class="font-serif text-xl font-bold text-ink truncate">${s(se)}</h2>
        </div>
        <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded-lg border border-hairline text-xs shrink-0 hover:border-accent">Tutup</button>
      </div>
      <div class="p-5 flex-1 overflow-y-auto space-y-5 text-sm">
        <section class="p-4 rounded-xl bg-subtle border border-hairline space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span class="px-2 py-0.5 rounded ${Re(H)}">${s(H)}</span>
            <div class="flex flex-wrap gap-3 text-muted tabular-nums">
              ${$!==""?`<span>Skor AI: <strong class="text-ink">${s($)}</strong></span>`:""}
              ${q!==""?`<span>LKS: <strong class="text-ink">${s(q)}%</strong></span>`:""}
              ${P?`<span>${s(P)}</span>`:""}
            </div>
          </div>
          <p class="text-ink leading-relaxed">${s(Q)}</p>
          <p class="p-2.5 rounded-lg ${J?"status-warn":"status-ok"} text-xs font-medium">Miskonsepsi: ${s(J||"Tidak terdeteksi")}</p>
          ${L?`<p class="text-xs text-ink"><span class="font-mono text-muted">Umpan Balik Siswa:</span> ${s(L)}</p>`:""}
          <p class="text-xs text-muted"><span class="font-mono">Saran Guru:</span> ${s(R)}</p>
          ${F?`<p class="p-2 rounded status-warn text-xs font-mono">${s(F)}</p>`:""}
        </section>

        <section class="space-y-3">
          <div class="flex items-center gap-1.5 overflow-x-auto border-b border-hairline pb-2 text-xs" role="tablist">
            ${C.map(([n,x])=>`<button type="button" role="tab" aria-selected="${ee===n?"true":"false"}" data-detail-tab="${n}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${ee===n?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${s(x)}</button>`).join("")}
          </div>
          <div data-role="detail-tab-body" class="space-y-2.5"></div>
        </section>
      </div>
      <div class="p-4 border-t border-hairline bg-surface space-y-3 shrink-0">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <select id="review-status" aria-label="Status Pemeriksaan" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm">
            ${Ge.map(n=>`<option value="${n}" ${Y===n?"selected":""}>${n}</option>`).join("")}
          </select>
          <input id="review-score" type="number" min="0" max="100" value="${s(ie)}" placeholder="Nilai Akhir (0-100)" aria-label="Nilai Akhir" class="px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono tabular-nums text-sm" />
          <input id="review-note" type="text" value="${s(le)}" placeholder="Catatan guru" aria-label="Catatan Guru" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm" />
        </div>
        <div class="space-y-2 text-xs">
          <label class="inline-flex items-center gap-2 text-muted">
            <input id="review-confirm-identity" type="checkbox" class="accent-[#0F5C59]" />
            <span>Konfirmasi identitas siswa${ne?" (disarankan)":""}</span>
          </label>
          <div id="review-identity-fields" class="hidden grid grid-cols-2 gap-2">
            <input id="review-student-name" type="text" value="${s(se)}" placeholder="Nama terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas text-xs" />
            <input id="review-student-nis" type="text" value="${s(I)}" placeholder="NIS terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas font-mono text-xs" />
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" id="btn-save-review" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Simpan Review</button>
          <button type="button" id="btn-reopen" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Buka Revisi 1x</button>
          <button type="button" id="btn-retry-ai" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Ulang Analisis AI</button>
        </div>
        <p id="review-feedback" role="status" class="hidden text-xs font-medium px-2.5 py-1.5 rounded-lg"></p>
      </div>
    `;const e=(n,x="ok")=>{const v=r.querySelector("#review-feedback");v&&(v.textContent=n,v.className=`text-xs font-medium px-2.5 py-1.5 rounded-lg ${x==="ok"?"status-ok":x==="warn"?"status-warn":"status-info"}`)};De(),(g=r.querySelector("#btn-close-pane"))==null||g.addEventListener("click",Ae),r.querySelectorAll("[data-detail-tab]").forEach(n=>n.addEventListener("click",()=>{ee=n.dataset.detailTab,r.querySelectorAll("[data-detail-tab]").forEach(x=>{const v=x,b=v.dataset.detailTab===ee;v.setAttribute("aria-selected",b?"true":"false"),v.className=`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${b?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}`}),De()}));const a=r.querySelector("#review-confirm-identity"),o=r.querySelector("#review-identity-fields");a.addEventListener("change",()=>{o.classList.toggle("hidden",!a.checked)}),(f=r.querySelector("#btn-save-review"))==null||f.addEventListener("click",async n=>{const x=n.currentTarget,v=r.querySelector("#review-status").value,b=r.querySelector("#review-score").value.trim(),E=b===""?"":Number(b),K=r.querySelector("#review-note").value,D={id:te,status:v,score:E,note:K};a.checked&&(D.identityConfirmed=!0,D.studentName=r.querySelector("#review-student-name").value.trim(),D.nis=r.querySelector("#review-student-nis").value.trim()),x.disabled=!0;try{await N("review",d,D),l=await N("dashboardFast",d),a.checked&&await ae(!0),Ve(),be(),e("Review guru tersimpan.","ok"),S("Review guru tersimpan.","ok")}catch(Se){const Le=O(Se,"Gagal menyimpan review guru.");e(Le,"warn"),S(Le,"warn")}finally{x.disabled=!1}}),(h=r.querySelector("#btn-reopen"))==null||h.addEventListener("click",async n=>{const x=n.currentTarget;x.disabled=!0;try{const v=U;await ae();const b=l.results.find(K=>K.id===te)||i;let E=Ue(b,j);if(!E&&v&&(await ae(!0),E=Ue(b,j)),!E){const K="Peserta tugas tidak ditemukan untuk pengumpulan ini.";e(K,"warn"),S(K,"warn");return}await N("reopen",d,{id:E.id}),await ae(!0),e("Izin revisi 1x dibuka.","ok"),S("Izin revisi 1x dibuka.","ok")}catch(v){const b=O(v,"Gagal membuka izin revisi.");e(b,"warn"),S(b,"warn")}finally{x.disabled=!1}}),(y=r.querySelector("#btn-retry-ai"))==null||y.addEventListener("click",async n=>{const x=n.currentTarget;x.disabled=!0;try{await N("retryAI",d,{id:te}),e("Analisis AI diantrekan ulang.","ok"),S("Analisis AI diantrekan ulang.","ok")}catch(v){const b=O(v,"Gagal mengantrekan ulang analisis AI.");e(b,"warn"),S(b,"warn")}finally{x.disabled=!1}})};Oe()}const ze=document.getElementById("teacher-app");if(ze){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}ut(ze)}
