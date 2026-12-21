import{a as S,f as w}from"./gasApi-C0mrQnQl.js";function n(l){return String(l??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}async function $(l){let c=[],p={},d=null,i="all",u="";l.innerHTML=`
    <header class="border-b border-hairline bg-surface">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div>
          <span class="font-serif text-xl font-bold tracking-tight">PortalKimia</span>
          <span class="ml-2 font-mono text-[11px] text-muted hidden sm:inline">Media Pembelajaran SMA</span>
        </div>
        <div class="flex items-center gap-2 text-xs">
          <a href="./LaboratoriumVirtual.html" class="px-3 py-1.5 rounded-lg border border-hairline hover:border-accent">Lab Virtual</a>
          <a href="./Guru.html" class="px-3 py-1.5 rounded-lg border border-hairline hover:border-accent">Ruang Guru</a>
          <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-muted hover:text-ink">Tema</button>
        </div>
      </div>
    </header>
    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div class="max-w-2xl space-y-2">
        <h1 class="font-serif text-3xl sm:text-4xl font-bold leading-tight">Buku Sains Interaktif Kimia SMA</h1>
        <p class="text-sm sm:text-[15px] text-muted leading-relaxed">Pilih materi sesuai kelas untuk belajar mandiri melalui fenomena nyata, diagram interaktif, contoh soal terbimbing, LKPD, dan evaluasi.</p>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
        <div class="flex flex-wrap gap-1.5">
          ${[["all","Semua Kelas"],["10","Kelas 10 · E"],["11","Kelas 11 · F"],["12","Kelas 12 · F"]].map(([t,s])=>`<button type="button" data-grade="${t}" class="px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface">${s}</button>`).join("")}
        </div>
        <input id="catalog-search" type="search" placeholder="Cari judul atau topik..." class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-hairline bg-surface text-sm" />
      </div>
      <div data-role="grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <p class="text-sm text-muted">Memuat katalog materi...</p>
      </div>
    </main>
  `;const o=()=>{l.querySelectorAll("[data-grade]").forEach(e=>{const r=e;r.className=r.dataset.grade===i?"px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"});const t=c.filter(e=>!(p[e.id]||e.mediaId&&p[e.mediaId]||d&&!d.has(e.id)&&!(e.mediaId&&d.has(e.mediaId))||i!=="all"&&!String(e.grade??"").includes(i)||u&&!`${e.title??""} ${e.topic??""} ${e.description??""}`.toLowerCase().includes(u))),s=l.querySelector('[data-role="grid"]');if(!t.length){s.innerHTML='<p class="text-sm text-muted col-span-full">Tidak ada materi yang cocok dengan filter.</p>';return}s.innerHTML=t.map(e=>{const r=String(e.format??"").toUpperCase()==="JSON",g=String(e.url??"").match(/\/file\/d\/([a-zA-Z0-9_-]+)/),f=g?g[1]:e.id,h=`./reader.html?id=${encodeURIComponent(f)}&title=${encodeURIComponent(e.title??"")}`,b=n(e.grade??""),y=n(e.title??""),v=n(e.topic??""),k=n(e.description||e.topic||"");return`
          <a href="${n(h)}" class="group block p-5 rounded-xl bg-surface border border-hairline hover:border-accent transition-colors space-y-3">
            <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
              <span class="text-muted">${b}</span>
              <span class="px-2 py-0.5 rounded ${r?"status-ok":"bg-subtle text-muted"}">${r?"Interaktif Visual":"Edisi Klasik"}</span>
            </div>
            <div class="space-y-1">
              <h2 class="font-serif text-xl font-bold leading-snug group-hover:text-accent transition-colors">${y}</h2>
              <p class="text-xs text-muted line-clamp-2">${k}</p>
            </div>
            <p class="text-[11px] font-mono text-muted pt-2 border-t border-hairline">${v}</p>
          </a>`}).join("")};l.addEventListener("click",t=>{const s=t.target,e=s.closest("[data-grade]");if(e!=null&&e.dataset.grade)i=e.dataset.grade,o();else if(s.closest("#theme-toggle")){const r=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",r?"dark":"light")}catch{}}}),l.querySelector("#catalog-search").addEventListener("input",t=>{u=t.target.value.trim().toLowerCase(),o()});const[x,a]=await Promise.all([S(t=>{c=t,o()}),w()]);c=x,p=(a==null?void 0:a.hidden)||{},Array.isArray(a==null?void 0:a.learningOrder)&&a.learningOrder.length>0&&(d=new Set(a.learningOrder)),o()}const m=document.getElementById("catalog-app");if(m){try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}$(m)}
