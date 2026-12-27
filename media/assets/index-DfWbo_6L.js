import{d as Q,i as W,h as X,f as Y,e as ee,a as U,j as P,c as te,b as ae}from"./shareLink-CR5p3Mh0.js";import{r as B,t as re,a as N,b as se,f as ne}from"./studentProgress-D-UjeNv2.js";function s(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function F(n){return n<10?`0${n}`:`${n}`}async function oe(n){let S=[],M="live",j,T={},x="all",w=!1,K="flow",L="",C=B();const b=new Set,g=new Set;let G=!1;n.innerHTML=`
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
            ${[["all","Semua Kelas"],["10","Kelas 10 · E"],["11","Kelas 11 · F"],["12","Kelas 12 · F"],["umum","Lintas Kelas"]].map(([t,a])=>`<button type="button" data-grade="${t}" class="px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface">${a}</button>`).join("")}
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
    <div data-role="catalog-toast" role="status" aria-live="polite" class="hidden fixed bottom-5 right-5 z-50 max-w-sm px-4 py-2.5 rounded-xl bg-surface border border-accent/50 shadow-lg text-xs font-medium text-ink"></div>
  `;const H=()=>{const t=S.filter(a=>{var o;const r=((o=String(a.url??"").match(/\/file\/d\/([a-zA-Z0-9_-]+)/))==null?void 0:o[1])||"";return!(T[a.id]||a.mediaId&&T[a.mediaId]||r&&T[r])});return ee(t,j)},q=t=>{const a=U(t.format);return`<span class="shrink-0 px-2 py-0.5 rounded text-[11px] font-mono ${a.cls}">${s(a.label)}</span>`};let I;const J=t=>{const a=n.querySelector('[data-role="catalog-toast"]');a&&(a.textContent=t,a.classList.remove("hidden"),I&&window.clearTimeout(I),I=window.setTimeout(()=>{a.classList.add("hidden")},3e3))},E=(t,a=!1)=>{const r=te(t),o=s(t.title??"");return`<button type="button" data-share-url="${s(r)}" data-share-title="${o}" aria-label="Bagikan tautan materi: ${o}" title="Salin tautan langsung materi" class="shrink-0 ${a?"h-7 px-2 text-[11px]":"h-7 px-2.5 text-[11px]"} rounded-lg border border-hairline bg-surface text-muted hover:text-accent hover:border-accent inline-flex items-center gap-1 font-medium transition-colors cursor-pointer">${ae}<span class="${a?"hidden sm:inline":""}">Bagikan</span></button>`},D=t=>{const a=N(t),r=C.has(a);return`<button type="button" data-star-toggle="${s(a)}" aria-pressed="${r?"true":"false"}" aria-label="${r?"Hapus bintang":"Bintangi materi"}" title="${r?"Hapus dari favorit":"Tandai sebagai favorit"}" class="shrink-0 w-7 h-7 rounded-lg border flex items-center justify-center text-sm leading-none transition-colors cursor-pointer ${r?"border-amberlab/50 bg-amberlab/15 text-amberlab":"border-hairline bg-surface text-muted hover:text-amberlab hover:border-amberlab/40"}">${r?"★":"☆"}</button>`},_=()=>{const t=n.querySelector('[data-role="continue-learning"]');if(!t)return;const a=se();if(!a){t.className="hidden",t.innerHTML="";return}const r=U(a.format);t.className="p-4 rounded-xl bg-surface border border-accent/35 flex flex-wrap items-center justify-between gap-3",t.innerHTML=`
      <div class="min-w-0 space-y-1">
        <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span class="uppercase tracking-wider font-semibold text-accent">Terakhir Dipelajari</span>
          <span class="px-1.5 py-0.5 rounded ${r.cls} text-[10px]">${s(r.label)}</span>
          <span class="text-muted">${s(ne(a.ts))}</span>
        </div>
        <div class="font-serif text-base sm:text-lg font-bold text-ink truncate">${s(a.title)}</div>
        ${a.stepLabel?`<div class="text-xs text-muted truncate">${s(a.stepLabel)}</div>`:""}
      </div>
      <a href="${s(a.href)}" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 shrink-0">Lanjutkan →</a>
    `},R=t=>{const a=P(t),r=s(t.title??""),o=s(t.description||t.topic||""),d=String(t.format??"").toUpperCase()==="JSON";return`
      <div class="group relative flex items-start gap-2.5 px-3 sm:px-4 py-3 rounded-xl border border-transparent hover:border-accent/40 hover:bg-subtle/60 transition-colors">
        <a href="${s(a)}" class="flex items-start gap-3.5 min-w-0 flex-1">
          <span class="relative z-10 w-8 h-8 rounded-lg font-mono tabular-nums text-xs font-bold flex items-center justify-center shrink-0 border ${d?"bg-accent text-white border-accent":"bg-surface text-ink border-hairline group-hover:border-accent group-hover:text-accent"}">${F(t.stepInChapter)}</span>
          <div class="min-w-0 flex-1 space-y-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="font-serif text-[17px] font-bold leading-snug group-hover:text-accent transition-colors">${r}</h4>
              ${q(t)}
            </div>
            <p class="text-xs text-muted line-clamp-2 leading-relaxed">${o}</p>
          </div>
          <span class="hidden sm:inline-flex self-center text-xs font-mono text-muted group-hover:text-accent transition-colors shrink-0">Buka →</span>
        </a>
        <div class="self-start pt-0.5 shrink-0 flex items-center gap-1.5">${E(t)}${D(t)}</div>
      </div>`},V=t=>{const a=P(t),r=s(t.title??""),o=s(t.topic??""),d=s(t.description||t.topic||"");return`
      <div class="group flex flex-col justify-between p-5 rounded-xl bg-surface border border-hairline hover:border-accent transition-colors space-y-3">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
            <span class="text-accent font-semibold tabular-nums truncate">${s(t.chapter.name.split(":")[0]||t.chapter.name)} · Langkah ${F(t.stepInChapter)}</span>
            <div class="flex items-center gap-1.5 shrink-0">
              ${q(t)}
              ${E(t,!0)}
              ${D(t)}
            </div>
          </div>
          <a href="${s(a)}" class="block space-y-1">
            <h3 class="font-serif text-lg font-bold leading-snug group-hover:text-accent transition-colors">${r}</h3>
            <p class="text-xs text-muted line-clamp-2">${d}</p>
          </a>
        </div>
        <a href="${s(a)}" class="flex items-center justify-between text-[11px] font-mono text-muted pt-2.5 border-t border-hairline">
          <span class="truncate pr-2">${o}</span>
          <span class="shrink-0 group-hover:text-accent">Buka →</span>
        </a>
      </div>`},f=()=>{C=B(),_();const t=n.querySelector('[data-action="toggle-starred-filter"]'),a=H(),r=a.filter(e=>C.has(N(e))).length;t&&(t.textContent=r?`★ Difavoritkan (${r})`:"★ Difavoritkan",t.className=w?"px-3 py-1.5 rounded-lg text-xs font-semibold border border-amberlab/70 bg-amberlab/15 text-amberlab cursor-pointer":"px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-amberlab hover:border-amberlab/50 cursor-pointer"),n.querySelectorAll("[data-grade]").forEach(e=>{const l=e;l.className=l.dataset.grade===x?"px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),n.querySelectorAll("[data-view]").forEach(e=>{const l=e;l.className=l.dataset.view===K?"px-3 py-1 rounded-md font-semibold bg-accent text-white":"px-3 py-1 rounded-md font-medium text-muted hover:text-ink"});const o=n.querySelector('[data-role="accordion-controls"]');o&&o.classList.remove("hidden");const d=a.filter(e=>!(x!=="all"&&e.gradeKey!==x||w&&!C.has(N(e))||L&&!`${e.title??""} ${e.topic??""} ${e.description??""} ${e.chapter.name} ${e.chapter.desc} ${e.grade??""}`.toLowerCase().includes(L))),h=n.querySelector('[data-role="catalog-stats"]');if(h){const e=d.filter(c=>String(c.format??"").toUpperCase()==="JSON").length,l=new Set(d.map(c=>c.chapter.id)).size;h.innerHTML=d.length?`<span><strong class="text-ink">${l}</strong> Bab</span><span><strong class="text-ink">${d.length}</strong> Materi</span><span><strong class="text-accent">${e}</strong> Interaktif</span>`:""}const p=n.querySelector('[data-role="catalog-notice"]');p&&(M==="fallback"?(p.className="px-4 py-3 rounded-xl border border-amberlab/40 bg-subtle flex flex-wrap items-center justify-between gap-3 text-xs",p.innerHTML=`
          <span class="text-ink">Server Google Apps Script sedang lambat atau belum terjangkau. Menampilkan daftar katalog cadangan.</span>
          <button type="button" data-action="reload-catalog" class="px-3 py-1 rounded-lg bg-accent text-white font-semibold shrink-0">Coba Muat Ulang</button>
        `):(p.className="hidden",p.innerHTML=""));const m=n.querySelector('[data-role="grid"]');if(!S.length){m.innerHTML=`
        <div class="p-6 rounded-xl border border-amberlab/40 bg-surface space-y-3 max-w-xl">
          <p class="font-serif text-lg font-bold text-ink">Katalog belum dapat dimuat dari server</p>
          <p class="text-sm text-muted leading-relaxed">Koneksi ke <span class="font-mono">script.google.com</span> terputus atau melewati batas waktu. Periksa koneksi internet Anda lalu coba muat ulang.</p>
          <button type="button" data-action="reload-catalog" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Muat Ulang Katalog</button>
        </div>`;return}if(!d.length){m.innerHTML='<p class="text-sm text-muted py-6">Tidak ada materi yang cocok dengan filter.</p>';return}const i=Y(d,j);if(!G&&i.length>0){G=!0;for(const e of i)b.add(e.gradeKey),e.chapters[0]&&g.add(e.chapters[0].chapter.id)}const $=!!L||w;if(K==="grid"){m.innerHTML=i.map(e=>{const l=e.chapters.flatMap(v=>v.items),c=$||x!=="all"||b.has(e.gradeKey);return`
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
                  <span class="font-mono tabular-nums text-xs text-muted">${e.chapters.length} bab · ${l.length} materi</span>
                  <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${c?"rotate-180":""}" aria-hidden="true">▾</span>
                </div>
              </button>
              ${c?`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                       ${l.map(V).join("")}
                     </div>`:""}
            </section>`}).join("");return}m.innerHTML=i.map(e=>{const l=e.chapters.reduce((u,y)=>u+y.items.length,0),c=e.chapters.reduce((u,y)=>u+y.items.filter(k=>String(k.format??"").toUpperCase()==="JSON").length,0),v=$||x!=="all"||b.has(e.gradeKey);return`
          <section class="space-y-3" data-grade-section="${s(e.gradeKey)}">
            <button
              type="button"
              data-grade-toggle="${s(e.gradeKey)}"
              aria-expanded="${v?"true":"false"}"
              class="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline text-left group hover:border-accent transition-colors"
            >
              <div class="flex items-baseline gap-2.5">
                <h2 class="font-serif text-2xl font-bold group-hover:text-accent transition-colors">${s(e.gradeLabel)}</h2>
                <span class="font-mono text-xs text-accent font-semibold">${s(e.phaseLabel)}</span>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <p class="font-mono tabular-nums text-xs text-muted">
                  ${e.chapters.length} bab · ${l} materi${c?` · ${c} interaktif`:""}
                  <span class="hidden sm:inline">${e.gradeKey==="umum"?" · Pengayaan & OSN":" · Mulai dari Bab 1"}</span>
                </p>
                <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${v?"rotate-180":""}" aria-hidden="true">▾</span>
              </div>
            </button>
            ${v?`<div class="space-y-2.5">
              ${e.chapters.map(u=>{const y=u.chapter.id,k=$||g.has(y),O=u.items.filter(Z=>String(Z.format??"").toUpperCase()==="JSON").length;return`
                    <article class="rounded-xl bg-surface border border-hairline overflow-hidden" data-chapter-card="${s(y)}">
                      <button
                        type="button"
                        data-chapter-toggle="${s(y)}"
                        aria-expanded="${k?"true":"false"}"
                        class="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-subtle/50 transition-colors"
                      >
                        <div class="min-w-0 space-y-0.5">
                          <div class="flex flex-wrap items-center gap-2">
                            <h3 class="font-serif text-lg sm:text-[19px] font-bold text-ink leading-snug">${s(u.chapter.name)}</h3>
                            ${O>0?`<span class="px-2 py-0.5 rounded status-ok font-mono text-[10px] font-semibold">${O} Interaktif</span>`:""}
                          </div>
                          <p class="text-xs text-muted line-clamp-1">${s(u.chapter.desc)}</p>
                        </div>
                        <div class="flex items-center gap-3 shrink-0">
                          <span class="font-mono tabular-nums text-[11px] text-muted">${u.items.length} materi</span>
                          <span class="font-mono text-xs text-accent w-5 text-center transition-transform ${k?"rotate-180":""}" aria-hidden="true">▾</span>
                        </div>
                      </button>
                      ${k?`<div class="border-t border-hairline px-2 sm:px-3 py-2 space-y-0.5 relative">
                               <div class="hidden sm:block absolute left-[2.25rem] top-5 bottom-5 w-px bg-hairline pointer-events-none" aria-hidden="true"></div>
                               ${u.items.map(R).join("")}
                             </div>`:""}
                    </article>`}).join("")}
            </div>`:""}
          </section>`}).join("")};n.addEventListener("click",t=>{var $;const a=t.target,r=a.closest("[data-share-url]");if(r!=null&&r.dataset.shareUrl){t.preventDefault(),t.stopPropagation();const e=r.dataset.shareUrl,l=r.dataset.shareTitle||"materi";Q(e).then(c=>{const v=r.innerHTML,u=r.className;r.textContent="✓ Tersalin",r.className="shrink-0 h-7 px-2.5 text-[11px] rounded-lg border border-accent/60 bg-accent/10 text-accent inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer",window.setTimeout(()=>{r.innerHTML=v,r.className=u},2e3),J(c?`Tautan langsung "${l}" tersalin.`:`Salin tautan "${l}" dari jendela yang muncul.`)});return}const o=a.closest("[data-star-toggle]");if(o!=null&&o.dataset.starToggle){t.preventDefault(),t.stopPropagation(),re(o.dataset.starToggle),f();return}const d=a.closest("[data-grade-toggle]");if(d!=null&&d.dataset.gradeToggle){const e=d.dataset.gradeToggle;b.has(e)?b.delete(e):b.add(e),f();return}const h=a.closest("[data-grade]");if(h!=null&&h.dataset.grade){if(x=h.dataset.grade,x!=="all"){b.add(x);const l=($=H().filter(c=>c.gradeKey===x)[0])==null?void 0:$.chapter.id;l&&g.add(l)}f();return}const p=a.closest("[data-view]");if((p==null?void 0:p.dataset.view)==="flow"||(p==null?void 0:p.dataset.view)==="grid"){K=p.dataset.view,f();return}const m=a.closest("[data-chapter-toggle]");if(m!=null&&m.dataset.chapterToggle){const e=m.dataset.chapterToggle;g.has(e)?g.delete(e):g.add(e),f();return}const i=a.closest("[data-action]");if((i==null?void 0:i.dataset.action)==="toggle-starred-filter"){w=!w,f();return}if((i==null?void 0:i.dataset.action)==="expand-all"){H().filter(e=>x==="all"||e.gradeKey===x).forEach(e=>{b.add(e.gradeKey),g.add(e.chapter.id)}),f();return}if((i==null?void 0:i.dataset.action)==="collapse-all"){g.clear(),b.clear(),f();return}if((i==null?void 0:i.dataset.action)==="reload-catalog"){const e=n.querySelector('[data-role="grid"]');e.innerHTML='<p class="text-sm text-muted">Memuat ulang katalog dari server...</p>',A();return}if(a.closest("#theme-toggle")){const e=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",e?"dark":"light")}catch{}}}),n.querySelector("#catalog-search").addEventListener("input",t=>{L=t.target.value.trim().toLowerCase(),f()});const A=async()=>{const[t,a]=await Promise.all([W((r,o)=>{S=r,M=o,f()}),X()]);S=t,t.length||(M="error"),j=a,T=(a==null?void 0:a.hidden)||{},f()};await A()}const z=document.getElementById("catalog-app");if(z){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}oe(z)}
