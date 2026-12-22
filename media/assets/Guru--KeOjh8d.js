import{t as E,S as qe,g as ze,G as Je,b as Xe,a as Ve,f as Ze,c as We}from"./curriculum-T-6OXfz7.js";const Me=["Disetujui","Dikoreksi","Perlu tindak lanjut"],Ye=["SELESAI","MENUNGGU","GAGAL","COBA_LAGI","BELUM_DIANTREKAN"];function s(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Qe(){const t=window;return Array.isArray(t.__pkFallbackMediaCatalog)?t.__pkFallbackMediaCatalog:[]}function Le(t){return String(t["ID Pengumpulan"]??"")}function et(t){if(t["Kelas JSON"])try{const o=JSON.parse(String(t["Kelas JSON"]));if(Array.isArray(o))return o.map(d=>String(d).trim()).filter(Boolean)}catch{}return String(t.Kelas??"").split(",").map(o=>o.trim()).filter(Boolean)}function De(t){if(t.classCodes&&typeof t.classCodes=="object")return t.classCodes;if(t["Kode Kelas JSON"])try{const o=JSON.parse(String(t["Kode Kelas JSON"]));if(o&&typeof o=="object")return o}catch{}return{}}function tt(t){if(!t)return"";const o=new Date(t);if(Number.isNaN(o.getTime()))return"";const d=R=>String(R).padStart(2,"0");return`${o.getFullYear()}-${d(o.getMonth()+1)}-${d(o.getDate())}T${d(o.getHours())}:${d(o.getMinutes())}`}function Oe(t){if(!t)return"-";const o=new Date(t);return Number.isNaN(o.getTime())?String(t):o.toLocaleString("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}function Be(t){return t==="SELESAI"?"status-ok":t==="GAGAL"||t==="COBA_LAGI"?"status-warn":"status-info"}function at(t){if(Array.isArray(t)){const o=t.map(d=>String(d??"").trim()).filter(Boolean);return o.length?o.join("; "):""}return String(t??"").trim()}function Ge(t){return Array.isArray(t)?t.filter(o=>o&&typeof o=="object"):t&&typeof t=="object"?Object.entries(t).map(([o,d])=>d&&typeof d=="object"?{id:o,...d}:{id:o,catatan:String(d??"")}):[]}function Pe(t,o){if(!t)return;const d=String(t.name||"").trim().toLowerCase(),R=String(t.nis||"").replace(/^'/,"").trim(),_=String(t.className||"").trim();return o.find(P=>{const V=String(P.taskId||"")===String(t.taskId||""),T=!_||String(P.className||"").trim()===_,z=!!R&&String(P.nis||"").replace(/^'/,"").trim()===R,K=!!d&&String(P.name||"").trim().toLowerCase()===d;return V&&T&&(z||K)})}function Te(t){const o=[];t.skor!==void 0&&t.skor!==""&&o.push(`Skor AI: ${String(t.skor)}`),t.status&&o.push(String(t.status));const d=t.catatan||t.komentar||t.umpanBalik||"";return d&&o.push(String(d)),o.join(" - ")}function j(t,o){return t instanceof Error&&t.message?t.message:o}function st(t){let o="",d={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},R=[],_=[],P=!1,V=!1,T=!1,z="",K={},le=[],oe=new Set,F=[],B=[],de=!1,ce=new Set,q="results",Z="practice",me="",be="",ge="",fe="",xe="",he="",U="",W="",ue=null,Ee=!1;const Ie=()=>d.media&&d.media.length?d.media:Qe(),He=()=>d.results.filter(l=>!(me&&l.className!==me||be&&String(l.taskId||"")!==be||ge&&l.aiStatus!==ge||fe&&!`${l.name} ${l.nis} ${l.className} ${l.task}`.toLowerCase().includes(fe))),k=(l,n="info")=>{const p=t.querySelector("#teacher-toast");p&&(p.textContent=l,p.className=`p-3 rounded-lg text-xs font-medium border border-hairline ${n==="ok"?"status-ok":n==="warn"?"status-warn":"status-info"}`)},Y=async(l=!1)=>{if(P&&!l)return;const n=await E("taskData",o);R=Array.isArray(n)?n:[],P=!0},$e=async(l=!1)=>{if(V&&!l)return;const n=await E("studentData",o);_=Array.isArray(n)?n:[],V=!0},ye=l=>l.id||l.mediaId||"",Ne=l=>l.length>0?l:Ie().map(n=>({id:n.id,mediaId:n.id,title:n.title,subject:"Kimia",grade:"",topic:"",format:"JSON",url:"",description:"",date:"",folderId:""})),ke=()=>{const l={...K,learningOrder:F.length?F:K.learningOrder,chapterOrder:B.length?B:K.chapterOrder},n=Xe(le,l);return Ve(n,l)},ve=()=>{const l=ke(),n=[],p=[];for(const i of l)for(const r of i.chapters){n.push(r.chapter.id);for(const y of r.items)p.push(ye(y))}B=n,F=p},Ae=async(l=!1)=>{if(!(T&&!l))try{const[n,p]=await Promise.all([Ze(!0),We().catch(()=>[])]);K=n||{},le=Ne(Array.isArray(p)?p:[]);const i=new Set;if(Array.isArray(n.learningOrder)){const r=new Set(n.learningOrder.map(y=>String(y)));le.forEach(y=>{var H;const x=ye(y),D=((H=String(y.url??"").match(/\/file\/d\/([a-zA-Z0-9_-]+)/))==null?void 0:H[1])||"";r.has(x)||D&&r.has(D)||y.mediaId&&r.has(y.mediaId)||i.add(x)})}else n.hidden&&typeof n.hidden=="object"&&Object.entries(n.hidden).forEach(([r,y])=>{y&&i.add(r)});oe=i,de=!1,ce=new Set,B=Array.isArray(n.chapterOrder)?n.chapterOrder.map(r=>String(r)):[],F=Array.isArray(n.learningOrder)?n.learningOrder.map(r=>String(r)):[],ve(),T=!0,z=""}catch(n){throw T=!1,z=`Gagal memuat pengaturan katalog (${j(n,"koneksi terputus")}). Penyimpanan dinonaktifkan agar pengaturan lama tidak tertimpa.`,n}},pe=()=>{const l=t.querySelector("#results-tbody"),n=t.querySelector("#results-count");if(!l)return;const p=He();if(n&&(n.textContent=`Menampilkan ${p.length} dari ${d.results.length} pengumpulan`),!p.length){l.innerHTML='<tr><td colspan="6" class="p-6 text-center text-xs text-muted">Tidak ada pengumpulan yang sesuai filter.</td></tr>';return}l.innerHTML=p.map(i=>`
      <tr data-sub-id="${s(i.id)}" class="cursor-pointer hover:bg-subtle/70 transition-colors">
        <td class="p-3 align-top">
          <div class="font-semibold text-ink">${s(i.name)}</div>
          <div class="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted">
            <span>${s(i.className)}</span>
            ${i.nis?`<span>NIS ${s(i.nis)}</span>`:""}
            ${i.identityConfirmed===!1?'<span class="px-1.5 py-0.5 rounded status-warn">Perlu verifikasi</span>':""}
          </div>
        </td>
        <td class="p-3 align-top">
          <div class="text-ink">${s(i.task)}</div>
          <div class="mt-0.5 font-mono text-[11px] text-muted">${s(Oe(i.time))}${i.late?" - Terlambat":""}</div>
        </td>
        <td class="p-3 align-top text-right font-mono tabular-nums">${s(i.quiz===""||i.quiz===void 0?"-":i.quiz)}</td>
        <td class="p-3 align-top text-right font-mono tabular-nums">${s(i.aiScore===""||i.aiScore===void 0?"-":i.aiScore)}</td>
        <td class="p-3 align-top"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${Be(String(i.aiStatus||""))}">${s(i.aiStatus||"BELUM_DIANTREKAN")}</span></td>
        <td class="p-3 align-top">
          <div class="text-ink">${s(i.review||"Belum diperiksa")}</div>
          ${i.finalScore!==""&&i.finalScore!==void 0?`<div class="font-mono tabular-nums text-[11px] text-accent font-semibold">Nilai: ${s(i.finalScore)}</div>`:""}
        </td>
      </tr>`).join(""),l.querySelectorAll("tr[data-sub-id]").forEach(i=>i.addEventListener("click",()=>void _e(String(i.dataset.subId||""))))},Se=()=>{const l=t.querySelector("#students-tbody");if(!l)return;const n=_.filter(p=>!(xe&&p.className!==xe||he&&!`${p.name} ${p.nis} ${p.className}`.toLowerCase().includes(he)));if(!n.length){l.innerHTML=`<tr><td colspan="5" class="p-6 text-center text-xs text-muted">${V?"Tidak ada siswa yang sesuai filter.":"Memuat daftar siswa..."}</td></tr>`;return}l.innerHTML=n.map(p=>`
      <tr>
        <td class="p-3 font-mono tabular-nums text-muted">${s(p.nis)}</td>
        <td class="p-3 font-medium text-ink">${s(p.name)}</td>
        <td class="p-3 font-mono text-muted">${s(p.className)}</td>
        <td class="p-3"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${p.active?"status-ok":"status-warn"}">${p.active?"Aktif":"Nonaktif"}</span></td>
        <td class="p-3 text-right">
          <button
            type="button"
            data-toggle-student="${s(p.id)}"
            data-next-active="${p.active?"false":"true"}"
            class="px-2.5 py-1 rounded-lg border border-hairline text-xs hover:border-accent"
          >${p.active?"Nonaktifkan":"Aktifkan"}</button>
        </td>
      </tr>`).join(""),l.querySelectorAll("[data-toggle-student]").forEach(p=>p.addEventListener("click",async()=>{const i=p,r=String(i.dataset.toggleStudent||""),y=i.dataset.nextActive==="true";i.disabled=!0;try{await E("setStudentActive",o,{id:r,active:y}),_=_.map(x=>x.id===r?{...x,active:y}:x),Se(),k(y?"Siswa diaktifkan.":"Siswa dinonaktifkan.","ok"),d=await E("dashboardFast",o)}catch(x){k(j(x,"Gagal memperbarui status siswa."),"warn"),i.disabled=!1}}))},Ce=()=>{var Q;const l=t.querySelector('[data-role="detail-tab-body"]');if(!l||!ue)return;const n=ue.answers||{},p=n.jawaban||n,i=p.isianLain||{},r=p.esai||{},y=p.lks||{},x=p.refleksi||{},D=Array.isArray(p.kuis)?p.kuis:[];let G=[],H=[];const J=(Q=ue.analysis)==null?void 0:Q["Detail Penilaian JSON"];if(typeof J=="string"&&J.trim())try{const A=JSON.parse(J);G=Ge(A.penilaianEsai),H=Ge(A.catatanLks)}catch{}const ae=(A,O)=>A.find(M=>String(M.id||M.item||M.kunci||"").toLowerCase()===O.toLowerCase());if(Z==="practice"){const A=Object.entries(i);l.innerHTML=A.length?A.map(([O,M])=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
              <p class="font-mono text-[11px] text-muted">${s(O)}</p>
              <p class="mt-1 whitespace-pre-wrap text-ink">${s(M)}</p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada isian latihan mandiri.</p>'}else if(Z==="lkpd"){const A=Object.entries(y),O=Object.entries(r),M=new Set,X=new Set,se=A.map(([L,te])=>{const e=ae(H,L);e&&(e.id||e.item||e.kunci)&&M.add(String(e.id||e.item||e.kunci).toLowerCase());const a=e?Te(e):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">LKPD &middot; ${s(L)}</p>
              <p class="whitespace-pre-wrap text-ink">${s(te)}</p>
              ${a?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Catatan AI: ${s(a)}</p>`:""}
            </div>`}).join(""),ne=O.map(([L,te])=>{const e=ae(G,L);e&&(e.id||e.item||e.kunci)&&X.add(String(e.id||e.item||e.kunci).toLowerCase());const a=e?Te(e):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">Esai &middot; ${s(L)}</p>
              <p class="whitespace-pre-wrap text-ink">${s(te)}</p>
              ${a?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Penilaian AI: ${s(a)}</p>`:""}
            </div>`}).join(""),ee=[...H.filter(L=>!M.has(String(L.id||L.item||L.kunci||"").toLowerCase())),...G.filter(L=>!X.has(String(L.id||L.item||L.kunci||"").toLowerCase()))].map(L=>Te(L)).filter(Boolean),re=ee.length?`<div class="p-3 rounded-lg border border-hairline bg-subtle space-y-1"><p class="font-mono text-[11px] text-muted uppercase">Catatan AI Tambahan</p>${ee.map(L=>`<p class="text-xs text-ink">${s(L)}</p>`).join("")}</div>`:"";l.innerHTML=se||ne||re?`<div class="space-y-2.5">${se}${ne}${re}</div>`:'<p class="text-xs text-muted">Belum ada data LKPD atau esai analisis.</p>'}else if(Z==="quiz")l.innerHTML=D.length?D.map((A,O)=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1">
              <div class="flex items-start justify-between gap-2">
                <p class="font-mono text-[11px] text-muted">Soal ${s(A.nomor??O+1)}</p>
                <span class="px-2 py-0.5 rounded font-mono text-[11px] ${A.benar?"status-ok":"status-warn"}">${A.benar?"Benar":"Salah"}</span>
              </div>
              <p class="text-sm text-ink">${s(A.pertanyaan||"-")}</p>
              <p class="text-xs text-muted">Jawaban siswa: <span class="font-medium text-ink">${s(A.jawaban||"-")}</span></p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada jawaban evaluasi pilihan ganda.</p>';else{const A=Object.entries(x),O=n.laporanTeks?String(n.laporanTeks):"";A.length?l.innerHTML=A.map(([M,X])=>`
          <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
            <p class="font-mono text-[11px] text-muted">${s(M)}</p>
            <p class="mt-1 whitespace-pre-wrap text-ink">${s(X)}</p>
          </div>`).join(""):O?l.innerHTML=`<pre class="p-3 rounded-lg border border-hairline bg-canvas/50 text-xs whitespace-pre-wrap font-mono">${s(O)}</pre>`:l.innerHTML='<p class="text-xs text-muted">Belum ada refleksi siswa.</p>'}},we=()=>{const l=t.querySelector('[data-role="slide-over"]'),n=t.querySelector('[data-role="slide-backdrop"]');l==null||l.classList.add("hidden"),n==null||n.classList.add("hidden"),W="",ue=null},je=()=>{t.innerHTML=`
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
    `;const l=t.querySelector("#teacher-password"),n=t.querySelector("#btn-login"),p=async()=>{const i=t.querySelector("#teacher-msg");i.textContent="Memeriksa kredensial...",n.disabled=!0;try{const r=await E("loginDashboard","",{password:l.value});o=r.token,d=r.dashboard||{results:[],tasks:[],classes:[],media:[]},R=Array.isArray(d.participants)?d.participants:[],_=Array.isArray(d.students)?d.students:[],P=!1,V=!1,T=!1,z="",q="results",I()}catch(r){i.textContent=j(r,"Gagal masuk."),n.disabled=!1}};n.addEventListener("click",()=>void p()),l.addEventListener("keydown",i=>{i.key==="Enter"&&p()})},Re=()=>{const l=d.results.length,n=d.results.filter(x=>x.aiStatus==="SELESAI").length,p=d.results.filter(x=>x.review==="Belum diperiksa").length,i=d.results.map(x=>x.finalScore!==""&&x.finalScore!==void 0?Number(x.finalScore):Number(x.quiz)).filter(x=>Number.isFinite(x)),r=i.length?(i.reduce((x,D)=>x+D,0)/i.length).toFixed(1):"0.0",y={total:String(l),aiDone:String(n),unreviewed:String(p),avg:r};Object.entries(y).forEach(([x,D])=>{const G=t.querySelector(`[data-metric="${x}"]`);G&&(G.textContent=D)})},I=()=>{var D,G,H,J,ae,Q,A,O,M,X,se,ne,ee,re,L,te;const l=d.results.length,n=d.results.filter(e=>e.aiStatus==="SELESAI").length,p=d.results.filter(e=>e.review==="Belum diperiksa").length,i=d.results.map(e=>e.finalScore!==""&&e.finalScore!==void 0?Number(e.finalScore):Number(e.quiz)).filter(e=>Number.isFinite(e)),r=i.length?(i.reduce((e,a)=>e+a,0)/i.length).toFixed(1):"0.0",y=[["results","Hasil & Analisis AI"],["tasks","Tugas & Kode Kelas"],["students","Daftar Siswa"],["catalog","Katalog Media"]];t.innerHTML=`
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div class="flex items-center gap-5 min-w-0">
            <a href="./index.html" class="font-serif text-lg font-bold tracking-tight text-ink whitespace-nowrap">Ruang Guru</a>
            <nav aria-label="Menu Ruang Guru" class="hidden md:flex items-center gap-1 text-xs">
              ${y.map(([e,a])=>`<button type="button" data-tab="${e}" aria-current="${q===e?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${q===e?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${s(a)}</button>`).join("")}
            </nav>
          </div>
          <div class="flex items-center gap-2 text-xs shrink-0">
            <button id="theme-toggle" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Tema</button>
            <button id="btn-refresh" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline hover:border-accent">Segarkan</button>
            <button id="btn-logout" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Keluar</button>
          </div>
        </div>
        <nav aria-label="Menu Ruang Guru Mobile" class="md:hidden border-t border-hairline px-3 py-2 flex items-center gap-1.5 overflow-x-auto text-xs bg-surface">
          ${y.map(([e,a])=>`<button type="button" data-tab="${e}" aria-current="${q===e?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap shrink-0 ${q===e?"bg-accent text-white":"border border-hairline text-muted"}">${s(a)}</button>`).join("")}
        </nav>
      </header>
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <p id="teacher-toast" role="status" class="hidden"></p>
        <div data-role="tab-content" class="space-y-5"></div>
      </main>
      <div data-role="slide-backdrop" class="hidden fixed inset-0 z-30 bg-black/25"></div>
      <aside data-role="slide-over" role="dialog" aria-modal="true" aria-label="Detail Analisis Siswa" class="hidden fixed inset-y-0 right-0 z-40 w-full max-w-xl bg-surface border-l border-hairline shadow-2xl flex flex-col"></aside>
    `;const x=t.querySelector('[data-role="tab-content"]');if(q==="results")x.innerHTML=`
        <section class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Ringkasan Metrik">
          ${[["total","Total Pengumpulan",l,"text-ink"],["aiDone","Analisis AI Selesai",n,"text-accent"],["unreviewed","Belum Diperiksa",p,"text-amberlab"],["avg","Rata-rata Skor",r,"text-ink"]].map(([e,a,c,m])=>`
            <div class="p-4 rounded-xl bg-surface border border-hairline">
              <p class="text-xs text-muted">${s(a)}</p>
              <p data-metric="${e}" class="mt-1 font-mono tabular-nums text-2xl font-bold ${m}">${s(c)}</p>
            </div>`).join("")}
        </section>
        <section class="flex flex-wrap items-center gap-2 text-xs" aria-label="Filter Hasil">
          <select id="filter-class" aria-label="Filter Kelas" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Kelas</option>
            ${d.classes.map(e=>`<option value="${s(e)}" ${me===e?"selected":""}>${s(e)}</option>`).join("")}
          </select>
          <select id="filter-task" aria-label="Filter Tugas" class="px-3 py-2 rounded-lg border border-hairline bg-surface max-w-[220px]">
            <option value="">Semua Tugas</option>
            ${d.tasks.map(e=>{const a=Le(e),c=String(e.Judul||e.title||a);return`<option value="${s(a)}" ${be===a?"selected":""}>${s(c)}</option>`}).join("")}
          </select>
          <select id="filter-status" aria-label="Filter Status AI" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Status AI</option>
            ${Ye.map(e=>`<option value="${e}" ${ge===e?"selected":""}>${e}</option>`).join("")}
          </select>
          <input id="filter-search" type="search" value="${s(fe)}" placeholder="Cari nama siswa, NIS, atau tugas..." class="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-hairline bg-surface" />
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
      `,pe();else if(q==="tasks"){const e=Ie(),a=U?d.tasks.find(g=>Le(g)===U):void 0,c=a?et(a):[],m=a?De(a):{},b=Object.entries(m).map(([g,u])=>`${g}=${u}`).join(`
`),w=a?String(a["ID Media"]||a.mediaId||""):"",f=a?a.Terbuka===!0:!0,$=a?a["Izinkan Terlambat"]===!0:!1;x.innerHTML=`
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
                ${e.map(g=>`<option value="${s(g.id)}" ${w===g.id?"selected":""}>${s(g.title)}</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label for="task-classes" class="block font-medium text-muted">Kelas (pisahkan dengan koma)</label>
              <input id="task-classes" type="text" value="${s(c.join(", "))}" placeholder="X-1, X-2" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
              ${d.classes.length?`<div class="flex flex-wrap gap-1 pt-1">${d.classes.map(g=>`<button type="button" data-pick-class="${s(g)}" class="px-2 py-0.5 rounded border border-hairline bg-subtle font-mono text-[11px] hover:border-accent">+ ${s(g)}</button>`).join("")}</div>`:""}
            </div>
            <div class="space-y-1">
              <label for="task-due" class="block font-medium text-muted">Tenggat (opsional)</label>
              <input id="task-due" type="datetime-local" value="${s(tt(a==null?void 0:a.Tenggat))}" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
            </div>
            <div class="space-y-1 md:col-span-2">
              <label for="task-custom-codes" class="block font-medium text-muted">Kode Kelas Khusus (opsional, format per baris: Kelas=KODE)</label>
              <textarea id="task-custom-codes" rows="2" placeholder="Kosongkan untuk dibuat otomatis" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono text-xs">${s(b)}</textarea>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex flex-wrap gap-4 text-xs">
              <label class="inline-flex items-center gap-2"><input id="task-open" type="checkbox" ${f?"checked":""} class="accent-[#0F5C59]" /><span>Tugas terbuka</span></label>
              <label class="inline-flex items-center gap-2"><input id="task-allow-late" type="checkbox" ${$?"checked":""} class="accent-[#0F5C59]" /><span>Izinkan terlambat</span></label>
            </div>
            <button id="btn-save-task" type="button" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">${a?"Perbarui Tugas":"Simpan Tugas"}</button>
          </div>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Daftar Tugas">
          ${d.tasks.length?d.tasks.map(g=>{const u=Le(g),v=De(g),h=g.Status==="NONAKTIF",S=R.filter(C=>String(C.taskId)===u),N=S.filter(C=>C.submitted).length;return`
                  <article class="p-5 rounded-xl bg-surface border border-hairline flex flex-col justify-between gap-4">
                    <div class="space-y-2.5">
                      <div class="flex items-start justify-between gap-2">
                        <h3 class="font-serif text-lg font-bold leading-snug text-ink">${s(g.Judul||g.title||"Tugas")}</h3>
                        <span class="px-2 py-0.5 rounded font-mono text-[10px] shrink-0 ${h?"status-warn":"status-ok"}">${h?"NONAKTIF":"AKTIF"}</span>
                      </div>
                      <p class="font-mono text-[11px] text-muted">${s(g["ID Media"]||g.mediaId||"-")}</p>
                      <div class="flex flex-wrap gap-3 text-xs font-mono tabular-nums text-muted">
                        <span>Pengumpulan: ${s(g.submissionCount??0)}</span>
                        ${P?`<span>Peserta: ${N}/${S.length}</span>`:""}
                      </div>
                      ${g.Tenggat?`<p class="text-[11px] font-mono text-muted">Tenggat: ${s(Oe(g.Tenggat))}</p>`:""}
                      <div class="space-y-1.5 pt-1">
                        ${Object.entries(v).map(([C,ie])=>`
                          <div class="flex items-center justify-between gap-2 text-xs px-2.5 py-1.5 rounded bg-subtle font-mono">
                            <span class="truncate">${s(C)}: ${s(ie)}</span>
                            <button type="button" data-copy-code="${s(ie)}" class="text-accent hover:underline shrink-0">Salin</button>
                          </div>`).join("")||'<p class="text-xs text-muted">Belum ada kode kelas.</p>'}
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-2 pt-3 border-t border-hairline text-xs">
                      <button type="button" data-edit-task="${s(u)}" class="px-2.5 py-1 rounded-lg border border-hairline hover:border-accent">Ubah</button>
                      ${h?"":`<button type="button" data-archive-task="${s(u)}" class="px-2.5 py-1 rounded-lg border border-hairline text-amberlab hover:border-amberlab">Arsipkan</button>`}
                      <button type="button" data-delete-task="${s(u)}" class="px-2.5 py-1 rounded-lg border border-hairline text-muted hover:text-ink">Hapus</button>
                    </div>
                  </article>`}).join(""):'<p class="text-sm text-muted col-span-full">Belum ada tugas. Buat tugas baru di formulir di atas.</p>'}
        </section>
      `}else if(q==="students"){const e=Array.from(new Set([...d.classes,..._.map(a=>a.className)].filter(Boolean))).sort();x.innerHTML=`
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
              ${e.map(a=>`<option value="${s(a)}" ${xe===a?"selected":""}>${s(a)}</option>`).join("")}
            </select>
            <input id="student-search" type="search" value="${s(he)}" placeholder="Cari nama atau NIS siswa..." class="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-hairline bg-surface" />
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
      `,Se()}else{le.length||(le=Ne([]));const e=ke(),a=["10","11","12","umum"].map(m=>{const b=m==="10"?"Kelas 10 (Fase E)":m==="11"?"Kelas 11 (Fase F)":m==="12"?"Kelas 12 (Fase F)":"Lintas Kelas",w=qe.filter(f=>f.gradeKey===m);return{label:b,opts:w}}),c=(m,b)=>`
        <select data-move-chapter="${s(m)}" aria-label="Pindahkan bab materi" ${T?"":"disabled"} class="px-2 py-1 rounded-lg border border-hairline bg-canvas text-[11px] text-ink max-w-[200px] sm:max-w-[225px] truncate cursor-pointer disabled:opacity-40">
          ${a.map(w=>`<optgroup label="${s(w.label)}">${w.opts.map(f=>`<option value="${s(f.id)}" ${f.id===b?"selected":""}>${s(f.name)}</option>`).join("")}</optgroup>`).join("")}
        </select>`;x.innerHTML=`
        <section class="p-5 rounded-xl bg-surface border border-hairline space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <h2 class="font-serif text-xl font-bold text-ink">Katalog Media &amp; Urutan Pembelajaran</h2>
              <p class="text-xs text-muted max-w-2xl leading-relaxed">Hanya guru yang dapat memindahkan bab, mengubah urutan bab/materi (<span class="font-mono">learningOrder</span> &amp; <span class="font-mono">chapterOrder</span>), dan mengatur visibilitas. Siswa hanya dapat membintangi dan melihat materi terakhir yang dipelajari.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button id="btn-sync-drive" type="button" class="px-3 py-2 rounded-lg border border-accent/40 bg-subtle/60 text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors">Sinkronisasi Drive</button>
              <button id="btn-reset-catalog-order" type="button" ${T?"":"disabled"} class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-medium text-muted hover:text-ink hover:border-accent disabled:opacity-40 disabled:cursor-not-allowed">Reset Urutan Bawaan</button>
              <button id="btn-save-catalog" type="button" ${T?"":"disabled"} class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed">Simpan Pengaturan Katalog</button>
            </div>
          </div>
          <details class="rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-xs text-muted">
            <summary class="cursor-pointer font-semibold text-ink select-none">Cara menambahkan PDF, PPTX, Video, HTML, atau JSON baru (melalui Google Drive)</summary>
            <ol class="mt-2 ml-4 list-decimal space-y-1 leading-relaxed">
              <li>Unggah berkas (<span class="font-mono">.pdf</span>, <span class="font-mono">.ppt/.pptx</span>, Google Slides, <span class="font-mono">.mp4/.webm</span>, <span class="font-mono">.html</span>, atau <span class="font-mono">.media.json</span>) ke folder Google Drive <span class="font-mono">Media_Pembelajaran_Kimia_Drive</span>.</li>
              <li>Pastikan izin berbagi folder diatur ke <strong>Siapa saja yang memiliki link</strong> (Viewer).</li>
              <li>Klik tombol <strong>Sinkronisasi Drive</strong> di atas agar berkas baru langsung terdeteksi otomatis. Setelah muncul di daftar, Anda bisa memindahkan babnya lewat menu <strong>Pindah Bab</strong> lalu klik <strong>Simpan Pengaturan Katalog</strong>.</li>
            </ol>
          </details>
          ${z?`<p data-role="catalog-settings-note" role="alert" class="p-3 rounded-lg bg-subtle border border-amberlab/40 text-xs font-medium text-amberlab">${s(z)}</p>`:T?"":'<p data-role="catalog-settings-note" class="text-xs text-muted">Memuat pengaturan katalog saat ini sebelum penyimpanan diaktifkan...</p>'}
          <div class="space-y-5">
            ${e.length?e.map(m=>`
                  <div class="space-y-2.5">
                    <h3 class="font-serif text-lg font-bold text-ink pb-1.5 border-b border-hairline flex items-baseline justify-between gap-2">
                      <span>${s(m.gradeLabel)} <span class="font-mono text-[11px] font-semibold text-accent">${s(m.phaseLabel)}</span></span>
                      <span class="font-mono text-[11px] font-normal text-muted">${m.chapters.length} bab</span>
                    </h3>
                    <div class="space-y-3">
                      ${m.chapters.map((b,w)=>{const f=b.chapter.id;return`
                        <div class="rounded-xl border border-hairline bg-canvas overflow-hidden" data-teacher-chapter="${s(f)}">
                          <div class="px-3.5 py-2.5 bg-subtle/60 border-b border-hairline flex flex-wrap items-center justify-between gap-2">
                            <div class="min-w-0">
                              <span class="font-semibold text-sm text-ink">${s(b.chapter.name)}</span>
                              <span class="ml-2 font-mono text-[10px] text-muted">${b.items.length} materi</span>
                            </div>
                            <div class="flex items-center gap-1 shrink-0">
                              <button type="button" data-ch-move="${s(f)}" data-grade-key="${s(m.gradeKey)}" data-dir="up" ${w===0||!T?"disabled":""} title="Naikkan urutan bab" class="px-2 py-1 rounded border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↑ Bab</button>
                              <button type="button" data-ch-move="${s(f)}" data-grade-key="${s(m.gradeKey)}" data-dir="down" ${w===m.chapters.length-1||!T?"disabled":""} title="Turunkan urutan bab" class="px-2 py-1 rounded border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↓ Bab</button>
                            </div>
                          </div>
                          <div class="divide-y divide-hairline bg-surface">
                            ${b.items.map(($,g)=>{const u=ye($),v=ze($.format);return`
                              <div class="px-3.5 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 text-sm" data-catalog-row="${s(u)}">
                                <label class="flex items-center gap-3 min-w-0 flex-1 cursor-pointer">
                                  <input type="checkbox" ${oe.has(u)?"":"checked"} data-catalog-id="${s(u)}" class="accent-[#0F5C59] shrink-0" />
                                  <span class="font-mono tabular-nums text-[11px] text-muted w-6 shrink-0">${g+1<10?"0":""}${g+1}</span>
                                  <span class="min-w-0 flex-1">
                                    <span class="flex flex-wrap items-center gap-2">
                                      <span class="text-ink font-medium truncate">${s($.title)}</span>
                                      <span class="px-1.5 py-0.5 rounded font-mono text-[10px] ${v.cls} shrink-0">${s(v.label)}</span>
                                      ${ce.has(u)?'<span class="px-1.5 py-0.5 rounded bg-amberlab/15 text-amberlab font-mono text-[9.5px] font-semibold shrink-0">Belum disimpan</span>':""}
                                    </span>
                                    <span class="block font-mono text-[10.5px] text-muted truncate">${s(u)}${$.mediaId&&$.mediaId!==u?` · ${s($.mediaId)}`:""}</span>
                                  </span>
                                </label>
                                <div class="flex items-center gap-1.5 shrink-0 pl-9 sm:pl-0">
                                  ${c(u,f)}
                                  <button type="button" data-item-move="${s(u)}" data-chapter-id="${s(f)}" data-dir="up" ${g===0||!T?"disabled":""} title="Naikkan urutan materi" class="px-2 py-1 rounded border border-hairline bg-canvas font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↑</button>
                                  <button type="button" data-item-move="${s(u)}" data-chapter-id="${s(f)}" data-dir="down" ${g===b.items.length-1||!T?"disabled":""} title="Turunkan urutan materi" class="px-2 py-1 rounded border border-hairline bg-canvas font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↓</button>
                                </div>
                              </div>`}).join("")}
                          </div>
                        </div>`}).join("")}
                    </div>
                  </div>`).join(""):'<p class="py-4 text-xs text-muted">Belum ada media pada katalog aktif.</p>'}
          </div>
        </section>
      `}t.querySelectorAll("[data-tab]").forEach(e=>e.addEventListener("click",()=>{const a=e.dataset.tab;a&&(q=a,I(),a==="tasks"&&!P&&Y().then(()=>{q==="tasks"&&I()}).catch(c=>k(j(c,"Gagal memuat peserta tugas."),"warn")),a==="students"&&!V&&$e().then(()=>{q==="students"&&I()}).catch(c=>k(j(c,"Gagal memuat daftar siswa."),"warn")),a==="catalog"&&!T&&Ae().then(()=>{q==="catalog"&&I()}).catch(c=>{k(j(c,"Gagal memuat pengaturan katalog."),"warn"),q==="catalog"&&I()}))})),(D=t.querySelector("#theme-toggle"))==null||D.addEventListener("click",()=>{const e=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",e?"dark":"light")}catch{}}),(G=t.querySelector("#btn-refresh"))==null||G.addEventListener("click",async()=>{try{d=await E("dashboardFast",o),q==="tasks"&&await Y(!0),q==="students"&&await $e(!0),q==="catalog"&&await Ae(!0),I(),k("Data diperbarui.","ok")}catch(e){k(j(e,"Gagal menyegarkan data."),"warn")}}),(H=t.querySelector("#btn-logout"))==null||H.addEventListener("click",async()=>{await E("logout",o).catch(()=>{}),o="",d={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},R=[],_=[],P=!1,V=!1,T=!1,z="",K={},le=[],oe=new Set,F=[],B=[],de=!1,ce=new Set,me="",be="",ge="",fe="",xe="",he="",U="",W="",ue=null,je()}),(J=t.querySelector("#filter-class"))==null||J.addEventListener("change",e=>{me=e.target.value,pe()}),(ae=t.querySelector("#filter-task"))==null||ae.addEventListener("change",e=>{be=e.target.value,pe()}),(Q=t.querySelector("#filter-status"))==null||Q.addEventListener("change",e=>{ge=e.target.value,pe()}),(A=t.querySelector("#filter-search"))==null||A.addEventListener("input",e=>{fe=e.target.value.trim().toLowerCase(),pe()}),(O=t.querySelector("#student-filter-class"))==null||O.addEventListener("change",e=>{xe=e.target.value,Se()}),(M=t.querySelector("#student-search"))==null||M.addEventListener("input",e=>{he=e.target.value.trim().toLowerCase(),Se()}),t.querySelectorAll("[data-pick-class]").forEach(e=>e.addEventListener("click",()=>{const a=String(e.dataset.pickClass||""),c=t.querySelector("#task-classes");if(!c||!a)return;const m=c.value.split(",").map(b=>b.trim()).filter(Boolean);m.includes(a)||m.push(a),c.value=m.join(", ")})),(X=t.querySelector("#btn-cancel-edit-task"))==null||X.addEventListener("click",()=>{U="",I()}),(se=t.querySelector("#btn-save-task"))==null||se.addEventListener("click",async e=>{const a=e.currentTarget,c=t.querySelector("#task-title").value.trim(),m=t.querySelector("#task-media").value.trim(),b=t.querySelector("#task-classes").value.split(",").map(h=>h.trim()).filter(Boolean),w=t.querySelector("#task-due").value.trim(),f=t.querySelector("#task-open").checked,$=t.querySelector("#task-allow-late").checked,g=t.querySelector("#task-custom-codes").value.trim(),u={};g&&g.split(/\r?\n/).forEach(h=>{const S=h.indexOf("=");if(S>0){const N=h.slice(0,S).trim(),C=h.slice(S+1).trim().toUpperCase();N&&C&&(u[N]=C)}});const v={title:c,mediaId:m,classes:b,open:f,allowLate:$};if(U&&(v.id=U),Object.keys(u).length&&(v.classCodes=u),w){const h=new Date(w);v.due=Number.isNaN(h.getTime())?"":h.toISOString()}else v.due="";a.disabled=!0;try{await E("saveTask",o,{task:v}),U="",d=await E("dashboardFast",o),await Y(!0),I(),k("Tugas berhasil disimpan.","ok")}catch(h){k(j(h,"Gagal menyimpan tugas."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-edit-task]").forEach(e=>e.addEventListener("click",()=>{U=String(e.dataset.editTask||""),I()})),t.querySelectorAll("[data-archive-task]").forEach(e=>e.addEventListener("click",async()=>{const a=e,c=String(a.dataset.archiveTask||"");a.disabled=!0;try{await E("archiveTask",o,{id:c}),d=await E("dashboardFast",o),I(),k("Tugas diarsipkan.","ok")}catch(m){k(j(m,"Gagal mengarsipkan tugas."),"warn"),a.disabled=!1}})),t.querySelectorAll("[data-delete-task]").forEach(e=>e.addEventListener("click",async()=>{if(!window.confirm("Hapus tugas ini secara permanen?"))return;const a=e,c=String(a.dataset.deleteTask||"");a.disabled=!0;try{await E("deleteTask",o,{id:c}),U===c&&(U=""),d=await E("dashboardFast",o),await Y(!0),I(),k("Tugas dihapus.","ok")}catch(m){k(j(m,"Gagal menghapus tugas."),"warn"),a.disabled=!1}})),t.querySelectorAll("[data-copy-code]").forEach(e=>e.addEventListener("click",()=>{var c;const a=String(e.dataset.copyCode||"");(c=navigator.clipboard)==null||c.writeText(a).catch(()=>{}),k(`Kode kelas ${a} disalin.`,"ok")})),(ne=t.querySelector("#btn-save-students"))==null||ne.addEventListener("click",async e=>{const a=e.currentTarget,c=t.querySelector("#students-bulk").value;a.disabled=!0;try{const m=await E("saveStudents",o,{students:c});await $e(!0),d=await E("dashboardFast",o),I(),k(`Daftar siswa tersimpan (${(m==null?void 0:m.saved)??0} baris).`,"ok")}catch(m){k(j(m,"Gagal menyimpan daftar siswa."),"warn"),a.disabled=!1}}),t.querySelectorAll("[data-catalog-id]").forEach(e=>{e.addEventListener("change",()=>{const a=e,c=a.dataset.catalogId||"";c&&(a.checked?oe.delete(c):oe.add(c))})}),t.querySelectorAll("[data-item-move]").forEach(e=>{e.addEventListener("click",()=>{if(!T)return;const a=e,c=a.dataset.itemMove||"",m=a.dataset.chapterId||"",b=a.dataset.dir==="up"?-1:1;ve();const f=ke().flatMap(C=>C.chapters).find(C=>C.chapter.id===m);if(!f)return;const $=f.items.map(ye),g=$.indexOf(c),u=g+b;if(g<0||u<0||u>=$.length)return;const v=$[g],h=$[u],S=F.indexOf(v),N=F.indexOf(h);S<0||N<0||([F[S],F[N]]=[F[N],F[S]],I())})}),t.querySelectorAll("[data-ch-move]").forEach(e=>{e.addEventListener("click",()=>{if(!T)return;const a=e,c=a.dataset.chMove||"",m=a.dataset.gradeKey||"",b=a.dataset.dir==="up"?-1:1;ve();const w=ke().find(N=>N.gradeKey===m);if(!w)return;const f=w.chapters.map(N=>N.chapter.id),$=f.indexOf(c),g=$+b;if($<0||g<0||g>=f.length)return;const u=f[$],v=f[g],h=B.indexOf(u),S=B.indexOf(v);h<0||S<0||([B[h],B[S]]=[B[S],B[h]],de=!0,I())})}),t.querySelectorAll("[data-move-chapter]").forEach(e=>{e.addEventListener("change",()=>{if(!T)return;const a=e,c=a.dataset.moveChapter||"",m=a.value,b=qe.find(v=>v.id===m);if(!c||!b)return;const w=`material:${c}`,f=K[w],$=f&&typeof f=="object"&&!Array.isArray(f)?f:{},g=b.gradeKey==="10"?"Kelas 10":b.gradeKey==="11"?"Kelas 11":b.gradeKey==="12"?"Kelas 12":"Semua Kelas (Umum)",u=b.gradeKey==="umum"?"umum":`kelas-${b.gradeKey}`;K={...K,[w]:{...$,grade:g,chapterOverride:{id:b.id,name:b.name,desc:b.desc,order:b.order,gradeKey:u}}},ce.add(c),ve(),I(),k(`Materi dipindahkan ke ${b.name}. Klik Simpan Pengaturan Katalog untuk menyimpan.`,"info")})}),(ee=t.querySelector("#btn-sync-drive"))==null||ee.addEventListener("click",async e=>{const a=e.currentTarget;a.disabled=!0;const c=a.textContent||"Sinkronisasi Drive";a.textContent="Menyinkronkan Drive...";try{const b=await(await fetch(`${Je}?action=syncDrive`,{signal:AbortSignal.timeout(15e4)})).json();if(!(b!=null&&b.success))throw new Error(String((b==null?void 0:b.message)||"Sinkronisasi Drive gagal."));await Ae(!0),I(),k(String(b.message||`Sinkronisasi selesai (${b.count??0} materi).`),"ok")}catch(m){k(j(m,"Gagal menyinkronkan folder Google Drive."),"warn")}finally{a.disabled=!1,a.textContent=c}}),(re=t.querySelector("#btn-reset-catalog-order"))==null||re.addEventListener("click",()=>{T&&(K={...K,learningOrder:void 0,chapterOrder:void 0},F=[],B=[],de=!0,ve(),I(),k("Urutan dikembalikan ke urutan bawaan kurikulum. Tekan Simpan untuk menerapkan.","info"))}),(L=t.querySelector("#btn-save-catalog"))==null||L.addEventListener("click",async e=>{if(!T)return;const a=e.currentTarget,c=[],m=new Set;t.querySelectorAll("[data-catalog-id]").forEach(w=>{const f=w,$=f.dataset.catalogId||"";$&&(f.checked?c.push($):m.add($))});const b={learningOrder:c};de&&B.length&&(b.chapterOrder=B),ce.forEach(w=>{const f=`material:${w}`;K[f]&&(b[f]=K[f])}),a.disabled=!0;try{await E("saveCatalogSettings",o,{changes:b}),oe=m,K={...K,...b},de=!1,ce=new Set,T=!0,z="",I(),k("Perubahan bab, urutan, dan pengaturan katalog tersimpan.","ok")}catch(w){k(j(w,"Gagal menyimpan pengaturan katalog."),"warn")}finally{a.disabled=!T}}),(te=t.querySelector('[data-role="slide-backdrop"]'))==null||te.addEventListener("click",we),Ee||(Ee=!0,document.addEventListener("keydown",e=>{e.key==="Escape"&&W&&we()}))},_e=async l=>{var b,w,f,$,g;if(!l)return;W=l,Z="practice";const n=t.querySelector('[data-role="slide-over"]'),p=t.querySelector('[data-role="slide-backdrop"]');if(!n)return;n.classList.remove("hidden"),p==null||p.classList.remove("hidden"),n.innerHTML='<div class="p-6 text-sm text-muted">Memuat detail &amp; analisis AI...</div>';let i;try{i=await E("detail",o,{id:l})}catch(u){n.innerHTML=`
        <div class="p-5 border-b border-hairline flex items-center justify-between">
          <h2 class="font-serif text-xl font-bold">Detail Analisis Siswa</h2>
          <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded border border-hairline text-xs">Tutup</button>
        </div>
        <div class="p-6"><p class="p-3 rounded-lg status-warn text-xs">${s(j(u,"Gagal memuat detail pengumpulan."))}</p></div>
      `,(b=n.querySelector("#btn-close-pane"))==null||b.addEventListener("click",we);return}if(W!==l)return;ue=i;const r=d.results.find(u=>u.id===l),y=i.analysis||{},x=i.review||{},D=String(y["Status AI"]||(r==null?void 0:r.aiStatus)||"BELUM_DIANTREKAN"),G=y["Skor Rekomendasi AI"]??(r==null?void 0:r.aiScore)??"",H=y["Kelengkapan LKS (%)"]??"",J=String(y["Model AI"]||(r==null?void 0:r.model)||""),ae=String(y["Ringkasan AI"]??i.summary??(r==null?void 0:r.summary)??"-"),Q=at(y.Miskonsepsi??i.misconception??(r==null?void 0:r.misconception)),A=String(y["Umpan Balik Siswa"]??""),O=String(y["Saran Guru"]??i.teacherAdvice??"-"),M=String(y["Pesan Error"]??(r==null?void 0:r.error)??""),X=String(x.Status||(Me.includes(r==null?void 0:r.review)?r==null?void 0:r.review:"Disetujui")),se=x["Nilai Akhir"]!==void 0&&x["Nilai Akhir"]!==""?String(x["Nilai Akhir"]):(r==null?void 0:r.finalScore)!==void 0?String(r.finalScore):"",ne=String(x["Catatan Guru"]??""),ee=String(i.name||(r==null?void 0:r.name)||"Siswa"),re=String(i.className||(r==null?void 0:r.className)||""),L=String((r==null?void 0:r.nis)||""),te=(r==null?void 0:r.identityConfirmed)===!1,e=[["practice","Latihan Mandiri"],["lkpd","LKPD & Esai"],["quiz","Evaluasi PG"],["reflection","Refleksi"]];n.innerHTML=`
      <div class="p-5 border-b border-hairline flex items-start justify-between gap-3 shrink-0">
        <div class="min-w-0">
          <p class="font-mono text-[11px] text-muted truncate">${s(re)}${L?` - NIS ${s(L)}`:""} - ${s(i.media||(r==null?void 0:r.media)||"")}</p>
          <h2 class="font-serif text-xl font-bold text-ink truncate">${s(ee)}</h2>
        </div>
        <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded-lg border border-hairline text-xs shrink-0 hover:border-accent">Tutup</button>
      </div>
      <div class="p-5 flex-1 overflow-y-auto space-y-5 text-sm">
        <section class="p-4 rounded-xl bg-subtle border border-hairline space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span class="px-2 py-0.5 rounded ${Be(D)}">${s(D)}</span>
            <div class="flex flex-wrap gap-3 text-muted tabular-nums">
              ${G!==""?`<span>Skor AI: <strong class="text-ink">${s(G)}</strong></span>`:""}
              ${H!==""?`<span>LKS: <strong class="text-ink">${s(H)}%</strong></span>`:""}
              ${J?`<span>${s(J)}</span>`:""}
            </div>
          </div>
          <p class="text-ink leading-relaxed">${s(ae)}</p>
          <p class="p-2.5 rounded-lg ${Q?"status-warn":"status-ok"} text-xs font-medium">Miskonsepsi: ${s(Q||"Tidak terdeteksi")}</p>
          ${A?`<p class="text-xs text-ink"><span class="font-mono text-muted">Umpan Balik Siswa:</span> ${s(A)}</p>`:""}
          <p class="text-xs text-muted"><span class="font-mono">Saran Guru:</span> ${s(O)}</p>
          ${M?`<p class="p-2 rounded status-warn text-xs font-mono">${s(M)}</p>`:""}
        </section>

        <section class="space-y-3">
          <div class="flex items-center gap-1.5 overflow-x-auto border-b border-hairline pb-2 text-xs" role="tablist">
            ${e.map(([u,v])=>`<button type="button" role="tab" aria-selected="${Z===u?"true":"false"}" data-detail-tab="${u}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${Z===u?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${s(v)}</button>`).join("")}
          </div>
          <div data-role="detail-tab-body" class="space-y-2.5"></div>
        </section>
      </div>
      <div class="p-4 border-t border-hairline bg-surface space-y-3 shrink-0">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <select id="review-status" aria-label="Status Pemeriksaan" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm">
            ${Me.map(u=>`<option value="${u}" ${X===u?"selected":""}>${u}</option>`).join("")}
          </select>
          <input id="review-score" type="number" min="0" max="100" value="${s(se)}" placeholder="Nilai Akhir (0-100)" aria-label="Nilai Akhir" class="px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono tabular-nums text-sm" />
          <input id="review-note" type="text" value="${s(ne)}" placeholder="Catatan guru" aria-label="Catatan Guru" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm" />
        </div>
        <div class="space-y-2 text-xs">
          <label class="inline-flex items-center gap-2 text-muted">
            <input id="review-confirm-identity" type="checkbox" class="accent-[#0F5C59]" />
            <span>Konfirmasi identitas siswa${te?" (disarankan)":""}</span>
          </label>
          <div id="review-identity-fields" class="hidden grid grid-cols-2 gap-2">
            <input id="review-student-name" type="text" value="${s(ee)}" placeholder="Nama terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas text-xs" />
            <input id="review-student-nis" type="text" value="${s(L)}" placeholder="NIS terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas font-mono text-xs" />
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" id="btn-save-review" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Simpan Review</button>
          <button type="button" id="btn-reopen" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Buka Revisi 1x</button>
          <button type="button" id="btn-retry-ai" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Ulang Analisis AI</button>
        </div>
        <p id="review-feedback" role="status" class="hidden text-xs font-medium px-2.5 py-1.5 rounded-lg"></p>
      </div>
    `;const a=(u,v="ok")=>{const h=n.querySelector("#review-feedback");h&&(h.textContent=u,h.className=`text-xs font-medium px-2.5 py-1.5 rounded-lg ${v==="ok"?"status-ok":v==="warn"?"status-warn":"status-info"}`)};Ce(),(w=n.querySelector("#btn-close-pane"))==null||w.addEventListener("click",we),n.querySelectorAll("[data-detail-tab]").forEach(u=>u.addEventListener("click",()=>{Z=u.dataset.detailTab,n.querySelectorAll("[data-detail-tab]").forEach(v=>{const h=v,S=h.dataset.detailTab===Z;h.setAttribute("aria-selected",S?"true":"false"),h.className=`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${S?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}`}),Ce()}));const c=n.querySelector("#review-confirm-identity"),m=n.querySelector("#review-identity-fields");c.addEventListener("change",()=>{m.classList.toggle("hidden",!c.checked)}),(f=n.querySelector("#btn-save-review"))==null||f.addEventListener("click",async u=>{const v=u.currentTarget,h=n.querySelector("#review-status").value,S=n.querySelector("#review-score").value.trim(),N=S===""?"":Number(S),C=n.querySelector("#review-note").value,ie={id:W,status:h,score:N,note:C};c.checked&&(ie.identityConfirmed=!0,ie.studentName=n.querySelector("#review-student-name").value.trim(),ie.nis=n.querySelector("#review-student-nis").value.trim()),v.disabled=!0;try{await E("review",o,ie),d=await E("dashboardFast",o),c.checked&&await Y(!0),Re(),pe(),a("Review guru tersimpan.","ok"),k("Review guru tersimpan.","ok")}catch(Ue){const Ke=j(Ue,"Gagal menyimpan review guru.");a(Ke,"warn"),k(Ke,"warn")}finally{v.disabled=!1}}),($=n.querySelector("#btn-reopen"))==null||$.addEventListener("click",async u=>{const v=u.currentTarget;v.disabled=!0;try{const h=P;await Y();const S=d.results.find(C=>C.id===W)||r;let N=Pe(S,R);if(!N&&h&&(await Y(!0),N=Pe(S,R)),!N){const C="Peserta tugas tidak ditemukan untuk pengumpulan ini.";a(C,"warn"),k(C,"warn");return}await E("reopen",o,{id:N.id}),await Y(!0),a("Izin revisi 1x dibuka.","ok"),k("Izin revisi 1x dibuka.","ok")}catch(h){const S=j(h,"Gagal membuka izin revisi.");a(S,"warn"),k(S,"warn")}finally{v.disabled=!1}}),(g=n.querySelector("#btn-retry-ai"))==null||g.addEventListener("click",async u=>{const v=u.currentTarget;v.disabled=!0;try{await E("retryAI",o,{id:W}),a("Analisis AI diantrekan ulang.","ok"),k("Analisis AI diantrekan ulang.","ok")}catch(h){const S=j(h,"Gagal mengantrekan ulang analisis AI.");a(S,"warn"),k(S,"warn")}finally{v.disabled=!1}})};je()}const Fe=document.getElementById("teacher-app");if(Fe){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}st(Fe)}
