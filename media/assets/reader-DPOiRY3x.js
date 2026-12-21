import{L as K,G as O,b as ne}from"./gasApi-C0mrQnQl.js";const se=/(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;function Y(e){const t=String(e||"").trim();if(!t||/^javascript:/i.test(t)||/^data:/i.test(t))return null;const r=t.match(se);if(r&&r[1])return K+r[1];const a=t.replace(new RegExp(`^(${le(K)})+`,"i"),"").replace(/^\.?\//,"");return/^https?:\/\//i.test(a)?a:/^[A-Za-z0-9_-]+\.html$/i.test(a)?K+a:null}function re(e){return String(e||"").replace(/href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,(t,r,a)=>{const n=Y(a);return n?`href=${r}${n}${r}`:t})}function le(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const D="pk_draft_fields_",W=2e4,ie=12e3;function oe(){const e=new Uint8Array(24);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function j(e){const t=document.getElementById(e);return((t==null?void 0:t.value)||"").trim()}function V(e){const t=document.createElement("div");return t.innerHTML=String(e||""),(t.textContent||"").trim()}function ce(e){try{const t={};document.querySelectorAll("input[id], textarea[id], select[id]").forEach(r=>{const a=r;/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(a.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(a.id)||a.value&&(t[a.id]=a.value)}),localStorage.setItem(D+e,JSON.stringify(t))}catch{}}function de(e){try{const t=localStorage.getItem(D+e);if(!t)return;const r=JSON.parse(t);Object.entries(r).forEach(([a,n])=>{const o=document.getElementById(a);o&&!o.value&&typeof n=="string"&&(o.value=n)})}catch{}}function ue(e){try{localStorage.removeItem(D+e)}catch{}}function pe(e,t,r,a,n){const o={nama:j("student-name")||j("pk-student-name")||(n==null?void 0:n.name)||"",kelas:j("student-class")||(n==null?void 0:n.className)||j("pk-class-code")||"",nis:j("student-nis")||j("student-no")||(n==null?void 0:n.nis)||"",tanggal:j("student-date")};if(!o.nama||!o.kelas)throw new Error("Isi nama lengkap dan kelas sebelum mengirim.");const l={kuis:[],esai:{},lks:{},refleksi:{},isianLain:{}};let i=0;a.forEach((u,m)=>{const p=r[m]??null,f=p!==null&&p===u.answer;f&&i++,l.kuis.push({nomor:m+1,pertanyaan:V(u.q),pilihan:p,jawaban:p===null?"":V(u.options[p]||""),benar:f})}),document.querySelectorAll("input[id], textarea[id], select[id]").forEach(u=>{const m=u;if(/^(password|file|hidden|button|submit|reset)$/i.test(m.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(m.id))return;const p=m.id.replace(/^mob-/,""),f=/^(checkbox|radio)$/.test(m.type)?m.checked?m.value:"":m.value,g=/essay|esai/i.test(p)?l.esai:/^(obs-|lks-|lkpd-)/.test(p)?l.lks:/reflec|refleksi|^ref-/.test(p)?l.refleksi:l.isianLain;(!(p in g)||f!=="")&&(g[p]=f)});const d=a.length?Math.round(i/a.length*100):0,x=[t,`${o.nama} | ${o.kelas}`,`Nilai kuis: ${d}`,...["esai","lks","isianLain","refleksi"].map(u=>`${u.toUpperCase()}
`+Object.entries(l[u]).map(([m,p])=>`${m}: ${p}`).join(`
`))].join(`

`);return{schemaVersion:3,mediaVersion:"submission-v3-final",mediaId:e,materi:t,siswa:o,nilai:{skorKuis:d,benar:i,total:a.length},jawaban:l,laporanTeks:x}}async function J(e){const t=new TextEncoder().encode(e),r=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(r),a=>a.toString(16).padStart(2,"0")).join("").slice(0,48)}async function me(e,t,r){const a=t.trim().toUpperCase(),n=await fetch(O,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(W),body:JSON.stringify({action:"studentAccess",mediaId:e,classCode:a,studentAccessCode:a,studentName:r})});if(!n.ok)throw new Error(`HTTP ${n.status}`);return n.json()}function be(e,t){return new Promise((r,a)=>{const n="pkReceipt_"+oe(),o=window,l=document.createElement("script"),i=()=>{clearTimeout(d),l.remove(),delete o[n]},d=setTimeout(()=>{i(),a(new Error("Konfirmasi server belum diterima."))},ie);o[n]=x=>{i(),r(x)},l.onerror=()=>{i(),a(new Error("Konfirmasi server belum dapat diakses."))},l.src=`${O}?action=submissionStatus&submissionId=${encodeURIComponent(e)}&receiptToken=${encodeURIComponent(t)}&callback=${n}`,document.head.appendChild(l)})}async function xe(e){let t;try{t=await fetch(O,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(W),body:JSON.stringify(e)})}catch(r){try{const a=await be(e.submissionId,e.receiptToken);if((a==null?void 0:a.success)===!0&&a.stored===!0&&a.submissionId===e.submissionId)return{success:!0,stored:!0,submissionId:a.submissionId}}catch{}throw r}if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}function M(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ge(e){const t=e.trim();return t&&(/^(https?:\/\/|data:image\/|\.{0,2}\/)/i.test(t)||!/^[a-z][a-z0-9+.-]*:/i.test(t))?M(t):""}function Z(e){const t=Number(e);return Number.isFinite(t)?Math.min(100,Math.max(0,t)):50}function fe(e,t){const r=ge(String(e.src||"")),a=String(e.alt||"Ilustrasi fenomena kimia"),n=M(a),o=e.credit?String(e.credit):"",l=Array.isArray(e.hotspots)?e.hotspots:[];t.innerHTML=`
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${r}" alt="${n}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${l.map((x,u)=>`
          <button type="button" data-hotspot="${M(String(x.id))}"
            style="left:${Z(x.x)}%;top:${Z(x.y)}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${M(String(x.label))}">${u+1}</button>`).join("")}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${l.length?`Klik nomor 1–${l.length} pada gambar untuk melihat penjelasan molekulernya.`:n}
      </div>
      ${o?`<p class="text-[11px] font-mono text-muted">${M(o)}</p>`:""}
    </div>
  `;const i=t.querySelector('[data-role="hotspot-panel"]'),d=x=>{const u=x.target.closest("button[data-hotspot]");if(!u)return;const m=l.find(p=>String(p.id)===u.dataset.hotspot);m&&(i.innerHTML=`<strong class="text-ink font-semibold">${M(String(m.label))}:</strong> ${M(String(m.penjelasan))}`)};return t.addEventListener("click",d),()=>t.removeEventListener("click",d)}function he(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ve(e,t){const r=String(e.labelSolvent||"Pelarut (H₂O)"),a=String(e.labelSolute||"Zat Terlarut"),n=Number(e.maxSolute??24),o=Number.isFinite(n)&&n>=0?Math.round(n):24,l=Number(e.defaultSolute??8);let i=Number.isFinite(l)?Math.min(o,Math.max(0,Math.round(l))):0;const d=()=>{const m=[];for(let g=0;g<28;g++){const k=24+g*53%352,A=24+g*37%152;m.push(`<circle cx="${k}" cy="${A}" r="5" fill="#94A3B8" opacity="0.65" />`)}for(let g=0;g<i;g++){const k=30+(g*67+19)%340,A=28+(g*43+13)%144;m.push(`<circle cx="${k}" cy="${A}" r="6.5" fill="var(--accent-primary)" />`)}const p=t.querySelector('[data-role="scene"]'),f=t.querySelector('[data-role="readout"]');p.innerHTML=m.join(""),f.textContent=`Jumlah ${a}: ${i} partikel · Rasio terhadap ${r}: ${(i/28).toFixed(2)}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${he(a)}</label>
        <input type="range" min="0" max="${o}" value="${i}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const x=t.querySelector('input[type="range"]'),u=()=>{i=Number(x.value),d()};return x.addEventListener("input",u),d(),()=>x.removeEventListener("input",u)}const P=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"],ye={3:{color:"#B91C1C",label:"Merah karmin",wavelength:"~671 nm"},5:{color:"#15803D",label:"Hijau terang",wavelength:"~546 nm"},11:{color:"#D97706",label:"Kuning keemasan",wavelength:"~589 nm"},19:{color:"#6D28D9",label:"Ungu pucat",wavelength:"~404 / 766 nm"},20:{color:"#C2410C",label:"Merah bata",wavelength:"~622 nm"}};function ke(e){const t=[2,8,8,2],r=[];let a=e;for(let n=0;n<t.length&&a>0;n++){const o=Math.min(a,t[n]);r.push(o),a-=o}return r}function $e(e,t){const r=Number(e.defaultZ??11);let a=Number.isFinite(r)?Math.min(20,Math.max(1,Math.round(r))):11;const n=!!e.showFlameTest,o=()=>{const d=ke(a),x=t.querySelector('[data-role="bohr-svg"]'),u=d.map((p,f)=>{const g=34+f*24,k=Array.from({length:p},(A,H)=>{const I=2*Math.PI*H/p-Math.PI/2;return`<circle cx="${140+g*Math.cos(I)}" cy="${130+g*Math.sin(I)}" r="4.5" fill="var(--accent-primary)" />`}).join("");return`<circle cx="140" cy="130" r="${g}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" />${k}`}).join("");x.innerHTML=`${u}<circle cx="140" cy="130" r="14" fill="var(--accent-amber)" /><text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11" font-family="JetBrains Mono" font-weight="700">${P[a]||"X"}</text>`;const m=t.querySelector('[data-role="bohr-info"]');if(m.textContent=`Z = ${a} (${P[a]||"Unsur"}) · Kulit (K,L,M,N): ${d.join(", ")} · Elektron valensi: ${d[d.length-1]}`,n){const p=t.querySelector('[data-role="flame-bar"]'),f=t.querySelector('[data-role="flame-swatch"]'),g=t.querySelector('[data-role="flame-text"]'),k=ye[a];k?(p.classList.remove("opacity-70"),f.style.backgroundColor=k.color,g.textContent=`Uji nyala ${P[a]}: ${k.label} (${k.wavelength})`):(p.classList.add("opacity-70"),f.style.backgroundColor="var(--border-hairline)",g.textContent=`Uji nyala ${P[a]}: Tidak menunjukkan warna khas dominan pada spektrum tampak`)}};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="bohr-svg" viewBox="0 0 280 260" class="w-full max-w-[300px] mx-auto block rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink">Nomor Atom (Z)</span>
        <input type="range" min="1" max="20" value="${a}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="bohr-info" class="font-mono tabular-nums text-xs text-muted text-center"></p>
      ${n?`<div data-role="flame-bar" class="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-hairline bg-surface text-xs">
               <span data-role="flame-swatch" class="w-5 h-5 rounded border border-hairline shrink-0"></span>
               <span data-role="flame-text" class="font-mono tabular-nums text-ink"></span>
             </div>`:""}
    </div>
  `;const l=t.querySelector('input[type="range"]'),i=()=>{a=Number(l.value),o()};return l.addEventListener("input",i),o(),()=>l.removeEventListener("input",i)}const _={linear:{label:"Linear (AX₂)",angle:"180°",example:"CO₂",bonds:[[70,100],[210,100]]},trigonal:{label:"Trigonal Planar (AX₃)",angle:"120°",example:"BF₃",bonds:[[140,35],[80,145],[200,145]]},tetrahedral:{label:"Tetrahedral (AX₄)",angle:"109,5°",example:"CH₄",bonds:[[140,35],[75,140],[205,140],[140,165]]},bent:{label:"Bengkok / V (AX₂E₂)",angle:"104,5°",example:"H₂O",bonds:[[85,145],[195,145]]}};function we(e,t){const r=String(e.defaultShape||"tetrahedral");t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(_).map(([o,l])=>`<button type="button" data-shape="${o}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${l.example}</button>`).join("")}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const a=o=>{const l=_[o]||_.tetrahedral,i=t.querySelector('[data-role="vsepr-svg"]');i.innerHTML=l.bonds.map(([d,x])=>`<line x1="140" y1="100" x2="${d}" y2="${x}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${d}" cy="${x}" r="12" fill="var(--accent-primary)" />`).join("")+'<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />',t.querySelector('[data-role="vsepr-info"]').textContent=`${l.label} · Sudut ikatan: ${l.angle} · Contoh: ${l.example}`},n=o=>{const l=o.target.closest("button[data-shape]");l!=null&&l.dataset.shape&&a(l.dataset.shape)};return t.addEventListener("click",n),a(r),()=>t.removeEventListener("click",n)}function Se(e,t){const r=Number(e.deltaH??-57.2),a=Number.isFinite(r)?r:-57.2,n=Number(e.ea??80),o=Number.isFinite(n)?n:80,l=Number(e.eaCatalyst??45),i=Number.isFinite(l)?l:45;let d=!1;const x=()=>{const p=a<0?90:145,f=a<0?150:90,g=Math.max(20,p-(d?i:o)*.7),k=t.querySelector('[data-role="energy-svg"]');k.innerHTML=`
      <line x1="36" y1="18" x2="36" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="36" y1="178" x2="375" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <path d="M 50 ${p} L 120 ${p} Q 200 ${g} 280 ${f} L 360 ${f}" fill="none" stroke="var(--accent-primary)" stroke-width="3" />
      <text x="54" y="${p-8}" font-size="11" fill="var(--ink-primary)">Reaktan</text>
      <text x="292" y="${f-8}" font-size="11" fill="var(--ink-primary)">Produk</text>
      <text x="200" y="${Math.max(14,g+4)}" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-amber)">Eₐ = ${d?i:o} kJ/mol</text>
    `,t.querySelector('[data-role="energy-info"]').textContent=`${a<0?"Reaksi Eksoterm":"Reaksi Endoterm"} · ΔH = ${a} kJ/mol · Lintasan: ${d?"dengan katalis":"tanpa katalis"}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 195" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="accent-[#0F5C59]" /> Tambahkan katalis (menurunkan Eₐ)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const u=t.querySelector('input[type="checkbox"]'),m=()=>{d=u.checked,x()};return u.addEventListener("change",m),x(),()=>u.removeEventListener("change",m)}function Le(e){return e<=2?"#DC2626":e<=4?"#EA580C":e<=6?"#CA8A04":e<8?"#16A34A":e<=10?"#0284C7":"#1E3A8A"}function Ce(e,t){const r=Number(e.defaultPh??7);let a=Number.isFinite(r)?Math.min(14,Math.max(0,r)):7;const n=()=>{const i=Math.pow(10,-a),d=Math.pow(10,-(14-a)),x=a<7?"Asam":a>7?"Basa":"Netral",u=t.querySelector('[data-role="ph-swatch"]');u.style.backgroundColor=Le(a),u.textContent=`pH ${a.toFixed(1)} · ${x}`,t.querySelector('[data-role="ph-info"]').textContent=`[H⁺] = ${i.toExponential(2)} M · [OH⁻] = ${d.toExponential(2)} M · pOH = ${(14-a).toFixed(1)}`};t.innerHTML=`
    <div class="space-y-3">
      <div data-role="ph-swatch" class="h-16 rounded-xl flex items-center justify-center text-white font-mono tabular-nums font-bold text-lg"></div>
      <input type="range" min="0" max="14" step="0.5" value="${a}" class="w-full accent-[#0F5C59]" />
      <p data-role="ph-info" class="font-mono tabular-nums text-xs text-muted text-center"></p>
    </div>
  `;const o=t.querySelector('input[type="range"]'),l=()=>{a=Number(o.value),n()};return o.addEventListener("input",l),n(),()=>o.removeEventListener("input",l)}function Ee(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Me(e,t){const r=String(e.reaction||"2 NO₂(g) ⇌ N₂O₄(g)"),a=Number(e.deltaH??-57.2),n=Number.isFinite(a)?a:-57.2;let o=300,l=1;const i=()=>{const p=n<0?(300-o)*.25:(o-300)*.25,f=(l-1)*10,g=Math.min(92,Math.max(8,Math.round(50+p+f))),k=100-g;t.querySelector('[data-role="bar-r"]').style.width=`${k}%`,t.querySelector('[data-role="bar-p"]').style.width=`${g}%`,t.querySelector('[data-role="eq-info"]').textContent=`T = ${o} K · P = ${l} atm · Reaktan ${k}% : Produk ${g}%`};t.innerHTML=`
    <div class="space-y-3">
      <p class="font-mono text-xs font-semibold text-ink">${Ee(r)} (ΔH = ${n} kJ/mol)</p>
      <div class="space-y-2 text-xs">
        <div>
          <span class="text-muted">Reaktan</span>
          <div class="h-4 rounded bg-subtle overflow-hidden"><div data-role="bar-r" class="h-full bg-amberlab transition-all"></div></div>
        </div>
        <div>
          <span class="text-muted">Produk</span>
          <div class="h-4 rounded bg-subtle overflow-hidden"><div data-role="bar-p" class="h-full bg-accent transition-all"></div></div>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1"><span class="text-muted">Suhu (K)</span><input data-role="temp" type="range" min="250" max="450" value="300" class="w-full accent-[#0F5C59]" /></label>
        <label class="space-y-1"><span class="text-muted">Tekanan (atm)</span><input data-role="press" type="range" min="1" max="5" step="0.5" value="1" class="w-full accent-[#0F5C59]" /></label>
      </div>
      <p data-role="eq-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const d=t.querySelector('[data-role="temp"]'),x=t.querySelector('[data-role="press"]'),u=()=>{o=Number(d.value),i()},m=()=>{l=Number(x.value),i()};return d.addEventListener("input",u),x.addEventListener("input",m),i(),()=>{d.removeEventListener("input",u),x.removeEventListener("input",m)}}function X(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Te(e,t){const r=String(e.anode||"Zn"),a=String(e.cathode||"Cu"),n=Number(e.eCell??1.1),o=Number.isFinite(n)?n:1.1,l=X(r),i=X(a);return t.innerHTML=`
    <div class="space-y-3">
      <svg viewBox="0 0 380 180" class="w-full rounded-xl border border-hairline bg-surface">
        <rect x="30" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="240" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="65" y="40" width="22" height="95" rx="3" fill="var(--ink-secondary)" />
        <rect x="293" y="40" width="22" height="95" rx="3" fill="var(--accent-amber)" />
        <path d="M 76 40 L 76 20 L 304 20 L 304 40" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" />
        <path d="M 115 95 L 115 55 L 265 55 L 265 95" fill="none" stroke="#64748B" stroke-width="10" stroke-linecap="round" />
        <text x="190" y="15" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-primary)">e⁻ → (${o.toFixed(2)} V)</text>
        <text x="76" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Anoda (−): ${l}</text>
        <text x="304" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Katoda (+): ${i}</text>
      </svg>
      <p class="font-mono tabular-nums text-xs text-muted text-center">Oksidasi di anoda (${l}) · Reduksi di katoda (${i}) · E°sel = +${o.toFixed(2)} V</p>
    </div>
  `,()=>{}}const je={phenomenonFigure:fe,particleScene:ve,atomOrbitalDiagram:$e,moleculeVseprView:we,energyProfileChart:Se,phTitrationPlot:Ce,reactionEquilibriumSim:Me,electrochemCell:Te};function G(e,t){const r=je[e.tipe];if(!r)return t.textContent=e.caption||"Visual tidak tersedia.",()=>{};const a=document.createElement("div");a.className="space-y-2";const n=document.createElement("div"),o=document.createElement("p");return o.className="text-xs text-muted leading-relaxed",o.textContent=e.caption,a.append(n,o),t.replaceChildren(a),r(e.config||{},n)}const F=["Fenomena","Konsep","Contoh Soal","Praktikum & LKPD","Latihan Mandiri","Evaluasi & Kirim"],Ae="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function c(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function qe(e,t){let r=0,a=0,n=null;const o=`pk_quiz_draft_${e.id}`,l=e.evaluasi.map(()=>null);let i=null;t.innerHTML=`
    <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div class="min-w-0">
          <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Katalog</a>
          <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${c(e.meta.judul)}</h1>
        </div>
        <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
      </div>
      <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto" aria-label="Tahapan pembelajaran">
        ${F.map((s,b)=>`
          <button type="button" data-stage-btn="${b}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
            <span class="font-mono tabular-nums mr-1.5">0${b+1}</span>${c(s)}
          </button>`).join("")}
      </nav>
    </header>
    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <section data-stage-panel="0" class="space-y-6"></section>
      <section data-stage-panel="1" class="hidden"></section>
      <section data-stage-panel="2" class="hidden space-y-6"></section>
      <section data-stage-panel="3" class="hidden space-y-6"></section>
      <section data-stage-panel="4" class="hidden space-y-5"></section>
      <section data-stage-panel="5" class="hidden space-y-6"></section>
      <div class="mt-10 pt-5 border-t border-hairline flex items-center justify-between">
        <button type="button" data-nav="prev" class="px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium disabled:opacity-40">Sebelumnya</button>
        <span data-role="stage-indicator" class="font-mono tabular-nums text-xs text-muted"></span>
        <button type="button" data-nav="next" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium disabled:opacity-40">Lanjut</button>
      </div>
    </main>
  `;const d=t.querySelector('[data-stage-panel="0"]');d.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono tabular-nums text-xs uppercase tracking-wider text-accent">Kelas ${c(e.meta.kelas)} &middot; Fase ${c(e.meta.fase)} &middot; ${e.meta.estimasiMenit} menit</p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${c(e.fenomena.pertanyaanPemantik)}</h2>
        ${e.fenomena.narasi.map(s=>`<p class="text-[15px] leading-relaxed text-ink/90">${c(s)}</p>`).join("")}
        ${e.fenomena.integrasiIslam?`<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${c(e.fenomena.integrasiIslam.arab)}</p>
                <p class="text-xs italic text-muted">${c(e.fenomena.integrasiIslam.arti)} (${c(e.fenomena.integrasiIslam.sumber)})</p>
              </blockquote>`:""}
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
  `;const x=d.querySelector('[data-role="phenomenon-slot"]');G({tipe:"phenomenonFigure",config:e.fenomena.gambar,caption:e.fenomena.gambar.caption},x);const u=t.querySelector('[data-stage-panel="1"]'),m=()=>{var v;n&&(n(),n=null);const s=e.langkahKonsep[a];if(!s){u.innerHTML='<p class="text-sm text-muted">Belum ada langkah konsep untuk materi ini.</p>';return}u.innerHTML=`
      <div class="mb-4 flex items-center justify-between gap-2">
        <p class="font-mono tabular-nums text-xs text-muted">Langkah Konsep ${a+1} / ${e.langkahKonsep.length}</p>
        <div class="flex gap-1.5">
          ${e.langkahKonsep.map((h,$)=>`<button type="button" data-concept-btn="${$}" class="w-7 h-7 rounded border text-xs font-mono tabular-nums ${$===a?"bg-accent text-white border-accent":"border-hairline bg-surface text-muted"}">${$+1}</button>`).join("")}
        </div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-5 space-y-4 order-2 lg:order-1">
          <h2 class="font-serif text-2xl font-bold leading-snug">${c(s.judul)}</h2>
          ${s.paragraf.map(h=>`<p class="text-[15px] leading-relaxed text-ink/90">${c(h)}</p>`).join("")}
          ${(v=s.poinKunci)!=null&&v.length?`<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${s.poinKunci.map(h=>`<li>${c(h)}</li>`).join("")}</ul>`:""}
          ${s.miskonsepsi?`<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
                  <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
                  <p class="text-xs text-muted line-through">${c(s.miskonsepsi.salah)}</p>
                  <p class="text-sm font-semibold text-ink">${c(s.miskonsepsi.benar)}</p>
                  <p class="text-xs text-muted">${c(s.miskonsepsi.alasan)}</p>
                </div>`:""}
          ${s.cekPaham?`<div class="pt-3 border-t border-hairline text-xs space-y-1">
                  <p class="font-semibold text-ink">Cek Pikiran: ${c(s.cekPaham.pertanyaan)}</p>
                  <p class="text-muted">${c(s.cekPaham.petunjuk)}</p>
                </div>`:""}
        </div>
        <div class="lg:col-span-7 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>
      </div>
    `;const b=u.querySelector('[data-role="concept-visual"]');n=G(s.visual,b)};m();const p=t.querySelector('[data-stage-panel="2"]');p.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap. Buka tiap tahap setelah Anda mencoba menalar terlebih dahulu.</p>
    </div>
    ${e.contohSoal.map((s,b)=>`
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <p class="font-mono tabular-nums text-xs text-accent">Contoh ${b+1} &middot; ${c(s.judul)}</p>
        <p class="text-[15px] leading-relaxed font-medium">${c(s.soal)}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2 text-sm">
            <p><strong class="text-ink">Diketahui:</strong> ${s.diketahui.map(c).join("; ")}</p>
            <p><strong class="text-ink">Strategi:</strong> ${c(s.strategi)}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs">${s.langkahPenyelesaian.map(v=>`<li>${c(v)}</li>`).join("")}</ol>
            <p class="pt-2 font-semibold text-accent font-mono">Jawaban Akhir: ${c(s.jawabanAkhir)}</p>
          </div>
        </details>
      </article>`).join("")}
  `;const f=e.praktikum.labFile?Y(e.praktikum.labFile):null,g=t.querySelector('[data-stage-panel="3"]');g.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
      <p class="text-sm text-muted">${c(e.praktikum.petunjuk)}</p>
    </div>
    ${f?`<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="font-semibold text-sm">${c(e.praktikum.judulLab||"Laboratorium Virtual Terkait")}</p>
              <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
            </div>
            <div class="flex gap-2">
              <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
              <a data-role="lab-link" href="${c(f)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
            </div>
            <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
              <iframe data-role="inline-lab-frame" title="${c(e.praktikum.judulLab||"Simulasi Laboratorium Virtual")}" sandbox="${Ae}" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
            </div>
          </div>`:""}
    <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
      <table class="w-full text-left text-xs">
        <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
          <tr>${e.praktikum.tabelLkpd.kolom.map(s=>`<th class="p-3">${c(s)}</th>`).join("")}</tr>
        </thead>
        <tbody class="divide-y divide-hairline">
          ${e.praktikum.tabelLkpd.baris.map((s,b)=>`
            <tr>
              <td class="p-3 font-medium text-ink">${c(s.label)}${s.sublabel?`<div class="text-[11px] text-muted">${c(s.sublabel)}</div>`:""}</td>
              ${Array.from({length:s.jumlahInput},(v,h)=>`<td class="p-2"><input type="text" id="lkpd-obs-r${b+1}-c${h+1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <div class="space-y-4">
      ${e.praktikum.esaiAnalisis.map(s=>`
        <div class="space-y-1.5">
          <label for="${c(s.id)}" class="block text-sm font-semibold">${c(s.pertanyaan)}</label>
          <textarea id="${c(s.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${c(s.placeholder)}"></textarea>
        </div>`).join("")}
    </div>
  `;const k=t.querySelector('[data-stage-panel="4"]');k.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Latihan Soal Mandiri</h2>
      <p class="text-sm text-muted">Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.</p>
    </div>
    ${e.latihanMandiri.map((s,b)=>`
      <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
        <div class="flex items-center justify-between text-xs">
          <span class="font-mono tabular-nums text-accent font-semibold">Latihan ${b+1}</span>
          <span class="text-muted">${c(s.kategori)}</span>
        </div>
        <label for="${c(s.id)}" class="block text-[15px] leading-relaxed">${c(s.soal)}</label>
        <textarea id="${c(s.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan langkah penyelesaian dan alasan ilmiah Anda..."></textarea>
      </div>`).join("")}
  `;const A=t.querySelector('[data-stage-panel="5"]');A.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-serif text-2xl font-bold">Evaluasi &amp; Pengumpulan Final</h2>
        <p class="text-sm text-muted">Kunci jawaban dan skor tidak ditampilkan saat pengerjaan.</p>
      </div>
      <span data-role="quiz-progress" class="font-mono tabular-nums text-xs px-3 py-1.5 rounded-full bg-subtle border border-hairline">Terjawab: 0 / ${e.evaluasi.length}</span>
    </div>
    <div class="space-y-4">
      ${e.evaluasi.map((s,b)=>`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <p class="text-[15px] font-medium"><span class="font-mono tabular-nums text-accent mr-2">${b+1}.</span>${c(s.q)}</p>
          <div class="grid grid-cols-1 gap-2">
            ${s.options.map((v,h)=>`
              <button type="button" data-quiz-opt="${b}-${h}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65+h)}.</span>${c(v)}
              </button>`).join("")}
          </div>
        </div>`).join("")}
    </div>
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${e.refleksi.map(s=>`
        <div class="space-y-1">
          <label for="${c(s.id)}" class="block text-sm font-medium">${c(s.pertanyaan)}</label>
          <textarea id="${c(s.id)}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
        </div>`).join("")}
    </div>
    <div class="p-5 rounded-xl bg-surface border border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Verifikasi &amp; Kirim ke Database Guru</h3>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <input id="pk-class-code" placeholder="Kode Kelas" class="px-3 py-2 rounded-lg border border-hairline bg-canvas font-mono uppercase" />
        <input id="pk-student-name" placeholder="Nama Lengkap" class="px-3 py-2 rounded-lg border border-hairline bg-canvas" />
        <button type="button" id="pk-check" class="px-4 py-2 rounded-lg border border-accent text-accent font-semibold hover:bg-accent hover:text-white transition-colors">Periksa Tugas</button>
      </div>
      <div class="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm" data-role="verified-fields">
        <input id="student-name" readonly class="px-3 py-2 rounded-lg border border-hairline bg-subtle" />
        <input id="student-class" readonly class="px-3 py-2 rounded-lg border border-hairline bg-subtle" />
        <input id="student-nis" readonly class="px-3 py-2 rounded-lg border border-hairline bg-subtle" />
      </div>
      <button type="button" id="btn-submit-db" disabled class="px-5 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold disabled:opacity-40">Kirim Jawaban Final</button>
      <p id="portal-submission-status" role="status" class="text-xs font-medium text-muted"></p>
    </div>
  `;const H=()=>{e.evaluasi.forEach((v,h)=>{const $=l[h];t.querySelectorAll(`[data-quiz-opt^="${h}-"]`).forEach(B=>{const T=B,q=$!==null&&T.dataset.quizOpt===`${h}-${$}`;T.className=q?"text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold":"text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent"})});const s=l.filter(v=>v!==null).length,b=t.querySelector('[data-role="quiz-progress"]');b&&(b.textContent=`Terjawab: ${s} / ${e.evaluasi.length}`)},I=()=>{try{localStorage.setItem(o,JSON.stringify(l))}catch{}},ee=()=>{try{const s=localStorage.getItem(o);if(!s)return;const b=JSON.parse(s);if(!Array.isArray(b))return;e.evaluasi.forEach((v,h)=>{const $=b[h];typeof $=="number"&&Number.isInteger($)&&$>=0&&$<v.options.length&&(l[h]=$)})}catch{}},te=()=>{try{localStorage.removeItem(o)}catch{}};de(e.id),ee(),H();const R=()=>{t.querySelectorAll("[data-stage-panel]").forEach((v,h)=>{v.classList.toggle("hidden",h!==r)}),t.querySelectorAll("[data-stage-btn]").forEach((v,h)=>{v.className=h===r?"shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),t.querySelector('[data-role="stage-indicator"]').textContent=`Tahap ${r+1} / ${F.length}`;const s=t.querySelector('[data-nav="prev"]'),b=t.querySelector('[data-nav="next"]');s&&(s.disabled=r===0),b&&(b.disabled=r===F.length-1)};t.addEventListener("input",()=>ce(e.id)),t.addEventListener("click",async s=>{const b=s.target,v=b.closest("[data-stage-btn]");if(v){r=Number(v.dataset.stageBtn),R();return}const h=b.closest("[data-concept-btn]");if(h){a=Number(h.dataset.conceptBtn),m();return}const $=b.closest("[data-nav]");if($){$.dataset.nav==="prev"&&r>0&&r--,$.dataset.nav==="next"&&r<F.length-1&&r++,R();return}if(b.closest('[data-role="toggle-lab"]')&&f){const w=t.querySelector('[data-role="inline-lab-wrap"]'),S=t.querySelector('[data-role="inline-lab-frame"]'),C=w.classList.contains("hidden");w.classList.toggle("hidden",!C),C&&!S.src&&(S.src=f);return}const B=b.closest("[data-quiz-opt]");if(B){const[w,S]=String(B.dataset.quizOpt).split("-").map(Number);l[w]=S,I(),H();return}if(b.closest("#theme-toggle")){const w=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",w?"dark":"light")}catch{}return}const T=b.closest("#pk-check");if(T){if(T.disabled)return;const w=t.querySelector("#portal-submission-status"),S=t.querySelector("#pk-class-code").value.trim(),C=t.querySelector("#pk-student-name").value.trim(),L=t.querySelector('[data-role="verified-fields"]'),E=t.querySelector("#btn-submit-db");if(!S||!C){i=null,L==null||L.classList.add("hidden"),E.disabled=!0,w.textContent="Isi kode kelas dan nama lengkap terlebih dahulu.";return}T.disabled=!0,w.textContent="Memeriksa kode kelas dan nama...";try{const y=await me(e.id,S,C);if(!y.success)throw new Error(String(y.message||"Verifikasi gagal."));const U=y.due?new Date(String(y.due)).getTime():NaN,ae=Number.isFinite(U)&&Date.now()>U&&!y.allowLate;if(!y.stored&&(y.open===!1||ae)){i=null,L==null||L.classList.add("hidden"),E.disabled=!0,w.textContent="Pengumpulan ditutup atau tenggat telah berakhir. Hubungi guru.";return}i={assignmentId:String(y.assignmentId||""),classCode:S.toUpperCase(),studentAccessCode:String(y.studentAccessCode||S.toUpperCase()),name:String(y.name||C),className:String(y.className||""),nis:String(y.nis||""),revision:Number(y.revision||0)},t.querySelector("#student-name").value=i.name,t.querySelector("#student-class").value=i.className,t.querySelector("#student-nis").value=i.nis,L==null||L.classList.remove("hidden"),E.disabled=!!y.stored,w.textContent=y.stored?`Jawaban atas nama ${i.name} sudah final (${y.submissionId}).`:`Terverifikasi: ${i.name} (${i.className}). Siap mengumpulkan.`}catch(y){i=null,L==null||L.classList.add("hidden"),E.disabled=!0,w.textContent=y instanceof Error?y.message:"Verifikasi gagal."}finally{T.disabled=!1}return}const q=b.closest("#btn-submit-db");if(q&&i&&!q.disabled){const w=t.querySelector("#portal-submission-status");q.disabled=!0;try{const S=pe(e.id,e.meta.judul,l,e.evaluasi,i),C=`${i.assignmentId}|${i.name.toLowerCase()}|${i.studentAccessCode}|${i.revision}`,L={...S,assignmentId:i.assignmentId,classCode:i.classCode,studentName:i.name,studentAccessCode:i.studentAccessCode,assignmentRevision:i.revision,submissionId:await J(C),receiptToken:await J("receipt|"+C),submittedAt:new Date().toISOString()};w.textContent="Mengirim jawaban final...";const E=await xe(L);if(!E.success||!E.stored)throw new Error(E.message||"Server menolak kiriman.");ue(e.id),te(),w.textContent=`Tersimpan dan dikunci. Bukti: ${E.submissionId}`}catch(S){q.disabled=!1,w.textContent=S instanceof Error?S.message:"Pengiriman gagal."}}}),R()}const Ne="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function He(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Q(e,t){e.innerHTML=`
    <div class="max-w-2xl mx-auto p-10 space-y-3">
      <h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1>
      <p class="text-sm text-muted">${He(t)}</p>
      <a href="./index.html" class="inline-block px-4 py-2 rounded-lg bg-accent text-white text-sm">Kembali ke Katalog</a>
    </div>
  `}try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}const N=document.getElementById("reader-app"),z=new URLSearchParams(window.location.search),Ie=z.get("id")||"",Be=z.get("file")||"",Pe=z.get("title")||"";N.innerHTML='<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>';ne({id:Ie,file:Be,title:Pe}).then(e=>{if(!e.success){Q(N,e.message);return}if(e.format==="json"){document.title=`${e.content.meta.judul} · PortalKimia`,qe(e.content,N);return}document.title=`${e.title} · PortalKimia (Edisi Klasik)`,N.innerHTML=`
      <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between text-xs">
        <a href="./index.html" class="text-accent font-medium hover:underline">Kembali ke Katalog</a>
        <span class="font-mono text-muted">Mode Edisi Klasik (HTML)</span>
      </div>
      <iframe id="legacy-frame" sandbox="${Ne}" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
    `;const t=document.getElementById("legacy-frame");t.srcdoc=re(e.html)}).catch(e=>{Q(N,e instanceof Error?e.message:"Terjadi kesalahan saat memuat materi.")});
