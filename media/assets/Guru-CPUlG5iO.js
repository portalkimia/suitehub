import{t as I,g as Ue,b as ze,a as Je,f as _e,c as Xe}from"./curriculum-Mp6OONXd.js";const Ce=["Disetujui","Dikoreksi","Perlu tindak lanjut"],Ve=["SELESAI","MENUNGGU","GAGAL","COBA_LAGI","BELUM_DIANTREKAN"];function s(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ze(){const t=window;return Array.isArray(t.__pkFallbackMediaCatalog)?t.__pkFallbackMediaCatalog:[]}function $e(t){return String(t["ID Pengumpulan"]??"")}function We(t){if(t["Kelas JSON"])try{const d=JSON.parse(String(t["Kelas JSON"]));if(Array.isArray(d))return d.map(c=>String(c).trim()).filter(Boolean)}catch{}return String(t.Kelas??"").split(",").map(d=>d.trim()).filter(Boolean)}function Me(t){if(t.classCodes&&typeof t.classCodes=="object")return t.classCodes;if(t["Kode Kelas JSON"])try{const d=JSON.parse(String(t["Kode Kelas JSON"]));if(d&&typeof d=="object")return d}catch{}return{}}function Ye(t){if(!t)return"";const d=new Date(t);if(Number.isNaN(d.getTime()))return"";const c=H=>String(H).padStart(2,"0");return`${d.getFullYear()}-${c(d.getMonth()+1)}-${c(d.getDate())}T${c(d.getHours())}:${c(d.getMinutes())}`}function Oe(t){if(!t)return"-";const d=new Date(t);return Number.isNaN(d.getTime())?String(t):d.toLocaleString("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}function Ke(t){return t==="SELESAI"?"status-ok":t==="GAGAL"||t==="COBA_LAGI"?"status-warn":"status-info"}function Qe(t){if(Array.isArray(t)){const d=t.map(c=>String(c??"").trim()).filter(Boolean);return d.length?d.join("; "):""}return String(t??"").trim()}function De(t){return Array.isArray(t)?t.filter(d=>d&&typeof d=="object"):t&&typeof t=="object"?Object.entries(t).map(([d,c])=>c&&typeof c=="object"?{id:d,...c}:{id:d,catatan:String(c??"")}):[]}function Be(t,d){if(!t)return;const c=String(t.name||"").trim().toLowerCase(),H=String(t.nis||"").replace(/^'/,"").trim(),U=String(t.className||"").trim();return d.find(G=>{const Z=String(G.taskId||"")===String(t.taskId||""),L=!U||String(G.className||"").trim()===U,J=!!H&&String(G.nis||"").replace(/^'/,"").trim()===H,R=!!c&&String(G.name||"").trim().toLowerCase()===c;return Z&&L&&(J||R)})}function Ae(t){const d=[];t.skor!==void 0&&t.skor!==""&&d.push(`Skor AI: ${String(t.skor)}`),t.status&&d.push(String(t.status));const c=t.catatan||t.komentar||t.umpanBalik||"";return c&&d.push(String(c)),d.join(" - ")}function M(t,d){return t instanceof Error&&t.message?t.message:d}function et(t){let d="",c={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},H=[],U=[],G=!1,Z=!1,L=!1,J="",R={},ie=[],le=new Set,F=[],D=[],de=!1,j="results",W="practice",ue="",pe="",be="",me="",ge="",fe="",z="",Y="",oe=null,Le=!1;const Te=()=>c.media&&c.media.length?c.media:Ze(),Fe=()=>c.results.filter(l=>!(ue&&l.className!==ue||pe&&String(l.taskId||"")!==pe||be&&l.aiStatus!==be||me&&!`${l.name} ${l.nis} ${l.className} ${l.task}`.toLowerCase().includes(me))),k=(l,n="info")=>{const u=t.querySelector("#teacher-toast");u&&(u.textContent=l,u.className=`p-3 rounded-lg text-xs font-medium border border-hairline ${n==="ok"?"status-ok":n==="warn"?"status-warn":"status-info"}`)},Q=async(l=!1)=>{if(G&&!l)return;const n=await I("taskData",d);H=Array.isArray(n)?n:[],G=!0},we=async(l=!1)=>{if(Z&&!l)return;const n=await I("studentData",d);U=Array.isArray(n)?n:[],Z=!0},xe=l=>l.id||l.mediaId||"",Ie=l=>l.length>0?l:Te().map(n=>({id:n.id,mediaId:n.id,title:n.title,subject:"Kimia",grade:"",topic:"",format:"JSON",url:"",description:"",date:"",folderId:""})),he=()=>{const l={...R,learningOrder:F.length?F:R.learningOrder,chapterOrder:D.length?D:R.chapterOrder},n=ze(ie,l);return Je(n,l)},ve=()=>{const l=he(),n=[],u=[];for(const i of l)for(const r of i.chapters){n.push(r.chapter.id);for(const x of r.items)u.push(xe(x))}D=n,F=u},Ee=async(l=!1)=>{if(!(L&&!l))try{const[n,u]=await Promise.all([_e(!0),Xe().catch(()=>[])]);R=n||{},ie=Ie(Array.isArray(u)?u:[]);const i=new Set;if(Array.isArray(n.learningOrder)){const r=new Set(n.learningOrder.map(x=>String(x)));ie.forEach(x=>{var P;const b=xe(x),O=((P=String(x.url??"").match(/\/file\/d\/([a-zA-Z0-9_-]+)/))==null?void 0:P[1])||"";r.has(b)||O&&r.has(O)||x.mediaId&&r.has(x.mediaId)||i.add(b)})}else n.hidden&&typeof n.hidden=="object"&&Object.entries(n.hidden).forEach(([r,x])=>{x&&i.add(r)});le=i,de=!1,D=Array.isArray(n.chapterOrder)?n.chapterOrder.map(r=>String(r)):[],F=Array.isArray(n.learningOrder)?n.learningOrder.map(r=>String(r)):[],ve(),L=!0,J=""}catch(n){throw L=!1,J=`Gagal memuat pengaturan katalog (${M(n,"koneksi terputus")}). Penyimpanan dinonaktifkan agar pengaturan lama tidak tertimpa.`,n}},ce=()=>{const l=t.querySelector("#results-tbody"),n=t.querySelector("#results-count");if(!l)return;const u=Fe();if(n&&(n.textContent=`Menampilkan ${u.length} dari ${c.results.length} pengumpulan`),!u.length){l.innerHTML='<tr><td colspan="6" class="p-6 text-center text-xs text-muted">Tidak ada pengumpulan yang sesuai filter.</td></tr>';return}l.innerHTML=u.map(i=>`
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
        <td class="p-3 align-top"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${Ke(String(i.aiStatus||""))}">${s(i.aiStatus||"BELUM_DIANTREKAN")}</span></td>
        <td class="p-3 align-top">
          <div class="text-ink">${s(i.review||"Belum diperiksa")}</div>
          ${i.finalScore!==""&&i.finalScore!==void 0?`<div class="font-mono tabular-nums text-[11px] text-accent font-semibold">Nilai: ${s(i.finalScore)}</div>`:""}
        </td>
      </tr>`).join(""),l.querySelectorAll("tr[data-sub-id]").forEach(i=>i.addEventListener("click",()=>void He(String(i.dataset.subId||""))))},ye=()=>{const l=t.querySelector("#students-tbody");if(!l)return;const n=U.filter(u=>!(ge&&u.className!==ge||fe&&!`${u.name} ${u.nis} ${u.className}`.toLowerCase().includes(fe)));if(!n.length){l.innerHTML=`<tr><td colspan="5" class="p-6 text-center text-xs text-muted">${Z?"Tidak ada siswa yang sesuai filter.":"Memuat daftar siswa..."}</td></tr>`;return}l.innerHTML=n.map(u=>`
      <tr>
        <td class="p-3 font-mono tabular-nums text-muted">${s(u.nis)}</td>
        <td class="p-3 font-medium text-ink">${s(u.name)}</td>
        <td class="p-3 font-mono text-muted">${s(u.className)}</td>
        <td class="p-3"><span class="inline-block px-2 py-0.5 rounded font-mono text-[11px] ${u.active?"status-ok":"status-warn"}">${u.active?"Aktif":"Nonaktif"}</span></td>
        <td class="p-3 text-right">
          <button
            type="button"
            data-toggle-student="${s(u.id)}"
            data-next-active="${u.active?"false":"true"}"
            class="px-2.5 py-1 rounded-lg border border-hairline text-xs hover:border-accent"
          >${u.active?"Nonaktifkan":"Aktifkan"}</button>
        </td>
      </tr>`).join(""),l.querySelectorAll("[data-toggle-student]").forEach(u=>u.addEventListener("click",async()=>{const i=u,r=String(i.dataset.toggleStudent||""),x=i.dataset.nextActive==="true";i.disabled=!0;try{await I("setStudentActive",d,{id:r,active:x}),U=U.map(b=>b.id===r?{...b,active:x}:b),ye(),k(x?"Siswa diaktifkan.":"Siswa dinonaktifkan.","ok"),c=await I("dashboardFast",d)}catch(b){k(M(b,"Gagal memperbarui status siswa."),"warn"),i.disabled=!1}}))},Ne=()=>{var ee;const l=t.querySelector('[data-role="detail-tab-body"]');if(!l||!oe)return;const n=oe.answers||{},u=n.jawaban||n,i=u.isianLain||{},r=u.esai||{},x=u.lks||{},b=u.refleksi||{},O=Array.isArray(u.kuis)?u.kuis:[];let B=[],P=[];const _=(ee=oe.analysis)==null?void 0:ee["Detail Penilaian JSON"];if(typeof _=="string"&&_.trim())try{const S=JSON.parse(_);B=De(S.penilaianEsai),P=De(S.catatanLks)}catch{}const ae=(S,K)=>S.find(C=>String(C.id||C.item||C.kunci||"").toLowerCase()===K.toLowerCase());if(W==="practice"){const S=Object.entries(i);l.innerHTML=S.length?S.map(([K,C])=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
              <p class="font-mono text-[11px] text-muted">${s(K)}</p>
              <p class="mt-1 whitespace-pre-wrap text-ink">${s(C)}</p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada isian latihan mandiri.</p>'}else if(W==="lkpd"){const S=Object.entries(x),K=Object.entries(r),C=new Set,X=new Set,se=S.map(([w,a])=>{const e=ae(P,w);e&&(e.id||e.item||e.kunci)&&C.add(String(e.id||e.item||e.kunci).toLowerCase());const o=e?Ae(e):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">LKPD &middot; ${s(w)}</p>
              <p class="whitespace-pre-wrap text-ink">${s(a)}</p>
              ${o?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Catatan AI: ${s(o)}</p>`:""}
            </div>`}).join(""),ne=K.map(([w,a])=>{const e=ae(B,w);e&&(e.id||e.item||e.kunci)&&X.add(String(e.id||e.item||e.kunci).toLowerCase());const o=e?Ae(e):"";return`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1.5">
              <p class="font-mono text-[11px] text-muted">Esai &middot; ${s(w)}</p>
              <p class="whitespace-pre-wrap text-ink">${s(a)}</p>
              ${o?`<p class="px-2.5 py-1.5 rounded status-info text-xs">Penilaian AI: ${s(o)}</p>`:""}
            </div>`}).join(""),te=[...P.filter(w=>!C.has(String(w.id||w.item||w.kunci||"").toLowerCase())),...B.filter(w=>!X.has(String(w.id||w.item||w.kunci||"").toLowerCase()))].map(w=>Ae(w)).filter(Boolean),re=te.length?`<div class="p-3 rounded-lg border border-hairline bg-subtle space-y-1"><p class="font-mono text-[11px] text-muted uppercase">Catatan AI Tambahan</p>${te.map(w=>`<p class="text-xs text-ink">${s(w)}</p>`).join("")}</div>`:"";l.innerHTML=se||ne||re?`<div class="space-y-2.5">${se}${ne}${re}</div>`:'<p class="text-xs text-muted">Belum ada data LKPD atau esai analisis.</p>'}else if(W==="quiz")l.innerHTML=O.length?O.map((S,K)=>`
            <div class="p-3 rounded-lg border border-hairline bg-canvas/50 space-y-1">
              <div class="flex items-start justify-between gap-2">
                <p class="font-mono text-[11px] text-muted">Soal ${s(S.nomor??K+1)}</p>
                <span class="px-2 py-0.5 rounded font-mono text-[11px] ${S.benar?"status-ok":"status-warn"}">${S.benar?"Benar":"Salah"}</span>
              </div>
              <p class="text-sm text-ink">${s(S.pertanyaan||"-")}</p>
              <p class="text-xs text-muted">Jawaban siswa: <span class="font-medium text-ink">${s(S.jawaban||"-")}</span></p>
            </div>`).join(""):'<p class="text-xs text-muted">Belum ada jawaban evaluasi pilihan ganda.</p>';else{const S=Object.entries(b),K=n.laporanTeks?String(n.laporanTeks):"";S.length?l.innerHTML=S.map(([C,X])=>`
          <div class="p-3 rounded-lg border border-hairline bg-canvas/50">
            <p class="font-mono text-[11px] text-muted">${s(C)}</p>
            <p class="mt-1 whitespace-pre-wrap text-ink">${s(X)}</p>
          </div>`).join(""):K?l.innerHTML=`<pre class="p-3 rounded-lg border border-hairline bg-canvas/50 text-xs whitespace-pre-wrap font-mono">${s(K)}</pre>`:l.innerHTML='<p class="text-xs text-muted">Belum ada refleksi siswa.</p>'}},ke=()=>{const l=t.querySelector('[data-role="slide-over"]'),n=t.querySelector('[data-role="slide-backdrop"]');l==null||l.classList.add("hidden"),n==null||n.classList.add("hidden"),Y="",oe=null},je=()=>{t.innerHTML=`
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
    `;const l=t.querySelector("#teacher-password"),n=t.querySelector("#btn-login"),u=async()=>{const i=t.querySelector("#teacher-msg");i.textContent="Memeriksa kredensial...",n.disabled=!0;try{const r=await I("loginDashboard","",{password:l.value});d=r.token,c=r.dashboard||{results:[],tasks:[],classes:[],media:[]},H=Array.isArray(c.participants)?c.participants:[],U=Array.isArray(c.students)?c.students:[],G=!1,Z=!1,L=!1,J="",j="results",q()}catch(r){i.textContent=M(r,"Gagal masuk."),n.disabled=!1}};n.addEventListener("click",()=>void u()),l.addEventListener("keydown",i=>{i.key==="Enter"&&u()})},Pe=()=>{const l=c.results.length,n=c.results.filter(b=>b.aiStatus==="SELESAI").length,u=c.results.filter(b=>b.review==="Belum diperiksa").length,i=c.results.map(b=>b.finalScore!==""&&b.finalScore!==void 0?Number(b.finalScore):Number(b.quiz)).filter(b=>Number.isFinite(b)),r=i.length?(i.reduce((b,O)=>b+O,0)/i.length).toFixed(1):"0.0",x={total:String(l),aiDone:String(n),unreviewed:String(u),avg:r};Object.entries(x).forEach(([b,O])=>{const B=t.querySelector(`[data-metric="${b}"]`);B&&(B.textContent=O)})},q=()=>{var O,B,P,_,ae,ee,S,K,C,X,se,ne,te,re,w;const l=c.results.length,n=c.results.filter(a=>a.aiStatus==="SELESAI").length,u=c.results.filter(a=>a.review==="Belum diperiksa").length,i=c.results.map(a=>a.finalScore!==""&&a.finalScore!==void 0?Number(a.finalScore):Number(a.quiz)).filter(a=>Number.isFinite(a)),r=i.length?(i.reduce((a,e)=>a+e,0)/i.length).toFixed(1):"0.0",x=[["results","Hasil & Analisis AI"],["tasks","Tugas & Kode Kelas"],["students","Daftar Siswa"],["catalog","Katalog Media"]];t.innerHTML=`
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div class="flex items-center gap-5 min-w-0">
            <a href="./index.html" class="font-serif text-lg font-bold tracking-tight text-ink whitespace-nowrap">Ruang Guru</a>
            <nav aria-label="Menu Ruang Guru" class="hidden md:flex items-center gap-1 text-xs">
              ${x.map(([a,e])=>`<button type="button" data-tab="${a}" aria-current="${j===a?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${j===a?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${s(e)}</button>`).join("")}
            </nav>
          </div>
          <div class="flex items-center gap-2 text-xs shrink-0">
            <button id="theme-toggle" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Tema</button>
            <button id="btn-refresh" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline hover:border-accent">Segarkan</button>
            <button id="btn-logout" type="button" class="px-2.5 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Keluar</button>
          </div>
        </div>
        <nav aria-label="Menu Ruang Guru Mobile" class="md:hidden border-t border-hairline px-3 py-2 flex items-center gap-1.5 overflow-x-auto text-xs bg-surface">
          ${x.map(([a,e])=>`<button type="button" data-tab="${a}" aria-current="${j===a?"page":"false"}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap shrink-0 ${j===a?"bg-accent text-white":"border border-hairline text-muted"}">${s(e)}</button>`).join("")}
        </nav>
      </header>
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <p id="teacher-toast" role="status" class="hidden"></p>
        <div data-role="tab-content" class="space-y-5"></div>
      </main>
      <div data-role="slide-backdrop" class="hidden fixed inset-0 z-30 bg-black/25"></div>
      <aside data-role="slide-over" role="dialog" aria-modal="true" aria-label="Detail Analisis Siswa" class="hidden fixed inset-y-0 right-0 z-40 w-full max-w-xl bg-surface border-l border-hairline shadow-2xl flex flex-col"></aside>
    `;const b=t.querySelector('[data-role="tab-content"]');if(j==="results")b.innerHTML=`
        <section class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Ringkasan Metrik">
          ${[["total","Total Pengumpulan",l,"text-ink"],["aiDone","Analisis AI Selesai",n,"text-accent"],["unreviewed","Belum Diperiksa",u,"text-amberlab"],["avg","Rata-rata Skor",r,"text-ink"]].map(([a,e,o,g])=>`
            <div class="p-4 rounded-xl bg-surface border border-hairline">
              <p class="text-xs text-muted">${s(e)}</p>
              <p data-metric="${a}" class="mt-1 font-mono tabular-nums text-2xl font-bold ${g}">${s(o)}</p>
            </div>`).join("")}
        </section>
        <section class="flex flex-wrap items-center gap-2 text-xs" aria-label="Filter Hasil">
          <select id="filter-class" aria-label="Filter Kelas" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Kelas</option>
            ${c.classes.map(a=>`<option value="${s(a)}" ${ue===a?"selected":""}>${s(a)}</option>`).join("")}
          </select>
          <select id="filter-task" aria-label="Filter Tugas" class="px-3 py-2 rounded-lg border border-hairline bg-surface max-w-[220px]">
            <option value="">Semua Tugas</option>
            ${c.tasks.map(a=>{const e=$e(a),o=String(a.Judul||a.title||e);return`<option value="${s(e)}" ${pe===e?"selected":""}>${s(o)}</option>`}).join("")}
          </select>
          <select id="filter-status" aria-label="Filter Status AI" class="px-3 py-2 rounded-lg border border-hairline bg-surface">
            <option value="">Semua Status AI</option>
            ${Ve.map(a=>`<option value="${a}" ${be===a?"selected":""}>${a}</option>`).join("")}
          </select>
          <input id="filter-search" type="search" value="${s(me)}" placeholder="Cari nama siswa, NIS, atau tugas..." class="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-hairline bg-surface" />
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
      `,ce();else if(j==="tasks"){const a=Te(),e=z?c.tasks.find(p=>$e(p)===z):void 0,o=e?We(e):[],g=e?Me(e):{},T=Object.entries(g).map(([p,E])=>`${p}=${E}`).join(`
`),$=e?String(e["ID Media"]||e.mediaId||""):"",A=e?e.Terbuka===!0:!0,v=e?e["Izinkan Terlambat"]===!0:!1;b.innerHTML=`
        <section class="p-5 rounded-xl bg-surface border border-hairline space-y-4">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-serif text-xl font-bold text-ink">${e?"Ubah Tugas":"Buat Tugas Baru"}</h2>
              <p class="text-xs text-muted">Pilih media, kelas aktif, dan opsional kode kelas khusus (6-24 karakter A-Z, 0-9, -, _).</p>
            </div>
            ${e?'<button id="btn-cancel-edit-task" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted">Batal Ubah</button>':""}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="space-y-1">
              <label for="task-title" class="block font-medium text-muted">Judul Tugas</label>
              <input id="task-title" type="text" value="${s((e==null?void 0:e.Judul)||(e==null?void 0:e.title)||"")}" placeholder="Contoh: Evaluasi Konsep Mol X-1" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm" />
            </div>
            <div class="space-y-1">
              <label for="task-media" class="block font-medium text-muted">Media Pembelajaran</label>
              <select id="task-media" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm">
                <option value="">Pilih media...</option>
                ${a.map(p=>`<option value="${s(p.id)}" ${$===p.id?"selected":""}>${s(p.title)}</option>`).join("")}
              </select>
            </div>
            <div class="space-y-1">
              <label for="task-classes" class="block font-medium text-muted">Kelas (pisahkan dengan koma)</label>
              <input id="task-classes" type="text" value="${s(o.join(", "))}" placeholder="X-1, X-2" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
              ${c.classes.length?`<div class="flex flex-wrap gap-1 pt-1">${c.classes.map(p=>`<button type="button" data-pick-class="${s(p)}" class="px-2 py-0.5 rounded border border-hairline bg-subtle font-mono text-[11px] hover:border-accent">+ ${s(p)}</button>`).join("")}</div>`:""}
            </div>
            <div class="space-y-1">
              <label for="task-due" class="block font-medium text-muted">Tenggat (opsional)</label>
              <input id="task-due" type="datetime-local" value="${s(Ye(e==null?void 0:e.Tenggat))}" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm font-mono" />
            </div>
            <div class="space-y-1 md:col-span-2">
              <label for="task-custom-codes" class="block font-medium text-muted">Kode Kelas Khusus (opsional, format per baris: Kelas=KODE)</label>
              <textarea id="task-custom-codes" rows="2" placeholder="Kosongkan untuk dibuat otomatis" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono text-xs">${s(T)}</textarea>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex flex-wrap gap-4 text-xs">
              <label class="inline-flex items-center gap-2"><input id="task-open" type="checkbox" ${A?"checked":""} class="accent-[#0F5C59]" /><span>Tugas terbuka</span></label>
              <label class="inline-flex items-center gap-2"><input id="task-allow-late" type="checkbox" ${v?"checked":""} class="accent-[#0F5C59]" /><span>Izinkan terlambat</span></label>
            </div>
            <button id="btn-save-task" type="button" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">${e?"Perbarui Tugas":"Simpan Tugas"}</button>
          </div>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Daftar Tugas">
          ${c.tasks.length?c.tasks.map(p=>{const E=$e(p),f=Me(p),m=p.Status==="NONAKTIF",h=H.filter(N=>String(N.taskId)===E),y=h.filter(N=>N.submitted).length;return`
                  <article class="p-5 rounded-xl bg-surface border border-hairline flex flex-col justify-between gap-4">
                    <div class="space-y-2.5">
                      <div class="flex items-start justify-between gap-2">
                        <h3 class="font-serif text-lg font-bold leading-snug text-ink">${s(p.Judul||p.title||"Tugas")}</h3>
                        <span class="px-2 py-0.5 rounded font-mono text-[10px] shrink-0 ${m?"status-warn":"status-ok"}">${m?"NONAKTIF":"AKTIF"}</span>
                      </div>
                      <p class="font-mono text-[11px] text-muted">${s(p["ID Media"]||p.mediaId||"-")}</p>
                      <div class="flex flex-wrap gap-3 text-xs font-mono tabular-nums text-muted">
                        <span>Pengumpulan: ${s(p.submissionCount??0)}</span>
                        ${G?`<span>Peserta: ${y}/${h.length}</span>`:""}
                      </div>
                      ${p.Tenggat?`<p class="text-[11px] font-mono text-muted">Tenggat: ${s(Oe(p.Tenggat))}</p>`:""}
                      <div class="space-y-1.5 pt-1">
                        ${Object.entries(f).map(([N,V])=>`
                          <div class="flex items-center justify-between gap-2 text-xs px-2.5 py-1.5 rounded bg-subtle font-mono">
                            <span class="truncate">${s(N)}: ${s(V)}</span>
                            <button type="button" data-copy-code="${s(V)}" class="text-accent hover:underline shrink-0">Salin</button>
                          </div>`).join("")||'<p class="text-xs text-muted">Belum ada kode kelas.</p>'}
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-2 pt-3 border-t border-hairline text-xs">
                      <button type="button" data-edit-task="${s(E)}" class="px-2.5 py-1 rounded-lg border border-hairline hover:border-accent">Ubah</button>
                      ${m?"":`<button type="button" data-archive-task="${s(E)}" class="px-2.5 py-1 rounded-lg border border-hairline text-amberlab hover:border-amberlab">Arsipkan</button>`}
                      <button type="button" data-delete-task="${s(E)}" class="px-2.5 py-1 rounded-lg border border-hairline text-muted hover:text-ink">Hapus</button>
                    </div>
                  </article>`}).join(""):'<p class="text-sm text-muted col-span-full">Belum ada tugas. Buat tugas baru di formulir di atas.</p>'}
        </section>
      `}else if(j==="students"){const a=Array.from(new Set([...c.classes,...U.map(e=>e.className)].filter(Boolean))).sort();b.innerHTML=`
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
              ${a.map(e=>`<option value="${s(e)}" ${ge===e?"selected":""}>${s(e)}</option>`).join("")}
            </select>
            <input id="student-search" type="search" value="${s(fe)}" placeholder="Cari nama atau NIS siswa..." class="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-hairline bg-surface" />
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
      `,ye()}else{ie.length||(ie=Ie([]));const a=he();b.innerHTML=`
        <section class="p-5 rounded-xl bg-surface border border-hairline space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <h2 class="font-serif text-xl font-bold text-ink">Katalog Media &amp; Urutan Pembelajaran</h2>
              <p class="text-xs text-muted max-w-2xl leading-relaxed">Hanya guru yang dapat mengubah urutan bab/materi dan visibilitas (<span class="font-mono">learningOrder</span> &amp; <span class="font-mono">chapterOrder</span>). Siswa hanya dapat membintangi dan melihat materi terakhir yang dipelajari.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button id="btn-reset-catalog-order" type="button" ${L?"":"disabled"} class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-medium text-muted hover:text-ink hover:border-accent disabled:opacity-40 disabled:cursor-not-allowed">Reset Urutan Bawaan</button>
              <button id="btn-save-catalog" type="button" ${L?"":"disabled"} class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed">Simpan Pengaturan Katalog</button>
            </div>
          </div>
          ${J?`<p data-role="catalog-settings-note" role="alert" class="p-3 rounded-lg bg-subtle border border-amberlab/40 text-xs font-medium text-amberlab">${s(J)}</p>`:L?"":'<p data-role="catalog-settings-note" class="text-xs text-muted">Memuat pengaturan katalog saat ini sebelum penyimpanan diaktifkan...</p>'}
          <div class="space-y-5">
            ${a.length?a.map(e=>`
                  <div class="space-y-2.5">
                    <h3 class="font-serif text-lg font-bold text-ink pb-1.5 border-b border-hairline flex items-baseline justify-between gap-2">
                      <span>${s(e.gradeLabel)} <span class="font-mono text-[11px] font-semibold text-accent">${s(e.phaseLabel)}</span></span>
                      <span class="font-mono text-[11px] font-normal text-muted">${e.chapters.length} bab</span>
                    </h3>
                    <div class="space-y-3">
                      ${e.chapters.map((o,g)=>{const T=o.chapter.id;return`
                        <div class="rounded-xl border border-hairline bg-canvas overflow-hidden" data-teacher-chapter="${s(T)}">
                          <div class="px-3.5 py-2.5 bg-subtle/60 border-b border-hairline flex flex-wrap items-center justify-between gap-2">
                            <div class="min-w-0">
                              <span class="font-semibold text-sm text-ink">${s(o.chapter.name)}</span>
                              <span class="ml-2 font-mono text-[10px] text-muted">${o.items.length} materi</span>
                            </div>
                            <div class="flex items-center gap-1 shrink-0">
                              <button type="button" data-ch-move="${s(T)}" data-grade-key="${s(e.gradeKey)}" data-dir="up" ${g===0||!L?"disabled":""} title="Naikkan urutan bab" class="px-2 py-1 rounded border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↑ Bab</button>
                              <button type="button" data-ch-move="${s(T)}" data-grade-key="${s(e.gradeKey)}" data-dir="down" ${g===e.chapters.length-1||!L?"disabled":""} title="Turunkan urutan bab" class="px-2 py-1 rounded border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↓ Bab</button>
                            </div>
                          </div>
                          <div class="divide-y divide-hairline bg-surface">
                            ${o.items.map(($,A)=>{const v=xe($),p=Ue($.format);return`
                              <div class="px-3.5 py-2.5 flex items-center justify-between gap-3 text-sm" data-catalog-row="${s(v)}">
                                <label class="flex items-center gap-3 min-w-0 flex-1 cursor-pointer">
                                  <input type="checkbox" ${le.has(v)?"":"checked"} data-catalog-id="${s(v)}" class="accent-[#0F5C59] shrink-0" />
                                  <span class="font-mono tabular-nums text-[11px] text-muted w-6 shrink-0">${A+1<10?"0":""}${A+1}</span>
                                  <span class="min-w-0 flex-1">
                                    <span class="flex flex-wrap items-center gap-2">
                                      <span class="text-ink font-medium truncate">${s($.title)}</span>
                                      <span class="px-1.5 py-0.5 rounded font-mono text-[10px] ${p.cls} shrink-0">${s(p.label)}</span>
                                    </span>
                                    <span class="block font-mono text-[10.5px] text-muted truncate">${s(v)}${$.mediaId&&$.mediaId!==v?` · ${s($.mediaId)}`:""}</span>
                                  </span>
                                </label>
                                <div class="flex items-center gap-1 shrink-0">
                                  <button type="button" data-item-move="${s(v)}" data-chapter-id="${s(T)}" data-dir="up" ${A===0||!L?"disabled":""} title="Naikkan urutan materi" class="px-2 py-1 rounded border border-hairline bg-canvas font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↑</button>
                                  <button type="button" data-item-move="${s(v)}" data-chapter-id="${s(T)}" data-dir="down" ${A===o.items.length-1||!L?"disabled":""} title="Turunkan urutan materi" class="px-2 py-1 rounded border border-hairline bg-canvas font-mono text-[11px] text-ink hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">↓</button>
                                </div>
                              </div>`}).join("")}
                          </div>
                        </div>`}).join("")}
                    </div>
                  </div>`).join(""):'<p class="py-4 text-xs text-muted">Belum ada media pada katalog aktif.</p>'}
          </div>
        </section>
      `}t.querySelectorAll("[data-tab]").forEach(a=>a.addEventListener("click",()=>{const e=a.dataset.tab;e&&(j=e,q(),e==="tasks"&&!G&&Q().then(()=>{j==="tasks"&&q()}).catch(o=>k(M(o,"Gagal memuat peserta tugas."),"warn")),e==="students"&&!Z&&we().then(()=>{j==="students"&&q()}).catch(o=>k(M(o,"Gagal memuat daftar siswa."),"warn")),e==="catalog"&&!L&&Ee().then(()=>{j==="catalog"&&q()}).catch(o=>{k(M(o,"Gagal memuat pengaturan katalog."),"warn"),j==="catalog"&&q()}))})),(O=t.querySelector("#theme-toggle"))==null||O.addEventListener("click",()=>{const a=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",a?"dark":"light")}catch{}}),(B=t.querySelector("#btn-refresh"))==null||B.addEventListener("click",async()=>{try{c=await I("dashboardFast",d),j==="tasks"&&await Q(!0),j==="students"&&await we(!0),j==="catalog"&&await Ee(!0),q(),k("Data diperbarui.","ok")}catch(a){k(M(a,"Gagal menyegarkan data."),"warn")}}),(P=t.querySelector("#btn-logout"))==null||P.addEventListener("click",async()=>{await I("logout",d).catch(()=>{}),d="",c={results:[],tasks:[],participants:[],students:[],classes:[],media:[]},H=[],U=[],G=!1,Z=!1,L=!1,J="",R={},ie=[],le=new Set,F=[],D=[],de=!1,ue="",pe="",be="",me="",ge="",fe="",z="",Y="",oe=null,je()}),(_=t.querySelector("#filter-class"))==null||_.addEventListener("change",a=>{ue=a.target.value,ce()}),(ae=t.querySelector("#filter-task"))==null||ae.addEventListener("change",a=>{pe=a.target.value,ce()}),(ee=t.querySelector("#filter-status"))==null||ee.addEventListener("change",a=>{be=a.target.value,ce()}),(S=t.querySelector("#filter-search"))==null||S.addEventListener("input",a=>{me=a.target.value.trim().toLowerCase(),ce()}),(K=t.querySelector("#student-filter-class"))==null||K.addEventListener("change",a=>{ge=a.target.value,ye()}),(C=t.querySelector("#student-search"))==null||C.addEventListener("input",a=>{fe=a.target.value.trim().toLowerCase(),ye()}),t.querySelectorAll("[data-pick-class]").forEach(a=>a.addEventListener("click",()=>{const e=String(a.dataset.pickClass||""),o=t.querySelector("#task-classes");if(!o||!e)return;const g=o.value.split(",").map(T=>T.trim()).filter(Boolean);g.includes(e)||g.push(e),o.value=g.join(", ")})),(X=t.querySelector("#btn-cancel-edit-task"))==null||X.addEventListener("click",()=>{z="",q()}),(se=t.querySelector("#btn-save-task"))==null||se.addEventListener("click",async a=>{const e=a.currentTarget,o=t.querySelector("#task-title").value.trim(),g=t.querySelector("#task-media").value.trim(),T=t.querySelector("#task-classes").value.split(",").map(m=>m.trim()).filter(Boolean),$=t.querySelector("#task-due").value.trim(),A=t.querySelector("#task-open").checked,v=t.querySelector("#task-allow-late").checked,p=t.querySelector("#task-custom-codes").value.trim(),E={};p&&p.split(/\r?\n/).forEach(m=>{const h=m.indexOf("=");if(h>0){const y=m.slice(0,h).trim(),N=m.slice(h+1).trim().toUpperCase();y&&N&&(E[y]=N)}});const f={title:o,mediaId:g,classes:T,open:A,allowLate:v};if(z&&(f.id=z),Object.keys(E).length&&(f.classCodes=E),$){const m=new Date($);f.due=Number.isNaN(m.getTime())?"":m.toISOString()}else f.due="";e.disabled=!0;try{await I("saveTask",d,{task:f}),z="",c=await I("dashboardFast",d),await Q(!0),q(),k("Tugas berhasil disimpan.","ok")}catch(m){k(M(m,"Gagal menyimpan tugas."),"warn"),e.disabled=!1}}),t.querySelectorAll("[data-edit-task]").forEach(a=>a.addEventListener("click",()=>{z=String(a.dataset.editTask||""),q()})),t.querySelectorAll("[data-archive-task]").forEach(a=>a.addEventListener("click",async()=>{const e=a,o=String(e.dataset.archiveTask||"");e.disabled=!0;try{await I("archiveTask",d,{id:o}),c=await I("dashboardFast",d),q(),k("Tugas diarsipkan.","ok")}catch(g){k(M(g,"Gagal mengarsipkan tugas."),"warn"),e.disabled=!1}})),t.querySelectorAll("[data-delete-task]").forEach(a=>a.addEventListener("click",async()=>{if(!window.confirm("Hapus tugas ini secara permanen?"))return;const e=a,o=String(e.dataset.deleteTask||"");e.disabled=!0;try{await I("deleteTask",d,{id:o}),z===o&&(z=""),c=await I("dashboardFast",d),await Q(!0),q(),k("Tugas dihapus.","ok")}catch(g){k(M(g,"Gagal menghapus tugas."),"warn"),e.disabled=!1}})),t.querySelectorAll("[data-copy-code]").forEach(a=>a.addEventListener("click",()=>{var o;const e=String(a.dataset.copyCode||"");(o=navigator.clipboard)==null||o.writeText(e).catch(()=>{}),k(`Kode kelas ${e} disalin.`,"ok")})),(ne=t.querySelector("#btn-save-students"))==null||ne.addEventListener("click",async a=>{const e=a.currentTarget,o=t.querySelector("#students-bulk").value;e.disabled=!0;try{const g=await I("saveStudents",d,{students:o});await we(!0),c=await I("dashboardFast",d),q(),k(`Daftar siswa tersimpan (${(g==null?void 0:g.saved)??0} baris).`,"ok")}catch(g){k(M(g,"Gagal menyimpan daftar siswa."),"warn"),e.disabled=!1}}),t.querySelectorAll("[data-catalog-id]").forEach(a=>{a.addEventListener("change",()=>{const e=a,o=e.dataset.catalogId||"";o&&(e.checked?le.delete(o):le.add(o))})}),t.querySelectorAll("[data-item-move]").forEach(a=>{a.addEventListener("click",()=>{if(!L)return;const e=a,o=e.dataset.itemMove||"",g=e.dataset.chapterId||"",T=e.dataset.dir==="up"?-1:1;ve();const A=he().flatMap(N=>N.chapters).find(N=>N.chapter.id===g);if(!A)return;const v=A.items.map(xe),p=v.indexOf(o),E=p+T;if(p<0||E<0||E>=v.length)return;const f=v[p],m=v[E],h=F.indexOf(f),y=F.indexOf(m);h<0||y<0||([F[h],F[y]]=[F[y],F[h]],q())})}),t.querySelectorAll("[data-ch-move]").forEach(a=>{a.addEventListener("click",()=>{if(!L)return;const e=a,o=e.dataset.chMove||"",g=e.dataset.gradeKey||"",T=e.dataset.dir==="up"?-1:1;ve();const $=he().find(y=>y.gradeKey===g);if(!$)return;const A=$.chapters.map(y=>y.chapter.id),v=A.indexOf(o),p=v+T;if(v<0||p<0||p>=A.length)return;const E=A[v],f=A[p],m=D.indexOf(E),h=D.indexOf(f);m<0||h<0||([D[m],D[h]]=[D[h],D[m]],de=!0,q())})}),(te=t.querySelector("#btn-reset-catalog-order"))==null||te.addEventListener("click",()=>{L&&(R={...R,learningOrder:void 0,chapterOrder:void 0},F=[],D=[],de=!0,ve(),q(),k("Urutan dikembalikan ke urutan bawaan kurikulum. Tekan Simpan untuk menerapkan.","info"))}),(re=t.querySelector("#btn-save-catalog"))==null||re.addEventListener("click",async a=>{if(!L)return;const e=a.currentTarget,o=[],g=new Set;t.querySelectorAll("[data-catalog-id]").forEach($=>{const A=$,v=A.dataset.catalogId||"";v&&(A.checked?o.push(v):g.add(v))});const T={learningOrder:o};de&&D.length&&(T.chapterOrder=D),e.disabled=!0;try{await I("saveCatalogSettings",d,{changes:T}),le=g,R={...R,...T},de=!1,L=!0,J="",k("Urutan dan pengaturan katalog tersimpan.","ok")}catch($){k(M($,"Gagal menyimpan pengaturan katalog."),"warn")}finally{e.disabled=!L}}),(w=t.querySelector('[data-role="slide-backdrop"]'))==null||w.addEventListener("click",ke),Le||(Le=!0,document.addEventListener("keydown",a=>{a.key==="Escape"&&Y&&ke()}))},He=async l=>{var $,A,v,p,E;if(!l)return;Y=l,W="practice";const n=t.querySelector('[data-role="slide-over"]'),u=t.querySelector('[data-role="slide-backdrop"]');if(!n)return;n.classList.remove("hidden"),u==null||u.classList.remove("hidden"),n.innerHTML='<div class="p-6 text-sm text-muted">Memuat detail &amp; analisis AI...</div>';let i;try{i=await I("detail",d,{id:l})}catch(f){n.innerHTML=`
        <div class="p-5 border-b border-hairline flex items-center justify-between">
          <h2 class="font-serif text-xl font-bold">Detail Analisis Siswa</h2>
          <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded border border-hairline text-xs">Tutup</button>
        </div>
        <div class="p-6"><p class="p-3 rounded-lg status-warn text-xs">${s(M(f,"Gagal memuat detail pengumpulan."))}</p></div>
      `,($=n.querySelector("#btn-close-pane"))==null||$.addEventListener("click",ke);return}if(Y!==l)return;oe=i;const r=c.results.find(f=>f.id===l),x=i.analysis||{},b=i.review||{},O=String(x["Status AI"]||(r==null?void 0:r.aiStatus)||"BELUM_DIANTREKAN"),B=x["Skor Rekomendasi AI"]??(r==null?void 0:r.aiScore)??"",P=x["Kelengkapan LKS (%)"]??"",_=String(x["Model AI"]||(r==null?void 0:r.model)||""),ae=String(x["Ringkasan AI"]??i.summary??(r==null?void 0:r.summary)??"-"),ee=Qe(x.Miskonsepsi??i.misconception??(r==null?void 0:r.misconception)),S=String(x["Umpan Balik Siswa"]??""),K=String(x["Saran Guru"]??i.teacherAdvice??"-"),C=String(x["Pesan Error"]??(r==null?void 0:r.error)??""),X=String(b.Status||(Ce.includes(r==null?void 0:r.review)?r==null?void 0:r.review:"Disetujui")),se=b["Nilai Akhir"]!==void 0&&b["Nilai Akhir"]!==""?String(b["Nilai Akhir"]):(r==null?void 0:r.finalScore)!==void 0?String(r.finalScore):"",ne=String(b["Catatan Guru"]??""),te=String(i.name||(r==null?void 0:r.name)||"Siswa"),re=String(i.className||(r==null?void 0:r.className)||""),w=String((r==null?void 0:r.nis)||""),a=(r==null?void 0:r.identityConfirmed)===!1,e=[["practice","Latihan Mandiri"],["lkpd","LKPD & Esai"],["quiz","Evaluasi PG"],["reflection","Refleksi"]];n.innerHTML=`
      <div class="p-5 border-b border-hairline flex items-start justify-between gap-3 shrink-0">
        <div class="min-w-0">
          <p class="font-mono text-[11px] text-muted truncate">${s(re)}${w?` - NIS ${s(w)}`:""} - ${s(i.media||(r==null?void 0:r.media)||"")}</p>
          <h2 class="font-serif text-xl font-bold text-ink truncate">${s(te)}</h2>
        </div>
        <button type="button" id="btn-close-pane" class="px-2.5 py-1 rounded-lg border border-hairline text-xs shrink-0 hover:border-accent">Tutup</button>
      </div>
      <div class="p-5 flex-1 overflow-y-auto space-y-5 text-sm">
        <section class="p-4 rounded-xl bg-subtle border border-hairline space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span class="px-2 py-0.5 rounded ${Ke(O)}">${s(O)}</span>
            <div class="flex flex-wrap gap-3 text-muted tabular-nums">
              ${B!==""?`<span>Skor AI: <strong class="text-ink">${s(B)}</strong></span>`:""}
              ${P!==""?`<span>LKS: <strong class="text-ink">${s(P)}%</strong></span>`:""}
              ${_?`<span>${s(_)}</span>`:""}
            </div>
          </div>
          <p class="text-ink leading-relaxed">${s(ae)}</p>
          <p class="p-2.5 rounded-lg ${ee?"status-warn":"status-ok"} text-xs font-medium">Miskonsepsi: ${s(ee||"Tidak terdeteksi")}</p>
          ${S?`<p class="text-xs text-ink"><span class="font-mono text-muted">Umpan Balik Siswa:</span> ${s(S)}</p>`:""}
          <p class="text-xs text-muted"><span class="font-mono">Saran Guru:</span> ${s(K)}</p>
          ${C?`<p class="p-2 rounded status-warn text-xs font-mono">${s(C)}</p>`:""}
        </section>

        <section class="space-y-3">
          <div class="flex items-center gap-1.5 overflow-x-auto border-b border-hairline pb-2 text-xs" role="tablist">
            ${e.map(([f,m])=>`<button type="button" role="tab" aria-selected="${W===f?"true":"false"}" data-detail-tab="${f}" class="px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${W===f?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}">${s(m)}</button>`).join("")}
          </div>
          <div data-role="detail-tab-body" class="space-y-2.5"></div>
        </section>
      </div>
      <div class="p-4 border-t border-hairline bg-surface space-y-3 shrink-0">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <select id="review-status" aria-label="Status Pemeriksaan" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm">
            ${Ce.map(f=>`<option value="${f}" ${X===f?"selected":""}>${f}</option>`).join("")}
          </select>
          <input id="review-score" type="number" min="0" max="100" value="${s(se)}" placeholder="Nilai Akhir (0-100)" aria-label="Nilai Akhir" class="px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono tabular-nums text-sm" />
          <input id="review-note" type="text" value="${s(ne)}" placeholder="Catatan guru" aria-label="Catatan Guru" class="px-3 py-2 rounded-lg border border-hairline bg-canvas text-sm" />
        </div>
        <div class="space-y-2 text-xs">
          <label class="inline-flex items-center gap-2 text-muted">
            <input id="review-confirm-identity" type="checkbox" class="accent-[#0F5C59]" />
            <span>Konfirmasi identitas siswa${a?" (disarankan)":""}</span>
          </label>
          <div id="review-identity-fields" class="hidden grid grid-cols-2 gap-2">
            <input id="review-student-name" type="text" value="${s(te)}" placeholder="Nama terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas text-xs" />
            <input id="review-student-nis" type="text" value="${s(w)}" placeholder="NIS terverifikasi" class="px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas font-mono text-xs" />
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" id="btn-save-review" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Simpan Review</button>
          <button type="button" id="btn-reopen" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Buka Revisi 1x</button>
          <button type="button" id="btn-retry-ai" class="px-3 py-2 rounded-lg border border-hairline text-xs hover:border-accent">Ulang Analisis AI</button>
        </div>
        <p id="review-feedback" role="status" class="hidden text-xs font-medium px-2.5 py-1.5 rounded-lg"></p>
      </div>
    `;const o=(f,m="ok")=>{const h=n.querySelector("#review-feedback");h&&(h.textContent=f,h.className=`text-xs font-medium px-2.5 py-1.5 rounded-lg ${m==="ok"?"status-ok":m==="warn"?"status-warn":"status-info"}`)};Ne(),(A=n.querySelector("#btn-close-pane"))==null||A.addEventListener("click",ke),n.querySelectorAll("[data-detail-tab]").forEach(f=>f.addEventListener("click",()=>{W=f.dataset.detailTab,n.querySelectorAll("[data-detail-tab]").forEach(m=>{const h=m,y=h.dataset.detailTab===W;h.setAttribute("aria-selected",y?"true":"false"),h.className=`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${y?"bg-accent text-white":"text-muted hover:text-ink hover:bg-subtle"}`}),Ne()}));const g=n.querySelector("#review-confirm-identity"),T=n.querySelector("#review-identity-fields");g.addEventListener("change",()=>{T.classList.toggle("hidden",!g.checked)}),(v=n.querySelector("#btn-save-review"))==null||v.addEventListener("click",async f=>{const m=f.currentTarget,h=n.querySelector("#review-status").value,y=n.querySelector("#review-score").value.trim(),N=y===""?"":Number(y),V=n.querySelector("#review-note").value,Se={id:Y,status:h,score:N,note:V};g.checked&&(Se.identityConfirmed=!0,Se.studentName=n.querySelector("#review-student-name").value.trim(),Se.nis=n.querySelector("#review-student-nis").value.trim()),m.disabled=!0;try{await I("review",d,Se),c=await I("dashboardFast",d),g.checked&&await Q(!0),Pe(),ce(),o("Review guru tersimpan.","ok"),k("Review guru tersimpan.","ok")}catch(Re){const qe=M(Re,"Gagal menyimpan review guru.");o(qe,"warn"),k(qe,"warn")}finally{m.disabled=!1}}),(p=n.querySelector("#btn-reopen"))==null||p.addEventListener("click",async f=>{const m=f.currentTarget;m.disabled=!0;try{const h=G;await Q();const y=c.results.find(V=>V.id===Y)||r;let N=Be(y,H);if(!N&&h&&(await Q(!0),N=Be(y,H)),!N){const V="Peserta tugas tidak ditemukan untuk pengumpulan ini.";o(V,"warn"),k(V,"warn");return}await I("reopen",d,{id:N.id}),await Q(!0),o("Izin revisi 1x dibuka.","ok"),k("Izin revisi 1x dibuka.","ok")}catch(h){const y=M(h,"Gagal membuka izin revisi.");o(y,"warn"),k(y,"warn")}finally{m.disabled=!1}}),(E=n.querySelector("#btn-retry-ai"))==null||E.addEventListener("click",async f=>{const m=f.currentTarget;m.disabled=!0;try{await I("retryAI",d,{id:Y}),o("Analisis AI diantrekan ulang.","ok"),k("Analisis AI diantrekan ulang.","ok")}catch(h){const y=M(h,"Gagal mengantrekan ulang analisis AI.");o(y,"warn"),k(y,"warn")}finally{m.disabled=!1}})};je()}const Ge=document.getElementById("teacher-app");if(Ge){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}et(Ge)}
