import{L as fe,G as ke,b as rt,a as nt,f as st}from"./gasApi-U6oG5WT6.js";import{b as it,f as lt,a as de}from"./curriculum-CzmBArlg.js";const ot=/(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;function We(e){const t=String(e||"").trim();if(!t||/^javascript:/i.test(t)||/^data:/i.test(t))return null;const r=t.match(ot);if(r&&r[1])return fe+r[1];const a=t.replace(new RegExp(`^(${ct(fe)})+`,"i"),"").replace(/^\.?\//,"");return/^https?:\/\//i.test(a)?a:/^[A-Za-z0-9_-]+\.html$/i.test(a)?fe+a:null}function dt(e){return String(e||"").replace(/href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,(t,r,a)=>{const s=We(a);return s?`href=${r}${s}${r}`:t})}function ct(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const $e="pk_draft_fields_",et=2e4,ut=12e3;function pt(){const e=new Uint8Array(24);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function Q(e){const t=document.getElementById(e);return((t==null?void 0:t.value)||"").trim()}function ce(e){const t=document.createElement("div");return t.innerHTML=String(e||""),(t.textContent||"").trim()}function mt(e){try{const t={};document.querySelectorAll("input[id], textarea[id], select[id]").forEach(r=>{const a=r;/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(a.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(a.id)||a.value&&(t[a.id]=a.value)}),localStorage.setItem($e+e,JSON.stringify(t))}catch{}}function xt(e){try{const t=localStorage.getItem($e+e);if(!t)return;const r=JSON.parse(t);Object.entries(r).forEach(([a,s])=>{const n=document.getElementById(a);n&&!n.value&&typeof s=="string"&&(n.value=s)})}catch{}}function ft(e){try{localStorage.removeItem($e+e)}catch{}}function bt(e,t,r,a,s,n){const i={nama:Q("student-name")||Q("pk-student-name")||(s==null?void 0:s.name)||"",kelas:Q("student-class")||(s==null?void 0:s.className)||Q("pk-class-code")||"",nis:Q("student-nis")||Q("student-no")||(s==null?void 0:s.nis)||"",tanggal:Q("student-date")};if(!i.nama||!i.kelas)throw new Error("Isi nama lengkap dan kelas sebelum mengirim.");const p={kuis:[],esai:{},lks:{},refleksi:{},isianLain:{}};let d=0;a.forEach((o,u)=>{const c=r[u]??null,f=c!==null&&c===o.answer;f&&d++,p.kuis.push({nomor:u+1,pertanyaan:ce(o.q),pilihan:c,jawaban:c===null?"":ce(o.options[c]||""),benar:f})}),document.querySelectorAll("input[id], textarea[id], select[id]").forEach(o=>{const u=o;if(/^(password|file|hidden|button|submit|reset)$/i.test(u.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(u.id))return;const c=u.id.replace(/^mob-/,""),f=/^(checkbox|radio)$/.test(u.type)?u.checked?u.value:"":u.value,h=/essay|esai/i.test(c)?p.esai:/^(obs-|lks-|lkpd-)/.test(c)?p.lks:/reflec|refleksi|^ref-/.test(c)?p.refleksi:p.isianLain;(!(c in h)||f!=="")&&(h[c]=f)});const l=new Map((n||[]).map(o=>[o.id,o]));document.querySelectorAll("[data-calc-group]").forEach(o=>{const u=o.getAttribute("data-calc-group")||"";if(!u)return;const c=Q(`${u}-diketahui`),f=Q(`${u}-rumus`),h=Q(`${u}-hasil`),w=l.has(u)?`Soal: ${ce(l.get(u).soal)}
`:"";c||f||h?p.esai[u]=[`${w}Diketahui: ${c||"-"}`,`Rumus/Konsep: ${f||"-"}`,`Hasil Akhir: ${h||"-"}`].join(`
`):w?p.esai[u]=`${w}Diketahui: -
Rumus/Konsep: -
Hasil Akhir: -`:u in p.esai||(p.esai[u]=""),l.has(u)&&(delete p.isianLain[`${u}-diketahui`],delete p.isianLain[`${u}-rumus`],delete p.isianLain[`${u}-hasil`])}),Array.isArray(n)&&n.length>0&&n.forEach(o=>{if(document.querySelector(`[data-calc-group="${o.id}"]`))return;const u=Q(o.id);p.esai[o.id]=`Soal: ${ce(o.soal)}
Jawaban: ${u||"-"}`,delete p.isianLain[o.id]});const x=a.length?Math.round(d/a.length*100):0,b=[t,`${i.nama} | ${i.kelas}`,`Nilai kuis: ${x}`,...["esai","lks","isianLain","refleksi"].map(o=>`${o.toUpperCase()}
`+Object.entries(p[o]).map(([u,c])=>`${u}: ${c}`).join(`
`))].join(`

`);return{schemaVersion:3,mediaVersion:"submission-v3-final",mediaId:e,materi:t,siswa:i,nilai:{skorKuis:x,benar:d,total:a.length},jawaban:p,laporanTeks:b}}async function _e(e){const t=new TextEncoder().encode(e),r=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(r),a=>a.toString(16).padStart(2,"0")).join("").slice(0,48)}async function ht(e,t,r){const a=t.trim().toUpperCase(),s=await fetch(ke,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(et),body:JSON.stringify({action:"studentAccess",mediaId:e,classCode:a,studentAccessCode:a,studentName:r})});if(!s.ok)throw new Error(`HTTP ${s.status}`);return s.json()}function gt(e,t){return new Promise((r,a)=>{const s="pkReceipt_"+pt(),n=window,i=document.createElement("script"),p=()=>{clearTimeout(d),i.remove(),delete n[s]},d=setTimeout(()=>{p(),a(new Error("Konfirmasi server belum diterima."))},ut);n[s]=l=>{p(),r(l)},i.onerror=()=>{p(),a(new Error("Konfirmasi server belum dapat diakses."))},i.src=`${ke}?action=submissionStatus&submissionId=${encodeURIComponent(e)}&receiptToken=${encodeURIComponent(t)}&callback=${s}`,document.head.appendChild(i)})}async function yt(e){let t;try{t=await fetch(ke,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(et),body:JSON.stringify(e)})}catch(r){try{const a=await gt(e.submissionId,e.receiptToken);if((a==null?void 0:a.success)===!0&&a.stored===!0&&a.submissionId===e.submissionId)return{success:!0,stored:!0,submissionId:a.submissionId}}catch{}throw r}if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}function re(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function vt(e){const t=e.trim();return t&&(/^(https?:\/\/|data:image\/|\.{0,2}\/)/i.test(t)||!/^[a-z][a-z0-9+.-]*:/i.test(t))?re(t):""}function Qe(e){const t=Number(e);return Number.isFinite(t)?Math.min(100,Math.max(0,t)):50}function kt(e,t){const r=vt(String(e.src||"")),a=String(e.alt||"Ilustrasi fenomena kimia"),s=re(a),n=e.credit?String(e.credit):"",i=Array.isArray(e.hotspots)?e.hotspots:[];t.innerHTML=`
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${r}" alt="${s}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${i.map((l,x)=>`
          <button type="button" data-hotspot="${re(String(l.id))}"
            style="left:${Qe(l.x)}%;top:${Qe(l.y)}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${re(String(l.label))}">${x+1}</button>`).join("")}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${i.length?`Klik nomor 1–${i.length} pada gambar untuk melihat penjelasan molekulernya.`:s}
      </div>
      ${n?`<p class="text-[11px] font-mono text-muted">${re(n)}</p>`:""}
    </div>
  `;const p=t.querySelector('[data-role="hotspot-panel"]'),d=l=>{const x=l.target.closest("button[data-hotspot]");if(!x)return;const b=i.find(o=>String(o.id)===x.dataset.hotspot);b&&(p.innerHTML=`<strong class="text-ink font-semibold">${re(String(b.label))}:</strong> ${re(String(b.penjelasan))}`)};return t.addEventListener("click",d),()=>t.removeEventListener("click",d)}function $t(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function wt(e,t){const r=String(e.labelSolvent||"Pelarut (H₂O)"),a=String(e.labelSolute||"Zat Terlarut"),s=Number(e.maxSolute??24),n=Number.isFinite(s)&&s>=0?Math.round(s):24,i=Number(e.defaultSolute??8);let p=Number.isFinite(i)?Math.min(n,Math.max(0,Math.round(i))):0;const d=()=>{const b=[];for(let c=0;c<28;c++){const f=24+c*53%352,h=24+c*37%152;b.push(`<circle cx="${f}" cy="${h}" r="5" fill="#94A3B8" opacity="0.65" />`)}for(let c=0;c<p;c++){const f=30+(c*67+19)%340,h=28+(c*43+13)%144;b.push(`<circle cx="${f}" cy="${h}" r="6.5" fill="var(--accent-primary)" />`)}const o=t.querySelector('[data-role="scene"]'),u=t.querySelector('[data-role="readout"]');o.innerHTML=b.join(""),u.textContent=`Jumlah ${a}: ${p} partikel · Rasio terhadap ${r}: ${(p/28).toFixed(2)}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${$t(a)}</label>
        <input type="range" min="0" max="${n}" value="${p}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const l=t.querySelector('input[type="range"]'),x=()=>{p=Number(l.value),d()};return l.addEventListener("input",x),d(),()=>l.removeEventListener("input",x)}const ue=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"],Mt=["K","L","M","N"],St=[{z:3,sym:"Li"},{z:11,sym:"Na"},{z:15,sym:"P"},{z:17,sym:"Cl"},{z:19,sym:"K"},{z:20,sym:"Ca"}],Ct={3:{color:"#DC2626",label:"Merah karmin",wavelength:"~671 nm",spectrumPct:86},5:{color:"#16A34A",label:"Hijau terang",wavelength:"~546 nm",spectrumPct:48},11:{color:"#EAB308",label:"Kuning keemasan",wavelength:"~589 nm",spectrumPct:62},19:{color:"#7C3AED",label:"Ungu pucat",wavelength:"~404 / 766 nm",spectrumPct:14},20:{color:"#EA580C",label:"Merah bata",wavelength:"~622 nm",spectrumPct:74}};function Lt(e){const t=[2,8,8,2],r=[];let a=e;for(let s=0;s<t.length&&a>0;s++){const n=Math.min(a,t[s]);r.push(n),a-=n}return r}function Bt(e,t){const r=Number(e.defaultZ??11);let a=Number.isFinite(r)?Math.min(20,Math.max(1,Math.round(r))):11;const s=!!e.showFlameTest,n=e.showExcitation!==!1;let i=!1,p=null;const d=()=>{const o=Lt(a),u=t.querySelector('[data-role="bohr-svg"]'),c=o.length-1,f=Ct[a],h=o.map((v,y)=>{const k=34+y*23,S=`<text x="140" y="${130-k+10}" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">${Mt[y]}</text>`,A=y%2===0?"pk-orbit":"pk-orbit-rev",L=Array.from({length:v},(j,C)=>{const B=2*Math.PI*C/v-Math.PI/2,R=i&&y===c&&C===0,O=R?Math.min(120,k+18):k,z=140+O*Math.cos(B),P=130+O*Math.sin(B),J=R?(f==null?void 0:f.color)||"var(--accent-amber)":"var(--accent-primary)";return`<circle cx="${z}" cy="${P}" r="${R?5.5:4.5}" fill="${J}" />`}).join("");return`<circle cx="140" cy="130" r="${k}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="${y===c?"none":"3 2"}" />${S}<g class="${A}" style="animation-duration:${14+y*7}s">${L}</g>`}).join(""),w=i?`<g class="pk-photon">
           <path d="M 162 42 Q 170 30 178 42 T 194 42 T 210 42" fill="none" stroke="${(f==null?void 0:f.color)||"#D97706"}" stroke-width="2.5" />
           <text x="190" y="24" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${(f==null?void 0:f.color)||"#D97706"}">foton h·ν</text>
         </g>`:"";u.innerHTML=`
      ${h}
      ${w}
      <circle cx="140" cy="130" r="15" fill="var(--accent-amber)" />
      <text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11.5" font-family="JetBrains Mono" font-weight="700">${ue[a]||"X"}</text>
    `,t.querySelectorAll("[data-quick-z]").forEach(v=>{const y=v;y.className=Number(y.dataset.quickZ)===a?"px-2.5 py-0.5 rounded border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-0.5 rounded border border-hairline bg-surface text-muted font-mono text-[11px] hover:text-ink"});const M=t.querySelector('[data-role="bohr-info"]');if(M.textContent=`Z = ${a} (${ue[a]||"Unsur"}) · Kulit (K,L,M,N): ${o.join(", ")} · Elektron valensi: ${o[o.length-1]}`,s){const v=t.querySelector('[data-role="flame-bar"]'),y=t.querySelector('[data-role="flame-swatch"]'),k=t.querySelector('[data-role="flame-text"]'),S=t.querySelector('[data-role="spectrum-line"]');f?(v.classList.remove("opacity-70"),y.style.backgroundColor=f.color,k.textContent=`Uji nyala ${ue[a]}: ${f.label} (${f.wavelength})`,S.style.left=`${f.spectrumPct}%`,S.style.backgroundColor=f.color,S.classList.remove("hidden")):(v.classList.add("opacity-70"),y.style.backgroundColor="var(--border-hairline)",k.textContent=`Uji nyala ${ue[a]}: Tidak memancarkan warna dominan di spektrum tampak`,S.classList.add("hidden"))}};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1" role="group" aria-label="Pilih unsur cepat">
          ${St.map(o=>`<button type="button" data-quick-z="${o.z}">${o.sym} (${o.z})</button>`).join("")}
        </div>
        ${n?'<button type="button" data-role="excite-btn" class="px-2.5 py-1 rounded-lg border border-amberlab/50 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle transition-colors">Berikan Energi (Eksitasi)</button>':""}
      </div>
      <svg data-role="bohr-svg" viewBox="0 0 280 260" class="w-full max-w-[310px] mx-auto block rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Nomor Atom (Z)</span>
        <input type="range" min="1" max="20" value="${a}" class="flex-1 pk-range" />
      </div>
      <p data-role="bohr-info" class="font-mono tabular-nums text-xs text-muted text-center"></p>
      ${s?`<div data-role="flame-bar" class="space-y-1.5 px-3 py-2.5 rounded-lg border border-hairline bg-surface text-xs">
               <div class="flex items-center gap-2.5">
                 <span data-role="flame-swatch" class="w-5 h-5 rounded border border-hairline shrink-0"></span>
                 <span data-role="flame-text" class="font-mono tabular-nums text-ink"></span>
               </div>
               <div class="relative h-3 rounded bg-slate-900 overflow-hidden" aria-label="Garis spektrum emisi">
                 <span data-role="spectrum-line" class="absolute top-0 bottom-0 w-1.5 rounded hidden"></span>
               </div>
               <div class="flex justify-between font-mono text-[9px] text-muted">
                 <span>400 nm (Ungu)</span><span>550 nm (Hijau)</span><span>700 nm (Merah)</span>
               </div>
             </div>`:""}
    </div>
  `;const l=t.querySelector('input[type="range"]'),x=()=>{a=Number(l.value),d()},b=o=>{const u=o.target,c=u.closest("[data-quick-z]");if(c!=null&&c.dataset.quickZ){a=Number(c.dataset.quickZ),l.value=String(a),d();return}u.closest('[data-role="excite-btn"]')&&(i=!0,d(),p&&clearTimeout(p),p=setTimeout(()=>{i=!1,d()},1150))};return l.addEventListener("input",x),t.addEventListener("click",b),d(),()=>{p&&clearTimeout(p),l.removeEventListener("input",x),t.removeEventListener("click",b)}}const be={linear:{label:"Linear (AX₂)",angle:"180°",example:"CO₂",bonds:[[70,100],[210,100]]},trigonal:{label:"Trigonal Planar (AX₃)",angle:"120°",example:"BF₃",bonds:[[140,35],[80,145],[200,145]]},tetrahedral:{label:"Tetrahedral (AX₄)",angle:"109,5°",example:"CH₄",bonds:[[140,35],[75,140],[205,140],[140,165]]},bent:{label:"Bengkok / V (AX₂E₂)",angle:"104,5°",example:"H₂O",bonds:[[85,145],[195,145]]}};function Et(e,t){const r=String(e.defaultShape||"tetrahedral");t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(be).map(([n,i])=>`<button type="button" data-shape="${n}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${i.example}</button>`).join("")}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const a=n=>{const i=be[n]||be.tetrahedral,p=t.querySelector('[data-role="vsepr-svg"]');p.innerHTML=i.bonds.map(([d,l])=>`<line x1="140" y1="100" x2="${d}" y2="${l}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${d}" cy="${l}" r="12" fill="var(--accent-primary)" />`).join("")+'<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />',t.querySelector('[data-role="vsepr-info"]').textContent=`${i.label} · Sudut ikatan: ${i.angle} · Contoh: ${i.example}`},s=n=>{const i=n.target.closest("button[data-shape]");i!=null&&i.dataset.shape&&a(i.dataset.shape)};return t.addEventListener("click",s),a(r),()=>t.removeEventListener("click",s)}function Ft(e,t){const r=Number(e.deltaH??-57.2),a=Number.isFinite(r)?r:-57.2,s=Number(e.ea??80),n=Number.isFinite(s)?s:80,i=Number(e.eaCatalyst??45),p=Number.isFinite(i)?i:45;let d=!1;const l=()=>{const o=a<0?96:a>0?146:122,u=a<0?152:a>0?94:122,c=Math.max(22,o-n*.72),f=Math.max(30,o-p*.72),h=d?f:c,w=a<0?"Reaksi Eksoterm":a>0?"Reaksi Endoterm":"Reaksi Isotermal (ΔH = 0)",M=t.querySelector('[data-role="energy-svg"]');M.innerHTML=`
      <!-- Axes -->
      <line x1="40" y1="18" x2="40" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="40" y1="178" x2="380" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <text x="16" y="102" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" transform="rotate(-90 16 102)" text-anchor="middle">Energi (H)</text>
      <text x="210" y="193" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" text-anchor="middle">Koordinat Reaksi →</text>

      <!-- Baseline reference for Reactant level -->
      <line x1="120" y1="${o}" x2="335" y2="${o}" stroke="var(--border-hairline)" stroke-width="1.2" stroke-dasharray="4 3" />

      <!-- ΔH vertical double arrow (shaded region hint) -->
      ${a!==0?`<line x1="322" y1="${o}" x2="322" y2="${u}" stroke="var(--accent-amber)" stroke-width="2" />
             <text x="328" y="${(o+u)/2+4}" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">ΔH = ${a}</text>`:`<text x="328" y="${o-6}" font-size="9.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔH = 0</text>`}

      <!-- Uncatalyzed solid curve (always shown for direct comparison) -->
      <path d="M 52 ${o} L 120 ${o} Q 200 ${c} 280 ${u} L 362 ${u}" fill="none" stroke="var(--accent-primary)" stroke-width="${d?2:3}" opacity="${d?"0.45":"1"}" />

      <!-- Catalyzed dashed curve -->
      ${d?`<path d="M 120 ${o} Q 200 ${f} 280 ${u}" fill="none" stroke="var(--accent-amber)" stroke-width="3" stroke-dasharray="6 3" />`:""}

      <!-- Eₐ vertical measurement arrow -->
      <line x1="200" y1="${o}" x2="200" y2="${h+14}" stroke="${d?"var(--accent-amber)":"var(--accent-primary)"}" stroke-width="1.5" stroke-dasharray="2 2" />
      <text x="200" y="${Math.max(15,h+8)}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="${d?"var(--accent-amber)":"var(--accent-primary)"}">Eₐ = ${d?p:n} kJ/mol</text>
      ${d?`<text x="200" y="${Math.max(14,c+6)}" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">tanpa katalis: ${n}</text>`:""}

      <text x="54" y="${o-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Reaktan</text>
      <text x="284" y="${u-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Produk</text>
    `,t.querySelector('[data-role="energy-info"]').textContent=`${w} · ΔH = ${a} kJ/mol · Lintasan: ${d?"dengan katalis (ΔH tetap!)":"tanpa katalis"}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 202" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="pk-range" /> Tambahkan katalis (menurunkan Eₐ tanpa mengubah ΔH)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const x=t.querySelector('input[type="checkbox"]'),b=()=>{d=x.checked,l()};return x.addEventListener("change",b),l(),()=>x.removeEventListener("change",b)}const At=[{id:"universal",label:"Universal"},{id:"kubis",label:"Kubis Ungu"},{id:"pp",label:"Fenolftalein"},{id:"lakmus",label:"Lakmus"}],Ht=[{label:"HCl 0,1M",ph:1},{label:"CH₃COOH",ph:3},{label:"Air Murni",ph:7},{label:"NH₃",ph:10.5},{label:"NaOH 0,1M",ph:13}];function Tt(e,t){return t==="pp"?e<8.3?{bg:"#F1F5F9",ink:"#1E293B",label:"Tak berwarna (< 8,3)"}:e<10?{bg:"#F472B6",ink:"#FFFFFF",label:"Merah muda transisi (8,3–10,0)"}:{bg:"#DB2777",ink:"#FFFFFF",label:"Merah keunguan (≥ 10,0)"}:t==="lakmus"?e<6.5?{bg:"#DC2626",ink:"#FFFFFF",label:"Merah (Asam)"}:e<=7.5?{bg:"#7C3AED",ink:"#FFFFFF",label:"Ungu (Netral)"}:{bg:"#2563EB",ink:"#FFFFFF",label:"Biru (Basa)"}:t==="kubis"?e<=2.5?{bg:"#BE123C",ink:"#FFFFFF",label:"Merah menyala"}:e<=4.5?{bg:"#DB2777",ink:"#FFFFFF",label:"Merah muda"}:e<=7.5?{bg:"#7E22CE",ink:"#FFFFFF",label:"Ungu antosianin"}:e<=9.5?{bg:"#0284C7",ink:"#FFFFFF",label:"Biru"}:e<=11.5?{bg:"#0D9488",ink:"#FFFFFF",label:"Hijau kebiruan"}:{bg:"#EAB308",ink:"#17191C",label:"Kuning kehijauan"}:e<=2?{bg:"#DC2626",ink:"#FFFFFF",label:"Asam kuat"}:e<=4?{bg:"#EA580C",ink:"#FFFFFF",label:"Asam sedang"}:e<=6?{bg:"#EAB308",ink:"#17191C",label:"Asam lemah"}:e<8?{bg:"#16A34A",ink:"#FFFFFF",label:"Netral"}:e<=10?{bg:"#0284C7",ink:"#FFFFFF",label:"Basa lemah"}:{bg:"#1E3A8A",ink:"#FFFFFF",label:"Basa kuat"}}function jt(e,t){const r=Number(e.defaultPh??7);let a=Number.isFinite(r)?Math.min(14,Math.max(0,r)):7,s=e.defaultIndicator||"universal";const n=()=>{const l=Math.pow(10,-a),x=Math.pow(10,-(14-a)),b=a<7?"Asam":a>7?"Basa":"Netral",o=Tt(a,s),u=Math.max(4,Math.min(100,(14-a)/14*100)),c=Math.max(4,Math.min(100,a/14*100)),f=a/14*100;t.querySelectorAll("[data-ind]").forEach(M=>{const v=M;v.className=v.dataset.ind===s?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted text-[11px] hover:text-ink"});const h=t.querySelector('[data-role="ph-stage"]');h.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-3 rounded-xl border border-hairline bg-surface">
        <div class="sm:col-span-5 flex flex-col items-center">
          <svg viewBox="0 0 150 132" class="w-full max-w-[160px]">
            <rect x="28" y="44" width="94" height="70" rx="8" fill="${o.bg}" opacity="0.92" />
            <path d="M 24 24 L 24 108 Q 24 116 32 116 L 118 116 Q 126 116 126 108 L 126 24" fill="none" stroke="var(--ink-secondary)" stroke-width="2.2" />
            <line x1="18" y1="24" x2="132" y2="24" stroke="var(--ink-secondary)" stroke-width="2" />
            <text x="75" y="76" text-anchor="middle" font-size="18" font-family="JetBrains Mono" font-weight="700" fill="${o.ink}">pH ${a.toFixed(1)}</text>
            <text x="75" y="94" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="${o.ink}">${b}</text>
          </svg>
          <span class="font-mono text-[10px] text-muted text-center">${o.label}</span>
        </div>
        <div class="sm:col-span-7 space-y-2.5 text-xs">
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[H⁺]</span>
              <span class="tabular-nums text-muted">${l.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#DC2626] transition-all" style="width:${u}%"></div>
            </div>
          </div>
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[OH⁻]</span>
              <span class="tabular-nums text-muted">${x.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#2563EB] transition-all" style="width:${c}%"></div>
            </div>
          </div>
          <div class="pt-1 flex flex-wrap gap-1">
            ${Ht.map(M=>`<button type="button" data-ph-preset="${M.ph}" class="px-2 py-0.5 rounded border border-hairline bg-canvas text-[10px] font-mono text-ink hover:border-accent">${M.label}</button>`).join("")}
          </div>
        </div>
      </div>
    `;const w=t.querySelector('[data-role="ph-pointer"]');w.style.left=`calc(${f}% - 5px)`,t.querySelector('[data-role="ph-info"]').textContent=`[H⁺] = ${l.toExponential(2)} M · [OH⁻] = ${x.toExponential(2)} M · pOH = ${(14-a).toFixed(1)}`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih indikator">
        ${At.map(l=>`<button type="button" data-ind="${l.id}">${l.label}</button>`).join("")}
      </div>
      <div data-role="ph-stage"></div>
      <div class="space-y-1">
        <div class="relative h-3 rounded-full" style="background:linear-gradient(90deg,#DC2626 0%,#EA580C 20%,#EAB308 38%,#16A34A 50%,#0284C7 70%,#1E3A8A 100%)">
          <span data-role="ph-pointer" class="absolute -top-1 w-2.5 h-5 rounded-sm bg-white border-2 border-slate-900 shadow"></span>
        </div>
        <div class="flex justify-between font-mono text-[9px] text-muted px-0.5">
          <span>0 Lambung</span><span>3 Cuka</span><span>7 Air</span><span>10 Sabun</span><span>14 Basa</span>
        </div>
      </div>
      <input type="range" min="0" max="14" step="0.5" value="${a}" class="w-full pk-range" />
      <p data-role="ph-info" class="font-mono tabular-nums text-xs text-muted text-center"></p>
    </div>
  `;const i=t.querySelector('input[type="range"]'),p=()=>{a=Number(i.value),n()},d=l=>{const x=l.target,b=x.closest("[data-ind]");if(b!=null&&b.dataset.ind){s=b.dataset.ind,n();return}const o=x.closest("[data-ph-preset]");(o==null?void 0:o.dataset.phPreset)!==void 0&&(a=Number(o.dataset.phPreset),i.value=String(a),n())};return i.addEventListener("input",p),t.addEventListener("click",d),n(),()=>{i.removeEventListener("input",p),t.removeEventListener("click",d)}}function Nt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Pt(e,t){const r=String(e.reaction||"2 NO₂(g) ⇌ N₂O₄(g)"),a=Number(e.deltaH??-57.2),s=Number.isFinite(a)?a:-57.2;let n=300,i=1;const p=()=>{const o=s<0?(300-n)*.25:(n-300)*.25,u=(i-1)*10,c=Math.min(92,Math.max(8,Math.round(50+o+u))),f=100-c,h=44+(i-1)*12,w=Math.min(.88,Math.max(.12,f/100*.85*(.65+i*.12))),M=Math.max(1,Math.round(f/100*12)),v=Math.max(1,Math.round(c/100*6)),y=h+12,k=Math.max(36,152-y),S=Array.from({length:M},(O,z)=>{const P=34+z*37%162,J=y+z*23%Math.max(14,k-12)+6;return`<circle cx="${P}" cy="${J}" r="5.5" fill="#B45309" stroke="#fff" stroke-width="0.8" />`}).join(""),A=Array.from({length:v},(O,z)=>{const P=42+z*49%146,J=y+(z*31+10)%Math.max(14,k-14)+6;return`<g>
        <circle cx="${P-4.5}" cy="${J}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
        <circle cx="${P+4.5}" cy="${J}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
      </g>`}).join(""),L=c>=50?1:-1,j=L>0?"M 232 95 L 270 95 L 276 62 Q 305 80 335 84 L 388 84":"M 232 95 L 270 95 L 276 122 Q 305 104 335 98 L 388 98",C=L>0?"M 232 95 L 270 95 Q 305 88 335 84 L 388 84":"M 232 95 L 270 95 Q 305 97 335 98 L 388 98",B=Math.abs(c-50)<4?"Kesetimbangan awal":c>50?"Bergeser ke kanan (N₂O₄)":"Bergeser ke kiri (NO₂)",R=t.querySelector('[data-role="eq-stage"]');R.innerHTML=`
      <svg viewBox="0 0 400 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Sealed Syringe / Piston Chamber -->
        <text x="115" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SILINDER PISTON TERTUTUP</text>
        <!-- Handle rod -->
        <rect x="111" y="24" width="8" height="${h-24}" fill="#64748B" />
        <rect x="86" y="24" width="58" height="6" rx="2" fill="#475569" />
        <!-- Piston head -->
        <rect x="24" y="${h}" width="182" height="10" rx="2" fill="#334155" />
        <!-- Gas tint background -->
        <rect x="24" y="${h+10}" width="182" height="${154-(h+10)}" fill="#B45309" opacity="${w.toFixed(2)}" />
        <!-- Chamber glass walls -->
        <path d="M 22 36 L 22 156 L 208 156 L 208 36" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${S}
        ${A}
        <!-- Legend -->
        <circle cx="34" cy="172" r="4.5" fill="#B45309" />
        <text x="43" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">NO₂ (cokelat) ${f}%</text>
        <circle cx="132" cy="172" r="4" fill="#0F5C59" /><circle cx="139" cy="172" r="4" fill="#0F5C59" />
        <text x="148" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">N₂O₄ ${c}%</text>

        <!-- Rate vs Time Mini Graph -->
        <text x="310" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">KURVA LAJU REAKSI</text>
        <line x1="232" y1="36" x2="232" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
        <line x1="232" y1="144" x2="388" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
        <line x1="270" y1="38" x2="270" y2="144" stroke="var(--border-hairline)" stroke-width="1" stroke-dasharray="3 2" />
        <path d="${j}" fill="none" stroke="#0F5C59" stroke-width="2.2" />
        <path d="${C}" fill="none" stroke="#B45309" stroke-width="2" stroke-dasharray="4 2" />
        <text x="270" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">gangguan</text>
        <text x="352" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">setimbang baru</text>
        <text x="310" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${B}</text>
      </svg>
    `,t.querySelector('[data-role="bar-r"]').style.width=`${f}%`,t.querySelector('[data-role="bar-p"]').style.width=`${c}%`,t.querySelector('[data-role="eq-info"]').textContent=`T = ${n} K · P = ${i} atm · Reaktan ${f}% : Produk ${c}%`};t.innerHTML=`
    <div class="space-y-3">
      <p class="font-mono text-xs font-semibold text-ink">${Nt(r)} (ΔH = ${s} kJ/mol)</p>
      <div data-role="eq-stage"></div>
      <div class="grid grid-cols-2 gap-3 text-[11px]">
        <div>
          <span class="text-muted">NO₂ (Reaktan)</span>
          <div class="h-2.5 rounded bg-subtle overflow-hidden"><div data-role="bar-r" class="h-full bg-amberlab transition-all"></div></div>
        </div>
        <div>
          <span class="text-muted">N₂O₄ (Produk)</span>
          <div class="h-2.5 rounded bg-subtle overflow-hidden"><div data-role="bar-p" class="h-full bg-accent transition-all"></div></div>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1"><span class="text-muted">Suhu (K)</span><input data-role="temp" type="range" min="250" max="450" value="300" class="w-full pk-range" /></label>
        <label class="space-y-1"><span class="text-muted">Tekanan (atm)</span><input data-role="press" type="range" min="1" max="5" step="0.5" value="1" class="w-full pk-range" /></label>
      </div>
      <p data-role="eq-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const d=t.querySelector('[data-role="temp"]'),l=t.querySelector('[data-role="press"]'),x=()=>{n=Number(d.value),p()},b=()=>{i=Number(l.value),p()};return d.addEventListener("input",x),l.addEventListener("input",b),p(),()=>{d.removeEventListener("input",x),l.removeEventListener("input",b)}}function Ve(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function zt(e,t){const r=String(e.anode||"Zn"),a=String(e.cathode||"Cu"),s=Number(e.eCell??1.1),n=Number.isFinite(s)?s:1.1,i=Ve(r),p=Ve(a);return t.innerHTML=`
    <div class="space-y-3">
      <svg viewBox="0 0 380 180" class="w-full rounded-xl border border-hairline bg-surface">
        <rect x="30" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="240" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="65" y="40" width="22" height="95" rx="3" fill="var(--ink-secondary)" />
        <rect x="293" y="40" width="22" height="95" rx="3" fill="var(--accent-amber)" />
        <path d="M 76 40 L 76 20 L 304 20 L 304 40" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" />
        <path d="M 115 95 L 115 55 L 265 55 L 265 95" fill="none" stroke="#64748B" stroke-width="10" stroke-linecap="round" />
        <text x="190" y="15" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-primary)">e⁻ → (${n.toFixed(2)} V)</text>
        <text x="76" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Anoda (−): ${i}</text>
        <text x="304" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Katoda (+): ${p}</text>
      </svg>
      <p class="font-mono tabular-nums text-xs text-muted text-center">Oksidasi di anoda (${i}) · Reduksi di katoda (${p}) · E°sel = +${n.toFixed(2)} V</p>
    </div>
  `,()=>{}}const pe=[{id:"h2o",formula:"H₂O",name:"Air",mr:18,phase:"liquid",defaultMass:18,maxMass:72,step:4.5,atomSvg:()=>`
      <line x1="-10" y1="6" x2="0" y2="-3" stroke="var(--ink-secondary)" stroke-width="2" />
      <line x1="10" y1="6" x2="0" y2="-3" stroke="var(--ink-secondary)" stroke-width="2" />
      <circle cx="0" cy="-3" r="7" fill="#DC2626" />
      <circle cx="-10" cy="6" r="4.5" fill="#E2E8F0" stroke="#64748B" stroke-width="1" />
      <circle cx="10" cy="6" r="4.5" fill="#E2E8F0" stroke="#64748B" stroke-width="1" />`},{id:"co2",formula:"CO₂",name:"Karbon Dioksida",mr:44,phase:"gas",defaultMass:22,maxMass:88,step:11,atomSvg:()=>`
      <line x1="-11" y1="0" x2="11" y2="0" stroke="var(--ink-secondary)" stroke-width="2.5" />
      <circle cx="0" cy="0" r="6" fill="#334155" />
      <circle cx="-12" cy="0" r="6.5" fill="#DC2626" />
      <circle cx="12" cy="0" r="6.5" fill="#DC2626" />`},{id:"nh3",formula:"NH₃",name:"Amonia",mr:17,phase:"gas",defaultMass:17,maxMass:68,step:4.25,atomSvg:()=>`
      <line x1="0" y1="-3" x2="-9" y2="6" stroke="var(--ink-secondary)" stroke-width="1.8" />
      <line x1="0" y1="-3" x2="0" y2="8" stroke="var(--ink-secondary)" stroke-width="1.8" />
      <line x1="0" y1="-3" x2="9" y2="6" stroke="var(--ink-secondary)" stroke-width="1.8" />
      <circle cx="0" cy="-3" r="6.5" fill="#2563EB" />
      <circle cx="-9" cy="6" r="4" fill="#E2E8F0" stroke="#64748B" stroke-width="1" />
      <circle cx="0" cy="8" r="4" fill="#E2E8F0" stroke="#64748B" stroke-width="1" />
      <circle cx="9" cy="6" r="4" fill="#E2E8F0" stroke="#64748B" stroke-width="1" />`},{id:"ch4",formula:"CH₄",name:"Metana",mr:16,phase:"gas",defaultMass:16,maxMass:64,step:4,atomSvg:()=>`
      <line x1="0" y1="0" x2="-8" y2="-7" stroke="var(--ink-secondary)" stroke-width="1.6" />
      <line x1="0" y1="0" x2="8" y2="-7" stroke="var(--ink-secondary)" stroke-width="1.6" />
      <line x1="0" y1="0" x2="-8" y2="7" stroke="var(--ink-secondary)" stroke-width="1.6" />
      <line x1="0" y1="0" x2="8" y2="7" stroke="var(--ink-secondary)" stroke-width="1.6" />
      <circle cx="0" cy="0" r="6" fill="#334155" />
      <circle cx="-8" cy="-7" r="3.8" fill="#E2E8F0" stroke="#64748B" stroke-width="1" />
      <circle cx="8" cy="-7" r="3.8" fill="#E2E8F0" stroke="#64748B" stroke-width="1" />
      <circle cx="-8" cy="7" r="3.8" fill="#E2E8F0" stroke="#64748B" stroke-width="1" />
      <circle cx="8" cy="7" r="3.8" fill="#E2E8F0" stroke="#64748B" stroke-width="1" />`},{id:"c6h12o6",formula:"C₆H₁₂O₆",name:"Glukosa",mr:180,phase:"solid",defaultMass:90,maxMass:360,step:45,atomSvg:()=>`
      <polygon points="0,-10 9,-5 9,5 0,10 -9,5 -9,-5" fill="#F1F5F9" stroke="#0F5C59" stroke-width="2" />
      <circle cx="9" cy="-5" r="3.2" fill="#DC2626" />
      <text x="0" y="3" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#0F5C59">Glc</text>`}];function he(e){if(e===0)return"0";const t=Math.floor(Math.log10(Math.abs(e))),r=e/Math.pow(10,t),a={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"},s=String(t).split("").map(n=>a[n]||n).join("");return`${r.toFixed(2).replace(".",",")} × 10${s}`}function qt(e,t){const r=String(e.defaultSubstance||"co2");let a=pe.find(l=>l.id===r)||pe[1],s=Number.isFinite(Number(e.defaultMass))?Number(e.defaultMass):a.defaultMass;const n=()=>{const l=s/a.mr,x=l*602e21,b=l*22.4,o=Math.min(12,Math.max(1,Math.round(l*3))),u=a.phase==="gas",c=u?Math.min(82,Math.max(8,b/45*82)):0,f=Array.from({length:o},(w,M)=>{const v=M%4,y=Math.floor(M/4),k=32+v*38+y%2*8,S=30+y*32;return`<g transform="translate(${k}, ${S})" class="pk-bob" style="animation-delay:${M*.14}s">${a.atomSvg()}</g>`}).join("");t.querySelectorAll("[data-sub]").forEach(w=>{const M=w,v=M.dataset.sub===a.id;M.className=v?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const h=t.querySelector('[data-role="mol-stage"]');h.innerHTML=`
      <svg viewBox="0 0 420 225" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Analytical balance (left) -->
        <text x="72" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" fill="var(--ink-secondary)">NERACA (MASSA)</text>
        <rect x="34" y="96" width="76" height="8" rx="2" fill="var(--border-hairline)" />
        <rect x="48" y="76" width="48" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--accent-primary)" stroke-width="1.5" />
        <text x="72" y="90" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${a.formula}</text>
        <path d="M 24 112 L 120 112 L 128 148 L 16 148 Z" fill="var(--bg-subtle)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <rect x="32" y="120" width="80" height="20" rx="3" fill="#0F172A" />
        <text x="72" y="134" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#4ADE80">${s.toFixed(1).replace(".",",")} g</text>

        <!-- Conversion arrow to mol hub -->
        <line x1="126" y1="112" x2="156" y2="112" stroke="var(--accent-primary)" stroke-width="2" />
        <polygon points="154,107 162,112 154,117" fill="var(--accent-primary)" />
        <text x="142" y="102" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">÷ ${a.mr}</text>

        <!-- Central Mol Hub -->
        <rect x="164" y="72" width="92" height="80" rx="12" fill="var(--status-ok-bg)" stroke="var(--accent-primary)" stroke-width="2" />
        <text x="210" y="92" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">STASIUN MOL</text>
        <text x="210" y="120" text-anchor="middle" font-size="21" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${l.toFixed(2).replace(".",",")}</text>
        <text x="210" y="138" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">mol ${a.formula}</text>

        <!-- Arrow to Particle Chamber (top right) -->
        <path d="M 256 96 L 284 74" fill="none" stroke="var(--accent-amber)" stroke-width="2" />
        <polygon points="280,70 289,70 286,78" fill="var(--accent-amber)" />
        <rect x="290" y="28" width="118" height="92" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <svg x="268" y="24" width="160" height="104" viewBox="0 0 180 120">${f}</svg>
        <text x="349" y="134" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${he(x)} partikel</text>

        <!-- Arrow to Volume STP cylinder (bottom right) -->
        <path d="M 256 128 L 284 164" fill="none" stroke="var(--accent-primary)" stroke-width="2" />
        <rect x="290" y="148" width="118" height="62" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        ${u?`<rect x="304" y="160" width="22" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.2" />
               <rect x="305" y="${200-c*.44}" width="20" height="${Math.min(38,c*.44)}" rx="2" fill="var(--accent-primary)" opacity="0.55" />
               <text x="366" y="176" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${b.toFixed(1).replace(".",",")} L</text>
               <text x="366" y="191" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Gas STP (0 °C)</text>`:`<text x="349" y="176" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="var(--accent-amber)">Bukan gas STP</text>
               <text x="349" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">Fasa: ${a.phase==="liquid"?"cair":"padat"}</text>`}

        <!-- Bottom formula strip -->
        <text x="14" y="192" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = m / Mr = ${s.toFixed(1).replace(".",",")} / ${a.mr} = ${l.toFixed(2).replace(".",",")} mol</text>
        <text x="14" y="208" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">1 mol = 6,02 × 10²³ partikel · Vₘ(STP) = 22,4 L/mol (khusus gas)</text>
      </svg>
    `,t.querySelector('[data-role="mol-summary"]').textContent=u?`${a.formula}: m = ${s.toFixed(1).replace(".",",")} g · n = ${l.toFixed(2).replace(".",",")} mol · ${he(x)} molekul · V(STP) = ${b.toFixed(1).replace(".",",")} L`:`${a.formula}: m = ${s.toFixed(1).replace(".",",")} g · n = ${l.toFixed(2).replace(".",",")} mol · ${he(x)} molekul (Vₘ 22,4 L/mol hanya untuk gas)`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih zat">
        ${pe.map(l=>`<button type="button" data-sub="${l.id}">${l.formula} (${l.mr})</button>`).join("")}
      </div>
      <div data-role="mol-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Massa zat (g)</span>
        <input data-role="mass-slider" type="range" min="${a.step}" max="${a.maxMass}" step="${a.step}" value="${s}" class="flex-1 pk-range" />
      </label>
      <p data-role="mol-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const i=t.querySelector('[data-role="mass-slider"]'),p=()=>{s=Number(i.value),n()},d=l=>{const x=l.target.closest("[data-sub]");if(!(x!=null&&x.dataset.sub))return;const b=pe.find(o=>o.id===x.dataset.sub);b&&(a=b,s=b.defaultMass,i.min=String(b.step),i.max=String(b.maxMass),i.step=String(b.step),i.value=String(s),n())};return i.addEventListener("input",p),t.addEventListener("click",d),n(),()=>{i.removeEventListener("input",p),t.removeEventListener("click",d)}}function Rt(e){let t=.6,r=1.2;const a=()=>{const d=Math.min(t/2,r/6),l=Math.max(0,t-2*d),x=Math.max(0,r-6*d),b=2*d,o=3*d,u=o*22.4,c=Math.abs(t/2-r/6)<.01?"Stoikiometris (habis bersamaan)":t/2<r/6?"Al (pereaksi pembatas)":"HCl (pereaksi pembatas)",f=Math.min(10,Math.round(t*5)),h=Math.min(12,Math.round(r*2)),w=Math.min(9,Math.round(o*4)),M=Math.min(6,Math.round(l*5)),v=Math.min(6,Math.round(x*2)),y=(S,A,L,j,C,B=5)=>Array.from({length:S},(R,O)=>{const z=A+O%B*20,P=L+Math.floor(O/B)*20;return`<circle cx="${z}" cy="${P}" r="7" fill="${j}" /><text x="${z}" y="${P+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${C}</text>`}).join(""),k=e.querySelector('[data-role="stoich-stage"]');k.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">2 Al(s) + 6 HCl(aq) → 2 AlCl₃(aq) + 3 H₂(g)</text>

        <!-- Reactants Beaker -->
        <rect x="20" y="36" width="140" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <text x="90" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">AWAL (REAKTAN)</text>
        ${y(f,42,72,"#64748B","Al")}
        ${y(h,42,118,"#B45309","HCl",6)}
        <text x="90" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">${t.toFixed(2)} mol Al · ${r.toFixed(2)} mol HCl</text>

        <!-- Arrow -->
        <line x1="170" y1="98" x2="218" y2="98" stroke="var(--accent-primary)" stroke-width="2.5" />
        <polygon points="214,91 226,98 214,105" fill="var(--accent-primary)" />
        <text x="196" y="88" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">bereaksi</text>

        <!-- Products + Leftover Beaker -->
        <rect x="234" y="36" width="166" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" stroke-width="1.8" />
        <text x="317" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">AKHIR (PRODUK + SISA)</text>
        ${Array.from({length:w},(S,A)=>{const L=258+A%5*26,j=76+Math.floor(A/5)*18;return`<g class="pk-vapor" style="animation-delay:${A*.18}s"><circle cx="${L}" cy="${j}" r="5.5" fill="none" stroke="var(--accent-primary)" stroke-width="1.5" /><text x="${L}" y="${j+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" fill="var(--accent-primary)">H₂</text></g>`}).join("")}
        ${y(M,256,126,"#94A3B8","Al",6)}
        ${y(v,256,144,"#D97706","HCl",6)}
        <text x="317" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">${o.toFixed(2)} mol H₂ (${u.toFixed(1)} L STP)</text>

        <!-- Limiter pill -->
        <rect x="20" y="182" width="380" height="18" rx="6" fill="var(--status-ok-bg)" />
        <text x="210" y="194" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Pembatas: ${c} · AlCl₃ = ${b.toFixed(2)} mol · Sisa: ${l.toFixed(2)} Al, ${x.toFixed(2)} HCl</text>
      </svg>
    `,e.querySelector('[data-role="stoich-summary"]').textContent=`Rasio n/koef: Al = ${(t/2).toFixed(2)} · HCl = ${(r/6).toFixed(2)} → ${c}`};e.innerHTML=`
    <div class="space-y-3">
      <div data-role="stoich-stage"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <span class="text-muted">Mol awal Al (koef 2)</span>
          <input data-role="al-slider" type="range" min="0.2" max="2.0" step="0.1" value="${t}" class="w-full pk-range" />
        </label>
        <label class="space-y-1">
          <span class="text-muted">Mol awal HCl (koef 6)</span>
          <input data-role="hcl-slider" type="range" min="0.6" max="6.0" step="0.2" value="${r}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="stoich-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const s=e.querySelector('[data-role="al-slider"]'),n=e.querySelector('[data-role="hcl-slider"]'),i=()=>{t=Number(s.value),a()},p=()=>{r=Number(n.value),a()};return s.addEventListener("input",i),n.addEventListener("input",p),a(),()=>{s.removeEventListener("input",i),n.removeEventListener("input",p)}}function Ot(e,t){return String(e.mode||"bridge")==="stoichiometry"?Rt(t):qt(e,t)}function Jt(e,t){let r=e.pair==="base"?"base":"acid",a=Number.isFinite(Number(e.defaultConc))?Number(e.defaultConc):.1;const s=18e-6,n=18e-6,i=()=>{const x=r==="acid",b=x?"HCl (Asam Kuat)":"NaOH (Basa Kuat)",o=x?"CH₃COOH (Asam Lemah)":"NH₃ (Basa Lemah)",u="Terionisasi 100% (α = 1)",c=x?"H₃O⁺":"Na⁺",f=x?"Cl⁻":"OH⁻",h=x?"HA":"NH₃",w=x?"H₃O⁺":"NH₄⁺",M=x?"A⁻":"OH⁻",v=x?-Math.log10(a):14+Math.log10(a),y=Math.sqrt((x?s:n)*a),k=Math.min(100,y/a*100),S=x?-Math.log10(y):14+Math.log10(y),A=(C,B)=>{if(C)return Array.from({length:10},(z,P)=>{const J=P%2===0,_=B+22+P*29%108,G=114+Math.floor(P/2)*15;return`<circle cx="${_}" cy="${G}" r="8" fill="${J?"#DC2626":"#0F5C59"}" />
            <text x="${_}" y="${G+2.5}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${J?c:f}</text>`}).join("");const R=Array.from({length:8},(z,P)=>{const J=B+24+P*33%104,_=116+Math.floor(P/2)*17;return`<rect x="${J-11}" y="${_-6.5}" width="22" height="13" rx="6.5" fill="#64748B" />
          <text x="${J}" y="${_+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${h}</text>`}).join(""),O=`
        <circle cx="${B+42}" cy="176" r="7.5" fill="#DC2626" />
        <text x="${B+42}" y="178.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${w}</text>
        <circle cx="${B+108}" cy="172" r="7.5" fill="#0F5C59" />
        <text x="${B+108}" y="174.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${M}</text>
      `;return R+O},L=(C,B)=>`
      <line x1="${C-24}" y1="42" x2="${C-24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${C+24}" y1="42" x2="${C+24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${C-24}" y1="42" x2="${C-8}" y2="42" stroke="#475569" stroke-width="2" />
      <line x1="${C+8}" y1="42" x2="${C+24}" y2="42" stroke="#475569" stroke-width="2" />
      ${B?`<circle cx="${C}" cy="38" r="17" fill="#FDE047" opacity="0.38" />`:""}
      <circle cx="${C}" cy="38" r="10" fill="${B?"#FACC15":"#CBD5E1"}" stroke="${B?"#B45309":"#64748B"}" stroke-width="1.5" />
      <text x="${C}" y="62" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="${B?"var(--accent-amber)":"var(--ink-secondary)"}">${B?"NYALA TERANG":"NYALA REDUP"}</text>
    `;t.querySelectorAll("[data-pair]").forEach(C=>{const B=C;B.className=B.dataset.pair===r?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const j=t.querySelector('[data-role="dissoc-stage"]');j.innerHTML=`
      <svg viewBox="0 0 400 232" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Strong Beaker -->
        <text x="102" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${b}</text>
        ${L(102,!0)}
        <rect x="30" y="96" width="144" height="96" rx="8" fill="${x?"#FEE2E2":"#DBEAFE"}" opacity="0.55" />
        <path d="M 28 84 L 28 188 Q 28 194 34 194 L 170 194 Q 176 194 176 188 L 176 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${A(!0,28)}
        <text x="102" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">pH = ${Math.max(0,Math.min(14,v)).toFixed(2)} · ${u}</text>

        <!-- Weak Beaker -->
        <text x="298" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${o}</text>
        ${L(298,!1)}
        <rect x="226" y="96" width="144" height="96" rx="8" fill="${x?"#FEF3C7":"#E0F2FE"}" opacity="0.55" />
        <path d="M 224 84 L 224 188 Q 224 194 230 194 L 366 194 Q 372 194 372 188 L 372 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${A(!1,224)}
        <text x="298" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">pH = ${Math.max(0,Math.min(14,S)).toFixed(2)} · α ≈ ${k.toFixed(1)}%</text>
      </svg>
    `,t.querySelector('[data-role="dissoc-info"]').textContent=`M = ${a.toFixed(2)} M · Kuat (pH ${Math.max(0,Math.min(14,v)).toFixed(2)}, ion bebas banyak) vs Lemah (pH ${Math.max(0,Math.min(14,S)).toFixed(2)}, sebagian besar tetap molekul ${h})`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" data-pair="acid">Asam: HCl vs CH₃COOH</button>
        <button type="button" data-pair="base">Basa: NaOH vs NH₃</button>
      </div>
      <div data-role="dissoc-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Konsentrasi [M]</span>
        <input data-role="conc-slider" type="range" min="0.01" max="0.50" step="0.01" value="${a}" class="flex-1 pk-range" />
      </label>
      <p data-role="dissoc-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const p=t.querySelector('[data-role="conc-slider"]'),d=()=>{a=Number(p.value),i()},l=x=>{const b=x.target.closest("[data-pair]");((b==null?void 0:b.dataset.pair)==="acid"||(b==null?void 0:b.dataset.pair)==="base")&&(r=b.dataset.pair,i())};return p.addEventListener("input",d),t.addEventListener("click",l),i(),()=>{p.removeEventListener("input",d),t.removeEventListener("click",l)}}function It(e){let r=.08,a=!1;const s=()=>{const l=r,x=1-r,b=a?2:1,o=l*b/(l*b+x),u=o*23.8,c=23.8-u,f=Math.min(10,Math.max(1,Math.round(o*30))),h=Math.max(1,Math.round(c/23.8*5)),w=(y,k)=>Array.from({length:k},(S,A)=>{const L=y+A*22;return`<g class="pk-vapor" style="animation-delay:${A*.25}s">
          <line x1="${L}" y1="108" x2="${L}" y2="74" stroke="var(--accent-primary)" stroke-width="1.8" />
          <polygon points="${L-3.5},78 ${L},70 ${L+3.5},78" fill="var(--accent-primary)" />
        </g>`}).join(""),M=Array.from({length:f},(y,k)=>{const S=238+k%5*26,A=114+Math.floor(k/5)*22;return`<circle cx="${S}" cy="${A}" r="6.5" fill="var(--accent-amber)" />
        <text x="${S}" y="${A+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${a?"Na⁺":"S"}</text>`}).join(""),v=e.querySelector('[data-role="vp-stage"]');v.innerHTML=`
      <svg viewBox="0 0 400 220" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Left: Pure H2O -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PELARUT MURNI (H₂O)</text>
        <rect x="28" y="36" width="140" height="148" rx="10" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <rect x="30" y="110" width="136" height="72" rx="8" fill="#DBEAFE" opacity="0.7" />
        ${w(48,5)}
        <text x="98" y="156" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="#1E3A8A">100% molekul H₂O di permukaan</text>
        <rect x="34" y="191" width="128" height="20" rx="5" fill="var(--status-info-bg)" />
        <text x="98" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">P° = ${23.8.toFixed(1).replace(".",",")} mmHg</text>

        <!-- Right: Solution -->
        <text x="298" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">LARUTAN (${a?"NaCl, i=2":"Glukosa, i=1"})</text>
        <rect x="228" y="36" width="140" height="148" rx="10" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <rect x="230" y="110" width="136" height="72" rx="8" fill="#DBEAFE" opacity="0.7" />
        ${w(248,h)}
        ${M}
        <rect x="234" y="191" width="128" height="20" rx="5" fill="var(--status-ok-bg)" />
        <text x="298" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">P = ${c.toFixed(1).replace(".",",")} mmHg (ΔP ${u.toFixed(1).replace(".",",")})</text>
      </svg>
    `,e.querySelector('[data-role="vp-info"]').textContent=`Xt,ef = ${o.toFixed(3).replace(".",",")} · ΔP = Xt,ef × P° = ${u.toFixed(2).replace(".",",")} mmHg · Tekanan uap turun dari ${23.8} menjadi ${c.toFixed(2).replace(".",",")} mmHg`};e.innerHTML=`
    <div class="space-y-3">
      <div data-role="vp-stage"></div>
      <div class="flex flex-wrap items-center gap-3 text-xs">
        <label class="flex items-center gap-2 flex-1 min-w-[200px]">
          <span class="font-medium text-ink shrink-0">Fraksi mol (Xt)</span>
          <input data-role="xt-slider" type="range" min="0.02" max="0.25" step="0.01" value="${r}" class="flex-1 pk-range" />
        </label>
        <label class="inline-flex items-center gap-2 cursor-pointer text-ink">
          <input data-role="electrolyte-toggle" type="checkbox" class="pk-range" /> Elektrolit NaCl (i = 2)
        </label>
      </div>
      <p data-role="vp-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const n=e.querySelector('[data-role="xt-slider"]'),i=e.querySelector('[data-role="electrolyte-toggle"]'),p=()=>{r=Number(n.value),s()},d=()=>{a=i.checked,s()};return n.addEventListener("input",p),i.addEventListener("change",d),s(),()=>{n.removeEventListener("input",p),i.removeEventListener("change",d)}}function Dt(e){const t=[{id:"urea",label:"Urea (i = 1)",i:1,iReal:1,ions:["CO(NH₂)₂"],note:"Nonelektrolit: tidak terionisasi dalam air."},{id:"nacl",label:"NaCl (i = 2)",i:2,iReal:1.87,ions:["Na⁺","Cl⁻"],note:"Elektrolit biner (i terukur ≈ 1,87 karena ion pairing)."},{id:"cacl2",label:"CaCl₂ (i = 3)",i:3,iReal:2.6,ions:["Ca²⁺","Cl⁻","Cl⁻"],note:"Elektrolit terner (i terukur ≈ 2,60 pada 0,1 m)."}];let r=t[1],a=.5;const s=()=>{const d=a*1.86*r.i,l=a*.52*r.i,x=0-d,b=100+l,o=Math.max(10,Math.min(82,50-d*7)),u=Math.min(92,Math.max(20,48+l*14)),c=r.ions.flatMap((h,w)=>[0,1].map(M=>{const v=w*2+M,y=36+v%3*44+Math.floor(v/3)%2*14,k=78+Math.floor(v/3)*32,S=h.includes("⁻")?"#0F5C59":h.includes("⁺")?"#B45309":"#64748B";return`<circle cx="${y}" cy="${k}" r="${h.length>4?14:10}" fill="${S}" />
            <text x="${y}" y="${k+3}" text-anchor="middle" font-size="${h.length>4?5.5:7}" font-family="JetBrains Mono" font-weight="700" fill="#fff">${h}</text>`})).join("");e.querySelectorAll("[data-solute]").forEach(h=>{const w=h;w.className=w.dataset.solute===r.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted font-mono text-xs hover:text-ink"});const f=e.querySelector('[data-role="vh-stage"]');f.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Beaker -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PARTIKEL DALAM AIR (2 satuan)</text>
        <rect x="24" y="42" width="148" height="120" rx="8" fill="#E0F2FE" opacity="0.65" />
        <path d="M 22 32 L 22 158 Q 22 164 28 164 L 168 164 Q 174 164 174 158 L 174 32" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${c}
        <text x="98" y="184" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${r.ions.length*2} partikel aktif (i ideal = ${r.i})</text>

        <!-- Tf Thermometer -->
        <text x="248" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">TITIK BEKU (Tf)</text>
        <rect x="239" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="243" y="${138-o}" width="10" height="${o}" rx="5" fill="#0284C7" />
        <circle cx="248" cy="148" r="14" fill="#0284C7" />
        <text x="248" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#0284C7">${x.toFixed(2).replace(".",",")} °C</text>
        <text x="248" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTf = ${d.toFixed(2).replace(".",",")} °C</text>

        <!-- Tb Thermometer -->
        <text x="342" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">TITIK DIDIH (Tb)</text>
        <rect x="333" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="337" y="${138-u}" width="10" height="${u}" rx="5" fill="#DC2626" />
        <circle cx="342" cy="148" r="14" fill="#DC2626" />
        <text x="342" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">${b.toFixed(2).replace(".",",")} °C</text>
        <text x="342" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTb = ${l.toFixed(2).replace(".",",")} °C</text>
      </svg>
    `,e.querySelector('[data-role="vh-info"]').textContent=`m = ${a.toFixed(1).replace(".",",")} m · ${r.note}`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih zat terlarut">
        ${t.map(d=>`<button type="button" data-solute="${d.id}">${d.label}</button>`).join("")}
      </div>
      <div data-role="vh-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Molalitas (m)</span>
        <input data-role="m-slider" type="range" min="0.1" max="1.0" step="0.1" value="${a}" class="flex-1 pk-range" />
      </label>
      <p data-role="vh-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const n=e.querySelector('[data-role="m-slider"]'),i=()=>{a=Number(n.value),s()},p=d=>{const l=d.target.closest("[data-solute]");if(!(l!=null&&l.dataset.solute))return;const x=t.find(b=>b.id===l.dataset.solute);x&&(r=x,s())};return n.addEventListener("input",i),e.addEventListener("click",p),s(),()=>{n.removeEventListener("input",i),e.removeEventListener("click",p)}}function Kt(e){const t=[{id:"hypo",label:"Hipotonik (Air Murni)",leftH:76,rightH:48,arrowDir:"in",cellRx:26,cellRy:22,cellTitle:"Sel Membengkak",cellDesc:"Air masuk → risiko pecah (hemolisis)"},{id:"iso",label:"Isotonik (NaCl 0,9%)",leftH:62,rightH:62,arrowDir:"eq",cellRx:20,cellRy:13,cellTitle:"Sel Normal (Bikonkaf)",cellDesc:"Laju air masuk = air keluar (stabil)"},{id:"hyper",label:"Hipertonik (Air Garam Pekat)",leftH:44,rightH:82,arrowDir:"out",cellRx:14,cellRy:9,cellTitle:"Sel Mengerut",cellDesc:"Air keluar → dehidrasi sel (plasmolisis)"}];let r=t[1];const a=()=>{e.querySelectorAll("[data-tonicity]").forEach(d=>{const l=d;l.className=l.dataset.tonicity===r.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const n=128-r.leftH,i=128-r.rightH,p=e.querySelector('[data-role="osm-stage"]');p.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- U-Tube -->
        <text x="122" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PIPA U &amp; MEMBRAN SEMIPERMEABEL</text>
        <path d="M 52 34 L 52 128 Q 52 162 122 162 Q 192 162 192 128 L 192 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <path d="M 88 34 L 88 122 Q 88 134 122 134 Q 156 134 156 122 L 156 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <!-- Liquid Left -->
        <rect x="54" y="${n}" width="32" height="${128-n}" fill="#93C5FD" opacity="0.8" />
        <!-- Liquid Right -->
        <rect x="158" y="${i}" width="32" height="${128-i}" fill="#60A5FA" opacity="0.8" />
        <!-- Bottom connector liquid -->
        <path d="M 54 128 Q 54 160 122 160 Q 190 160 190 128 L 156 128 Q 156 136 122 136 Q 88 136 88 128 Z" fill="#93C5FD" opacity="0.7" />
        <!-- Membrane dashed line -->
        <line x1="122" y1="134" x2="122" y2="162" stroke="#B45309" stroke-width="3" stroke-dasharray="4 3" />
        <text x="122" y="176" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="#B45309">Membran</text>
        <!-- Water flow arrow -->
        <text x="122" y="151" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#1E3A8A">${r.arrowDir==="in"?"←":r.arrowDir==="out"?"→":"⇌"}</text>
        <!-- Solute dots on right -->
        <circle cx="168" cy="${i+14}" r="4.5" fill="#B45309" />
        <circle cx="180" cy="${i+28}" r="4.5" fill="#B45309" />
        <circle cx="168" cy="${i+42}" r="4.5" fill="#B45309" />
        <text x="70" y="189" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Sel</text>
        <text x="174" y="189" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Larutan</text>

        <!-- Red Blood Cell Box -->
        <rect x="228" y="34" width="152" height="156" rx="12" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <text x="304" y="54" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SEL DARAH MERAH</text>
        <ellipse cx="304" cy="108" rx="${r.cellRx}" ry="${r.cellRy}" fill="#DC2626" class="pk-bob" />
        <ellipse cx="304" cy="108" rx="${Math.max(4,r.cellRx*.45)}" ry="${Math.max(3,r.cellRy*.4)}" fill="#991B1B" opacity="0.55" />
        <text x="304" y="156" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${r.cellTitle}</text>
        <text x="304" y="172" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">${r.cellDesc}</text>
      </svg>
    `};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih kondisi tonisitas">
        ${t.map(n=>`<button type="button" data-tonicity="${n.id}">${n.label}</button>`).join("")}
      </div>
      <div data-role="osm-stage"></div>
    </div>
  `;const s=n=>{const i=n.target.closest("[data-tonicity]");if(!(i!=null&&i.dataset.tonicity))return;const p=t.find(d=>d.id===i.dataset.tonicity);p&&(r=p,a())};return e.addEventListener("click",s),a(),()=>e.removeEventListener("click",s)}function Ut(e,t){const r=String(e.mode||"vapor-pressure");return r==="vant-hoff"?Dt(t):r==="osmosis"?Kt(t):It(t)}const ge=[{id:"glukosa",label:"Glukosa (C₆H₁₂O₆)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:180,re:"CH₂O",reMr:30,rm:"C₆H₁₂O₆"},{id:"etana",label:"Etana (C₂H₆)",elements:[{sym:"C",pct:80,ar:12},{sym:"H",pct:20,ar:1}],mr:30,re:"CH₃",reMr:15,rm:"C₂H₆"},{id:"asam-asetat",label:"Asam Asetat (C₂H₄O₂)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:60,re:"CH₂O",reMr:30,rm:"C₂H₄O₂"}];function _t(e,t){let r=e.defaultTab==="empirical"?"empirical":"gas",a=1,s=0,n=1,i=ge[0];const p=.082057,d=()=>{t.querySelectorAll("[data-sw-tab]").forEach(f=>{const h=f;h.className=h.dataset.swTab===r?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const b=t.querySelector('[data-role="sw-body"]');if(r==="gas"){const f=s+273.15,h=a*p*f/n,w=Math.abs(s-0)<.5&&Math.abs(n-1)<.05?"STP (0 °C, 1 atm → 22,4 L/mol)":Math.abs(s-25)<.5&&Math.abs(n-1)<.05?"RTP (25 °C, 1 atm → 24,4 L/mol)":Math.abs(s-0)<.5&&Math.abs(n-.987)<.02?"IUPAC Modern (0 °C, 1 bar → 22,7 L/mol)":"Kondisi Umum (PV = nRT)",M=Math.min(94,Math.max(8,h/60*94));b.innerHTML=`
        <div class="space-y-3">
          <div class="flex flex-wrap gap-1.5">
            <button type="button" data-gas-preset="stp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">STP (0 °C, 1 atm)</button>
            <button type="button" data-gas-preset="rtp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">RTP (25 °C, 1 atm)</button>
            <button type="button" data-gas-preset="highp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">Tekanan 2 atm</button>
          </div>
          <svg viewBox="0 0 380 155" class="w-full rounded-xl border border-hairline bg-surface">
            <rect x="28" y="24" width="66" height="108" rx="6" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
            <rect x="30" y="${130-M}" width="62" height="${M}" rx="4" fill="var(--accent-primary)" opacity="0.35" />
            <rect x="26" y="${126-M}" width="70" height="7" rx="2" fill="#334155" />
            <text x="61" y="146" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${h.toFixed(1).replace(".",",")} L</text>

            <text x="122" y="34" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${w}</text>
            <text x="122" y="60" font-size="12" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">V = (n × R × T) / P</text>
            <text x="122" y="82" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = ${a.toFixed(1).replace(".",",")} mol · T = ${f.toFixed(1).replace(".",",")} K · P = ${n.toFixed(1).replace(".",",")} atm</text>
            <text x="122" y="106" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">V = ${h.toFixed(2).replace(".",",")} Liter</text>
            <text x="122" y="126" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">Vₘ aktual = ${(h/a).toFixed(2).replace(".",",")} L/mol</text>
          </svg>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <label class="space-y-1"><span class="text-muted">Mol (n): ${a.toFixed(1)}</span><input data-sw-n type="range" min="0.5" max="2.5" step="0.5" value="${a}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Suhu (°C): ${s}</span><input data-sw-t type="range" min="0" max="100" step="5" value="${s}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Tekanan (atm): ${n.toFixed(1)}</span><input data-sw-p type="range" min="0.5" max="3.0" step="0.5" value="${n}" class="w-full pk-range" /></label>
          </div>
        </div>`;return}const o=i.elements.map(f=>({...f,mol:f.pct/f.ar})),u=Math.min(...o.map(f=>f.mol)),c=Math.round(i.mr/i.reMr);b.innerHTML=`
      <div class="space-y-3">
        <div class="flex flex-wrap gap-1.5">
          ${ge.map(f=>`<button type="button" data-emp="${f.id}" class="px-2.5 py-1 rounded-lg border text-[11px] font-mono ${f.id===i.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-surface text-muted hover:text-ink"}">${f.label}</button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-surface overflow-x-auto">
          <table class="w-full text-left text-xs font-mono">
            <thead class="bg-canvas border-b border-hairline text-muted">
              <tr><th class="p-2.5">Unsur</th><th class="p-2.5">% (g/100 g)</th><th class="p-2.5">Ar</th><th class="p-2.5">Mol (m/Ar)</th><th class="p-2.5">Rasio Bulat</th></tr>
            </thead>
            <tbody class="divide-y divide-hairline">
              ${o.map(f=>`<tr>
                    <td class="p-2.5 font-bold text-accent">${f.sym}</td>
                    <td class="p-2.5">${f.pct.toFixed(2).replace(".",",")}%</td>
                    <td class="p-2.5">${f.ar}</td>
                    <td class="p-2.5">${f.mol.toFixed(2).replace(".",",")}</td>
                    <td class="p-2.5 font-bold text-ink">${Math.round(f.mol/u)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="p-3 rounded-lg status-ok font-mono text-xs space-y-0.5">
          <p><strong>Rumus Empiris (RE):</strong> ${i.re} (Mr = ${i.reMr} g/mol)</p>
          <p><strong>Kelipatan k = Mr / Mr(RE):</strong> ${i.mr} / ${i.reMr} = ${c} → <strong>Rumus Molekul: ${i.rm}</strong></p>
        </div>
      </div>`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        <button type="button" data-sw-tab="gas">Gas Ideal &amp; STP/RTP</button>
        <button type="button" data-sw-tab="empirical">Rumus Empiris &amp; Molekul</button>
      </div>
      <div data-role="sw-body"></div>
    </div>
  `;const l=b=>{const o=b.target,u=o.closest("[data-sw-tab]");if((u==null?void 0:u.dataset.swTab)==="gas"||(u==null?void 0:u.dataset.swTab)==="empirical"){r=u.dataset.swTab,d();return}const c=o.closest("[data-gas-preset]");if(c!=null&&c.dataset.gasPreset){c.dataset.gasPreset==="stp"?(a=1,s=0,n=1):c.dataset.gasPreset==="rtp"?(a=1,s=25,n=1):(a=1,s=0,n=2),d();return}const f=o.closest("[data-emp]");if(f!=null&&f.dataset.emp){const h=ge.find(w=>w.id===f.dataset.emp);h&&(i=h,d())}},x=b=>{const o=b.target;o.matches("[data-sw-n]")?(a=Number(o.value),d()):o.matches("[data-sw-t]")?(s=Number(o.value),d()):o.matches("[data-sw-p]")&&(n=Number(o.value),d())};return t.addEventListener("click",l),t.addEventListener("input",x),d(),()=>{t.removeEventListener("click",l),t.removeEventListener("input",x)}}function F(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const me=[{id:"h2o",formula:"H₂O",label:"H₂O (H : O = 1 : 8)",el1:"H₂",el2:"O₂",r1:1,r2:8,def1:4,def2:32,max1:10,max2:64,step1:1,step2:4,gasNote:"Uap air (gas)"},{id:"fes",formula:"FeS",label:"FeS (Fe : S = 7 : 4)",el1:"Fe",el2:"S",r1:7,r2:4,def1:21,def2:16,max1:42,max2:28,step1:7,step2:4,gasNote:"Uap belerang"},{id:"cuo",formula:"CuO",label:"CuO (Cu : O = 4 : 1)",el1:"Cu",el2:"O₂",r1:4,r2:1,def1:20,def2:8,max1:32,max2:12,step1:4,step2:1,gasNote:"Gas oksigen"}];function Qt(e,t){const r=String(e.defaultCompound||"h2o");let a=me.find(w=>w.id===r)||me[0],s=a.def1,n=a.def2,i=!0;const p=()=>{const w=s/a.r1,M=n/a.r2,v=Math.min(w,M),y=v*a.r1,k=v*a.r2,S=y+k,A=Math.max(0,s-y),L=Math.max(0,n-k),j=s+n,C=i?0:Math.min(j*.25,k*.35+L*.5),B=Math.max(0,j-C);t.querySelectorAll("[data-bl-sys]").forEach(_=>{const G=_,ne=G.dataset.blSys==="closed"===i;G.className=ne?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink text-[11px]"}),t.querySelectorAll("[data-bl-comp]").forEach(_=>{const G=_,ne=G.dataset.blComp===a.id;G.className=ne?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const R=Math.max(1,j),O=Math.round(S/R*100),z=Math.round((A+L)/R*100),P=Math.max(0,Math.round(C/R*100)),J=t.querySelector('[data-role="bl-stage"]');J.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Balance & Flask -->
        <text x="108" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${i?"SISTEM TERTUTUP (TERSUMBAT)":"SISTEM TERBUKA (GAS LEPAS)"}</text>
        ${i?`<ellipse cx="108" cy="48" rx="18" ry="15" fill="var(--accent-primary)" opacity="0.28" stroke="var(--accent-primary)" stroke-width="1.6" class="pk-bob" />
               <rect x="96" y="61" width="24" height="9" rx="2" fill="#B45309" />`:`<g class="pk-vapor">
                 <path d="M 100 62 Q 95 48 103 36" fill="none" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3 2" />
                 <path d="M 114 62 Q 120 46 112 34" fill="none" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3 2" />
               </g>
               <text x="108" y="29" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--accent-amber)">${F(a.gasNote||"gas keluar")}</text>`}
        <!-- Erlenmeyer flask -->
        <path d="M 96 70 L 96 90 L 66 136 Q 63 142 70 142 L 146 142 Q 153 142 150 136 L 120 90 L 120 70" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
        <path d="M 76 122 L 140 122 L 147 137 Q 149 140 144 140 L 72 140 Q 67 140 69 137 Z" fill="var(--accent-primary)" opacity="0.38" />
        <text x="108" y="135" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${F(a.formula)}</text>

        <!-- Digital Analytical Balance -->
        <rect x="52" y="143" width="112" height="6" rx="2" fill="var(--border-hairline)" />
        <path d="M 42 151 L 174 151 L 182 188 L 34 188 Z" fill="var(--bg-subtle)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <rect x="56" y="159" width="104" height="22" rx="4" fill="#0F172A" />
        <text x="108" y="174" text-anchor="middle" font-size="11.5" font-family="JetBrains Mono" font-weight="700" fill="${i?"#4ADE80":"#FBBF24"}">${B.toFixed(1).replace(".",",")} g</text>
        <text x="108" y="199" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Awal: ${j.toFixed(1).replace(".",",")} g · Terbaca: ${B.toFixed(1).replace(".",",")} g</text>

        <!-- Mass Breakdown Panel (right) -->
        <text x="302" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">NERACA MASSA (${F(a.el1)} : ${F(a.el2)} = ${a.r1} : ${a.r2})</text>
        <rect x="206" y="34" width="194" height="156" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />

        <text x="218" y="54" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Produk ${F(a.formula)}: <tspan font-weight="700" fill="var(--accent-primary)">${S.toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="60" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="60" width="${Math.max(0,Math.round(O*1.7))}" height="12" rx="4" fill="var(--accent-primary)" />

        <text x="218" y="92" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Sisa ${A>.01?F(a.el1):L>.01?F(a.el2):"tidak ada"}: <tspan font-weight="700" fill="var(--accent-amber)">${(A+L).toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="98" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="98" width="${Math.max(0,Math.round(z*1.7))}" height="12" rx="4" fill="var(--accent-amber)" />

        ${C>0?`<text x="218" y="128" font-size="8.5" font-family="JetBrains Mono" fill="#B91C1C">Gas lepas (tidak tertimbang): ${C.toFixed(1).replace(".",",")} g</text>
               <rect x="218" y="134" width="170" height="10" rx="4" fill="var(--bg-subtle)" />
               <rect x="218" y="134" width="${Math.max(4,Math.round(P*1.7))}" height="10" rx="4" fill="#DC2626" opacity="0.7" />`:'<text x="218" y="132" font-size="8.5" font-family="JetBrains Mono" fill="var(--status-ok-ink)">Tidak ada gas yang hilang ke udara.</text>'}

        <line x1="218" y1="154" x2="388" y2="154" stroke="var(--border-hairline)" stroke-width="1" />
        <text x="218" y="169" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Bereaksi: ${y.toFixed(1).replace(".",",")} g ${F(a.el1)} + ${k.toFixed(1).replace(".",",")} g ${F(a.el2)}</text>
        <text x="218" y="182" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Total kekal = ${(S+A+L).toFixed(1).replace(".",",")} g (produk + sisa)</text>
      </svg>
    `,t.querySelector('[data-role="bl-summary"]').textContent=i?`Lavoisier terpenuhi: massa awal (${j.toFixed(1).replace(".",",")} g) = produk (${S.toFixed(1).replace(".",",")} g) + sisa (${(A+L).toFixed(1).replace(".",",")} g).`:`Di wadah terbuka, neraca tampak turun ${C.toFixed(1).replace(".",",")} g karena gas lepas — massa total alam semesta tetap ${j.toFixed(1).replace(".",",")} g.`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih senyawa Proust">
          ${me.map(w=>`<button type="button" data-bl-comp="${w.id}">${F(w.label)}</button>`).join("")}
        </div>
        <div class="flex gap-1.5" role="group" aria-label="Jenis sistem">
          <button type="button" data-bl-sys="closed">Sistem Tertutup</button>
          <button type="button" data-bl-sys="open">Sistem Terbuka</button>
        </div>
      </div>
      <div data-role="bl-stage"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l1">${F(a.el1)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v1">${s}</strong></span>
          <input data-role="bl-m1" type="range" min="${a.step1}" max="${a.max1}" step="${a.step1}" value="${s}" class="w-full pk-range" />
        </label>
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l2">${F(a.el2)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v2">${n}</strong></span>
          <input data-role="bl-m2" type="range" min="${a.step2}" max="${a.max2}" step="${a.step2}" value="${n}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="bl-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const d=t.querySelector('[data-role="bl-m1"]'),l=t.querySelector('[data-role="bl-m2"]'),x=t.querySelector('[data-role="bl-v1"]'),b=t.querySelector('[data-role="bl-v2"]'),o=t.querySelector('[data-role="bl-l1"]'),u=t.querySelector('[data-role="bl-l2"]'),c=()=>{s=Number(d.value),x.textContent=String(s),p()},f=()=>{n=Number(l.value),b.textContent=String(n),p()},h=w=>{const M=w.target,v=M.closest("[data-bl-sys]");if(v!=null&&v.dataset.blSys){i=v.dataset.blSys==="closed",p();return}const y=M.closest("[data-bl-comp]");if(y!=null&&y.dataset.blComp){const k=me.find(S=>S.id===y.dataset.blComp);if(!k)return;a=k,s=k.def1,n=k.def2,d.min=String(k.step1),d.max=String(k.max1),d.step=String(k.step1),d.value=String(s),l.min=String(k.step2),l.max=String(k.max2),l.step=String(k.step2),l.value=String(n),o.textContent=k.el1,u.textContent=k.el2,x.textContent=String(s),b.textContent=String(n),p()}};return d.addEventListener("input",c),l.addEventListener("input",f),t.addEventListener("click",h),p(),()=>{d.removeEventListener("input",c),l.removeEventListener("input",f),t.removeEventListener("click",h)}}const ye=[{id:"co",label:"CO vs CO₂",el1:"C",el2:"O",c1Name:"CO",c1M1:12,c1M2:16,c2Name:"CO₂",c2M1:24,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"no",label:"NO vs NO₂",el1:"N",el2:"O",c1Name:"NO",c1M1:14,c1M2:16,c2Name:"NO₂",c2M1:28,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"so",label:"SO₂ vs SO₃",el1:"S",el2:"O",c1Name:"SO₂",c1M1:32,c1M2:32,c2Name:"SO₃",c2M1:16,c2M2:24,ratioText:"2 : 3",c1Atoms:[1,2],c2Atoms:[1,3]},{id:"feo",label:"FeO vs Fe₂O₃",el1:"Fe",el2:"O",c1Name:"FeO",c1M1:56,c1M2:16,c2Name:"Fe₂O₃",c2M1:112,c2M2:48,ratioText:"2 : 3",c1Atoms:[1,1],c2Atoms:[2,3]}];function Vt(e){let t=ye[0],r=!1;const a=(i,p,d,l,x,b)=>{const o=[];for(let u=0;u<d;u++){const c=i-10+u*16-(d-1)*8;o.push(`<circle cx="${c}" cy="${p}" r="8" fill="#0F5C59" /><text x="${c}" y="${p+3}" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${F(x)}</text>`)}for(let u=0;u<l;u++){const c=i+10+u*14-(l-1)*6,f=p+(u%2===0?-12:12);o.push(`<circle cx="${c}" cy="${f}" r="6.5" fill="#B45309" /><text x="${c}" y="${f+2.5}" text-anchor="middle" font-size="6" font-family="JetBrains Mono" font-weight="700" fill="#fff">${F(b)}</text>`)}return o.join("")},s=()=>{const i=r?t.c1M1/t.c2M1:1,p=t.c2M1*i,d=t.c2M2*i,l=Math.max(t.c1M1,t.c1M2,p,d);e.querySelectorAll("[data-dl-pair]").forEach(o=>{const u=o;u.className=u.dataset.dlPair===t.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const x=e.querySelector('[data-role="dl-eq-btn"]');x.className=r?"px-3 py-1 rounded-lg border border-accent bg-status-ok text-accent text-[11px] font-bold":"px-3 py-1 rounded-lg border border-amberlab/60 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle",x.textContent=r?`Massa ${t.el1} Sudah Sama (${t.c1M1} g)`:`Samakan Massa ${t.el1}`;const b=e.querySelector('[data-role="dl-stage"]');b.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Compound 1 -->
        <rect x="16" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />
        <text x="109" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa I: ${F(t.c1Name)}</text>
        ${a(109,64,t.c1Atoms[0],t.c1Atoms[1],t.el1,t.el2)}
        <text x="28" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${F(t.el1)}: ${t.c1M1} g</text>
        <rect x="86" y="94" width="${Math.max(8,Math.round(t.c1M1/l*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="28" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${F(t.el2)}: ${t.c1M2} g</text>
        <rect x="86" y="114" width="${Math.max(8,Math.round(t.c1M2/l*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Compound 2 -->
        <rect x="218" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="${r?"var(--accent-primary)":"var(--border-hairline)"}" stroke-width="${r?"2":"1.4"}" />
        <text x="311" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa II: ${F(t.c2Name)}</text>
        ${a(311,64,t.c2Atoms[0],t.c2Atoms[1],t.el1,t.el2)}
        <text x="230" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${F(t.el1)}: ${p.toFixed(0)} g</text>
        <rect x="288" y="94" width="${Math.max(8,Math.round(p/l*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="230" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${F(t.el2)}: ${d.toFixed(0)} g</text>
        <rect x="288" y="114" width="${Math.max(8,Math.round(d/l*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Ratio Strip -->
        <rect x="16" y="148" width="388" height="24" rx="7" fill="${r?"var(--status-ok-bg)":"var(--bg-subtle)"}" />
        <text x="210" y="164" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="${r?"var(--accent-primary)":"var(--ink-secondary)"}">
          ${r?`Massa ${F(t.el1)} tetap (${t.c1M1} g) → Rasio ${F(t.el2)} = ${t.c1M2} : ${d.toFixed(0)} = ${F(t.ratioText)} (bulat sederhana)`:`Tekan "Samakan Massa ${F(t.el1)}" untuk melihat rasio bilangan bulat massa ${F(t.el2)}`}
        </text>
      </svg>
    `};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          ${ye.map(i=>`<button type="button" data-dl-pair="${i.id}">${F(i.label)}</button>`).join("")}
        </div>
        <button type="button" data-role="dl-eq-btn"></button>
      </div>
      <div data-role="dl-stage"></div>
    </div>
  `;const n=i=>{const p=i.target,d=p.closest("[data-dl-pair]");if(d!=null&&d.dataset.dlPair){const l=ye.find(x=>x.id===d.dataset.dlPair);l&&(t=l,r=!1,s());return}p.closest('[data-role="dl-eq-btn"]')&&(r=!r,s())};return e.addEventListener("click",n),s(),()=>e.removeEventListener("click",n)}const xe=[{id:"h2o",label:"2 H₂ + O₂ → 2 H₂O(g)",equation:"2 H₂(g) + O₂(g) → 2 H₂O(g)",species:[{formula:"H₂",coef:2,side:"r",color:"#0F5C59"},{formula:"O₂",coef:1,side:"r",color:"#DC2626"},{formula:"H₂O(g)",coef:2,side:"p",color:"#2563EB"}]},{id:"nh3",label:"N₂ + 3 H₂ → 2 NH₃",equation:"N₂(g) + 3 H₂(g) → 2 NH₃(g)",species:[{formula:"N₂",coef:1,side:"r",color:"#1D4ED8"},{formula:"H₂",coef:3,side:"r",color:"#0F5C59"},{formula:"NH₃",coef:2,side:"p",color:"#B45309"}]},{id:"c3h8",label:"C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O(g)",equation:"C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)",species:[{formula:"C₃H₈",coef:1,side:"r",color:"#334155"},{formula:"O₂",coef:5,side:"r",color:"#DC2626"},{formula:"CO₂",coef:3,side:"p",color:"#0F5C59"},{formula:"H₂O(g)",coef:4,side:"p",color:"#2563EB"}]}];function Gt(e,t){const r=String(e.defaultReaction||"h2o");let a=xe.find(l=>l.id===r)||xe[0],s=10;const n=()=>{t.querySelectorAll("[data-gl-rx]").forEach(v=>{const y=v;y.className=y.dataset.glRx===a.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[10.5px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[10.5px]"});const l=a.species.reduce((v,y)=>v+y.coef,0),x=24,b=8,o=396-x-b*(a.species.length-1);let u=12,c=!1;const f=a.species.map(v=>{const y=[];v.side==="p"&&!c&&(c=!0,y.push(`<text x="${u+9}" y="94" text-anchor="middle" font-size="14" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">→</text>`),u+=x);const k=Math.max(44,Math.round(v.coef/l*o)),S=v.coef*s,A=Array.from({length:v.coef},(L,j)=>{const C=Math.min(v.coef,Math.max(1,Math.floor((k-10)/16))),B=j%C,R=Math.floor(j/C),O=u+k/2-(C-1)*14/2+B*14,z=74+R*16;return`<circle cx="${O}" cy="${z}" r="5.5" fill="${v.color}" class="pk-bob" style="animation-delay:${j*.12}s" />`}).join("");return y.push(`
          <rect x="${u}" y="42" width="${k}" height="86" rx="8" fill="var(--bg-canvas)" stroke="${v.color}" stroke-width="1.8" />
          ${A}
          <text x="${u+k/2}" y="57" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${v.color}">${F(v.formula)}</text>
          <text x="${u+k/2}" y="142" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${S} L</text>
          <text x="${u+k/2}" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">koef ${v.coef}</text>
        `),u+=k+b,y.join("")}).join(""),h=a.species.map(v=>v.coef*s).join(" : "),w=a.species.map(v=>v.coef).join(" : "),M=t.querySelector('[data-role="gl-stage"]');M.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${F(a.equation)} (P, T sama)</text>
        ${f}
        <rect x="12" y="162" width="396" height="17" rx="5" fill="var(--status-ok-bg)" />
        <text x="210" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Rasio Volume = ${h} L  =  Rasio Koefisien (${w})  =  Rasio Molekul (Avogadro)</text>
      </svg>
    `,t.querySelector('[data-role="gl-val"]').textContent=String(s)};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih reaksi gas">
        ${xe.map(l=>`<button type="button" data-gl-rx="${l.id}">${F(l.label)}</button>`).join("")}
      </div>
      <div data-role="gl-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Volume dasar 1 koefisien: <strong class="font-mono" data-role="gl-val">${s}</strong> L</span>
        <input data-role="gl-slider" type="range" min="5" max="30" step="5" value="${s}" class="flex-1 pk-range" />
      </label>
    </div>
  `;const i=t.querySelector('[data-role="gl-slider"]'),p=()=>{s=Number(i.value),n()},d=l=>{const x=l.target.closest("[data-gl-rx]");if(!(x!=null&&x.dataset.glRx))return;const b=xe.find(o=>o.id===x.dataset.glRx);b&&(a=b,n())};return i.addEventListener("input",p),t.addEventListener("click",d),n(),()=>{i.removeEventListener("input",p),t.removeEventListener("click",d)}}function Zt(e,t){const r=String(e.mode||"lavoisier-proust");return r==="dalton"?Vt(t):r==="gay-lussac-avogadro"?Gt(e,t):Qt(e,t)}const Xt={phenomenonFigure:kt,particleScene:wt,atomOrbitalDiagram:Bt,moleculeVseprView:Et,energyProfileChart:Ft,phTitrationPlot:jt,reactionEquilibriumSim:Pt,electrochemCell:zt,molBridgeSim:Ot,acidBaseDissociationSim:Jt,colligativeSim:Ut,stoichWorksheetWidget:_t,basicLawsSim:Zt};function Ge(e,t){const r=Xt[e.tipe];if(!r)return t.textContent=e.caption||"Visual tidak tersedia.",()=>{};const a=document.createElement("div");a.className="space-y-2";const s=document.createElement("div"),n=document.createElement("p");return n.className="text-xs text-muted leading-relaxed",n.textContent=e.caption,a.append(s,n),t.replaceChildren(a),r(e.config||{},s)}function E(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function D(e){return E(e).replace(/==([\s\S]+?)==/g,'<mark class="pk-stabilo">$1</mark>')}function tt(e){return String(e??"").split("||").map(r=>r.trim()).filter(Boolean).map(r=>E(r).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,'<span class="pk-frac"><span class="pk-frac-num">$1</span><span class="pk-frac-den">$2</span></span>')).map(r=>`<div class="leading-loose">${r}</div>`).join("")}function Yt(e){switch(e.tipe){case"prose":return`
        <div class="space-y-2.5">
          ${e.subjudul?`<h3 class="font-serif text-lg font-bold text-ink">${E(e.subjudul)}</h3>`:""}
          ${e.paragraf.map(t=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${D(t)}</p>`).join("")}
        </div>`;case"formulaBox":return`
        <div class="rounded-xl border-2 border-accent/40 bg-surface overflow-hidden">
          <div class="px-4 py-2 bg-accent/10 border-b border-accent/20 flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-wider font-bold text-accent">${E(e.judul)}</span>
            ${e.kapanDipakai?`<span class="text-[11px] text-muted">${E(e.kapanDipakai)}</span>`:""}
          </div>
          ${e.syarat?`<div data-role="formula-syarat" class="px-4 py-2 bg-subtle/70 border-b border-hairline text-xs text-muted text-center leading-relaxed">
                   <strong class="font-semibold text-ink">Syarat berlaku:</strong> ${D(e.syarat)}
                 </div>`:""}
          <div class="px-4 py-5 bg-canvas/60 text-center">
            <div class="font-mono text-lg sm:text-xl font-bold tracking-tight text-ink space-y-2">${tt(e.rumus)}</div>
          </div>
          <div class="px-4 py-3 border-t border-hairline space-y-2">
            <p class="font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">Keterangan Simbol</p>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              ${e.keterangan.map(t=>`<li class="flex items-baseline gap-1.5">
                    <span class="px-1.5 py-0.5 rounded bg-subtle font-mono font-bold text-accent shrink-0">${E(t.simbol)}</span>
                    <span class="text-ink/90">= ${E(t.arti)}${t.satuan?` <span class="font-mono text-muted">(${E(t.satuan)})</span>`:""}</span>
                  </li>`).join("")}
            </ul>
            ${e.catatan?`<p class="pt-2 mt-2 border-t border-hairline text-xs text-amberlab leading-relaxed text-justify"><strong class="font-semibold">Catatan:</strong> ${D(e.catatan)}</p>`:""}
          </div>
        </div>`;case"comparisonTable":return`
        <div class="rounded-xl border border-hairline bg-surface overflow-hidden">
          ${e.judul?`<div class="px-4 py-2.5 bg-subtle border-b border-hairline font-serif text-base font-bold text-ink">${E(e.judul)}</div>`:""}
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-[13px]">
              <thead class="bg-canvas border-b border-hairline font-mono text-[11px] uppercase text-muted">
                <tr>${e.kolom.map(t=>`<th class="px-3.5 py-2.5 font-semibold whitespace-nowrap">${E(t)}</th>`).join("")}</tr>
              </thead>
              <tbody class="divide-y divide-hairline">
                ${e.baris.map(t=>`<tr class="hover:bg-subtle/40">
                      ${t.map((r,a)=>`<td class="px-3.5 py-2.5 align-top ${a===0?"font-semibold text-ink whitespace-nowrap":"text-ink/90"}">${D(r)}</td>`).join("")}
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
          ${e.catatan?`<p class="px-4 py-2.5 border-t border-hairline text-xs text-muted bg-canvas/50 text-justify">${D(e.catatan)}</p>`:""}
        </div>`;case"workedRule":return`
        <div class="rounded-xl border border-hairline bg-surface p-4 sm:p-5 space-y-3">
          <p class="font-serif text-base font-bold text-ink">${E(e.judul)}</p>
          <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed text-justify">
            ${e.langkah.map(t=>`<li>${D(t)}</li>`).join("")}
          </ol>
          ${e.kesimpulan?`<p class="px-3.5 py-2 rounded-lg status-ok font-mono text-xs font-semibold">${D(e.kesimpulan)}</p>`:""}
        </div>`;case"misconceptionCards":return`
        <div class="space-y-3">
          ${e.judul?`<h3 class="font-serif text-lg font-bold text-ink">${E(e.judul)}</h3>`:""}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${e.item.map(t=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline border-l-4 border-l-amberlab space-y-2">
                <p class="font-mono text-[10px] uppercase tracking-wider text-amberlab font-bold">Luruskan Miskonsepsi</p>
                <p class="text-xs text-muted line-through">${E(t.salah)}</p>
                <p class="text-sm font-semibold text-ink">${D(t.benar)}</p>
                <p class="text-xs text-muted leading-relaxed text-justify">${D(t.alasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"applicationCards":return`
        <div class="space-y-3">
          ${e.judul?`<h3 class="font-serif text-lg font-bold text-ink">${E(e.judul)}</h3>`:""}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${e.item.map(t=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline space-y-1.5">
                ${t.tag?`<span class="inline-block px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-accent font-semibold">${E(t.tag)}</span>`:""}
                <p class="font-serif text-base font-bold text-ink leading-snug">${E(t.konteks)}</p>
                <p class="text-xs text-muted leading-relaxed text-justify">${D(t.penjelasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"callout":return`
        <div class="p-4 rounded-r-xl border border-hairline border-l-4 ${e.gaya==="warn"?"border-l-amberlab bg-subtle/60":e.gaya==="tip"?"border-l-accent bg-subtle/60":"border-l-hairline bg-surface"} space-y-1">
          <p class="font-mono text-[11px] uppercase tracking-wider font-bold text-ink">${E(e.judul)}</p>
          <p class="text-sm text-ink/90 leading-relaxed text-justify">${D(e.isi)}</p>
        </div>`;case"selfCheck":return`
        <details class="rounded-xl border border-hairline bg-surface p-4 space-y-2">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Cek Pikiran: ${E(e.pertanyaan)}</summary>
          <p class="pt-2 border-t border-hairline text-xs text-muted leading-relaxed text-justify"><strong>Petunjuk:</strong> ${D(e.petunjuk)}</p>
        </details>`}}function Ze(e,t){const r=e.nodes.find(a=>a.id===t)||e.nodes[0];return`
    <div class="rounded-xl border border-hairline bg-surface p-5 space-y-4" data-role="concept-map">
      <div class="space-y-1">
        <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">Peta Konsep Interaktif</p>
        <h3 class="font-serif text-xl font-bold text-ink">${E(e.judul)}</h3>
        ${e.deskripsi?`<p class="text-xs text-muted">${E(e.deskripsi)}</p>`:""}
      </div>
      <div class="flex flex-wrap gap-2">
        ${e.nodes.map((a,s)=>{const n=(r==null?void 0:r.id)===a.id;return`<button type="button" data-map-node="${E(a.id)}" class="px-3 py-2 rounded-lg border text-xs font-semibold transition-colors text-left ${n?"border-accent bg-accent text-white":"border-hairline bg-canvas text-ink hover:border-accent"}"><span class="font-mono mr-1.5 opacity-80">0${s+1}</span>${E(a.label)}</button>`}).join("")}
      </div>
      ${r?`<div class="p-4 rounded-lg bg-canvas border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
               <div class="space-y-1">
                 <p class="font-semibold text-sm text-ink">${E(r.label)}</p>
                 <p class="text-xs text-muted leading-relaxed text-justify">${D(r.ringkasan)}</p>
               </div>
               ${typeof r.targetStepIndex=="number"?`<button type="button" data-jump-concept="${r.targetStepIndex}" class="shrink-0 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold">Pelajari →</button>`:""}
             </div>`:""}
    </div>`}function Wt(e){var s;const t=e.ringkasanRumus||[],r=e.konstanta||[],a=((s=e.petaKonsep)==null?void 0:s.nodes)||[];return`
    <div data-role="ref-drawer" class="hidden fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Referensi Rumus, Konstanta, dan Peta Konsep">
      <div data-role="ref-backdrop" class="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
      <aside class="relative z-10 w-full max-w-md bg-surface border-l border-hairline h-full overflow-y-auto p-5 sm:p-6 space-y-6 shadow-2xl">
        <div class="flex items-center justify-between gap-3 border-b border-hairline pb-3">
          <div>
            <p class="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">Referensi Cepat</p>
            <h2 class="font-serif text-xl font-bold text-ink">Rumus, Konstanta &amp; Peta</h2>
          </div>
          <button type="button" data-role="close-ref" class="px-2.5 py-1 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tutup</button>
        </div>

        ${t.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Ringkasan Rumus</h3>
                 ${t.map(n=>`<div class="p-3 rounded-lg border border-hairline bg-canvas space-y-1">
                       <p class="text-[11px] font-semibold text-accent">${E(n.label)}</p>
                       <div class="font-mono text-sm font-bold text-ink">${tt(n.rumus)}</div>
                       <p class="text-[11px] text-muted text-justify">${E(n.keterangan)}</p>
                     </div>`).join("")}
               </section>`:""}

        ${r.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Konstanta &amp; Data Acuan</h3>
                 <div class="rounded-lg border border-hairline overflow-hidden">
                   <table class="w-full text-left text-xs">
                     <tbody class="divide-y divide-hairline">
                       ${r.map(n=>`<tr>
                             <td class="px-3 py-2 font-mono font-bold text-accent whitespace-nowrap">${E(n.simbol)}</td>
                             <td class="px-3 py-2 font-mono text-ink">${E(n.nilai)}</td>
                             <td class="px-3 py-2 text-muted text-[11px]">${E(n.catatan||"")}</td>
                           </tr>`).join("")}
                     </tbody>
                   </table>
                 </div>
               </section>`:""}

        ${a.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Navigasi Peta Konsep</h3>
                 <div class="space-y-1.5">
                   ${a.map((n,i)=>`<button type="button" data-drawer-jump="${typeof n.targetStepIndex=="number"?n.targetStepIndex:i}" class="w-full text-left p-2.5 rounded-lg border border-hairline bg-canvas hover:border-accent transition-colors space-y-0.5">
                         <p class="text-xs font-semibold text-ink"><span class="font-mono text-accent mr-1.5">0${i+1}</span>${E(n.label)}</p>
                         <p class="text-[11px] text-muted line-clamp-2">${E(n.ringkasan)}</p>
                       </button>`).join("")}
                 </div>
               </section>`:""}
        <p class="text-[11px] text-muted border-t border-hairline pt-3">Drawer ini hanya memuat rumus, konstanta, dan kerangka konsep—tidak menampilkan kunci jawaban soal.</p>
      </aside>
    </div>`}const ea="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function g(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ta(e){return e==="teori"?"Soal Teori":e==="penerapan"?"Penerapan":"Perhitungan"}function aa(e,t){var Me,Se,Ce,Le,Be,Ee,Fe,Ae,He,Te,je,Ne,Pe,ze,qe;const r=!!e.praktikum,a=!r&&!!e.ayatOfTheDay,s=!!((Me=e.ringkasanRumus)!=null&&Me.length||(Se=e.konstanta)!=null&&Se.length||(Le=(Ce=e.petaKonsep)==null?void 0:Ce.nodes)!=null&&Le.length),n=r?[{key:"fenomena",label:"Fenomena"},{key:"konsep",label:"Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"praktikum",label:"Praktikum & LKPD"},{key:"latihan",label:"Latihan Mandiri"},{key:"evaluasi",label:"Evaluasi & Kirim"}]:[{key:"fenomena",label:"Fenomena & Peta"},{key:"konsep",label:"Materi & Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"latihan",label:"Latihan Uraian"},{key:"evaluasi",label:"Evaluasi PG"},{key:"refleksi-kirim",label:"Refleksi & Kirim"}],i=m=>n.findIndex($=>$.key===m);let p=!a,d=0,l=0,x=(Fe=(Ee=(Be=e.petaKonsep)==null?void 0:Be.nodes)==null?void 0:Ee[0])==null?void 0:Fe.id,b=null;const o=`pk_quiz_draft_${e.id}`,u=e.evaluasi.map(()=>null);let c=null;const f=a&&e.ayatOfTheDay?`
    <section data-role="opening-cover" class="${p?"hidden ":""}min-h-screen flex flex-col bg-canvas pk-cover-enter">
      <div class="max-w-6xl w-full mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 border-b border-hairline">
        <a href="./index.html" class="text-xs font-medium text-accent hover:underline">← Kembali ke Alur Belajar</a>
        <button data-action="toggle-theme" type="button" class="px-3 py-1.5 rounded-lg border border-hairline bg-surface text-xs text-muted hover:text-ink">Tema</button>
      </div>
      <div class="flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <div class="max-w-3xl w-full text-center space-y-6">
          <div class="space-y-1">
            <p class="font-arabic text-2xl sm:text-3xl text-accent">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
            <p class="text-xs italic text-muted">Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang</p>
          </div>
          <div class="space-y-3">
            <p class="inline-block px-3 py-1 rounded-full bg-subtle border border-hairline font-mono tabular-nums text-[11px] uppercase tracking-wider text-accent font-semibold">
              Kelas ${g(e.meta.kelas)} &middot; Fase ${g(e.meta.fase)}${e.meta.semester?` &middot; Semester ${g(e.meta.semester)}`:""} &middot; ${e.meta.estimasiMenit} menit
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl font-bold leading-tight text-ink">${g(e.meta.judul)}</h1>
            <p class="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">${g(e.meta.subjudul)}</p>
          </div>
          <div class="p-5 sm:p-7 rounded-2xl bg-surface border border-hairline space-y-3.5 text-center" data-role="ayat-of-the-day">
            <p class="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">Ayat of the Day &middot; Tadabbur Ilmiah</p>
            <p class="font-arabic text-2xl sm:text-[28px] text-ink leading-loose">${g(e.ayatOfTheDay.arab)}</p>
            <p class="text-sm sm:text-[15px] italic text-ink/90 max-w-2xl mx-auto leading-relaxed">${g(e.ayatOfTheDay.arti)}</p>
            <p class="font-mono text-xs text-muted">${g(e.ayatOfTheDay.sumber)}</p>
            ${e.ayatOfTheDay.tadabbur?`<p class="pt-3 border-t border-hairline text-xs sm:text-sm text-muted max-w-2xl mx-auto leading-relaxed text-justify">${g(e.ayatOfTheDay.tadabbur)}</p>`:""}
          </div>
          <div class="pt-2">
            <button type="button" data-action="start-learning" class="px-8 py-3 rounded-xl bg-accent text-white font-semibold text-sm shadow-sm hover:opacity-95 transition-opacity">
              Mulai Belajar →
            </button>
          </div>
        </div>
      </div>
    </section>`:"";t.innerHTML=`
    ${f}
    <div data-role="reader-shell" class="${p?"":"hidden "}pk-reader-enter">
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div class="min-w-0">
            <div class="flex items-center gap-3">
              <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Alur Belajar</a>
              ${a?'<button type="button" data-action="show-cover" class="text-xs text-muted hover:text-accent">Pembuka</button>':""}
            </div>
            <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${g(e.meta.judul)}</h1>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${s?'<button type="button" data-role="open-ref" class="px-3 py-1.5 rounded-lg border border-accent/40 bg-subtle/60 text-accent text-xs font-semibold hover:bg-accent hover:text-white transition-colors">Rumus &amp; Peta</button>':""}
            <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
          </div>
        </div>
        <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto" aria-label="Tahapan pembelajaran">
          ${n.map((m,$)=>`
            <button type="button" data-stage-btn="${$}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
              <span class="font-mono tabular-nums mr-1.5">0${$+1}</span>${g(m.label)}
            </button>`).join("")}
        </nav>
      </header>
      <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        ${n.map((m,$)=>`<section data-stage-panel="${$}" data-stage-key="${m.key}" class="${$===0?"":"hidden "}space-y-6"></section>`).join("")}
        <div class="mt-10 pt-5 border-t border-hairline flex items-center justify-between">
          <button type="button" data-nav="prev" class="px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium disabled:opacity-40">Sebelumnya</button>
          <span data-role="stage-indicator" class="font-mono tabular-nums text-xs text-muted"></span>
          <button type="button" data-nav="next" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium disabled:opacity-40">Lanjut</button>
        </div>
      </main>
    </div>
    ${s?Wt(e):""}
  `;const h=m=>t.querySelector(`[data-stage-key="${m}"]`),w=h("fenomena"),v=!!!e.ayatOfTheDay&&r&&!!e.fenomena.integrasiIslam;w.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono tabular-nums text-xs uppercase tracking-wider text-accent">
          Kelas ${g(e.meta.kelas)} &middot; Fase ${g(e.meta.fase)}${e.meta.semester?` &middot; Semester ${g(e.meta.semester)}`:""} &middot; ${e.meta.estimasiMenit} menit
        </p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${g(e.fenomena.pertanyaanPemantik)}</h2>
        ${e.fenomena.narasi.map(m=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${D(m)}</p>`).join("")}
        ${v&&e.fenomena.integrasiIslam?`<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${g(e.fenomena.integrasiIslam.arab)}</p>
                <p class="text-xs italic text-muted">${g(e.fenomena.integrasiIslam.arti)} (${g(e.fenomena.integrasiIslam.sumber)})</p>
              </blockquote>`:""}
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
    ${(Ae=e.meta.tujuanPembelajaran)!=null&&Ae.length||(He=e.meta.prasyarat)!=null&&He.length||(Te=e.meta.kataKunci)!=null&&Te.length?`<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
             ${(je=e.meta.tujuanPembelajaran)!=null&&je.length?`<div class="lg:col-span-7 p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
                      <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-bold">Tujuan Pembelajaran</p>
                      <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed">
                        ${e.meta.tujuanPembelajaran.map(m=>`<li>${g(m)}</li>`).join("")}
                      </ol>
                    </div>`:""}
             <div class="${(Ne=e.meta.tujuanPembelajaran)!=null&&Ne.length?"lg:col-span-5":"lg:col-span-12"} p-5 rounded-xl bg-surface border border-hairline space-y-3">
               ${(Pe=e.meta.prasyarat)!=null&&Pe.length?`<div class="space-y-1.5">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Prasyarat</p>
                        <ul class="list-disc pl-4 space-y-1 text-xs text-ink/90">
                          ${e.meta.prasyarat.map(m=>`<li>${g(m)}</li>`).join("")}
                        </ul>
                      </div>`:""}
               ${(ze=e.meta.kataKunci)!=null&&ze.length?`<div class="space-y-1.5 pt-2 border-t border-hairline">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Kata Kunci</p>
                        <div class="flex flex-wrap gap-1.5">
                          ${e.meta.kataKunci.map(m=>`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[11px] text-ink">${g(m)}</span>`).join("")}
                        </div>
                      </div>`:""}
             </div>
           </div>`:""}
    ${e.petaKonsep?`<div data-role="concept-map-slot">${Ze(e.petaKonsep,x)}</div>`:""}
  `;const y=w.querySelector('[data-role="phenomenon-slot"]');Ge({tipe:"phenomenonFigure",config:e.fenomena.gambar,caption:e.fenomena.gambar.caption},y);const k=h("konsep"),S=()=>{var le;b&&(b(),b=null);const m=e.langkahKonsep[l];if(!m){k.innerHTML='<p class="text-sm text-muted">Belum ada langkah konsep untuk materi ini.</p>';return}const $=m.layout||(m.visual?"split":"wide"),N=(m.blok||[]).map(Yt).join(""),H=`
      ${m.paragraf.map(ee=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${D(ee)}</p>`).join("")}
      ${(le=m.poinKunci)!=null&&le.length?`<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${m.poinKunci.map(ee=>`<li>${g(ee)}</li>`).join("")}</ul>`:""}
      ${N}
      ${m.miskonsepsi?`<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
              <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
              <p class="text-xs text-muted line-through">${g(m.miskonsepsi.salah)}</p>
              <p class="text-sm font-semibold text-ink">${g(m.miskonsepsi.benar)}</p>
              <p class="text-xs text-muted">${g(m.miskonsepsi.alasan)}</p>
            </div>`:""}
      ${m.cekPaham?`<div class="pt-3 border-t border-hairline text-xs space-y-1">
              <p class="font-semibold text-ink">Cek Pikiran: ${g(m.cekPaham.pertanyaan)}</p>
              <p class="text-muted">${g(m.cekPaham.petunjuk)}</p>
            </div>`:""}
    `,I=`
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
        <p class="font-mono tabular-nums text-xs text-muted">Sub-materi ${l+1} / ${e.langkahKonsep.length}</p>
        <div class="flex flex-wrap gap-1.5">
          ${e.langkahKonsep.map((ee,te)=>`<button type="button" data-concept-btn="${te}" title="${g(ee.judul)}" class="min-w-[28px] h-7 px-2 rounded border text-xs font-mono tabular-nums ${te===l?"bg-accent text-white border-accent font-bold":"border-hairline bg-surface text-muted hover:border-accent"}">${te+1}</button>`).join("")}
        </div>
      </div>
    `;let Z="";$==="wide"?Z=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${g(m.judul)}</h2>
          ${m.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="space-y-5">${H}</div>
        </div>
      `:$==="visual-top"?Z=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${g(m.judul)}</h2>
          ${m.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="max-w-4xl space-y-5">${H}</div>
        </div>
      `:Z=`
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="${m.visual?"lg:col-span-6 order-2 lg:order-1":"lg:col-span-12"} space-y-4">
            <h2 class="font-serif text-2xl font-bold leading-snug">${g(m.judul)}</h2>
            ${H}
          </div>
          ${m.visual?'<div class="lg:col-span-6 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
        </div>
      `;const se=`
      <div class="pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2 text-xs">
        <button type="button" data-concept-nav="prev" ${l===0?"disabled":""} class="px-3 py-1.5 rounded-lg border border-hairline bg-surface font-medium disabled:opacity-40 hover:border-accent">← Sub-materi Sebelumnya</button>
        <button type="button" data-concept-nav="next" ${l>=e.langkahKonsep.length-1?"disabled":""} class="px-3 py-1.5 rounded-lg border border-accent/50 bg-surface text-accent font-semibold disabled:opacity-40 hover:bg-accent hover:text-white transition-colors">Sub-materi Berikutnya →</button>
      </div>
    `;k.innerHTML=`${I}${Z}${se}`;const W=k.querySelector('[data-role="concept-visual"]');W&&m.visual&&(b=Ge(m.visual,W))};S();const A=h("contoh");A.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap (meliputi soal perhitungan, teori, dan penerapan). Buka tiap pembahasan setelah mencoba menalar sendiri.</p>
    </div>
    ${e.contohSoal.map((m,$)=>{var N;return`
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="font-mono tabular-nums text-xs text-accent font-semibold">Contoh ${$+1} &middot; ${g(m.judul)}</p>
          ${m.kategori?`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] font-semibold text-ink">${ta(m.kategori)}</span>`:""}
        </div>
        <p class="text-[15px] leading-relaxed font-medium">${g(m.soal)}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2.5 text-sm">
            ${(N=m.diketahui)!=null&&N.length?`<p><strong class="text-ink">Diketahui:</strong> ${m.diketahui.map(g).join("; ")}</p>`:""}
            <p><strong class="text-ink">Strategi:</strong> ${g(m.strategi)}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs leading-relaxed">${m.langkahPenyelesaian.map(H=>`<li>${g(H)}</li>`).join("")}</ol>
            <p class="pt-2 px-3 py-2 rounded-lg status-ok font-semibold font-mono text-xs">Jawaban Akhir: ${g(m.jawabanAkhir)}</p>
          </div>
        </details>
      </article>`}).join("")}
  `;const L=(qe=e.praktikum)!=null&&qe.labFile?We(e.praktikum.labFile):null,j=h("praktikum");j&&e.praktikum&&(j.innerHTML=`
      <div class="space-y-1">
        <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
        <p class="text-sm text-muted">${g(e.praktikum.petunjuk)}</p>
      </div>
      ${L?`<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="font-semibold text-sm">${g(e.praktikum.judulLab||"Laboratorium Virtual Terkait")}</p>
                <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
              </div>
              <div class="flex gap-2">
                <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
                <a data-role="lab-link" href="${g(L)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
              </div>
              <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
                <iframe data-role="inline-lab-frame" title="${g(e.praktikum.judulLab||"Simulasi Laboratorium Virtual")}" sandbox="${ea}" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
              </div>
            </div>`:""}
      <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
        <table class="w-full text-left text-xs">
          <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
            <tr>${e.praktikum.tabelLkpd.kolom.map(m=>`<th class="p-3">${g(m)}</th>`).join("")}</tr>
          </thead>
          <tbody class="divide-y divide-hairline">
            ${e.praktikum.tabelLkpd.baris.map((m,$)=>`
              <tr>
                <td class="p-3 font-medium text-ink">${g(m.label)}${m.sublabel?`<div class="text-[11px] text-muted">${g(m.sublabel)}</div>`:""}</td>
                ${Array.from({length:m.jumlahInput},(N,H)=>`<td class="p-2"><input type="text" id="lkpd-obs-r${$+1}-c${H+1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="space-y-4">
        ${e.praktikum.esaiAnalisis.map(m=>`
          <div class="space-y-1.5">
            <label for="${g(m.id)}" class="block text-sm font-semibold">${g(m.pertanyaan)}</label>
            <textarea id="${g(m.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${g(m.placeholder)}"></textarea>
          </div>`).join("")}
      </div>
    `);const C=h("latihan");C.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">${r?"Latihan Soal Mandiri":`Latihan Soal Uraian (${e.latihanMandiri.length} Soal)`}</h2>
      <p class="text-sm text-muted">
        ${r?"Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.":"Untuk soal perhitungan, kamu cukup menghitung di kertas lalu menuliskan <strong>Diketahui</strong>, <strong>Rumus yang Dipakai</strong>, dan <strong>Hasil Akhir</strong> agar analisis AI tepat dan adil."}
      </p>
    </div>
    ${e.latihanMandiri.map((m,$)=>m.tipe==="hitungan"?`
          <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3" data-calc-group="${g(m.id)}">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-mono tabular-nums text-accent font-semibold">Uraian ${$+1} · Hitungan Terstruktur</span>
              <span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-muted">${g(m.kategori)}</span>
            </div>
            <p class="text-[15px] leading-relaxed font-medium text-ink">${g(m.soal)}</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div class="space-y-1">
                <label for="${g(m.id)}-diketahui" class="block font-mono text-[11px] font-semibold text-muted">1. Diketahui</label>
                <input id="${g(m.id)}-diketahui" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: m = 11 g, Mr = 44" />
              </div>
              <div class="space-y-1">
                <label for="${g(m.id)}-rumus" class="block font-mono text-[11px] font-semibold text-muted">2. Rumus / Konsep</label>
                <input id="${g(m.id)}-rumus" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: n = m / Mr" />
              </div>
              <div class="space-y-1">
                <label for="${g(m.id)}-hasil" class="block font-mono text-[11px] font-semibold text-muted">3. Hasil Akhir &amp; Satuan</label>
                <input id="${g(m.id)}-hasil" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: 0,25 mol" />
              </div>
            </div>
          </div>`:`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-mono tabular-nums text-accent font-semibold">${r?`Latihan ${$+1}`:`Uraian ${$+1} · Konsep`}</span>
            <span class="text-muted">${g(m.kategori)}</span>
          </div>
          <label for="${g(m.id)}" class="block text-[15px] leading-relaxed">${g(m.soal)}</label>
          <textarea id="${g(m.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan penjelasan dan alasan ilmiah Anda..."></textarea>
        </div>`).join("")}
  `;const B=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-serif text-2xl font-bold">${r?"Evaluasi &amp; Pengumpulan Final":`Evaluasi Pilihan Ganda (${e.evaluasi.length} Soal)`}</h2>
        <p class="text-sm text-muted">Pilih satu jawaban paling tepat. Kunci jawaban dan skor tidak ditampilkan saat pengerjaan.</p>
      </div>
      <span data-role="quiz-progress" class="font-mono tabular-nums text-xs px-3 py-1.5 rounded-full bg-subtle border border-hairline">Terjawab: 0 / ${e.evaluasi.length}</span>
    </div>
    <div class="space-y-4">
      ${e.evaluasi.map((m,$)=>`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <p class="text-[15px] font-medium"><span class="font-mono tabular-nums text-accent mr-2">${$+1}.</span>${g(m.q)}</p>
          <div class="grid grid-cols-1 gap-2">
            ${m.options.map((N,H)=>`
              <button type="button" data-quiz-opt="${$}-${H}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65+H)}.</span>${g(N)}
              </button>`).join("")}
          </div>
        </div>`).join("")}
    </div>
  `,R=`
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${e.refleksi.map(m=>`
        <div class="space-y-1">
          <label for="${g(m.id)}" class="block text-sm font-medium">${g(m.pertanyaan)}</label>
          <textarea id="${g(m.id)}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
        </div>`).join("")}
    </div>
  `,O=`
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
  `,z=h("evaluasi");if(r)z.innerHTML=`${B}${R}${O}`;else{z.innerHTML=B;const m=h("refleksi-kirim");m.innerHTML=`${R}${O}`}const P=()=>{e.evaluasi.forEach((N,H)=>{const I=u[H];t.querySelectorAll(`[data-quiz-opt^="${H}-"]`).forEach(Z=>{const se=Z,W=I!==null&&se.dataset.quizOpt===`${H}-${I}`;se.className=W?"text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold":"text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent"})});const m=u.filter(N=>N!==null).length,$=t.querySelector('[data-role="quiz-progress"]');$&&($.textContent=`Terjawab: ${m} / ${e.evaluasi.length}`)},J=()=>{try{localStorage.setItem(o,JSON.stringify(u))}catch{}},_=()=>{try{const m=localStorage.getItem(o);if(!m)return;const $=JSON.parse(m);if(!Array.isArray($))return;e.evaluasi.forEach((N,H)=>{const I=$[H];typeof I=="number"&&Number.isInteger(I)&&I>=0&&I<N.options.length&&(u[H]=I)})}catch{}},G=()=>{try{localStorage.removeItem(o)}catch{}};xt(e.id),_(),P();const ne=m=>{const $=t.querySelector('[data-role="ref-drawer"]');$&&$.classList.toggle("hidden",!m)},ie=()=>{t.querySelectorAll("[data-stage-panel]").forEach((N,H)=>{N.classList.toggle("hidden",H!==d)}),t.querySelectorAll("[data-stage-btn]").forEach((N,H)=>{N.className=H===d?"shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),t.querySelector('[data-role="stage-indicator"]').textContent=`Tahap ${d+1} / ${n.length}`;const m=t.querySelector('[data-nav="prev"]'),$=t.querySelector('[data-nav="next"]');m&&(m.disabled=d===0),$&&($.disabled=d===n.length-1)};t.addEventListener("input",()=>mt(e.id)),t.addEventListener("click",async m=>{var Re,Oe,Je,Ie,De,Ke;const $=m.target;if($.closest('[data-action="start-learning"]')){p=!0,(Re=t.querySelector('[data-role="opening-cover"]'))==null||Re.classList.add("hidden"),(Oe=t.querySelector('[data-role="reader-shell"]'))==null||Oe.classList.remove("hidden"),ie(),(Je=window.scrollTo)==null||Je.call(window,{top:0,behavior:"smooth"});return}if($.closest('[data-action="show-cover"]')){p=!1,(Ie=t.querySelector('[data-role="opening-cover"]'))==null||Ie.classList.remove("hidden"),(De=t.querySelector('[data-role="reader-shell"]'))==null||De.classList.add("hidden"),(Ke=window.scrollTo)==null||Ke.call(window,{top:0,behavior:"smooth"});return}if($.closest('[data-action="toggle-theme"]')||$.closest("#theme-toggle")){const T=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",T?"dark":"light")}catch{}return}if($.closest('[data-role="open-ref"]')){ne(!0);return}if($.closest('[data-role="close-ref"]')||$.closest('[data-role="ref-backdrop"]')){ne(!1);return}const N=$.closest("[data-drawer-jump]");if((N==null?void 0:N.dataset.drawerJump)!==void 0){const T=i("konsep");T>=0&&(d=T,l=Math.max(0,Math.min(e.langkahKonsep.length-1,Number(N.dataset.drawerJump))),S(),ie()),ne(!1);return}const H=$.closest("[data-map-node]");if(H!=null&&H.dataset.mapNode&&e.petaKonsep){x=H.dataset.mapNode;const T=t.querySelector('[data-role="concept-map-slot"]');T&&(T.innerHTML=Ze(e.petaKonsep,x));return}const I=$.closest("[data-jump-concept]");if((I==null?void 0:I.dataset.jumpConcept)!==void 0){const T=i("konsep");T>=0&&(d=T,l=Math.max(0,Math.min(e.langkahKonsep.length-1,Number(I.dataset.jumpConcept))),S(),ie());return}const Z=$.closest("[data-stage-btn]");if(Z){d=Number(Z.dataset.stageBtn),ie();return}const se=$.closest("[data-concept-btn]");if(se){l=Number(se.dataset.conceptBtn),S();return}const W=$.closest("[data-concept-nav]");if(W){W.dataset.conceptNav==="prev"&&l>0&&l--,W.dataset.conceptNav==="next"&&l<e.langkahKonsep.length-1&&l++,S();return}const le=$.closest("[data-nav]");if(le){le.dataset.nav==="prev"&&d>0&&d--,le.dataset.nav==="next"&&d<n.length-1&&d++,ie();return}if($.closest('[data-role="toggle-lab"]')&&L){const T=t.querySelector('[data-role="inline-lab-wrap"]'),K=t.querySelector('[data-role="inline-lab-frame"]'),X=T.classList.contains("hidden");T.classList.toggle("hidden",!X),X&&!K.src&&(K.src=L);return}const ee=$.closest("[data-quiz-opt]");if(ee){const[T,K]=String(ee.dataset.quizOpt).split("-").map(Number);u[T]=K,J(),P();return}const te=$.closest("#pk-check");if(te){if(te.disabled)return;const T=t.querySelector("#portal-submission-status"),K=t.querySelector("#pk-class-code").value.trim(),X=t.querySelector("#pk-student-name").value.trim(),U=t.querySelector('[data-role="verified-fields"]'),Y=t.querySelector("#btn-submit-db");if(!K||!X){c=null,U==null||U.classList.add("hidden"),Y.disabled=!0,T.textContent="Isi kode kelas dan nama lengkap terlebih dahulu.";return}te.disabled=!0,T.textContent="Memeriksa kode kelas dan nama...";try{const q=await ht(e.id,K,X);if(!q.success)throw new Error(String(q.message||"Verifikasi gagal."));const Ue=q.due?new Date(String(q.due)).getTime():NaN,at=Number.isFinite(Ue)&&Date.now()>Ue&&!q.allowLate;if(!q.stored&&(q.open===!1||at)){c=null,U==null||U.classList.add("hidden"),Y.disabled=!0,T.textContent="Pengumpulan ditutup atau tenggat telah berakhir. Hubungi guru.";return}c={assignmentId:String(q.assignmentId||""),classCode:K.toUpperCase(),studentAccessCode:String(q.studentAccessCode||K.toUpperCase()),name:String(q.name||X),className:String(q.className||""),nis:String(q.nis||""),revision:Number(q.revision||0)},t.querySelector("#student-name").value=c.name,t.querySelector("#student-class").value=c.className,t.querySelector("#student-nis").value=c.nis,U==null||U.classList.remove("hidden"),Y.disabled=!!q.stored,T.textContent=q.stored?`Jawaban atas nama ${c.name} sudah final (${q.submissionId}).`:`Terverifikasi: ${c.name} (${c.className}). Siap mengumpulkan.`}catch(q){c=null,U==null||U.classList.add("hidden"),Y.disabled=!0,T.textContent=q instanceof Error?q.message:"Verifikasi gagal."}finally{te.disabled=!1}return}const oe=$.closest("#btn-submit-db");if(oe&&c&&!oe.disabled){const T=t.querySelector("#portal-submission-status");oe.disabled=!0;try{const K=bt(e.id,e.meta.judul,u,e.evaluasi,c,e.latihanMandiri),X=`${c.assignmentId}|${c.name.toLowerCase()}|${c.studentAccessCode}|${c.revision}`,U={...K,assignmentId:c.assignmentId,classCode:c.classCode,studentName:c.name,studentAccessCode:c.studentAccessCode,assignmentRevision:c.revision,submissionId:await _e(X),receiptToken:await _e("receipt|"+X),submittedAt:new Date().toISOString()};T.textContent="Mengirim jawaban final...";const Y=await yt(U);if(!Y.success||!Y.stored)throw new Error(Y.message||"Server menolak kiriman.");ft(e.id),G(),T.textContent=`Tersimpan dan dikunci. Bukti: ${Y.submissionId}`}catch(K){oe.disabled=!1,T.textContent=K instanceof Error?K.message:"Pengiriman gagal."}}}),ie()}const ra="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function V(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Xe(e,t){e.innerHTML=`
    <div class="max-w-2xl mx-auto p-10 space-y-4">
      <h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1>
      <p class="text-sm text-muted leading-relaxed">${V(t)}</p>
      <div class="flex flex-wrap gap-2">
        <button type="button" data-action="retry-material" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold">Coba Muat Ulang</button>
        <a href="./index.html" class="inline-block px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium hover:border-accent">Kembali ke Alur Belajar</a>
      </div>
    </div>
  `;const r=e.querySelector('[data-action="retry-material"]');r&&r.addEventListener("click",()=>window.location.reload())}async function Ye(e,t,r){var a;try{const[s,n]=await Promise.all([nt(),st()]);if(!s.length)return;const i=(n==null?void 0:n.hidden)||{},p=Array.isArray(n==null?void 0:n.learningOrder)&&n.learningOrder.length>0?new Set(n.learningOrder):null,d=s.filter(M=>!(i[M.id]||M.mediaId&&i[M.mediaId]||p&&!p.has(M.id)&&!(M.mediaId&&p.has(M.mediaId)))),l=it(d,n),{current:x,prev:b,next:o}=lt(l,e);if(!x)return;const u=V(x.chapter.name.split(":")[0]||x.chapter.name),c=`${V(x.gradeLabel)} · ${u} · Materi ${x.stepInChapter} dari ${x.totalInChapter}`;if(t==="json"){const M=r.querySelector("header > div");if(M){const y=document.createElement("p");y.dataset.role="curriculum-breadcrumb",y.className="font-mono tabular-nums text-[11px] text-muted truncate mt-0.5",y.textContent=c,(a=M.querySelector(".min-w-0"))==null||a.appendChild(y)}const v=r.querySelector("main");if(v){const y=document.createElement("nav");y.dataset.role="adjacent-materials",y.setAttribute("aria-label","Navigasi urutan materi"),y.className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch",y.innerHTML=`
          ${b?`<a href="${V(de(b))}" class="p-3.5 rounded-xl border border-hairline bg-surface hover:border-accent transition-colors text-left space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">← Materi Sebelumnya</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${V(b.title??"")}</span>
                 </a>`:'<div class="hidden sm:block"></div>'}
          <a href="./index.html" class="px-4 py-3 rounded-xl border border-hairline bg-subtle/60 hover:border-accent transition-colors flex items-center justify-center text-xs font-mono font-semibold text-accent">
            Lihat Alur Belajar
          </a>
          ${o?`<a href="${V(de(o))}" class="p-3.5 rounded-xl border border-accent/40 bg-surface hover:border-accent transition-colors text-left sm:text-right space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-accent">Materi Selanjutnya →</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${V(o.title??"")}</span>
                 </a>`:`<div class="p-3.5 rounded-xl border border-hairline bg-subtle/40 text-left sm:text-right flex flex-col justify-center">
                   <span class="font-mono text-[10px] uppercase tracking-wider text-muted">Akhir Jalur</span>
                   <span class="text-xs text-muted">Semua materi berurutan selesai.</span>
                 </div>`}
        `,v.appendChild(y)}return}const f=r.querySelector('[data-role="legacy-breadcrumb"]');f&&(f.textContent=c);const h=document.createElement("div");h.dataset.role="adjacent-materials",h.className="border-t border-hairline bg-surface px-4 py-2 flex items-center justify-between gap-3 text-xs",h.innerHTML=`
      ${b?`<a href="${V(de(b))}" class="text-muted hover:text-accent truncate max-w-[40%]">← ${V(b.title??"")}</a>`:'<span class="text-muted">Awal Alur</span>'}
      <a href="./index.html" class="font-mono text-accent font-semibold shrink-0">Alur Belajar</a>
      ${o?`<a href="${V(de(o))}" class="text-accent font-medium hover:underline truncate max-w-[40%]">${V(o.title??"")} →</a>`:'<span class="text-muted">Akhir Alur</span>'}
    `,r.appendChild(h);const w=r.querySelector("#legacy-frame");w&&(w.className="w-full h-[calc(100vh-84px)] border-0 bg-white")}catch{}}try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}const ae=document.getElementById("reader-app"),we=new URLSearchParams(window.location.search),ve=we.get("id")||"",na=we.get("file")||"",sa=we.get("title")||"";ae.innerHTML='<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>';rt({id:ve,file:na,title:sa}).then(e=>{if(!e.success){Xe(ae,e.message);return}if(e.format==="json"){if(document.title=`${e.content.meta.judul} · PortalKimia`,aa(e.content,ae),e.source==="fallback"){const r=ae.querySelector("main");if(r){const a=document.createElement("div");a.dataset.role="fallback-notice",a.className="mb-6 px-4 py-2.5 rounded-xl border border-amberlab/40 bg-subtle text-xs text-ink leading-relaxed",a.textContent="Server Google sedang lambat/terputus — menampilkan salinan cadangan materi. Pengumpulan tugas ke guru tetap membutuhkan koneksi ke script.google.com.",r.insertBefore(a,r.firstChild)}}Ye({id:ve,mediaId:e.content.id,title:e.content.meta.judul},"json",ae);return}document.title=`${e.title} · PortalKimia (Edisi Klasik)`,ae.innerHTML=`
      <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-3 min-w-0">
          <a href="./index.html" class="text-accent font-medium hover:underline shrink-0">← Alur Belajar</a>
          <span data-role="legacy-breadcrumb" class="font-mono text-[11px] text-muted truncate"></span>
        </div>
        <span class="font-mono text-muted shrink-0">Mode Edisi Klasik</span>
      </div>
      <iframe id="legacy-frame" sandbox="${ra}" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
    `;const t=document.getElementById("legacy-frame");t.srcdoc=dt(e.html),Ye({id:ve,title:e.title},"legacy",ae)}).catch(e=>{Xe(ae,e instanceof Error?e.message:"Terjadi kesalahan saat memuat materi.")});
