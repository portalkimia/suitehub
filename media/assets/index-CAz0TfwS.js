import{a as J,f as U}from"./gasApi-CPow08iP.js";import{g as D,b as P,a as G}from"./curriculum-DJbpXRiF.js";function s(l){return String(l??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function O(l){return l<10?`0${l}`:`${l}`}async function B(l){let k=[],S="live",L,j={},v=null,p="all",C="flow",$="";const x=new Set,g=new Set;let M=!1;l.innerHTML=`
    <header class="border-b border-hairline bg-surface">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="font-serif text-xl font-bold tracking-tight">PortalKimia</span>
          <span class="font-mono text-[11px] text-muted hidden sm:inline border-l border-hairline pl-2.5">Alur Belajar Kimia SMA</span>
        </div>
        <div class="flex items-center gap-2 text-xs">
          <a href="./LaboratoriumVirtual.html" class="px-3 py-1.5 rounded-lg border border-hairline hover:border-accent">Lab Virtual</a>
          <a href="./Guru.html" class="px-3 py-1.5 rounded-lg border border-hairline hover:border-accent">Ruang Guru</a>
          <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Tema</button>
        </div>
      </div>
    </header>
    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-7">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="max-w-2xl space-y-2">
          <h1 class="font-serif text-3xl sm:text-4xl font-bold leading-tight">Buku Sains Interaktif Kimia SMA</h1>
          <p class="text-sm sm:text-[15px] text-muted leading-relaxed">Disusun urut per kelas dan bab agar belajar mandiri tetap terarah. Ikuti langkah dari 01 ke seterusnya melalui fenomena nyata, simulasi mekanisme kimia, contoh soal terbimbing, LKPD, dan evaluasi.</p>
        </div>
        <div data-role="catalog-stats" class="flex items-center gap-4 text-xs font-mono tabular-nums text-muted shrink-0"></div>
      </div>

      <div class="space-y-3 border-b border-hairline pb-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter kelas">
            ${[["all","Semua Kelas"],["10","Kelas 10 · E"],["11","Kelas 11 · F"],["12","Kelas 12 · F"]].map(([t,a])=>`<button type="button" data-grade="${t}" class="px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface">${a}</button>`).join("")}
          </div>
          <div class="flex items-center gap-2 w-full sm:w-auto">
            <input id="catalog-search" type="search" placeholder="Cari judul, bab, atau topik..." class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-hairline bg-surface text-sm" />
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="inline-flex rounded-lg border border-hairline bg-surface p-0.5" role="group" aria-label="Mode tampilan">
            <button type="button" data-view="flow" class="px-3 py-1 rounded-md font-medium transition-colors">Alur Belajar</button>
            <button type="button" data-view="grid" class="px-3 py-1 rounded-md font-medium transition-colors">Grid</button>
          </div>
          <div data-role="accordion-controls" class="flex items-center gap-2">
            <button type="button" data-action="expand-all" class="px-2.5 py-1 rounded-md border border-hairline bg-surface text-muted hover:text-ink hover:border-accent">Buka Semua</button>
            <button type="button" data-action="collapse-all" class="px-2.5 py-1 rounded-md border border-hairline bg-surface text-muted hover:text-ink hover:border-accent">Tutup Semua</button>
          </div>
        </div>
      </div>

      <div data-role="catalog-notice" class="hidden"></div>
      <div data-role="grid" class="space-y-8">
        <p class="text-sm text-muted">Memuat katalog materi...</p>
      </div>
    </main>
  `;const K=()=>{const t=k.filter(r=>!(j[r.id]||r.mediaId&&j[r.mediaId]));let a=t;if(v){const r=t.filter(n=>v.has(n.id)||!!(n.mediaId&&v.has(n.mediaId)));r.length>0&&(a=r)}return P(a,L)},I=t=>{const a=String(t.format??"").toUpperCase()==="JSON";return`<span class="shrink-0 px-2 py-0.5 rounded text-[11px] font-mono ${a?"status-ok font-semibold":"bg-subtle text-muted"}">${a?"Interaktif Visual":"Edisi Klasik"}</span>`},A=t=>{const a=G(t),r=s(t.title??""),n=s(t.description||t.topic||""),o=String(t.format??"").toUpperCase()==="JSON";return`
      <a href="${s(a)}" class="group relative flex items-start gap-3.5 px-4 py-3.5 rounded-xl border border-transparent hover:border-accent/40 hover:bg-subtle/60 transition-colors">
        <span class="relative z-10 w-8 h-8 rounded-lg font-mono tabular-nums text-xs font-bold flex items-center justify-center shrink-0 border ${o?"bg-accent text-white border-accent":"bg-surface text-ink border-hairline group-hover:border-accent group-hover:text-accent"}">${O(t.stepInChapter)}</span>
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="font-serif text-[17px] font-bold leading-snug group-hover:text-accent transition-colors">${r}</h4>
            ${I(t)}
          </div>
          <p class="text-xs text-muted line-clamp-2 leading-relaxed">${n}</p>
        </div>
        <span class="hidden sm:inline-flex self-center text-xs font-mono text-muted group-hover:text-accent transition-colors shrink-0">Buka →</span>
      </a>`},q=t=>{const a=G(t),r=s(t.title??""),n=s(t.topic??""),o=s(t.description||t.topic||""),u=s(t.chapter.name.split(":")[0]||t.chapter.name);return`
      <a href="${s(a)}" class="group flex flex-col justify-between p-5 rounded-xl bg-surface border border-hairline hover:border-accent transition-colors space-y-3">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
            <span class="text-accent font-semibold tabular-nums">${u} · Langkah ${O(t.stepInChapter)}</span>
            ${I(t)}
          </div>
          <div class="space-y-1">
            <h3 class="font-serif text-lg font-bold leading-snug group-hover:text-accent transition-colors">${r}</h3>
            <p class="text-xs text-muted line-clamp-2">${o}</p>
          </div>
        </div>
        <div class="flex items-center justify-between text-[11px] font-mono text-muted pt-2.5 border-t border-hairline">
          <span class="truncate pr-2">${n}</span>
          <span class="shrink-0 group-hover:text-accent">Buka →</span>
        </div>
      </a>`},m=()=>{l.querySelectorAll("[data-grade]").forEach(e=>{const i=e;i.className=i.dataset.grade===p?"px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),l.querySelectorAll("[data-view]").forEach(e=>{const i=e;i.className=i.dataset.view===C?"px-3 py-1 rounded-md font-semibold bg-accent text-white":"px-3 py-1 rounded-md font-medium text-muted hover:text-ink"});const t=l.querySelector('[data-role="accordion-controls"]');t&&t.classList.remove("hidden");const r=K().filter(e=>!(p!=="all"&&e.gradeKey!==p||$&&!`${e.title??""} ${e.topic??""} ${e.description??""} ${e.chapter.name} ${e.chapter.desc} ${e.grade??""}`.toLowerCase().includes($))),n=l.querySelector('[data-role="catalog-stats"]');if(n){const e=r.filter(c=>String(c.format??"").toUpperCase()==="JSON").length,i=new Set(r.map(c=>c.chapter.id)).size;n.innerHTML=r.length?`<span><strong class="text-ink">${i}</strong> Bab</span><span><strong class="text-ink">${r.length}</strong> Materi</span><span><strong class="text-accent">${e}</strong> Interaktif</span>`:""}const o=l.querySelector('[data-role="catalog-notice"]');o&&(S==="fallback"?(o.className="px-4 py-3 rounded-xl border border-amberlab/40 bg-subtle flex flex-wrap items-center justify-between gap-3 text-xs",o.innerHTML=`
          <span class="text-ink">Server Google Apps Script sedang lambat atau belum terjangkau. Menampilkan daftar katalog cadangan.</span>
          <button type="button" data-action="reload-catalog" class="px-3 py-1 rounded-lg bg-accent text-white font-semibold shrink-0">Coba Muat Ulang</button>
        `):(o.className="hidden",o.innerHTML=""));const u=l.querySelector('[data-role="grid"]');if(!k.length){u.innerHTML=`
        <div class="p-6 rounded-xl border border-amberlab/40 bg-surface space-y-3 max-w-xl">
          <p class="font-serif text-lg font-bold text-ink">Katalog belum dapat dimuat dari server</p>
          <p class="text-sm text-muted leading-relaxed">Koneksi ke <span class="font-mono">script.google.com</span> terputus atau melewati batas waktu. Periksa koneksi internet Anda lalu coba muat ulang.</p>
          <button type="button" data-action="reload-catalog" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Muat Ulang Katalog</button>
        </div>`;return}if(!r.length){u.innerHTML='<p class="text-sm text-muted py-6">Tidak ada materi yang cocok dengan filter.</p>';return}const d=D(r,L);if(!M&&d.length>0){M=!0;for(const e of d)x.add(e.gradeKey),e.chapters[0]&&g.add(e.chapters[0].chapter.id)}const h=!!$;if(C==="grid"){u.innerHTML=d.map(e=>{const i=e.chapters.flatMap(y=>y.items),c=h||p!=="all"||x.has(e.gradeKey);return`
            <section class="space-y-4" data-grade-section="${s(e.gradeKey)}">
              <button
                type="button"
                data-grade-toggle="${s(e.gradeKey)}"
                aria-expanded="${c?"true":"false"}"
                class="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline text-left group hover:border-accent transition-colors"
              >
                <div class="flex items-baseline gap-2.5">
                  <h2 class="font-serif text-2xl font-bold group-hover:text-accent transition-colors">${s(e.gradeLabel)}</h2>
                  <span class="font-mono text-xs text-accent font-semibold">${s(e.phaseLabel)}</span>
                </div>
                <div class="flex items-center gap-3 shrink-0">
                  <span class="font-mono tabular-nums text-xs text-muted">${e.chapters.length} bab · ${i.length} materi</span>
                  <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${c?"rotate-180":""}" aria-hidden="true">▾</span>
                </div>
              </button>
              ${c?`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                       ${i.map(q).join("")}
                     </div>`:""}
            </section>`}).join("");return}u.innerHTML=d.map(e=>{const i=e.chapters.reduce((f,b)=>f+b.items.length,0),c=e.chapters.reduce((f,b)=>f+b.items.filter(w=>String(w.format??"").toUpperCase()==="JSON").length,0),y=h||p!=="all"||x.has(e.gradeKey);return`
          <section class="space-y-3" data-grade-section="${s(e.gradeKey)}">
            <button
              type="button"
              data-grade-toggle="${s(e.gradeKey)}"
              aria-expanded="${y?"true":"false"}"
              class="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline text-left group hover:border-accent transition-colors"
            >
              <div class="flex items-baseline gap-2.5">
                <h2 class="font-serif text-2xl font-bold group-hover:text-accent transition-colors">${s(e.gradeLabel)}</h2>
                <span class="font-mono text-xs text-accent font-semibold">${s(e.phaseLabel)}</span>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <p class="font-mono tabular-nums text-xs text-muted">
                  ${e.chapters.length} bab · ${i} materi${c?` · ${c} interaktif`:""}
                  <span class="hidden sm:inline"> · Mulai dari Bab 1</span>
                </p>
                <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${y?"rotate-180":""}" aria-hidden="true">▾</span>
              </div>
            </button>
            ${y?`<div class="space-y-2.5">
              ${e.chapters.map(f=>{const b=f.chapter.id,w=h||g.has(b),E=f.items.filter(N=>String(N.format??"").toUpperCase()==="JSON").length;return`
                    <article class="rounded-xl bg-surface border border-hairline overflow-hidden" data-chapter-card="${s(b)}">
                      <button
                        type="button"
                        data-chapter-toggle="${s(b)}"
                        aria-expanded="${w?"true":"false"}"
                        class="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-subtle/50 transition-colors"
                      >
                        <div class="min-w-0 space-y-0.5">
                          <div class="flex flex-wrap items-center gap-2">
                            <h3 class="font-serif text-lg sm:text-[19px] font-bold text-ink leading-snug">${s(f.chapter.name)}</h3>
                            ${E>0?`<span class="px-2 py-0.5 rounded status-ok font-mono text-[10px] font-semibold">${E} Interaktif</span>`:""}
                          </div>
                          <p class="text-xs text-muted line-clamp-1">${s(f.chapter.desc)}</p>
                        </div>
                        <div class="flex items-center gap-3 shrink-0">
                          <span class="font-mono tabular-nums text-[11px] text-muted">${f.items.length} materi</span>
                          <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${w?"rotate-180":""}" aria-hidden="true">▾</span>
                        </div>
                      </button>
                      ${w?`<div class="border-t border-hairline px-2 sm:px-3 py-2 space-y-0.5 relative">
                               <div class="hidden sm:block absolute left-[2.25rem] top-5 bottom-5 w-px bg-hairline pointer-events-none" aria-hidden="true"></div>
                               ${f.items.map(A).join("")}
                             </div>`:""}
                    </article>`}).join("")}
            </div>`:""}
          </section>`}).join("")};l.addEventListener("click",t=>{var h;const a=t.target,r=a.closest("[data-grade-toggle]");if(r!=null&&r.dataset.gradeToggle){const e=r.dataset.gradeToggle;x.has(e)?x.delete(e):x.add(e),m();return}const n=a.closest("[data-grade]");if(n!=null&&n.dataset.grade){if(p=n.dataset.grade,p!=="all"){x.add(p);const i=(h=K().filter(c=>c.gradeKey===p)[0])==null?void 0:h.chapter.id;i&&g.add(i)}m();return}const o=a.closest("[data-view]");if((o==null?void 0:o.dataset.view)==="flow"||(o==null?void 0:o.dataset.view)==="grid"){C=o.dataset.view,m();return}const u=a.closest("[data-chapter-toggle]");if(u!=null&&u.dataset.chapterToggle){const e=u.dataset.chapterToggle;g.has(e)?g.delete(e):g.add(e),m();return}const d=a.closest("[data-action]");if((d==null?void 0:d.dataset.action)==="expand-all"){K().filter(e=>p==="all"||e.gradeKey===p).forEach(e=>{x.add(e.gradeKey),g.add(e.chapter.id)}),m();return}if((d==null?void 0:d.dataset.action)==="collapse-all"){g.clear(),x.clear(),m();return}if((d==null?void 0:d.dataset.action)==="reload-catalog"){const e=l.querySelector('[data-role="grid"]');e.innerHTML='<p class="text-sm text-muted">Memuat ulang katalog dari server...</p>',T();return}if(a.closest("#theme-toggle")){const e=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",e?"dark":"light")}catch{}}}),l.querySelector("#catalog-search").addEventListener("input",t=>{$=t.target.value.trim().toLowerCase(),m()});const T=async()=>{const[t,a]=await Promise.all([J((r,n)=>{k=r,S=n,m()}),U()]);k=t,t.length||(S="error"),L=a,j=(a==null?void 0:a.hidden)||{},Array.isArray(a==null?void 0:a.learningOrder)&&a.learningOrder.length>0?v=new Set(a.learningOrder):v=null,m()};await T()}const H=document.getElementById("catalog-app");if(H){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}B(H)}
