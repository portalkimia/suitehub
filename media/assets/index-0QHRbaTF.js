import{a as q,f as H}from"./gasApi-Ck2uZahK.js";import{b as J,g as N,a as M}from"./curriculum-CzmBArlg.js";function r(o){return String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function T(o){return o<10?`0${o}`:`${o}`}async function B(o){let $=[],k,S={},g=null,f="all",v="flow",y="";const x=new Set;let C=!1;o.innerHTML=`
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
            <button type="button" data-action="expand-all" class="px-2.5 py-1 rounded-md border border-hairline bg-surface text-muted hover:text-ink hover:border-accent">Buka Semua Bab</button>
            <button type="button" data-action="collapse-all" class="px-2.5 py-1 rounded-md border border-hairline bg-surface text-muted hover:text-ink hover:border-accent">Tutup Semua</button>
          </div>
        </div>
      </div>

      <div data-role="grid" class="space-y-8">
        <p class="text-sm text-muted">Memuat katalog materi...</p>
      </div>
    </main>
  `;const j=()=>{const t=$.filter(a=>!(S[a.id]||a.mediaId&&S[a.mediaId]||g&&!g.has(a.id)&&!(a.mediaId&&g.has(a.mediaId))));return J(t,k)},L=t=>{const a=String(t.format??"").toUpperCase()==="JSON";return`<span class="shrink-0 px-2 py-0.5 rounded text-[11px] font-mono ${a?"status-ok font-semibold":"bg-subtle text-muted"}">${a?"Interaktif Visual":"Edisi Klasik"}</span>`},E=t=>{const a=M(t),n=r(t.title??""),l=r(t.description||t.topic||""),d=String(t.format??"").toUpperCase()==="JSON";return`
      <a href="${r(a)}" class="group relative flex items-start gap-3.5 px-4 py-3.5 rounded-xl border border-transparent hover:border-accent/40 hover:bg-subtle/60 transition-colors">
        <span class="relative z-10 w-8 h-8 rounded-lg font-mono tabular-nums text-xs font-bold flex items-center justify-center shrink-0 border ${d?"bg-accent text-white border-accent":"bg-surface text-ink border-hairline group-hover:border-accent group-hover:text-accent"}">${T(t.stepInChapter)}</span>
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="font-serif text-[17px] font-bold leading-snug group-hover:text-accent transition-colors">${n}</h4>
            ${L(t)}
          </div>
          <p class="text-xs text-muted line-clamp-2 leading-relaxed">${l}</p>
        </div>
        <span class="hidden sm:inline-flex self-center text-xs font-mono text-muted group-hover:text-accent transition-colors shrink-0">Buka →</span>
      </a>`},O=t=>{const a=M(t),n=r(t.title??""),l=r(t.topic??""),d=r(t.description||t.topic||""),i=r(t.chapter.name.split(":")[0]||t.chapter.name);return`
      <a href="${r(a)}" class="group flex flex-col justify-between p-5 rounded-xl bg-surface border border-hairline hover:border-accent transition-colors space-y-3">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
            <span class="text-accent font-semibold tabular-nums">${i} · Langkah ${T(t.stepInChapter)}</span>
            ${L(t)}
          </div>
          <div class="space-y-1">
            <h3 class="font-serif text-lg font-bold leading-snug group-hover:text-accent transition-colors">${n}</h3>
            <p class="text-xs text-muted line-clamp-2">${d}</p>
          </div>
        </div>
        <div class="flex items-center justify-between text-[11px] font-mono text-muted pt-2.5 border-t border-hairline">
          <span class="truncate pr-2">${l}</span>
          <span class="shrink-0 group-hover:text-accent">Buka →</span>
        </div>
      </a>`},m=()=>{o.querySelectorAll("[data-grade]").forEach(e=>{const s=e;s.className=s.dataset.grade===f?"px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),o.querySelectorAll("[data-view]").forEach(e=>{const s=e;s.className=s.dataset.view===v?"px-3 py-1 rounded-md font-semibold bg-accent text-white":"px-3 py-1 rounded-md font-medium text-muted hover:text-ink"});const t=o.querySelector('[data-role="accordion-controls"]');t&&t.classList.toggle("hidden",v!=="flow");const n=j().filter(e=>!(f!=="all"&&e.gradeKey!==f||y&&!`${e.title??""} ${e.topic??""} ${e.description??""} ${e.chapter.name} ${e.chapter.desc} ${e.grade??""}`.toLowerCase().includes(y))),l=o.querySelector('[data-role="catalog-stats"]');if(l){const e=n.filter(c=>String(c.format??"").toUpperCase()==="JSON").length,s=new Set(n.map(c=>c.chapter.id)).size;l.innerHTML=n.length?`<span><strong class="text-ink">${s}</strong> Bab</span><span><strong class="text-ink">${n.length}</strong> Materi</span><span><strong class="text-accent">${e}</strong> Interaktif</span>`:""}const d=o.querySelector('[data-role="grid"]');if(!n.length){d.innerHTML='<p class="text-sm text-muted py-6">Tidak ada materi yang cocok dengan filter.</p>';return}const i=N(n,k);if(!C&&i.length>0){C=!0;for(const e of i)e.chapters[0]&&x.add(e.chapters[0].chapter.id)}if(v==="grid"){d.innerHTML=i.map(e=>{const s=e.chapters.flatMap(c=>c.items);return`
            <section class="space-y-4">
              <div class="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-hairline">
                <div class="flex items-baseline gap-2.5">
                  <h2 class="font-serif text-2xl font-bold">${r(e.gradeLabel)}</h2>
                  <span class="font-mono text-xs text-accent font-semibold">${r(e.phaseLabel)}</span>
                </div>
                <span class="font-mono tabular-nums text-xs text-muted">${e.chapters.length} bab · ${s.length} materi</span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${s.map(O).join("")}
              </div>
            </section>`}).join("");return}const w=!!y;d.innerHTML=i.map(e=>{const s=e.chapters.reduce((p,b)=>p+b.items.length,0),c=e.chapters.reduce((p,b)=>p+b.items.filter(h=>String(h.format??"").toUpperCase()==="JSON").length,0);return`
          <section class="space-y-3" data-grade-section="${r(e.gradeKey)}">
            <div class="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-hairline">
              <div class="flex items-baseline gap-2.5">
                <h2 class="font-serif text-2xl font-bold">${r(e.gradeLabel)}</h2>
                <span class="font-mono text-xs text-accent font-semibold">${r(e.phaseLabel)}</span>
              </div>
              <p class="font-mono tabular-nums text-xs text-muted">
                ${e.chapters.length} bab · ${s} materi${c?` · ${c} interaktif`:""}
                <span class="hidden sm:inline"> · Mulai dari Bab 1</span>
              </p>
            </div>
            <div class="space-y-2.5">
              ${e.chapters.map(p=>{const b=p.chapter.id,h=w||x.has(b),I=p.items.filter(G=>String(G.format??"").toUpperCase()==="JSON").length;return`
                    <article class="rounded-xl bg-surface border border-hairline overflow-hidden" data-chapter-card="${r(b)}">
                      <button
                        type="button"
                        data-chapter-toggle="${r(b)}"
                        aria-expanded="${h?"true":"false"}"
                        class="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-subtle/50 transition-colors"
                      >
                        <div class="min-w-0 space-y-0.5">
                          <div class="flex flex-wrap items-center gap-2">
                            <h3 class="font-serif text-lg sm:text-[19px] font-bold text-ink leading-snug">${r(p.chapter.name)}</h3>
                            ${I>0?`<span class="px-2 py-0.5 rounded status-ok font-mono text-[10px] font-semibold">${I} Interaktif</span>`:""}
                          </div>
                          <p class="text-xs text-muted line-clamp-1">${r(p.chapter.desc)}</p>
                        </div>
                        <div class="flex items-center gap-3 shrink-0">
                          <span class="font-mono tabular-nums text-[11px] text-muted">${p.items.length} materi</span>
                          <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${h?"rotate-180":""}" aria-hidden="true">▾</span>
                        </div>
                      </button>
                      ${h?`<div class="border-t border-hairline px-2 sm:px-3 py-2 space-y-0.5 relative">
                               <div class="hidden sm:block absolute left-[2.25rem] top-5 bottom-5 w-px bg-hairline pointer-events-none" aria-hidden="true"></div>
                               ${p.items.map(E).join("")}
                             </div>`:""}
                    </article>`}).join("")}
            </div>
          </section>`}).join("")};o.addEventListener("click",t=>{var w;const a=t.target,n=a.closest("[data-grade]");if(n!=null&&n.dataset.grade){if(f=n.dataset.grade,f!=="all"){const s=(w=j().filter(c=>c.gradeKey===f)[0])==null?void 0:w.chapter.id;s&&x.add(s)}m();return}const l=a.closest("[data-view]");if((l==null?void 0:l.dataset.view)==="flow"||(l==null?void 0:l.dataset.view)==="grid"){v=l.dataset.view,m();return}const d=a.closest("[data-chapter-toggle]");if(d!=null&&d.dataset.chapterToggle){const e=d.dataset.chapterToggle;x.has(e)?x.delete(e):x.add(e),m();return}const i=a.closest("[data-action]");if((i==null?void 0:i.dataset.action)==="expand-all"){j().filter(e=>f==="all"||e.gradeKey===f).forEach(e=>x.add(e.chapter.id)),m();return}if((i==null?void 0:i.dataset.action)==="collapse-all"){x.clear(),m();return}if(a.closest("#theme-toggle")){const e=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",e?"dark":"light")}catch{}}}),o.querySelector("#catalog-search").addEventListener("input",t=>{y=t.target.value.trim().toLowerCase(),m()});const[A,u]=await Promise.all([q(t=>{$=t,m()}),H()]);$=A,k=u,S=(u==null?void 0:u.hidden)||{},Array.isArray(u==null?void 0:u.learningOrder)&&u.learningOrder.length>0&&(g=new Set(u.learningOrder)),m()}const K=document.getElementById("catalog-app");if(K){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}B(K)}
