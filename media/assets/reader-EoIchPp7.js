import{L as xe,G as ve,b as rt,a as nt,f as st}from"./gasApi-U6oG5WT6.js";import{b as ot,f as lt,a as ce}from"./curriculum-CzmBArlg.js";const it=/(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;function We(e){const t=String(e||"").trim();if(!t||/^javascript:/i.test(t)||/^data:/i.test(t))return null;const r=t.match(it);if(r&&r[1])return xe+r[1];const a=t.replace(new RegExp(`^(${dt(xe)})+`,"i"),"").replace(/^\.?\//,"");return/^https?:\/\//i.test(a)?a:/^[A-Za-z0-9_-]+\.html$/i.test(a)?xe+a:null}function ct(e){return String(e||"").replace(/href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,(t,r,a)=>{const o=We(a);return o?`href=${r}${o}${r}`:t})}function dt(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const ke="pk_draft_fields_",et=2e4,ut=12e3;function pt(){const e=new Uint8Array(24);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function G(e){const t=document.getElementById(e);return((t==null?void 0:t.value)||"").trim()}function Ue(e){const t=document.createElement("div");return t.innerHTML=String(e||""),(t.textContent||"").trim()}function mt(e){try{const t={};document.querySelectorAll("input[id], textarea[id], select[id]").forEach(r=>{const a=r;/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(a.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(a.id)||a.value&&(t[a.id]=a.value)}),localStorage.setItem(ke+e,JSON.stringify(t))}catch{}}function xt(e){try{const t=localStorage.getItem(ke+e);if(!t)return;const r=JSON.parse(t);Object.entries(r).forEach(([a,o])=>{const n=document.getElementById(a);n&&!n.value&&typeof o=="string"&&(n.value=o)})}catch{}}function ft(e){try{localStorage.removeItem(ke+e)}catch{}}function bt(e,t,r,a,o){const n={nama:G("student-name")||G("pk-student-name")||(o==null?void 0:o.name)||"",kelas:G("student-class")||(o==null?void 0:o.className)||G("pk-class-code")||"",nis:G("student-nis")||G("student-no")||(o==null?void 0:o.nis)||"",tanggal:G("student-date")};if(!n.nama||!n.kelas)throw new Error("Isi nama lengkap dan kelas sebelum mengirim.");const s={kuis:[],esai:{},lks:{},refleksi:{},isianLain:{}};let x=0;a.forEach((u,d)=>{const c=r[d]??null,f=c!==null&&c===u.answer;f&&x++,s.kuis.push({nomor:d+1,pertanyaan:Ue(u.q),pilihan:c,jawaban:c===null?"":Ue(u.options[c]||""),benar:f})}),document.querySelectorAll("input[id], textarea[id], select[id]").forEach(u=>{const d=u;if(/^(password|file|hidden|button|submit|reset)$/i.test(d.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(d.id))return;const c=d.id.replace(/^mob-/,""),f=/^(checkbox|radio)$/.test(d.type)?d.checked?d.value:"":d.value,p=/essay|esai/i.test(c)?s.esai:/^(obs-|lks-|lkpd-)/.test(c)?s.lks:/reflec|refleksi|^ref-/.test(c)?s.refleksi:s.isianLain;(!(c in p)||f!=="")&&(p[c]=f)}),document.querySelectorAll("[data-calc-group]").forEach(u=>{const d=u.getAttribute("data-calc-group")||"";if(!d)return;const c=G(`${d}-diketahui`),f=G(`${d}-rumus`),p=G(`${d}-hasil`);c||f||p?s.esai[d]=[`Diketahui: ${c||"-"}`,`Rumus/Konsep: ${f||"-"}`,`Hasil Akhir: ${p||"-"}`].join(`
`):d in s.esai||(s.esai[d]="")});const i=a.length?Math.round(x/a.length*100):0,l=[t,`${n.nama} | ${n.kelas}`,`Nilai kuis: ${i}`,...["esai","lks","isianLain","refleksi"].map(u=>`${u.toUpperCase()}
`+Object.entries(s[u]).map(([d,c])=>`${d}: ${c}`).join(`
`))].join(`

`);return{schemaVersion:3,mediaVersion:"submission-v3-final",mediaId:e,materi:t,siswa:n,nilai:{skorKuis:i,benar:x,total:a.length},jawaban:s,laporanTeks:l}}async function _e(e){const t=new TextEncoder().encode(e),r=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(r),a=>a.toString(16).padStart(2,"0")).join("").slice(0,48)}async function ht(e,t,r){const a=t.trim().toUpperCase(),o=await fetch(ve,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(et),body:JSON.stringify({action:"studentAccess",mediaId:e,classCode:a,studentAccessCode:a,studentName:r})});if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.json()}function gt(e,t){return new Promise((r,a)=>{const o="pkReceipt_"+pt(),n=window,s=document.createElement("script"),x=()=>{clearTimeout(i),s.remove(),delete n[o]},i=setTimeout(()=>{x(),a(new Error("Konfirmasi server belum diterima."))},ut);n[o]=l=>{x(),r(l)},s.onerror=()=>{x(),a(new Error("Konfirmasi server belum dapat diakses."))},s.src=`${ve}?action=submissionStatus&submissionId=${encodeURIComponent(e)}&receiptToken=${encodeURIComponent(t)}&callback=${o}`,document.head.appendChild(s)})}async function yt(e){let t;try{t=await fetch(ve,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(et),body:JSON.stringify(e)})}catch(r){try{const a=await gt(e.submissionId,e.receiptToken);if((a==null?void 0:a.success)===!0&&a.stored===!0&&a.submissionId===e.submissionId)return{success:!0,stored:!0,submissionId:a.submissionId}}catch{}throw r}if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}function re(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function vt(e){const t=e.trim();return t&&(/^(https?:\/\/|data:image\/|\.{0,2}\/)/i.test(t)||!/^[a-z][a-z0-9+.-]*:/i.test(t))?re(t):""}function Qe(e){const t=Number(e);return Number.isFinite(t)?Math.min(100,Math.max(0,t)):50}function kt(e,t){const r=vt(String(e.src||"")),a=String(e.alt||"Ilustrasi fenomena kimia"),o=re(a),n=e.credit?String(e.credit):"",s=Array.isArray(e.hotspots)?e.hotspots:[];t.innerHTML=`
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${r}" alt="${o}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${s.map((l,u)=>`
          <button type="button" data-hotspot="${re(String(l.id))}"
            style="left:${Qe(l.x)}%;top:${Qe(l.y)}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${re(String(l.label))}">${u+1}</button>`).join("")}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${s.length?`Klik nomor 1–${s.length} pada gambar untuk melihat penjelasan molekulernya.`:o}
      </div>
      ${n?`<p class="text-[11px] font-mono text-muted">${re(n)}</p>`:""}
    </div>
  `;const x=t.querySelector('[data-role="hotspot-panel"]'),i=l=>{const u=l.target.closest("button[data-hotspot]");if(!u)return;const d=s.find(c=>String(c.id)===u.dataset.hotspot);d&&(x.innerHTML=`<strong class="text-ink font-semibold">${re(String(d.label))}:</strong> ${re(String(d.penjelasan))}`)};return t.addEventListener("click",i),()=>t.removeEventListener("click",i)}function $t(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function wt(e,t){const r=String(e.labelSolvent||"Pelarut (H₂O)"),a=String(e.labelSolute||"Zat Terlarut"),o=Number(e.maxSolute??24),n=Number.isFinite(o)&&o>=0?Math.round(o):24,s=Number(e.defaultSolute??8);let x=Number.isFinite(s)?Math.min(n,Math.max(0,Math.round(s))):0;const i=()=>{const d=[];for(let p=0;p<28;p++){const b=24+p*53%352,y=24+p*37%152;d.push(`<circle cx="${b}" cy="${y}" r="5" fill="#94A3B8" opacity="0.65" />`)}for(let p=0;p<x;p++){const b=30+(p*67+19)%340,y=28+(p*43+13)%144;d.push(`<circle cx="${b}" cy="${y}" r="6.5" fill="var(--accent-primary)" />`)}const c=t.querySelector('[data-role="scene"]'),f=t.querySelector('[data-role="readout"]');c.innerHTML=d.join(""),f.textContent=`Jumlah ${a}: ${x} partikel · Rasio terhadap ${r}: ${(x/28).toFixed(2)}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${$t(a)}</label>
        <input type="range" min="0" max="${n}" value="${x}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const l=t.querySelector('input[type="range"]'),u=()=>{x=Number(l.value),i()};return l.addEventListener("input",u),i(),()=>l.removeEventListener("input",u)}const de=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"],Mt=["K","L","M","N"],St=[{z:3,sym:"Li"},{z:11,sym:"Na"},{z:15,sym:"P"},{z:17,sym:"Cl"},{z:19,sym:"K"},{z:20,sym:"Ca"}],Ct={3:{color:"#DC2626",label:"Merah karmin",wavelength:"~671 nm",spectrumPct:86},5:{color:"#16A34A",label:"Hijau terang",wavelength:"~546 nm",spectrumPct:48},11:{color:"#EAB308",label:"Kuning keemasan",wavelength:"~589 nm",spectrumPct:62},19:{color:"#7C3AED",label:"Ungu pucat",wavelength:"~404 / 766 nm",spectrumPct:14},20:{color:"#EA580C",label:"Merah bata",wavelength:"~622 nm",spectrumPct:74}};function Lt(e){const t=[2,8,8,2],r=[];let a=e;for(let o=0;o<t.length&&a>0;o++){const n=Math.min(a,t[o]);r.push(n),a-=n}return r}function Bt(e,t){const r=Number(e.defaultZ??11);let a=Number.isFinite(r)?Math.min(20,Math.max(1,Math.round(r))):11;const o=!!e.showFlameTest,n=e.showExcitation!==!1;let s=!1,x=null;const i=()=>{const c=Lt(a),f=t.querySelector('[data-role="bohr-svg"]'),p=c.length-1,b=Ct[a],y=c.map((v,g)=>{const k=34+g*23,S=`<text x="140" y="${130-k+10}" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">${Mt[g]}</text>`,A=g%2===0?"pk-orbit":"pk-orbit-rev",L=Array.from({length:v},(j,C)=>{const B=2*Math.PI*C/v-Math.PI/2,R=s&&g===p&&C===0,O=R?Math.min(120,k+18):k,z=140+O*Math.cos(B),P=130+O*Math.sin(B),J=R?(b==null?void 0:b.color)||"var(--accent-amber)":"var(--accent-primary)";return`<circle cx="${z}" cy="${P}" r="${R?5.5:4.5}" fill="${J}" />`}).join("");return`<circle cx="140" cy="130" r="${k}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="${g===p?"none":"3 2"}" />${S}<g class="${A}" style="animation-duration:${14+g*7}s">${L}</g>`}).join(""),M=s?`<g class="pk-photon">
           <path d="M 162 42 Q 170 30 178 42 T 194 42 T 210 42" fill="none" stroke="${(b==null?void 0:b.color)||"#D97706"}" stroke-width="2.5" />
           <text x="190" y="24" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${(b==null?void 0:b.color)||"#D97706"}">foton h·ν</text>
         </g>`:"";f.innerHTML=`
      ${y}
      ${M}
      <circle cx="140" cy="130" r="15" fill="var(--accent-amber)" />
      <text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11.5" font-family="JetBrains Mono" font-weight="700">${de[a]||"X"}</text>
    `,t.querySelectorAll("[data-quick-z]").forEach(v=>{const g=v;g.className=Number(g.dataset.quickZ)===a?"px-2.5 py-0.5 rounded border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-0.5 rounded border border-hairline bg-surface text-muted font-mono text-[11px] hover:text-ink"});const w=t.querySelector('[data-role="bohr-info"]');if(w.textContent=`Z = ${a} (${de[a]||"Unsur"}) · Kulit (K,L,M,N): ${c.join(", ")} · Elektron valensi: ${c[c.length-1]}`,o){const v=t.querySelector('[data-role="flame-bar"]'),g=t.querySelector('[data-role="flame-swatch"]'),k=t.querySelector('[data-role="flame-text"]'),S=t.querySelector('[data-role="spectrum-line"]');b?(v.classList.remove("opacity-70"),g.style.backgroundColor=b.color,k.textContent=`Uji nyala ${de[a]}: ${b.label} (${b.wavelength})`,S.style.left=`${b.spectrumPct}%`,S.style.backgroundColor=b.color,S.classList.remove("hidden")):(v.classList.add("opacity-70"),g.style.backgroundColor="var(--border-hairline)",k.textContent=`Uji nyala ${de[a]}: Tidak memancarkan warna dominan di spektrum tampak`,S.classList.add("hidden"))}};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1" role="group" aria-label="Pilih unsur cepat">
          ${St.map(c=>`<button type="button" data-quick-z="${c.z}">${c.sym} (${c.z})</button>`).join("")}
        </div>
        ${n?'<button type="button" data-role="excite-btn" class="px-2.5 py-1 rounded-lg border border-amberlab/50 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle transition-colors">Berikan Energi (Eksitasi)</button>':""}
      </div>
      <svg data-role="bohr-svg" viewBox="0 0 280 260" class="w-full max-w-[310px] mx-auto block rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Nomor Atom (Z)</span>
        <input type="range" min="1" max="20" value="${a}" class="flex-1 pk-range" />
      </div>
      <p data-role="bohr-info" class="font-mono tabular-nums text-xs text-muted text-center"></p>
      ${o?`<div data-role="flame-bar" class="space-y-1.5 px-3 py-2.5 rounded-lg border border-hairline bg-surface text-xs">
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
  `;const l=t.querySelector('input[type="range"]'),u=()=>{a=Number(l.value),i()},d=c=>{const f=c.target,p=f.closest("[data-quick-z]");if(p!=null&&p.dataset.quickZ){a=Number(p.dataset.quickZ),l.value=String(a),i();return}f.closest('[data-role="excite-btn"]')&&(s=!0,i(),x&&clearTimeout(x),x=setTimeout(()=>{s=!1,i()},1150))};return l.addEventListener("input",u),t.addEventListener("click",d),i(),()=>{x&&clearTimeout(x),l.removeEventListener("input",u),t.removeEventListener("click",d)}}const fe={linear:{label:"Linear (AX₂)",angle:"180°",example:"CO₂",bonds:[[70,100],[210,100]]},trigonal:{label:"Trigonal Planar (AX₃)",angle:"120°",example:"BF₃",bonds:[[140,35],[80,145],[200,145]]},tetrahedral:{label:"Tetrahedral (AX₄)",angle:"109,5°",example:"CH₄",bonds:[[140,35],[75,140],[205,140],[140,165]]},bent:{label:"Bengkok / V (AX₂E₂)",angle:"104,5°",example:"H₂O",bonds:[[85,145],[195,145]]}};function Et(e,t){const r=String(e.defaultShape||"tetrahedral");t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(fe).map(([n,s])=>`<button type="button" data-shape="${n}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${s.example}</button>`).join("")}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const a=n=>{const s=fe[n]||fe.tetrahedral,x=t.querySelector('[data-role="vsepr-svg"]');x.innerHTML=s.bonds.map(([i,l])=>`<line x1="140" y1="100" x2="${i}" y2="${l}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${i}" cy="${l}" r="12" fill="var(--accent-primary)" />`).join("")+'<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />',t.querySelector('[data-role="vsepr-info"]').textContent=`${s.label} · Sudut ikatan: ${s.angle} · Contoh: ${s.example}`},o=n=>{const s=n.target.closest("button[data-shape]");s!=null&&s.dataset.shape&&a(s.dataset.shape)};return t.addEventListener("click",o),a(r),()=>t.removeEventListener("click",o)}function Ft(e,t){const r=Number(e.deltaH??-57.2),a=Number.isFinite(r)?r:-57.2,o=Number(e.ea??80),n=Number.isFinite(o)?o:80,s=Number(e.eaCatalyst??45),x=Number.isFinite(s)?s:45;let i=!1;const l=()=>{const c=a<0?96:a>0?146:122,f=a<0?152:a>0?94:122,p=Math.max(22,c-n*.72),b=Math.max(30,c-x*.72),y=i?b:p,M=a<0?"Reaksi Eksoterm":a>0?"Reaksi Endoterm":"Reaksi Isotermal (ΔH = 0)",w=t.querySelector('[data-role="energy-svg"]');w.innerHTML=`
      <!-- Axes -->
      <line x1="40" y1="18" x2="40" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="40" y1="178" x2="380" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <text x="16" y="102" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" transform="rotate(-90 16 102)" text-anchor="middle">Energi (H)</text>
      <text x="210" y="193" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" text-anchor="middle">Koordinat Reaksi →</text>

      <!-- Baseline reference for Reactant level -->
      <line x1="120" y1="${c}" x2="335" y2="${c}" stroke="var(--border-hairline)" stroke-width="1.2" stroke-dasharray="4 3" />

      <!-- ΔH vertical double arrow (shaded region hint) -->
      ${a!==0?`<line x1="322" y1="${c}" x2="322" y2="${f}" stroke="var(--accent-amber)" stroke-width="2" />
             <text x="328" y="${(c+f)/2+4}" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">ΔH = ${a}</text>`:`<text x="328" y="${c-6}" font-size="9.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔH = 0</text>`}

      <!-- Uncatalyzed solid curve (always shown for direct comparison) -->
      <path d="M 52 ${c} L 120 ${c} Q 200 ${p} 280 ${f} L 362 ${f}" fill="none" stroke="var(--accent-primary)" stroke-width="${i?2:3}" opacity="${i?"0.45":"1"}" />

      <!-- Catalyzed dashed curve -->
      ${i?`<path d="M 120 ${c} Q 200 ${b} 280 ${f}" fill="none" stroke="var(--accent-amber)" stroke-width="3" stroke-dasharray="6 3" />`:""}

      <!-- Eₐ vertical measurement arrow -->
      <line x1="200" y1="${c}" x2="200" y2="${y+14}" stroke="${i?"var(--accent-amber)":"var(--accent-primary)"}" stroke-width="1.5" stroke-dasharray="2 2" />
      <text x="200" y="${Math.max(15,y+8)}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="${i?"var(--accent-amber)":"var(--accent-primary)"}">Eₐ = ${i?x:n} kJ/mol</text>
      ${i?`<text x="200" y="${Math.max(14,p+6)}" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">tanpa katalis: ${n}</text>`:""}

      <text x="54" y="${c-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Reaktan</text>
      <text x="284" y="${f-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Produk</text>
    `,t.querySelector('[data-role="energy-info"]').textContent=`${M} · ΔH = ${a} kJ/mol · Lintasan: ${i?"dengan katalis (ΔH tetap!)":"tanpa katalis"}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 202" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="pk-range" /> Tambahkan katalis (menurunkan Eₐ tanpa mengubah ΔH)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const u=t.querySelector('input[type="checkbox"]'),d=()=>{i=u.checked,l()};return u.addEventListener("change",d),l(),()=>u.removeEventListener("change",d)}const At=[{id:"universal",label:"Universal"},{id:"kubis",label:"Kubis Ungu"},{id:"pp",label:"Fenolftalein"},{id:"lakmus",label:"Lakmus"}],Ht=[{label:"HCl 0,1M",ph:1},{label:"CH₃COOH",ph:3},{label:"Air Murni",ph:7},{label:"NH₃",ph:10.5},{label:"NaOH 0,1M",ph:13}];function Tt(e,t){return t==="pp"?e<8.3?{bg:"#F1F5F9",ink:"#1E293B",label:"Tak berwarna (< 8,3)"}:e<10?{bg:"#F472B6",ink:"#FFFFFF",label:"Merah muda transisi (8,3–10,0)"}:{bg:"#DB2777",ink:"#FFFFFF",label:"Merah keunguan (≥ 10,0)"}:t==="lakmus"?e<6.5?{bg:"#DC2626",ink:"#FFFFFF",label:"Merah (Asam)"}:e<=7.5?{bg:"#7C3AED",ink:"#FFFFFF",label:"Ungu (Netral)"}:{bg:"#2563EB",ink:"#FFFFFF",label:"Biru (Basa)"}:t==="kubis"?e<=2.5?{bg:"#BE123C",ink:"#FFFFFF",label:"Merah menyala"}:e<=4.5?{bg:"#DB2777",ink:"#FFFFFF",label:"Merah muda"}:e<=7.5?{bg:"#7E22CE",ink:"#FFFFFF",label:"Ungu antosianin"}:e<=9.5?{bg:"#0284C7",ink:"#FFFFFF",label:"Biru"}:e<=11.5?{bg:"#0D9488",ink:"#FFFFFF",label:"Hijau kebiruan"}:{bg:"#EAB308",ink:"#17191C",label:"Kuning kehijauan"}:e<=2?{bg:"#DC2626",ink:"#FFFFFF",label:"Asam kuat"}:e<=4?{bg:"#EA580C",ink:"#FFFFFF",label:"Asam sedang"}:e<=6?{bg:"#EAB308",ink:"#17191C",label:"Asam lemah"}:e<8?{bg:"#16A34A",ink:"#FFFFFF",label:"Netral"}:e<=10?{bg:"#0284C7",ink:"#FFFFFF",label:"Basa lemah"}:{bg:"#1E3A8A",ink:"#FFFFFF",label:"Basa kuat"}}function jt(e,t){const r=Number(e.defaultPh??7);let a=Number.isFinite(r)?Math.min(14,Math.max(0,r)):7,o=e.defaultIndicator||"universal";const n=()=>{const l=Math.pow(10,-a),u=Math.pow(10,-(14-a)),d=a<7?"Asam":a>7?"Basa":"Netral",c=Tt(a,o),f=Math.max(4,Math.min(100,(14-a)/14*100)),p=Math.max(4,Math.min(100,a/14*100)),b=a/14*100;t.querySelectorAll("[data-ind]").forEach(w=>{const v=w;v.className=v.dataset.ind===o?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted text-[11px] hover:text-ink"});const y=t.querySelector('[data-role="ph-stage"]');y.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-3 rounded-xl border border-hairline bg-surface">
        <div class="sm:col-span-5 flex flex-col items-center">
          <svg viewBox="0 0 150 132" class="w-full max-w-[160px]">
            <rect x="28" y="44" width="94" height="70" rx="8" fill="${c.bg}" opacity="0.92" />
            <path d="M 24 24 L 24 108 Q 24 116 32 116 L 118 116 Q 126 116 126 108 L 126 24" fill="none" stroke="var(--ink-secondary)" stroke-width="2.2" />
            <line x1="18" y1="24" x2="132" y2="24" stroke="var(--ink-secondary)" stroke-width="2" />
            <text x="75" y="76" text-anchor="middle" font-size="18" font-family="JetBrains Mono" font-weight="700" fill="${c.ink}">pH ${a.toFixed(1)}</text>
            <text x="75" y="94" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="${c.ink}">${d}</text>
          </svg>
          <span class="font-mono text-[10px] text-muted text-center">${c.label}</span>
        </div>
        <div class="sm:col-span-7 space-y-2.5 text-xs">
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[H⁺]</span>
              <span class="tabular-nums text-muted">${l.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#DC2626] transition-all" style="width:${f}%"></div>
            </div>
          </div>
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[OH⁻]</span>
              <span class="tabular-nums text-muted">${u.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#2563EB] transition-all" style="width:${p}%"></div>
            </div>
          </div>
          <div class="pt-1 flex flex-wrap gap-1">
            ${Ht.map(w=>`<button type="button" data-ph-preset="${w.ph}" class="px-2 py-0.5 rounded border border-hairline bg-canvas text-[10px] font-mono text-ink hover:border-accent">${w.label}</button>`).join("")}
          </div>
        </div>
      </div>
    `;const M=t.querySelector('[data-role="ph-pointer"]');M.style.left=`calc(${b}% - 5px)`,t.querySelector('[data-role="ph-info"]').textContent=`[H⁺] = ${l.toExponential(2)} M · [OH⁻] = ${u.toExponential(2)} M · pOH = ${(14-a).toFixed(1)}`};t.innerHTML=`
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
  `;const s=t.querySelector('input[type="range"]'),x=()=>{a=Number(s.value),n()},i=l=>{const u=l.target,d=u.closest("[data-ind]");if(d!=null&&d.dataset.ind){o=d.dataset.ind,n();return}const c=u.closest("[data-ph-preset]");(c==null?void 0:c.dataset.phPreset)!==void 0&&(a=Number(c.dataset.phPreset),s.value=String(a),n())};return s.addEventListener("input",x),t.addEventListener("click",i),n(),()=>{s.removeEventListener("input",x),t.removeEventListener("click",i)}}function Nt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Pt(e,t){const r=String(e.reaction||"2 NO₂(g) ⇌ N₂O₄(g)"),a=Number(e.deltaH??-57.2),o=Number.isFinite(a)?a:-57.2;let n=300,s=1;const x=()=>{const c=o<0?(300-n)*.25:(n-300)*.25,f=(s-1)*10,p=Math.min(92,Math.max(8,Math.round(50+c+f))),b=100-p,y=44+(s-1)*12,M=Math.min(.88,Math.max(.12,b/100*.85*(.65+s*.12))),w=Math.max(1,Math.round(b/100*12)),v=Math.max(1,Math.round(p/100*6)),g=y+12,k=Math.max(36,152-g),S=Array.from({length:w},(O,z)=>{const P=34+z*37%162,J=g+z*23%Math.max(14,k-12)+6;return`<circle cx="${P}" cy="${J}" r="5.5" fill="#B45309" stroke="#fff" stroke-width="0.8" />`}).join(""),A=Array.from({length:v},(O,z)=>{const P=42+z*49%146,J=g+(z*31+10)%Math.max(14,k-14)+6;return`<g>
        <circle cx="${P-4.5}" cy="${J}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
        <circle cx="${P+4.5}" cy="${J}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
      </g>`}).join(""),L=p>=50?1:-1,j=L>0?"M 232 95 L 270 95 L 276 62 Q 305 80 335 84 L 388 84":"M 232 95 L 270 95 L 276 122 Q 305 104 335 98 L 388 98",C=L>0?"M 232 95 L 270 95 Q 305 88 335 84 L 388 84":"M 232 95 L 270 95 Q 305 97 335 98 L 388 98",B=Math.abs(p-50)<4?"Kesetimbangan awal":p>50?"Bergeser ke kanan (N₂O₄)":"Bergeser ke kiri (NO₂)",R=t.querySelector('[data-role="eq-stage"]');R.innerHTML=`
      <svg viewBox="0 0 400 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Sealed Syringe / Piston Chamber -->
        <text x="115" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SILINDER PISTON TERTUTUP</text>
        <!-- Handle rod -->
        <rect x="111" y="24" width="8" height="${y-24}" fill="#64748B" />
        <rect x="86" y="24" width="58" height="6" rx="2" fill="#475569" />
        <!-- Piston head -->
        <rect x="24" y="${y}" width="182" height="10" rx="2" fill="#334155" />
        <!-- Gas tint background -->
        <rect x="24" y="${y+10}" width="182" height="${154-(y+10)}" fill="#B45309" opacity="${M.toFixed(2)}" />
        <!-- Chamber glass walls -->
        <path d="M 22 36 L 22 156 L 208 156 L 208 36" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${S}
        ${A}
        <!-- Legend -->
        <circle cx="34" cy="172" r="4.5" fill="#B45309" />
        <text x="43" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">NO₂ (cokelat) ${b}%</text>
        <circle cx="132" cy="172" r="4" fill="#0F5C59" /><circle cx="139" cy="172" r="4" fill="#0F5C59" />
        <text x="148" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">N₂O₄ ${p}%</text>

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
    `,t.querySelector('[data-role="bar-r"]').style.width=`${b}%`,t.querySelector('[data-role="bar-p"]').style.width=`${p}%`,t.querySelector('[data-role="eq-info"]').textContent=`T = ${n} K · P = ${s} atm · Reaktan ${b}% : Produk ${p}%`};t.innerHTML=`
    <div class="space-y-3">
      <p class="font-mono text-xs font-semibold text-ink">${Nt(r)} (ΔH = ${o} kJ/mol)</p>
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
  `;const i=t.querySelector('[data-role="temp"]'),l=t.querySelector('[data-role="press"]'),u=()=>{n=Number(i.value),x()},d=()=>{s=Number(l.value),x()};return i.addEventListener("input",u),l.addEventListener("input",d),x(),()=>{i.removeEventListener("input",u),l.removeEventListener("input",d)}}function Ve(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function zt(e,t){const r=String(e.anode||"Zn"),a=String(e.cathode||"Cu"),o=Number(e.eCell??1.1),n=Number.isFinite(o)?o:1.1,s=Ve(r),x=Ve(a);return t.innerHTML=`
    <div class="space-y-3">
      <svg viewBox="0 0 380 180" class="w-full rounded-xl border border-hairline bg-surface">
        <rect x="30" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="240" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="65" y="40" width="22" height="95" rx="3" fill="var(--ink-secondary)" />
        <rect x="293" y="40" width="22" height="95" rx="3" fill="var(--accent-amber)" />
        <path d="M 76 40 L 76 20 L 304 20 L 304 40" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" />
        <path d="M 115 95 L 115 55 L 265 55 L 265 95" fill="none" stroke="#64748B" stroke-width="10" stroke-linecap="round" />
        <text x="190" y="15" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-primary)">e⁻ → (${n.toFixed(2)} V)</text>
        <text x="76" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Anoda (−): ${s}</text>
        <text x="304" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Katoda (+): ${x}</text>
      </svg>
      <p class="font-mono tabular-nums text-xs text-muted text-center">Oksidasi di anoda (${s}) · Reduksi di katoda (${x}) · E°sel = +${n.toFixed(2)} V</p>
    </div>
  `,()=>{}}const ue=[{id:"h2o",formula:"H₂O",name:"Air",mr:18,phase:"liquid",defaultMass:18,maxMass:72,step:4.5,atomSvg:()=>`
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
      <text x="0" y="3" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#0F5C59">Glc</text>`}];function be(e){if(e===0)return"0";const t=Math.floor(Math.log10(Math.abs(e))),r=e/Math.pow(10,t),a={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"},o=String(t).split("").map(n=>a[n]||n).join("");return`${r.toFixed(2).replace(".",",")} × 10${o}`}function qt(e,t){const r=String(e.defaultSubstance||"co2");let a=ue.find(l=>l.id===r)||ue[1],o=Number.isFinite(Number(e.defaultMass))?Number(e.defaultMass):a.defaultMass;const n=()=>{const l=o/a.mr,u=l*602e21,d=l*22.4,c=Math.min(12,Math.max(1,Math.round(l*3))),f=a.phase==="gas",p=f?Math.min(82,Math.max(8,d/45*82)):0,b=Array.from({length:c},(M,w)=>{const v=w%4,g=Math.floor(w/4),k=32+v*38+g%2*8,S=30+g*32;return`<g transform="translate(${k}, ${S})" class="pk-bob" style="animation-delay:${w*.14}s">${a.atomSvg()}</g>`}).join("");t.querySelectorAll("[data-sub]").forEach(M=>{const w=M,v=w.dataset.sub===a.id;w.className=v?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const y=t.querySelector('[data-role="mol-stage"]');y.innerHTML=`
      <svg viewBox="0 0 420 225" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Analytical balance (left) -->
        <text x="72" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" fill="var(--ink-secondary)">NERACA (MASSA)</text>
        <rect x="34" y="96" width="76" height="8" rx="2" fill="var(--border-hairline)" />
        <rect x="48" y="76" width="48" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--accent-primary)" stroke-width="1.5" />
        <text x="72" y="90" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${a.formula}</text>
        <path d="M 24 112 L 120 112 L 128 148 L 16 148 Z" fill="var(--bg-subtle)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <rect x="32" y="120" width="80" height="20" rx="3" fill="#0F172A" />
        <text x="72" y="134" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#4ADE80">${o.toFixed(1).replace(".",",")} g</text>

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
        <svg x="268" y="24" width="160" height="104" viewBox="0 0 180 120">${b}</svg>
        <text x="349" y="134" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${be(u)} partikel</text>

        <!-- Arrow to Volume STP cylinder (bottom right) -->
        <path d="M 256 128 L 284 164" fill="none" stroke="var(--accent-primary)" stroke-width="2" />
        <rect x="290" y="148" width="118" height="62" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        ${f?`<rect x="304" y="160" width="22" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.2" />
               <rect x="305" y="${200-p*.44}" width="20" height="${Math.min(38,p*.44)}" rx="2" fill="var(--accent-primary)" opacity="0.55" />
               <text x="366" y="176" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${d.toFixed(1).replace(".",",")} L</text>
               <text x="366" y="191" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Gas STP (0 °C)</text>`:`<text x="349" y="176" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="var(--accent-amber)">Bukan gas STP</text>
               <text x="349" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">Fasa: ${a.phase==="liquid"?"cair":"padat"}</text>`}

        <!-- Bottom formula strip -->
        <text x="14" y="192" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = m / Mr = ${o.toFixed(1).replace(".",",")} / ${a.mr} = ${l.toFixed(2).replace(".",",")} mol</text>
        <text x="14" y="208" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">1 mol = 6,02 × 10²³ partikel · Vₘ(STP) = 22,4 L/mol (khusus gas)</text>
      </svg>
    `,t.querySelector('[data-role="mol-summary"]').textContent=f?`${a.formula}: m = ${o.toFixed(1).replace(".",",")} g · n = ${l.toFixed(2).replace(".",",")} mol · ${be(u)} molekul · V(STP) = ${d.toFixed(1).replace(".",",")} L`:`${a.formula}: m = ${o.toFixed(1).replace(".",",")} g · n = ${l.toFixed(2).replace(".",",")} mol · ${be(u)} molekul (Vₘ 22,4 L/mol hanya untuk gas)`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih zat">
        ${ue.map(l=>`<button type="button" data-sub="${l.id}">${l.formula} (${l.mr})</button>`).join("")}
      </div>
      <div data-role="mol-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Massa zat (g)</span>
        <input data-role="mass-slider" type="range" min="${a.step}" max="${a.maxMass}" step="${a.step}" value="${o}" class="flex-1 pk-range" />
      </label>
      <p data-role="mol-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const s=t.querySelector('[data-role="mass-slider"]'),x=()=>{o=Number(s.value),n()},i=l=>{const u=l.target.closest("[data-sub]");if(!(u!=null&&u.dataset.sub))return;const d=ue.find(c=>c.id===u.dataset.sub);d&&(a=d,o=d.defaultMass,s.min=String(d.step),s.max=String(d.maxMass),s.step=String(d.step),s.value=String(o),n())};return s.addEventListener("input",x),t.addEventListener("click",i),n(),()=>{s.removeEventListener("input",x),t.removeEventListener("click",i)}}function Rt(e){let t=.6,r=1.2;const a=()=>{const i=Math.min(t/2,r/6),l=Math.max(0,t-2*i),u=Math.max(0,r-6*i),d=2*i,c=3*i,f=c*22.4,p=Math.abs(t/2-r/6)<.01?"Stoikiometris (habis bersamaan)":t/2<r/6?"Al (pereaksi pembatas)":"HCl (pereaksi pembatas)",b=Math.min(10,Math.round(t*5)),y=Math.min(12,Math.round(r*2)),M=Math.min(9,Math.round(c*4)),w=Math.min(6,Math.round(l*5)),v=Math.min(6,Math.round(u*2)),g=(S,A,L,j,C,B=5)=>Array.from({length:S},(R,O)=>{const z=A+O%B*20,P=L+Math.floor(O/B)*20;return`<circle cx="${z}" cy="${P}" r="7" fill="${j}" /><text x="${z}" y="${P+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${C}</text>`}).join(""),k=e.querySelector('[data-role="stoich-stage"]');k.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">2 Al(s) + 6 HCl(aq) → 2 AlCl₃(aq) + 3 H₂(g)</text>

        <!-- Reactants Beaker -->
        <rect x="20" y="36" width="140" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <text x="90" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">AWAL (REAKTAN)</text>
        ${g(b,42,72,"#64748B","Al")}
        ${g(y,42,118,"#B45309","HCl",6)}
        <text x="90" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">${t.toFixed(2)} mol Al · ${r.toFixed(2)} mol HCl</text>

        <!-- Arrow -->
        <line x1="170" y1="98" x2="218" y2="98" stroke="var(--accent-primary)" stroke-width="2.5" />
        <polygon points="214,91 226,98 214,105" fill="var(--accent-primary)" />
        <text x="196" y="88" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">bereaksi</text>

        <!-- Products + Leftover Beaker -->
        <rect x="234" y="36" width="166" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" stroke-width="1.8" />
        <text x="317" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">AKHIR (PRODUK + SISA)</text>
        ${Array.from({length:M},(S,A)=>{const L=258+A%5*26,j=76+Math.floor(A/5)*18;return`<g class="pk-vapor" style="animation-delay:${A*.18}s"><circle cx="${L}" cy="${j}" r="5.5" fill="none" stroke="var(--accent-primary)" stroke-width="1.5" /><text x="${L}" y="${j+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" fill="var(--accent-primary)">H₂</text></g>`}).join("")}
        ${g(w,256,126,"#94A3B8","Al",6)}
        ${g(v,256,144,"#D97706","HCl",6)}
        <text x="317" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">${c.toFixed(2)} mol H₂ (${f.toFixed(1)} L STP)</text>

        <!-- Limiter pill -->
        <rect x="20" y="182" width="380" height="18" rx="6" fill="var(--status-ok-bg)" />
        <text x="210" y="194" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Pembatas: ${p} · AlCl₃ = ${d.toFixed(2)} mol · Sisa: ${l.toFixed(2)} Al, ${u.toFixed(2)} HCl</text>
      </svg>
    `,e.querySelector('[data-role="stoich-summary"]').textContent=`Rasio n/koef: Al = ${(t/2).toFixed(2)} · HCl = ${(r/6).toFixed(2)} → ${p}`};e.innerHTML=`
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
  `;const o=e.querySelector('[data-role="al-slider"]'),n=e.querySelector('[data-role="hcl-slider"]'),s=()=>{t=Number(o.value),a()},x=()=>{r=Number(n.value),a()};return o.addEventListener("input",s),n.addEventListener("input",x),a(),()=>{o.removeEventListener("input",s),n.removeEventListener("input",x)}}function Ot(e,t){return String(e.mode||"bridge")==="stoichiometry"?Rt(t):qt(e,t)}function Jt(e,t){let r=e.pair==="base"?"base":"acid",a=Number.isFinite(Number(e.defaultConc))?Number(e.defaultConc):.1;const o=18e-6,n=18e-6,s=()=>{const u=r==="acid",d=u?"HCl (Asam Kuat)":"NaOH (Basa Kuat)",c=u?"CH₃COOH (Asam Lemah)":"NH₃ (Basa Lemah)",f="Terionisasi 100% (α = 1)",p=u?"H₃O⁺":"Na⁺",b=u?"Cl⁻":"OH⁻",y=u?"HA":"NH₃",M=u?"H₃O⁺":"NH₄⁺",w=u?"A⁻":"OH⁻",v=u?-Math.log10(a):14+Math.log10(a),g=Math.sqrt((u?o:n)*a),k=Math.min(100,g/a*100),S=u?-Math.log10(g):14+Math.log10(g),A=(C,B)=>{if(C)return Array.from({length:10},(z,P)=>{const J=P%2===0,_=B+22+P*29%108,V=114+Math.floor(P/2)*15;return`<circle cx="${_}" cy="${V}" r="8" fill="${J?"#DC2626":"#0F5C59"}" />
            <text x="${_}" y="${V+2.5}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${J?p:b}</text>`}).join("");const R=Array.from({length:8},(z,P)=>{const J=B+24+P*33%104,_=116+Math.floor(P/2)*17;return`<rect x="${J-11}" y="${_-6.5}" width="22" height="13" rx="6.5" fill="#64748B" />
          <text x="${J}" y="${_+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${y}</text>`}).join(""),O=`
        <circle cx="${B+42}" cy="176" r="7.5" fill="#DC2626" />
        <text x="${B+42}" y="178.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${M}</text>
        <circle cx="${B+108}" cy="172" r="7.5" fill="#0F5C59" />
        <text x="${B+108}" y="174.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${w}</text>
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
        <text x="102" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${d}</text>
        ${L(102,!0)}
        <rect x="30" y="96" width="144" height="96" rx="8" fill="${u?"#FEE2E2":"#DBEAFE"}" opacity="0.55" />
        <path d="M 28 84 L 28 188 Q 28 194 34 194 L 170 194 Q 176 194 176 188 L 176 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${A(!0,28)}
        <text x="102" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">pH = ${Math.max(0,Math.min(14,v)).toFixed(2)} · ${f}</text>

        <!-- Weak Beaker -->
        <text x="298" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${c}</text>
        ${L(298,!1)}
        <rect x="226" y="96" width="144" height="96" rx="8" fill="${u?"#FEF3C7":"#E0F2FE"}" opacity="0.55" />
        <path d="M 224 84 L 224 188 Q 224 194 230 194 L 366 194 Q 372 194 372 188 L 372 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${A(!1,224)}
        <text x="298" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">pH = ${Math.max(0,Math.min(14,S)).toFixed(2)} · α ≈ ${k.toFixed(1)}%</text>
      </svg>
    `,t.querySelector('[data-role="dissoc-info"]').textContent=`M = ${a.toFixed(2)} M · Kuat (pH ${Math.max(0,Math.min(14,v)).toFixed(2)}, ion bebas banyak) vs Lemah (pH ${Math.max(0,Math.min(14,S)).toFixed(2)}, sebagian besar tetap molekul ${y})`};t.innerHTML=`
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
  `;const x=t.querySelector('[data-role="conc-slider"]'),i=()=>{a=Number(x.value),s()},l=u=>{const d=u.target.closest("[data-pair]");((d==null?void 0:d.dataset.pair)==="acid"||(d==null?void 0:d.dataset.pair)==="base")&&(r=d.dataset.pair,s())};return x.addEventListener("input",i),t.addEventListener("click",l),s(),()=>{x.removeEventListener("input",i),t.removeEventListener("click",l)}}function It(e){let r=.08,a=!1;const o=()=>{const l=r,u=1-r,d=a?2:1,c=l*d/(l*d+u),f=c*23.8,p=23.8-f,b=Math.min(10,Math.max(1,Math.round(c*30))),y=Math.max(1,Math.round(p/23.8*5)),M=(g,k)=>Array.from({length:k},(S,A)=>{const L=g+A*22;return`<g class="pk-vapor" style="animation-delay:${A*.25}s">
          <line x1="${L}" y1="108" x2="${L}" y2="74" stroke="var(--accent-primary)" stroke-width="1.8" />
          <polygon points="${L-3.5},78 ${L},70 ${L+3.5},78" fill="var(--accent-primary)" />
        </g>`}).join(""),w=Array.from({length:b},(g,k)=>{const S=238+k%5*26,A=114+Math.floor(k/5)*22;return`<circle cx="${S}" cy="${A}" r="6.5" fill="var(--accent-amber)" />
        <text x="${S}" y="${A+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${a?"Na⁺":"S"}</text>`}).join(""),v=e.querySelector('[data-role="vp-stage"]');v.innerHTML=`
      <svg viewBox="0 0 400 220" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Left: Pure H2O -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PELARUT MURNI (H₂O)</text>
        <rect x="28" y="36" width="140" height="148" rx="10" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <rect x="30" y="110" width="136" height="72" rx="8" fill="#DBEAFE" opacity="0.7" />
        ${M(48,5)}
        <text x="98" y="156" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="#1E3A8A">100% molekul H₂O di permukaan</text>
        <rect x="34" y="191" width="128" height="20" rx="5" fill="var(--status-info-bg)" />
        <text x="98" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">P° = ${23.8.toFixed(1).replace(".",",")} mmHg</text>

        <!-- Right: Solution -->
        <text x="298" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">LARUTAN (${a?"NaCl, i=2":"Glukosa, i=1"})</text>
        <rect x="228" y="36" width="140" height="148" rx="10" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <rect x="230" y="110" width="136" height="72" rx="8" fill="#DBEAFE" opacity="0.7" />
        ${M(248,y)}
        ${w}
        <rect x="234" y="191" width="128" height="20" rx="5" fill="var(--status-ok-bg)" />
        <text x="298" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">P = ${p.toFixed(1).replace(".",",")} mmHg (ΔP ${f.toFixed(1).replace(".",",")})</text>
      </svg>
    `,e.querySelector('[data-role="vp-info"]').textContent=`Xt,ef = ${c.toFixed(3).replace(".",",")} · ΔP = Xt,ef × P° = ${f.toFixed(2).replace(".",",")} mmHg · Tekanan uap turun dari ${23.8} menjadi ${p.toFixed(2).replace(".",",")} mmHg`};e.innerHTML=`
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
  `;const n=e.querySelector('[data-role="xt-slider"]'),s=e.querySelector('[data-role="electrolyte-toggle"]'),x=()=>{r=Number(n.value),o()},i=()=>{a=s.checked,o()};return n.addEventListener("input",x),s.addEventListener("change",i),o(),()=>{n.removeEventListener("input",x),s.removeEventListener("change",i)}}function Dt(e){const t=[{id:"urea",label:"Urea (i = 1)",i:1,iReal:1,ions:["CO(NH₂)₂"],note:"Nonelektrolit: tidak terionisasi dalam air."},{id:"nacl",label:"NaCl (i = 2)",i:2,iReal:1.87,ions:["Na⁺","Cl⁻"],note:"Elektrolit biner (i terukur ≈ 1,87 karena ion pairing)."},{id:"cacl2",label:"CaCl₂ (i = 3)",i:3,iReal:2.6,ions:["Ca²⁺","Cl⁻","Cl⁻"],note:"Elektrolit terner (i terukur ≈ 2,60 pada 0,1 m)."}];let r=t[1],a=.5;const o=()=>{const i=a*1.86*r.i,l=a*.52*r.i,u=0-i,d=100+l,c=Math.max(10,Math.min(82,50-i*7)),f=Math.min(92,Math.max(20,48+l*14)),p=r.ions.flatMap((y,M)=>[0,1].map(w=>{const v=M*2+w,g=36+v%3*44+Math.floor(v/3)%2*14,k=78+Math.floor(v/3)*32,S=y.includes("⁻")?"#0F5C59":y.includes("⁺")?"#B45309":"#64748B";return`<circle cx="${g}" cy="${k}" r="${y.length>4?14:10}" fill="${S}" />
            <text x="${g}" y="${k+3}" text-anchor="middle" font-size="${y.length>4?5.5:7}" font-family="JetBrains Mono" font-weight="700" fill="#fff">${y}</text>`})).join("");e.querySelectorAll("[data-solute]").forEach(y=>{const M=y;M.className=M.dataset.solute===r.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted font-mono text-xs hover:text-ink"});const b=e.querySelector('[data-role="vh-stage"]');b.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Beaker -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PARTIKEL DALAM AIR (2 satuan)</text>
        <rect x="24" y="42" width="148" height="120" rx="8" fill="#E0F2FE" opacity="0.65" />
        <path d="M 22 32 L 22 158 Q 22 164 28 164 L 168 164 Q 174 164 174 158 L 174 32" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${p}
        <text x="98" y="184" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${r.ions.length*2} partikel aktif (i ideal = ${r.i})</text>

        <!-- Tf Thermometer -->
        <text x="248" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">TITIK BEKU (Tf)</text>
        <rect x="239" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="243" y="${138-c}" width="10" height="${c}" rx="5" fill="#0284C7" />
        <circle cx="248" cy="148" r="14" fill="#0284C7" />
        <text x="248" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#0284C7">${u.toFixed(2).replace(".",",")} °C</text>
        <text x="248" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTf = ${i.toFixed(2).replace(".",",")} °C</text>

        <!-- Tb Thermometer -->
        <text x="342" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">TITIK DIDIH (Tb)</text>
        <rect x="333" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="337" y="${138-f}" width="10" height="${f}" rx="5" fill="#DC2626" />
        <circle cx="342" cy="148" r="14" fill="#DC2626" />
        <text x="342" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">${d.toFixed(2).replace(".",",")} °C</text>
        <text x="342" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTb = ${l.toFixed(2).replace(".",",")} °C</text>
      </svg>
    `,e.querySelector('[data-role="vh-info"]').textContent=`m = ${a.toFixed(1).replace(".",",")} m · ${r.note}`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih zat terlarut">
        ${t.map(i=>`<button type="button" data-solute="${i.id}">${i.label}</button>`).join("")}
      </div>
      <div data-role="vh-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Molalitas (m)</span>
        <input data-role="m-slider" type="range" min="0.1" max="1.0" step="0.1" value="${a}" class="flex-1 pk-range" />
      </label>
      <p data-role="vh-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const n=e.querySelector('[data-role="m-slider"]'),s=()=>{a=Number(n.value),o()},x=i=>{const l=i.target.closest("[data-solute]");if(!(l!=null&&l.dataset.solute))return;const u=t.find(d=>d.id===l.dataset.solute);u&&(r=u,o())};return n.addEventListener("input",s),e.addEventListener("click",x),o(),()=>{n.removeEventListener("input",s),e.removeEventListener("click",x)}}function Kt(e){const t=[{id:"hypo",label:"Hipotonik (Air Murni)",leftH:76,rightH:48,arrowDir:"in",cellRx:26,cellRy:22,cellTitle:"Sel Membengkak",cellDesc:"Air masuk → risiko pecah (hemolisis)"},{id:"iso",label:"Isotonik (NaCl 0,9%)",leftH:62,rightH:62,arrowDir:"eq",cellRx:20,cellRy:13,cellTitle:"Sel Normal (Bikonkaf)",cellDesc:"Laju air masuk = air keluar (stabil)"},{id:"hyper",label:"Hipertonik (Air Garam Pekat)",leftH:44,rightH:82,arrowDir:"out",cellRx:14,cellRy:9,cellTitle:"Sel Mengerut",cellDesc:"Air keluar → dehidrasi sel (plasmolisis)"}];let r=t[1];const a=()=>{e.querySelectorAll("[data-tonicity]").forEach(i=>{const l=i;l.className=l.dataset.tonicity===r.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const n=128-r.leftH,s=128-r.rightH,x=e.querySelector('[data-role="osm-stage"]');x.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- U-Tube -->
        <text x="122" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PIPA U &amp; MEMBRAN SEMIPERMEABEL</text>
        <path d="M 52 34 L 52 128 Q 52 162 122 162 Q 192 162 192 128 L 192 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <path d="M 88 34 L 88 122 Q 88 134 122 134 Q 156 134 156 122 L 156 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <!-- Liquid Left -->
        <rect x="54" y="${n}" width="32" height="${128-n}" fill="#93C5FD" opacity="0.8" />
        <!-- Liquid Right -->
        <rect x="158" y="${s}" width="32" height="${128-s}" fill="#60A5FA" opacity="0.8" />
        <!-- Bottom connector liquid -->
        <path d="M 54 128 Q 54 160 122 160 Q 190 160 190 128 L 156 128 Q 156 136 122 136 Q 88 136 88 128 Z" fill="#93C5FD" opacity="0.7" />
        <!-- Membrane dashed line -->
        <line x1="122" y1="134" x2="122" y2="162" stroke="#B45309" stroke-width="3" stroke-dasharray="4 3" />
        <text x="122" y="176" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="#B45309">Membran</text>
        <!-- Water flow arrow -->
        <text x="122" y="151" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#1E3A8A">${r.arrowDir==="in"?"←":r.arrowDir==="out"?"→":"⇌"}</text>
        <!-- Solute dots on right -->
        <circle cx="168" cy="${s+14}" r="4.5" fill="#B45309" />
        <circle cx="180" cy="${s+28}" r="4.5" fill="#B45309" />
        <circle cx="168" cy="${s+42}" r="4.5" fill="#B45309" />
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
  `;const o=n=>{const s=n.target.closest("[data-tonicity]");if(!(s!=null&&s.dataset.tonicity))return;const x=t.find(i=>i.id===s.dataset.tonicity);x&&(r=x,a())};return e.addEventListener("click",o),a(),()=>e.removeEventListener("click",o)}function Ut(e,t){const r=String(e.mode||"vapor-pressure");return r==="vant-hoff"?Dt(t):r==="osmosis"?Kt(t):It(t)}const he=[{id:"glukosa",label:"Glukosa (C₆H₁₂O₆)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:180,re:"CH₂O",reMr:30,rm:"C₆H₁₂O₆"},{id:"etana",label:"Etana (C₂H₆)",elements:[{sym:"C",pct:80,ar:12},{sym:"H",pct:20,ar:1}],mr:30,re:"CH₃",reMr:15,rm:"C₂H₆"},{id:"asam-asetat",label:"Asam Asetat (C₂H₄O₂)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:60,re:"CH₂O",reMr:30,rm:"C₂H₄O₂"}];function _t(e,t){let r=e.defaultTab==="empirical"?"empirical":"gas",a=1,o=0,n=1,s=he[0];const x=.082057,i=()=>{t.querySelectorAll("[data-sw-tab]").forEach(b=>{const y=b;y.className=y.dataset.swTab===r?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const d=t.querySelector('[data-role="sw-body"]');if(r==="gas"){const b=o+273.15,y=a*x*b/n,M=Math.abs(o-0)<.5&&Math.abs(n-1)<.05?"STP (0 °C, 1 atm → 22,4 L/mol)":Math.abs(o-25)<.5&&Math.abs(n-1)<.05?"RTP (25 °C, 1 atm → 24,4 L/mol)":Math.abs(o-0)<.5&&Math.abs(n-.987)<.02?"IUPAC Modern (0 °C, 1 bar → 22,7 L/mol)":"Kondisi Umum (PV = nRT)",w=Math.min(94,Math.max(8,y/60*94));d.innerHTML=`
        <div class="space-y-3">
          <div class="flex flex-wrap gap-1.5">
            <button type="button" data-gas-preset="stp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">STP (0 °C, 1 atm)</button>
            <button type="button" data-gas-preset="rtp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">RTP (25 °C, 1 atm)</button>
            <button type="button" data-gas-preset="highp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">Tekanan 2 atm</button>
          </div>
          <svg viewBox="0 0 380 155" class="w-full rounded-xl border border-hairline bg-surface">
            <rect x="28" y="24" width="66" height="108" rx="6" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
            <rect x="30" y="${130-w}" width="62" height="${w}" rx="4" fill="var(--accent-primary)" opacity="0.35" />
            <rect x="26" y="${126-w}" width="70" height="7" rx="2" fill="#334155" />
            <text x="61" y="146" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${y.toFixed(1).replace(".",",")} L</text>

            <text x="122" y="34" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${M}</text>
            <text x="122" y="60" font-size="12" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">V = (n × R × T) / P</text>
            <text x="122" y="82" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = ${a.toFixed(1).replace(".",",")} mol · T = ${b.toFixed(1).replace(".",",")} K · P = ${n.toFixed(1).replace(".",",")} atm</text>
            <text x="122" y="106" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">V = ${y.toFixed(2).replace(".",",")} Liter</text>
            <text x="122" y="126" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">Vₘ aktual = ${(y/a).toFixed(2).replace(".",",")} L/mol</text>
          </svg>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <label class="space-y-1"><span class="text-muted">Mol (n): ${a.toFixed(1)}</span><input data-sw-n type="range" min="0.5" max="2.5" step="0.5" value="${a}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Suhu (°C): ${o}</span><input data-sw-t type="range" min="0" max="100" step="5" value="${o}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Tekanan (atm): ${n.toFixed(1)}</span><input data-sw-p type="range" min="0.5" max="3.0" step="0.5" value="${n}" class="w-full pk-range" /></label>
          </div>
        </div>`;return}const c=s.elements.map(b=>({...b,mol:b.pct/b.ar})),f=Math.min(...c.map(b=>b.mol)),p=Math.round(s.mr/s.reMr);d.innerHTML=`
      <div class="space-y-3">
        <div class="flex flex-wrap gap-1.5">
          ${he.map(b=>`<button type="button" data-emp="${b.id}" class="px-2.5 py-1 rounded-lg border text-[11px] font-mono ${b.id===s.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-surface text-muted hover:text-ink"}">${b.label}</button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-surface overflow-x-auto">
          <table class="w-full text-left text-xs font-mono">
            <thead class="bg-canvas border-b border-hairline text-muted">
              <tr><th class="p-2.5">Unsur</th><th class="p-2.5">% (g/100 g)</th><th class="p-2.5">Ar</th><th class="p-2.5">Mol (m/Ar)</th><th class="p-2.5">Rasio Bulat</th></tr>
            </thead>
            <tbody class="divide-y divide-hairline">
              ${c.map(b=>`<tr>
                    <td class="p-2.5 font-bold text-accent">${b.sym}</td>
                    <td class="p-2.5">${b.pct.toFixed(2).replace(".",",")}%</td>
                    <td class="p-2.5">${b.ar}</td>
                    <td class="p-2.5">${b.mol.toFixed(2).replace(".",",")}</td>
                    <td class="p-2.5 font-bold text-ink">${Math.round(b.mol/f)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="p-3 rounded-lg status-ok font-mono text-xs space-y-0.5">
          <p><strong>Rumus Empiris (RE):</strong> ${s.re} (Mr = ${s.reMr} g/mol)</p>
          <p><strong>Kelipatan k = Mr / Mr(RE):</strong> ${s.mr} / ${s.reMr} = ${p} → <strong>Rumus Molekul: ${s.rm}</strong></p>
        </div>
      </div>`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        <button type="button" data-sw-tab="gas">Gas Ideal &amp; STP/RTP</button>
        <button type="button" data-sw-tab="empirical">Rumus Empiris &amp; Molekul</button>
      </div>
      <div data-role="sw-body"></div>
    </div>
  `;const l=d=>{const c=d.target,f=c.closest("[data-sw-tab]");if((f==null?void 0:f.dataset.swTab)==="gas"||(f==null?void 0:f.dataset.swTab)==="empirical"){r=f.dataset.swTab,i();return}const p=c.closest("[data-gas-preset]");if(p!=null&&p.dataset.gasPreset){p.dataset.gasPreset==="stp"?(a=1,o=0,n=1):p.dataset.gasPreset==="rtp"?(a=1,o=25,n=1):(a=1,o=0,n=2),i();return}const b=c.closest("[data-emp]");if(b!=null&&b.dataset.emp){const y=he.find(M=>M.id===b.dataset.emp);y&&(s=y,i())}},u=d=>{const c=d.target;c.matches("[data-sw-n]")?(a=Number(c.value),i()):c.matches("[data-sw-t]")?(o=Number(c.value),i()):c.matches("[data-sw-p]")&&(n=Number(c.value),i())};return t.addEventListener("click",l),t.addEventListener("input",u),i(),()=>{t.removeEventListener("click",l),t.removeEventListener("input",u)}}function F(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const pe=[{id:"h2o",formula:"H₂O",label:"H₂O (H : O = 1 : 8)",el1:"H₂",el2:"O₂",r1:1,r2:8,def1:4,def2:32,max1:10,max2:64,step1:1,step2:4,gasNote:"Uap air (gas)"},{id:"fes",formula:"FeS",label:"FeS (Fe : S = 7 : 4)",el1:"Fe",el2:"S",r1:7,r2:4,def1:21,def2:16,max1:42,max2:28,step1:7,step2:4,gasNote:"Uap belerang"},{id:"cuo",formula:"CuO",label:"CuO (Cu : O = 4 : 1)",el1:"Cu",el2:"O₂",r1:4,r2:1,def1:20,def2:8,max1:32,max2:12,step1:4,step2:1,gasNote:"Gas oksigen"}];function Qt(e,t){const r=String(e.defaultCompound||"h2o");let a=pe.find(M=>M.id===r)||pe[0],o=a.def1,n=a.def2,s=!0;const x=()=>{const M=o/a.r1,w=n/a.r2,v=Math.min(M,w),g=v*a.r1,k=v*a.r2,S=g+k,A=Math.max(0,o-g),L=Math.max(0,n-k),j=o+n,C=s?0:Math.min(j*.25,k*.35+L*.5),B=Math.max(0,j-C);t.querySelectorAll("[data-bl-sys]").forEach(_=>{const V=_,ne=V.dataset.blSys==="closed"===s;V.className=ne?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink text-[11px]"}),t.querySelectorAll("[data-bl-comp]").forEach(_=>{const V=_,ne=V.dataset.blComp===a.id;V.className=ne?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const R=Math.max(1,j),O=Math.round(S/R*100),z=Math.round((A+L)/R*100),P=Math.max(0,Math.round(C/R*100)),J=t.querySelector('[data-role="bl-stage"]');J.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Balance & Flask -->
        <text x="108" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${s?"SISTEM TERTUTUP (TERSUMBAT)":"SISTEM TERBUKA (GAS LEPAS)"}</text>
        ${s?`<ellipse cx="108" cy="48" rx="18" ry="15" fill="var(--accent-primary)" opacity="0.28" stroke="var(--accent-primary)" stroke-width="1.6" class="pk-bob" />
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
        <text x="108" y="174" text-anchor="middle" font-size="11.5" font-family="JetBrains Mono" font-weight="700" fill="${s?"#4ADE80":"#FBBF24"}">${B.toFixed(1).replace(".",",")} g</text>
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
        <text x="218" y="169" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Bereaksi: ${g.toFixed(1).replace(".",",")} g ${F(a.el1)} + ${k.toFixed(1).replace(".",",")} g ${F(a.el2)}</text>
        <text x="218" y="182" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Total kekal = ${(S+A+L).toFixed(1).replace(".",",")} g (produk + sisa)</text>
      </svg>
    `,t.querySelector('[data-role="bl-summary"]').textContent=s?`Lavoisier terpenuhi: massa awal (${j.toFixed(1).replace(".",",")} g) = produk (${S.toFixed(1).replace(".",",")} g) + sisa (${(A+L).toFixed(1).replace(".",",")} g).`:`Di wadah terbuka, neraca tampak turun ${C.toFixed(1).replace(".",",")} g karena gas lepas — massa total alam semesta tetap ${j.toFixed(1).replace(".",",")} g.`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih senyawa Proust">
          ${pe.map(M=>`<button type="button" data-bl-comp="${M.id}">${F(M.label)}</button>`).join("")}
        </div>
        <div class="flex gap-1.5" role="group" aria-label="Jenis sistem">
          <button type="button" data-bl-sys="closed">Sistem Tertutup</button>
          <button type="button" data-bl-sys="open">Sistem Terbuka</button>
        </div>
      </div>
      <div data-role="bl-stage"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l1">${F(a.el1)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v1">${o}</strong></span>
          <input data-role="bl-m1" type="range" min="${a.step1}" max="${a.max1}" step="${a.step1}" value="${o}" class="w-full pk-range" />
        </label>
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l2">${F(a.el2)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v2">${n}</strong></span>
          <input data-role="bl-m2" type="range" min="${a.step2}" max="${a.max2}" step="${a.step2}" value="${n}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="bl-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const i=t.querySelector('[data-role="bl-m1"]'),l=t.querySelector('[data-role="bl-m2"]'),u=t.querySelector('[data-role="bl-v1"]'),d=t.querySelector('[data-role="bl-v2"]'),c=t.querySelector('[data-role="bl-l1"]'),f=t.querySelector('[data-role="bl-l2"]'),p=()=>{o=Number(i.value),u.textContent=String(o),x()},b=()=>{n=Number(l.value),d.textContent=String(n),x()},y=M=>{const w=M.target,v=w.closest("[data-bl-sys]");if(v!=null&&v.dataset.blSys){s=v.dataset.blSys==="closed",x();return}const g=w.closest("[data-bl-comp]");if(g!=null&&g.dataset.blComp){const k=pe.find(S=>S.id===g.dataset.blComp);if(!k)return;a=k,o=k.def1,n=k.def2,i.min=String(k.step1),i.max=String(k.max1),i.step=String(k.step1),i.value=String(o),l.min=String(k.step2),l.max=String(k.max2),l.step=String(k.step2),l.value=String(n),c.textContent=k.el1,f.textContent=k.el2,u.textContent=String(o),d.textContent=String(n),x()}};return i.addEventListener("input",p),l.addEventListener("input",b),t.addEventListener("click",y),x(),()=>{i.removeEventListener("input",p),l.removeEventListener("input",b),t.removeEventListener("click",y)}}const ge=[{id:"co",label:"CO vs CO₂",el1:"C",el2:"O",c1Name:"CO",c1M1:12,c1M2:16,c2Name:"CO₂",c2M1:24,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"no",label:"NO vs NO₂",el1:"N",el2:"O",c1Name:"NO",c1M1:14,c1M2:16,c2Name:"NO₂",c2M1:28,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"so",label:"SO₂ vs SO₃",el1:"S",el2:"O",c1Name:"SO₂",c1M1:32,c1M2:32,c2Name:"SO₃",c2M1:16,c2M2:24,ratioText:"2 : 3",c1Atoms:[1,2],c2Atoms:[1,3]},{id:"feo",label:"FeO vs Fe₂O₃",el1:"Fe",el2:"O",c1Name:"FeO",c1M1:56,c1M2:16,c2Name:"Fe₂O₃",c2M1:112,c2M2:48,ratioText:"2 : 3",c1Atoms:[1,1],c2Atoms:[2,3]}];function Vt(e){let t=ge[0],r=!1;const a=(s,x,i,l,u,d)=>{const c=[];for(let f=0;f<i;f++){const p=s-10+f*16-(i-1)*8;c.push(`<circle cx="${p}" cy="${x}" r="8" fill="#0F5C59" /><text x="${p}" y="${x+3}" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${F(u)}</text>`)}for(let f=0;f<l;f++){const p=s+10+f*14-(l-1)*6,b=x+(f%2===0?-12:12);c.push(`<circle cx="${p}" cy="${b}" r="6.5" fill="#B45309" /><text x="${p}" y="${b+2.5}" text-anchor="middle" font-size="6" font-family="JetBrains Mono" font-weight="700" fill="#fff">${F(d)}</text>`)}return c.join("")},o=()=>{const s=r?t.c1M1/t.c2M1:1,x=t.c2M1*s,i=t.c2M2*s,l=Math.max(t.c1M1,t.c1M2,x,i);e.querySelectorAll("[data-dl-pair]").forEach(c=>{const f=c;f.className=f.dataset.dlPair===t.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const u=e.querySelector('[data-role="dl-eq-btn"]');u.className=r?"px-3 py-1 rounded-lg border border-accent bg-status-ok text-accent text-[11px] font-bold":"px-3 py-1 rounded-lg border border-amberlab/60 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle",u.textContent=r?`Massa ${t.el1} Sudah Sama (${t.c1M1} g)`:`Samakan Massa ${t.el1}`;const d=e.querySelector('[data-role="dl-stage"]');d.innerHTML=`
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
        <text x="230" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${F(t.el1)}: ${x.toFixed(0)} g</text>
        <rect x="288" y="94" width="${Math.max(8,Math.round(x/l*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="230" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${F(t.el2)}: ${i.toFixed(0)} g</text>
        <rect x="288" y="114" width="${Math.max(8,Math.round(i/l*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Ratio Strip -->
        <rect x="16" y="148" width="388" height="24" rx="7" fill="${r?"var(--status-ok-bg)":"var(--bg-subtle)"}" />
        <text x="210" y="164" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="${r?"var(--accent-primary)":"var(--ink-secondary)"}">
          ${r?`Massa ${F(t.el1)} tetap (${t.c1M1} g) → Rasio ${F(t.el2)} = ${t.c1M2} : ${i.toFixed(0)} = ${F(t.ratioText)} (bulat sederhana)`:`Tekan "Samakan Massa ${F(t.el1)}" untuk melihat rasio bilangan bulat massa ${F(t.el2)}`}
        </text>
      </svg>
    `};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          ${ge.map(s=>`<button type="button" data-dl-pair="${s.id}">${F(s.label)}</button>`).join("")}
        </div>
        <button type="button" data-role="dl-eq-btn"></button>
      </div>
      <div data-role="dl-stage"></div>
    </div>
  `;const n=s=>{const x=s.target,i=x.closest("[data-dl-pair]");if(i!=null&&i.dataset.dlPair){const l=ge.find(u=>u.id===i.dataset.dlPair);l&&(t=l,r=!1,o());return}x.closest('[data-role="dl-eq-btn"]')&&(r=!r,o())};return e.addEventListener("click",n),o(),()=>e.removeEventListener("click",n)}const me=[{id:"h2o",label:"2 H₂ + O₂ → 2 H₂O(g)",equation:"2 H₂(g) + O₂(g) → 2 H₂O(g)",species:[{formula:"H₂",coef:2,side:"r",color:"#0F5C59"},{formula:"O₂",coef:1,side:"r",color:"#DC2626"},{formula:"H₂O(g)",coef:2,side:"p",color:"#2563EB"}]},{id:"nh3",label:"N₂ + 3 H₂ → 2 NH₃",equation:"N₂(g) + 3 H₂(g) → 2 NH₃(g)",species:[{formula:"N₂",coef:1,side:"r",color:"#1D4ED8"},{formula:"H₂",coef:3,side:"r",color:"#0F5C59"},{formula:"NH₃",coef:2,side:"p",color:"#B45309"}]},{id:"c3h8",label:"C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O(g)",equation:"C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)",species:[{formula:"C₃H₈",coef:1,side:"r",color:"#334155"},{formula:"O₂",coef:5,side:"r",color:"#DC2626"},{formula:"CO₂",coef:3,side:"p",color:"#0F5C59"},{formula:"H₂O(g)",coef:4,side:"p",color:"#2563EB"}]}];function Gt(e,t){const r=String(e.defaultReaction||"h2o");let a=me.find(l=>l.id===r)||me[0],o=10;const n=()=>{t.querySelectorAll("[data-gl-rx]").forEach(v=>{const g=v;g.className=g.dataset.glRx===a.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[10.5px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[10.5px]"});const l=a.species.reduce((v,g)=>v+g.coef,0),u=24,d=8,c=396-u-d*(a.species.length-1);let f=12,p=!1;const b=a.species.map(v=>{const g=[];v.side==="p"&&!p&&(p=!0,g.push(`<text x="${f+9}" y="94" text-anchor="middle" font-size="14" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">→</text>`),f+=u);const k=Math.max(44,Math.round(v.coef/l*c)),S=v.coef*o,A=Array.from({length:v.coef},(L,j)=>{const C=Math.min(v.coef,Math.max(1,Math.floor((k-10)/16))),B=j%C,R=Math.floor(j/C),O=f+k/2-(C-1)*14/2+B*14,z=74+R*16;return`<circle cx="${O}" cy="${z}" r="5.5" fill="${v.color}" class="pk-bob" style="animation-delay:${j*.12}s" />`}).join("");return g.push(`
          <rect x="${f}" y="42" width="${k}" height="86" rx="8" fill="var(--bg-canvas)" stroke="${v.color}" stroke-width="1.8" />
          ${A}
          <text x="${f+k/2}" y="57" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${v.color}">${F(v.formula)}</text>
          <text x="${f+k/2}" y="142" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${S} L</text>
          <text x="${f+k/2}" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">koef ${v.coef}</text>
        `),f+=k+d,g.join("")}).join(""),y=a.species.map(v=>v.coef*o).join(" : "),M=a.species.map(v=>v.coef).join(" : "),w=t.querySelector('[data-role="gl-stage"]');w.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${F(a.equation)} (P, T sama)</text>
        ${b}
        <rect x="12" y="162" width="396" height="17" rx="5" fill="var(--status-ok-bg)" />
        <text x="210" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Rasio Volume = ${y} L  =  Rasio Koefisien (${M})  =  Rasio Molekul (Avogadro)</text>
      </svg>
    `,t.querySelector('[data-role="gl-val"]').textContent=String(o)};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih reaksi gas">
        ${me.map(l=>`<button type="button" data-gl-rx="${l.id}">${F(l.label)}</button>`).join("")}
      </div>
      <div data-role="gl-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Volume dasar 1 koefisien: <strong class="font-mono" data-role="gl-val">${o}</strong> L</span>
        <input data-role="gl-slider" type="range" min="5" max="30" step="5" value="${o}" class="flex-1 pk-range" />
      </label>
    </div>
  `;const s=t.querySelector('[data-role="gl-slider"]'),x=()=>{o=Number(s.value),n()},i=l=>{const u=l.target.closest("[data-gl-rx]");if(!(u!=null&&u.dataset.glRx))return;const d=me.find(c=>c.id===u.dataset.glRx);d&&(a=d,n())};return s.addEventListener("input",x),t.addEventListener("click",i),n(),()=>{s.removeEventListener("input",x),t.removeEventListener("click",i)}}function Zt(e,t){const r=String(e.mode||"lavoisier-proust");return r==="dalton"?Vt(t):r==="gay-lussac-avogadro"?Gt(e,t):Qt(e,t)}const Xt={phenomenonFigure:kt,particleScene:wt,atomOrbitalDiagram:Bt,moleculeVseprView:Et,energyProfileChart:Ft,phTitrationPlot:jt,reactionEquilibriumSim:Pt,electrochemCell:zt,molBridgeSim:Ot,acidBaseDissociationSim:Jt,colligativeSim:Ut,stoichWorksheetWidget:_t,basicLawsSim:Zt};function Ge(e,t){const r=Xt[e.tipe];if(!r)return t.textContent=e.caption||"Visual tidak tersedia.",()=>{};const a=document.createElement("div");a.className="space-y-2";const o=document.createElement("div"),n=document.createElement("p");return n.className="text-xs text-muted leading-relaxed",n.textContent=e.caption,a.append(o,n),t.replaceChildren(a),r(e.config||{},o)}function E(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function D(e){return E(e).replace(/==([\s\S]+?)==/g,'<mark class="pk-stabilo">$1</mark>')}function tt(e){return String(e??"").split("||").map(r=>r.trim()).filter(Boolean).map(r=>E(r).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,'<span class="pk-frac"><span class="pk-frac-num">$1</span><span class="pk-frac-den">$2</span></span>')).map(r=>`<div class="leading-loose">${r}</div>`).join("")}function Yt(e){switch(e.tipe){case"prose":return`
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
        ${e.nodes.map((a,o)=>{const n=(r==null?void 0:r.id)===a.id;return`<button type="button" data-map-node="${E(a.id)}" class="px-3 py-2 rounded-lg border text-xs font-semibold transition-colors text-left ${n?"border-accent bg-accent text-white":"border-hairline bg-canvas text-ink hover:border-accent"}"><span class="font-mono mr-1.5 opacity-80">0${o+1}</span>${E(a.label)}</button>`}).join("")}
      </div>
      ${r?`<div class="p-4 rounded-lg bg-canvas border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
               <div class="space-y-1">
                 <p class="font-semibold text-sm text-ink">${E(r.label)}</p>
                 <p class="text-xs text-muted leading-relaxed text-justify">${D(r.ringkasan)}</p>
               </div>
               ${typeof r.targetStepIndex=="number"?`<button type="button" data-jump-concept="${r.targetStepIndex}" class="shrink-0 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold">Pelajari →</button>`:""}
             </div>`:""}
    </div>`}function Wt(e){var o;const t=e.ringkasanRumus||[],r=e.konstanta||[],a=((o=e.petaKonsep)==null?void 0:o.nodes)||[];return`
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
                   ${a.map((n,s)=>`<button type="button" data-drawer-jump="${typeof n.targetStepIndex=="number"?n.targetStepIndex:s}" class="w-full text-left p-2.5 rounded-lg border border-hairline bg-canvas hover:border-accent transition-colors space-y-0.5">
                         <p class="text-xs font-semibold text-ink"><span class="font-mono text-accent mr-1.5">0${s+1}</span>${E(n.label)}</p>
                         <p class="text-[11px] text-muted line-clamp-2">${E(n.ringkasan)}</p>
                       </button>`).join("")}
                 </div>
               </section>`:""}
        <p class="text-[11px] text-muted border-t border-hairline pt-3">Drawer ini hanya memuat rumus, konstanta, dan kerangka konsep—tidak menampilkan kunci jawaban soal.</p>
      </aside>
    </div>`}const ea="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function h(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ta(e){return e==="teori"?"Soal Teori":e==="penerapan"?"Penerapan":"Perhitungan"}function aa(e,t){var we,Me,Se,Ce,Le,Be,Ee,Fe,Ae,He,Te,je,Ne,Pe,ze;const r=!!e.praktikum,a=!r&&!!e.ayatOfTheDay,o=!!((we=e.ringkasanRumus)!=null&&we.length||(Me=e.konstanta)!=null&&Me.length||(Ce=(Se=e.petaKonsep)==null?void 0:Se.nodes)!=null&&Ce.length),n=r?[{key:"fenomena",label:"Fenomena"},{key:"konsep",label:"Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"praktikum",label:"Praktikum & LKPD"},{key:"latihan",label:"Latihan Mandiri"},{key:"evaluasi",label:"Evaluasi & Kirim"}]:[{key:"fenomena",label:"Fenomena & Peta"},{key:"konsep",label:"Materi & Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"latihan",label:"Latihan Uraian"},{key:"evaluasi",label:"Evaluasi PG"},{key:"refleksi-kirim",label:"Refleksi & Kirim"}],s=m=>n.findIndex($=>$.key===m);let x=!a,i=0,l=0,u=(Ee=(Be=(Le=e.petaKonsep)==null?void 0:Le.nodes)==null?void 0:Be[0])==null?void 0:Ee.id,d=null;const c=`pk_quiz_draft_${e.id}`,f=e.evaluasi.map(()=>null);let p=null;const b=a&&e.ayatOfTheDay?`
    <section data-role="opening-cover" class="${x?"hidden ":""}min-h-screen flex flex-col bg-canvas pk-cover-enter">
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
              Kelas ${h(e.meta.kelas)} &middot; Fase ${h(e.meta.fase)}${e.meta.semester?` &middot; Semester ${h(e.meta.semester)}`:""} &middot; ${e.meta.estimasiMenit} menit
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl font-bold leading-tight text-ink">${h(e.meta.judul)}</h1>
            <p class="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">${h(e.meta.subjudul)}</p>
          </div>
          <div class="p-5 sm:p-7 rounded-2xl bg-surface border border-hairline space-y-3.5 text-center" data-role="ayat-of-the-day">
            <p class="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">Ayat of the Day &middot; Tadabbur Ilmiah</p>
            <p class="font-arabic text-2xl sm:text-[28px] text-ink leading-loose">${h(e.ayatOfTheDay.arab)}</p>
            <p class="text-sm sm:text-[15px] italic text-ink/90 max-w-2xl mx-auto leading-relaxed">${h(e.ayatOfTheDay.arti)}</p>
            <p class="font-mono text-xs text-muted">${h(e.ayatOfTheDay.sumber)}</p>
            ${e.ayatOfTheDay.tadabbur?`<p class="pt-3 border-t border-hairline text-xs sm:text-sm text-muted max-w-2xl mx-auto leading-relaxed text-justify">${h(e.ayatOfTheDay.tadabbur)}</p>`:""}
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
    <div data-role="reader-shell" class="${x?"":"hidden "}pk-reader-enter">
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div class="min-w-0">
            <div class="flex items-center gap-3">
              <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Alur Belajar</a>
              ${a?'<button type="button" data-action="show-cover" class="text-xs text-muted hover:text-accent">Pembuka</button>':""}
            </div>
            <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${h(e.meta.judul)}</h1>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${o?'<button type="button" data-role="open-ref" class="px-3 py-1.5 rounded-lg border border-accent/40 bg-subtle/60 text-accent text-xs font-semibold hover:bg-accent hover:text-white transition-colors">Rumus &amp; Peta</button>':""}
            <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
          </div>
        </div>
        <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto" aria-label="Tahapan pembelajaran">
          ${n.map((m,$)=>`
            <button type="button" data-stage-btn="${$}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
              <span class="font-mono tabular-nums mr-1.5">0${$+1}</span>${h(m.label)}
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
    ${o?Wt(e):""}
  `;const y=m=>t.querySelector(`[data-stage-key="${m}"]`),M=y("fenomena"),v=!!!e.ayatOfTheDay&&r&&!!e.fenomena.integrasiIslam;M.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono tabular-nums text-xs uppercase tracking-wider text-accent">
          Kelas ${h(e.meta.kelas)} &middot; Fase ${h(e.meta.fase)}${e.meta.semester?` &middot; Semester ${h(e.meta.semester)}`:""} &middot; ${e.meta.estimasiMenit} menit
        </p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${h(e.fenomena.pertanyaanPemantik)}</h2>
        ${e.fenomena.narasi.map(m=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${D(m)}</p>`).join("")}
        ${v&&e.fenomena.integrasiIslam?`<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${h(e.fenomena.integrasiIslam.arab)}</p>
                <p class="text-xs italic text-muted">${h(e.fenomena.integrasiIslam.arti)} (${h(e.fenomena.integrasiIslam.sumber)})</p>
              </blockquote>`:""}
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
    ${(Fe=e.meta.tujuanPembelajaran)!=null&&Fe.length||(Ae=e.meta.prasyarat)!=null&&Ae.length||(He=e.meta.kataKunci)!=null&&He.length?`<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
             ${(Te=e.meta.tujuanPembelajaran)!=null&&Te.length?`<div class="lg:col-span-7 p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
                      <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-bold">Tujuan Pembelajaran</p>
                      <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed">
                        ${e.meta.tujuanPembelajaran.map(m=>`<li>${h(m)}</li>`).join("")}
                      </ol>
                    </div>`:""}
             <div class="${(je=e.meta.tujuanPembelajaran)!=null&&je.length?"lg:col-span-5":"lg:col-span-12"} p-5 rounded-xl bg-surface border border-hairline space-y-3">
               ${(Ne=e.meta.prasyarat)!=null&&Ne.length?`<div class="space-y-1.5">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Prasyarat</p>
                        <ul class="list-disc pl-4 space-y-1 text-xs text-ink/90">
                          ${e.meta.prasyarat.map(m=>`<li>${h(m)}</li>`).join("")}
                        </ul>
                      </div>`:""}
               ${(Pe=e.meta.kataKunci)!=null&&Pe.length?`<div class="space-y-1.5 pt-2 border-t border-hairline">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Kata Kunci</p>
                        <div class="flex flex-wrap gap-1.5">
                          ${e.meta.kataKunci.map(m=>`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[11px] text-ink">${h(m)}</span>`).join("")}
                        </div>
                      </div>`:""}
             </div>
           </div>`:""}
    ${e.petaKonsep?`<div data-role="concept-map-slot">${Ze(e.petaKonsep,u)}</div>`:""}
  `;const g=M.querySelector('[data-role="phenomenon-slot"]');Ge({tipe:"phenomenonFigure",config:e.fenomena.gambar,caption:e.fenomena.gambar.caption},g);const k=y("konsep"),S=()=>{var le;d&&(d(),d=null);const m=e.langkahKonsep[l];if(!m){k.innerHTML='<p class="text-sm text-muted">Belum ada langkah konsep untuk materi ini.</p>';return}const $=m.layout||(m.visual?"split":"wide"),N=(m.blok||[]).map(Yt).join(""),H=`
      ${m.paragraf.map(ee=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${D(ee)}</p>`).join("")}
      ${(le=m.poinKunci)!=null&&le.length?`<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${m.poinKunci.map(ee=>`<li>${h(ee)}</li>`).join("")}</ul>`:""}
      ${N}
      ${m.miskonsepsi?`<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
              <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
              <p class="text-xs text-muted line-through">${h(m.miskonsepsi.salah)}</p>
              <p class="text-sm font-semibold text-ink">${h(m.miskonsepsi.benar)}</p>
              <p class="text-xs text-muted">${h(m.miskonsepsi.alasan)}</p>
            </div>`:""}
      ${m.cekPaham?`<div class="pt-3 border-t border-hairline text-xs space-y-1">
              <p class="font-semibold text-ink">Cek Pikiran: ${h(m.cekPaham.pertanyaan)}</p>
              <p class="text-muted">${h(m.cekPaham.petunjuk)}</p>
            </div>`:""}
    `,I=`
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
        <p class="font-mono tabular-nums text-xs text-muted">Sub-materi ${l+1} / ${e.langkahKonsep.length}</p>
        <div class="flex flex-wrap gap-1.5">
          ${e.langkahKonsep.map((ee,te)=>`<button type="button" data-concept-btn="${te}" title="${h(ee.judul)}" class="min-w-[28px] h-7 px-2 rounded border text-xs font-mono tabular-nums ${te===l?"bg-accent text-white border-accent font-bold":"border-hairline bg-surface text-muted hover:border-accent"}">${te+1}</button>`).join("")}
        </div>
      </div>
    `;let Z="";$==="wide"?Z=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${h(m.judul)}</h2>
          ${m.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="space-y-5">${H}</div>
        </div>
      `:$==="visual-top"?Z=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${h(m.judul)}</h2>
          ${m.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="max-w-4xl space-y-5">${H}</div>
        </div>
      `:Z=`
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="${m.visual?"lg:col-span-6 order-2 lg:order-1":"lg:col-span-12"} space-y-4">
            <h2 class="font-serif text-2xl font-bold leading-snug">${h(m.judul)}</h2>
            ${H}
          </div>
          ${m.visual?'<div class="lg:col-span-6 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
        </div>
      `;const se=`
      <div class="pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2 text-xs">
        <button type="button" data-concept-nav="prev" ${l===0?"disabled":""} class="px-3 py-1.5 rounded-lg border border-hairline bg-surface font-medium disabled:opacity-40 hover:border-accent">← Sub-materi Sebelumnya</button>
        <button type="button" data-concept-nav="next" ${l>=e.langkahKonsep.length-1?"disabled":""} class="px-3 py-1.5 rounded-lg border border-accent/50 bg-surface text-accent font-semibold disabled:opacity-40 hover:bg-accent hover:text-white transition-colors">Sub-materi Berikutnya →</button>
      </div>
    `;k.innerHTML=`${I}${Z}${se}`;const W=k.querySelector('[data-role="concept-visual"]');W&&m.visual&&(d=Ge(m.visual,W))};S();const A=y("contoh");A.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap (meliputi soal perhitungan, teori, dan penerapan). Buka tiap pembahasan setelah mencoba menalar sendiri.</p>
    </div>
    ${e.contohSoal.map((m,$)=>{var N;return`
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="font-mono tabular-nums text-xs text-accent font-semibold">Contoh ${$+1} &middot; ${h(m.judul)}</p>
          ${m.kategori?`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] font-semibold text-ink">${ta(m.kategori)}</span>`:""}
        </div>
        <p class="text-[15px] leading-relaxed font-medium">${h(m.soal)}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2.5 text-sm">
            ${(N=m.diketahui)!=null&&N.length?`<p><strong class="text-ink">Diketahui:</strong> ${m.diketahui.map(h).join("; ")}</p>`:""}
            <p><strong class="text-ink">Strategi:</strong> ${h(m.strategi)}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs leading-relaxed">${m.langkahPenyelesaian.map(H=>`<li>${h(H)}</li>`).join("")}</ol>
            <p class="pt-2 px-3 py-2 rounded-lg status-ok font-semibold font-mono text-xs">Jawaban Akhir: ${h(m.jawabanAkhir)}</p>
          </div>
        </details>
      </article>`}).join("")}
  `;const L=(ze=e.praktikum)!=null&&ze.labFile?We(e.praktikum.labFile):null,j=y("praktikum");j&&e.praktikum&&(j.innerHTML=`
      <div class="space-y-1">
        <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
        <p class="text-sm text-muted">${h(e.praktikum.petunjuk)}</p>
      </div>
      ${L?`<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="font-semibold text-sm">${h(e.praktikum.judulLab||"Laboratorium Virtual Terkait")}</p>
                <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
              </div>
              <div class="flex gap-2">
                <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
                <a data-role="lab-link" href="${h(L)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
              </div>
              <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
                <iframe data-role="inline-lab-frame" title="${h(e.praktikum.judulLab||"Simulasi Laboratorium Virtual")}" sandbox="${ea}" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
              </div>
            </div>`:""}
      <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
        <table class="w-full text-left text-xs">
          <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
            <tr>${e.praktikum.tabelLkpd.kolom.map(m=>`<th class="p-3">${h(m)}</th>`).join("")}</tr>
          </thead>
          <tbody class="divide-y divide-hairline">
            ${e.praktikum.tabelLkpd.baris.map((m,$)=>`
              <tr>
                <td class="p-3 font-medium text-ink">${h(m.label)}${m.sublabel?`<div class="text-[11px] text-muted">${h(m.sublabel)}</div>`:""}</td>
                ${Array.from({length:m.jumlahInput},(N,H)=>`<td class="p-2"><input type="text" id="lkpd-obs-r${$+1}-c${H+1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="space-y-4">
        ${e.praktikum.esaiAnalisis.map(m=>`
          <div class="space-y-1.5">
            <label for="${h(m.id)}" class="block text-sm font-semibold">${h(m.pertanyaan)}</label>
            <textarea id="${h(m.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${h(m.placeholder)}"></textarea>
          </div>`).join("")}
      </div>
    `);const C=y("latihan");C.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">${r?"Latihan Soal Mandiri":`Latihan Soal Uraian (${e.latihanMandiri.length} Soal)`}</h2>
      <p class="text-sm text-muted">
        ${r?"Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.":"Untuk soal perhitungan, kamu cukup menghitung di kertas lalu menuliskan <strong>Diketahui</strong>, <strong>Rumus yang Dipakai</strong>, dan <strong>Hasil Akhir</strong> agar analisis AI tepat dan adil."}
      </p>
    </div>
    ${e.latihanMandiri.map((m,$)=>m.tipe==="hitungan"?`
          <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3" data-calc-group="${h(m.id)}">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-mono tabular-nums text-accent font-semibold">Uraian ${$+1} · Hitungan Terstruktur</span>
              <span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-muted">${h(m.kategori)}</span>
            </div>
            <p class="text-[15px] leading-relaxed font-medium text-ink">${h(m.soal)}</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div class="space-y-1">
                <label for="${h(m.id)}-diketahui" class="block font-mono text-[11px] font-semibold text-muted">1. Diketahui</label>
                <input id="${h(m.id)}-diketahui" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: m = 11 g, Mr = 44" />
              </div>
              <div class="space-y-1">
                <label for="${h(m.id)}-rumus" class="block font-mono text-[11px] font-semibold text-muted">2. Rumus / Konsep</label>
                <input id="${h(m.id)}-rumus" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: n = m / Mr" />
              </div>
              <div class="space-y-1">
                <label for="${h(m.id)}-hasil" class="block font-mono text-[11px] font-semibold text-muted">3. Hasil Akhir &amp; Satuan</label>
                <input id="${h(m.id)}-hasil" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: 0,25 mol" />
              </div>
            </div>
          </div>`:`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-mono tabular-nums text-accent font-semibold">${r?`Latihan ${$+1}`:`Uraian ${$+1} · Konsep`}</span>
            <span class="text-muted">${h(m.kategori)}</span>
          </div>
          <label for="${h(m.id)}" class="block text-[15px] leading-relaxed">${h(m.soal)}</label>
          <textarea id="${h(m.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan penjelasan dan alasan ilmiah Anda..."></textarea>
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
          <p class="text-[15px] font-medium"><span class="font-mono tabular-nums text-accent mr-2">${$+1}.</span>${h(m.q)}</p>
          <div class="grid grid-cols-1 gap-2">
            ${m.options.map((N,H)=>`
              <button type="button" data-quiz-opt="${$}-${H}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65+H)}.</span>${h(N)}
              </button>`).join("")}
          </div>
        </div>`).join("")}
    </div>
  `,R=`
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${e.refleksi.map(m=>`
        <div class="space-y-1">
          <label for="${h(m.id)}" class="block text-sm font-medium">${h(m.pertanyaan)}</label>
          <textarea id="${h(m.id)}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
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
  `,z=y("evaluasi");if(r)z.innerHTML=`${B}${R}${O}`;else{z.innerHTML=B;const m=y("refleksi-kirim");m.innerHTML=`${R}${O}`}const P=()=>{e.evaluasi.forEach((N,H)=>{const I=f[H];t.querySelectorAll(`[data-quiz-opt^="${H}-"]`).forEach(Z=>{const se=Z,W=I!==null&&se.dataset.quizOpt===`${H}-${I}`;se.className=W?"text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold":"text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent"})});const m=f.filter(N=>N!==null).length,$=t.querySelector('[data-role="quiz-progress"]');$&&($.textContent=`Terjawab: ${m} / ${e.evaluasi.length}`)},J=()=>{try{localStorage.setItem(c,JSON.stringify(f))}catch{}},_=()=>{try{const m=localStorage.getItem(c);if(!m)return;const $=JSON.parse(m);if(!Array.isArray($))return;e.evaluasi.forEach((N,H)=>{const I=$[H];typeof I=="number"&&Number.isInteger(I)&&I>=0&&I<N.options.length&&(f[H]=I)})}catch{}},V=()=>{try{localStorage.removeItem(c)}catch{}};xt(e.id),_(),P();const ne=m=>{const $=t.querySelector('[data-role="ref-drawer"]');$&&$.classList.toggle("hidden",!m)},oe=()=>{t.querySelectorAll("[data-stage-panel]").forEach((N,H)=>{N.classList.toggle("hidden",H!==i)}),t.querySelectorAll("[data-stage-btn]").forEach((N,H)=>{N.className=H===i?"shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),t.querySelector('[data-role="stage-indicator"]').textContent=`Tahap ${i+1} / ${n.length}`;const m=t.querySelector('[data-nav="prev"]'),$=t.querySelector('[data-nav="next"]');m&&(m.disabled=i===0),$&&($.disabled=i===n.length-1)};t.addEventListener("input",()=>mt(e.id)),t.addEventListener("click",async m=>{var qe,Re,Oe,Je,Ie,De;const $=m.target;if($.closest('[data-action="start-learning"]')){x=!0,(qe=t.querySelector('[data-role="opening-cover"]'))==null||qe.classList.add("hidden"),(Re=t.querySelector('[data-role="reader-shell"]'))==null||Re.classList.remove("hidden"),oe(),(Oe=window.scrollTo)==null||Oe.call(window,{top:0,behavior:"smooth"});return}if($.closest('[data-action="show-cover"]')){x=!1,(Je=t.querySelector('[data-role="opening-cover"]'))==null||Je.classList.remove("hidden"),(Ie=t.querySelector('[data-role="reader-shell"]'))==null||Ie.classList.add("hidden"),(De=window.scrollTo)==null||De.call(window,{top:0,behavior:"smooth"});return}if($.closest('[data-action="toggle-theme"]')||$.closest("#theme-toggle")){const T=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",T?"dark":"light")}catch{}return}if($.closest('[data-role="open-ref"]')){ne(!0);return}if($.closest('[data-role="close-ref"]')||$.closest('[data-role="ref-backdrop"]')){ne(!1);return}const N=$.closest("[data-drawer-jump]");if((N==null?void 0:N.dataset.drawerJump)!==void 0){const T=s("konsep");T>=0&&(i=T,l=Math.max(0,Math.min(e.langkahKonsep.length-1,Number(N.dataset.drawerJump))),S(),oe()),ne(!1);return}const H=$.closest("[data-map-node]");if(H!=null&&H.dataset.mapNode&&e.petaKonsep){u=H.dataset.mapNode;const T=t.querySelector('[data-role="concept-map-slot"]');T&&(T.innerHTML=Ze(e.petaKonsep,u));return}const I=$.closest("[data-jump-concept]");if((I==null?void 0:I.dataset.jumpConcept)!==void 0){const T=s("konsep");T>=0&&(i=T,l=Math.max(0,Math.min(e.langkahKonsep.length-1,Number(I.dataset.jumpConcept))),S(),oe());return}const Z=$.closest("[data-stage-btn]");if(Z){i=Number(Z.dataset.stageBtn),oe();return}const se=$.closest("[data-concept-btn]");if(se){l=Number(se.dataset.conceptBtn),S();return}const W=$.closest("[data-concept-nav]");if(W){W.dataset.conceptNav==="prev"&&l>0&&l--,W.dataset.conceptNav==="next"&&l<e.langkahKonsep.length-1&&l++,S();return}const le=$.closest("[data-nav]");if(le){le.dataset.nav==="prev"&&i>0&&i--,le.dataset.nav==="next"&&i<n.length-1&&i++,oe();return}if($.closest('[data-role="toggle-lab"]')&&L){const T=t.querySelector('[data-role="inline-lab-wrap"]'),K=t.querySelector('[data-role="inline-lab-frame"]'),X=T.classList.contains("hidden");T.classList.toggle("hidden",!X),X&&!K.src&&(K.src=L);return}const ee=$.closest("[data-quiz-opt]");if(ee){const[T,K]=String(ee.dataset.quizOpt).split("-").map(Number);f[T]=K,J(),P();return}const te=$.closest("#pk-check");if(te){if(te.disabled)return;const T=t.querySelector("#portal-submission-status"),K=t.querySelector("#pk-class-code").value.trim(),X=t.querySelector("#pk-student-name").value.trim(),U=t.querySelector('[data-role="verified-fields"]'),Y=t.querySelector("#btn-submit-db");if(!K||!X){p=null,U==null||U.classList.add("hidden"),Y.disabled=!0,T.textContent="Isi kode kelas dan nama lengkap terlebih dahulu.";return}te.disabled=!0,T.textContent="Memeriksa kode kelas dan nama...";try{const q=await ht(e.id,K,X);if(!q.success)throw new Error(String(q.message||"Verifikasi gagal."));const Ke=q.due?new Date(String(q.due)).getTime():NaN,at=Number.isFinite(Ke)&&Date.now()>Ke&&!q.allowLate;if(!q.stored&&(q.open===!1||at)){p=null,U==null||U.classList.add("hidden"),Y.disabled=!0,T.textContent="Pengumpulan ditutup atau tenggat telah berakhir. Hubungi guru.";return}p={assignmentId:String(q.assignmentId||""),classCode:K.toUpperCase(),studentAccessCode:String(q.studentAccessCode||K.toUpperCase()),name:String(q.name||X),className:String(q.className||""),nis:String(q.nis||""),revision:Number(q.revision||0)},t.querySelector("#student-name").value=p.name,t.querySelector("#student-class").value=p.className,t.querySelector("#student-nis").value=p.nis,U==null||U.classList.remove("hidden"),Y.disabled=!!q.stored,T.textContent=q.stored?`Jawaban atas nama ${p.name} sudah final (${q.submissionId}).`:`Terverifikasi: ${p.name} (${p.className}). Siap mengumpulkan.`}catch(q){p=null,U==null||U.classList.add("hidden"),Y.disabled=!0,T.textContent=q instanceof Error?q.message:"Verifikasi gagal."}finally{te.disabled=!1}return}const ie=$.closest("#btn-submit-db");if(ie&&p&&!ie.disabled){const T=t.querySelector("#portal-submission-status");ie.disabled=!0;try{const K=bt(e.id,e.meta.judul,f,e.evaluasi,p),X=`${p.assignmentId}|${p.name.toLowerCase()}|${p.studentAccessCode}|${p.revision}`,U={...K,assignmentId:p.assignmentId,classCode:p.classCode,studentName:p.name,studentAccessCode:p.studentAccessCode,assignmentRevision:p.revision,submissionId:await _e(X),receiptToken:await _e("receipt|"+X),submittedAt:new Date().toISOString()};T.textContent="Mengirim jawaban final...";const Y=await yt(U);if(!Y.success||!Y.stored)throw new Error(Y.message||"Server menolak kiriman.");ft(e.id),V(),T.textContent=`Tersimpan dan dikunci. Bukti: ${Y.submissionId}`}catch(K){ie.disabled=!1,T.textContent=K instanceof Error?K.message:"Pengiriman gagal."}}}),oe()}const ra="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function Q(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Xe(e,t){e.innerHTML=`
    <div class="max-w-2xl mx-auto p-10 space-y-4">
      <h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1>
      <p class="text-sm text-muted leading-relaxed">${Q(t)}</p>
      <div class="flex flex-wrap gap-2">
        <button type="button" data-action="retry-material" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold">Coba Muat Ulang</button>
        <a href="./index.html" class="inline-block px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium hover:border-accent">Kembali ke Alur Belajar</a>
      </div>
    </div>
  `;const r=e.querySelector('[data-action="retry-material"]');r&&r.addEventListener("click",()=>window.location.reload())}async function Ye(e,t,r){var a;try{const[o,n]=await Promise.all([nt(),st()]);if(!o.length)return;const s=(n==null?void 0:n.hidden)||{},x=Array.isArray(n==null?void 0:n.learningOrder)&&n.learningOrder.length>0?new Set(n.learningOrder):null,i=o.filter(w=>!(s[w.id]||w.mediaId&&s[w.mediaId]||x&&!x.has(w.id)&&!(w.mediaId&&x.has(w.mediaId)))),l=ot(i,n),{current:u,prev:d,next:c}=lt(l,e);if(!u)return;const f=Q(u.chapter.name.split(":")[0]||u.chapter.name),p=`${Q(u.gradeLabel)} · ${f} · Materi ${u.stepInChapter} dari ${u.totalInChapter}`;if(t==="json"){const w=r.querySelector("header > div");if(w){const g=document.createElement("p");g.dataset.role="curriculum-breadcrumb",g.className="font-mono tabular-nums text-[11px] text-muted truncate mt-0.5",g.textContent=p,(a=w.querySelector(".min-w-0"))==null||a.appendChild(g)}const v=r.querySelector("main");if(v){const g=document.createElement("nav");g.dataset.role="adjacent-materials",g.setAttribute("aria-label","Navigasi urutan materi"),g.className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch",g.innerHTML=`
          ${d?`<a href="${Q(ce(d))}" class="p-3.5 rounded-xl border border-hairline bg-surface hover:border-accent transition-colors text-left space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">← Materi Sebelumnya</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${Q(d.title??"")}</span>
                 </a>`:'<div class="hidden sm:block"></div>'}
          <a href="./index.html" class="px-4 py-3 rounded-xl border border-hairline bg-subtle/60 hover:border-accent transition-colors flex items-center justify-center text-xs font-mono font-semibold text-accent">
            Lihat Alur Belajar
          </a>
          ${c?`<a href="${Q(ce(c))}" class="p-3.5 rounded-xl border border-accent/40 bg-surface hover:border-accent transition-colors text-left sm:text-right space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-accent">Materi Selanjutnya →</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${Q(c.title??"")}</span>
                 </a>`:`<div class="p-3.5 rounded-xl border border-hairline bg-subtle/40 text-left sm:text-right flex flex-col justify-center">
                   <span class="font-mono text-[10px] uppercase tracking-wider text-muted">Akhir Jalur</span>
                   <span class="text-xs text-muted">Semua materi berurutan selesai.</span>
                 </div>`}
        `,v.appendChild(g)}return}const b=r.querySelector('[data-role="legacy-breadcrumb"]');b&&(b.textContent=p);const y=document.createElement("div");y.dataset.role="adjacent-materials",y.className="border-t border-hairline bg-surface px-4 py-2 flex items-center justify-between gap-3 text-xs",y.innerHTML=`
      ${d?`<a href="${Q(ce(d))}" class="text-muted hover:text-accent truncate max-w-[40%]">← ${Q(d.title??"")}</a>`:'<span class="text-muted">Awal Alur</span>'}
      <a href="./index.html" class="font-mono text-accent font-semibold shrink-0">Alur Belajar</a>
      ${c?`<a href="${Q(ce(c))}" class="text-accent font-medium hover:underline truncate max-w-[40%]">${Q(c.title??"")} →</a>`:'<span class="text-muted">Akhir Alur</span>'}
    `,r.appendChild(y);const M=r.querySelector("#legacy-frame");M&&(M.className="w-full h-[calc(100vh-84px)] border-0 bg-white")}catch{}}try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}const ae=document.getElementById("reader-app"),$e=new URLSearchParams(window.location.search),ye=$e.get("id")||"",na=$e.get("file")||"",sa=$e.get("title")||"";ae.innerHTML='<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>';rt({id:ye,file:na,title:sa}).then(e=>{if(!e.success){Xe(ae,e.message);return}if(e.format==="json"){if(document.title=`${e.content.meta.judul} · PortalKimia`,aa(e.content,ae),e.source==="fallback"){const r=ae.querySelector("main");if(r){const a=document.createElement("div");a.dataset.role="fallback-notice",a.className="mb-6 px-4 py-2.5 rounded-xl border border-amberlab/40 bg-subtle text-xs text-ink leading-relaxed",a.textContent="Server Google sedang lambat/terputus — menampilkan salinan cadangan materi. Pengumpulan tugas ke guru tetap membutuhkan koneksi ke script.google.com.",r.insertBefore(a,r.firstChild)}}Ye({id:ye,mediaId:e.content.id,title:e.content.meta.judul},"json",ae);return}document.title=`${e.title} · PortalKimia (Edisi Klasik)`,ae.innerHTML=`
      <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-3 min-w-0">
          <a href="./index.html" class="text-accent font-medium hover:underline shrink-0">← Alur Belajar</a>
          <span data-role="legacy-breadcrumb" class="font-mono text-[11px] text-muted truncate"></span>
        </div>
        <span class="font-mono text-muted shrink-0">Mode Edisi Klasik</span>
      </div>
      <iframe id="legacy-frame" sandbox="${ra}" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
    `;const t=document.getElementById("legacy-frame");t.srcdoc=ct(e.html),Ye({id:ye,title:e.title},"legacy",ae)}).catch(e=>{Xe(ae,e instanceof Error?e.message:"Terjadi kesalahan saat memuat materi.")});
