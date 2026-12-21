import{a as J,f as N}from"./gasApi-DNS23TP0.js";import{g as B,b as D,a as T}from"./curriculum-CzmBArlg.js";function s(l){return String(l??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function O(l){return l<10?`0${l}`:`${l}`}async function U(l){let k=[],S,j={},w=null,d="all",C="flow",$="";const x=new Set,b=new Set;let I=!1;l.innerHTML=`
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
            ${[["all","Semua Kelas"],["10","Kelas 10 · E"],["11","Kelas 11 · F"],["12","Kelas 12 · F"]].map(([t,r])=>`<button type="button" data-grade="${t}" class="px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface">${r}</button>`).join("")}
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

      <div data-role="grid" class="space-y-8">
        <p class="text-sm text-muted">Memuat katalog materi...</p>
      </div>
    </main>
  `;const L=()=>{const t=k.filter(r=>!(j[r.id]||r.mediaId&&j[r.mediaId]||w&&!w.has(r.id)&&!(r.mediaId&&w.has(r.mediaId))));return D(t,S)},K=t=>{const r=String(t.format??"").toUpperCase()==="JSON";return`<span class="shrink-0 px-2 py-0.5 rounded text-[11px] font-mono ${r?"status-ok font-semibold":"bg-subtle text-muted"}">${r?"Interaktif Visual":"Edisi Klasik"}</span>`},G=t=>{const r=T(t),n=s(t.title??""),c=s(t.description||t.topic||""),o=String(t.format??"").toUpperCase()==="JSON";return`
      <a href="${s(r)}" class="group relative flex items-start gap-3.5 px-4 py-3.5 rounded-xl border border-transparent hover:border-accent/40 hover:bg-subtle/60 transition-colors">
        <span class="relative z-10 w-8 h-8 rounded-lg font-mono tabular-nums text-xs font-bold flex items-center justify-center shrink-0 border ${o?"bg-accent text-white border-accent":"bg-surface text-ink border-hairline group-hover:border-accent group-hover:text-accent"}">${O(t.stepInChapter)}</span>
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="font-serif text-[17px] font-bold leading-snug group-hover:text-accent transition-colors">${n}</h4>
            ${K(t)}
          </div>
          <p class="text-xs text-muted line-clamp-2 leading-relaxed">${c}</p>
        </div>
        <span class="hidden sm:inline-flex self-center text-xs font-mono text-muted group-hover:text-accent transition-colors shrink-0">Buka →</span>
      </a>`},A=t=>{const r=T(t),n=s(t.title??""),c=s(t.topic??""),o=s(t.description||t.topic||""),p=s(t.chapter.name.split(":")[0]||t.chapter.name);return`
      <a href="${s(r)}" class="group flex flex-col justify-between p-5 rounded-xl bg-surface border border-hairline hover:border-accent transition-colors space-y-3">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
            <span class="text-accent font-semibold tabular-nums">${p} · Langkah ${O(t.stepInChapter)}</span>
            ${K(t)}
          </div>
          <div class="space-y-1">
            <h3 class="font-serif text-lg font-bold leading-snug group-hover:text-accent transition-colors">${n}</h3>
            <p class="text-xs text-muted line-clamp-2">${o}</p>
          </div>
        </div>
        <div class="flex items-center justify-between text-[11px] font-mono text-muted pt-2.5 border-t border-hairline">
          <span class="truncate pr-2">${c}</span>
          <span class="shrink-0 group-hover:text-accent">Buka →</span>
        </div>
      </a>`},m=()=>{l.querySelectorAll("[data-grade]").forEach(e=>{const a=e;a.className=a.dataset.grade===d?"px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),l.querySelectorAll("[data-view]").forEach(e=>{const a=e;a.className=a.dataset.view===C?"px-3 py-1 rounded-md font-semibold bg-accent text-white":"px-3 py-1 rounded-md font-medium text-muted hover:text-ink"});const t=l.querySelector('[data-role="accordion-controls"]');t&&t.classList.remove("hidden");const n=L().filter(e=>!(d!=="all"&&e.gradeKey!==d||$&&!`${e.title??""} ${e.topic??""} ${e.description??""} ${e.chapter.name} ${e.chapter.desc} ${e.grade??""}`.toLowerCase().includes($))),c=l.querySelector('[data-role="catalog-stats"]');if(c){const e=n.filter(i=>String(i.format??"").toUpperCase()==="JSON").length,a=new Set(n.map(i=>i.chapter.id)).size;c.innerHTML=n.length?`<span><strong class="text-ink">${a}</strong> Bab</span><span><strong class="text-ink">${n.length}</strong> Materi</span><span><strong class="text-accent">${e}</strong> Interaktif</span>`:""}const o=l.querySelector('[data-role="grid"]');if(!n.length){o.innerHTML='<p class="text-sm text-muted py-6">Tidak ada materi yang cocok dengan filter.</p>';return}const p=B(n,S);if(!I&&p.length>0){I=!0;for(const e of p)x.add(e.gradeKey),e.chapters[0]&&b.add(e.chapters[0].chapter.id)}const u=!!$;if(C==="grid"){o.innerHTML=p.map(e=>{const a=e.chapters.flatMap(g=>g.items),i=u||d!=="all"||x.has(e.gradeKey);return`
            <section class="space-y-4" data-grade-section="${s(e.gradeKey)}">
              <button
                type="button"
                data-grade-toggle="${s(e.gradeKey)}"
                aria-expanded="${i?"true":"false"}"
                class="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline text-left group hover:border-accent transition-colors"
              >
                <div class="flex items-baseline gap-2.5">
                  <h2 class="font-serif text-2xl font-bold group-hover:text-accent transition-colors">${s(e.gradeLabel)}</h2>
                  <span class="font-mono text-xs text-accent font-semibold">${s(e.phaseLabel)}</span>
                </div>
                <div class="flex items-center gap-3 shrink-0">
                  <span class="font-mono tabular-nums text-xs text-muted">${e.chapters.length} bab · ${a.length} materi</span>
                  <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${i?"rotate-180":""}" aria-hidden="true">▾</span>
                </div>
              </button>
              ${i?`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                       ${a.map(A).join("")}
                     </div>`:""}
            </section>`}).join("");return}o.innerHTML=p.map(e=>{const a=e.chapters.reduce((f,v)=>f+v.items.length,0),i=e.chapters.reduce((f,v)=>f+v.items.filter(y=>String(y.format??"").toUpperCase()==="JSON").length,0),g=u||d!=="all"||x.has(e.gradeKey);return`
          <section class="space-y-3" data-grade-section="${s(e.gradeKey)}">
            <button
              type="button"
              data-grade-toggle="${s(e.gradeKey)}"
              aria-expanded="${g?"true":"false"}"
              class="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline text-left group hover:border-accent transition-colors"
            >
              <div class="flex items-baseline gap-2.5">
                <h2 class="font-serif text-2xl font-bold group-hover:text-accent transition-colors">${s(e.gradeLabel)}</h2>
                <span class="font-mono text-xs text-accent font-semibold">${s(e.phaseLabel)}</span>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <p class="font-mono tabular-nums text-xs text-muted">
                  ${e.chapters.length} bab · ${a} materi${i?` · ${i} interaktif`:""}
                  <span class="hidden sm:inline"> · Mulai dari Bab 1</span>
                </p>
                <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${g?"rotate-180":""}" aria-hidden="true">▾</span>
              </div>
            </button>
            ${g?`<div class="space-y-2.5">
              ${e.chapters.map(f=>{const v=f.chapter.id,y=u||b.has(v),M=f.items.filter(H=>String(H.format??"").toUpperCase()==="JSON").length;return`
                    <article class="rounded-xl bg-surface border border-hairline overflow-hidden" data-chapter-card="${s(v)}">
                      <button
                        type="button"
                        data-chapter-toggle="${s(v)}"
                        aria-expanded="${y?"true":"false"}"
                        class="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-subtle/50 transition-colors"
                      >
                        <div class="min-w-0 space-y-0.5">
                          <div class="flex flex-wrap items-center gap-2">
                            <h3 class="font-serif text-lg sm:text-[19px] font-bold text-ink leading-snug">${s(f.chapter.name)}</h3>
                            ${M>0?`<span class="px-2 py-0.5 rounded status-ok font-mono text-[10px] font-semibold">${M} Interaktif</span>`:""}
                          </div>
                          <p class="text-xs text-muted line-clamp-1">${s(f.chapter.desc)}</p>
                        </div>
                        <div class="flex items-center gap-3 shrink-0">
                          <span class="font-mono tabular-nums text-[11px] text-muted">${f.items.length} materi</span>
                          <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${y?"rotate-180":""}" aria-hidden="true">▾</span>
                        </div>
                      </button>
                      ${y?`<div class="border-t border-hairline px-2 sm:px-3 py-2 space-y-0.5 relative">
                               <div class="hidden sm:block absolute left-[2.25rem] top-5 bottom-5 w-px bg-hairline pointer-events-none" aria-hidden="true"></div>
                               ${f.items.map(G).join("")}
                             </div>`:""}
                    </article>`}).join("")}
            </div>`:""}
          </section>`}).join("")};l.addEventListener("click",t=>{var e;const r=t.target,n=r.closest("[data-grade-toggle]");if(n!=null&&n.dataset.gradeToggle){const a=n.dataset.gradeToggle;x.has(a)?x.delete(a):x.add(a),m();return}const c=r.closest("[data-grade]");if(c!=null&&c.dataset.grade){if(d=c.dataset.grade,d!=="all"){x.add(d);const i=(e=L().filter(g=>g.gradeKey===d)[0])==null?void 0:e.chapter.id;i&&b.add(i)}m();return}const o=r.closest("[data-view]");if((o==null?void 0:o.dataset.view)==="flow"||(o==null?void 0:o.dataset.view)==="grid"){C=o.dataset.view,m();return}const p=r.closest("[data-chapter-toggle]");if(p!=null&&p.dataset.chapterToggle){const a=p.dataset.chapterToggle;b.has(a)?b.delete(a):b.add(a),m();return}const u=r.closest("[data-action]");if((u==null?void 0:u.dataset.action)==="expand-all"){L().filter(a=>d==="all"||a.gradeKey===d).forEach(a=>{x.add(a.gradeKey),b.add(a.chapter.id)}),m();return}if((u==null?void 0:u.dataset.action)==="collapse-all"){b.clear(),x.clear(),m();return}if(r.closest("#theme-toggle")){const a=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",a?"dark":"light")}catch{}}}),l.querySelector("#catalog-search").addEventListener("input",t=>{$=t.target.value.trim().toLowerCase(),m()});const[q,h]=await Promise.all([J(t=>{k=t,m()}),N()]);k=q,S=h,j=(h==null?void 0:h.hidden)||{},Array.isArray(h==null?void 0:h.learningOrder)&&h.learningOrder.length>0&&(w=new Set(h.learningOrder)),m()}const E=document.getElementById("catalog-app");if(E){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}U(E)}
