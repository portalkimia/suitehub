import{c as _,f as Q,a as W,b as X,g as N,d as B}from"./curriculum-T-6OXfz7.js";import{r as F,t as Y,a as G,b as Z,f as ee}from"./studentProgress-D-UjeNv2.js";function s(o){return String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function P(o){return o<10?`0${o}`:`${o}`}async function te(o){let L=[],T="live",C,K={},$=null,p="all",w=!1,I="flow",j="",M=F();const m=new Set,h=new Set;let q=!1;o.innerHTML=`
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
            ${[["all","Semua Kelas"],["10","Kelas 10 · E"],["11","Kelas 11 · F"],["12","Kelas 12 · F"]].map(([e,t])=>`<button type="button" data-grade="${e}" class="px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface">${t}</button>`).join("")}
            <button type="button" data-action="toggle-starred-filter" class="px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-amberlab hover:border-amberlab/50">★ Difavoritkan</button>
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

      <div data-role="continue-learning" class="hidden"></div>
      <div data-role="catalog-notice" class="hidden"></div>
      <div data-role="grid" class="space-y-8">
        <p class="text-sm text-muted">Memuat katalog materi...</p>
      </div>
    </main>
  `;const H=()=>{const e=L.filter(r=>!(K[r.id]||r.mediaId&&K[r.mediaId]));let t=e;if($){const r=e.filter(l=>$.has(l.id)||!!(l.mediaId&&$.has(l.mediaId)));r.length>0&&(t=r)}return X(t,C)},E=e=>{const t=N(e.format);return`<span class="shrink-0 px-2 py-0.5 rounded text-[11px] font-mono ${t.cls}">${s(t.label)}</span>`},O=e=>{const t=G(e),r=M.has(t);return`<button type="button" data-star-toggle="${s(t)}" aria-pressed="${r?"true":"false"}" aria-label="${r?"Hapus bintang":"Bintangi materi"}" title="${r?"Hapus dari favorit":"Tandai sebagai favorit"}" class="shrink-0 w-7 h-7 rounded-lg border flex items-center justify-center text-sm leading-none transition-colors cursor-pointer ${r?"border-amberlab/50 bg-amberlab/15 text-amberlab":"border-hairline bg-surface text-muted hover:text-amberlab hover:border-amberlab/40"}">${r?"★":"☆"}</button>`},J=()=>{const e=o.querySelector('[data-role="continue-learning"]');if(!e)return;const t=Z();if(!t){e.className="hidden",e.innerHTML="";return}const r=N(t.format);e.className="p-4 rounded-xl bg-surface border border-accent/35 flex flex-wrap items-center justify-between gap-3",e.innerHTML=`
      <div class="min-w-0 space-y-1">
        <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span class="uppercase tracking-wider font-semibold text-accent">Terakhir Dipelajari</span>
          <span class="px-1.5 py-0.5 rounded ${r.cls} text-[10px]">${s(r.label)}</span>
          <span class="text-muted">${s(ee(t.ts))}</span>
        </div>
        <div class="font-serif text-base sm:text-lg font-bold text-ink truncate">${s(t.title)}</div>
        ${t.stepLabel?`<div class="text-xs text-muted truncate">${s(t.stepLabel)}</div>`:""}
      </div>
      <a href="${s(t.href)}" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 shrink-0">Lanjutkan →</a>
    `},z=e=>{const t=B(e),r=s(e.title??""),l=s(e.description||e.topic||""),d=String(e.format??"").toUpperCase()==="JSON";return`
      <div class="group relative flex items-start gap-2.5 px-3 sm:px-4 py-3 rounded-xl border border-transparent hover:border-accent/40 hover:bg-subtle/60 transition-colors">
        <a href="${s(t)}" class="flex items-start gap-3.5 min-w-0 flex-1">
          <span class="relative z-10 w-8 h-8 rounded-lg font-mono tabular-nums text-xs font-bold flex items-center justify-center shrink-0 border ${d?"bg-accent text-white border-accent":"bg-surface text-ink border-hairline group-hover:border-accent group-hover:text-accent"}">${P(e.stepInChapter)}</span>
          <div class="min-w-0 flex-1 space-y-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="font-serif text-[17px] font-bold leading-snug group-hover:text-accent transition-colors">${r}</h4>
              ${E(e)}
            </div>
            <p class="text-xs text-muted line-clamp-2 leading-relaxed">${l}</p>
          </div>
          <span class="hidden sm:inline-flex self-center text-xs font-mono text-muted group-hover:text-accent transition-colors shrink-0">Buka →</span>
        </a>
        <div class="self-start pt-0.5 shrink-0">${O(e)}</div>
      </div>`},R=e=>{const t=B(e),r=s(e.title??""),l=s(e.topic??""),d=s(e.description||e.topic||"");return`
      <div class="group flex flex-col justify-between p-5 rounded-xl bg-surface border border-hairline hover:border-accent transition-colors space-y-3">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
            <span class="text-accent font-semibold tabular-nums truncate">${s(e.chapter.name.split(":")[0]||e.chapter.name)} · Langkah ${P(e.stepInChapter)}</span>
            <div class="flex items-center gap-1.5 shrink-0">
              ${E(e)}
              ${O(e)}
            </div>
          </div>
          <a href="${s(t)}" class="block space-y-1">
            <h3 class="font-serif text-lg font-bold leading-snug group-hover:text-accent transition-colors">${r}</h3>
            <p class="text-xs text-muted line-clamp-2">${d}</p>
          </a>
        </div>
        <a href="${s(t)}" class="flex items-center justify-between text-[11px] font-mono text-muted pt-2.5 border-t border-hairline">
          <span class="truncate pr-2">${l}</span>
          <span class="shrink-0 group-hover:text-accent">Buka →</span>
        </a>
      </div>`},u=()=>{M=F(),J();const e=o.querySelector('[data-action="toggle-starred-filter"]'),t=H(),r=t.filter(a=>M.has(G(a))).length;e&&(e.textContent=r?`★ Difavoritkan (${r})`:"★ Difavoritkan",e.className=w?"px-3 py-1.5 rounded-lg text-xs font-semibold border border-amberlab/70 bg-amberlab/15 text-amberlab cursor-pointer":"px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-amberlab hover:border-amberlab/50 cursor-pointer"),o.querySelectorAll("[data-grade]").forEach(a=>{const c=a;c.className=c.dataset.grade===p?"px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),o.querySelectorAll("[data-view]").forEach(a=>{const c=a;c.className=c.dataset.view===I?"px-3 py-1 rounded-md font-semibold bg-accent text-white":"px-3 py-1 rounded-md font-medium text-muted hover:text-ink"});const l=o.querySelector('[data-role="accordion-controls"]');l&&l.classList.remove("hidden");const d=t.filter(a=>!(p!=="all"&&a.gradeKey!==p||w&&!M.has(G(a))||j&&!`${a.title??""} ${a.topic??""} ${a.description??""} ${a.chapter.name} ${a.chapter.desc} ${a.grade??""}`.toLowerCase().includes(j))),f=o.querySelector('[data-role="catalog-stats"]');if(f){const a=d.filter(b=>String(b.format??"").toUpperCase()==="JSON").length,c=new Set(d.map(b=>b.chapter.id)).size;f.innerHTML=d.length?`<span><strong class="text-ink">${c}</strong> Bab</span><span><strong class="text-ink">${d.length}</strong> Materi</span><span><strong class="text-accent">${a}</strong> Interaktif</span>`:""}const x=o.querySelector('[data-role="catalog-notice"]');x&&(T==="fallback"?(x.className="px-4 py-3 rounded-xl border border-amberlab/40 bg-subtle flex flex-wrap items-center justify-between gap-3 text-xs",x.innerHTML=`
          <span class="text-ink">Server Google Apps Script sedang lambat atau belum terjangkau. Menampilkan daftar katalog cadangan.</span>
          <button type="button" data-action="reload-catalog" class="px-3 py-1 rounded-lg bg-accent text-white font-semibold shrink-0">Coba Muat Ulang</button>
        `):(x.className="hidden",x.innerHTML=""));const i=o.querySelector('[data-role="grid"]');if(!L.length){i.innerHTML=`
        <div class="p-6 rounded-xl border border-amberlab/40 bg-surface space-y-3 max-w-xl">
          <p class="font-serif text-lg font-bold text-ink">Katalog belum dapat dimuat dari server</p>
          <p class="text-sm text-muted leading-relaxed">Koneksi ke <span class="font-mono">script.google.com</span> terputus atau melewati batas waktu. Periksa koneksi internet Anda lalu coba muat ulang.</p>
          <button type="button" data-action="reload-catalog" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Muat Ulang Katalog</button>
        </div>`;return}if(!d.length){i.innerHTML='<p class="text-sm text-muted py-6">Tidak ada materi yang cocok dengan filter.</p>';return}const v=W(d,C);if(!q&&v.length>0){q=!0;for(const a of v)m.add(a.gradeKey),a.chapters[0]&&h.add(a.chapters[0].chapter.id)}const n=!!j||w;if(I==="grid"){i.innerHTML=v.map(a=>{const c=a.chapters.flatMap(k=>k.items),b=n||p!=="all"||m.has(a.gradeKey);return`
            <section class="space-y-4" data-grade-section="${s(a.gradeKey)}">
              <button
                type="button"
                data-grade-toggle="${s(a.gradeKey)}"
                aria-expanded="${b?"true":"false"}"
                class="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline text-left group hover:border-accent transition-colors"
              >
                <div class="flex items-baseline gap-2.5">
                  <h2 class="font-serif text-2xl font-bold group-hover:text-accent transition-colors">${s(a.gradeLabel)}</h2>
                  <span class="font-mono text-xs text-accent font-semibold">${s(a.phaseLabel)}</span>
                </div>
                <div class="flex items-center gap-3 shrink-0">
                  <span class="font-mono tabular-nums text-xs text-muted">${a.chapters.length} bab · ${c.length} materi</span>
                  <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${b?"rotate-180":""}" aria-hidden="true">▾</span>
                </div>
              </button>
              ${b?`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                       ${c.map(R).join("")}
                     </div>`:""}
            </section>`}).join("");return}i.innerHTML=v.map(a=>{const c=a.chapters.reduce((g,y)=>g+y.items.length,0),b=a.chapters.reduce((g,y)=>g+y.items.filter(S=>String(S.format??"").toUpperCase()==="JSON").length,0),k=n||p!=="all"||m.has(a.gradeKey);return`
          <section class="space-y-3" data-grade-section="${s(a.gradeKey)}">
            <button
              type="button"
              data-grade-toggle="${s(a.gradeKey)}"
              aria-expanded="${k?"true":"false"}"
              class="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline text-left group hover:border-accent transition-colors"
            >
              <div class="flex items-baseline gap-2.5">
                <h2 class="font-serif text-2xl font-bold group-hover:text-accent transition-colors">${s(a.gradeLabel)}</h2>
                <span class="font-mono text-xs text-accent font-semibold">${s(a.phaseLabel)}</span>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <p class="font-mono tabular-nums text-xs text-muted">
                  ${a.chapters.length} bab · ${c} materi${b?` · ${b} interaktif`:""}
                  <span class="hidden sm:inline"> · Mulai dari Bab 1</span>
                </p>
                <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${k?"rotate-180":""}" aria-hidden="true">▾</span>
              </div>
            </button>
            ${k?`<div class="space-y-2.5">
              ${a.chapters.map(g=>{const y=g.chapter.id,S=n||h.has(y),D=g.items.filter(V=>String(V.format??"").toUpperCase()==="JSON").length;return`
                    <article class="rounded-xl bg-surface border border-hairline overflow-hidden" data-chapter-card="${s(y)}">
                      <button
                        type="button"
                        data-chapter-toggle="${s(y)}"
                        aria-expanded="${S?"true":"false"}"
                        class="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-subtle/50 transition-colors"
                      >
                        <div class="min-w-0 space-y-0.5">
                          <div class="flex flex-wrap items-center gap-2">
                            <h3 class="font-serif text-lg sm:text-[19px] font-bold text-ink leading-snug">${s(g.chapter.name)}</h3>
                            ${D>0?`<span class="px-2 py-0.5 rounded status-ok font-mono text-[10px] font-semibold">${D} Interaktif</span>`:""}
                          </div>
                          <p class="text-xs text-muted line-clamp-1">${s(g.chapter.desc)}</p>
                        </div>
                        <div class="flex items-center gap-3 shrink-0">
                          <span class="font-mono tabular-nums text-[11px] text-muted">${g.items.length} materi</span>
                          <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${S?"rotate-180":""}" aria-hidden="true">▾</span>
                        </div>
                      </button>
                      ${S?`<div class="border-t border-hairline px-2 sm:px-3 py-2 space-y-0.5 relative">
                               <div class="hidden sm:block absolute left-[2.25rem] top-5 bottom-5 w-px bg-hairline pointer-events-none" aria-hidden="true"></div>
                               ${g.items.map(z).join("")}
                             </div>`:""}
                    </article>`}).join("")}
            </div>`:""}
          </section>`}).join("")};o.addEventListener("click",e=>{var v;const t=e.target,r=t.closest("[data-star-toggle]");if(r!=null&&r.dataset.starToggle){e.preventDefault(),e.stopPropagation(),Y(r.dataset.starToggle),u();return}const l=t.closest("[data-grade-toggle]");if(l!=null&&l.dataset.gradeToggle){const n=l.dataset.gradeToggle;m.has(n)?m.delete(n):m.add(n),u();return}const d=t.closest("[data-grade]");if(d!=null&&d.dataset.grade){if(p=d.dataset.grade,p!=="all"){m.add(p);const a=(v=H().filter(c=>c.gradeKey===p)[0])==null?void 0:v.chapter.id;a&&h.add(a)}u();return}const f=t.closest("[data-view]");if((f==null?void 0:f.dataset.view)==="flow"||(f==null?void 0:f.dataset.view)==="grid"){I=f.dataset.view,u();return}const x=t.closest("[data-chapter-toggle]");if(x!=null&&x.dataset.chapterToggle){const n=x.dataset.chapterToggle;h.has(n)?h.delete(n):h.add(n),u();return}const i=t.closest("[data-action]");if((i==null?void 0:i.dataset.action)==="toggle-starred-filter"){w=!w,u();return}if((i==null?void 0:i.dataset.action)==="expand-all"){H().filter(n=>p==="all"||n.gradeKey===p).forEach(n=>{m.add(n.gradeKey),h.add(n.chapter.id)}),u();return}if((i==null?void 0:i.dataset.action)==="collapse-all"){h.clear(),m.clear(),u();return}if((i==null?void 0:i.dataset.action)==="reload-catalog"){const n=o.querySelector('[data-role="grid"]');n.innerHTML='<p class="text-sm text-muted">Memuat ulang katalog dari server...</p>',A();return}if(t.closest("#theme-toggle")){const n=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",n?"dark":"light")}catch{}}}),o.querySelector("#catalog-search").addEventListener("input",e=>{j=e.target.value.trim().toLowerCase(),u()});const A=async()=>{const[e,t]=await Promise.all([_((r,l)=>{L=r,T=l,u()}),Q()]);L=e,e.length||(T="error"),C=t,K=(t==null?void 0:t.hidden)||{},Array.isArray(t==null?void 0:t.learningOrder)&&t.learningOrder.length>0?$=new Set(t.learningOrder):$=null,u()};await A()}const U=document.getElementById("catalog-app");if(U){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}te(U)}
