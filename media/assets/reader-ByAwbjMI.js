import{L as ye,G as Se,b as ut,a as mt,f as pt}from"./gasApi-DLqk3TTp.js";import{b as xt,f as ft,a as ce}from"./curriculum-CzmBArlg.js";const bt=/(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;function it(e){const t=String(e||"").trim();if(!t||/^javascript:/i.test(t)||/^data:/i.test(t))return null;const n=t.match(bt);if(n&&n[1])return ye+n[1];const a=t.replace(new RegExp(`^(${ht(ye)})+`,"i"),"").replace(/^\.?\//,"");return/^https?:\/\//i.test(a)?a:/^[A-Za-z0-9_-]+\.html$/i.test(a)?ye+a:null}function gt(e){return String(e||"").replace(/href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,(t,n,a)=>{const s=it(a);return s?`href=${n}${s}${n}`:t})}function ht(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const Be="pk_draft_fields_",ot=2e4,yt=12e3;function vt(){const e=new Uint8Array(24);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function G(e){const t=document.getElementById(e);return((t==null?void 0:t.value)||"").trim()}function ue(e){const t=document.createElement("div");return t.innerHTML=String(e||""),(t.textContent||"").trim()}function kt(e){try{const t={};document.querySelectorAll("input[id], textarea[id], select[id]").forEach(n=>{const a=n;/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(a.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(a.id)||a.value&&(t[a.id]=a.value)}),localStorage.setItem(Be+e,JSON.stringify(t))}catch{}}function $t(e){try{const t=localStorage.getItem(Be+e);if(!t)return;const n=JSON.parse(t);Object.entries(n).forEach(([a,s])=>{const r=document.getElementById(a);r&&!r.value&&typeof s=="string"&&(r.value=s)})}catch{}}function wt(e){try{localStorage.removeItem(Be+e)}catch{}}function Mt(e,t,n,a,s,r){const l={nama:G("student-name")||G("pk-student-name")||(s==null?void 0:s.name)||"",kelas:G("student-class")||(s==null?void 0:s.className)||G("pk-class-code")||"",nis:G("student-nis")||G("student-no")||(s==null?void 0:s.nis)||"",tanggal:G("student-date")};if(!l.nama||!l.kelas)throw new Error("Isi nama lengkap dan kelas sebelum mengirim.");const c={kuis:[],esai:{},lks:{},refleksi:{},isianLain:{}};let o=0;a.forEach((d,p)=>{const u=n[p]??null,b=u!==null&&u===d.answer;b&&o++,c.kuis.push({nomor:p+1,pertanyaan:ue(d.q),pilihan:u,jawaban:u===null?"":ue(d.options[u]||""),benar:b})}),document.querySelectorAll("input[id], textarea[id], select[id]").forEach(d=>{const p=d;if(/^(password|file|hidden|button|submit|reset)$/i.test(p.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(p.id))return;const u=p.id.replace(/^mob-/,""),b=/^(checkbox|radio)$/.test(p.type)?p.checked?p.value:"":p.value,g=/essay|esai/i.test(u)?c.esai:/^(obs-|lks-|lkpd-)/.test(u)?c.lks:/reflec|refleksi|^ref-/.test(u)?c.refleksi:c.isianLain;(!(u in g)||b!=="")&&(g[u]=b)});const i=new Map((r||[]).map(d=>[d.id,d]));document.querySelectorAll("[data-calc-group]").forEach(d=>{const p=d.getAttribute("data-calc-group")||"";if(!p)return;const u=G(`${p}-diketahui`),b=G(`${p}-rumus`),g=G(`${p}-hasil`),w=i.has(p)?`Soal: ${ue(i.get(p).soal)}
`:"";u||b||g?c.esai[p]=[`${w}Diketahui: ${u||"-"}`,`Rumus/Konsep: ${b||"-"}`,`Hasil Akhir: ${g||"-"}`].join(`
`):w?c.esai[p]=`${w}Diketahui: -
Rumus/Konsep: -
Hasil Akhir: -`:p in c.esai||(c.esai[p]=""),i.has(p)&&(delete c.isianLain[`${p}-diketahui`],delete c.isianLain[`${p}-rumus`],delete c.isianLain[`${p}-hasil`])}),Array.isArray(r)&&r.length>0&&r.forEach(d=>{if(document.querySelector(`[data-calc-group="${d.id}"]`))return;const p=G(d.id);c.esai[d.id]=`Soal: ${ue(d.soal)}
Jawaban: ${p||"-"}`,delete c.isianLain[d.id]});const m=a.length?Math.round(o/a.length*100):0,x=[t,`${l.nama} | ${l.kelas}`,`Nilai kuis: ${m}`,...["esai","lks","isianLain","refleksi"].map(d=>`${d.toUpperCase()}
`+Object.entries(c[d]).map(([p,u])=>`${p}: ${u}`).join(`
`))].join(`

`);return{schemaVersion:3,mediaVersion:"submission-v3-final",mediaId:e,materi:t,siswa:l,nilai:{skorKuis:m,benar:o,total:a.length},jawaban:c,laporanTeks:x}}async function Ze(e){const t=new TextEncoder().encode(e),n=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(n),a=>a.toString(16).padStart(2,"0")).join("").slice(0,48)}async function Ct(e,t,n){const a=t.trim().toUpperCase(),s=await fetch(Se,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(ot),body:JSON.stringify({action:"studentAccess",mediaId:e,classCode:a,studentAccessCode:a,studentName:n})});if(!s.ok)throw new Error(`HTTP ${s.status}`);return s.json()}function St(e,t){return new Promise((n,a)=>{const s="pkReceipt_"+vt(),r=window,l=document.createElement("script"),c=()=>{clearTimeout(o),l.remove(),delete r[s]},o=setTimeout(()=>{c(),a(new Error("Konfirmasi server belum diterima."))},yt);r[s]=i=>{c(),n(i)},l.onerror=()=>{c(),a(new Error("Konfirmasi server belum dapat diakses."))},l.src=`${Se}?action=submissionStatus&submissionId=${encodeURIComponent(e)}&receiptToken=${encodeURIComponent(t)}&callback=${s}`,document.head.appendChild(l)})}async function Bt(e){let t;try{t=await fetch(Se,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(ot),body:JSON.stringify(e)})}catch(n){try{const a=await St(e.submissionId,e.receiptToken);if((a==null?void 0:a.success)===!0&&a.stored===!0&&a.submissionId===e.submissionId)return{success:!0,stored:!0,submissionId:a.submissionId}}catch{}throw n}if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}function re(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Lt(e){const t=e.trim();return t&&(/^(https?:\/\/|data:image\/|\.{0,2}\/)/i.test(t)||!/^[a-z][a-z0-9+.-]*:/i.test(t))?re(t):""}function We(e){const t=Number(e);return Number.isFinite(t)?Math.min(100,Math.max(0,t)):50}function Ft(e,t){const n=Lt(String(e.src||"")),a=String(e.alt||"Ilustrasi fenomena kimia"),s=re(a),r=e.credit?String(e.credit):"",l=Array.isArray(e.hotspots)?e.hotspots:[];t.innerHTML=`
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${n}" alt="${s}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${l.map((i,m)=>`
          <button type="button" data-hotspot="${re(String(i.id))}"
            style="left:${We(i.x)}%;top:${We(i.y)}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${re(String(i.label))}">${m+1}</button>`).join("")}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${l.length?`Klik nomor 1–${l.length} pada gambar untuk melihat penjelasan molekulernya.`:s}
      </div>
      ${r?`<p class="text-[11px] font-mono text-muted">${re(r)}</p>`:""}
    </div>
  `;const c=t.querySelector('[data-role="hotspot-panel"]'),o=i=>{const m=i.target.closest("button[data-hotspot]");if(!m)return;const x=l.find(d=>String(d.id)===m.dataset.hotspot);x&&(c.innerHTML=`<strong class="text-ink font-semibold">${re(String(x.label))}:</strong> ${re(String(x.penjelasan))}`)};return t.addEventListener("click",o),()=>t.removeEventListener("click",o)}function Et(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function At(e,t){const n=String(e.labelSolvent||"Pelarut (H₂O)"),a=String(e.labelSolute||"Zat Terlarut"),s=Number(e.maxSolute??24),r=Number.isFinite(s)&&s>=0?Math.round(s):24,l=Number(e.defaultSolute??8);let c=Number.isFinite(l)?Math.min(r,Math.max(0,Math.round(l))):0;const o=()=>{const x=[];for(let u=0;u<28;u++){const b=24+u*53%352,g=24+u*37%152;x.push(`<circle cx="${b}" cy="${g}" r="5" fill="#94A3B8" opacity="0.65" />`)}for(let u=0;u<c;u++){const b=30+(u*67+19)%340,g=28+(u*43+13)%144;x.push(`<circle cx="${b}" cy="${g}" r="6.5" fill="var(--accent-primary)" />`)}const d=t.querySelector('[data-role="scene"]'),p=t.querySelector('[data-role="readout"]');d.innerHTML=x.join(""),p.textContent=`Jumlah ${a}: ${c} partikel · Rasio terhadap ${n}: ${(c/28).toFixed(2)}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${Et(a)}</label>
        <input type="range" min="0" max="${r}" value="${c}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const i=t.querySelector('input[type="range"]'),m=()=>{c=Number(i.value),o()};return i.addEventListener("input",m),o(),()=>i.removeEventListener("input",m)}const me=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"],Ht=["K","L","M","N"],Tt=[{z:3,sym:"Li"},{z:11,sym:"Na"},{z:15,sym:"P"},{z:17,sym:"Cl"},{z:19,sym:"K"},{z:20,sym:"Ca"}],Nt={3:{color:"#DC2626",label:"Merah karmin",wavelength:"~671 nm",spectrumPct:86},5:{color:"#16A34A",label:"Hijau terang",wavelength:"~546 nm",spectrumPct:48},11:{color:"#EAB308",label:"Kuning keemasan",wavelength:"~589 nm",spectrumPct:62},19:{color:"#7C3AED",label:"Ungu pucat",wavelength:"~404 / 766 nm",spectrumPct:14},20:{color:"#EA580C",label:"Merah bata",wavelength:"~622 nm",spectrumPct:74}};function jt(e){const t=[2,8,8,2],n=[];let a=e;for(let s=0;s<t.length&&a>0;s++){const r=Math.min(a,t[s]);n.push(r),a-=r}return n}function Pt(e,t){const n=Number(e.defaultZ??11);let a=Number.isFinite(n)?Math.min(20,Math.max(1,Math.round(n))):11;const s=!!e.showFlameTest,r=e.showExcitation!==!1;let l=!1,c=null;const o=()=>{const d=jt(a),p=t.querySelector('[data-role="bohr-svg"]'),u=d.length-1,b=Nt[a],g=d.map((h,y)=>{const k=34+y*23,C=`<text x="140" y="${130-k+10}" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">${Ht[y]}</text>`,F=y%2===0?"pk-orbit":"pk-orbit-rev",S=Array.from({length:h},(A,B)=>{const L=2*Math.PI*B/h-Math.PI/2,J=l&&y===u&&B===0,D=J?Math.min(120,k+18):k,R=140+D*Math.cos(L),P=130+D*Math.sin(L),O=J?(b==null?void 0:b.color)||"var(--accent-amber)":"var(--accent-primary)";return`<circle cx="${R}" cy="${P}" r="${J?5.5:4.5}" fill="${O}" />`}).join("");return`<circle cx="140" cy="130" r="${k}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="${y===u?"none":"3 2"}" />${C}<g class="${F}" style="animation-duration:${14+y*7}s">${S}</g>`}).join(""),w=l?`<g class="pk-photon">
           <path d="M 162 42 Q 170 30 178 42 T 194 42 T 210 42" fill="none" stroke="${(b==null?void 0:b.color)||"#D97706"}" stroke-width="2.5" />
           <text x="190" y="24" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${(b==null?void 0:b.color)||"#D97706"}">foton h·ν</text>
         </g>`:"";p.innerHTML=`
      ${g}
      ${w}
      <circle cx="140" cy="130" r="15" fill="var(--accent-amber)" />
      <text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11.5" font-family="JetBrains Mono" font-weight="700">${me[a]||"X"}</text>
    `,t.querySelectorAll("[data-quick-z]").forEach(h=>{const y=h;y.className=Number(y.dataset.quickZ)===a?"px-2.5 py-0.5 rounded border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-0.5 rounded border border-hairline bg-surface text-muted font-mono text-[11px] hover:text-ink"});const M=t.querySelector('[data-role="bohr-info"]');if(M.textContent=`Z = ${a} (${me[a]||"Unsur"}) · Kulit (K,L,M,N): ${d.join(", ")} · Elektron valensi: ${d[d.length-1]}`,s){const h=t.querySelector('[data-role="flame-bar"]'),y=t.querySelector('[data-role="flame-swatch"]'),k=t.querySelector('[data-role="flame-text"]'),C=t.querySelector('[data-role="spectrum-line"]');b?(h.classList.remove("opacity-70"),y.style.backgroundColor=b.color,k.textContent=`Uji nyala ${me[a]}: ${b.label} (${b.wavelength})`,C.style.left=`${b.spectrumPct}%`,C.style.backgroundColor=b.color,C.classList.remove("hidden")):(h.classList.add("opacity-70"),y.style.backgroundColor="var(--border-hairline)",k.textContent=`Uji nyala ${me[a]}: Tidak memancarkan warna dominan di spektrum tampak`,C.classList.add("hidden"))}};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1" role="group" aria-label="Pilih unsur cepat">
          ${Tt.map(d=>`<button type="button" data-quick-z="${d.z}">${d.sym} (${d.z})</button>`).join("")}
        </div>
        ${r?'<button type="button" data-role="excite-btn" class="px-2.5 py-1 rounded-lg border border-amberlab/50 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle transition-colors">Berikan Energi (Eksitasi)</button>':""}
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
  `;const i=t.querySelector('input[type="range"]'),m=()=>{a=Number(i.value),o()},x=d=>{const p=d.target,u=p.closest("[data-quick-z]");if(u!=null&&u.dataset.quickZ){a=Number(u.dataset.quickZ),i.value=String(a),o();return}p.closest('[data-role="excite-btn"]')&&(l=!0,o(),c&&clearTimeout(c),c=setTimeout(()=>{l=!1,o()},1150))};return i.addEventListener("input",m),t.addEventListener("click",x),o(),()=>{c&&clearTimeout(c),i.removeEventListener("input",m),t.removeEventListener("click",x)}}const ve={linear:{label:"Linear (AX₂)",angle:"180°",example:"CO₂",bonds:[[70,100],[210,100]]},trigonal:{label:"Trigonal Planar (AX₃)",angle:"120°",example:"BF₃",bonds:[[140,35],[80,145],[200,145]]},tetrahedral:{label:"Tetrahedral (AX₄)",angle:"109,5°",example:"CH₄",bonds:[[140,35],[75,140],[205,140],[140,165]]},bent:{label:"Bengkok / V (AX₂E₂)",angle:"104,5°",example:"H₂O",bonds:[[85,145],[195,145]]}};function Ot(e,t){const n=String(e.defaultShape||"tetrahedral");t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(ve).map(([r,l])=>`<button type="button" data-shape="${r}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${l.example}</button>`).join("")}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const a=r=>{const l=ve[r]||ve.tetrahedral,c=t.querySelector('[data-role="vsepr-svg"]');c.innerHTML=l.bonds.map(([o,i])=>`<line x1="140" y1="100" x2="${o}" y2="${i}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${o}" cy="${i}" r="12" fill="var(--accent-primary)" />`).join("")+'<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />',t.querySelector('[data-role="vsepr-info"]').textContent=`${l.label} · Sudut ikatan: ${l.angle} · Contoh: ${l.example}`},s=r=>{const l=r.target.closest("button[data-shape]");l!=null&&l.dataset.shape&&a(l.dataset.shape)};return t.addEventListener("click",s),a(n),()=>t.removeEventListener("click",s)}function It(e,t){const n=Number(e.deltaH??-57.2),a=Number.isFinite(n)?n:-57.2,s=Number(e.ea??80),r=Number.isFinite(s)?s:80,l=Number(e.eaCatalyst??45),c=Number.isFinite(l)?l:45;let o=!1;const i=()=>{const d=a<0?96:a>0?146:122,p=a<0?152:a>0?94:122,u=Math.max(22,d-r*.72),b=Math.max(30,d-c*.72),g=o?b:u,w=a<0?"Reaksi Eksoterm":a>0?"Reaksi Endoterm":"Reaksi Isotermal (ΔH = 0)",M=t.querySelector('[data-role="energy-svg"]');M.innerHTML=`
      <!-- Axes -->
      <line x1="40" y1="18" x2="40" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="40" y1="178" x2="380" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <text x="16" y="102" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" transform="rotate(-90 16 102)" text-anchor="middle">Energi (H)</text>
      <text x="210" y="193" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" text-anchor="middle">Koordinat Reaksi →</text>

      <!-- Baseline reference for Reactant level -->
      <line x1="120" y1="${d}" x2="335" y2="${d}" stroke="var(--border-hairline)" stroke-width="1.2" stroke-dasharray="4 3" />

      <!-- ΔH vertical double arrow (shaded region hint) -->
      ${a!==0?`<line x1="322" y1="${d}" x2="322" y2="${p}" stroke="var(--accent-amber)" stroke-width="2" />
             <text x="328" y="${(d+p)/2+4}" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">ΔH = ${a}</text>`:`<text x="328" y="${d-6}" font-size="9.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔH = 0</text>`}

      <!-- Uncatalyzed solid curve (always shown for direct comparison) -->
      <path d="M 52 ${d} L 120 ${d} Q 200 ${u} 280 ${p} L 362 ${p}" fill="none" stroke="var(--accent-primary)" stroke-width="${o?2:3}" opacity="${o?"0.45":"1"}" />

      <!-- Catalyzed dashed curve -->
      ${o?`<path d="M 120 ${d} Q 200 ${b} 280 ${p}" fill="none" stroke="var(--accent-amber)" stroke-width="3" stroke-dasharray="6 3" />`:""}

      <!-- Eₐ vertical measurement arrow -->
      <line x1="200" y1="${d}" x2="200" y2="${g+14}" stroke="${o?"var(--accent-amber)":"var(--accent-primary)"}" stroke-width="1.5" stroke-dasharray="2 2" />
      <text x="200" y="${Math.max(15,g+8)}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="${o?"var(--accent-amber)":"var(--accent-primary)"}">Eₐ = ${o?c:r} kJ/mol</text>
      ${o?`<text x="200" y="${Math.max(14,u+6)}" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">tanpa katalis: ${r}</text>`:""}

      <text x="54" y="${d-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Reaktan</text>
      <text x="284" y="${p-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Produk</text>
    `,t.querySelector('[data-role="energy-info"]').textContent=`${w} · ΔH = ${a} kJ/mol · Lintasan: ${o?"dengan katalis (ΔH tetap!)":"tanpa katalis"}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 202" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="pk-range" /> Tambahkan katalis (menurunkan Eₐ tanpa mengubah ΔH)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const m=t.querySelector('input[type="checkbox"]'),x=()=>{o=m.checked,i()};return m.addEventListener("change",x),i(),()=>m.removeEventListener("change",x)}const zt=[{id:"universal",label:"Universal"},{id:"kubis",label:"Kubis Ungu"},{id:"pp",label:"Fenolftalein"},{id:"lakmus",label:"Lakmus"}],Rt=[{label:"HCl 0,1M",ph:1},{label:"CH₃COOH",ph:3},{label:"Air Murni",ph:7},{label:"NH₃",ph:10.5},{label:"NaOH 0,1M",ph:13}];function qt(e,t){return t==="pp"?e<8.3?{bg:"#F1F5F9",ink:"#1E293B",label:"Tak berwarna (< 8,3)"}:e<10?{bg:"#F472B6",ink:"#FFFFFF",label:"Merah muda transisi (8,3–10,0)"}:{bg:"#DB2777",ink:"#FFFFFF",label:"Merah keunguan (≥ 10,0)"}:t==="lakmus"?e<6.5?{bg:"#DC2626",ink:"#FFFFFF",label:"Merah (Asam)"}:e<=7.5?{bg:"#7C3AED",ink:"#FFFFFF",label:"Ungu (Netral)"}:{bg:"#2563EB",ink:"#FFFFFF",label:"Biru (Basa)"}:t==="kubis"?e<=2.5?{bg:"#BE123C",ink:"#FFFFFF",label:"Merah menyala"}:e<=4.5?{bg:"#DB2777",ink:"#FFFFFF",label:"Merah muda"}:e<=7.5?{bg:"#7E22CE",ink:"#FFFFFF",label:"Ungu antosianin"}:e<=9.5?{bg:"#0284C7",ink:"#FFFFFF",label:"Biru"}:e<=11.5?{bg:"#0D9488",ink:"#FFFFFF",label:"Hijau kebiruan"}:{bg:"#EAB308",ink:"#17191C",label:"Kuning kehijauan"}:e<=2?{bg:"#DC2626",ink:"#FFFFFF",label:"Asam kuat"}:e<=4?{bg:"#EA580C",ink:"#FFFFFF",label:"Asam sedang"}:e<=6?{bg:"#EAB308",ink:"#17191C",label:"Asam lemah"}:e<8?{bg:"#16A34A",ink:"#FFFFFF",label:"Netral"}:e<=10?{bg:"#0284C7",ink:"#FFFFFF",label:"Basa lemah"}:{bg:"#1E3A8A",ink:"#FFFFFF",label:"Basa kuat"}}function Jt(e,t){const n=Number(e.defaultPh??7);let a=Number.isFinite(n)?Math.min(14,Math.max(0,n)):7,s=e.defaultIndicator||"universal";const r=()=>{const i=Math.pow(10,-a),m=Math.pow(10,-(14-a)),x=a<7?"Asam":a>7?"Basa":"Netral",d=qt(a,s),p=Math.max(4,Math.min(100,(14-a)/14*100)),u=Math.max(4,Math.min(100,a/14*100)),b=a/14*100;t.querySelectorAll("[data-ind]").forEach(M=>{const h=M;h.className=h.dataset.ind===s?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted text-[11px] hover:text-ink"});const g=t.querySelector('[data-role="ph-stage"]');g.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-3 rounded-xl border border-hairline bg-surface">
        <div class="sm:col-span-5 flex flex-col items-center">
          <svg viewBox="0 0 150 132" class="w-full max-w-[160px]">
            <rect x="28" y="44" width="94" height="70" rx="8" fill="${d.bg}" opacity="0.92" />
            <path d="M 24 24 L 24 108 Q 24 116 32 116 L 118 116 Q 126 116 126 108 L 126 24" fill="none" stroke="var(--ink-secondary)" stroke-width="2.2" />
            <line x1="18" y1="24" x2="132" y2="24" stroke="var(--ink-secondary)" stroke-width="2" />
            <text x="75" y="76" text-anchor="middle" font-size="18" font-family="JetBrains Mono" font-weight="700" fill="${d.ink}">pH ${a.toFixed(1)}</text>
            <text x="75" y="94" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="${d.ink}">${x}</text>
          </svg>
          <span class="font-mono text-[10px] text-muted text-center">${d.label}</span>
        </div>
        <div class="sm:col-span-7 space-y-2.5 text-xs">
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[H⁺]</span>
              <span class="tabular-nums text-muted">${i.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#DC2626] transition-all" style="width:${p}%"></div>
            </div>
          </div>
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[OH⁻]</span>
              <span class="tabular-nums text-muted">${m.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#2563EB] transition-all" style="width:${u}%"></div>
            </div>
          </div>
          <div class="pt-1 flex flex-wrap gap-1">
            ${Rt.map(M=>`<button type="button" data-ph-preset="${M.ph}" class="px-2 py-0.5 rounded border border-hairline bg-canvas text-[10px] font-mono text-ink hover:border-accent">${M.label}</button>`).join("")}
          </div>
        </div>
      </div>
    `;const w=t.querySelector('[data-role="ph-pointer"]');w.style.left=`calc(${b}% - 5px)`,t.querySelector('[data-role="ph-info"]').textContent=`[H⁺] = ${i.toExponential(2)} M · [OH⁻] = ${m.toExponential(2)} M · pOH = ${(14-a).toFixed(1)}`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih indikator">
        ${zt.map(i=>`<button type="button" data-ind="${i.id}">${i.label}</button>`).join("")}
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
  `;const l=t.querySelector('input[type="range"]'),c=()=>{a=Number(l.value),r()},o=i=>{const m=i.target,x=m.closest("[data-ind]");if(x!=null&&x.dataset.ind){s=x.dataset.ind,r();return}const d=m.closest("[data-ph-preset]");(d==null?void 0:d.dataset.phPreset)!==void 0&&(a=Number(d.dataset.phPreset),l.value=String(a),r())};return l.addEventListener("input",c),t.addEventListener("click",o),r(),()=>{l.removeEventListener("input",c),t.removeEventListener("click",o)}}function Kt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Dt(e,t){const n=String(e.reaction||"2 NO₂(g) ⇌ N₂O₄(g)"),a=Number(e.deltaH??-57.2),s=Number.isFinite(a)?a:-57.2;let r=300,l=1;const c=()=>{const d=s<0?(300-r)*.25:(r-300)*.25,p=(l-1)*10,u=Math.min(92,Math.max(8,Math.round(50+d+p))),b=100-u,g=44+(l-1)*12,w=Math.min(.88,Math.max(.12,b/100*.85*(.65+l*.12))),M=Math.max(1,Math.round(b/100*12)),h=Math.max(1,Math.round(u/100*6)),y=g+12,k=Math.max(36,152-y),C=Array.from({length:M},(D,R)=>{const P=34+R*37%162,O=y+R*23%Math.max(14,k-12)+6;return`<circle cx="${P}" cy="${O}" r="5.5" fill="#B45309" stroke="#fff" stroke-width="0.8" />`}).join(""),F=Array.from({length:h},(D,R)=>{const P=42+R*49%146,O=y+(R*31+10)%Math.max(14,k-14)+6;return`<g>
        <circle cx="${P-4.5}" cy="${O}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
        <circle cx="${P+4.5}" cy="${O}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
      </g>`}).join(""),S=u>=50?1:-1,A=S>0?"M 232 95 L 270 95 L 276 62 Q 305 80 335 84 L 388 84":"M 232 95 L 270 95 L 276 122 Q 305 104 335 98 L 388 98",B=S>0?"M 232 95 L 270 95 Q 305 88 335 84 L 388 84":"M 232 95 L 270 95 Q 305 97 335 98 L 388 98",L=Math.abs(u-50)<4?"Kesetimbangan awal":u>50?"Bergeser ke kanan (N₂O₄)":"Bergeser ke kiri (NO₂)",J=t.querySelector('[data-role="eq-stage"]');J.innerHTML=`
      <svg viewBox="0 0 400 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Sealed Syringe / Piston Chamber -->
        <text x="115" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SILINDER PISTON TERTUTUP</text>
        <!-- Handle rod -->
        <rect x="111" y="24" width="8" height="${g-24}" fill="#64748B" />
        <rect x="86" y="24" width="58" height="6" rx="2" fill="#475569" />
        <!-- Piston head -->
        <rect x="24" y="${g}" width="182" height="10" rx="2" fill="#334155" />
        <!-- Gas tint background -->
        <rect x="24" y="${g+10}" width="182" height="${154-(g+10)}" fill="#B45309" opacity="${w.toFixed(2)}" />
        <!-- Chamber glass walls -->
        <path d="M 22 36 L 22 156 L 208 156 L 208 36" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${C}
        ${F}
        <!-- Legend -->
        <circle cx="34" cy="172" r="4.5" fill="#B45309" />
        <text x="43" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">NO₂ (cokelat) ${b}%</text>
        <circle cx="132" cy="172" r="4" fill="#0F5C59" /><circle cx="139" cy="172" r="4" fill="#0F5C59" />
        <text x="148" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">N₂O₄ ${u}%</text>

        <!-- Rate vs Time Mini Graph -->
        <text x="310" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">KURVA LAJU REAKSI</text>
        <line x1="232" y1="36" x2="232" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
        <line x1="232" y1="144" x2="388" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
        <line x1="270" y1="38" x2="270" y2="144" stroke="var(--border-hairline)" stroke-width="1" stroke-dasharray="3 2" />
        <path d="${A}" fill="none" stroke="#0F5C59" stroke-width="2.2" />
        <path d="${B}" fill="none" stroke="#B45309" stroke-width="2" stroke-dasharray="4 2" />
        <text x="270" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">gangguan</text>
        <text x="352" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">setimbang baru</text>
        <text x="310" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${L}</text>
      </svg>
    `,t.querySelector('[data-role="bar-r"]').style.width=`${b}%`,t.querySelector('[data-role="bar-p"]').style.width=`${u}%`,t.querySelector('[data-role="eq-info"]').textContent=`T = ${r} K · P = ${l} atm · Reaktan ${b}% : Produk ${u}%`};t.innerHTML=`
    <div class="space-y-3">
      <p class="font-mono text-xs font-semibold text-ink">${Kt(n)} (ΔH = ${s} kJ/mol)</p>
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
  `;const o=t.querySelector('[data-role="temp"]'),i=t.querySelector('[data-role="press"]'),m=()=>{r=Number(o.value),c()},x=()=>{l=Number(i.value),c()};return o.addEventListener("input",m),i.addEventListener("input",x),c(),()=>{o.removeEventListener("input",m),i.removeEventListener("input",x)}}function Xe(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ut(e,t){const n=String(e.anode||"Zn"),a=String(e.cathode||"Cu"),s=Number(e.eCell??1.1),r=Number.isFinite(s)?s:1.1,l=Xe(n),c=Xe(a);return t.innerHTML=`
    <div class="space-y-3">
      <svg viewBox="0 0 380 180" class="w-full rounded-xl border border-hairline bg-surface">
        <rect x="30" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="240" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="65" y="40" width="22" height="95" rx="3" fill="var(--ink-secondary)" />
        <rect x="293" y="40" width="22" height="95" rx="3" fill="var(--accent-amber)" />
        <path d="M 76 40 L 76 20 L 304 20 L 304 40" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" />
        <path d="M 115 95 L 115 55 L 265 55 L 265 95" fill="none" stroke="#64748B" stroke-width="10" stroke-linecap="round" />
        <text x="190" y="15" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-primary)">e⁻ → (${r.toFixed(2)} V)</text>
        <text x="76" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Anoda (−): ${l}</text>
        <text x="304" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Katoda (+): ${c}</text>
      </svg>
      <p class="font-mono tabular-nums text-xs text-muted text-center">Oksidasi di anoda (${l}) · Reduksi di katoda (${c}) · E°sel = +${r.toFixed(2)} V</p>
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
      <text x="0" y="3" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#0F5C59">Glc</text>`}];function ke(e){if(e===0)return"0";const t=Math.floor(Math.log10(Math.abs(e))),n=e/Math.pow(10,t),a={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"},s=String(t).split("").map(r=>a[r]||r).join("");return`${n.toFixed(2).replace(".",",")} × 10${s}`}function _t(e,t){const n=String(e.defaultSubstance||"co2");let a=pe.find(i=>i.id===n)||pe[1],s=Number.isFinite(Number(e.defaultMass))?Number(e.defaultMass):a.defaultMass;const r=()=>{const i=s/a.mr,m=i*602e21,x=i*22.4,d=Math.min(12,Math.max(1,Math.round(i*3))),p=a.phase==="gas",u=p?Math.min(82,Math.max(8,x/45*82)):0,b=Array.from({length:d},(w,M)=>{const h=M%4,y=Math.floor(M/4),k=32+h*38+y%2*8,C=30+y*32;return`<g transform="translate(${k}, ${C})" class="pk-bob" style="animation-delay:${M*.14}s">${a.atomSvg()}</g>`}).join("");t.querySelectorAll("[data-sub]").forEach(w=>{const M=w,h=M.dataset.sub===a.id;M.className=h?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const g=t.querySelector('[data-role="mol-stage"]');g.innerHTML=`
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
        <text x="210" y="120" text-anchor="middle" font-size="21" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${i.toFixed(2).replace(".",",")}</text>
        <text x="210" y="138" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">mol ${a.formula}</text>

        <!-- Arrow to Particle Chamber (top right) -->
        <path d="M 256 96 L 284 74" fill="none" stroke="var(--accent-amber)" stroke-width="2" />
        <polygon points="280,70 289,70 286,78" fill="var(--accent-amber)" />
        <rect x="290" y="28" width="118" height="92" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <svg x="268" y="24" width="160" height="104" viewBox="0 0 180 120">${b}</svg>
        <text x="349" y="134" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${ke(m)} partikel</text>

        <!-- Arrow to Volume STP cylinder (bottom right) -->
        <path d="M 256 128 L 284 164" fill="none" stroke="var(--accent-primary)" stroke-width="2" />
        <rect x="290" y="148" width="118" height="62" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        ${p?`<rect x="304" y="160" width="22" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.2" />
               <rect x="305" y="${200-u*.44}" width="20" height="${Math.min(38,u*.44)}" rx="2" fill="var(--accent-primary)" opacity="0.55" />
               <text x="366" y="176" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${x.toFixed(1).replace(".",",")} L</text>
               <text x="366" y="191" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Gas STP (0 °C)</text>`:`<text x="349" y="176" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="var(--accent-amber)">Bukan gas STP</text>
               <text x="349" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">Fasa: ${a.phase==="liquid"?"cair":"padat"}</text>`}

        <!-- Bottom formula strip -->
        <text x="14" y="192" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = m / Mr = ${s.toFixed(1).replace(".",",")} / ${a.mr} = ${i.toFixed(2).replace(".",",")} mol</text>
        <text x="14" y="208" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">1 mol = 6,02 × 10²³ partikel · Vₘ(STP) = 22,4 L/mol (khusus gas)</text>
      </svg>
    `,t.querySelector('[data-role="mol-summary"]').textContent=p?`${a.formula}: m = ${s.toFixed(1).replace(".",",")} g · n = ${i.toFixed(2).replace(".",",")} mol · ${ke(m)} molekul · V(STP) = ${x.toFixed(1).replace(".",",")} L`:`${a.formula}: m = ${s.toFixed(1).replace(".",",")} g · n = ${i.toFixed(2).replace(".",",")} mol · ${ke(m)} molekul (Vₘ 22,4 L/mol hanya untuk gas)`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih zat">
        ${pe.map(i=>`<button type="button" data-sub="${i.id}">${i.formula} (${i.mr})</button>`).join("")}
      </div>
      <div data-role="mol-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Massa zat (g)</span>
        <input data-role="mass-slider" type="range" min="${a.step}" max="${a.maxMass}" step="${a.step}" value="${s}" class="flex-1 pk-range" />
      </label>
      <p data-role="mol-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const l=t.querySelector('[data-role="mass-slider"]'),c=()=>{s=Number(l.value),r()},o=i=>{const m=i.target.closest("[data-sub]");if(!(m!=null&&m.dataset.sub))return;const x=pe.find(d=>d.id===m.dataset.sub);x&&(a=x,s=x.defaultMass,l.min=String(x.step),l.max=String(x.maxMass),l.step=String(x.step),l.value=String(s),r())};return l.addEventListener("input",c),t.addEventListener("click",o),r(),()=>{l.removeEventListener("input",c),t.removeEventListener("click",o)}}function Vt(e){let t=.6,n=1.2;const a=()=>{const o=Math.min(t/2,n/6),i=Math.max(0,t-2*o),m=Math.max(0,n-6*o),x=2*o,d=3*o,p=d*22.4,u=Math.abs(t/2-n/6)<.01?"Stoikiometris (habis bersamaan)":t/2<n/6?"Al (pereaksi pembatas)":"HCl (pereaksi pembatas)",b=Math.min(10,Math.round(t*5)),g=Math.min(12,Math.round(n*2)),w=Math.min(9,Math.round(d*4)),M=Math.min(6,Math.round(i*5)),h=Math.min(6,Math.round(m*2)),y=(C,F,S,A,B,L=5)=>Array.from({length:C},(J,D)=>{const R=F+D%L*20,P=S+Math.floor(D/L)*20;return`<circle cx="${R}" cy="${P}" r="7" fill="${A}" /><text x="${R}" y="${P+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${B}</text>`}).join(""),k=e.querySelector('[data-role="stoich-stage"]');k.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">2 Al(s) + 6 HCl(aq) → 2 AlCl₃(aq) + 3 H₂(g)</text>

        <!-- Reactants Beaker -->
        <rect x="20" y="36" width="140" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <text x="90" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">AWAL (REAKTAN)</text>
        ${y(b,42,72,"#64748B","Al")}
        ${y(g,42,118,"#B45309","HCl",6)}
        <text x="90" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">${t.toFixed(2)} mol Al · ${n.toFixed(2)} mol HCl</text>

        <!-- Arrow -->
        <line x1="170" y1="98" x2="218" y2="98" stroke="var(--accent-primary)" stroke-width="2.5" />
        <polygon points="214,91 226,98 214,105" fill="var(--accent-primary)" />
        <text x="196" y="88" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">bereaksi</text>

        <!-- Products + Leftover Beaker -->
        <rect x="234" y="36" width="166" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" stroke-width="1.8" />
        <text x="317" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">AKHIR (PRODUK + SISA)</text>
        ${Array.from({length:w},(C,F)=>{const S=258+F%5*26,A=76+Math.floor(F/5)*18;return`<g class="pk-vapor" style="animation-delay:${F*.18}s"><circle cx="${S}" cy="${A}" r="5.5" fill="none" stroke="var(--accent-primary)" stroke-width="1.5" /><text x="${S}" y="${A+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" fill="var(--accent-primary)">H₂</text></g>`}).join("")}
        ${y(M,256,126,"#94A3B8","Al",6)}
        ${y(h,256,144,"#D97706","HCl",6)}
        <text x="317" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">${d.toFixed(2)} mol H₂ (${p.toFixed(1)} L STP)</text>

        <!-- Limiter pill -->
        <rect x="20" y="182" width="380" height="18" rx="6" fill="var(--status-ok-bg)" />
        <text x="210" y="194" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Pembatas: ${u} · AlCl₃ = ${x.toFixed(2)} mol · Sisa: ${i.toFixed(2)} Al, ${m.toFixed(2)} HCl</text>
      </svg>
    `,e.querySelector('[data-role="stoich-summary"]').textContent=`Rasio n/koef: Al = ${(t/2).toFixed(2)} · HCl = ${(n/6).toFixed(2)} → ${u}`};e.innerHTML=`
    <div class="space-y-3">
      <div data-role="stoich-stage"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <span class="text-muted">Mol awal Al (koef 2)</span>
          <input data-role="al-slider" type="range" min="0.2" max="2.0" step="0.1" value="${t}" class="w-full pk-range" />
        </label>
        <label class="space-y-1">
          <span class="text-muted">Mol awal HCl (koef 6)</span>
          <input data-role="hcl-slider" type="range" min="0.6" max="6.0" step="0.2" value="${n}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="stoich-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const s=e.querySelector('[data-role="al-slider"]'),r=e.querySelector('[data-role="hcl-slider"]'),l=()=>{t=Number(s.value),a()},c=()=>{n=Number(r.value),a()};return s.addEventListener("input",l),r.addEventListener("input",c),a(),()=>{s.removeEventListener("input",l),r.removeEventListener("input",c)}}function Qt(e,t){return String(e.mode||"bridge")==="stoichiometry"?Vt(t):_t(e,t)}function Gt(e,t){let n=e.pair==="base"?"base":"acid",a=Number.isFinite(Number(e.defaultConc))?Number(e.defaultConc):.1;const s=18e-6,r=18e-6,l=()=>{const m=n==="acid",x=m?"HCl (Asam Kuat)":"NaOH (Basa Kuat)",d=m?"CH₃COOH (Asam Lemah)":"NH₃ (Basa Lemah)",p="Terionisasi 100% (α = 1)",u=m?"H₃O⁺":"Na⁺",b=m?"Cl⁻":"OH⁻",g=m?"HA":"NH₃",w=m?"H₃O⁺":"NH₄⁺",M=m?"A⁻":"OH⁻",h=m?-Math.log10(a):14+Math.log10(a),y=Math.sqrt((m?s:r)*a),k=Math.min(100,y/a*100),C=m?-Math.log10(y):14+Math.log10(y),F=(B,L)=>{if(B)return Array.from({length:10},(R,P)=>{const O=P%2===0,q=L+22+P*29%108,I=114+Math.floor(P/2)*15;return`<circle cx="${q}" cy="${I}" r="8" fill="${O?"#DC2626":"#0F5C59"}" />
            <text x="${q}" y="${I+2.5}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${O?u:b}</text>`}).join("");const J=Array.from({length:8},(R,P)=>{const O=L+24+P*33%104,q=116+Math.floor(P/2)*17;return`<rect x="${O-11}" y="${q-6.5}" width="22" height="13" rx="6.5" fill="#64748B" />
          <text x="${O}" y="${q+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${g}</text>`}).join(""),D=`
        <circle cx="${L+42}" cy="176" r="7.5" fill="#DC2626" />
        <text x="${L+42}" y="178.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${w}</text>
        <circle cx="${L+108}" cy="172" r="7.5" fill="#0F5C59" />
        <text x="${L+108}" y="174.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${M}</text>
      `;return J+D},S=(B,L)=>`
      <line x1="${B-24}" y1="42" x2="${B-24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${B+24}" y1="42" x2="${B+24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${B-24}" y1="42" x2="${B-8}" y2="42" stroke="#475569" stroke-width="2" />
      <line x1="${B+8}" y1="42" x2="${B+24}" y2="42" stroke="#475569" stroke-width="2" />
      ${L?`<circle cx="${B}" cy="38" r="17" fill="#FDE047" opacity="0.38" />`:""}
      <circle cx="${B}" cy="38" r="10" fill="${L?"#FACC15":"#CBD5E1"}" stroke="${L?"#B45309":"#64748B"}" stroke-width="1.5" />
      <text x="${B}" y="62" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="${L?"var(--accent-amber)":"var(--ink-secondary)"}">${L?"NYALA TERANG":"NYALA REDUP"}</text>
    `;t.querySelectorAll("[data-pair]").forEach(B=>{const L=B;L.className=L.dataset.pair===n?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const A=t.querySelector('[data-role="dissoc-stage"]');A.innerHTML=`
      <svg viewBox="0 0 400 232" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Strong Beaker -->
        <text x="102" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${x}</text>
        ${S(102,!0)}
        <rect x="30" y="96" width="144" height="96" rx="8" fill="${m?"#FEE2E2":"#DBEAFE"}" opacity="0.55" />
        <path d="M 28 84 L 28 188 Q 28 194 34 194 L 170 194 Q 176 194 176 188 L 176 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${F(!0,28)}
        <text x="102" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">pH = ${Math.max(0,Math.min(14,h)).toFixed(2)} · ${p}</text>

        <!-- Weak Beaker -->
        <text x="298" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${d}</text>
        ${S(298,!1)}
        <rect x="226" y="96" width="144" height="96" rx="8" fill="${m?"#FEF3C7":"#E0F2FE"}" opacity="0.55" />
        <path d="M 224 84 L 224 188 Q 224 194 230 194 L 366 194 Q 372 194 372 188 L 372 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${F(!1,224)}
        <text x="298" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">pH = ${Math.max(0,Math.min(14,C)).toFixed(2)} · α ≈ ${k.toFixed(1)}%</text>
      </svg>
    `,t.querySelector('[data-role="dissoc-info"]').textContent=`M = ${a.toFixed(2)} M · Kuat (pH ${Math.max(0,Math.min(14,h)).toFixed(2)}, ion bebas banyak) vs Lemah (pH ${Math.max(0,Math.min(14,C)).toFixed(2)}, sebagian besar tetap molekul ${g})`};t.innerHTML=`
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
  `;const c=t.querySelector('[data-role="conc-slider"]'),o=()=>{a=Number(c.value),l()},i=m=>{const x=m.target.closest("[data-pair]");((x==null?void 0:x.dataset.pair)==="acid"||(x==null?void 0:x.dataset.pair)==="base")&&(n=x.dataset.pair,l())};return c.addEventListener("input",o),t.addEventListener("click",i),l(),()=>{c.removeEventListener("input",o),t.removeEventListener("click",i)}}function Yt(e){let n=.08,a=!1;const s=()=>{const i=n,m=1-n,x=a?2:1,d=i*x/(i*x+m),p=d*23.8,u=23.8-p,b=Math.min(10,Math.max(1,Math.round(d*30))),g=Math.max(1,Math.round(u/23.8*5)),w=(y,k)=>Array.from({length:k},(C,F)=>{const S=y+F*22;return`<g class="pk-vapor" style="animation-delay:${F*.25}s">
          <line x1="${S}" y1="108" x2="${S}" y2="74" stroke="var(--accent-primary)" stroke-width="1.8" />
          <polygon points="${S-3.5},78 ${S},70 ${S+3.5},78" fill="var(--accent-primary)" />
        </g>`}).join(""),M=Array.from({length:b},(y,k)=>{const C=238+k%5*26,F=114+Math.floor(k/5)*22;return`<circle cx="${C}" cy="${F}" r="6.5" fill="var(--accent-amber)" />
        <text x="${C}" y="${F+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${a?"Na⁺":"S"}</text>`}).join(""),h=e.querySelector('[data-role="vp-stage"]');h.innerHTML=`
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
        ${w(248,g)}
        ${M}
        <rect x="234" y="191" width="128" height="20" rx="5" fill="var(--status-ok-bg)" />
        <text x="298" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">P = ${u.toFixed(1).replace(".",",")} mmHg (ΔP ${p.toFixed(1).replace(".",",")})</text>
      </svg>
    `,e.querySelector('[data-role="vp-info"]').textContent=`Xt,ef = ${d.toFixed(3).replace(".",",")} · ΔP = Xt,ef × P° = ${p.toFixed(2).replace(".",",")} mmHg · Tekanan uap turun dari ${23.8} menjadi ${u.toFixed(2).replace(".",",")} mmHg`};e.innerHTML=`
    <div class="space-y-3">
      <div data-role="vp-stage"></div>
      <div class="flex flex-wrap items-center gap-3 text-xs">
        <label class="flex items-center gap-2 flex-1 min-w-[200px]">
          <span class="font-medium text-ink shrink-0">Fraksi mol (Xt)</span>
          <input data-role="xt-slider" type="range" min="0.02" max="0.25" step="0.01" value="${n}" class="flex-1 pk-range" />
        </label>
        <label class="inline-flex items-center gap-2 cursor-pointer text-ink">
          <input data-role="electrolyte-toggle" type="checkbox" class="pk-range" /> Elektrolit NaCl (i = 2)
        </label>
      </div>
      <p data-role="vp-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const r=e.querySelector('[data-role="xt-slider"]'),l=e.querySelector('[data-role="electrolyte-toggle"]'),c=()=>{n=Number(r.value),s()},o=()=>{a=l.checked,s()};return r.addEventListener("input",c),l.addEventListener("change",o),s(),()=>{r.removeEventListener("input",c),l.removeEventListener("change",o)}}function Zt(e){const t=[{id:"urea",label:"Urea (i = 1)",i:1,iReal:1,ions:["CO(NH₂)₂"],note:"Nonelektrolit: tidak terionisasi dalam air."},{id:"nacl",label:"NaCl (i = 2)",i:2,iReal:1.87,ions:["Na⁺","Cl⁻"],note:"Elektrolit biner (i terukur ≈ 1,87 karena ion pairing)."},{id:"cacl2",label:"CaCl₂ (i = 3)",i:3,iReal:2.6,ions:["Ca²⁺","Cl⁻","Cl⁻"],note:"Elektrolit terner (i terukur ≈ 2,60 pada 0,1 m)."}];let n=t[1],a=.5;const s=()=>{const o=a*1.86*n.i,i=a*.52*n.i,m=0-o,x=100+i,d=Math.max(10,Math.min(82,50-o*7)),p=Math.min(92,Math.max(20,48+i*14)),u=n.ions.flatMap((g,w)=>[0,1].map(M=>{const h=w*2+M,y=36+h%3*44+Math.floor(h/3)%2*14,k=78+Math.floor(h/3)*32,C=g.includes("⁻")?"#0F5C59":g.includes("⁺")?"#B45309":"#64748B";return`<circle cx="${y}" cy="${k}" r="${g.length>4?14:10}" fill="${C}" />
            <text x="${y}" y="${k+3}" text-anchor="middle" font-size="${g.length>4?5.5:7}" font-family="JetBrains Mono" font-weight="700" fill="#fff">${g}</text>`})).join("");e.querySelectorAll("[data-solute]").forEach(g=>{const w=g;w.className=w.dataset.solute===n.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted font-mono text-xs hover:text-ink"});const b=e.querySelector('[data-role="vh-stage"]');b.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Beaker -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PARTIKEL DALAM AIR (2 satuan)</text>
        <rect x="24" y="42" width="148" height="120" rx="8" fill="#E0F2FE" opacity="0.65" />
        <path d="M 22 32 L 22 158 Q 22 164 28 164 L 168 164 Q 174 164 174 158 L 174 32" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${u}
        <text x="98" y="184" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${n.ions.length*2} partikel aktif (i ideal = ${n.i})</text>

        <!-- Tf Thermometer -->
        <text x="248" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">TITIK BEKU (Tf)</text>
        <rect x="239" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="243" y="${138-d}" width="10" height="${d}" rx="5" fill="#0284C7" />
        <circle cx="248" cy="148" r="14" fill="#0284C7" />
        <text x="248" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#0284C7">${m.toFixed(2).replace(".",",")} °C</text>
        <text x="248" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTf = ${o.toFixed(2).replace(".",",")} °C</text>

        <!-- Tb Thermometer -->
        <text x="342" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">TITIK DIDIH (Tb)</text>
        <rect x="333" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="337" y="${138-p}" width="10" height="${p}" rx="5" fill="#DC2626" />
        <circle cx="342" cy="148" r="14" fill="#DC2626" />
        <text x="342" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">${x.toFixed(2).replace(".",",")} °C</text>
        <text x="342" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTb = ${i.toFixed(2).replace(".",",")} °C</text>
      </svg>
    `,e.querySelector('[data-role="vh-info"]').textContent=`m = ${a.toFixed(1).replace(".",",")} m · ${n.note}`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih zat terlarut">
        ${t.map(o=>`<button type="button" data-solute="${o.id}">${o.label}</button>`).join("")}
      </div>
      <div data-role="vh-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Molalitas (m)</span>
        <input data-role="m-slider" type="range" min="0.1" max="1.0" step="0.1" value="${a}" class="flex-1 pk-range" />
      </label>
      <p data-role="vh-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const r=e.querySelector('[data-role="m-slider"]'),l=()=>{a=Number(r.value),s()},c=o=>{const i=o.target.closest("[data-solute]");if(!(i!=null&&i.dataset.solute))return;const m=t.find(x=>x.id===i.dataset.solute);m&&(n=m,s())};return r.addEventListener("input",l),e.addEventListener("click",c),s(),()=>{r.removeEventListener("input",l),e.removeEventListener("click",c)}}function Wt(e){const t=[{id:"hypo",label:"Hipotonik (Air Murni)",leftH:76,rightH:48,arrowDir:"in",cellRx:26,cellRy:22,cellTitle:"Sel Membengkak",cellDesc:"Air masuk → risiko pecah (hemolisis)"},{id:"iso",label:"Isotonik (NaCl 0,9%)",leftH:62,rightH:62,arrowDir:"eq",cellRx:20,cellRy:13,cellTitle:"Sel Normal (Bikonkaf)",cellDesc:"Laju air masuk = air keluar (stabil)"},{id:"hyper",label:"Hipertonik (Air Garam Pekat)",leftH:44,rightH:82,arrowDir:"out",cellRx:14,cellRy:9,cellTitle:"Sel Mengerut",cellDesc:"Air keluar → dehidrasi sel (plasmolisis)"}];let n=t[1];const a=()=>{e.querySelectorAll("[data-tonicity]").forEach(o=>{const i=o;i.className=i.dataset.tonicity===n.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const r=128-n.leftH,l=128-n.rightH,c=e.querySelector('[data-role="osm-stage"]');c.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- U-Tube -->
        <text x="122" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PIPA U &amp; MEMBRAN SEMIPERMEABEL</text>
        <path d="M 52 34 L 52 128 Q 52 162 122 162 Q 192 162 192 128 L 192 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <path d="M 88 34 L 88 122 Q 88 134 122 134 Q 156 134 156 122 L 156 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <!-- Liquid Left -->
        <rect x="54" y="${r}" width="32" height="${128-r}" fill="#93C5FD" opacity="0.8" />
        <!-- Liquid Right -->
        <rect x="158" y="${l}" width="32" height="${128-l}" fill="#60A5FA" opacity="0.8" />
        <!-- Bottom connector liquid -->
        <path d="M 54 128 Q 54 160 122 160 Q 190 160 190 128 L 156 128 Q 156 136 122 136 Q 88 136 88 128 Z" fill="#93C5FD" opacity="0.7" />
        <!-- Membrane dashed line -->
        <line x1="122" y1="134" x2="122" y2="162" stroke="#B45309" stroke-width="3" stroke-dasharray="4 3" />
        <text x="122" y="176" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="#B45309">Membran</text>
        <!-- Water flow arrow -->
        <text x="122" y="151" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#1E3A8A">${n.arrowDir==="in"?"←":n.arrowDir==="out"?"→":"⇌"}</text>
        <!-- Solute dots on right -->
        <circle cx="168" cy="${l+14}" r="4.5" fill="#B45309" />
        <circle cx="180" cy="${l+28}" r="4.5" fill="#B45309" />
        <circle cx="168" cy="${l+42}" r="4.5" fill="#B45309" />
        <text x="70" y="189" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Sel</text>
        <text x="174" y="189" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Larutan</text>

        <!-- Red Blood Cell Box -->
        <rect x="228" y="34" width="152" height="156" rx="12" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <text x="304" y="54" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SEL DARAH MERAH</text>
        <ellipse cx="304" cy="108" rx="${n.cellRx}" ry="${n.cellRy}" fill="#DC2626" class="pk-bob" />
        <ellipse cx="304" cy="108" rx="${Math.max(4,n.cellRx*.45)}" ry="${Math.max(3,n.cellRy*.4)}" fill="#991B1B" opacity="0.55" />
        <text x="304" y="156" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${n.cellTitle}</text>
        <text x="304" y="172" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">${n.cellDesc}</text>
      </svg>
    `};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih kondisi tonisitas">
        ${t.map(r=>`<button type="button" data-tonicity="${r.id}">${r.label}</button>`).join("")}
      </div>
      <div data-role="osm-stage"></div>
    </div>
  `;const s=r=>{const l=r.target.closest("[data-tonicity]");if(!(l!=null&&l.dataset.tonicity))return;const c=t.find(o=>o.id===l.dataset.tonicity);c&&(n=c,a())};return e.addEventListener("click",s),a(),()=>e.removeEventListener("click",s)}function Xt(e,t){const n=String(e.mode||"vapor-pressure");return n==="vant-hoff"?Zt(t):n==="osmosis"?Wt(t):Yt(t)}const $e=[{id:"glukosa",label:"Glukosa (C₆H₁₂O₆)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:180,re:"CH₂O",reMr:30,rm:"C₆H₁₂O₆"},{id:"etana",label:"Etana (C₂H₆)",elements:[{sym:"C",pct:80,ar:12},{sym:"H",pct:20,ar:1}],mr:30,re:"CH₃",reMr:15,rm:"C₂H₆"},{id:"asam-asetat",label:"Asam Asetat (C₂H₄O₂)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:60,re:"CH₂O",reMr:30,rm:"C₂H₄O₂"}];function ea(e,t){let n=e.defaultTab==="empirical"?"empirical":"gas",a=1,s=0,r=1,l=$e[0];const c=.082057,o=()=>{t.querySelectorAll("[data-sw-tab]").forEach(b=>{const g=b;g.className=g.dataset.swTab===n?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const x=t.querySelector('[data-role="sw-body"]');if(n==="gas"){const b=s+273.15,g=a*c*b/r,w=Math.abs(s-0)<.5&&Math.abs(r-1)<.05?"STP (0 °C, 1 atm → 22,4 L/mol)":Math.abs(s-25)<.5&&Math.abs(r-1)<.05?"RTP (25 °C, 1 atm → 24,4 L/mol)":Math.abs(s-0)<.5&&Math.abs(r-.987)<.02?"IUPAC Modern (0 °C, 1 bar → 22,7 L/mol)":"Kondisi Umum (PV = nRT)",M=Math.min(94,Math.max(8,g/60*94));x.innerHTML=`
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
            <text x="61" y="146" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${g.toFixed(1).replace(".",",")} L</text>

            <text x="122" y="34" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${w}</text>
            <text x="122" y="60" font-size="12" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">V = (n × R × T) / P</text>
            <text x="122" y="82" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = ${a.toFixed(1).replace(".",",")} mol · T = ${b.toFixed(1).replace(".",",")} K · P = ${r.toFixed(1).replace(".",",")} atm</text>
            <text x="122" y="106" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">V = ${g.toFixed(2).replace(".",",")} Liter</text>
            <text x="122" y="126" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">Vₘ aktual = ${(g/a).toFixed(2).replace(".",",")} L/mol</text>
          </svg>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <label class="space-y-1"><span class="text-muted">Mol (n): ${a.toFixed(1)}</span><input data-sw-n type="range" min="0.5" max="2.5" step="0.5" value="${a}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Suhu (°C): ${s}</span><input data-sw-t type="range" min="0" max="100" step="5" value="${s}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Tekanan (atm): ${r.toFixed(1)}</span><input data-sw-p type="range" min="0.5" max="3.0" step="0.5" value="${r}" class="w-full pk-range" /></label>
          </div>
        </div>`;return}const d=l.elements.map(b=>({...b,mol:b.pct/b.ar})),p=Math.min(...d.map(b=>b.mol)),u=Math.round(l.mr/l.reMr);x.innerHTML=`
      <div class="space-y-3">
        <div class="flex flex-wrap gap-1.5">
          ${$e.map(b=>`<button type="button" data-emp="${b.id}" class="px-2.5 py-1 rounded-lg border text-[11px] font-mono ${b.id===l.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-surface text-muted hover:text-ink"}">${b.label}</button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-surface overflow-x-auto">
          <table class="w-full text-left text-xs font-mono">
            <thead class="bg-canvas border-b border-hairline text-muted">
              <tr><th class="p-2.5">Unsur</th><th class="p-2.5">% (g/100 g)</th><th class="p-2.5">Ar</th><th class="p-2.5">Mol (m/Ar)</th><th class="p-2.5">Rasio Bulat</th></tr>
            </thead>
            <tbody class="divide-y divide-hairline">
              ${d.map(b=>`<tr>
                    <td class="p-2.5 font-bold text-accent">${b.sym}</td>
                    <td class="p-2.5">${b.pct.toFixed(2).replace(".",",")}%</td>
                    <td class="p-2.5">${b.ar}</td>
                    <td class="p-2.5">${b.mol.toFixed(2).replace(".",",")}</td>
                    <td class="p-2.5 font-bold text-ink">${Math.round(b.mol/p)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="p-3 rounded-lg status-ok font-mono text-xs space-y-0.5">
          <p><strong>Rumus Empiris (RE):</strong> ${l.re} (Mr = ${l.reMr} g/mol)</p>
          <p><strong>Kelipatan k = Mr / Mr(RE):</strong> ${l.mr} / ${l.reMr} = ${u} → <strong>Rumus Molekul: ${l.rm}</strong></p>
        </div>
      </div>`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        <button type="button" data-sw-tab="gas">Gas Ideal &amp; STP/RTP</button>
        <button type="button" data-sw-tab="empirical">Rumus Empiris &amp; Molekul</button>
      </div>
      <div data-role="sw-body"></div>
    </div>
  `;const i=x=>{const d=x.target,p=d.closest("[data-sw-tab]");if((p==null?void 0:p.dataset.swTab)==="gas"||(p==null?void 0:p.dataset.swTab)==="empirical"){n=p.dataset.swTab,o();return}const u=d.closest("[data-gas-preset]");if(u!=null&&u.dataset.gasPreset){u.dataset.gasPreset==="stp"?(a=1,s=0,r=1):u.dataset.gasPreset==="rtp"?(a=1,s=25,r=1):(a=1,s=0,r=2),o();return}const b=d.closest("[data-emp]");if(b!=null&&b.dataset.emp){const g=$e.find(w=>w.id===b.dataset.emp);g&&(l=g,o())}},m=x=>{const d=x.target;d.matches("[data-sw-n]")?(a=Number(d.value),o()):d.matches("[data-sw-t]")?(s=Number(d.value),o()):d.matches("[data-sw-p]")&&(r=Number(d.value),o())};return t.addEventListener("click",i),t.addEventListener("input",m),o(),()=>{t.removeEventListener("click",i),t.removeEventListener("input",m)}}function H(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const xe=[{id:"h2o",formula:"H₂O",label:"H₂O (H : O = 1 : 8)",el1:"H₂",el2:"O₂",r1:1,r2:8,def1:4,def2:32,max1:10,max2:64,step1:1,step2:4,gasNote:"Uap air (gas)"},{id:"fes",formula:"FeS",label:"FeS (Fe : S = 7 : 4)",el1:"Fe",el2:"S",r1:7,r2:4,def1:21,def2:16,max1:42,max2:28,step1:7,step2:4,gasNote:"Uap belerang"},{id:"cuo",formula:"CuO",label:"CuO (Cu : O = 4 : 1)",el1:"Cu",el2:"O₂",r1:4,r2:1,def1:20,def2:8,max1:32,max2:12,step1:4,step2:1,gasNote:"Gas oksigen"}];function ta(e,t){const n=String(e.defaultCompound||"h2o");let a=xe.find(w=>w.id===n)||xe[0],s=a.def1,r=a.def2,l=!0;const c=()=>{const w=s/a.r1,M=r/a.r2,h=Math.min(w,M),y=h*a.r1,k=h*a.r2,C=y+k,F=Math.max(0,s-y),S=Math.max(0,r-k),A=s+r,B=l?0:Math.min(A*.25,k*.35+S*.5),L=Math.max(0,A-B);t.querySelectorAll("[data-bl-sys]").forEach(q=>{const I=q,se=I.dataset.blSys==="closed"===l;I.className=se?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink text-[11px]"}),t.querySelectorAll("[data-bl-comp]").forEach(q=>{const I=q,se=I.dataset.blComp===a.id;I.className=se?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const J=Math.max(1,A),D=Math.round(C/J*100),R=Math.round((F+S)/J*100),P=Math.max(0,Math.round(B/J*100)),O=t.querySelector('[data-role="bl-stage"]');O.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Balance & Flask -->
        <text x="108" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${l?"SISTEM TERTUTUP (TERSUMBAT)":"SISTEM TERBUKA (GAS LEPAS)"}</text>
        ${l?`<ellipse cx="108" cy="48" rx="18" ry="15" fill="var(--accent-primary)" opacity="0.28" stroke="var(--accent-primary)" stroke-width="1.6" class="pk-bob" />
               <rect x="96" y="61" width="24" height="9" rx="2" fill="#B45309" />`:`<g class="pk-vapor">
                 <path d="M 100 62 Q 95 48 103 36" fill="none" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3 2" />
                 <path d="M 114 62 Q 120 46 112 34" fill="none" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3 2" />
               </g>
               <text x="108" y="29" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--accent-amber)">${H(a.gasNote||"gas keluar")}</text>`}
        <!-- Erlenmeyer flask -->
        <path d="M 96 70 L 96 90 L 66 136 Q 63 142 70 142 L 146 142 Q 153 142 150 136 L 120 90 L 120 70" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
        <path d="M 76 122 L 140 122 L 147 137 Q 149 140 144 140 L 72 140 Q 67 140 69 137 Z" fill="var(--accent-primary)" opacity="0.38" />
        <text x="108" y="135" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${H(a.formula)}</text>

        <!-- Digital Analytical Balance -->
        <rect x="52" y="143" width="112" height="6" rx="2" fill="var(--border-hairline)" />
        <path d="M 42 151 L 174 151 L 182 188 L 34 188 Z" fill="var(--bg-subtle)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <rect x="56" y="159" width="104" height="22" rx="4" fill="#0F172A" />
        <text x="108" y="174" text-anchor="middle" font-size="11.5" font-family="JetBrains Mono" font-weight="700" fill="${l?"#4ADE80":"#FBBF24"}">${L.toFixed(1).replace(".",",")} g</text>
        <text x="108" y="199" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Awal: ${A.toFixed(1).replace(".",",")} g · Terbaca: ${L.toFixed(1).replace(".",",")} g</text>

        <!-- Mass Breakdown Panel (right) -->
        <text x="302" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">NERACA MASSA (${H(a.el1)} : ${H(a.el2)} = ${a.r1} : ${a.r2})</text>
        <rect x="206" y="34" width="194" height="156" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />

        <text x="218" y="54" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Produk ${H(a.formula)}: <tspan font-weight="700" fill="var(--accent-primary)">${C.toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="60" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="60" width="${Math.max(0,Math.round(D*1.7))}" height="12" rx="4" fill="var(--accent-primary)" />

        <text x="218" y="92" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Sisa ${F>.01?H(a.el1):S>.01?H(a.el2):"tidak ada"}: <tspan font-weight="700" fill="var(--accent-amber)">${(F+S).toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="98" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="98" width="${Math.max(0,Math.round(R*1.7))}" height="12" rx="4" fill="var(--accent-amber)" />

        ${B>0?`<text x="218" y="128" font-size="8.5" font-family="JetBrains Mono" fill="#B91C1C">Gas lepas (tidak tertimbang): ${B.toFixed(1).replace(".",",")} g</text>
               <rect x="218" y="134" width="170" height="10" rx="4" fill="var(--bg-subtle)" />
               <rect x="218" y="134" width="${Math.max(4,Math.round(P*1.7))}" height="10" rx="4" fill="#DC2626" opacity="0.7" />`:'<text x="218" y="132" font-size="8.5" font-family="JetBrains Mono" fill="var(--status-ok-ink)">Tidak ada gas yang hilang ke udara.</text>'}

        <line x1="218" y1="154" x2="388" y2="154" stroke="var(--border-hairline)" stroke-width="1" />
        <text x="218" y="169" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Bereaksi: ${y.toFixed(1).replace(".",",")} g ${H(a.el1)} + ${k.toFixed(1).replace(".",",")} g ${H(a.el2)}</text>
        <text x="218" y="182" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Total kekal = ${(C+F+S).toFixed(1).replace(".",",")} g (produk + sisa)</text>
      </svg>
    `,t.querySelector('[data-role="bl-summary"]').textContent=l?`Lavoisier terpenuhi: massa awal (${A.toFixed(1).replace(".",",")} g) = produk (${C.toFixed(1).replace(".",",")} g) + sisa (${(F+S).toFixed(1).replace(".",",")} g).`:`Di wadah terbuka, neraca tampak turun ${B.toFixed(1).replace(".",",")} g karena gas lepas — massa total alam semesta tetap ${A.toFixed(1).replace(".",",")} g.`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih senyawa Proust">
          ${xe.map(w=>`<button type="button" data-bl-comp="${w.id}">${H(w.label)}</button>`).join("")}
        </div>
        <div class="flex gap-1.5" role="group" aria-label="Jenis sistem">
          <button type="button" data-bl-sys="closed">Sistem Tertutup</button>
          <button type="button" data-bl-sys="open">Sistem Terbuka</button>
        </div>
      </div>
      <div data-role="bl-stage"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l1">${H(a.el1)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v1">${s}</strong></span>
          <input data-role="bl-m1" type="range" min="${a.step1}" max="${a.max1}" step="${a.step1}" value="${s}" class="w-full pk-range" />
        </label>
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l2">${H(a.el2)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v2">${r}</strong></span>
          <input data-role="bl-m2" type="range" min="${a.step2}" max="${a.max2}" step="${a.step2}" value="${r}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="bl-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const o=t.querySelector('[data-role="bl-m1"]'),i=t.querySelector('[data-role="bl-m2"]'),m=t.querySelector('[data-role="bl-v1"]'),x=t.querySelector('[data-role="bl-v2"]'),d=t.querySelector('[data-role="bl-l1"]'),p=t.querySelector('[data-role="bl-l2"]'),u=()=>{s=Number(o.value),m.textContent=String(s),c()},b=()=>{r=Number(i.value),x.textContent=String(r),c()},g=w=>{const M=w.target,h=M.closest("[data-bl-sys]");if(h!=null&&h.dataset.blSys){l=h.dataset.blSys==="closed",c();return}const y=M.closest("[data-bl-comp]");if(y!=null&&y.dataset.blComp){const k=xe.find(C=>C.id===y.dataset.blComp);if(!k)return;a=k,s=k.def1,r=k.def2,o.min=String(k.step1),o.max=String(k.max1),o.step=String(k.step1),o.value=String(s),i.min=String(k.step2),i.max=String(k.max2),i.step=String(k.step2),i.value=String(r),d.textContent=k.el1,p.textContent=k.el2,m.textContent=String(s),x.textContent=String(r),c()}};return o.addEventListener("input",u),i.addEventListener("input",b),t.addEventListener("click",g),c(),()=>{o.removeEventListener("input",u),i.removeEventListener("input",b),t.removeEventListener("click",g)}}const we=[{id:"co",label:"CO vs CO₂",el1:"C",el2:"O",c1Name:"CO",c1M1:12,c1M2:16,c2Name:"CO₂",c2M1:24,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"no",label:"NO vs NO₂",el1:"N",el2:"O",c1Name:"NO",c1M1:14,c1M2:16,c2Name:"NO₂",c2M1:28,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"so",label:"SO₂ vs SO₃",el1:"S",el2:"O",c1Name:"SO₂",c1M1:32,c1M2:32,c2Name:"SO₃",c2M1:16,c2M2:24,ratioText:"2 : 3",c1Atoms:[1,2],c2Atoms:[1,3]},{id:"feo",label:"FeO vs Fe₂O₃",el1:"Fe",el2:"O",c1Name:"FeO",c1M1:56,c1M2:16,c2Name:"Fe₂O₃",c2M1:112,c2M2:48,ratioText:"2 : 3",c1Atoms:[1,1],c2Atoms:[2,3]}];function aa(e){let t=we[0],n=!1;const a=(l,c,o,i,m,x)=>{const d=[];for(let p=0;p<o;p++){const u=l-10+p*16-(o-1)*8;d.push(`<circle cx="${u}" cy="${c}" r="8" fill="#0F5C59" /><text x="${u}" y="${c+3}" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${H(m)}</text>`)}for(let p=0;p<i;p++){const u=l+10+p*14-(i-1)*6,b=c+(p%2===0?-12:12);d.push(`<circle cx="${u}" cy="${b}" r="6.5" fill="#B45309" /><text x="${u}" y="${b+2.5}" text-anchor="middle" font-size="6" font-family="JetBrains Mono" font-weight="700" fill="#fff">${H(x)}</text>`)}return d.join("")},s=()=>{const l=n?t.c1M1/t.c2M1:1,c=t.c2M1*l,o=t.c2M2*l,i=Math.max(t.c1M1,t.c1M2,c,o);e.querySelectorAll("[data-dl-pair]").forEach(d=>{const p=d;p.className=p.dataset.dlPair===t.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const m=e.querySelector('[data-role="dl-eq-btn"]');m.className=n?"px-3 py-1 rounded-lg border border-accent bg-status-ok text-accent text-[11px] font-bold":"px-3 py-1 rounded-lg border border-amberlab/60 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle",m.textContent=n?`Massa ${t.el1} Sudah Sama (${t.c1M1} g)`:`Samakan Massa ${t.el1}`;const x=e.querySelector('[data-role="dl-stage"]');x.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Compound 1 -->
        <rect x="16" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />
        <text x="109" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa I: ${H(t.c1Name)}</text>
        ${a(109,64,t.c1Atoms[0],t.c1Atoms[1],t.el1,t.el2)}
        <text x="28" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${H(t.el1)}: ${t.c1M1} g</text>
        <rect x="86" y="94" width="${Math.max(8,Math.round(t.c1M1/i*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="28" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${H(t.el2)}: ${t.c1M2} g</text>
        <rect x="86" y="114" width="${Math.max(8,Math.round(t.c1M2/i*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Compound 2 -->
        <rect x="218" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="${n?"var(--accent-primary)":"var(--border-hairline)"}" stroke-width="${n?"2":"1.4"}" />
        <text x="311" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa II: ${H(t.c2Name)}</text>
        ${a(311,64,t.c2Atoms[0],t.c2Atoms[1],t.el1,t.el2)}
        <text x="230" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${H(t.el1)}: ${c.toFixed(0)} g</text>
        <rect x="288" y="94" width="${Math.max(8,Math.round(c/i*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="230" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${H(t.el2)}: ${o.toFixed(0)} g</text>
        <rect x="288" y="114" width="${Math.max(8,Math.round(o/i*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Ratio Strip -->
        <rect x="16" y="148" width="388" height="24" rx="7" fill="${n?"var(--status-ok-bg)":"var(--bg-subtle)"}" />
        <text x="210" y="164" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="${n?"var(--accent-primary)":"var(--ink-secondary)"}">
          ${n?`Massa ${H(t.el1)} tetap (${t.c1M1} g) → Rasio ${H(t.el2)} = ${t.c1M2} : ${o.toFixed(0)} = ${H(t.ratioText)} (bulat sederhana)`:`Tekan "Samakan Massa ${H(t.el1)}" untuk melihat rasio bilangan bulat massa ${H(t.el2)}`}
        </text>
      </svg>
    `};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          ${we.map(l=>`<button type="button" data-dl-pair="${l.id}">${H(l.label)}</button>`).join("")}
        </div>
        <button type="button" data-role="dl-eq-btn"></button>
      </div>
      <div data-role="dl-stage"></div>
    </div>
  `;const r=l=>{const c=l.target,o=c.closest("[data-dl-pair]");if(o!=null&&o.dataset.dlPair){const i=we.find(m=>m.id===o.dataset.dlPair);i&&(t=i,n=!1,s());return}c.closest('[data-role="dl-eq-btn"]')&&(n=!n,s())};return e.addEventListener("click",r),s(),()=>e.removeEventListener("click",r)}const fe=[{id:"h2o",label:"2 H₂ + O₂ → 2 H₂O(g)",equation:"2 H₂(g) + O₂(g) → 2 H₂O(g)",species:[{formula:"H₂",coef:2,side:"r",color:"#0F5C59"},{formula:"O₂",coef:1,side:"r",color:"#DC2626"},{formula:"H₂O(g)",coef:2,side:"p",color:"#2563EB"}]},{id:"nh3",label:"N₂ + 3 H₂ → 2 NH₃",equation:"N₂(g) + 3 H₂(g) → 2 NH₃(g)",species:[{formula:"N₂",coef:1,side:"r",color:"#1D4ED8"},{formula:"H₂",coef:3,side:"r",color:"#0F5C59"},{formula:"NH₃",coef:2,side:"p",color:"#B45309"}]},{id:"c3h8",label:"C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O(g)",equation:"C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)",species:[{formula:"C₃H₈",coef:1,side:"r",color:"#334155"},{formula:"O₂",coef:5,side:"r",color:"#DC2626"},{formula:"CO₂",coef:3,side:"p",color:"#0F5C59"},{formula:"H₂O(g)",coef:4,side:"p",color:"#2563EB"}]}];function na(e,t){const n=String(e.defaultReaction||"h2o");let a=fe.find(i=>i.id===n)||fe[0],s=10;const r=()=>{t.querySelectorAll("[data-gl-rx]").forEach(h=>{const y=h;y.className=y.dataset.glRx===a.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[10.5px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[10.5px]"});const i=a.species.reduce((h,y)=>h+y.coef,0),m=24,x=8,d=396-m-x*(a.species.length-1);let p=12,u=!1;const b=a.species.map(h=>{const y=[];h.side==="p"&&!u&&(u=!0,y.push(`<text x="${p+9}" y="94" text-anchor="middle" font-size="14" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">→</text>`),p+=m);const k=Math.max(44,Math.round(h.coef/i*d)),C=h.coef*s,F=Array.from({length:h.coef},(S,A)=>{const B=Math.min(h.coef,Math.max(1,Math.floor((k-10)/16))),L=A%B,J=Math.floor(A/B),D=p+k/2-(B-1)*14/2+L*14,R=74+J*16;return`<circle cx="${D}" cy="${R}" r="5.5" fill="${h.color}" class="pk-bob" style="animation-delay:${A*.12}s" />`}).join("");return y.push(`
          <rect x="${p}" y="42" width="${k}" height="86" rx="8" fill="var(--bg-canvas)" stroke="${h.color}" stroke-width="1.8" />
          ${F}
          <text x="${p+k/2}" y="57" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${h.color}">${H(h.formula)}</text>
          <text x="${p+k/2}" y="142" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${C} L</text>
          <text x="${p+k/2}" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">koef ${h.coef}</text>
        `),p+=k+x,y.join("")}).join(""),g=a.species.map(h=>h.coef*s).join(" : "),w=a.species.map(h=>h.coef).join(" : "),M=t.querySelector('[data-role="gl-stage"]');M.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${H(a.equation)} (P, T sama)</text>
        ${b}
        <rect x="12" y="162" width="396" height="17" rx="5" fill="var(--status-ok-bg)" />
        <text x="210" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Rasio Volume = ${g} L  =  Rasio Koefisien (${w})  =  Rasio Molekul (Avogadro)</text>
      </svg>
    `,t.querySelector('[data-role="gl-val"]').textContent=String(s)};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih reaksi gas">
        ${fe.map(i=>`<button type="button" data-gl-rx="${i.id}">${H(i.label)}</button>`).join("")}
      </div>
      <div data-role="gl-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Volume dasar 1 koefisien: <strong class="font-mono" data-role="gl-val">${s}</strong> L</span>
        <input data-role="gl-slider" type="range" min="5" max="30" step="5" value="${s}" class="flex-1 pk-range" />
      </label>
    </div>
  `;const l=t.querySelector('[data-role="gl-slider"]'),c=()=>{s=Number(l.value),r()},o=i=>{const m=i.target.closest("[data-gl-rx]");if(!(m!=null&&m.dataset.glRx))return;const x=fe.find(d=>d.id===m.dataset.glRx);x&&(a=x,r())};return l.addEventListener("input",c),t.addEventListener("click",o),r(),()=>{l.removeEventListener("input",c),t.removeEventListener("click",o)}}function ra(e,t){const n=String(e.mode||"lavoisier-proust");return n==="dalton"?aa(t):n==="gay-lussac-avogadro"?na(e,t):ta(e,t)}function j(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const sa=["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉"];function be(e){return String(e).split("").map(t=>sa[Number(t)]??t).join("")}function la(e,t){let n=Math.abs(e),a=Math.abs(t);for(;a!==0;){const s=a;a=n%a,n=s}return n||1}const ge=[{id:"na",label:"Na⁺",sym:"Na",charge:1,poly:!1,varCharge:!1,name:"natrium",note:"Gol. IA (muatan tetap +1)"},{id:"ca",label:"Ca²⁺",sym:"Ca",charge:2,poly:!1,varCharge:!1,name:"kalsium",note:"Gol. IIA (muatan tetap +2)"},{id:"al",label:"Al³⁺",sym:"Al",charge:3,poly:!1,varCharge:!1,name:"aluminium",note:"Gol. IIIA (muatan tetap +3)"},{id:"fe2",label:"Fe²⁺",sym:"Fe",charge:2,poly:!1,varCharge:!0,name:"besi(II)",note:"Transisi (muatan ganda)"},{id:"fe3",label:"Fe³⁺",sym:"Fe",charge:3,poly:!1,varCharge:!0,name:"besi(III)",note:"Transisi (muatan ganda)"},{id:"cu2",label:"Cu²⁺",sym:"Cu",charge:2,poly:!1,varCharge:!0,name:"tembaga(II)",note:"Transisi (muatan ganda)"},{id:"nh4",label:"NH₄⁺",sym:"NH₄",charge:1,poly:!0,varCharge:!1,name:"amonium",note:"Kation poliatomik (+1)"}],he=[{id:"cl",label:"Cl⁻",sym:"Cl",charge:1,poly:!1,name:"klorida",note:"Halida (−1)"},{id:"o",label:"O²⁻",sym:"O",charge:2,poly:!1,name:"oksida",note:"Oksigen (−2)"},{id:"oh",label:"OH⁻",sym:"OH",charge:1,poly:!0,name:"hidroksida",note:"Poliatomik (−1)"},{id:"so4",label:"SO₄²⁻",sym:"SO₄",charge:2,poly:!0,name:"sulfat",note:"Poliatomik (−2)"},{id:"no3",label:"NO₃⁻",sym:"NO₃",charge:1,poly:!0,name:"nitrat",note:"Poliatomik (−1)"},{id:"co3",label:"CO₃²⁻",sym:"CO₃",charge:2,poly:!0,name:"karbonat",note:"Poliatomik (−2)"},{id:"po4",label:"PO₄³⁻",sym:"PO₄",charge:3,poly:!0,name:"fosfat",note:"Poliatomik (−3)"}];function et(e){const t=String(e??"").trim().toLowerCase();return t&&ge.find(n=>n.id===t||n.label.toLowerCase()===t||n.sym.toLowerCase()===t)||ge[0]}function tt(e){const t=String(e??"").trim().toLowerCase();return t&&he.find(n=>n.id===t||n.label.toLowerCase()===t||n.sym.toLowerCase()===t)||he[0]}function ia(e,t){let n=et(e.defaultCation),a=tt(e.defaultAnion);const s=document.createElement("div");s.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",s.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Perakit Rumus &amp; Nama Senyawa Ionik</div>
        <div class="text-[11px] text-muted">Pilih satu kation dan satu anion untuk melihat penyederhanaan FPB, tanda kurung, dan aturan angka Romawi.</div>
      </div>
      <div class="text-[10px] font-mono px-2 py-0.5 rounded-full border border-hairline bg-canvas text-muted">Σ muatan = 0</div>
    </div>

    <div class="space-y-2">
      <div>
        <div class="text-[10px] font-semibold uppercase tracking-wider text-muted mb-1">1. Kation (+)</div>
        <div class="flex flex-wrap gap-1.5" data-role="cat-list">
          ${ge.map(o=>`<button type="button" data-cat="${j(o.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] transition cursor-pointer">${j(o.label)}</button>`).join("")}
        </div>
      </div>
      <div>
        <div class="text-[10px] font-semibold uppercase tracking-wider text-muted mb-1">2. Anion (−)</div>
        <div class="flex flex-wrap gap-1.5" data-role="an-list">
          ${he.map(o=>`<button type="button" data-an="${j(o.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] transition cursor-pointer">${j(o.label)}</button>`).join("")}
        </div>
      </div>
    </div>

    <div data-role="stage" class="rounded-xl border border-hairline bg-canvas p-3 space-y-3"></div>
  `,t.replaceChildren(s);const r=s.querySelector('[data-role="stage"]'),l=()=>{s.querySelectorAll("button[data-cat]").forEach(O=>{const q=O,I=q.dataset.cat===n.id;q.className=I?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"}),s.querySelectorAll("button[data-an]").forEach(O=>{const q=O,I=q.dataset.an===a.id;q.className=I?"px-2.5 py-1 rounded-lg border border-amberlab bg-amberlab text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"});const o=a.charge,i=n.charge,m=la(o,i),x=o/m,d=i/m,p=x>1?n.poly?`(${n.sym})${be(x)}`:`${n.sym}${be(x)}`:n.sym,u=d>1?a.poly?`(${a.sym})${be(d)}`:`${a.sym}${be(d)}`:a.sym,b=`${p}${u}`,g=`${n.name} ${a.name}`,w=x*n.charge,M=d*a.charge,h=76,y=44,k=8,C=Math.max(x,d),F=Math.max(280,C*h+(C-1)*k+120),S=18,A=74,B=Array.from({length:x},(O,q)=>{const I=104+q*(h+k);return`
        <g>
          <rect x="${I}" y="${S}" width="${h}" height="${y}" rx="10" fill="#E6F2F1" stroke="#0F5C59" stroke-width="1.5" />
          <text x="${I+h/2}" y="${S+21}" text-anchor="middle" font-size="13" font-weight="700" fill="#0F5C59" font-family="ui-monospace, monospace">${j(n.label)}</text>
          <text x="${I+h/2}" y="${S+35}" text-anchor="middle" font-size="9.5" fill="#1F4F4D">+${n.charge}</text>
        </g>`}).join(""),L=Array.from({length:d},(O,q)=>{const I=104+q*(h+k);return`
        <g>
          <rect x="${I}" y="${A}" width="${h}" height="${y}" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5" />
          <text x="${I+h/2}" y="${A+21}" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E" font-family="ui-monospace, monospace">${j(a.label)}</text>
          <text x="${I+h/2}" y="${A+35}" text-anchor="middle" font-size="9.5" fill="#92400E">−${a.charge}</text>
        </g>`}).join(""),J=n.poly&&x>1||a.poly&&d>1,D=m>1?`Silang awal ${o} : ${i} disederhanakan ÷ FPB (${m}) → ${x} : ${d}`:`Rasio ${x} : ${d} sudah paling sederhana (FPB = 1)`,R=J?"Aktif — ion poliatomik berjumlah lebih dari 1":n.poly||a.poly?"Tidak perlu — ion poliatomik berjumlah tepat 1":"Tidak perlu — kedua ion monoatomik",P=n.varCharge?`Wajib — ${n.sym} punya lebih dari satu tingkat oksidasi (${n.name})`:`Dilarang — ${n.sym} bermuatan tetap (+${n.charge}), tanpa Romawi`;r.innerHTML=`
      <div class="grid sm:grid-cols-2 gap-3 items-center pb-2.5 border-b border-hairline">
        <div>
          <div class="text-[10px] uppercase tracking-wider text-muted font-semibold">Rumus Empiris Ionik</div>
          <div class="text-2xl font-mono font-bold text-ink tracking-tight" data-role="formula">${j(b)}</div>
        </div>
        <div class="sm:text-right">
          <div class="text-[10px] uppercase tracking-wider text-muted font-semibold">Nama Resmi IUPAC</div>
          <div class="text-lg font-bold text-accent" data-role="iupac-name">${j(g)}</div>
        </div>
      </div>

      <div class="overflow-x-auto">
        <svg viewBox="0 0 ${F} 134" class="w-full max-w-full h-auto" role="img" aria-label="Diagram keseimbangan muatan ${j(b)}">
          <text x="8" y="${S+19}" font-size="10.5" font-weight="600" fill="#0F5C59">Kation × ${x}</text>
          <text x="8" y="${S+34}" font-size="10" fill="#64748B" font-family="ui-monospace, monospace">Total +${w}</text>
          ${B}
          <text x="8" y="${A+19}" font-size="10.5" font-weight="600" fill="#B45309">Anion × ${d}</text>
          <text x="8" y="${A+34}" font-size="10" fill="#64748B" font-family="ui-monospace, monospace">Total −${M}</text>
          ${L}
        </svg>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-surface border border-hairline text-[11px] font-mono">
        <span class="text-ink">Neraca muatan: <strong class="text-accent">+${w}</strong> + (<strong class="text-amberlab">−${M}</strong>) = <strong>0</strong></span>
        <span class="text-muted">${j(n.note)} · ${j(a.note)}</span>
      </div>

      <div class="grid sm:grid-cols-3 gap-2 text-[11px]">
        <div class="rounded-lg border ${m>1?"border-accent/50 bg-accent/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Penyederhanaan FPB</div>
          <div class="text-muted leading-snug mt-0.5">${j(D)}</div>
        </div>
        <div class="rounded-lg border ${J?"border-amberlab/50 bg-amberlab/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Tanda Kurung</div>
          <div class="text-muted leading-snug mt-0.5">${j(R)}</div>
        </div>
        <div class="rounded-lg border ${n.varCharge?"border-accent/50 bg-accent/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Angka Romawi Stock</div>
          <div class="text-muted leading-snug mt-0.5">${j(P)}</div>
        </div>
      </div>
    `},c=o=>{const i=o.target,m=i==null?void 0:i.closest("button[data-cat]");if(m!=null&&m.dataset.cat){n=et(m.dataset.cat),l();return}const x=i==null?void 0:i.closest("button[data-an]");x!=null&&x.dataset.an&&(a=tt(x.dataset.an),l())};return s.addEventListener("click",c),l(),()=>s.removeEventListener("click",c)}const Me=[{id:"cacl2-ccl4",pill:"CaCl₂ vs CCl₄",heading:"Logam + Nonlogam (Ionik) vs Nonlogam + Nonlogam (Kovalen)",reason:'Ca adalah logam Gol. IIA sehingga CaCl₂ memakai aturan ionik tanpa awalan "di-". Sebaliknya, C dan Cl sama-sama nonlogam sehingga CCl₄ wajib memakai awalan Yunani "tetra-".',wrongNote:'Miskonsepsi umum: menyebut CaCl₂ sebagai "kalsium diklorida".',left:{badge:"IONIK",formula:"CaCl₂",name:"kalsium klorida",subRule:"Tanpa awalan Yunani & tanpa (II)",svgKind:"ionic",dots:[{x:54,y:34,r:15,fill:"#0F5C59",label:"Ca²⁺"},{x:96,y:24,r:11,fill:"#B45309",label:"Cl⁻"},{x:96,y:46,r:11,fill:"#B45309",label:"Cl⁻"}]},right:{badge:"KOVALEN",formula:"CCl₄",name:"karbon tetraklorida",subRule:'Awalan "tetra-" untuk 4 atom Cl',svgKind:"covalent",dots:[{x:75,y:34,r:13,fill:"#334155",label:"C"},{x:46,y:18,r:10,fill:"#0F5C59",label:"Cl"},{x:104,y:18,r:10,fill:"#0F5C59",label:"Cl"},{x:46,y:50,r:10,fill:"#0F5C59",label:"Cl"},{x:104,y:50,r:10,fill:"#0F5C59",label:"Cl"}]}},{id:"co-co2",pill:"CO vs CO₂",heading:'Elisi Huruf Vokal & Larangan Awalan "mono-" pada Unsur Pertama',reason:'Awalan "mono-" tidak pernah dipakai pada unsur pertama (bukan monokarbon). Pada unsur kedua, "mono-" + "oksida" diluluhkan menjadi "monoksida" (bukan "monooksida").',wrongNote:'Miskonsepsi umum: menulis "monokarbon monooksida".',left:{badge:"KOVALEN",formula:"CO",name:"karbon monoksida",subRule:"1 C (tanpa mono-) + 1 O (monoksida)",svgKind:"covalent",dots:[{x:58,y:34,r:13,fill:"#334155",label:"C"},{x:92,y:34,r:12,fill:"#B45309",label:"O"}]},right:{badge:"KOVALEN",formula:"CO₂",name:"karbon dioksida",subRule:"1 C (tanpa mono-) + 2 O (dioksida)",svgKind:"covalent",dots:[{x:75,y:34,r:13,fill:"#334155",label:"C"},{x:44,y:34,r:12,fill:"#B45309",label:"O"},{x:106,y:34,r:12,fill:"#B45309",label:"O"}]}},{id:"n2o4-n2o5",pill:"N₂O₄ vs N₂O₅",heading:"Dua Unsur Nonlogam dengan Indeks Pertama > 1",reason:'Karena jumlah atom N adalah 2 (> 1), unsur pertama memakai awalan "di-". Pada tata nama Indonesia dikenal "tetraoksida / tetroksida" dan "pentaoksida / pentoksida" (peluluhan vokal IUPAC).',wrongNote:"Perhatikan: rasio kovalen TIDAK disederhanakan seperti senyawa ionik (N₂O₄ ≠ NO₂).",left:{badge:"KOVALEN",formula:"N₂O₄",name:"dinitrogen tetraoksida",subRule:"Juga baku: dinitrogen tetroksida",svgKind:"covalent",dots:[{x:58,y:34,r:11,fill:"#0F5C59",label:"N"},{x:92,y:34,r:11,fill:"#0F5C59",label:"N"},{x:38,y:18,r:9,fill:"#B45309",label:"O"},{x:38,y:50,r:9,fill:"#B45309",label:"O"},{x:112,y:18,r:9,fill:"#B45309",label:"O"},{x:112,y:50,r:9,fill:"#B45309",label:"O"}]},right:{badge:"KOVALEN",formula:"N₂O₅",name:"dinitrogen pentaoksida",subRule:"Juga baku: dinitrogen pentoksida",svgKind:"covalent",dots:[{x:53,y:34,r:11,fill:"#0F5C59",label:"N"},{x:97,y:34,r:11,fill:"#0F5C59",label:"N"},{x:75,y:34,r:9,fill:"#B45309",label:"O"},{x:35,y:18,r:9,fill:"#B45309",label:"O"},{x:35,y:50,r:9,fill:"#B45309",label:"O"},{x:115,y:18,r:9,fill:"#B45309",label:"O"},{x:115,y:50,r:9,fill:"#B45309",label:"O"}]}},{id:"fecl2-fecl3",pill:"FeCl₂ vs FeCl₃",heading:"Kation Logam Transisi: Sistem Stock, Bukan Awalan Yunani",reason:'Besi (Fe) adalah logam bermuatan ganda (+2 atau +3). Muatan kation ditandai angka Romawi di dalam kurung tanpa spasi setelah nama logam, bukan awalan "di-" atau "tri-".',wrongNote:'Miskonsepsi umum: menyebut FeCl₃ sebagai "besi triklorida".',left:{badge:"IONIK",formula:"FeCl₂",name:"besi(II) klorida",subRule:"Biloks Fe = +2 (hijau pucat)",svgKind:"ionic",dots:[{x:54,y:34,r:15,fill:"#0F5C59",label:"Fe²⁺"},{x:96,y:23,r:11,fill:"#B45309",label:"Cl⁻"},{x:96,y:45,r:11,fill:"#B45309",label:"Cl⁻"}]},right:{badge:"IONIK",formula:"FeCl₃",name:"besi(III) klorida",subRule:"Biloks Fe = +3 (kuning kecokelatan)",svgKind:"ionic",dots:[{x:52,y:34,r:15,fill:"#92400E",label:"Fe³⁺"},{x:92,y:17,r:10,fill:"#0F5C59",label:"Cl⁻"},{x:106,y:34,r:10,fill:"#0F5C59",label:"Cl⁻"},{x:92,y:51,r:10,fill:"#0F5C59",label:"Cl⁻"}]}},{id:"cuso4-hydrate",pill:"CuSO₄·5H₂O",heading:"Senyawa Hidrat vs Garam Anhidrat (Pengikatan Molekul Air Kristal)",reason:"Tanda titik tengah (·) menandakan 5 molekul H₂O terikat di dalam kisi kristal setiap 1 satuan rumus CuSO₄—bukan operasi perkalian. Saat dipanaskan, air menguap menjadi anhidrat putih.",wrongNote:"Perhatikan: bilangan oksidasi Cu tetap +2 karena H₂O adalah molekul netral (0).",left:{badge:"IONIK",formula:"CuSO₄",name:"tembaga(II) sulfat anhidrat",subRule:"Tanpa air kristal (serbuk putih)",svgKind:"ionic",dots:[{x:56,y:34,r:14,fill:"#64748B",label:"Cu²⁺"},{x:94,y:34,r:15,fill:"#475569",label:"SO₄"}]},right:{badge:"HIDRAT",formula:"CuSO₄·5H₂O",name:"tembaga(II) sulfat pentahidrat",subRule:"5 H₂O kristal (biru azure / terusi)",svgKind:"hydrate",dots:[{x:54,y:34,r:13,fill:"#0F5C59",label:"Cu²⁺"},{x:86,y:34,r:14,fill:"#B45309",label:"SO₄"},{x:118,y:18,r:7,fill:"#2563EB",label:"H₂O"},{x:124,y:34,r:7,fill:"#2563EB",label:"H₂O"},{x:118,y:50,r:7,fill:"#2563EB",label:"H₂O"},{x:30,y:20,r:7,fill:"#2563EB",label:"H₂O"},{x:30,y:48,r:7,fill:"#2563EB",label:"H₂O"}]}}];function oa(e){return e==="IONIK"?"bg-accent/10 text-accent border-accent/30":e==="HIDRAT"?"bg-sky-50 text-sky-800 border-sky-200":"bg-amberlab/10 text-amberlab border-amberlab/30"}function at(e){const t=e.dots.map(n=>`
        <g>
          <circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${n.fill}" opacity="0.92" />
          <text x="${n.x}" y="${n.y+3}" text-anchor="middle" font-size="${n.r<=8?"5.2":"8"}" font-weight="700" fill="#FFFFFF" font-family="ui-monospace, monospace">${j(n.label)}</text>
        </g>`).join("");return`
    <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${oa(e.badge)}">${j(e.badge)}</span>
        <span class="text-base font-mono font-bold text-ink">${j(e.formula)}</span>
      </div>
      <svg viewBox="0 0 150 68" class="w-full h-auto rounded-lg bg-surface border border-hairline/70" role="img" aria-label="Skema partikel ${j(e.formula)}">
        ${t}
      </svg>
      <div>
        <div class="text-sm font-bold text-ink">${j(e.name)}</div>
        <div class="text-[11px] text-muted">${j(e.subRule)}</div>
      </div>
    </div>
  `}function da(e){let t=Me[0];const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
    <div class="space-y-1">
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Pembeda Kovalen, Ionik Stock, &amp; Hidrat</div>
      <div class="text-[11px] text-muted">Pilih pasangan senyawa yang paling sering tertukar dalam ujian tata nama IUPAC.</div>
    </div>
    <div class="flex flex-wrap gap-1.5" data-role="pills">
      ${Me.map(l=>`<button type="button" data-case="${j(l.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer">${j(l.pill)}</button>`).join("")}
    </div>
    <div data-role="stage" class="space-y-2.5"></div>
  `,e.replaceChildren(n);const a=n.querySelector('[data-role="stage"]'),s=()=>{n.querySelectorAll("button[data-case]").forEach(l=>{const c=l,o=c.dataset.case===t.id;c.className=o?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"}),a.innerHTML=`
      <div class="text-xs font-semibold text-ink">${j(t.heading)}</div>
      <div class="grid sm:grid-cols-2 gap-2.5">
        ${at(t.left)}
        ${at(t.right)}
      </div>
      <div class="rounded-lg border border-hairline bg-canvas p-2.5 text-[11px] leading-relaxed text-ink">
        <strong>Alasan IUPAC:</strong> ${j(t.reason)}
      </div>
      <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 px-2.5 py-1.5 text-[11px] text-ink">
        ${j(t.wrongNote)}
      </div>
    `},r=l=>{var i;const c=(i=l.target)==null?void 0:i.closest("button[data-case]");if(!(c!=null&&c.dataset.case))return;const o=Me.find(m=>m.id===c.dataset.case);o&&(t=o,s())};return n.addEventListener("click",r),s(),()=>n.removeEventListener("click",r)}function ca(e,t){return String(e.mode||"ionic-builder")==="covalent-hydrates"?da(t):ia(e,t)}const ua={phenomenonFigure:Ft,particleScene:At,atomOrbitalDiagram:Pt,moleculeVseprView:Ot,energyProfileChart:It,phTitrationPlot:Jt,reactionEquilibriumSim:Dt,electrochemCell:Ut,molBridgeSim:Qt,acidBaseDissociationSim:Gt,colligativeSim:Xt,stoichWorksheetWidget:ea,basicLawsSim:ra,nomenclatureSim:ca};function nt(e,t){const n=ua[e.tipe];if(!n)return t.textContent=e.caption||"Visual tidak tersedia.",()=>{};const a=document.createElement("div");a.className="space-y-2";const s=document.createElement("div"),r=document.createElement("p");return r.className="text-xs text-muted leading-relaxed",r.textContent=e.caption,a.append(s,r),t.replaceChildren(a),n(e.config||{},s)}function E(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function _(e){return E(e).replace(/==([\s\S]+?)==/g,'<mark class="pk-stabilo">$1</mark>')}function dt(e){return String(e??"").split("||").map(n=>n.trim()).filter(Boolean).map(n=>E(n).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,'<span class="pk-frac"><span class="pk-frac-num">$1</span><span class="pk-frac-den">$2</span></span>')).map(n=>`<div class="leading-loose">${n}</div>`).join("")}function ma(e){switch(e.tipe){case"prose":return`
        <div class="space-y-2.5">
          ${e.subjudul?`<h3 class="font-serif text-lg font-bold text-ink">${E(e.subjudul)}</h3>`:""}
          ${e.paragraf.map(t=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${_(t)}</p>`).join("")}
        </div>`;case"formulaBox":return`
        <div class="rounded-xl border-2 border-accent/40 bg-surface overflow-hidden">
          <div class="px-4 py-2 bg-accent/10 border-b border-accent/20 flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-wider font-bold text-accent">${E(e.judul)}</span>
            ${e.kapanDipakai?`<span class="text-[11px] text-muted">${E(e.kapanDipakai)}</span>`:""}
          </div>
          ${e.syarat?`<div data-role="formula-syarat" class="px-4 py-2 bg-subtle/70 border-b border-hairline text-xs text-muted text-center leading-relaxed">
                   <strong class="font-semibold text-ink">Syarat berlaku:</strong> ${_(e.syarat)}
                 </div>`:""}
          <div class="px-4 py-5 bg-canvas/60 text-center">
            <div class="font-mono text-lg sm:text-xl font-bold tracking-tight text-ink space-y-2">${dt(e.rumus)}</div>
          </div>
          <div class="px-4 py-3 border-t border-hairline space-y-2">
            <p class="font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">Keterangan Simbol</p>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              ${e.keterangan.map(t=>`<li class="flex items-baseline gap-1.5">
                    <span class="px-1.5 py-0.5 rounded bg-subtle font-mono font-bold text-accent shrink-0">${E(t.simbol)}</span>
                    <span class="text-ink/90">= ${E(t.arti)}${t.satuan?` <span class="font-mono text-muted">(${E(t.satuan)})</span>`:""}</span>
                  </li>`).join("")}
            </ul>
            ${e.catatan?`<p class="pt-2 mt-2 border-t border-hairline text-xs text-amberlab leading-relaxed text-justify"><strong class="font-semibold">Catatan:</strong> ${_(e.catatan)}</p>`:""}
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
                      ${t.map((n,a)=>`<td class="px-3.5 py-2.5 align-top ${a===0?"font-semibold text-ink whitespace-nowrap":"text-ink/90"}">${_(n)}</td>`).join("")}
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
          ${e.catatan?`<p class="px-4 py-2.5 border-t border-hairline text-xs text-muted bg-canvas/50 text-justify">${_(e.catatan)}</p>`:""}
        </div>`;case"workedRule":return`
        <div class="rounded-xl border border-hairline bg-surface p-4 sm:p-5 space-y-3">
          <p class="font-serif text-base font-bold text-ink">${E(e.judul)}</p>
          <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed text-justify">
            ${e.langkah.map(t=>`<li>${_(t)}</li>`).join("")}
          </ol>
          ${e.kesimpulan?`<p class="px-3.5 py-2 rounded-lg status-ok font-mono text-xs font-semibold">${_(e.kesimpulan)}</p>`:""}
        </div>`;case"misconceptionCards":return`
        <div class="space-y-3">
          ${e.judul?`<h3 class="font-serif text-lg font-bold text-ink">${E(e.judul)}</h3>`:""}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${e.item.map(t=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline border-l-4 border-l-amberlab space-y-2">
                <p class="font-mono text-[10px] uppercase tracking-wider text-amberlab font-bold">Luruskan Miskonsepsi</p>
                <p class="text-xs text-muted line-through">${E(t.salah)}</p>
                <p class="text-sm font-semibold text-ink">${_(t.benar)}</p>
                <p class="text-xs text-muted leading-relaxed text-justify">${_(t.alasan)}</p>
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
                <p class="text-xs text-muted leading-relaxed text-justify">${_(t.penjelasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"callout":return`
        <div class="p-4 rounded-r-xl border border-hairline border-l-4 ${e.gaya==="warn"?"border-l-amberlab bg-subtle/60":e.gaya==="tip"?"border-l-accent bg-subtle/60":"border-l-hairline bg-surface"} space-y-1">
          <p class="font-mono text-[11px] uppercase tracking-wider font-bold text-ink">${E(e.judul)}</p>
          <p class="text-sm text-ink/90 leading-relaxed text-justify">${_(e.isi)}</p>
        </div>`;case"selfCheck":return`
        <details class="rounded-xl border border-hairline bg-surface p-4 space-y-2">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Cek Pikiran: ${E(e.pertanyaan)}</summary>
          <p class="pt-2 border-t border-hairline text-xs text-muted leading-relaxed text-justify"><strong>Petunjuk:</strong> ${_(e.petunjuk)}</p>
        </details>`}}function rt(e,t){const n=e.nodes.find(a=>a.id===t)||e.nodes[0];return`
    <div class="rounded-xl border border-hairline bg-surface p-5 space-y-4" data-role="concept-map">
      <div class="space-y-1">
        <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">Peta Konsep Interaktif</p>
        <h3 class="font-serif text-xl font-bold text-ink">${E(e.judul)}</h3>
        ${e.deskripsi?`<p class="text-xs text-muted">${E(e.deskripsi)}</p>`:""}
      </div>
      <div class="flex flex-wrap gap-2">
        ${e.nodes.map((a,s)=>{const r=(n==null?void 0:n.id)===a.id;return`<button type="button" data-map-node="${E(a.id)}" class="px-3 py-2 rounded-lg border text-xs font-semibold transition-colors text-left ${r?"border-accent bg-accent text-white":"border-hairline bg-canvas text-ink hover:border-accent"}"><span class="font-mono mr-1.5 opacity-80">0${s+1}</span>${E(a.label)}</button>`}).join("")}
      </div>
      ${n?`<div class="p-4 rounded-lg bg-canvas border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
               <div class="space-y-1">
                 <p class="font-semibold text-sm text-ink">${E(n.label)}</p>
                 <p class="text-xs text-muted leading-relaxed text-justify">${_(n.ringkasan)}</p>
               </div>
               ${typeof n.targetStepIndex=="number"?`<button type="button" data-jump-concept="${n.targetStepIndex}" class="shrink-0 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold">Pelajari →</button>`:""}
             </div>`:""}
    </div>`}function pa(e){var s;const t=e.ringkasanRumus||[],n=e.konstanta||[],a=((s=e.petaKonsep)==null?void 0:s.nodes)||[];return`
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
                 ${t.map(r=>`<div class="p-3 rounded-lg border border-hairline bg-canvas space-y-1">
                       <p class="text-[11px] font-semibold text-accent">${E(r.label)}</p>
                       <div class="font-mono text-sm font-bold text-ink">${dt(r.rumus)}</div>
                       <p class="text-[11px] text-muted text-justify">${E(r.keterangan)}</p>
                     </div>`).join("")}
               </section>`:""}

        ${n.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Konstanta &amp; Data Acuan</h3>
                 <div class="rounded-lg border border-hairline overflow-hidden">
                   <table class="w-full text-left text-xs">
                     <tbody class="divide-y divide-hairline">
                       ${n.map(r=>`<tr>
                             <td class="px-3 py-2 font-mono font-bold text-accent whitespace-nowrap">${E(r.simbol)}</td>
                             <td class="px-3 py-2 font-mono text-ink">${E(r.nilai)}</td>
                             <td class="px-3 py-2 text-muted text-[11px]">${E(r.catatan||"")}</td>
                           </tr>`).join("")}
                     </tbody>
                   </table>
                 </div>
               </section>`:""}

        ${a.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Navigasi Peta Konsep</h3>
                 <div class="space-y-1.5">
                   ${a.map((r,l)=>`<button type="button" data-drawer-jump="${typeof r.targetStepIndex=="number"?r.targetStepIndex:l}" class="w-full text-left p-2.5 rounded-lg border border-hairline bg-canvas hover:border-accent transition-colors space-y-0.5">
                         <p class="text-xs font-semibold text-ink"><span class="font-mono text-accent mr-1.5">0${l+1}</span>${E(r.label)}</p>
                         <p class="text-[11px] text-muted line-clamp-2">${E(r.ringkasan)}</p>
                       </button>`).join("")}
                 </div>
               </section>`:""}
        <p class="text-[11px] text-muted border-t border-hairline pt-3">Drawer ini hanya memuat rumus, konstanta, dan kerangka konsep—tidak menampilkan kunci jawaban soal.</p>
      </aside>
    </div>`}const xa="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function v(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function fa(e){return e==="teori"?"Soal Teori":e==="penerapan"?"Penerapan":"Perhitungan"}function ba(e,t){var Fe,Ee,Ae,He,Te,Ne,je,Pe,Oe,Ie,ze,Re,qe,Je,Ke;const n=!!e.praktikum,a=!n&&!!e.ayatOfTheDay,s=!!((Fe=e.ringkasanRumus)!=null&&Fe.length||(Ee=e.konstanta)!=null&&Ee.length||(He=(Ae=e.petaKonsep)==null?void 0:Ae.nodes)!=null&&He.length),r=n?[{key:"fenomena",label:"Fenomena"},{key:"konsep",label:"Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"praktikum",label:"Praktikum & LKPD"},{key:"latihan",label:"Latihan Mandiri"},{key:"evaluasi",label:"Evaluasi & Kirim"}]:[{key:"fenomena",label:"Fenomena & Peta"},{key:"konsep",label:"Materi & Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"latihan",label:"Latihan Uraian"},{key:"evaluasi",label:"Evaluasi PG"},{key:"refleksi-kirim",label:"Refleksi & Kirim"}],l=f=>r.findIndex($=>$.key===f);let c=!a,o=0,i=0,m=(je=(Ne=(Te=e.petaKonsep)==null?void 0:Te.nodes)==null?void 0:Ne[0])==null?void 0:je.id,x=null;const d=`pk_quiz_draft_${e.id}`,p=e.evaluasi.map(()=>null);let u=null;const b=a&&e.ayatOfTheDay?`
    <section data-role="opening-cover" class="${c?"hidden ":""}min-h-screen flex flex-col bg-canvas pk-cover-enter">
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
              Kelas ${v(e.meta.kelas)} &middot; Fase ${v(e.meta.fase)}${e.meta.semester?` &middot; Semester ${v(e.meta.semester)}`:""} &middot; ${e.meta.estimasiMenit} menit
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl font-bold leading-tight text-ink">${v(e.meta.judul)}</h1>
            <p class="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">${v(e.meta.subjudul)}</p>
          </div>
          <div class="p-5 sm:p-7 rounded-2xl bg-surface border border-hairline space-y-3.5 text-center" data-role="ayat-of-the-day">
            <p class="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">Ayat of the Day &middot; Tadabbur Ilmiah</p>
            <p class="font-arabic text-2xl sm:text-[28px] text-ink leading-loose">${v(e.ayatOfTheDay.arab)}</p>
            <p class="text-sm sm:text-[15px] italic text-ink/90 max-w-2xl mx-auto leading-relaxed">${v(e.ayatOfTheDay.arti)}</p>
            <p class="font-mono text-xs text-muted">${v(e.ayatOfTheDay.sumber)}</p>
            ${e.ayatOfTheDay.tadabbur?`<p class="pt-3 border-t border-hairline text-xs sm:text-sm text-muted max-w-2xl mx-auto leading-relaxed text-justify">${v(e.ayatOfTheDay.tadabbur)}</p>`:""}
          </div>
          <div class="pt-2">
            <button type="button" data-action="start-learning" class="px-8 py-3 rounded-xl bg-accent text-white font-semibold text-sm shadow-sm hover:opacity-95 transition-opacity">
              Mulai Belajar →
            </button>
          </div>
        </div>
      </div>
    </section>`:"";t.innerHTML=`
    ${b}
    <div data-role="reader-shell" class="${c?"":"hidden "}pk-reader-enter">
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div class="min-w-0">
            <div class="flex items-center gap-3">
              <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Alur Belajar</a>
              ${a?'<button type="button" data-action="show-cover" class="text-xs text-muted hover:text-accent">Pembuka</button>':""}
            </div>
            <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${v(e.meta.judul)}</h1>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${s?'<button type="button" data-role="open-ref" class="px-3 py-1.5 rounded-lg border border-accent/40 bg-subtle/60 text-accent text-xs font-semibold hover:bg-accent hover:text-white transition-colors">Rumus &amp; Peta</button>':""}
            <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
          </div>
        </div>
        <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto" aria-label="Tahapan pembelajaran">
          ${r.map((f,$)=>`
            <button type="button" data-stage-btn="${$}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
              <span class="font-mono tabular-nums mr-1.5">0${$+1}</span>${v(f.label)}
            </button>`).join("")}
        </nav>
      </header>
      <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        ${r.map((f,$)=>`<section data-stage-panel="${$}" data-stage-key="${f.key}" class="${$===0?"":"hidden "}space-y-6"></section>`).join("")}
        <div class="mt-10 pt-5 border-t border-hairline flex items-center justify-between">
          <button type="button" data-nav="prev" class="px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium disabled:opacity-40">Sebelumnya</button>
          <span data-role="stage-indicator" class="font-mono tabular-nums text-xs text-muted"></span>
          <button type="button" data-nav="next" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium disabled:opacity-40">Lanjut</button>
        </div>
      </main>
    </div>
    ${s?pa(e):""}
  `;const g=f=>t.querySelector(`[data-stage-key="${f}"]`),w=g("fenomena"),h=!!!e.ayatOfTheDay&&n&&!!e.fenomena.integrasiIslam;w.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono tabular-nums text-xs uppercase tracking-wider text-accent">
          Kelas ${v(e.meta.kelas)} &middot; Fase ${v(e.meta.fase)}${e.meta.semester?` &middot; Semester ${v(e.meta.semester)}`:""} &middot; ${e.meta.estimasiMenit} menit
        </p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${v(e.fenomena.pertanyaanPemantik)}</h2>
        ${e.fenomena.narasi.map(f=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${_(f)}</p>`).join("")}
        ${h&&e.fenomena.integrasiIslam?`<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${v(e.fenomena.integrasiIslam.arab)}</p>
                <p class="text-xs italic text-muted">${v(e.fenomena.integrasiIslam.arti)} (${v(e.fenomena.integrasiIslam.sumber)})</p>
              </blockquote>`:""}
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
    ${(Pe=e.meta.tujuanPembelajaran)!=null&&Pe.length||(Oe=e.meta.prasyarat)!=null&&Oe.length||(Ie=e.meta.kataKunci)!=null&&Ie.length?`<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
             ${(ze=e.meta.tujuanPembelajaran)!=null&&ze.length?`<div class="lg:col-span-7 p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
                      <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-bold">Tujuan Pembelajaran</p>
                      <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed">
                        ${e.meta.tujuanPembelajaran.map(f=>`<li>${v(f)}</li>`).join("")}
                      </ol>
                    </div>`:""}
             <div class="${(Re=e.meta.tujuanPembelajaran)!=null&&Re.length?"lg:col-span-5":"lg:col-span-12"} p-5 rounded-xl bg-surface border border-hairline space-y-3">
               ${(qe=e.meta.prasyarat)!=null&&qe.length?`<div class="space-y-1.5">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Prasyarat</p>
                        <ul class="list-disc pl-4 space-y-1 text-xs text-ink/90">
                          ${e.meta.prasyarat.map(f=>`<li>${v(f)}</li>`).join("")}
                        </ul>
                      </div>`:""}
               ${(Je=e.meta.kataKunci)!=null&&Je.length?`<div class="space-y-1.5 pt-2 border-t border-hairline">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Kata Kunci</p>
                        <div class="flex flex-wrap gap-1.5">
                          ${e.meta.kataKunci.map(f=>`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[11px] text-ink">${v(f)}</span>`).join("")}
                        </div>
                      </div>`:""}
             </div>
           </div>`:""}
    ${e.petaKonsep?`<div data-role="concept-map-slot">${rt(e.petaKonsep,m)}</div>`:""}
  `;const y=w.querySelector('[data-role="phenomenon-slot"]');nt({tipe:"phenomenonFigure",config:e.fenomena.gambar,caption:e.fenomena.gambar.caption},y);const k=g("konsep"),C=()=>{var oe;x&&(x(),x=null);const f=e.langkahKonsep[i];if(!f){k.innerHTML='<p class="text-sm text-muted">Belum ada langkah konsep untuk materi ini.</p>';return}const $=f.layout||(f.visual?"split":"wide"),z=(f.blok||[]).map(ma).join(""),T=`
      ${f.paragraf.map(te=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${_(te)}</p>`).join("")}
      ${(oe=f.poinKunci)!=null&&oe.length?`<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${f.poinKunci.map(te=>`<li>${v(te)}</li>`).join("")}</ul>`:""}
      ${z}
      ${f.miskonsepsi?`<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
              <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
              <p class="text-xs text-muted line-through">${v(f.miskonsepsi.salah)}</p>
              <p class="text-sm font-semibold text-ink">${v(f.miskonsepsi.benar)}</p>
              <p class="text-xs text-muted">${v(f.miskonsepsi.alasan)}</p>
            </div>`:""}
      ${f.cekPaham?`<div class="pt-3 border-t border-hairline text-xs space-y-1">
              <p class="font-semibold text-ink">Cek Pikiran: ${v(f.cekPaham.pertanyaan)}</p>
              <p class="text-muted">${v(f.cekPaham.petunjuk)}</p>
            </div>`:""}
    `,U=`
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
        <p class="font-mono tabular-nums text-xs text-muted">Sub-materi ${i+1} / ${e.langkahKonsep.length}</p>
        <div class="flex flex-wrap gap-1.5">
          ${e.langkahKonsep.map((te,ae)=>`<button type="button" data-concept-btn="${ae}" title="${v(te.judul)}" class="min-w-[28px] h-7 px-2 rounded border text-xs font-mono tabular-nums ${ae===i?"bg-accent text-white border-accent font-bold":"border-hairline bg-surface text-muted hover:border-accent"}">${ae+1}</button>`).join("")}
        </div>
      </div>
    `;let Z="";$==="wide"?Z=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${v(f.judul)}</h2>
          ${f.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="space-y-5">${T}</div>
        </div>
      `:$==="visual-top"?Z=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${v(f.judul)}</h2>
          ${f.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="max-w-4xl space-y-5">${T}</div>
        </div>
      `:Z=`
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="${f.visual?"lg:col-span-6 order-2 lg:order-1":"lg:col-span-12"} space-y-4">
            <h2 class="font-serif text-2xl font-bold leading-snug">${v(f.judul)}</h2>
            ${T}
          </div>
          ${f.visual?'<div class="lg:col-span-6 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
        </div>
      `;const le=`
      <div class="pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2 text-xs">
        <button type="button" data-concept-nav="prev" ${i===0?"disabled":""} class="px-3 py-1.5 rounded-lg border border-hairline bg-surface font-medium disabled:opacity-40 hover:border-accent">← Sub-materi Sebelumnya</button>
        <button type="button" data-concept-nav="next" ${i>=e.langkahKonsep.length-1?"disabled":""} class="px-3 py-1.5 rounded-lg border border-accent/50 bg-surface text-accent font-semibold disabled:opacity-40 hover:bg-accent hover:text-white transition-colors">Sub-materi Berikutnya →</button>
      </div>
    `;k.innerHTML=`${U}${Z}${le}`;const ee=k.querySelector('[data-role="concept-visual"]');ee&&f.visual&&(x=nt(f.visual,ee))};C();const F=g("contoh");F.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap (meliputi soal perhitungan, teori, dan penerapan). Buka tiap pembahasan setelah mencoba menalar sendiri.</p>
    </div>
    ${e.contohSoal.map((f,$)=>{var z;return`
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="font-mono tabular-nums text-xs text-accent font-semibold">Contoh ${$+1} &middot; ${v(f.judul)}</p>
          ${f.kategori?`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] font-semibold text-ink">${fa(f.kategori)}</span>`:""}
        </div>
        <p class="text-[15px] leading-relaxed font-medium">${v(f.soal)}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2.5 text-sm">
            ${(z=f.diketahui)!=null&&z.length?`<p><strong class="text-ink">Diketahui:</strong> ${f.diketahui.map(v).join("; ")}</p>`:""}
            <p><strong class="text-ink">Strategi:</strong> ${v(f.strategi)}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs leading-relaxed">${f.langkahPenyelesaian.map(T=>`<li>${v(T)}</li>`).join("")}</ol>
            <p class="pt-2 px-3 py-2 rounded-lg status-ok font-semibold font-mono text-xs">Jawaban Akhir: ${v(f.jawabanAkhir)}</p>
          </div>
        </details>
      </article>`}).join("")}
  `;const S=(Ke=e.praktikum)!=null&&Ke.labFile?it(e.praktikum.labFile):null,A=g("praktikum");A&&e.praktikum&&(A.innerHTML=`
      <div class="space-y-1">
        <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
        <p class="text-sm text-muted">${v(e.praktikum.petunjuk)}</p>
      </div>
      ${S?`<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="font-semibold text-sm">${v(e.praktikum.judulLab||"Laboratorium Virtual Terkait")}</p>
                <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
              </div>
              <div class="flex gap-2">
                <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
                <a data-role="lab-link" href="${v(S)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
              </div>
              <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
                <iframe data-role="inline-lab-frame" title="${v(e.praktikum.judulLab||"Simulasi Laboratorium Virtual")}" sandbox="${xa}" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
              </div>
            </div>`:""}
      <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
        <table class="w-full text-left text-xs">
          <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
            <tr>${e.praktikum.tabelLkpd.kolom.map(f=>`<th class="p-3">${v(f)}</th>`).join("")}</tr>
          </thead>
          <tbody class="divide-y divide-hairline">
            ${e.praktikum.tabelLkpd.baris.map((f,$)=>`
              <tr>
                <td class="p-3 font-medium text-ink">${v(f.label)}${f.sublabel?`<div class="text-[11px] text-muted">${v(f.sublabel)}</div>`:""}</td>
                ${Array.from({length:f.jumlahInput},(z,T)=>`<td class="p-2"><input type="text" id="lkpd-obs-r${$+1}-c${T+1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="space-y-4">
        ${e.praktikum.esaiAnalisis.map(f=>`
          <div class="space-y-1.5">
            <label for="${v(f.id)}" class="block text-sm font-semibold">${v(f.pertanyaan)}</label>
            <textarea id="${v(f.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${v(f.placeholder)}"></textarea>
          </div>`).join("")}
      </div>
    `);const B=g("latihan");B.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">${n?"Latihan Soal Mandiri":`Latihan Soal Uraian (${e.latihanMandiri.length} Soal)`}</h2>
      <p class="text-sm text-muted">
        ${n?"Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.":"Untuk soal perhitungan, kamu cukup menghitung di kertas lalu menuliskan <strong>Diketahui</strong>, <strong>Rumus yang Dipakai</strong>, dan <strong>Hasil Akhir</strong> agar analisis AI tepat dan adil."}
      </p>
    </div>
    ${e.latihanMandiri.map((f,$)=>f.tipe==="hitungan"?`
          <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3" data-calc-group="${v(f.id)}">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-mono tabular-nums text-accent font-semibold">Uraian ${$+1} · Hitungan Terstruktur</span>
              <span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-muted">${v(f.kategori)}</span>
            </div>
            <p class="text-[15px] leading-relaxed font-medium text-ink">${v(f.soal)}</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div class="space-y-1">
                <label for="${v(f.id)}-diketahui" class="block font-mono text-[11px] font-semibold text-muted">1. Diketahui</label>
                <input id="${v(f.id)}-diketahui" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: m = 11 g, Mr = 44" />
              </div>
              <div class="space-y-1">
                <label for="${v(f.id)}-rumus" class="block font-mono text-[11px] font-semibold text-muted">2. Rumus / Konsep</label>
                <input id="${v(f.id)}-rumus" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: n = m / Mr" />
              </div>
              <div class="space-y-1">
                <label for="${v(f.id)}-hasil" class="block font-mono text-[11px] font-semibold text-muted">3. Hasil Akhir &amp; Satuan</label>
                <input id="${v(f.id)}-hasil" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: 0,25 mol" />
              </div>
            </div>
          </div>`:`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-mono tabular-nums text-accent font-semibold">${n?`Latihan ${$+1}`:`Uraian ${$+1} · Konsep`}</span>
            <span class="text-muted">${v(f.kategori)}</span>
          </div>
          <label for="${v(f.id)}" class="block text-[15px] leading-relaxed">${v(f.soal)}</label>
          <textarea id="${v(f.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan penjelasan dan alasan ilmiah Anda..."></textarea>
        </div>`).join("")}
  `;const L=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-serif text-2xl font-bold">${n?"Evaluasi &amp; Pengumpulan Final":`Evaluasi Pilihan Ganda (${e.evaluasi.length} Soal)`}</h2>
        <p class="text-sm text-muted">Pilih satu jawaban paling tepat. Kunci jawaban dan skor tidak ditampilkan saat pengerjaan.</p>
      </div>
      <span data-role="quiz-progress" class="font-mono tabular-nums text-xs px-3 py-1.5 rounded-full bg-subtle border border-hairline">Terjawab: 0 / ${e.evaluasi.length}</span>
    </div>
    <div class="space-y-4">
      ${e.evaluasi.map((f,$)=>`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <p class="text-[15px] font-medium"><span class="font-mono tabular-nums text-accent mr-2">${$+1}.</span>${v(f.q)}</p>
          <div class="grid grid-cols-1 gap-2">
            ${f.options.map((z,T)=>`
              <button type="button" data-quiz-opt="${$}-${T}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65+T)}.</span>${v(z)}
              </button>`).join("")}
          </div>
        </div>`).join("")}
    </div>
  `,J=`
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${e.refleksi.map(f=>`
        <div class="space-y-1">
          <label for="${v(f.id)}" class="block text-sm font-medium">${v(f.pertanyaan)}</label>
          <textarea id="${v(f.id)}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
        </div>`).join("")}
    </div>
  `,D=`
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
  `,R=g("evaluasi");if(n)R.innerHTML=`${L}${J}${D}`;else{R.innerHTML=L;const f=g("refleksi-kirim");f.innerHTML=`${J}${D}`}const P=()=>{e.evaluasi.forEach((z,T)=>{const U=p[T];t.querySelectorAll(`[data-quiz-opt^="${T}-"]`).forEach(Z=>{const le=Z,ee=U!==null&&le.dataset.quizOpt===`${T}-${U}`;le.className=ee?"text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold":"text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent"})});const f=p.filter(z=>z!==null).length,$=t.querySelector('[data-role="quiz-progress"]');$&&($.textContent=`Terjawab: ${f} / ${e.evaluasi.length}`)},O=()=>{try{localStorage.setItem(d,JSON.stringify(p))}catch{}},q=()=>{try{const f=localStorage.getItem(d);if(!f)return;const $=JSON.parse(f);if(!Array.isArray($))return;e.evaluasi.forEach((z,T)=>{const U=$[T];typeof U=="number"&&Number.isInteger(U)&&U>=0&&U<z.options.length&&(p[T]=U)})}catch{}},I=()=>{try{localStorage.removeItem(d)}catch{}};$t(e.id),q(),P();const se=f=>{const $=t.querySelector('[data-role="ref-drawer"]');$&&$.classList.toggle("hidden",!f)},ie=()=>{t.querySelectorAll("[data-stage-panel]").forEach((z,T)=>{z.classList.toggle("hidden",T!==o)}),t.querySelectorAll("[data-stage-btn]").forEach((z,T)=>{z.className=T===o?"shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),t.querySelector('[data-role="stage-indicator"]').textContent=`Tahap ${o+1} / ${r.length}`;const f=t.querySelector('[data-nav="prev"]'),$=t.querySelector('[data-nav="next"]');f&&(f.disabled=o===0),$&&($.disabled=o===r.length-1)};t.addEventListener("input",()=>kt(e.id)),t.addEventListener("click",async f=>{var De,Ue,_e,Ve,Qe,Ge;const $=f.target;if($.closest('[data-action="start-learning"]')){c=!0,(De=t.querySelector('[data-role="opening-cover"]'))==null||De.classList.add("hidden"),(Ue=t.querySelector('[data-role="reader-shell"]'))==null||Ue.classList.remove("hidden"),ie(),(_e=window.scrollTo)==null||_e.call(window,{top:0,behavior:"smooth"});return}if($.closest('[data-action="show-cover"]')){c=!1,(Ve=t.querySelector('[data-role="opening-cover"]'))==null||Ve.classList.remove("hidden"),(Qe=t.querySelector('[data-role="reader-shell"]'))==null||Qe.classList.add("hidden"),(Ge=window.scrollTo)==null||Ge.call(window,{top:0,behavior:"smooth"});return}if($.closest('[data-action="toggle-theme"]')||$.closest("#theme-toggle")){const N=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",N?"dark":"light")}catch{}return}if($.closest('[data-role="open-ref"]')){se(!0);return}if($.closest('[data-role="close-ref"]')||$.closest('[data-role="ref-backdrop"]')){se(!1);return}const z=$.closest("[data-drawer-jump]");if((z==null?void 0:z.dataset.drawerJump)!==void 0){const N=l("konsep");N>=0&&(o=N,i=Math.max(0,Math.min(e.langkahKonsep.length-1,Number(z.dataset.drawerJump))),C(),ie()),se(!1);return}const T=$.closest("[data-map-node]");if(T!=null&&T.dataset.mapNode&&e.petaKonsep){m=T.dataset.mapNode;const N=t.querySelector('[data-role="concept-map-slot"]');N&&(N.innerHTML=rt(e.petaKonsep,m));return}const U=$.closest("[data-jump-concept]");if((U==null?void 0:U.dataset.jumpConcept)!==void 0){const N=l("konsep");N>=0&&(o=N,i=Math.max(0,Math.min(e.langkahKonsep.length-1,Number(U.dataset.jumpConcept))),C(),ie());return}const Z=$.closest("[data-stage-btn]");if(Z){o=Number(Z.dataset.stageBtn),ie();return}const le=$.closest("[data-concept-btn]");if(le){i=Number(le.dataset.conceptBtn),C();return}const ee=$.closest("[data-concept-nav]");if(ee){ee.dataset.conceptNav==="prev"&&i>0&&i--,ee.dataset.conceptNav==="next"&&i<e.langkahKonsep.length-1&&i++,C();return}const oe=$.closest("[data-nav]");if(oe){oe.dataset.nav==="prev"&&o>0&&o--,oe.dataset.nav==="next"&&o<r.length-1&&o++,ie();return}if($.closest('[data-role="toggle-lab"]')&&S){const N=t.querySelector('[data-role="inline-lab-wrap"]'),V=t.querySelector('[data-role="inline-lab-frame"]'),W=N.classList.contains("hidden");N.classList.toggle("hidden",!W),W&&!V.src&&(V.src=S);return}const te=$.closest("[data-quiz-opt]");if(te){const[N,V]=String(te.dataset.quizOpt).split("-").map(Number);p[N]=V,O(),P();return}const ae=$.closest("#pk-check");if(ae){if(ae.disabled)return;const N=t.querySelector("#portal-submission-status"),V=t.querySelector("#pk-class-code").value.trim(),W=t.querySelector("#pk-student-name").value.trim(),Q=t.querySelector('[data-role="verified-fields"]'),X=t.querySelector("#btn-submit-db");if(!V||!W){u=null,Q==null||Q.classList.add("hidden"),X.disabled=!0,N.textContent="Isi kode kelas dan nama lengkap terlebih dahulu.";return}ae.disabled=!0,N.textContent="Memeriksa kode kelas dan nama...";try{const K=await Ct(e.id,V,W);if(!K.success)throw new Error(String(K.message||"Verifikasi gagal."));const Ye=K.due?new Date(String(K.due)).getTime():NaN,ct=Number.isFinite(Ye)&&Date.now()>Ye&&!K.allowLate;if(!K.stored&&(K.open===!1||ct)){u=null,Q==null||Q.classList.add("hidden"),X.disabled=!0,N.textContent="Pengumpulan ditutup atau tenggat telah berakhir. Hubungi guru.";return}u={assignmentId:String(K.assignmentId||""),classCode:V.toUpperCase(),studentAccessCode:String(K.studentAccessCode||V.toUpperCase()),name:String(K.name||W),className:String(K.className||""),nis:String(K.nis||""),revision:Number(K.revision||0)},t.querySelector("#student-name").value=u.name,t.querySelector("#student-class").value=u.className,t.querySelector("#student-nis").value=u.nis,Q==null||Q.classList.remove("hidden"),X.disabled=!!K.stored,N.textContent=K.stored?`Jawaban atas nama ${u.name} sudah final (${K.submissionId}).`:`Terverifikasi: ${u.name} (${u.className}). Siap mengumpulkan.`}catch(K){u=null,Q==null||Q.classList.add("hidden"),X.disabled=!0,N.textContent=K instanceof Error?K.message:"Verifikasi gagal."}finally{ae.disabled=!1}return}const de=$.closest("#btn-submit-db");if(de&&u&&!de.disabled){const N=t.querySelector("#portal-submission-status");de.disabled=!0;try{const V=Mt(e.id,e.meta.judul,p,e.evaluasi,u,e.latihanMandiri),W=`${u.assignmentId}|${u.name.toLowerCase()}|${u.studentAccessCode}|${u.revision}`,Q={...V,assignmentId:u.assignmentId,classCode:u.classCode,studentName:u.name,studentAccessCode:u.studentAccessCode,assignmentRevision:u.revision,submissionId:await Ze(W),receiptToken:await Ze("receipt|"+W),submittedAt:new Date().toISOString()};N.textContent="Mengirim jawaban final...";const X=await Bt(Q);if(!X.success||!X.stored)throw new Error(X.message||"Server menolak kiriman.");wt(e.id),I(),N.textContent=`Tersimpan dan dikunci. Bukti: ${X.submissionId}`}catch(V){de.disabled=!1,N.textContent=V instanceof Error?V.message:"Pengiriman gagal."}}}),ie()}const ga="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function Y(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function st(e,t){e.innerHTML=`
    <div class="max-w-2xl mx-auto p-10 space-y-4">
      <h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1>
      <p class="text-sm text-muted leading-relaxed">${Y(t)}</p>
      <div class="flex flex-wrap gap-2">
        <button type="button" data-action="retry-material" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold">Coba Muat Ulang</button>
        <a href="./index.html" class="inline-block px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium hover:border-accent">Kembali ke Alur Belajar</a>
      </div>
    </div>
  `;const n=e.querySelector('[data-action="retry-material"]');n&&n.addEventListener("click",()=>window.location.reload())}async function lt(e,t,n){var a;try{const[s,r]=await Promise.all([mt(),pt()]);if(!s.length)return;const l=(r==null?void 0:r.hidden)||{},c=Array.isArray(r==null?void 0:r.learningOrder)&&r.learningOrder.length>0?new Set(r.learningOrder):null,o=s.filter(M=>!(l[M.id]||M.mediaId&&l[M.mediaId]||c&&!c.has(M.id)&&!(M.mediaId&&c.has(M.mediaId)))),i=xt(o,r),{current:m,prev:x,next:d}=ft(i,e);if(!m)return;const p=Y(m.chapter.name.split(":")[0]||m.chapter.name),u=`${Y(m.gradeLabel)} · ${p} · Materi ${m.stepInChapter} dari ${m.totalInChapter}`;if(t==="json"){const M=n.querySelector("header > div");if(M){const y=document.createElement("p");y.dataset.role="curriculum-breadcrumb",y.className="font-mono tabular-nums text-[11px] text-muted truncate mt-0.5",y.textContent=u,(a=M.querySelector(".min-w-0"))==null||a.appendChild(y)}const h=n.querySelector("main");if(h){const y=document.createElement("nav");y.dataset.role="adjacent-materials",y.setAttribute("aria-label","Navigasi urutan materi"),y.className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch",y.innerHTML=`
          ${x?`<a href="${Y(ce(x))}" class="p-3.5 rounded-xl border border-hairline bg-surface hover:border-accent transition-colors text-left space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">← Materi Sebelumnya</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${Y(x.title??"")}</span>
                 </a>`:'<div class="hidden sm:block"></div>'}
          <a href="./index.html" class="px-4 py-3 rounded-xl border border-hairline bg-subtle/60 hover:border-accent transition-colors flex items-center justify-center text-xs font-mono font-semibold text-accent">
            Lihat Alur Belajar
          </a>
          ${d?`<a href="${Y(ce(d))}" class="p-3.5 rounded-xl border border-accent/40 bg-surface hover:border-accent transition-colors text-left sm:text-right space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-accent">Materi Selanjutnya →</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${Y(d.title??"")}</span>
                 </a>`:`<div class="p-3.5 rounded-xl border border-hairline bg-subtle/40 text-left sm:text-right flex flex-col justify-center">
                   <span class="font-mono text-[10px] uppercase tracking-wider text-muted">Akhir Jalur</span>
                   <span class="text-xs text-muted">Semua materi berurutan selesai.</span>
                 </div>`}
        `,h.appendChild(y)}return}const b=n.querySelector('[data-role="legacy-breadcrumb"]');b&&(b.textContent=u);const g=document.createElement("div");g.dataset.role="adjacent-materials",g.className="border-t border-hairline bg-surface px-4 py-2 flex items-center justify-between gap-3 text-xs",g.innerHTML=`
      ${x?`<a href="${Y(ce(x))}" class="text-muted hover:text-accent truncate max-w-[40%]">← ${Y(x.title??"")}</a>`:'<span class="text-muted">Awal Alur</span>'}
      <a href="./index.html" class="font-mono text-accent font-semibold shrink-0">Alur Belajar</a>
      ${d?`<a href="${Y(ce(d))}" class="text-accent font-medium hover:underline truncate max-w-[40%]">${Y(d.title??"")} →</a>`:'<span class="text-muted">Akhir Alur</span>'}
    `,n.appendChild(g);const w=n.querySelector("#legacy-frame");w&&(w.className="w-full h-[calc(100vh-84px)] border-0 bg-white")}catch{}}try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}const ne=document.getElementById("reader-app"),Le=new URLSearchParams(window.location.search),Ce=Le.get("id")||"",ha=Le.get("file")||"",ya=Le.get("title")||"";ne.innerHTML='<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>';ut({id:Ce,file:ha,title:ya}).then(e=>{if(!e.success){st(ne,e.message);return}if(e.format==="json"){if(document.title=`${e.content.meta.judul} · PortalKimia`,ba(e.content,ne),e.source==="fallback"){const n=ne.querySelector("main");if(n){const a=document.createElement("div");a.dataset.role="fallback-notice",a.className="mb-6 px-4 py-2.5 rounded-xl border border-amberlab/40 bg-subtle text-xs text-ink leading-relaxed",a.textContent="Server Google sedang lambat/terputus — menampilkan salinan cadangan materi. Pengumpulan tugas ke guru tetap membutuhkan koneksi ke script.google.com.",n.insertBefore(a,n.firstChild)}}lt({id:Ce,mediaId:e.content.id,title:e.content.meta.judul},"json",ne);return}document.title=`${e.title} · PortalKimia (Edisi Klasik)`,ne.innerHTML=`
      <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-3 min-w-0">
          <a href="./index.html" class="text-accent font-medium hover:underline shrink-0">← Alur Belajar</a>
          <span data-role="legacy-breadcrumb" class="font-mono text-[11px] text-muted truncate"></span>
        </div>
        <span class="font-mono text-muted shrink-0">Mode Edisi Klasik</span>
      </div>
      <iframe id="legacy-frame" sandbox="${ga}" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
    `;const t=document.getElementById("legacy-frame");t.srcdoc=gt(e.html),lt({id:Ce,title:e.title},"legacy",ne)}).catch(e=>{st(ne,e instanceof Error?e.message:"Terjadi kesalahan saat memuat materi.")});
