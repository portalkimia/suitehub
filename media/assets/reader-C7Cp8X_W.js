import{L as Ee,G as Te,b as vt,a as yt,f as kt}from"./gasApi-L8l_QVyn.js";import{b as $t,f as wt,a as fe}from"./curriculum-DJbpXRiF.js";const Mt=/(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;function bt(t){const e=String(t||"").trim();if(!e||/^javascript:/i.test(e)||/^data:/i.test(e))return null;const a=e.match(Mt);if(a&&a[1])return Ee+a[1];const n=e.replace(new RegExp(`^(${St(Ee)})+`,"i"),"").replace(/^\.?\//,"");return/^https?:\/\//i.test(n)?n:/^[A-Za-z0-9_-]+\.html$/i.test(n)?Ee+n:null}function Ct(t){return String(t||"").replace(/href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,(e,a,n)=>{const o=bt(n);return o?`href=${a}${o}${a}`:e})}function St(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const je="pk_draft_fields_",ft=2e4,Et=12e3;function Lt(){const t=new Uint8Array(24);return crypto.getRandomValues(t),Array.from(t,e=>e.toString(16).padStart(2,"0")).join("")}function X(t){const e=document.getElementById(t);return((e==null?void 0:e.value)||"").trim()}function ge(t){const e=document.createElement("div");return e.innerHTML=String(t||""),(e.textContent||"").trim()}function Ht(t){try{const e={};document.querySelectorAll("input[id], textarea[id], select[id]").forEach(a=>{const n=a;/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(n.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(n.id)||n.value&&(e[n.id]=n.value)}),localStorage.setItem(je+t,JSON.stringify(e))}catch{}}function At(t){try{const e=localStorage.getItem(je+t);if(!e)return;const a=JSON.parse(e);Object.entries(a).forEach(([n,o])=>{const l=document.getElementById(n);l&&!l.value&&typeof o=="string"&&(l.value=o)})}catch{}}function Bt(t){try{localStorage.removeItem(je+t)}catch{}}function Nt(t,e,a,n,o,l){const r={nama:X("student-name")||X("pk-student-name")||(o==null?void 0:o.name)||"",kelas:X("student-class")||(o==null?void 0:o.className)||X("pk-class-code")||"",nis:X("student-nis")||X("student-no")||(o==null?void 0:o.nis)||"",tanggal:X("student-date")};if(!r.nama||!r.kelas)throw new Error("Isi nama lengkap dan kelas sebelum mengirim.");const i={kuis:[],esai:{},lks:{},refleksi:{},isianLain:{}};let s=0;n.forEach((p,x)=>{const m=a[x]??null,b=m!==null&&m===p.answer;b&&s++,i.kuis.push({nomor:x+1,pertanyaan:ge(p.q),pilihan:m,jawaban:m===null?"":ge(p.options[m]||""),benar:b})}),document.querySelectorAll("input[id], textarea[id], select[id]").forEach(p=>{const x=p;if(/^(password|file|hidden|button|submit|reset)$/i.test(x.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(x.id))return;const m=x.id.replace(/^mob-/,""),b=/^(checkbox|radio)$/.test(x.type)?x.checked?x.value:"":x.value,g=/essay|esai/i.test(m)?i.esai:/^(obs-|lks-|lkpd-)/.test(m)?i.lks:/reflec|refleksi|^ref-/.test(m)?i.refleksi:i.isianLain;(!(m in g)||b!=="")&&(g[m]=b)});const d=new Map((l||[]).map(p=>[p.id,p]));document.querySelectorAll("[data-calc-group]").forEach(p=>{const x=p.getAttribute("data-calc-group")||"";if(!x)return;const m=X(`${x}-diketahui`),b=X(`${x}-rumus`),g=X(`${x}-hasil`),y=d.has(x)?`Soal: ${ge(d.get(x).soal)}
`:"";m||b||g?i.esai[x]=[`${y}Diketahui: ${m||"-"}`,`Rumus/Konsep: ${b||"-"}`,`Hasil Akhir: ${g||"-"}`].join(`
`):y?i.esai[x]=`${y}Diketahui: -
Rumus/Konsep: -
Hasil Akhir: -`:x in i.esai||(i.esai[x]=""),d.has(x)&&(delete i.isianLain[`${x}-diketahui`],delete i.isianLain[`${x}-rumus`],delete i.isianLain[`${x}-hasil`])}),Array.isArray(l)&&l.length>0&&l.forEach(p=>{if(document.querySelector(`[data-calc-group="${p.id}"]`))return;const x=X(p.id);i.esai[p.id]=`Soal: ${ge(p.soal)}
Jawaban: ${x||"-"}`,delete i.isianLain[p.id]});const c=n.length?Math.round(s/n.length*100):0,u=[e,`${r.nama} | ${r.kelas}`,`Nilai kuis: ${c}`,...["esai","lks","isianLain","refleksi"].map(p=>`${p.toUpperCase()}
`+Object.entries(i[p]).map(([x,m])=>`${x}: ${m}`).join(`
`))].join(`

`);return{schemaVersion:3,mediaVersion:"submission-v3-final",mediaId:t,materi:e,siswa:r,nilai:{skorKuis:c,benar:s,total:n.length},jawaban:i,laporanTeks:u}}async function rt(t){const e=new TextEncoder().encode(t),a=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(a),n=>n.toString(16).padStart(2,"0")).join("").slice(0,48)}async function Ft(t,e,a){const n=e.trim().toUpperCase(),o=await fetch(Te,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(ft),body:JSON.stringify({action:"studentAccess",mediaId:t,classCode:n,studentAccessCode:n,studentName:a})});if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.json()}function Tt(t,e){return new Promise((a,n)=>{const o="pkReceipt_"+Lt(),l=window,r=document.createElement("script"),i=()=>{clearTimeout(s),r.remove(),delete l[o]},s=setTimeout(()=>{i(),n(new Error("Konfirmasi server belum diterima."))},Et);l[o]=d=>{i(),a(d)},r.onerror=()=>{i(),n(new Error("Konfirmasi server belum dapat diakses."))},r.src=`${Te}?action=submissionStatus&submissionId=${encodeURIComponent(t)}&receiptToken=${encodeURIComponent(e)}&callback=${o}`,document.head.appendChild(r)})}async function jt(t){let e;try{e=await fetch(Te,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(ft),body:JSON.stringify(t)})}catch(a){try{const n=await Tt(t.submissionId,t.receiptToken);if((n==null?void 0:n.success)===!0&&n.stored===!0&&n.submissionId===t.submissionId)return{success:!0,stored:!0,submissionId:n.submissionId}}catch{}throw a}if(!e.ok)throw new Error(`HTTP ${e.status}`);return e.json()}function le(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ot(t){const e=t.trim();return e&&(/^(https?:\/\/|data:image\/|\.{0,2}\/)/i.test(e)||!/^[a-z][a-z0-9+.-]*:/i.test(e))?le(e):""}function st(t){const e=Number(t);return Number.isFinite(e)?Math.min(100,Math.max(0,e)):50}function Pt(t,e){const a=Ot(String(t.src||"")),n=String(t.alt||"Ilustrasi fenomena kimia"),o=le(n),l=t.credit?String(t.credit):"",r=Array.isArray(t.hotspots)?t.hotspots:[];e.innerHTML=`
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${a}" alt="${o}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${r.map((d,c)=>`
          <button type="button" data-hotspot="${le(String(d.id))}"
            style="left:${st(d.x)}%;top:${st(d.y)}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${le(String(d.label))}">${c+1}</button>`).join("")}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${r.length?`Klik nomor 1–${r.length} pada gambar untuk melihat penjelasan molekulernya.`:o}
      </div>
      ${l?`<p class="text-[11px] font-mono text-muted">${le(l)}</p>`:""}
    </div>
  `;const i=e.querySelector('[data-role="hotspot-panel"]'),s=d=>{const c=d.target.closest("button[data-hotspot]");if(!c)return;const u=r.find(p=>String(p.id)===c.dataset.hotspot);u&&(i.innerHTML=`<strong class="text-ink font-semibold">${le(String(u.label))}:</strong> ${le(String(u.penjelasan))}`)};return e.addEventListener("click",s),()=>e.removeEventListener("click",s)}function It(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function qt(t,e){const a=String(t.labelSolvent||"Pelarut (H₂O)"),n=String(t.labelSolute||"Zat Terlarut"),o=Number(t.maxSolute??24),l=Number.isFinite(o)&&o>=0?Math.round(o):24,r=Number(t.defaultSolute??8);let i=Number.isFinite(r)?Math.min(l,Math.max(0,Math.round(r))):0;const s=()=>{const u=[];for(let m=0;m<28;m++){const b=24+m*53%352,g=24+m*37%152;u.push(`<circle cx="${b}" cy="${g}" r="5" fill="#94A3B8" opacity="0.65" />`)}for(let m=0;m<i;m++){const b=30+(m*67+19)%340,g=28+(m*43+13)%144;u.push(`<circle cx="${b}" cy="${g}" r="6.5" fill="var(--accent-primary)" />`)}const p=e.querySelector('[data-role="scene"]'),x=e.querySelector('[data-role="readout"]');p.innerHTML=u.join(""),x.textContent=`Jumlah ${n}: ${i} partikel · Rasio terhadap ${a}: ${(i/28).toFixed(2)}`};e.innerHTML=`
    <div class="space-y-3">
      <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${It(n)}</label>
        <input type="range" min="0" max="${l}" value="${i}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const d=e.querySelector('input[type="range"]'),c=()=>{i=Number(d.value),s()};return d.addEventListener("input",c),s(),()=>d.removeEventListener("input",c)}const he=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"],zt=["K","L","M","N"],Rt=[{z:3,sym:"Li"},{z:11,sym:"Na"},{z:15,sym:"P"},{z:17,sym:"Cl"},{z:19,sym:"K"},{z:20,sym:"Ca"}],Kt={3:{color:"#DC2626",label:"Merah karmin",wavelength:"~671 nm",spectrumPct:86},5:{color:"#16A34A",label:"Hijau terang",wavelength:"~546 nm",spectrumPct:48},11:{color:"#EAB308",label:"Kuning keemasan",wavelength:"~589 nm",spectrumPct:62},19:{color:"#7C3AED",label:"Ungu pucat",wavelength:"~404 / 766 nm",spectrumPct:14},20:{color:"#EA580C",label:"Merah bata",wavelength:"~622 nm",spectrumPct:74}};function Dt(t){const e=[2,8,8,2],a=[];let n=t;for(let o=0;o<e.length&&n>0;o++){const l=Math.min(n,e[o]);a.push(l),n-=l}return a}function Jt(t,e){const a=Number(t.defaultZ??11);let n=Number.isFinite(a)?Math.min(20,Math.max(1,Math.round(a))):11;const o=!!t.showFlameTest,l=t.showExcitation!==!1;let r=!1,i=null;const s=()=>{const p=Dt(n),x=e.querySelector('[data-role="bohr-svg"]'),m=p.length-1,b=Kt[n],g=p.map((h,v)=>{const w=34+v*23,C=`<text x="140" y="${130-w+10}" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">${zt[v]}</text>`,H=v%2===0?"pk-orbit":"pk-orbit-rev",S=Array.from({length:h},(A,E)=>{const L=2*Math.PI*E/h-Math.PI/2,q=r&&v===m&&E===0,K=q?Math.min(120,w+18):w,F=140+K*Math.cos(L),T=130+K*Math.sin(L),O=q?(b==null?void 0:b.color)||"var(--accent-amber)":"var(--accent-primary)";return`<circle cx="${F}" cy="${T}" r="${q?5.5:4.5}" fill="${O}" />`}).join("");return`<circle cx="140" cy="130" r="${w}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="${v===m?"none":"3 2"}" />${C}<g class="${H}" style="animation-duration:${14+v*7}s">${S}</g>`}).join(""),y=r?`<g class="pk-photon">
           <path d="M 162 42 Q 170 30 178 42 T 194 42 T 210 42" fill="none" stroke="${(b==null?void 0:b.color)||"#D97706"}" stroke-width="2.5" />
           <text x="190" y="24" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${(b==null?void 0:b.color)||"#D97706"}">foton h·ν</text>
         </g>`:"";x.innerHTML=`
      ${g}
      ${y}
      <circle cx="140" cy="130" r="15" fill="var(--accent-amber)" />
      <text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11.5" font-family="JetBrains Mono" font-weight="700">${he[n]||"X"}</text>
    `,e.querySelectorAll("[data-quick-z]").forEach(h=>{const v=h;v.className=Number(v.dataset.quickZ)===n?"px-2.5 py-0.5 rounded border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-0.5 rounded border border-hairline bg-surface text-muted font-mono text-[11px] hover:text-ink"});const $=e.querySelector('[data-role="bohr-info"]');if($.textContent=`Z = ${n} (${he[n]||"Unsur"}) · Kulit (K,L,M,N): ${p.join(", ")} · Elektron valensi: ${p[p.length-1]}`,o){const h=e.querySelector('[data-role="flame-bar"]'),v=e.querySelector('[data-role="flame-swatch"]'),w=e.querySelector('[data-role="flame-text"]'),C=e.querySelector('[data-role="spectrum-line"]');b?(h.classList.remove("opacity-70"),v.style.backgroundColor=b.color,w.textContent=`Uji nyala ${he[n]}: ${b.label} (${b.wavelength})`,C.style.left=`${b.spectrumPct}%`,C.style.backgroundColor=b.color,C.classList.remove("hidden")):(h.classList.add("opacity-70"),v.style.backgroundColor="var(--border-hairline)",w.textContent=`Uji nyala ${he[n]}: Tidak memancarkan warna dominan di spektrum tampak`,C.classList.add("hidden"))}};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1" role="group" aria-label="Pilih unsur cepat">
          ${Rt.map(p=>`<button type="button" data-quick-z="${p.z}">${p.sym} (${p.z})</button>`).join("")}
        </div>
        ${l?'<button type="button" data-role="excite-btn" class="px-2.5 py-1 rounded-lg border border-amberlab/50 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle transition-colors">Berikan Energi (Eksitasi)</button>':""}
      </div>
      <svg data-role="bohr-svg" viewBox="0 0 280 260" class="w-full max-w-[310px] mx-auto block rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Nomor Atom (Z)</span>
        <input type="range" min="1" max="20" value="${n}" class="flex-1 pk-range" />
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
  `;const d=e.querySelector('input[type="range"]'),c=()=>{n=Number(d.value),s()},u=p=>{const x=p.target,m=x.closest("[data-quick-z]");if(m!=null&&m.dataset.quickZ){n=Number(m.dataset.quickZ),d.value=String(n),s();return}x.closest('[data-role="excite-btn"]')&&(r=!0,s(),i&&clearTimeout(i),i=setTimeout(()=>{r=!1,s()},1150))};return d.addEventListener("input",c),e.addEventListener("click",u),s(),()=>{i&&clearTimeout(i),d.removeEventListener("input",c),e.removeEventListener("click",u)}}const Le={linear:{label:"Linear (AX₂)",angle:"180°",example:"CO₂",bonds:[[70,100],[210,100]]},trigonal:{label:"Trigonal Planar (AX₃)",angle:"120°",example:"BF₃",bonds:[[140,35],[80,145],[200,145]]},tetrahedral:{label:"Tetrahedral (AX₄)",angle:"109,5°",example:"CH₄",bonds:[[140,35],[75,140],[205,140],[140,165]]},bent:{label:"Bengkok / V (AX₂E₂)",angle:"104,5°",example:"H₂O",bonds:[[85,145],[195,145]]}};function Ut(t,e){const a=String(t.defaultShape||"tetrahedral");e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(Le).map(([l,r])=>`<button type="button" data-shape="${l}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${r.example}</button>`).join("")}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const n=l=>{const r=Le[l]||Le.tetrahedral,i=e.querySelector('[data-role="vsepr-svg"]');i.innerHTML=r.bonds.map(([s,d])=>`<line x1="140" y1="100" x2="${s}" y2="${d}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${s}" cy="${d}" r="12" fill="var(--accent-primary)" />`).join("")+'<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />',e.querySelector('[data-role="vsepr-info"]').textContent=`${r.label} · Sudut ikatan: ${r.angle} · Contoh: ${r.example}`},o=l=>{const r=l.target.closest("button[data-shape]");r!=null&&r.dataset.shape&&n(r.dataset.shape)};return e.addEventListener("click",o),n(a),()=>e.removeEventListener("click",o)}function _t(t,e){const a=Number(t.deltaH??-57.2),n=Number.isFinite(a)?a:-57.2,o=Number(t.ea??80),l=Number.isFinite(o)?o:80,r=Number(t.eaCatalyst??45),i=Number.isFinite(r)?r:45;let s=!1;const d=()=>{const p=n<0?96:n>0?146:122,x=n<0?152:n>0?94:122,m=Math.max(22,p-l*.72),b=Math.max(30,p-i*.72),g=s?b:m,y=n<0?"Reaksi Eksoterm":n>0?"Reaksi Endoterm":"Reaksi Isotermal (ΔH = 0)",$=e.querySelector('[data-role="energy-svg"]');$.innerHTML=`
      <!-- Axes -->
      <line x1="40" y1="18" x2="40" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="40" y1="178" x2="380" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <text x="16" y="102" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" transform="rotate(-90 16 102)" text-anchor="middle">Energi (H)</text>
      <text x="210" y="193" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" text-anchor="middle">Koordinat Reaksi →</text>

      <!-- Baseline reference for Reactant level -->
      <line x1="120" y1="${p}" x2="335" y2="${p}" stroke="var(--border-hairline)" stroke-width="1.2" stroke-dasharray="4 3" />

      <!-- ΔH vertical double arrow (shaded region hint) -->
      ${n!==0?`<line x1="322" y1="${p}" x2="322" y2="${x}" stroke="var(--accent-amber)" stroke-width="2" />
             <text x="328" y="${(p+x)/2+4}" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">ΔH = ${n}</text>`:`<text x="328" y="${p-6}" font-size="9.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔH = 0</text>`}

      <!-- Uncatalyzed solid curve (always shown for direct comparison) -->
      <path d="M 52 ${p} L 120 ${p} Q 200 ${m} 280 ${x} L 362 ${x}" fill="none" stroke="var(--accent-primary)" stroke-width="${s?2:3}" opacity="${s?"0.45":"1"}" />

      <!-- Catalyzed dashed curve -->
      ${s?`<path d="M 120 ${p} Q 200 ${b} 280 ${x}" fill="none" stroke="var(--accent-amber)" stroke-width="3" stroke-dasharray="6 3" />`:""}

      <!-- Eₐ vertical measurement arrow -->
      <line x1="200" y1="${p}" x2="200" y2="${g+14}" stroke="${s?"var(--accent-amber)":"var(--accent-primary)"}" stroke-width="1.5" stroke-dasharray="2 2" />
      <text x="200" y="${Math.max(15,g+8)}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="${s?"var(--accent-amber)":"var(--accent-primary)"}">Eₐ = ${s?i:l} kJ/mol</text>
      ${s?`<text x="200" y="${Math.max(14,m+6)}" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">tanpa katalis: ${l}</text>`:""}

      <text x="54" y="${p-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Reaktan</text>
      <text x="284" y="${x-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Produk</text>
    `,e.querySelector('[data-role="energy-info"]').textContent=`${y} · ΔH = ${n} kJ/mol · Lintasan: ${s?"dengan katalis (ΔH tetap!)":"tanpa katalis"}`};e.innerHTML=`
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 202" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="pk-range" /> Tambahkan katalis (menurunkan Eₐ tanpa mengubah ΔH)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const c=e.querySelector('input[type="checkbox"]'),u=()=>{s=c.checked,d()};return c.addEventListener("change",u),d(),()=>c.removeEventListener("change",u)}const Vt=[{id:"universal",label:"Universal"},{id:"kubis",label:"Kubis Ungu"},{id:"pp",label:"Fenolftalein"},{id:"lakmus",label:"Lakmus"}],Gt=[{label:"HCl 0,1M",ph:1},{label:"CH₃COOH",ph:3},{label:"Air Murni",ph:7},{label:"NH₃",ph:10.5},{label:"NaOH 0,1M",ph:13}];function Qt(t,e){return e==="pp"?t<8.3?{bg:"#F1F5F9",ink:"#1E293B",label:"Tak berwarna (< 8,3)"}:t<10?{bg:"#F472B6",ink:"#FFFFFF",label:"Merah muda transisi (8,3–10,0)"}:{bg:"#DB2777",ink:"#FFFFFF",label:"Merah keunguan (≥ 10,0)"}:e==="lakmus"?t<6.5?{bg:"#DC2626",ink:"#FFFFFF",label:"Merah (Asam)"}:t<=7.5?{bg:"#7C3AED",ink:"#FFFFFF",label:"Ungu (Netral)"}:{bg:"#2563EB",ink:"#FFFFFF",label:"Biru (Basa)"}:e==="kubis"?t<=2.5?{bg:"#BE123C",ink:"#FFFFFF",label:"Merah menyala"}:t<=4.5?{bg:"#DB2777",ink:"#FFFFFF",label:"Merah muda"}:t<=7.5?{bg:"#7E22CE",ink:"#FFFFFF",label:"Ungu antosianin"}:t<=9.5?{bg:"#0284C7",ink:"#FFFFFF",label:"Biru"}:t<=11.5?{bg:"#0D9488",ink:"#FFFFFF",label:"Hijau kebiruan"}:{bg:"#EAB308",ink:"#17191C",label:"Kuning kehijauan"}:t<=2?{bg:"#DC2626",ink:"#FFFFFF",label:"Asam kuat"}:t<=4?{bg:"#EA580C",ink:"#FFFFFF",label:"Asam sedang"}:t<=6?{bg:"#EAB308",ink:"#17191C",label:"Asam lemah"}:t<8?{bg:"#16A34A",ink:"#FFFFFF",label:"Netral"}:t<=10?{bg:"#0284C7",ink:"#FFFFFF",label:"Basa lemah"}:{bg:"#1E3A8A",ink:"#FFFFFF",label:"Basa kuat"}}function Zt(t,e){const a=Number(t.defaultPh??7);let n=Number.isFinite(a)?Math.min(14,Math.max(0,a)):7,o=t.defaultIndicator||"universal";const l=()=>{const d=Math.pow(10,-n),c=Math.pow(10,-(14-n)),u=n<7?"Asam":n>7?"Basa":"Netral",p=Qt(n,o),x=Math.max(4,Math.min(100,(14-n)/14*100)),m=Math.max(4,Math.min(100,n/14*100)),b=n/14*100;e.querySelectorAll("[data-ind]").forEach($=>{const h=$;h.className=h.dataset.ind===o?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted text-[11px] hover:text-ink"});const g=e.querySelector('[data-role="ph-stage"]');g.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-3 rounded-xl border border-hairline bg-surface">
        <div class="sm:col-span-5 flex flex-col items-center">
          <svg viewBox="0 0 150 132" class="w-full max-w-[160px]">
            <rect x="28" y="44" width="94" height="70" rx="8" fill="${p.bg}" opacity="0.92" />
            <path d="M 24 24 L 24 108 Q 24 116 32 116 L 118 116 Q 126 116 126 108 L 126 24" fill="none" stroke="var(--ink-secondary)" stroke-width="2.2" />
            <line x1="18" y1="24" x2="132" y2="24" stroke="var(--ink-secondary)" stroke-width="2" />
            <text x="75" y="76" text-anchor="middle" font-size="18" font-family="JetBrains Mono" font-weight="700" fill="${p.ink}">pH ${n.toFixed(1)}</text>
            <text x="75" y="94" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="${p.ink}">${u}</text>
          </svg>
          <span class="font-mono text-[10px] text-muted text-center">${p.label}</span>
        </div>
        <div class="sm:col-span-7 space-y-2.5 text-xs">
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[H⁺]</span>
              <span class="tabular-nums text-muted">${d.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#DC2626] transition-all" style="width:${x}%"></div>
            </div>
          </div>
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[OH⁻]</span>
              <span class="tabular-nums text-muted">${c.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#2563EB] transition-all" style="width:${m}%"></div>
            </div>
          </div>
          <div class="pt-1 flex flex-wrap gap-1">
            ${Gt.map($=>`<button type="button" data-ph-preset="${$.ph}" class="px-2 py-0.5 rounded border border-hairline bg-canvas text-[10px] font-mono text-ink hover:border-accent">${$.label}</button>`).join("")}
          </div>
        </div>
      </div>
    `;const y=e.querySelector('[data-role="ph-pointer"]');y.style.left=`calc(${b}% - 5px)`,e.querySelector('[data-role="ph-info"]').textContent=`[H⁺] = ${d.toExponential(2)} M · [OH⁻] = ${c.toExponential(2)} M · pOH = ${(14-n).toFixed(1)}`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih indikator">
        ${Vt.map(d=>`<button type="button" data-ind="${d.id}">${d.label}</button>`).join("")}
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
      <input type="range" min="0" max="14" step="0.5" value="${n}" class="w-full pk-range" />
      <p data-role="ph-info" class="font-mono tabular-nums text-xs text-muted text-center"></p>
    </div>
  `;const r=e.querySelector('input[type="range"]'),i=()=>{n=Number(r.value),l()},s=d=>{const c=d.target,u=c.closest("[data-ind]");if(u!=null&&u.dataset.ind){o=u.dataset.ind,l();return}const p=c.closest("[data-ph-preset]");(p==null?void 0:p.dataset.phPreset)!==void 0&&(n=Number(p.dataset.phPreset),r.value=String(n),l())};return r.addEventListener("input",i),e.addEventListener("click",s),l(),()=>{r.removeEventListener("input",i),e.removeEventListener("click",s)}}function Yt(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Wt(t,e){const a=String(t.reaction||"2 NO₂(g) ⇌ N₂O₄(g)"),n=Number(t.deltaH??-57.2),o=Number.isFinite(n)?n:-57.2;let l=300,r=1;const i=()=>{const p=o<0?(300-l)*.25:(l-300)*.25,x=(r-1)*10,m=Math.min(92,Math.max(8,Math.round(50+p+x))),b=100-m,g=44+(r-1)*12,y=Math.min(.88,Math.max(.12,b/100*.85*(.65+r*.12))),$=Math.max(1,Math.round(b/100*12)),h=Math.max(1,Math.round(m/100*6)),v=g+12,w=Math.max(36,152-v),C=Array.from({length:$},(K,F)=>{const T=34+F*37%162,O=v+F*23%Math.max(14,w-12)+6;return`<circle cx="${T}" cy="${O}" r="5.5" fill="#B45309" stroke="#fff" stroke-width="0.8" />`}).join(""),H=Array.from({length:h},(K,F)=>{const T=42+F*49%146,O=v+(F*31+10)%Math.max(14,w-14)+6;return`<g>
        <circle cx="${T-4.5}" cy="${O}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
        <circle cx="${T+4.5}" cy="${O}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
      </g>`}).join(""),S=m>=50?1:-1,A=S>0?"M 232 95 L 270 95 L 276 62 Q 305 80 335 84 L 388 84":"M 232 95 L 270 95 L 276 122 Q 305 104 335 98 L 388 98",E=S>0?"M 232 95 L 270 95 Q 305 88 335 84 L 388 84":"M 232 95 L 270 95 Q 305 97 335 98 L 388 98",L=Math.abs(m-50)<4?"Kesetimbangan awal":m>50?"Bergeser ke kanan (N₂O₄)":"Bergeser ke kiri (NO₂)",q=e.querySelector('[data-role="eq-stage"]');q.innerHTML=`
      <svg viewBox="0 0 400 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Sealed Syringe / Piston Chamber -->
        <text x="115" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SILINDER PISTON TERTUTUP</text>
        <!-- Handle rod -->
        <rect x="111" y="24" width="8" height="${g-24}" fill="#64748B" />
        <rect x="86" y="24" width="58" height="6" rx="2" fill="#475569" />
        <!-- Piston head -->
        <rect x="24" y="${g}" width="182" height="10" rx="2" fill="#334155" />
        <!-- Gas tint background -->
        <rect x="24" y="${g+10}" width="182" height="${154-(g+10)}" fill="#B45309" opacity="${y.toFixed(2)}" />
        <!-- Chamber glass walls -->
        <path d="M 22 36 L 22 156 L 208 156 L 208 36" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${C}
        ${H}
        <!-- Legend -->
        <circle cx="34" cy="172" r="4.5" fill="#B45309" />
        <text x="43" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">NO₂ (cokelat) ${b}%</text>
        <circle cx="132" cy="172" r="4" fill="#0F5C59" /><circle cx="139" cy="172" r="4" fill="#0F5C59" />
        <text x="148" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">N₂O₄ ${m}%</text>

        <!-- Rate vs Time Mini Graph -->
        <text x="310" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">KURVA LAJU REAKSI</text>
        <line x1="232" y1="36" x2="232" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
        <line x1="232" y1="144" x2="388" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
        <line x1="270" y1="38" x2="270" y2="144" stroke="var(--border-hairline)" stroke-width="1" stroke-dasharray="3 2" />
        <path d="${A}" fill="none" stroke="#0F5C59" stroke-width="2.2" />
        <path d="${E}" fill="none" stroke="#B45309" stroke-width="2" stroke-dasharray="4 2" />
        <text x="270" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">gangguan</text>
        <text x="352" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">setimbang baru</text>
        <text x="310" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${L}</text>
      </svg>
    `,e.querySelector('[data-role="bar-r"]').style.width=`${b}%`,e.querySelector('[data-role="bar-p"]').style.width=`${m}%`,e.querySelector('[data-role="eq-info"]').textContent=`T = ${l} K · P = ${r} atm · Reaktan ${b}% : Produk ${m}%`};e.innerHTML=`
    <div class="space-y-3">
      <p class="font-mono text-xs font-semibold text-ink">${Yt(a)} (ΔH = ${o} kJ/mol)</p>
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
  `;const s=e.querySelector('[data-role="temp"]'),d=e.querySelector('[data-role="press"]'),c=()=>{l=Number(s.value),i()},u=()=>{r=Number(d.value),i()};return s.addEventListener("input",c),d.addEventListener("input",u),i(),()=>{s.removeEventListener("input",c),d.removeEventListener("input",u)}}function ot(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Xt(t,e){const a=String(t.anode||"Zn"),n=String(t.cathode||"Cu"),o=Number(t.eCell??1.1),l=Number.isFinite(o)?o:1.1,r=ot(a),i=ot(n);return e.innerHTML=`
    <div class="space-y-3">
      <svg viewBox="0 0 380 180" class="w-full rounded-xl border border-hairline bg-surface">
        <rect x="30" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="240" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="65" y="40" width="22" height="95" rx="3" fill="var(--ink-secondary)" />
        <rect x="293" y="40" width="22" height="95" rx="3" fill="var(--accent-amber)" />
        <path d="M 76 40 L 76 20 L 304 20 L 304 40" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" />
        <path d="M 115 95 L 115 55 L 265 55 L 265 95" fill="none" stroke="#64748B" stroke-width="10" stroke-linecap="round" />
        <text x="190" y="15" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-primary)">e⁻ → (${l.toFixed(2)} V)</text>
        <text x="76" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Anoda (−): ${r}</text>
        <text x="304" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Katoda (+): ${i}</text>
      </svg>
      <p class="font-mono tabular-nums text-xs text-muted text-center">Oksidasi di anoda (${r}) · Reduksi di katoda (${i}) · E°sel = +${l.toFixed(2)} V</p>
    </div>
  `,()=>{}}const ve=[{id:"h2o",formula:"H₂O",name:"Air",mr:18,phase:"liquid",defaultMass:18,maxMass:72,step:4.5,atomSvg:()=>`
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
      <text x="0" y="3" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#0F5C59">Glc</text>`}];function He(t){if(t===0)return"0";const e=Math.floor(Math.log10(Math.abs(t))),a=t/Math.pow(10,e),n={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"},o=String(e).split("").map(l=>n[l]||l).join("");return`${a.toFixed(2).replace(".",",")} × 10${o}`}function ea(t,e){const a=String(t.defaultSubstance||"co2");let n=ve.find(d=>d.id===a)||ve[1],o=Number.isFinite(Number(t.defaultMass))?Number(t.defaultMass):n.defaultMass;const l=()=>{const d=o/n.mr,c=d*602e21,u=d*22.4,p=Math.min(12,Math.max(1,Math.round(d*3))),x=n.phase==="gas",m=x?Math.min(82,Math.max(8,u/45*82)):0,b=Array.from({length:p},(y,$)=>{const h=$%4,v=Math.floor($/4),w=32+h*38+v%2*8,C=30+v*32;return`<g transform="translate(${w}, ${C})" class="pk-bob" style="animation-delay:${$*.14}s">${n.atomSvg()}</g>`}).join("");e.querySelectorAll("[data-sub]").forEach(y=>{const $=y,h=$.dataset.sub===n.id;$.className=h?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const g=e.querySelector('[data-role="mol-stage"]');g.innerHTML=`
      <svg viewBox="0 0 420 225" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Analytical balance (left) -->
        <text x="72" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" fill="var(--ink-secondary)">NERACA (MASSA)</text>
        <rect x="34" y="96" width="76" height="8" rx="2" fill="var(--border-hairline)" />
        <rect x="48" y="76" width="48" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--accent-primary)" stroke-width="1.5" />
        <text x="72" y="90" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${n.formula}</text>
        <path d="M 24 112 L 120 112 L 128 148 L 16 148 Z" fill="var(--bg-subtle)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <rect x="32" y="120" width="80" height="20" rx="3" fill="#0F172A" />
        <text x="72" y="134" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#4ADE80">${o.toFixed(1).replace(".",",")} g</text>

        <!-- Conversion arrow to mol hub -->
        <line x1="126" y1="112" x2="156" y2="112" stroke="var(--accent-primary)" stroke-width="2" />
        <polygon points="154,107 162,112 154,117" fill="var(--accent-primary)" />
        <text x="142" y="102" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">÷ ${n.mr}</text>

        <!-- Central Mol Hub -->
        <rect x="164" y="72" width="92" height="80" rx="12" fill="var(--status-ok-bg)" stroke="var(--accent-primary)" stroke-width="2" />
        <text x="210" y="92" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">STASIUN MOL</text>
        <text x="210" y="120" text-anchor="middle" font-size="21" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${d.toFixed(2).replace(".",",")}</text>
        <text x="210" y="138" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">mol ${n.formula}</text>

        <!-- Arrow to Particle Chamber (top right) -->
        <path d="M 256 96 L 284 74" fill="none" stroke="var(--accent-amber)" stroke-width="2" />
        <polygon points="280,70 289,70 286,78" fill="var(--accent-amber)" />
        <rect x="290" y="28" width="118" height="92" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <svg x="268" y="24" width="160" height="104" viewBox="0 0 180 120">${b}</svg>
        <text x="349" y="134" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${He(c)} partikel</text>

        <!-- Arrow to Volume STP cylinder (bottom right) -->
        <path d="M 256 128 L 284 164" fill="none" stroke="var(--accent-primary)" stroke-width="2" />
        <rect x="290" y="148" width="118" height="62" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        ${x?`<rect x="304" y="160" width="22" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.2" />
               <rect x="305" y="${200-m*.44}" width="20" height="${Math.min(38,m*.44)}" rx="2" fill="var(--accent-primary)" opacity="0.55" />
               <text x="366" y="176" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${u.toFixed(1).replace(".",",")} L</text>
               <text x="366" y="191" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Gas STP (0 °C)</text>`:`<text x="349" y="176" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="var(--accent-amber)">Bukan gas STP</text>
               <text x="349" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">Fasa: ${n.phase==="liquid"?"cair":"padat"}</text>`}

        <!-- Bottom formula strip -->
        <text x="14" y="192" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = m / Mr = ${o.toFixed(1).replace(".",",")} / ${n.mr} = ${d.toFixed(2).replace(".",",")} mol</text>
        <text x="14" y="208" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">1 mol = 6,02 × 10²³ partikel · Vₘ(STP) = 22,4 L/mol (khusus gas)</text>
      </svg>
    `,e.querySelector('[data-role="mol-summary"]').textContent=x?`${n.formula}: m = ${o.toFixed(1).replace(".",",")} g · n = ${d.toFixed(2).replace(".",",")} mol · ${He(c)} molekul · V(STP) = ${u.toFixed(1).replace(".",",")} L`:`${n.formula}: m = ${o.toFixed(1).replace(".",",")} g · n = ${d.toFixed(2).replace(".",",")} mol · ${He(c)} molekul (Vₘ 22,4 L/mol hanya untuk gas)`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih zat">
        ${ve.map(d=>`<button type="button" data-sub="${d.id}">${d.formula} (${d.mr})</button>`).join("")}
      </div>
      <div data-role="mol-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Massa zat (g)</span>
        <input data-role="mass-slider" type="range" min="${n.step}" max="${n.maxMass}" step="${n.step}" value="${o}" class="flex-1 pk-range" />
      </label>
      <p data-role="mol-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const r=e.querySelector('[data-role="mass-slider"]'),i=()=>{o=Number(r.value),l()},s=d=>{const c=d.target.closest("[data-sub]");if(!(c!=null&&c.dataset.sub))return;const u=ve.find(p=>p.id===c.dataset.sub);u&&(n=u,o=u.defaultMass,r.min=String(u.step),r.max=String(u.maxMass),r.step=String(u.step),r.value=String(o),l())};return r.addEventListener("input",i),e.addEventListener("click",s),l(),()=>{r.removeEventListener("input",i),e.removeEventListener("click",s)}}function ta(t){let e=.6,a=1.2;const n=()=>{const s=Math.min(e/2,a/6),d=Math.max(0,e-2*s),c=Math.max(0,a-6*s),u=2*s,p=3*s,x=p*22.4,m=Math.abs(e/2-a/6)<.01?"Stoikiometris (habis bersamaan)":e/2<a/6?"Al (pereaksi pembatas)":"HCl (pereaksi pembatas)",b=Math.min(10,Math.round(e*5)),g=Math.min(12,Math.round(a*2)),y=Math.min(9,Math.round(p*4)),$=Math.min(6,Math.round(d*5)),h=Math.min(6,Math.round(c*2)),v=(C,H,S,A,E,L=5)=>Array.from({length:C},(q,K)=>{const F=H+K%L*20,T=S+Math.floor(K/L)*20;return`<circle cx="${F}" cy="${T}" r="7" fill="${A}" /><text x="${F}" y="${T+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${E}</text>`}).join(""),w=t.querySelector('[data-role="stoich-stage"]');w.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">2 Al(s) + 6 HCl(aq) → 2 AlCl₃(aq) + 3 H₂(g)</text>

        <!-- Reactants Beaker -->
        <rect x="20" y="36" width="140" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <text x="90" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">AWAL (REAKTAN)</text>
        ${v(b,42,72,"#64748B","Al")}
        ${v(g,42,118,"#B45309","HCl",6)}
        <text x="90" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">${e.toFixed(2)} mol Al · ${a.toFixed(2)} mol HCl</text>

        <!-- Arrow -->
        <line x1="170" y1="98" x2="218" y2="98" stroke="var(--accent-primary)" stroke-width="2.5" />
        <polygon points="214,91 226,98 214,105" fill="var(--accent-primary)" />
        <text x="196" y="88" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">bereaksi</text>

        <!-- Products + Leftover Beaker -->
        <rect x="234" y="36" width="166" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" stroke-width="1.8" />
        <text x="317" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">AKHIR (PRODUK + SISA)</text>
        ${Array.from({length:y},(C,H)=>{const S=258+H%5*26,A=76+Math.floor(H/5)*18;return`<g class="pk-vapor" style="animation-delay:${H*.18}s"><circle cx="${S}" cy="${A}" r="5.5" fill="none" stroke="var(--accent-primary)" stroke-width="1.5" /><text x="${S}" y="${A+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" fill="var(--accent-primary)">H₂</text></g>`}).join("")}
        ${v($,256,126,"#94A3B8","Al",6)}
        ${v(h,256,144,"#D97706","HCl",6)}
        <text x="317" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">${p.toFixed(2)} mol H₂ (${x.toFixed(1)} L STP)</text>

        <!-- Limiter pill -->
        <rect x="20" y="182" width="380" height="18" rx="6" fill="var(--status-ok-bg)" />
        <text x="210" y="194" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Pembatas: ${m} · AlCl₃ = ${u.toFixed(2)} mol · Sisa: ${d.toFixed(2)} Al, ${c.toFixed(2)} HCl</text>
      </svg>
    `,t.querySelector('[data-role="stoich-summary"]').textContent=`Rasio n/koef: Al = ${(e/2).toFixed(2)} · HCl = ${(a/6).toFixed(2)} → ${m}`};t.innerHTML=`
    <div class="space-y-3">
      <div data-role="stoich-stage"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <span class="text-muted">Mol awal Al (koef 2)</span>
          <input data-role="al-slider" type="range" min="0.2" max="2.0" step="0.1" value="${e}" class="w-full pk-range" />
        </label>
        <label class="space-y-1">
          <span class="text-muted">Mol awal HCl (koef 6)</span>
          <input data-role="hcl-slider" type="range" min="0.6" max="6.0" step="0.2" value="${a}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="stoich-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const o=t.querySelector('[data-role="al-slider"]'),l=t.querySelector('[data-role="hcl-slider"]'),r=()=>{e=Number(o.value),n()},i=()=>{a=Number(l.value),n()};return o.addEventListener("input",r),l.addEventListener("input",i),n(),()=>{o.removeEventListener("input",r),l.removeEventListener("input",i)}}function aa(t,e){return String(t.mode||"bridge")==="stoichiometry"?ta(e):ea(t,e)}function na(t,e){let a=t.pair==="base"?"base":"acid",n=Number.isFinite(Number(t.defaultConc))?Number(t.defaultConc):.1;const o=18e-6,l=18e-6,r=()=>{const c=a==="acid",u=c?"HCl (Asam Kuat)":"NaOH (Basa Kuat)",p=c?"CH₃COOH (Asam Lemah)":"NH₃ (Basa Lemah)",x="Terionisasi 100% (α = 1)",m=c?"H₃O⁺":"Na⁺",b=c?"Cl⁻":"OH⁻",g=c?"HA":"NH₃",y=c?"H₃O⁺":"NH₄⁺",$=c?"A⁻":"OH⁻",h=c?-Math.log10(n):14+Math.log10(n),v=Math.sqrt((c?o:l)*n),w=Math.min(100,v/n*100),C=c?-Math.log10(v):14+Math.log10(v),H=(E,L)=>{if(E)return Array.from({length:10},(F,T)=>{const O=T%2===0,D=L+22+T*29%108,z=114+Math.floor(T/2)*15;return`<circle cx="${D}" cy="${z}" r="8" fill="${O?"#DC2626":"#0F5C59"}" />
            <text x="${D}" y="${z+2.5}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${O?m:b}</text>`}).join("");const q=Array.from({length:8},(F,T)=>{const O=L+24+T*33%104,D=116+Math.floor(T/2)*17;return`<rect x="${O-11}" y="${D-6.5}" width="22" height="13" rx="6.5" fill="#64748B" />
          <text x="${O}" y="${D+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${g}</text>`}).join(""),K=`
        <circle cx="${L+42}" cy="176" r="7.5" fill="#DC2626" />
        <text x="${L+42}" y="178.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${y}</text>
        <circle cx="${L+108}" cy="172" r="7.5" fill="#0F5C59" />
        <text x="${L+108}" y="174.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${$}</text>
      `;return q+K},S=(E,L)=>`
      <line x1="${E-24}" y1="42" x2="${E-24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${E+24}" y1="42" x2="${E+24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${E-24}" y1="42" x2="${E-8}" y2="42" stroke="#475569" stroke-width="2" />
      <line x1="${E+8}" y1="42" x2="${E+24}" y2="42" stroke="#475569" stroke-width="2" />
      ${L?`<circle cx="${E}" cy="38" r="17" fill="#FDE047" opacity="0.38" />`:""}
      <circle cx="${E}" cy="38" r="10" fill="${L?"#FACC15":"#CBD5E1"}" stroke="${L?"#B45309":"#64748B"}" stroke-width="1.5" />
      <text x="${E}" y="62" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="${L?"var(--accent-amber)":"var(--ink-secondary)"}">${L?"NYALA TERANG":"NYALA REDUP"}</text>
    `;e.querySelectorAll("[data-pair]").forEach(E=>{const L=E;L.className=L.dataset.pair===a?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const A=e.querySelector('[data-role="dissoc-stage"]');A.innerHTML=`
      <svg viewBox="0 0 400 232" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Strong Beaker -->
        <text x="102" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${u}</text>
        ${S(102,!0)}
        <rect x="30" y="96" width="144" height="96" rx="8" fill="${c?"#FEE2E2":"#DBEAFE"}" opacity="0.55" />
        <path d="M 28 84 L 28 188 Q 28 194 34 194 L 170 194 Q 176 194 176 188 L 176 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${H(!0,28)}
        <text x="102" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">pH = ${Math.max(0,Math.min(14,h)).toFixed(2)} · ${x}</text>

        <!-- Weak Beaker -->
        <text x="298" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${p}</text>
        ${S(298,!1)}
        <rect x="226" y="96" width="144" height="96" rx="8" fill="${c?"#FEF3C7":"#E0F2FE"}" opacity="0.55" />
        <path d="M 224 84 L 224 188 Q 224 194 230 194 L 366 194 Q 372 194 372 188 L 372 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${H(!1,224)}
        <text x="298" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">pH = ${Math.max(0,Math.min(14,C)).toFixed(2)} · α ≈ ${w.toFixed(1)}%</text>
      </svg>
    `,e.querySelector('[data-role="dissoc-info"]').textContent=`M = ${n.toFixed(2)} M · Kuat (pH ${Math.max(0,Math.min(14,h)).toFixed(2)}, ion bebas banyak) vs Lemah (pH ${Math.max(0,Math.min(14,C)).toFixed(2)}, sebagian besar tetap molekul ${g})`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" data-pair="acid">Asam: HCl vs CH₃COOH</button>
        <button type="button" data-pair="base">Basa: NaOH vs NH₃</button>
      </div>
      <div data-role="dissoc-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Konsentrasi [M]</span>
        <input data-role="conc-slider" type="range" min="0.01" max="0.50" step="0.01" value="${n}" class="flex-1 pk-range" />
      </label>
      <p data-role="dissoc-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const i=e.querySelector('[data-role="conc-slider"]'),s=()=>{n=Number(i.value),r()},d=c=>{const u=c.target.closest("[data-pair]");((u==null?void 0:u.dataset.pair)==="acid"||(u==null?void 0:u.dataset.pair)==="base")&&(a=u.dataset.pair,r())};return i.addEventListener("input",s),e.addEventListener("click",d),r(),()=>{i.removeEventListener("input",s),e.removeEventListener("click",d)}}function ra(t){let a=.08,n=!1;const o=()=>{const d=a,c=1-a,u=n?2:1,p=d*u/(d*u+c),x=p*23.8,m=23.8-x,b=Math.min(10,Math.max(1,Math.round(p*30))),g=Math.max(1,Math.round(m/23.8*5)),y=(v,w)=>Array.from({length:w},(C,H)=>{const S=v+H*22;return`<g class="pk-vapor" style="animation-delay:${H*.25}s">
          <line x1="${S}" y1="108" x2="${S}" y2="74" stroke="var(--accent-primary)" stroke-width="1.8" />
          <polygon points="${S-3.5},78 ${S},70 ${S+3.5},78" fill="var(--accent-primary)" />
        </g>`}).join(""),$=Array.from({length:b},(v,w)=>{const C=238+w%5*26,H=114+Math.floor(w/5)*22;return`<circle cx="${C}" cy="${H}" r="6.5" fill="var(--accent-amber)" />
        <text x="${C}" y="${H+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${n?"Na⁺":"S"}</text>`}).join(""),h=t.querySelector('[data-role="vp-stage"]');h.innerHTML=`
      <svg viewBox="0 0 400 220" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Left: Pure H2O -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PELARUT MURNI (H₂O)</text>
        <rect x="28" y="36" width="140" height="148" rx="10" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <rect x="30" y="110" width="136" height="72" rx="8" fill="#DBEAFE" opacity="0.7" />
        ${y(48,5)}
        <text x="98" y="156" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="#1E3A8A">100% molekul H₂O di permukaan</text>
        <rect x="34" y="191" width="128" height="20" rx="5" fill="var(--status-info-bg)" />
        <text x="98" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">P° = ${23.8.toFixed(1).replace(".",",")} mmHg</text>

        <!-- Right: Solution -->
        <text x="298" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">LARUTAN (${n?"NaCl, i=2":"Glukosa, i=1"})</text>
        <rect x="228" y="36" width="140" height="148" rx="10" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <rect x="230" y="110" width="136" height="72" rx="8" fill="#DBEAFE" opacity="0.7" />
        ${y(248,g)}
        ${$}
        <rect x="234" y="191" width="128" height="20" rx="5" fill="var(--status-ok-bg)" />
        <text x="298" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">P = ${m.toFixed(1).replace(".",",")} mmHg (ΔP ${x.toFixed(1).replace(".",",")})</text>
      </svg>
    `,t.querySelector('[data-role="vp-info"]').textContent=`Xt,ef = ${p.toFixed(3).replace(".",",")} · ΔP = Xt,ef × P° = ${x.toFixed(2).replace(".",",")} mmHg · Tekanan uap turun dari ${23.8} menjadi ${m.toFixed(2).replace(".",",")} mmHg`};t.innerHTML=`
    <div class="space-y-3">
      <div data-role="vp-stage"></div>
      <div class="flex flex-wrap items-center gap-3 text-xs">
        <label class="flex items-center gap-2 flex-1 min-w-[200px]">
          <span class="font-medium text-ink shrink-0">Fraksi mol (Xt)</span>
          <input data-role="xt-slider" type="range" min="0.02" max="0.25" step="0.01" value="${a}" class="flex-1 pk-range" />
        </label>
        <label class="inline-flex items-center gap-2 cursor-pointer text-ink">
          <input data-role="electrolyte-toggle" type="checkbox" class="pk-range" /> Elektrolit NaCl (i = 2)
        </label>
      </div>
      <p data-role="vp-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const l=t.querySelector('[data-role="xt-slider"]'),r=t.querySelector('[data-role="electrolyte-toggle"]'),i=()=>{a=Number(l.value),o()},s=()=>{n=r.checked,o()};return l.addEventListener("input",i),r.addEventListener("change",s),o(),()=>{l.removeEventListener("input",i),r.removeEventListener("change",s)}}function sa(t){const e=[{id:"urea",label:"Urea (i = 1)",i:1,iReal:1,ions:["CO(NH₂)₂"],note:"Nonelektrolit: tidak terionisasi dalam air."},{id:"nacl",label:"NaCl (i = 2)",i:2,iReal:1.87,ions:["Na⁺","Cl⁻"],note:"Elektrolit biner (i terukur ≈ 1,87 karena ion pairing)."},{id:"cacl2",label:"CaCl₂ (i = 3)",i:3,iReal:2.6,ions:["Ca²⁺","Cl⁻","Cl⁻"],note:"Elektrolit terner (i terukur ≈ 2,60 pada 0,1 m)."}];let a=e[1],n=.5;const o=()=>{const s=n*1.86*a.i,d=n*.52*a.i,c=0-s,u=100+d,p=Math.max(10,Math.min(82,50-s*7)),x=Math.min(92,Math.max(20,48+d*14)),m=a.ions.flatMap((g,y)=>[0,1].map($=>{const h=y*2+$,v=36+h%3*44+Math.floor(h/3)%2*14,w=78+Math.floor(h/3)*32,C=g.includes("⁻")?"#0F5C59":g.includes("⁺")?"#B45309":"#64748B";return`<circle cx="${v}" cy="${w}" r="${g.length>4?14:10}" fill="${C}" />
            <text x="${v}" y="${w+3}" text-anchor="middle" font-size="${g.length>4?5.5:7}" font-family="JetBrains Mono" font-weight="700" fill="#fff">${g}</text>`})).join("");t.querySelectorAll("[data-solute]").forEach(g=>{const y=g;y.className=y.dataset.solute===a.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted font-mono text-xs hover:text-ink"});const b=t.querySelector('[data-role="vh-stage"]');b.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Beaker -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PARTIKEL DALAM AIR (2 satuan)</text>
        <rect x="24" y="42" width="148" height="120" rx="8" fill="#E0F2FE" opacity="0.65" />
        <path d="M 22 32 L 22 158 Q 22 164 28 164 L 168 164 Q 174 164 174 158 L 174 32" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${m}
        <text x="98" y="184" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${a.ions.length*2} partikel aktif (i ideal = ${a.i})</text>

        <!-- Tf Thermometer -->
        <text x="248" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">TITIK BEKU (Tf)</text>
        <rect x="239" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="243" y="${138-p}" width="10" height="${p}" rx="5" fill="#0284C7" />
        <circle cx="248" cy="148" r="14" fill="#0284C7" />
        <text x="248" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#0284C7">${c.toFixed(2).replace(".",",")} °C</text>
        <text x="248" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTf = ${s.toFixed(2).replace(".",",")} °C</text>

        <!-- Tb Thermometer -->
        <text x="342" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">TITIK DIDIH (Tb)</text>
        <rect x="333" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="337" y="${138-x}" width="10" height="${x}" rx="5" fill="#DC2626" />
        <circle cx="342" cy="148" r="14" fill="#DC2626" />
        <text x="342" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">${u.toFixed(2).replace(".",",")} °C</text>
        <text x="342" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTb = ${d.toFixed(2).replace(".",",")} °C</text>
      </svg>
    `,t.querySelector('[data-role="vh-info"]').textContent=`m = ${n.toFixed(1).replace(".",",")} m · ${a.note}`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih zat terlarut">
        ${e.map(s=>`<button type="button" data-solute="${s.id}">${s.label}</button>`).join("")}
      </div>
      <div data-role="vh-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Molalitas (m)</span>
        <input data-role="m-slider" type="range" min="0.1" max="1.0" step="0.1" value="${n}" class="flex-1 pk-range" />
      </label>
      <p data-role="vh-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const l=t.querySelector('[data-role="m-slider"]'),r=()=>{n=Number(l.value),o()},i=s=>{const d=s.target.closest("[data-solute]");if(!(d!=null&&d.dataset.solute))return;const c=e.find(u=>u.id===d.dataset.solute);c&&(a=c,o())};return l.addEventListener("input",r),t.addEventListener("click",i),o(),()=>{l.removeEventListener("input",r),t.removeEventListener("click",i)}}function oa(t){const e=[{id:"hypo",label:"Hipotonik (Air Murni)",leftH:76,rightH:48,arrowDir:"in",cellRx:26,cellRy:22,cellTitle:"Sel Membengkak",cellDesc:"Air masuk → risiko pecah (hemolisis)"},{id:"iso",label:"Isotonik (NaCl 0,9%)",leftH:62,rightH:62,arrowDir:"eq",cellRx:20,cellRy:13,cellTitle:"Sel Normal (Bikonkaf)",cellDesc:"Laju air masuk = air keluar (stabil)"},{id:"hyper",label:"Hipertonik (Air Garam Pekat)",leftH:44,rightH:82,arrowDir:"out",cellRx:14,cellRy:9,cellTitle:"Sel Mengerut",cellDesc:"Air keluar → dehidrasi sel (plasmolisis)"}];let a=e[1];const n=()=>{t.querySelectorAll("[data-tonicity]").forEach(s=>{const d=s;d.className=d.dataset.tonicity===a.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const l=128-a.leftH,r=128-a.rightH,i=t.querySelector('[data-role="osm-stage"]');i.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- U-Tube -->
        <text x="122" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PIPA U &amp; MEMBRAN SEMIPERMEABEL</text>
        <path d="M 52 34 L 52 128 Q 52 162 122 162 Q 192 162 192 128 L 192 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <path d="M 88 34 L 88 122 Q 88 134 122 134 Q 156 134 156 122 L 156 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <!-- Liquid Left -->
        <rect x="54" y="${l}" width="32" height="${128-l}" fill="#93C5FD" opacity="0.8" />
        <!-- Liquid Right -->
        <rect x="158" y="${r}" width="32" height="${128-r}" fill="#60A5FA" opacity="0.8" />
        <!-- Bottom connector liquid -->
        <path d="M 54 128 Q 54 160 122 160 Q 190 160 190 128 L 156 128 Q 156 136 122 136 Q 88 136 88 128 Z" fill="#93C5FD" opacity="0.7" />
        <!-- Membrane dashed line -->
        <line x1="122" y1="134" x2="122" y2="162" stroke="#B45309" stroke-width="3" stroke-dasharray="4 3" />
        <text x="122" y="176" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="#B45309">Membran</text>
        <!-- Water flow arrow -->
        <text x="122" y="151" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#1E3A8A">${a.arrowDir==="in"?"←":a.arrowDir==="out"?"→":"⇌"}</text>
        <!-- Solute dots on right -->
        <circle cx="168" cy="${r+14}" r="4.5" fill="#B45309" />
        <circle cx="180" cy="${r+28}" r="4.5" fill="#B45309" />
        <circle cx="168" cy="${r+42}" r="4.5" fill="#B45309" />
        <text x="70" y="189" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Sel</text>
        <text x="174" y="189" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Larutan</text>

        <!-- Red Blood Cell Box -->
        <rect x="228" y="34" width="152" height="156" rx="12" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <text x="304" y="54" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SEL DARAH MERAH</text>
        <ellipse cx="304" cy="108" rx="${a.cellRx}" ry="${a.cellRy}" fill="#DC2626" class="pk-bob" />
        <ellipse cx="304" cy="108" rx="${Math.max(4,a.cellRx*.45)}" ry="${Math.max(3,a.cellRy*.4)}" fill="#991B1B" opacity="0.55" />
        <text x="304" y="156" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${a.cellTitle}</text>
        <text x="304" y="172" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">${a.cellDesc}</text>
      </svg>
    `};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih kondisi tonisitas">
        ${e.map(l=>`<button type="button" data-tonicity="${l.id}">${l.label}</button>`).join("")}
      </div>
      <div data-role="osm-stage"></div>
    </div>
  `;const o=l=>{const r=l.target.closest("[data-tonicity]");if(!(r!=null&&r.dataset.tonicity))return;const i=e.find(s=>s.id===r.dataset.tonicity);i&&(a=i,n())};return t.addEventListener("click",o),n(),()=>t.removeEventListener("click",o)}function ia(t,e){const a=String(t.mode||"vapor-pressure");return a==="vant-hoff"?sa(e):a==="osmosis"?oa(e):ra(e)}const Ae=[{id:"glukosa",label:"Glukosa (C₆H₁₂O₆)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:180,re:"CH₂O",reMr:30,rm:"C₆H₁₂O₆"},{id:"etana",label:"Etana (C₂H₆)",elements:[{sym:"C",pct:80,ar:12},{sym:"H",pct:20,ar:1}],mr:30,re:"CH₃",reMr:15,rm:"C₂H₆"},{id:"asam-asetat",label:"Asam Asetat (C₂H₄O₂)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:60,re:"CH₂O",reMr:30,rm:"C₂H₄O₂"}];function la(t,e){let a=t.defaultTab==="empirical"?"empirical":"gas",n=1,o=0,l=1,r=Ae[0];const i=.082057,s=()=>{e.querySelectorAll("[data-sw-tab]").forEach(b=>{const g=b;g.className=g.dataset.swTab===a?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const u=e.querySelector('[data-role="sw-body"]');if(a==="gas"){const b=o+273.15,g=n*i*b/l,y=Math.abs(o-0)<.5&&Math.abs(l-1)<.05?"STP (0 °C, 1 atm → 22,4 L/mol)":Math.abs(o-25)<.5&&Math.abs(l-1)<.05?"RTP (25 °C, 1 atm → 24,4 L/mol)":Math.abs(o-0)<.5&&Math.abs(l-.987)<.02?"IUPAC Modern (0 °C, 1 bar → 22,7 L/mol)":"Kondisi Umum (PV = nRT)",$=Math.min(94,Math.max(8,g/60*94));u.innerHTML=`
        <div class="space-y-3">
          <div class="flex flex-wrap gap-1.5">
            <button type="button" data-gas-preset="stp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">STP (0 °C, 1 atm)</button>
            <button type="button" data-gas-preset="rtp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">RTP (25 °C, 1 atm)</button>
            <button type="button" data-gas-preset="highp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">Tekanan 2 atm</button>
          </div>
          <svg viewBox="0 0 380 155" class="w-full rounded-xl border border-hairline bg-surface">
            <rect x="28" y="24" width="66" height="108" rx="6" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
            <rect x="30" y="${130-$}" width="62" height="${$}" rx="4" fill="var(--accent-primary)" opacity="0.35" />
            <rect x="26" y="${126-$}" width="70" height="7" rx="2" fill="#334155" />
            <text x="61" y="146" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${g.toFixed(1).replace(".",",")} L</text>

            <text x="122" y="34" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${y}</text>
            <text x="122" y="60" font-size="12" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">V = (n × R × T) / P</text>
            <text x="122" y="82" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = ${n.toFixed(1).replace(".",",")} mol · T = ${b.toFixed(1).replace(".",",")} K · P = ${l.toFixed(1).replace(".",",")} atm</text>
            <text x="122" y="106" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">V = ${g.toFixed(2).replace(".",",")} Liter</text>
            <text x="122" y="126" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">Vₘ aktual = ${(g/n).toFixed(2).replace(".",",")} L/mol</text>
          </svg>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <label class="space-y-1"><span class="text-muted">Mol (n): ${n.toFixed(1)}</span><input data-sw-n type="range" min="0.5" max="2.5" step="0.5" value="${n}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Suhu (°C): ${o}</span><input data-sw-t type="range" min="0" max="100" step="5" value="${o}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Tekanan (atm): ${l.toFixed(1)}</span><input data-sw-p type="range" min="0.5" max="3.0" step="0.5" value="${l}" class="w-full pk-range" /></label>
          </div>
        </div>`;return}const p=r.elements.map(b=>({...b,mol:b.pct/b.ar})),x=Math.min(...p.map(b=>b.mol)),m=Math.round(r.mr/r.reMr);u.innerHTML=`
      <div class="space-y-3">
        <div class="flex flex-wrap gap-1.5">
          ${Ae.map(b=>`<button type="button" data-emp="${b.id}" class="px-2.5 py-1 rounded-lg border text-[11px] font-mono ${b.id===r.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-surface text-muted hover:text-ink"}">${b.label}</button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-surface overflow-x-auto">
          <table class="w-full text-left text-xs font-mono">
            <thead class="bg-canvas border-b border-hairline text-muted">
              <tr><th class="p-2.5">Unsur</th><th class="p-2.5">% (g/100 g)</th><th class="p-2.5">Ar</th><th class="p-2.5">Mol (m/Ar)</th><th class="p-2.5">Rasio Bulat</th></tr>
            </thead>
            <tbody class="divide-y divide-hairline">
              ${p.map(b=>`<tr>
                    <td class="p-2.5 font-bold text-accent">${b.sym}</td>
                    <td class="p-2.5">${b.pct.toFixed(2).replace(".",",")}%</td>
                    <td class="p-2.5">${b.ar}</td>
                    <td class="p-2.5">${b.mol.toFixed(2).replace(".",",")}</td>
                    <td class="p-2.5 font-bold text-ink">${Math.round(b.mol/x)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="p-3 rounded-lg status-ok font-mono text-xs space-y-0.5">
          <p><strong>Rumus Empiris (RE):</strong> ${r.re} (Mr = ${r.reMr} g/mol)</p>
          <p><strong>Kelipatan k = Mr / Mr(RE):</strong> ${r.mr} / ${r.reMr} = ${m} → <strong>Rumus Molekul: ${r.rm}</strong></p>
        </div>
      </div>`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        <button type="button" data-sw-tab="gas">Gas Ideal &amp; STP/RTP</button>
        <button type="button" data-sw-tab="empirical">Rumus Empiris &amp; Molekul</button>
      </div>
      <div data-role="sw-body"></div>
    </div>
  `;const d=u=>{const p=u.target,x=p.closest("[data-sw-tab]");if((x==null?void 0:x.dataset.swTab)==="gas"||(x==null?void 0:x.dataset.swTab)==="empirical"){a=x.dataset.swTab,s();return}const m=p.closest("[data-gas-preset]");if(m!=null&&m.dataset.gasPreset){m.dataset.gasPreset==="stp"?(n=1,o=0,l=1):m.dataset.gasPreset==="rtp"?(n=1,o=25,l=1):(n=1,o=0,l=2),s();return}const b=p.closest("[data-emp]");if(b!=null&&b.dataset.emp){const g=Ae.find(y=>y.id===b.dataset.emp);g&&(r=g,s())}},c=u=>{const p=u.target;p.matches("[data-sw-n]")?(n=Number(p.value),s()):p.matches("[data-sw-t]")?(o=Number(p.value),s()):p.matches("[data-sw-p]")&&(l=Number(p.value),s())};return e.addEventListener("click",d),e.addEventListener("input",c),s(),()=>{e.removeEventListener("click",d),e.removeEventListener("input",c)}}function N(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const ye=[{id:"h2o",formula:"H₂O",label:"H₂O (H : O = 1 : 8)",el1:"H₂",el2:"O₂",r1:1,r2:8,def1:4,def2:32,max1:10,max2:64,step1:1,step2:4,gasNote:"Uap air (gas)"},{id:"fes",formula:"FeS",label:"FeS (Fe : S = 7 : 4)",el1:"Fe",el2:"S",r1:7,r2:4,def1:21,def2:16,max1:42,max2:28,step1:7,step2:4,gasNote:"Uap belerang"},{id:"cuo",formula:"CuO",label:"CuO (Cu : O = 4 : 1)",el1:"Cu",el2:"O₂",r1:4,r2:1,def1:20,def2:8,max1:32,max2:12,step1:4,step2:1,gasNote:"Gas oksigen"}];function da(t,e){const a=String(t.defaultCompound||"h2o");let n=ye.find(y=>y.id===a)||ye[0],o=n.def1,l=n.def2,r=!0;const i=()=>{const y=o/n.r1,$=l/n.r2,h=Math.min(y,$),v=h*n.r1,w=h*n.r2,C=v+w,H=Math.max(0,o-v),S=Math.max(0,l-w),A=o+l,E=r?0:Math.min(A*.25,w*.35+S*.5),L=Math.max(0,A-E);e.querySelectorAll("[data-bl-sys]").forEach(D=>{const z=D,de=z.dataset.blSys==="closed"===r;z.className=de?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink text-[11px]"}),e.querySelectorAll("[data-bl-comp]").forEach(D=>{const z=D,de=z.dataset.blComp===n.id;z.className=de?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const q=Math.max(1,A),K=Math.round(C/q*100),F=Math.round((H+S)/q*100),T=Math.max(0,Math.round(E/q*100)),O=e.querySelector('[data-role="bl-stage"]');O.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Balance & Flask -->
        <text x="108" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${r?"SISTEM TERTUTUP (TERSUMBAT)":"SISTEM TERBUKA (GAS LEPAS)"}</text>
        ${r?`<ellipse cx="108" cy="48" rx="18" ry="15" fill="var(--accent-primary)" opacity="0.28" stroke="var(--accent-primary)" stroke-width="1.6" class="pk-bob" />
               <rect x="96" y="61" width="24" height="9" rx="2" fill="#B45309" />`:`<g class="pk-vapor">
                 <path d="M 100 62 Q 95 48 103 36" fill="none" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3 2" />
                 <path d="M 114 62 Q 120 46 112 34" fill="none" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3 2" />
               </g>
               <text x="108" y="29" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--accent-amber)">${N(n.gasNote||"gas keluar")}</text>`}
        <!-- Erlenmeyer flask -->
        <path d="M 96 70 L 96 90 L 66 136 Q 63 142 70 142 L 146 142 Q 153 142 150 136 L 120 90 L 120 70" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
        <path d="M 76 122 L 140 122 L 147 137 Q 149 140 144 140 L 72 140 Q 67 140 69 137 Z" fill="var(--accent-primary)" opacity="0.38" />
        <text x="108" y="135" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${N(n.formula)}</text>

        <!-- Digital Analytical Balance -->
        <rect x="52" y="143" width="112" height="6" rx="2" fill="var(--border-hairline)" />
        <path d="M 42 151 L 174 151 L 182 188 L 34 188 Z" fill="var(--bg-subtle)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <rect x="56" y="159" width="104" height="22" rx="4" fill="#0F172A" />
        <text x="108" y="174" text-anchor="middle" font-size="11.5" font-family="JetBrains Mono" font-weight="700" fill="${r?"#4ADE80":"#FBBF24"}">${L.toFixed(1).replace(".",",")} g</text>
        <text x="108" y="199" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Awal: ${A.toFixed(1).replace(".",",")} g · Terbaca: ${L.toFixed(1).replace(".",",")} g</text>

        <!-- Mass Breakdown Panel (right) -->
        <text x="302" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">NERACA MASSA (${N(n.el1)} : ${N(n.el2)} = ${n.r1} : ${n.r2})</text>
        <rect x="206" y="34" width="194" height="156" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />

        <text x="218" y="54" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Produk ${N(n.formula)}: <tspan font-weight="700" fill="var(--accent-primary)">${C.toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="60" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="60" width="${Math.max(0,Math.round(K*1.7))}" height="12" rx="4" fill="var(--accent-primary)" />

        <text x="218" y="92" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Sisa ${H>.01?N(n.el1):S>.01?N(n.el2):"tidak ada"}: <tspan font-weight="700" fill="var(--accent-amber)">${(H+S).toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="98" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="98" width="${Math.max(0,Math.round(F*1.7))}" height="12" rx="4" fill="var(--accent-amber)" />

        ${E>0?`<text x="218" y="128" font-size="8.5" font-family="JetBrains Mono" fill="#B91C1C">Gas lepas (tidak tertimbang): ${E.toFixed(1).replace(".",",")} g</text>
               <rect x="218" y="134" width="170" height="10" rx="4" fill="var(--bg-subtle)" />
               <rect x="218" y="134" width="${Math.max(4,Math.round(T*1.7))}" height="10" rx="4" fill="#DC2626" opacity="0.7" />`:'<text x="218" y="132" font-size="8.5" font-family="JetBrains Mono" fill="var(--status-ok-ink)">Tidak ada gas yang hilang ke udara.</text>'}

        <line x1="218" y1="154" x2="388" y2="154" stroke="var(--border-hairline)" stroke-width="1" />
        <text x="218" y="169" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Bereaksi: ${v.toFixed(1).replace(".",",")} g ${N(n.el1)} + ${w.toFixed(1).replace(".",",")} g ${N(n.el2)}</text>
        <text x="218" y="182" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Total kekal = ${(C+H+S).toFixed(1).replace(".",",")} g (produk + sisa)</text>
      </svg>
    `,e.querySelector('[data-role="bl-summary"]').textContent=r?`Lavoisier terpenuhi: massa awal (${A.toFixed(1).replace(".",",")} g) = produk (${C.toFixed(1).replace(".",",")} g) + sisa (${(H+S).toFixed(1).replace(".",",")} g).`:`Di wadah terbuka, neraca tampak turun ${E.toFixed(1).replace(".",",")} g karena gas lepas — massa total alam semesta tetap ${A.toFixed(1).replace(".",",")} g.`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih senyawa Proust">
          ${ye.map(y=>`<button type="button" data-bl-comp="${y.id}">${N(y.label)}</button>`).join("")}
        </div>
        <div class="flex gap-1.5" role="group" aria-label="Jenis sistem">
          <button type="button" data-bl-sys="closed">Sistem Tertutup</button>
          <button type="button" data-bl-sys="open">Sistem Terbuka</button>
        </div>
      </div>
      <div data-role="bl-stage"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l1">${N(n.el1)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v1">${o}</strong></span>
          <input data-role="bl-m1" type="range" min="${n.step1}" max="${n.max1}" step="${n.step1}" value="${o}" class="w-full pk-range" />
        </label>
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l2">${N(n.el2)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v2">${l}</strong></span>
          <input data-role="bl-m2" type="range" min="${n.step2}" max="${n.max2}" step="${n.step2}" value="${l}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="bl-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const s=e.querySelector('[data-role="bl-m1"]'),d=e.querySelector('[data-role="bl-m2"]'),c=e.querySelector('[data-role="bl-v1"]'),u=e.querySelector('[data-role="bl-v2"]'),p=e.querySelector('[data-role="bl-l1"]'),x=e.querySelector('[data-role="bl-l2"]'),m=()=>{o=Number(s.value),c.textContent=String(o),i()},b=()=>{l=Number(d.value),u.textContent=String(l),i()},g=y=>{const $=y.target,h=$.closest("[data-bl-sys]");if(h!=null&&h.dataset.blSys){r=h.dataset.blSys==="closed",i();return}const v=$.closest("[data-bl-comp]");if(v!=null&&v.dataset.blComp){const w=ye.find(C=>C.id===v.dataset.blComp);if(!w)return;n=w,o=w.def1,l=w.def2,s.min=String(w.step1),s.max=String(w.max1),s.step=String(w.step1),s.value=String(o),d.min=String(w.step2),d.max=String(w.max2),d.step=String(w.step2),d.value=String(l),p.textContent=w.el1,x.textContent=w.el2,c.textContent=String(o),u.textContent=String(l),i()}};return s.addEventListener("input",m),d.addEventListener("input",b),e.addEventListener("click",g),i(),()=>{s.removeEventListener("input",m),d.removeEventListener("input",b),e.removeEventListener("click",g)}}const Be=[{id:"co",label:"CO vs CO₂",el1:"C",el2:"O",c1Name:"CO",c1M1:12,c1M2:16,c2Name:"CO₂",c2M1:24,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"no",label:"NO vs NO₂",el1:"N",el2:"O",c1Name:"NO",c1M1:14,c1M2:16,c2Name:"NO₂",c2M1:28,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"so",label:"SO₂ vs SO₃",el1:"S",el2:"O",c1Name:"SO₂",c1M1:32,c1M2:32,c2Name:"SO₃",c2M1:16,c2M2:24,ratioText:"2 : 3",c1Atoms:[1,2],c2Atoms:[1,3]},{id:"feo",label:"FeO vs Fe₂O₃",el1:"Fe",el2:"O",c1Name:"FeO",c1M1:56,c1M2:16,c2Name:"Fe₂O₃",c2M1:112,c2M2:48,ratioText:"2 : 3",c1Atoms:[1,1],c2Atoms:[2,3]}];function ca(t){let e=Be[0],a=!1;const n=(r,i,s,d,c,u)=>{const p=[];for(let x=0;x<s;x++){const m=r-10+x*16-(s-1)*8;p.push(`<circle cx="${m}" cy="${i}" r="8" fill="#0F5C59" /><text x="${m}" y="${i+3}" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${N(c)}</text>`)}for(let x=0;x<d;x++){const m=r+10+x*14-(d-1)*6,b=i+(x%2===0?-12:12);p.push(`<circle cx="${m}" cy="${b}" r="6.5" fill="#B45309" /><text x="${m}" y="${b+2.5}" text-anchor="middle" font-size="6" font-family="JetBrains Mono" font-weight="700" fill="#fff">${N(u)}</text>`)}return p.join("")},o=()=>{const r=a?e.c1M1/e.c2M1:1,i=e.c2M1*r,s=e.c2M2*r,d=Math.max(e.c1M1,e.c1M2,i,s);t.querySelectorAll("[data-dl-pair]").forEach(p=>{const x=p;x.className=x.dataset.dlPair===e.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const c=t.querySelector('[data-role="dl-eq-btn"]');c.className=a?"px-3 py-1 rounded-lg border border-accent bg-status-ok text-accent text-[11px] font-bold":"px-3 py-1 rounded-lg border border-amberlab/60 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle",c.textContent=a?`Massa ${e.el1} Sudah Sama (${e.c1M1} g)`:`Samakan Massa ${e.el1}`;const u=t.querySelector('[data-role="dl-stage"]');u.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Compound 1 -->
        <rect x="16" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />
        <text x="109" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa I: ${N(e.c1Name)}</text>
        ${n(109,64,e.c1Atoms[0],e.c1Atoms[1],e.el1,e.el2)}
        <text x="28" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${N(e.el1)}: ${e.c1M1} g</text>
        <rect x="86" y="94" width="${Math.max(8,Math.round(e.c1M1/d*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="28" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${N(e.el2)}: ${e.c1M2} g</text>
        <rect x="86" y="114" width="${Math.max(8,Math.round(e.c1M2/d*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Compound 2 -->
        <rect x="218" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="${a?"var(--accent-primary)":"var(--border-hairline)"}" stroke-width="${a?"2":"1.4"}" />
        <text x="311" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa II: ${N(e.c2Name)}</text>
        ${n(311,64,e.c2Atoms[0],e.c2Atoms[1],e.el1,e.el2)}
        <text x="230" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${N(e.el1)}: ${i.toFixed(0)} g</text>
        <rect x="288" y="94" width="${Math.max(8,Math.round(i/d*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="230" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${N(e.el2)}: ${s.toFixed(0)} g</text>
        <rect x="288" y="114" width="${Math.max(8,Math.round(s/d*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Ratio Strip -->
        <rect x="16" y="148" width="388" height="24" rx="7" fill="${a?"var(--status-ok-bg)":"var(--bg-subtle)"}" />
        <text x="210" y="164" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="${a?"var(--accent-primary)":"var(--ink-secondary)"}">
          ${a?`Massa ${N(e.el1)} tetap (${e.c1M1} g) → Rasio ${N(e.el2)} = ${e.c1M2} : ${s.toFixed(0)} = ${N(e.ratioText)} (bulat sederhana)`:`Tekan "Samakan Massa ${N(e.el1)}" untuk melihat rasio bilangan bulat massa ${N(e.el2)}`}
        </text>
      </svg>
    `};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          ${Be.map(r=>`<button type="button" data-dl-pair="${r.id}">${N(r.label)}</button>`).join("")}
        </div>
        <button type="button" data-role="dl-eq-btn"></button>
      </div>
      <div data-role="dl-stage"></div>
    </div>
  `;const l=r=>{const i=r.target,s=i.closest("[data-dl-pair]");if(s!=null&&s.dataset.dlPair){const d=Be.find(c=>c.id===s.dataset.dlPair);d&&(e=d,a=!1,o());return}i.closest('[data-role="dl-eq-btn"]')&&(a=!a,o())};return t.addEventListener("click",l),o(),()=>t.removeEventListener("click",l)}const ke=[{id:"h2o",label:"2 H₂ + O₂ → 2 H₂O(g)",equation:"2 H₂(g) + O₂(g) → 2 H₂O(g)",species:[{formula:"H₂",coef:2,side:"r",color:"#0F5C59"},{formula:"O₂",coef:1,side:"r",color:"#DC2626"},{formula:"H₂O(g)",coef:2,side:"p",color:"#2563EB"}]},{id:"nh3",label:"N₂ + 3 H₂ → 2 NH₃",equation:"N₂(g) + 3 H₂(g) → 2 NH₃(g)",species:[{formula:"N₂",coef:1,side:"r",color:"#1D4ED8"},{formula:"H₂",coef:3,side:"r",color:"#0F5C59"},{formula:"NH₃",coef:2,side:"p",color:"#B45309"}]},{id:"c3h8",label:"C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O(g)",equation:"C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)",species:[{formula:"C₃H₈",coef:1,side:"r",color:"#334155"},{formula:"O₂",coef:5,side:"r",color:"#DC2626"},{formula:"CO₂",coef:3,side:"p",color:"#0F5C59"},{formula:"H₂O(g)",coef:4,side:"p",color:"#2563EB"}]}];function ua(t,e){const a=String(t.defaultReaction||"h2o");let n=ke.find(d=>d.id===a)||ke[0],o=10;const l=()=>{e.querySelectorAll("[data-gl-rx]").forEach(h=>{const v=h;v.className=v.dataset.glRx===n.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[10.5px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[10.5px]"});const d=n.species.reduce((h,v)=>h+v.coef,0),c=24,u=8,p=396-c-u*(n.species.length-1);let x=12,m=!1;const b=n.species.map(h=>{const v=[];h.side==="p"&&!m&&(m=!0,v.push(`<text x="${x+9}" y="94" text-anchor="middle" font-size="14" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">→</text>`),x+=c);const w=Math.max(44,Math.round(h.coef/d*p)),C=h.coef*o,H=Array.from({length:h.coef},(S,A)=>{const E=Math.min(h.coef,Math.max(1,Math.floor((w-10)/16))),L=A%E,q=Math.floor(A/E),K=x+w/2-(E-1)*14/2+L*14,F=74+q*16;return`<circle cx="${K}" cy="${F}" r="5.5" fill="${h.color}" class="pk-bob" style="animation-delay:${A*.12}s" />`}).join("");return v.push(`
          <rect x="${x}" y="42" width="${w}" height="86" rx="8" fill="var(--bg-canvas)" stroke="${h.color}" stroke-width="1.8" />
          ${H}
          <text x="${x+w/2}" y="57" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${h.color}">${N(h.formula)}</text>
          <text x="${x+w/2}" y="142" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${C} L</text>
          <text x="${x+w/2}" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">koef ${h.coef}</text>
        `),x+=w+u,v.join("")}).join(""),g=n.species.map(h=>h.coef*o).join(" : "),y=n.species.map(h=>h.coef).join(" : "),$=e.querySelector('[data-role="gl-stage"]');$.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${N(n.equation)} (P, T sama)</text>
        ${b}
        <rect x="12" y="162" width="396" height="17" rx="5" fill="var(--status-ok-bg)" />
        <text x="210" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Rasio Volume = ${g} L  =  Rasio Koefisien (${y})  =  Rasio Molekul (Avogadro)</text>
      </svg>
    `,e.querySelector('[data-role="gl-val"]').textContent=String(o)};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih reaksi gas">
        ${ke.map(d=>`<button type="button" data-gl-rx="${d.id}">${N(d.label)}</button>`).join("")}
      </div>
      <div data-role="gl-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Volume dasar 1 koefisien: <strong class="font-mono" data-role="gl-val">${o}</strong> L</span>
        <input data-role="gl-slider" type="range" min="5" max="30" step="5" value="${o}" class="flex-1 pk-range" />
      </label>
    </div>
  `;const r=e.querySelector('[data-role="gl-slider"]'),i=()=>{o=Number(r.value),l()},s=d=>{const c=d.target.closest("[data-gl-rx]");if(!(c!=null&&c.dataset.glRx))return;const u=ke.find(p=>p.id===c.dataset.glRx);u&&(n=u,l())};return r.addEventListener("input",i),e.addEventListener("click",s),l(),()=>{r.removeEventListener("input",i),e.removeEventListener("click",s)}}function pa(t,e){const a=String(t.mode||"lavoisier-proust");return a==="dalton"?ca(e):a==="gay-lussac-avogadro"?ua(t,e):da(t,e)}function I(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const ma=["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉"];function $e(t){return String(t).split("").map(e=>ma[Number(e)]??e).join("")}function xa(t,e){let a=Math.abs(t),n=Math.abs(e);for(;n!==0;){const o=n;n=a%n,a=o}return a||1}const Me=[{id:"na",label:"Na⁺",sym:"Na",charge:1,poly:!1,varCharge:!1,name:"natrium",note:"Gol. IA (muatan tetap +1)"},{id:"ca",label:"Ca²⁺",sym:"Ca",charge:2,poly:!1,varCharge:!1,name:"kalsium",note:"Gol. IIA (muatan tetap +2)"},{id:"al",label:"Al³⁺",sym:"Al",charge:3,poly:!1,varCharge:!1,name:"aluminium",note:"Gol. IIIA (muatan tetap +3)"},{id:"fe2",label:"Fe²⁺",sym:"Fe",charge:2,poly:!1,varCharge:!0,name:"besi(II)",note:"Transisi (muatan ganda)"},{id:"fe3",label:"Fe³⁺",sym:"Fe",charge:3,poly:!1,varCharge:!0,name:"besi(III)",note:"Transisi (muatan ganda)"},{id:"cu2",label:"Cu²⁺",sym:"Cu",charge:2,poly:!1,varCharge:!0,name:"tembaga(II)",note:"Transisi (muatan ganda)"},{id:"nh4",label:"NH₄⁺",sym:"NH₄",charge:1,poly:!0,varCharge:!1,name:"amonium",note:"Kation poliatomik (+1)"}],Ce=[{id:"cl",label:"Cl⁻",sym:"Cl",charge:1,poly:!1,name:"klorida",note:"Halida (−1)"},{id:"o",label:"O²⁻",sym:"O",charge:2,poly:!1,name:"oksida",note:"Oksigen (−2)"},{id:"oh",label:"OH⁻",sym:"OH",charge:1,poly:!0,name:"hidroksida",note:"Poliatomik (−1)"},{id:"so4",label:"SO₄²⁻",sym:"SO₄",charge:2,poly:!0,name:"sulfat",note:"Poliatomik (−2)"},{id:"no3",label:"NO₃⁻",sym:"NO₃",charge:1,poly:!0,name:"nitrat",note:"Poliatomik (−1)"},{id:"co3",label:"CO₃²⁻",sym:"CO₃",charge:2,poly:!0,name:"karbonat",note:"Poliatomik (−2)"},{id:"po4",label:"PO₄³⁻",sym:"PO₄",charge:3,poly:!0,name:"fosfat",note:"Poliatomik (−3)"}];function it(t){const e=String(t??"").trim().toLowerCase();return e&&Me.find(a=>a.id===e||a.label.toLowerCase()===e||a.sym.toLowerCase()===e)||Me[0]}function lt(t){const e=String(t??"").trim().toLowerCase();return e&&Ce.find(a=>a.id===e||a.label.toLowerCase()===e||a.sym.toLowerCase()===e)||Ce[0]}function ba(t,e){let a=it(t.defaultCation),n=lt(t.defaultAnion);const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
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
          ${Me.map(s=>`<button type="button" data-cat="${I(s.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] transition cursor-pointer">${I(s.label)}</button>`).join("")}
        </div>
      </div>
      <div>
        <div class="text-[10px] font-semibold uppercase tracking-wider text-muted mb-1">2. Anion (−)</div>
        <div class="flex flex-wrap gap-1.5" data-role="an-list">
          ${Ce.map(s=>`<button type="button" data-an="${I(s.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] transition cursor-pointer">${I(s.label)}</button>`).join("")}
        </div>
      </div>
    </div>

    <div data-role="stage" class="rounded-xl border border-hairline bg-canvas p-3 space-y-3"></div>
  `,e.replaceChildren(o);const l=o.querySelector('[data-role="stage"]'),r=()=>{o.querySelectorAll("button[data-cat]").forEach(O=>{const D=O,z=D.dataset.cat===a.id;D.className=z?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"}),o.querySelectorAll("button[data-an]").forEach(O=>{const D=O,z=D.dataset.an===n.id;D.className=z?"px-2.5 py-1 rounded-lg border border-amberlab bg-amberlab text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"});const s=n.charge,d=a.charge,c=xa(s,d),u=s/c,p=d/c,x=u>1?a.poly?`(${a.sym})${$e(u)}`:`${a.sym}${$e(u)}`:a.sym,m=p>1?n.poly?`(${n.sym})${$e(p)}`:`${n.sym}${$e(p)}`:n.sym,b=`${x}${m}`,g=`${a.name} ${n.name}`,y=u*a.charge,$=p*n.charge,h=76,v=44,w=8,C=Math.max(u,p),H=Math.max(280,C*h+(C-1)*w+120),S=18,A=74,E=Array.from({length:u},(O,D)=>{const z=104+D*(h+w);return`
        <g>
          <rect x="${z}" y="${S}" width="${h}" height="${v}" rx="10" fill="#E6F2F1" stroke="#0F5C59" stroke-width="1.5" />
          <text x="${z+h/2}" y="${S+21}" text-anchor="middle" font-size="13" font-weight="700" fill="#0F5C59" font-family="ui-monospace, monospace">${I(a.label)}</text>
          <text x="${z+h/2}" y="${S+35}" text-anchor="middle" font-size="9.5" fill="#1F4F4D">+${a.charge}</text>
        </g>`}).join(""),L=Array.from({length:p},(O,D)=>{const z=104+D*(h+w);return`
        <g>
          <rect x="${z}" y="${A}" width="${h}" height="${v}" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5" />
          <text x="${z+h/2}" y="${A+21}" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E" font-family="ui-monospace, monospace">${I(n.label)}</text>
          <text x="${z+h/2}" y="${A+35}" text-anchor="middle" font-size="9.5" fill="#92400E">−${n.charge}</text>
        </g>`}).join(""),q=a.poly&&u>1||n.poly&&p>1,K=c>1?`Silang awal ${s} : ${d} disederhanakan ÷ FPB (${c}) → ${u} : ${p}`:`Rasio ${u} : ${p} sudah paling sederhana (FPB = 1)`,F=q?"Aktif — ion poliatomik berjumlah lebih dari 1":a.poly||n.poly?"Tidak perlu — ion poliatomik berjumlah tepat 1":"Tidak perlu — kedua ion monoatomik",T=a.varCharge?`Wajib — ${a.sym} punya lebih dari satu tingkat oksidasi (${a.name})`:`Dilarang — ${a.sym} bermuatan tetap (+${a.charge}), tanpa Romawi`;l.innerHTML=`
      <div class="grid sm:grid-cols-2 gap-3 items-center pb-2.5 border-b border-hairline">
        <div>
          <div class="text-[10px] uppercase tracking-wider text-muted font-semibold">Rumus Empiris Ionik</div>
          <div class="text-2xl font-mono font-bold text-ink tracking-tight" data-role="formula">${I(b)}</div>
        </div>
        <div class="sm:text-right">
          <div class="text-[10px] uppercase tracking-wider text-muted font-semibold">Nama Resmi IUPAC</div>
          <div class="text-lg font-bold text-accent" data-role="iupac-name">${I(g)}</div>
        </div>
      </div>

      <div class="overflow-x-auto">
        <svg viewBox="0 0 ${H} 134" class="w-full max-w-full h-auto" role="img" aria-label="Diagram keseimbangan muatan ${I(b)}">
          <text x="8" y="${S+19}" font-size="10.5" font-weight="600" fill="#0F5C59">Kation × ${u}</text>
          <text x="8" y="${S+34}" font-size="10" fill="#64748B" font-family="ui-monospace, monospace">Total +${y}</text>
          ${E}
          <text x="8" y="${A+19}" font-size="10.5" font-weight="600" fill="#B45309">Anion × ${p}</text>
          <text x="8" y="${A+34}" font-size="10" fill="#64748B" font-family="ui-monospace, monospace">Total −${$}</text>
          ${L}
        </svg>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-surface border border-hairline text-[11px] font-mono">
        <span class="text-ink">Neraca muatan: <strong class="text-accent">+${y}</strong> + (<strong class="text-amberlab">−${$}</strong>) = <strong>0</strong></span>
        <span class="text-muted">${I(a.note)} · ${I(n.note)}</span>
      </div>

      <div class="grid sm:grid-cols-3 gap-2 text-[11px]">
        <div class="rounded-lg border ${c>1?"border-accent/50 bg-accent/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Penyederhanaan FPB</div>
          <div class="text-muted leading-snug mt-0.5">${I(K)}</div>
        </div>
        <div class="rounded-lg border ${q?"border-amberlab/50 bg-amberlab/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Tanda Kurung</div>
          <div class="text-muted leading-snug mt-0.5">${I(F)}</div>
        </div>
        <div class="rounded-lg border ${a.varCharge?"border-accent/50 bg-accent/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Angka Romawi Stock</div>
          <div class="text-muted leading-snug mt-0.5">${I(T)}</div>
        </div>
      </div>
    `},i=s=>{const d=s.target,c=d==null?void 0:d.closest("button[data-cat]");if(c!=null&&c.dataset.cat){a=it(c.dataset.cat),r();return}const u=d==null?void 0:d.closest("button[data-an]");u!=null&&u.dataset.an&&(n=lt(u.dataset.an),r())};return o.addEventListener("click",i),r(),()=>o.removeEventListener("click",i)}const Ne=[{id:"cacl2-ccl4",pill:"CaCl₂ vs CCl₄",heading:"Logam + Nonlogam (Ionik) vs Nonlogam + Nonlogam (Kovalen)",reason:'Ca adalah logam Gol. IIA sehingga CaCl₂ memakai aturan ionik tanpa awalan "di-". Sebaliknya, C dan Cl sama-sama nonlogam sehingga CCl₄ wajib memakai awalan Yunani "tetra-".',wrongNote:'Miskonsepsi umum: menyebut CaCl₂ sebagai "kalsium diklorida".',left:{badge:"IONIK",formula:"CaCl₂",name:"kalsium klorida",subRule:"Tanpa awalan Yunani & tanpa (II)",svgKind:"ionic",dots:[{x:54,y:34,r:15,fill:"#0F5C59",label:"Ca²⁺"},{x:96,y:24,r:11,fill:"#B45309",label:"Cl⁻"},{x:96,y:46,r:11,fill:"#B45309",label:"Cl⁻"}]},right:{badge:"KOVALEN",formula:"CCl₄",name:"karbon tetraklorida",subRule:'Awalan "tetra-" untuk 4 atom Cl',svgKind:"covalent",dots:[{x:75,y:34,r:13,fill:"#334155",label:"C"},{x:46,y:18,r:10,fill:"#0F5C59",label:"Cl"},{x:104,y:18,r:10,fill:"#0F5C59",label:"Cl"},{x:46,y:50,r:10,fill:"#0F5C59",label:"Cl"},{x:104,y:50,r:10,fill:"#0F5C59",label:"Cl"}]}},{id:"co-co2",pill:"CO vs CO₂",heading:'Elisi Huruf Vokal & Larangan Awalan "mono-" pada Unsur Pertama',reason:'Awalan "mono-" tidak pernah dipakai pada unsur pertama (bukan monokarbon). Pada unsur kedua, "mono-" + "oksida" diluluhkan menjadi "monoksida" (bukan "monooksida").',wrongNote:'Miskonsepsi umum: menulis "monokarbon monooksida".',left:{badge:"KOVALEN",formula:"CO",name:"karbon monoksida",subRule:"1 C (tanpa mono-) + 1 O (monoksida)",svgKind:"covalent",dots:[{x:58,y:34,r:13,fill:"#334155",label:"C"},{x:92,y:34,r:12,fill:"#B45309",label:"O"}]},right:{badge:"KOVALEN",formula:"CO₂",name:"karbon dioksida",subRule:"1 C (tanpa mono-) + 2 O (dioksida)",svgKind:"covalent",dots:[{x:75,y:34,r:13,fill:"#334155",label:"C"},{x:44,y:34,r:12,fill:"#B45309",label:"O"},{x:106,y:34,r:12,fill:"#B45309",label:"O"}]}},{id:"n2o4-n2o5",pill:"N₂O₄ vs N₂O₅",heading:"Dua Unsur Nonlogam dengan Indeks Pertama > 1",reason:'Karena jumlah atom N adalah 2 (> 1), unsur pertama memakai awalan "di-". Pada tata nama Indonesia dikenal "tetraoksida / tetroksida" dan "pentaoksida / pentoksida" (peluluhan vokal IUPAC).',wrongNote:"Perhatikan: rasio kovalen TIDAK disederhanakan seperti senyawa ionik (N₂O₄ ≠ NO₂).",left:{badge:"KOVALEN",formula:"N₂O₄",name:"dinitrogen tetraoksida",subRule:"Juga baku: dinitrogen tetroksida",svgKind:"covalent",dots:[{x:58,y:34,r:11,fill:"#0F5C59",label:"N"},{x:92,y:34,r:11,fill:"#0F5C59",label:"N"},{x:38,y:18,r:9,fill:"#B45309",label:"O"},{x:38,y:50,r:9,fill:"#B45309",label:"O"},{x:112,y:18,r:9,fill:"#B45309",label:"O"},{x:112,y:50,r:9,fill:"#B45309",label:"O"}]},right:{badge:"KOVALEN",formula:"N₂O₅",name:"dinitrogen pentaoksida",subRule:"Juga baku: dinitrogen pentoksida",svgKind:"covalent",dots:[{x:53,y:34,r:11,fill:"#0F5C59",label:"N"},{x:97,y:34,r:11,fill:"#0F5C59",label:"N"},{x:75,y:34,r:9,fill:"#B45309",label:"O"},{x:35,y:18,r:9,fill:"#B45309",label:"O"},{x:35,y:50,r:9,fill:"#B45309",label:"O"},{x:115,y:18,r:9,fill:"#B45309",label:"O"},{x:115,y:50,r:9,fill:"#B45309",label:"O"}]}},{id:"fecl2-fecl3",pill:"FeCl₂ vs FeCl₃",heading:"Kation Logam Transisi: Sistem Stock, Bukan Awalan Yunani",reason:'Besi (Fe) adalah logam bermuatan ganda (+2 atau +3). Muatan kation ditandai angka Romawi di dalam kurung tanpa spasi setelah nama logam, bukan awalan "di-" atau "tri-".',wrongNote:'Miskonsepsi umum: menyebut FeCl₃ sebagai "besi triklorida".',left:{badge:"IONIK",formula:"FeCl₂",name:"besi(II) klorida",subRule:"Biloks Fe = +2 (hijau pucat)",svgKind:"ionic",dots:[{x:54,y:34,r:15,fill:"#0F5C59",label:"Fe²⁺"},{x:96,y:23,r:11,fill:"#B45309",label:"Cl⁻"},{x:96,y:45,r:11,fill:"#B45309",label:"Cl⁻"}]},right:{badge:"IONIK",formula:"FeCl₃",name:"besi(III) klorida",subRule:"Biloks Fe = +3 (kuning kecokelatan)",svgKind:"ionic",dots:[{x:52,y:34,r:15,fill:"#92400E",label:"Fe³⁺"},{x:92,y:17,r:10,fill:"#0F5C59",label:"Cl⁻"},{x:106,y:34,r:10,fill:"#0F5C59",label:"Cl⁻"},{x:92,y:51,r:10,fill:"#0F5C59",label:"Cl⁻"}]}},{id:"cuso4-hydrate",pill:"CuSO₄·5H₂O",heading:"Senyawa Hidrat vs Garam Anhidrat (Pengikatan Molekul Air Kristal)",reason:"Tanda titik tengah (·) menandakan 5 molekul H₂O terikat di dalam kisi kristal setiap 1 satuan rumus CuSO₄—bukan operasi perkalian. Saat dipanaskan, air menguap menjadi anhidrat putih.",wrongNote:"Perhatikan: bilangan oksidasi Cu tetap +2 karena H₂O adalah molekul netral (0).",left:{badge:"IONIK",formula:"CuSO₄",name:"tembaga(II) sulfat anhidrat",subRule:"Tanpa air kristal (serbuk putih)",svgKind:"ionic",dots:[{x:56,y:34,r:14,fill:"#64748B",label:"Cu²⁺"},{x:94,y:34,r:15,fill:"#475569",label:"SO₄"}]},right:{badge:"HIDRAT",formula:"CuSO₄·5H₂O",name:"tembaga(II) sulfat pentahidrat",subRule:"5 H₂O kristal (biru azure / terusi)",svgKind:"hydrate",dots:[{x:54,y:34,r:13,fill:"#0F5C59",label:"Cu²⁺"},{x:86,y:34,r:14,fill:"#B45309",label:"SO₄"},{x:118,y:18,r:7,fill:"#2563EB",label:"H₂O"},{x:124,y:34,r:7,fill:"#2563EB",label:"H₂O"},{x:118,y:50,r:7,fill:"#2563EB",label:"H₂O"},{x:30,y:20,r:7,fill:"#2563EB",label:"H₂O"},{x:30,y:48,r:7,fill:"#2563EB",label:"H₂O"}]}}];function fa(t){return t==="IONIK"?"bg-accent/10 text-accent border-accent/30":t==="HIDRAT"?"bg-sky-50 text-sky-800 border-sky-200":"bg-amberlab/10 text-amberlab border-amberlab/30"}function dt(t){const e=t.dots.map(a=>`
        <g>
          <circle cx="${a.x}" cy="${a.y}" r="${a.r}" fill="${a.fill}" opacity="0.92" />
          <text x="${a.x}" y="${a.y+3}" text-anchor="middle" font-size="${a.r<=8?"5.2":"8"}" font-weight="700" fill="#FFFFFF" font-family="ui-monospace, monospace">${I(a.label)}</text>
        </g>`).join("");return`
    <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${fa(t.badge)}">${I(t.badge)}</span>
        <span class="text-base font-mono font-bold text-ink">${I(t.formula)}</span>
      </div>
      <svg viewBox="0 0 150 68" class="w-full h-auto rounded-lg bg-surface border border-hairline/70" role="img" aria-label="Skema partikel ${I(t.formula)}">
        ${e}
      </svg>
      <div>
        <div class="text-sm font-bold text-ink">${I(t.name)}</div>
        <div class="text-[11px] text-muted">${I(t.subRule)}</div>
      </div>
    </div>
  `}function ga(t){let e=Ne[0];const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.innerHTML=`
    <div class="space-y-1">
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Pembeda Kovalen, Ionik Stock, &amp; Hidrat</div>
      <div class="text-[11px] text-muted">Pilih pasangan senyawa yang paling sering tertukar dalam ujian tata nama IUPAC.</div>
    </div>
    <div class="flex flex-wrap gap-1.5" data-role="pills">
      ${Ne.map(r=>`<button type="button" data-case="${I(r.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer">${I(r.pill)}</button>`).join("")}
    </div>
    <div data-role="stage" class="space-y-2.5"></div>
  `,t.replaceChildren(a);const n=a.querySelector('[data-role="stage"]'),o=()=>{a.querySelectorAll("button[data-case]").forEach(r=>{const i=r,s=i.dataset.case===e.id;i.className=s?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"}),n.innerHTML=`
      <div class="text-xs font-semibold text-ink">${I(e.heading)}</div>
      <div class="grid sm:grid-cols-2 gap-2.5">
        ${dt(e.left)}
        ${dt(e.right)}
      </div>
      <div class="rounded-lg border border-hairline bg-canvas p-2.5 text-[11px] leading-relaxed text-ink">
        <strong>Alasan IUPAC:</strong> ${I(e.reason)}
      </div>
      <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 px-2.5 py-1.5 text-[11px] text-ink">
        ${I(e.wrongNote)}
      </div>
    `},l=r=>{var d;const i=(d=r.target)==null?void 0:d.closest("button[data-case]");if(!(i!=null&&i.dataset.case))return;const s=Ne.find(c=>c.id===i.dataset.case);s&&(e=s,o())};return a.addEventListener("click",l),o(),()=>a.removeEventListener("click",l)}function ha(t,e){return String(t.mode||"ionic-builder")==="covalent-hydrates"?ga(e):ba(t,e)}function ue(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const we=[{id:"h2o",label:"H₂ + O₂ → H₂O",reactants:[{formula:"H₂",state:"(g)",atoms:{H:2}},{formula:"O₂",state:"(g)",atoms:{O:2}}],products:[{formula:"H₂O",state:"(l)",atoms:{H:2,O:1}}],solved:[2,1,2],note:"Setarakan O dahulu (koefisien H₂O = 2), lalu sesuaikan H₂ = 2. Indeks dalam rumus tidak boleh diubah."},{id:"nh3",label:"N₂ + H₂ → NH₃",reactants:[{formula:"N₂",state:"(g)",atoms:{N:2}},{formula:"H₂",state:"(g)",atoms:{H:2}}],products:[{formula:"NH₃",state:"(g)",atoms:{N:1,H:3}}],solved:[1,3,2],note:"Proses Haber-Bosch: 2 atom N menghasilkan 2 NH₃ (6 atom H), sehingga diperlukan 3 H₂."},{id:"ch4",label:"CH₄ + O₂ → CO₂ + H₂O",reactants:[{formula:"CH₄",state:"(g)",atoms:{C:1,H:4}},{formula:"O₂",state:"(g)",atoms:{O:2}}],products:[{formula:"CO₂",state:"(g)",atoms:{C:1,O:2}},{formula:"H₂O",state:"(g)",atoms:{H:2,O:1}}],solved:[1,2,1,2],note:"Urutan aman pembakaran hidrokarbon: C → H → O."},{id:"fe2o3",label:"Fe + O₂ → Fe₂O₃",reactants:[{formula:"Fe",state:"(s)",atoms:{Fe:1}},{formula:"O₂",state:"(g)",atoms:{O:2}}],products:[{formula:"Fe₂O₃",state:"(s)",atoms:{Fe:2,O:3}}],solved:[4,3,2],note:"KPK atom O antara 2 dan 3 adalah 6 → 3 O₂ dan 2 Fe₂O₃ → 4 Fe."}];function va(t,e){const a=String(t.defaultReaction||"h2o");let n=we.find(s=>s.id===a)||we[0],o=new Array(n.reactants.length+n.products.length).fill(1);const l=document.createElement("div");l.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",e.replaceChildren(l);const r=()=>{const s={},d={},c=new Set;n.reactants.forEach((b,g)=>{Object.entries(b.atoms).forEach(([y,$])=>{c.add(y),s[y]=(s[y]||0)+$*o[g]})}),n.products.forEach((b,g)=>{const y=n.reactants.length+g;Object.entries(b.atoms).forEach(([$,h])=>{c.add($),d[$]=(d[$]||0)+h*o[y]})});const u=[...c],p=u.every(b=>(s[b]||0)===(d[b]||0)),x=(b,g)=>b.map((y,$)=>{const h=g+$;return`
            <span class="inline-flex items-center gap-1 rounded-lg border border-hairline bg-canvas px-2 py-1">
              <button type="button" data-step="-1" data-idx="${h}" class="w-5 h-5 rounded bg-subtle text-ink font-mono text-xs hover:border-accent border border-transparent cursor-pointer">−</button>
              <span class="w-5 text-center font-mono font-bold text-accent text-sm">${o[h]}</span>
              <button type="button" data-step="1" data-idx="${h}" class="w-5 h-5 rounded bg-subtle text-ink font-mono text-xs hover:border-accent border border-transparent cursor-pointer">+</button>
              <span class="font-mono font-semibold text-sm text-ink ml-0.5">${ue(y.formula)}<span class="text-[10px] text-muted">${ue(y.state)}</span></span>
            </span>`}).join('<span class="font-mono text-muted font-bold px-0.5">+</span>'),m=u.map(b=>{const g=s[b]||0,y=d[b]||0,$=Math.max(1,g,y),h=g===y;return`
          <div class="space-y-1">
            <div class="flex items-center justify-between text-[11px] font-mono">
              <span class="font-bold text-ink">Atom ${ue(b)}</span>
              <span class="${h?"text-accent font-semibold":"text-amberlab font-semibold"}">${g} kiri · ${y} kanan ${h?"(setara)":"(belum sama)"}</span>
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <div class="h-2.5 rounded-full bg-subtle overflow-hidden flex justify-end">
                <div class="h-full rounded-full ${h?"bg-accent":"bg-amberlab"}" style="width:${Math.round(g/$*100)}%"></div>
              </div>
              <div class="h-2.5 rounded-full bg-subtle overflow-hidden">
                <div class="h-full rounded-full ${h?"bg-accent":"bg-amberlab"}" style="width:${Math.round(y/$*100)}%"></div>
              </div>
            </div>
          </div>`}).join("");l.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Neraca Penyetaraan Koefisien</div>
          <div class="text-[11px] text-muted">Atur koefisien kiri dan kanan hingga jumlah setiap atom sama persis.</div>
        </div>
        <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border ${p?"border-accent/40 bg-accent/10 text-accent font-bold":"border-amberlab/40 bg-amberlab/10 text-amberlab font-semibold"}">${p?"PERSAMAAN SETARA":"BELUM SETARA"}</span>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${we.map(b=>`<button type="button" data-rx="${ue(b.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${b.id===n.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:text-ink"}">${ue(b.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-surface p-3 flex flex-wrap items-center justify-center gap-1.5">
        ${x(n.reactants,0)}
        <span class="font-mono font-bold text-ink px-1">→</span>
        ${x(n.products,n.reactants.length)}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5">${m}</div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="text-[11px] text-muted flex-1">${ue(n.note)}</p>
        <div class="flex gap-1.5 shrink-0">
          <button type="button" data-action="solve" class="px-2.5 py-1 rounded-lg border border-accent/40 bg-accent/10 text-accent text-[11px] font-semibold cursor-pointer">Tunjukkan Setara</button>
          <button type="button" data-action="reset" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted text-[11px] cursor-pointer">Reset</button>
        </div>
      </div>
    `},i=s=>{var x;const d=s.target,c=d==null?void 0:d.closest("button[data-rx]");if(c!=null&&c.dataset.rx){const m=we.find(b=>b.id===c.dataset.rx);m&&(n=m,o=new Array(n.reactants.length+n.products.length).fill(1),r());return}const u=d==null?void 0:d.closest("button[data-step]");if((u==null?void 0:u.dataset.idx)!==void 0){const m=Number(u.dataset.idx),b=Number(u.dataset.step);o[m]=Math.max(1,Math.min(8,o[m]+b)),r();return}const p=(x=d==null?void 0:d.closest("button[data-action]"))==null?void 0:x.dataset.action;p==="solve"?(o=[...n.solved],r()):p==="reset"&&(o=new Array(n.reactants.length+n.products.length).fill(1),r())};return l.addEventListener("click",i),r(),()=>l.removeEventListener("click",i)}function ya(t,e){const a=String(t.variant||"nh3");let n=a==="nh3"?2:.04,o=a==="nh3"?3:.06,l=80;const r=a==="gravimetry",i=r?.1:5,s=r?.1:9,d=r?.01:.5,c=r?.01:.5,u=document.createElement("div");u.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",u.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">${r?"Stoikiometri Pengendapan AgCl & Kadar":"Pereaksi Pembatas & Persen Hasil"}</div>
        <div class="text-[11px] text-muted">${r?"Ag⁺(aq) + Cl⁻(aq) → AgCl(s)↓ (Mr AgCl = 143,3 g/mol)":"N₂(g) + 3 H₂(g) → 2 NH₃(g) (Mr NH₃ = 17 g/mol)"}</div>
      </div>
    </div>
    <div class="grid sm:grid-cols-3 gap-2.5 text-[11px]">
      <label class="space-y-1">
        <div class="flex justify-between font-mono"><span>${r?"n(Ag⁺)":"n(N₂)"}</span><strong data-lbl="a" class="text-accent"></strong></div>
        <input data-in="a" type="range" min="0" max="${i}" step="${d}" value="${n}" class="w-full accent-accent" />
      </label>
      <label class="space-y-1">
        <div class="flex justify-between font-mono"><span>${r?"n(Cl⁻)":"n(H₂)"}</span><strong data-lbl="b" class="text-amberlab"></strong></div>
        <input data-in="b" type="range" min="0" max="${s}" step="${c}" value="${o}" class="w-full accent-accent" />
      </label>
      <label class="space-y-1">
        <div class="flex justify-between font-mono"><span>Persen hasil</span><strong data-lbl="y" class="text-ink"></strong></div>
        <input data-in="y" type="range" min="20" max="100" step="5" value="${l}" class="w-full accent-accent" />
      </label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5"></div>
  `,e.replaceChildren(u);const p=u.querySelector('[data-role="out"]'),x=u.querySelector('[data-lbl="a"]'),m=u.querySelector('[data-lbl="b"]'),b=u.querySelector('[data-lbl="y"]'),g=(h,v=2)=>h.toFixed(v).replace(".",","),y=()=>{const v=r?1:3,w=r?1:2,C=r?143.3:17,H=n/1,S=o/v,A=Math.min(H,S),E=H===S?"Tepat habis (stoikiometris)":H<S?r?"Ag⁺ (pembatas)":"N₂ (pembatas)":r?"Cl⁻ (pembatas)":"H₂ (pembatas)",L=Math.max(0,n-A*1),q=Math.max(0,o-A*v),K=A*w,F=K*C,T=F*(l/100);x.textContent=`${g(n,r?2:1)} mol`,m.textContent=`${g(o,r?2:1)} mol`,b.textContent=`${l}%`;const O=F>0?Math.round(T/F*100):0;p.innerHTML=`
      <div class="grid sm:grid-cols-3 gap-2 text-xs">
        <div class="rounded-lg border border-hairline bg-surface p-2">
          <div class="text-[10px] uppercase tracking-wider text-muted font-mono">Pereaksi Pembatas</div>
          <div class="font-bold text-accent mt-0.5">${ue(E)}</div>
        </div>
        <div class="rounded-lg border border-hairline bg-surface p-2">
          <div class="text-[10px] uppercase tracking-wider text-muted font-mono">Hasil Teoretis</div>
          <div class="font-mono font-bold text-ink mt-0.5">${g(F,2)} g (${g(K,2)} mol)</div>
        </div>
        <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 p-2">
          <div class="text-[10px] uppercase tracking-wider text-muted font-mono">Hasil Aktual (${l}%)</div>
          <div class="font-mono font-bold text-amberlab mt-0.5">${g(T,2)} g</div>
        </div>
      </div>
      <div class="space-y-1 text-[11px] font-mono">
        <div class="flex justify-between text-muted"><span>Perbandingan massa aktual terhadap teoretis</span><span>${O}%</span></div>
        <div class="h-3 rounded-full bg-subtle overflow-hidden">
          <div class="h-full rounded-full bg-accent transition-all" style="width:${O}%"></div>
        </div>
      </div>
      <div class="text-[11px] text-muted font-mono">
        Sisa pereaksi: ${r?"Ag⁺":"N₂"} = ${g(L,r?2:1)} mol · ${r?"Cl⁻":"H₂"} = ${g(q,r?2:1)} mol.
      </div>
    `},$=h=>{const v=h.target;v!=null&&v.dataset.in&&(v.dataset.in==="a"&&(n=Number(v.value)),v.dataset.in==="b"&&(o=Number(v.value)),v.dataset.in==="y"&&(l=Number(v.value)),y())};return u.addEventListener("input",$),y(),()=>u.removeEventListener("input",$)}function ka(t,e){return String(t.mode||"balancer")==="limiting-yield"?ya(t,e):va(t,e)}function U(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $a(t){let e=6,a=6;const n={1:"H",2:"He",3:"Li",4:"Be",5:"B",6:"C",7:"N",8:"O",9:"F",10:"Ne",11:"Na",12:"Mg"},o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Perakit Notasi Atom, Isotop, Isobar &amp; Isoton</div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Proton (Z)</span><strong data-lbl="z" class="text-accent"></strong></div><input data-in="z" type="range" min="1" max="12" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Neutron (n)</span><strong data-lbl="n" class="text-amberlab"></strong></div><input data-in="n" type="range" min="0" max="14" value="${a}" class="w-full accent-accent" /></label>
    </div>
    <div class="flex flex-wrap gap-1.5">
      <button type="button" data-pre="6,6" class="px-2 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">¹²C</button>
      <button type="button" data-pre="6,8" class="px-2 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">¹⁴C (Isotop)</button>
      <button type="button" data-pre="7,7" class="px-2 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">¹⁴N (Isobar ¹⁴C)</button>
      <button type="button" data-pre="8,8" class="px-2 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">¹⁶O (Isoton ¹⁴C)</button>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(o);const l=o.querySelector('[data-role="out"]'),r=o.querySelector('[data-lbl="z"]'),i=o.querySelector('[data-lbl="n"]'),s=()=>{const u=e+a,p=n[e]||"X";r.textContent=`${e}`,i.textContent=`${a}`;let x="Bandingkan dengan ¹⁴C (Z=6, A=14, n=8)";e===6&&u===14?x="Referensi: Karbon-14 (radioaktif penentuan umur fosil)":e===6?x="Isotop dengan ¹⁴C (proton Z sama, neutron berbeda)":u===14?x="Isobar dengan ¹⁴C (nomor massa A sama, unsur berbeda)":a===8&&(x="Isoton dengan ¹⁴C (jumlah neutron n = 8 sama)"),l.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="px-3 py-2 rounded-xl border border-accent/40 bg-accent/5 font-mono leading-none flex items-center gap-1">
            <div class="flex flex-col text-right text-xs font-bold text-amberlab"><span>${u}</span><span class="text-accent mt-1">${e}</span></div>
            <div class="text-3xl font-bold text-ink">${U(p)}</div>
          </div>
          <div class="text-xs space-y-0.5">
            <div class="font-semibold text-ink">Atom netral ${U(p)}-${u}</div>
            <div class="font-mono text-muted">p⁺ = ${e} · e⁻ = ${e} · n⁰ = ${a}</div>
            <div class="font-mono text-[11px] text-accent">A = Z + n = ${e} + ${a} = ${u}</div>
          </div>
        </div>
        <div class="text-[11px] rounded-lg border border-hairline bg-surface px-2.5 py-1.5 text-ink">${U(x)}</div>
      </div>
    `},d=u=>{const p=u.target;p!=null&&p.dataset.in&&(p.dataset.in==="z"&&(e=Number(p.value)),p.dataset.in==="n"&&(a=Number(p.value)),s())},c=u=>{var b;const p=(b=u.target)==null?void 0:b.closest("button[data-pre]");if(!(p!=null&&p.dataset.pre))return;const[x,m]=p.dataset.pre.split(",").map(Number);e=x,a=m,o.querySelector('input[data-in="z"]').value=String(e),o.querySelector('input[data-in="n"]').value=String(a),s()};return o.addEventListener("input",d),o.addEventListener("click",c),s(),()=>{o.removeEventListener("input",d),o.removeEventListener("click",c)}}function wa(t){const e=[{z:6,sym:"C",cfg:"1s² 2s² 2p²",last:"2p²",n:2,l:1,m:"0",s:"+½",sub:"2p",boxes:[["↑","↓"],["↑"],["↑"],[]],note:"Aturan Hund: 2 elektron di 2p menempati orbital berbeda dengan spin sejajar."},{z:7,sym:"N",cfg:"1s² 2s² 2p³",last:"2p³",n:2,l:1,m:"+1",s:"+½",sub:"2p",boxes:[["↑"],["↑"],["↑"]],note:"Subkulit 2p setengah penuh (3 elektron tak berpasangan) — relatif stabil."},{z:8,sym:"O",cfg:"1s² 2s² 2p⁴",last:"2p⁴",n:2,l:1,m:"−1",s:"−½",sub:"2p",boxes:[["↑","↓"],["↑"],["↑"]],note:"Elektron ke-4 mulai berpasangan di orbital m = −1 dengan spin berlawanan."},{z:24,sym:"Cr",cfg:"[Ar] 4s¹ 3d⁵",last:"3d⁵",n:3,l:2,m:"+2",s:"+½",sub:"3d",boxes:[["↑"],["↑"],["↑"],["↑"],["↑"]],note:"Pengecualian kestabilan setengah penuh: [Ar] 4s¹ 3d⁵ (bukan 4s² 3d⁴)."},{z:26,sym:"Fe",cfg:"[Ar] 4s² 3d⁶",last:"3d⁶",n:3,l:2,m:"−2",s:"−½",sub:"3d",boxes:[["↑","↓"],["↑"],["↑"],["↑"],["↑"]],note:"4 elektron tak berpasangan di subkulit 3d menyebabkan Fe bersifat feromagnetik."},{z:29,sym:"Cu",cfg:"[Ar] 4s¹ 3d¹⁰",last:"3d¹⁰",n:3,l:2,m:"+2",s:"−½",sub:"3d",boxes:[["↑","↓"],["↑","↓"],["↑","↓"],["↑","↓"],["↑","↓"]],note:"Pengecualian kestabilan penuh: [Ar] 4s¹ 3d¹⁰ (bukan 4s² 3d⁹)."}];let a=e[0];const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=a.sub==="3d"?5:3,i=r===5?["−2","−1","0","+1","+2"]:["−1","0","+1"],s=Array.from({length:r},(d,c)=>{const u=(a.boxes[c]||[]).join("");return`
        <div class="flex flex-col items-center gap-1">
          <div class="w-11 h-10 rounded-lg border border-accent/50 bg-surface flex items-center justify-center font-mono text-sm font-bold text-ink">${U(u)}</div>
          <span class="font-mono text-[10px] text-muted">m=${i[c]}</span>
        </div>`}).join("");n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Diagram Orbital &amp; Bilangan Kuantum Elektron Terakhir</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map(d=>`<button type="button" data-z="${d.z}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${d.z===a.z?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${d.z} ${d.sym}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-3">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div class="font-mono text-sm font-bold text-ink">${a.z}${a.sym}: ${U(a.cfg)}</div>
          <div class="font-mono text-[11px] text-accent">Elektron terakhir: ${U(a.last)}</div>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-mono text-xs font-semibold text-muted mr-1">${U(a.sub)}</span>
          ${s}
        </div>
        <div class="grid grid-cols-4 gap-2 text-center font-mono text-xs">
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">n (kulit)</div><div class="font-bold text-accent">${a.n}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">l (subkulit)</div><div class="font-bold text-ink">${a.l}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">m (orbital)</div><div class="font-bold text-amberlab">${U(a.m)}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">s (spin)</div><div class="font-bold text-ink">${U(a.s)}</div></div>
        </div>
        <p class="text-[11px] text-muted leading-relaxed">${U(a.note)}</p>
      </div>
    `},l=r=>{var d;const i=(d=r.target)==null?void 0:d.closest("button[data-z]");if(!(i!=null&&i.dataset.z))return;const s=e.find(c=>c.z===Number(i.dataset.z));s&&(a=s,o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Ma(t){const e=[{id:"radius",label:"Jari-jari Atom",unit:"pm",vals:[186,160,143,117,110,104,99],desc:"Menurun ke kanan (muatan inti efektif Z_eff meningkat menarik kulit elektron lebih kuat)."},{id:"ie",label:"Energi Ionisasi 1",unit:"kJ/mol",vals:[496,738,578,787,1012,1e3,1251],desc:"Cenderung naik ke kanan (perhatikan anomali kecil Mg→Al dan P→S karena kestabilan subkulit)."},{id:"en",label:"Keelektronegatifan",unit:"Pauling",vals:[.93,1.31,1.61,1.9,2.19,2.58,3.16],desc:"Meningkat tajam dari logam alkali Na menuju halogen Cl (kecenderungan menarik elektron ikatan)."}],a=["Na","Mg","Al","Si","P","S","Cl"];let n=e[0];const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(o);const l=()=>{const i=Math.max(...n.vals),s=a.map((d,c)=>{const u=Math.max(12,Math.round(n.vals[c]/i*100));return`
        <div class="flex flex-col items-center gap-1 flex-1 min-w-0">
          <span class="font-mono text-[10px] text-ink font-semibold">${n.vals[c]}</span>
          <div class="w-full h-24 rounded-t-lg bg-subtle flex items-end overflow-hidden">
            <div class="w-full rounded-t-lg bg-accent transition-all" style="height:${u}%"></div>
          </div>
          <span class="font-mono text-xs font-bold text-ink">${d}</span>
        </div>`}).join("");o.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Grafik Tren Keperiodikan Periode 3 (Na → Cl)</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map(d=>`<button type="button" data-prop="${d.id}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${d.id===n.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${U(d.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5">
        <div class="text-[10px] font-mono text-muted">Satuan: ${U(n.unit)}</div>
        <div class="flex items-end gap-1.5">${s}</div>
        <p class="text-[11px] text-muted leading-relaxed">${U(n.desc)}</p>
      </div>
    `},r=i=>{var c;const s=(c=i.target)==null?void 0:c.closest("button[data-prop]");if(!(s!=null&&s.dataset.prop))return;const d=e.find(u=>u.id===s.dataset.prop);d&&(n=d,l())};return o.addEventListener("click",r),l(),()=>o.removeEventListener("click",r)}function Ca(t){const e=[{formula:"Na₂O",el:"Na",sifat:"Basa kuat",ikatan:"Ionik",ph:"13",color:"#0F5C59",note:"Bereaksi cepat dengan air membentuk NaOH."},{formula:"MgO",el:"Mg",sifat:"Basa lemah",ikatan:"Ionik",ph:"9",color:"#1A7A75",note:"Sukar larut; dipakai sebagai antasida ringan."},{formula:"Al₂O₃",el:"Al",sifat:"Amfoter",ikatan:"Ionik-kovalen",ph:"7",color:"#64748B",note:"Bereaksi dengan asam (HCl) maupun basa kuat (NaOH)."},{formula:"SiO₂",el:"Si",sifat:"Asam sangat lemah",ikatan:"Kovalen raksasa",ph:"7",color:"#78716C",note:"Tidak larut dalam air; bereaksi dengan NaOH pekat panas."},{formula:"P₄O₁₀",el:"P",sifat:"Asam lemah–sedang",ikatan:"Kovalen",ph:"2",color:"#D97706",note:"Dengan air membentuk H₃PO₄."},{formula:"SO₃",el:"S",sifat:"Asam kuat",ikatan:"Kovalen",ph:"1",color:"#B45309",note:"Dengan air membentuk H₂SO₄ (hujan asam)."},{formula:"Cl₂O₇",el:"Cl",sifat:"Asam sangat kuat",ikatan:"Kovalen",ph:"0,5",color:"#991B1B",note:"Dengan air membentuk HClO₄ (asam perklorat)."}];let a=2;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Perubahan Sifat Asam–Basa Oksida Periode 3</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,s)=>`<button type="button" data-ox="${s}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${s===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${U(i.formula)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-mono text-xl font-bold text-ink">${U(r.formula)}</div>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold text-white" style="background:${r.color}">${U(r.sifat)}</span>
        </div>
        <div class="grid sm:grid-cols-2 gap-2 text-xs font-mono">
          <div class="rounded-lg border border-hairline bg-surface p-2"><span class="text-muted">Jenis ikatan:</span> <strong>${U(r.ikatan)}</strong></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><span class="text-muted">Perkiraan pH larutan:</span> <strong>~${U(r.ph)}</strong></div>
        </div>
        <p class="text-[11px] text-muted leading-relaxed">${U(r.note)}</p>
      </div>
    `},l=r=>{var s;const i=(s=r.target)==null?void 0:s.closest("button[data-ox]");(i==null?void 0:i.dataset.ox)!==void 0&&(a=Number(i.dataset.ox),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Sa(t,e){const a=String(t.mode||"trends");return a==="isotopes"?$a(e):a==="quantum"?wa(e):a==="period3-oxides"?Ca(e):Ma(e)}function pe(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ea(t){let e=300,a=!1;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Distribusi Energi Tumbukan &amp; Pengaruh Katalis</div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px] items-center">
      <label class="space-y-1">
        <div class="flex justify-between font-mono"><span>Suhu (T)</span><strong data-lbl="t" class="text-accent"></strong></div>
        <input data-in="t" type="range" min="250" max="500" step="25" value="${e}" class="w-full accent-accent" />
      </label>
      <div class="flex items-center gap-2">
        <button type="button" data-cat="off" class="px-2.5 py-1.5 rounded-lg border text-[11px] cursor-pointer">Tanpa Katalis</button>
        <button type="button" data-cat="on" class="px-2.5 py-1.5 rounded-lg border text-[11px] cursor-pointer">Dengan Katalis</button>
      </div>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2"></div>
  `,t.replaceChildren(n);const o=n.querySelector('[data-role="out"]'),l=n.querySelector('[data-lbl="t"]'),r=()=>{l.textContent=`${e} K`,n.querySelectorAll("button[data-cat]").forEach(m=>{const b=m,g=b.dataset.cat==="on"===a;b.className=g?"px-2.5 py-1.5 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold cursor-pointer":"px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas text-muted text-[11px] cursor-pointer"});const d=a?162:210,c=(e-250)/250,u=76+c*52,p=40+c*22,x=Math.min(85,Math.round(8+c*34+(a?24:0)));o.innerHTML=`
      <svg viewBox="0 0 320 120" class="w-full h-auto" role="img" aria-label="Kurva Maxwell-Boltzmann">
        <line x1="24" y1="100" x2="304" y2="100" stroke="#94A3B8" stroke-width="1.2" />
        <line x1="24" y1="16" x2="24" y2="100" stroke="#94A3B8" stroke-width="1.2" />
        <path d="M24,100 Q${u-18},${p-22} ${u},${p} T295,98" fill="rgba(15,92,89,0.12)" stroke="#0F5C59" stroke-width="2" />
        <line x1="${d}" y1="16" x2="${d}" y2="100" stroke="${a?"#B45309":"#DC2626"}" stroke-width="2" stroke-dasharray="4 3" />
        <text x="${d+4}" y="26" font-size="9.5" font-weight="700" fill="${a?"#B45309":"#DC2626"}" font-family="ui-monospace, monospace">${a?"Ea katalis":"Ea awal"}</text>
        <text x="164" y="114" font-size="9.5" text-anchor="middle" fill="#64748B">Energi Kinetik Molekul →</text>
      </svg>
      <div class="grid sm:grid-cols-2 gap-2 text-xs font-mono">
        <div class="rounded-lg border border-hairline bg-surface p-2">Fraksi tumbukan efektif (E ≥ Ea): <strong class="text-accent">${x}%</strong></div>
        <div class="rounded-lg border border-hairline bg-surface p-2">Status Ea: <strong class="${a?"text-amberlab":"text-ink"}">${a?"Turun (jalur baru)":"Tetap"}</strong></div>
      </div>
    `},i=d=>{const c=d.target;(c==null?void 0:c.dataset.in)==="t"&&(e=Number(c.value),r())},s=d=>{var u;const c=(u=d.target)==null?void 0:u.closest("button[data-cat]");c!=null&&c.dataset.cat&&(a=c.dataset.cat==="on",r())};return n.addEventListener("input",i),n.addEventListener("click",s),r(),()=>{n.removeEventListener("input",i),n.removeEventListener("click",s)}}function La(t){const e=[{o:0,label:"Orde 0",eq:"v = k",half:"t₁/₂ = [A]₀ / (2k)",pts:"20,20 120,45 220,70 300,90",note:"Laju konstan; tidak dipengaruhi perubahan konsentrasi [A]."},{o:1,label:"Orde 1",eq:"v = k[A]",half:"t₁/₂ = 0,693 / k (konstan!)",pts:"20,20 75,46 130,65 185,78 240,87 300,93",note:"Waktu paruh t₁/₂ tetap berapa pun konsentrasi awal [A]₀."},{o:2,label:"Orde 2",eq:"v = k[A]²",half:"t₁/₂ = 1 / (k[A]₀)",pts:"20,20 48,54 88,73 145,84 220,91 300,94",note:"Konsentrasi awal digandakan → laju menjadi 4× lipat; t₁/₂ berbanding terbalik dengan [A]₀."}];let a=e[1];const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Profil Peluruhan Konsentrasi &amp; Waktu Paruh per Orde</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map(r=>`<button type="button" data-ord="${r.o}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${r.o===a.o?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${pe(r.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="flex flex-wrap justify-between gap-2 font-mono text-xs">
          <strong class="text-ink">${pe(a.eq)}</strong>
          <strong class="text-amberlab">${pe(a.half)}</strong>
        </div>
        <svg viewBox="0 0 320 112" class="w-full h-auto" role="img" aria-label="Kurva ${pe(a.label)}">
          <line x1="20" y1="96" x2="306" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <line x1="20" y1="12" x2="20" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <polyline points="${a.pts}" fill="none" stroke="#0F5C59" stroke-width="2.5" />
          <text x="163" y="109" font-size="9.5" text-anchor="middle" fill="#64748B">Waktu (t) →</text>
          <text x="26" y="18" font-size="9.5" fill="#0F5C59">[A]</text>
        </svg>
        <p class="text-[11px] text-muted">${pe(a.note)}</p>
      </div>
    `},l=r=>{var d;const i=(d=r.target)==null?void 0:d.closest("button[data-ord]");if((i==null?void 0:i.dataset.ord)===void 0)return;const s=e.find(c=>c.o===Number(i.dataset.ord));s&&(a=s,o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Ha(t){let e="normal";const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(a);const n=()=>{const l=e==="noncomp"?56:86,r=e==="comp"?68:28,i=[];for(let c=0;c<=260;c+=20){const u=c/2,p=l*u/(r+u);i.push(`${24+c},${96-p}`)}const s=[];for(let c=0;c<=260;c+=20){const u=c/2,p=86*u/(28+u);s.push(`${24+c},${96-p}`)}const d=e==="normal"?{title:"Enzim Normal",desc:"Vmax tetap, Km menunjukkan afinitas substrat (Km kecil = afinitas tinggi)."}:e==="comp"?{title:"Inhibitor Kompetitif",desc:"Bersaing di sisi aktif: Km naik (terlihat), tetapi Vmax tetap tercapai pada [S] sangat tinggi."}:{title:"Inhibitor Nonkompetitif",desc:"Mengikat sisi alosterik: Vmax turun, tetapi nilai Km tidak berubah."};a.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Kinetika Enzim Michaelis–Menten</div>
      <div class="flex flex-wrap gap-1.5">
        ${[["normal","Normal"],["comp","Inhibitor Kompetitif"],["noncomp","Inhibitor Nonkompetitif"]].map(([c,u])=>`<button type="button" data-mm="${c}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${c===e?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${u}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <svg viewBox="0 0 304 112" class="w-full h-auto" role="img" aria-label="Kurva Michaelis-Menten">
          <line x1="24" y1="96" x2="292" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <line x1="24" y1="8" x2="24" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <polyline points="${s.join(" ")}" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3" />
          <polyline points="${i.join(" ")}" fill="none" stroke="#0F5C59" stroke-width="2.5" />
          <text x="158" y="109" font-size="9.5" text-anchor="middle" fill="#64748B">Konsentrasi Substrat [S] →</text>
          <text x="30" y="18" font-size="9" fill="#0F5C59">v</text>
        </svg>
        <div class="text-xs font-semibold text-ink">${pe(d.title)}</div>
        <p class="text-[11px] text-muted">${pe(d.desc)}</p>
      </div>
    `},o=l=>{var i;const r=(i=l.target)==null?void 0:i.closest("button[data-mm]");r!=null&&r.dataset.mm&&(e=r.dataset.mm,n())};return a.addEventListener("click",o),n(),()=>a.removeEventListener("click",o)}function Aa(t,e){const a=String(t.mode||"collision-arrhenius");return a==="rate-law"?La(e):a==="enzyme-mm"?Ha(e):Ea(e)}function W(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ba(t){let e=2,a=50,n=250;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Kalkulator Pengenceran (M₁·V₁ = M₂·V₂)</div>
    <div class="grid sm:grid-cols-3 gap-2.5 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>M₁ (awal)</span><strong data-lbl="m1" class="text-accent"></strong></div><input data-in="m1" type="range" min="0.5" max="6" step="0.5" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>V₁ (mL)</span><strong data-lbl="v1" class="text-ink"></strong></div><input data-in="v1" type="range" min="10" max="100" step="10" value="${a}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>V₂ (total mL)</span><strong data-lbl="v2" class="text-amberlab"></strong></div><input data-in="v2" type="range" min="100" max="500" step="50" value="${n}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(o);const l=o.querySelector('[data-role="out"]'),r=()=>{const s=Math.max(a,n),d=e*a/s,c=s-a;o.querySelector('[data-lbl="m1"]').textContent=`${e.toFixed(1).replace(".",",")} M`,o.querySelector('[data-lbl="v1"]').textContent=`${a} mL`,o.querySelector('[data-lbl="v2"]').textContent=`${s} mL`,l.innerHTML=`
      <div class="grid sm:grid-cols-3 gap-2 text-xs font-mono">
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Mol zat terlarut</div><div class="font-bold text-ink">${(e*a/1e3).toFixed(3).replace(".",",")} mol (tetap)</div></div>
        <div class="rounded-lg border border-accent/40 bg-accent/5 p-2"><div class="text-[10px] text-muted">Konsentrasi akhir M₂</div><div class="font-bold text-accent">${d.toFixed(2).replace(".",",")} M</div></div>
        <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 p-2"><div class="text-[10px] text-muted">Volume air ditambahkan</div><div class="font-bold text-amberlab">${c} mL</div></div>
      </div>`},i=s=>{const d=s.target;d!=null&&d.dataset.in&&(d.dataset.in==="m1"&&(e=Number(d.value)),d.dataset.in==="v1"&&(a=Number(d.value)),d.dataset.in==="v2"&&(n=Number(d.value)),r())};return o.addEventListener("input",i),r(),()=>o.removeEventListener("input",i)}function Na(t){let e=0;const a=4.74,n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Uji Ketahanan pH Buffer (CH₃COOH / CH₃COO⁻ · pKa = 4,74)</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Penambahan Asam/Basa kuat (mol/L)</span><strong data-lbl="add" class="text-accent"></strong></div>
      <input data-in="add" type="range" min="-0.05" max="0.05" step="0.01" value="0" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(n);const o=n.querySelector('[data-role="out"]'),l=()=>{const i=Math.max(.01,.1+e),s=Math.max(.01,.1-e),d=a+Math.log10(s/i),c=Math.abs(e)<.001?7:e>0?-Math.log10(e):14+Math.log10(-e),u=Math.abs(e)<.001?"0,00 mol (awal)":e>0?`+${e.toFixed(2).replace(".",",")} mol H⁺`:`+${(-e).toFixed(2).replace(".",",")} mol OH⁻`;n.querySelector('[data-lbl="add"]').textContent=u,o.innerHTML=`
      <div class="grid sm:grid-cols-2 gap-2.5 text-xs">
        <div class="rounded-lg border border-accent/40 bg-accent/5 p-2.5">
          <div class="text-[10px] font-mono uppercase text-muted">pH Larutan Buffer</div>
          <div class="text-2xl font-mono font-bold text-accent">${d.toFixed(2).replace(".",",")}</div>
          <div class="text-[11px] font-mono text-muted">[HA]=${i.toFixed(2)} M · [A⁻]=${s.toFixed(2)} M</div>
        </div>
        <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 p-2.5">
          <div class="text-[10px] font-mono uppercase text-muted">Pembanding: Air Murni</div>
          <div class="text-2xl font-mono font-bold text-amberlab">${c.toFixed(2).replace(".",",")}</div>
          <div class="text-[11px] text-muted">Berubah drastis tanpa pasangan asam–basa konjugasi.</div>
        </div>
      </div>`},r=i=>{const s=i.target;(s==null?void 0:s.dataset.in)==="add"&&(e=Number(s.value),l())};return n.addEventListener("input",r),l(),()=>n.removeEventListener("input",r)}function Fa(t){const e=[{formula:"NaCl",jenis:"AK + BK",sifat:"Netral (pH = 7)",hyd:"Tidak terhidrolisis",note:"Ion Na⁺ dan Cl⁻ tidak bereaksi dengan air."},{formula:"CH₃COONa",jenis:"AL + BK",sifat:"Basa (pH > 7)",hyd:"Hidrolisis parsial anion",note:"CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (melepas OH⁻)."},{formula:"NH₄Cl",jenis:"AK + BL",sifat:"Asam (pH < 7)",hyd:"Hidrolisis parsial kation",note:"NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ (melepas H₃O⁺)."},{formula:"CH₃COONH₄",jenis:"AL + BL",sifat:"Tergantung Ka vs Kb",hyd:"Hidrolisis total",note:"Ka ≈ Kb (1,8×10⁻⁵) → pH ≈ 7; bila Ka > Kb bersifat asam."}];let a=1;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Penguji Sifat Hidrolisis 4 Jenis Garam</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,s)=>`<button type="button" data-s="${s}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${s===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${W(i.formula)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 text-xs">
        <div class="flex flex-wrap justify-between gap-2">
          <strong class="font-mono text-lg text-ink">${W(r.formula)} (${W(r.jenis)})</strong>
          <span class="px-2.5 py-0.5 rounded-full border border-accent/40 bg-accent/10 font-mono text-accent font-semibold">${W(r.sifat)}</span>
        </div>
        <div class="font-mono text-amberlab">${W(r.hyd)}</div>
        <p class="text-[11px] text-muted">${W(r.note)}</p>
      </div>`},l=r=>{var s;const i=(s=r.target)==null?void 0:s.closest("button[data-s]");(i==null?void 0:i.dataset.s)!==void 0&&(a=Number(i.dataset.s),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Ta(t){let e=-5,a=-5;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Detektor Pengendapan AgCl (Ksp = 1,8 × 10⁻¹⁰)</div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>[Ag⁺] = 10ˣ M</span><strong data-lbl="ag" class="text-accent"></strong></div><input data-in="ag" type="range" min="-8" max="-2" step="0.5" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>[Cl⁻] = 10ʸ M</span><strong data-lbl="cl" class="text-amberlab"></strong></div><input data-in="cl" type="range" min="-8" max="-2" step="0.5" value="${a}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(n);const o=n.querySelector('[data-role="out"]'),l=()=>{const i=e+a,s=Math.pow(10,i),d=18e-11,c=s<d*.99?{lbl:"BELUM JENUH (Larut sempurna)",cls:"text-accent",desc:"Qsp < Ksp — ion tetap larut tanpa endapan."}:s>d*1.01?{lbl:"LEWAT JENUH (Terbentuk endapan AgCl↓)",cls:"text-amberlab",desc:"Qsp > Ksp — reaksi bergeser membentuk padatan putih AgCl."}:{lbl:"TEPAT JENUH (Setimbang)",cls:"text-ink",desc:"Qsp = Ksp — batas tepat mulai mengendap."};n.querySelector('[data-lbl="ag"]').textContent=`10^${e} M`,n.querySelector('[data-lbl="cl"]').textContent=`10^${a} M`,o.innerHTML=`
      <div class="space-y-1.5 text-xs">
        <div class="font-mono">Qsp = [Ag⁺][Cl⁻] = <strong>${s.toExponential(1)}</strong> · Ksp = <strong>1,8×10⁻¹⁰</strong></div>
        <div class="font-bold ${c.cls}">${W(c.lbl)}</div>
        <p class="text-[11px] text-muted">${W(c.desc)}</p>
      </div>`},r=i=>{const s=i.target;s!=null&&s.dataset.in&&(s.dataset.in==="ag"&&(e=Number(s.value)),s.dataset.in==="cl"&&(a=Number(s.value)),l())};return n.addEventListener("input",r),l(),()=>n.removeEventListener("input",r)}function ja(t){const e=[{id:"larutan",label:"Larutan Sejati",size:"< 1 nm",tyndall:"Tidak menghamburkan cahaya",sep:"Tak dapat disaring",ex:"Air garam, larutan gula"},{id:"koloid",label:"Koloid",size:"1–100 nm",tyndall:"Efek Tyndall positif (tampak berkas)",sep:"Hanya penyaring ultra",ex:"Susu, santan, kabut, asap"},{id:"suspensi",label:"Suspensi",size:"> 100 nm",tyndall:"Keruh / mengendap",sep:"Dapat disaring kertas saring",ex:"Air kopi, pasir + air"}];let a=1;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a],i=a===0?.08:a===1?.72:.35;n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Perbandingan Larutan, Koloid &amp; Suspensi (Uji Tyndall)</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,d)=>`<button type="button" data-c="${d}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${d===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${W(s.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5">
        <svg viewBox="0 0 300 72" class="w-full h-auto rounded-lg bg-slate-900" role="img" aria-label="Berkas cahaya ${W(r.label)}">
          <rect x="8" y="28" width="26" height="16" rx="3" fill="#475569" />
          <rect x="92" y="10" width="116" height="52" rx="6" fill="rgba(226,232,240,0.16)" stroke="#CBD5E1" />
          <line x1="34" y1="36" x2="92" y2="36" stroke="#FBBF24" stroke-width="5" opacity="0.85" />
          <line x1="92" y1="36" x2="208" y2="36" stroke="#FDE047" stroke-width="${a===1?10:5}" opacity="${i}" />
          <line x1="208" y1="36" x2="290" y2="36" stroke="#FBBF24" stroke-width="4" opacity="${a===2?.2:.8}" />
        </svg>
        <div class="grid sm:grid-cols-3 gap-2 text-[11px]">
          <div class="rounded-lg border border-hairline bg-surface p-2"><strong>Ukuran:</strong> ${W(r.size)}</div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><strong>Uji Tyndall:</strong> ${W(r.tyndall)}</div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><strong>Contoh:</strong> ${W(r.ex)}</div>
        </div>
      </div>`},l=r=>{var s;const i=(s=r.target)==null?void 0:s.closest("button[data-c]");(i==null?void 0:i.dataset.c)!==void 0&&(a=Number(i.dataset.c),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Oa(t,e){const a=String(t.mode||"buffer");return a==="dilution-electrolyte"?Ba(e):a==="hydrolysis"?Fa(e):a==="ksp"?Ta(e):a==="colloid"?ja(e):Na(e)}function Y(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Pa(t){const e=[{label:"Cl₂ (Cl–Cl)",en1:3.16,en2:3.16,jenis:"Kovalen Nonpolar",note:"ΔEN = 0; pasangan elektron tertarik sama kuat."},{label:"HCl (H–Cl)",en1:2.2,en2:3.16,jenis:"Kovalen Polar",note:"ΔEN = 0,96; elektron condong ke Cl (δ−), H bermuatan δ+."},{label:"H₂O (O–H)",en1:2.2,en2:3.44,jenis:"Kovalen Polar (Ikatan H)",note:"ΔEN = 1,24; bentuk bengkok menyebabkan momen dipol netto ≠ 0."},{label:"NaCl (Na⁺Cl⁻)",en1:.93,en2:3.16,jenis:"Ionik",note:"ΔEN = 2,23 (> 1,7); serah-terima elektron membentuk kisi ion."}];let a=1;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a],i=Math.abs(r.en2-r.en1),s=Math.min(96,Math.round(i/3*100));n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Skala Selisih Keelektronegatifan (ΔEN) &amp; Jenis Ikatan</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((d,c)=>`<button type="button" data-p="${c}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${c===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${Y(d.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5">
        <div class="relative h-4 rounded-full bg-gradient-to-r from-slate-300 via-teal-400 to-amber-500">
          <div class="absolute -top-1 w-3 h-6 rounded bg-ink border border-white" style="left:calc(${s}% - 6px)"></div>
        </div>
        <div class="flex justify-between font-mono text-[10px] text-muted"><span>0 · Nonpolar</span><span>0,5 · Polar</span><span>1,7 · Ionik</span><span>3,0</span></div>
        <div class="text-xs"><strong class="font-mono text-accent">ΔEN = ${i.toFixed(2).replace(".",",")}</strong> → <strong>${Y(r.jenis)}</strong></div>
        <p class="text-[11px] text-muted">${Y(r.note)}</p>
      </div>`},l=r=>{var s;const i=(s=r.target)==null?void 0:s.closest("button[data-p]");(i==null?void 0:i.dataset.p)!==void 0&&(a=Number(i.dataset.p),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Ia(t){const e=[{id:"h2o",formula:"H₂O",rule:"Oktet Terpenuhi",struct:"H — Ö̈ — H  (2 PEI, 2 PEB)",note:"O mencapai 8 elektron valensi; setiap H mencapai duplet (2)."},{id:"bf3",formula:"BF₃",rule:"Oktet Tak Lengkap",struct:"B dikelilingi 3 F (6 e⁻ pada B)",note:"Pengecualian oktet: boron stabil dengan 6 elektron (asam Lewis)."},{id:"sf6",formula:"SF₆",rule:"Oktet Diperluas",struct:"S dikelilingi 6 F (12 e⁻ pada S)",note:"Unsur periode ≥ 3 dapat menampung > 8 elektron di kulit valensi."},{id:"co2",formula:"CO₂",rule:"Ikatan Rangkap Dua",struct:"Ö̈ = C = Ö̈  (C: 4 ikatan, 0 PEB)",note:"Semua atom memenuhi kaidah oktet dengan dua ikatan rangkap dua."}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Pemeriksa Struktur Lewis &amp; Pengecualian Oktet</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,s)=>`<button type="button" data-m="${s}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${s===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${Y(i.formula)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-lg font-bold text-ink">${Y(r.formula)}</span>
          <span class="px-2 py-0.5 rounded-full border border-accent/40 bg-accent/10 text-[11px] font-mono text-accent font-semibold">${Y(r.rule)}</span>
        </div>
        <div class="rounded-lg border border-hairline bg-surface py-3 px-4 text-center font-mono font-bold text-ink">${Y(r.struct)}</div>
        <p class="text-[11px] text-muted">${Y(r.note)}</p>
      </div>`},l=r=>{var s;const i=(s=r.target)==null?void 0:s.closest("button[data-m]");(i==null?void 0:i.dataset.m)!==void 0&&(a=Number(i.dataset.m),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function qa(t){const e=[{id:"sp3",label:"sp³ (CH₄)",angle:"109,5°",geom:"Tetrahedral",sigma:4,pi:0,note:"Ikatan tunggal C–H seluruhnya tersusun atas 4 ikatan sigma (σ)."},{id:"sp2",label:"sp² (C₂H₄)",angle:"120°",geom:"Trigonal Planar",sigma:5,pi:1,note:"Ikatan rangkap dua C=C terdiri dari 1 σ + 1 π; total molekul 5 σ dan 1 π."},{id:"sp",label:"sp (C₂H₂)",angle:"180°",geom:"Linear",sigma:3,pi:2,note:"Ikatan rangkap tiga C≡C terdiri dari 1 σ + 2 π; total molekul 3 σ dan 2 π."}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Hibridisasi Karbon: Ikatan Sigma (σ) &amp; Pi (π)</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,s)=>`<button type="button" data-h="${s}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${s===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${Y(i.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 text-xs">
        <div class="grid grid-cols-3 gap-2 font-mono text-center">
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Geometri</div><div class="font-bold text-ink">${Y(r.geom)}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Sudut</div><div class="font-bold text-accent">${Y(r.angle)}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">σ / π</div><div class="font-bold text-amberlab">${r.sigma} σ · ${r.pi} π</div></div>
        </div>
        <p class="text-[11px] text-muted">${Y(r.note)}</p>
      </div>`},l=r=>{var s;const i=(s=r.target)==null?void 0:s.closest("button[data-h]");(i==null?void 0:i.dataset.h)!==void 0&&(a=Number(i.dataset.h),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function za(t){const e=[{f:"H₂O",bp:100,imf:"Ikatan Hidrogen (kuat)"},{f:"H₂S",bp:-60,imf:"Dipol–dipol"},{f:"H₂Se",bp:-41,imf:"Dipol–dipol + London"},{f:"H₂Te",bp:-2,imf:"London dominan (Mr besar)"}],a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-2.5";const n=e.map(o=>{const l=Math.round((o.bp+80)/200*100),r=o.f==="H₂O";return`
      <div class="flex flex-col items-center gap-1 flex-1">
        <span class="font-mono text-[10px] font-bold ${r?"text-accent":"text-ink"}">${o.bp}°C</span>
        <div class="w-full h-24 rounded-t-lg bg-subtle flex items-end overflow-hidden">
          <div class="w-full rounded-t-lg ${r?"bg-accent":"bg-amberlab/70"}" style="height:${l}%"></div>
        </div>
        <span class="font-mono text-xs font-bold text-ink">${Y(o.f)}</span>
        <span class="text-[9.5px] text-center text-muted leading-tight">${Y(o.imf)}</span>
      </div>`}).join("");return a.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Anomali Titik Didih Hidrida Golongan VIA</div>
    <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
      <div class="flex items-end gap-2">${n}</div>
      <p class="text-[11px] text-muted">Meski Mr H₂O paling kecil, titik didihnya melonjak ke 100 °C akibat <strong>ikatan hidrogen antarmolekul</strong> yang sangat kuat.</p>
    </div>`,t.replaceChildren(a),()=>{}}function Ra(t,e){const a=String(t.mode||"bond-type");return a==="lewis-octet"?Ia(e):a==="hybridization"?qa(e):a==="imf-boiling"?za(e):Pa(e)}function G(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ka(t){let e=4,a="alkana";const n=["","met","et","prop","but","pent","heks","hept","okt"],o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Generator Deret Homolog Hidrokarbon</div>
    <div class="flex flex-wrap gap-1.5">
      ${["alkana","alkena","alkuna"].map(d=>`<button type="button" data-sr="${d}" class="px-2.5 py-1 rounded-lg border text-[11px] capitalize cursor-pointer">${d}</button>`).join("")}
    </div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Jumlah atom karbon (n)</span><strong data-lbl="n" class="text-accent"></strong></div>
      <input data-in="n" type="range" min="1" max="8" value="4" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(o);const l=o.querySelector('[data-role="out"]'),r=()=>{const d=a==="alkana"?1:2;e<d&&(e=d);const c=a==="alkana"?2*e+2:a==="alkena"?2*e:2*e-2,u=a==="alkana"?"ana":a==="alkena"?"ena":"una",p=a==="alkana"?"CₙH₂ₙ₊₂":a==="alkena"?"CₙH₂ₙ":"CₙH₂ₙ₋₂",x=a==="alkana"?"Tunggal (jenuh)":a==="alkena"?"Rangkap 2 (tak jenuh)":"Rangkap 3 (tak jenuh)";o.querySelector('[data-lbl="n"]').textContent=`C = ${e}`,o.querySelectorAll("button[data-sr]").forEach(m=>{const b=m;b.className=b.dataset.sr===a?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold capitalize cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted text-[11px] capitalize cursor-pointer"}),l.innerHTML=`
      <div class="grid sm:grid-cols-3 gap-2 text-xs">
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] font-mono text-muted">Rumus Molekul</div><div class="font-mono font-bold text-lg text-ink">C${e===1?"":e}H${c}</div></div>
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] font-mono text-muted">Nama Dasar</div><div class="font-bold text-accent">${G(n[e]+u)}</div></div>
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] font-mono text-muted">Rumus Umum</div><div class="font-mono font-bold text-amberlab">${G(p)}</div></div>
      </div>
      <div class="text-[11px] text-muted mt-2">Jenis ikatan: <strong>${G(x)}</strong>.</div>`},i=d=>{const c=d.target;(c==null?void 0:c.dataset.in)==="n"&&(e=Number(c.value),r())},s=d=>{var u;const c=(u=d.target)==null?void 0:u.closest("button[data-sr]");c!=null&&c.dataset.sr&&(a=c.dataset.sr,r())};return o.addEventListener("input",i),o.addEventListener("click",s),r(),()=>{o.removeEventListener("input",i),o.removeEventListener("click",s)}}function Da(t){const e=[{name:"Aldehida (R–CHO)",tollens:"Cermin perak (+)",fehling:"Endapan merah bata Cu₂O (+)",na:"Negatif (−)",note:"Aldehida mudah dioksidasi menjadi asam karboksilat."},{name:"Keton (R–CO–R′)",tollens:"Negatif (−)",fehling:"Negatif (−)",na:"Negatif (−)",note:"Tidak memiliki atom H pada karbon karbonil sehingga tahan oksidasi ringan."},{name:"Alkohol (R–OH)",tollens:"Negatif (−)",fehling:"Negatif (−)",na:"Gelembung gas H₂ (+)",note:"Memiliki gugus –OH yang bereaksi dengan logam Na."},{name:"Eter (R–O–R′)",tollens:"Negatif (−)",fehling:"Negatif (−)",na:"Negatif (−)",note:"Kurang reaktif dibanding alkohol; isomer gugus fungsi alkohol."},{name:"Asam Karboksilat (R–COOH)",tollens:"Negatif (−)",fehling:"Negatif (−)",na:"Gas H₂ (+), lakmus merah",note:"Bersifat asam lemah; dengan alkohol membentuk ester harum."}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Simulator Uji Identifikasi Gugus Fungsi</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,s)=>`<button type="button" data-g="${s}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${s===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${G(i.name.split(" ")[0])}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 text-xs">
        <div class="font-bold text-ink">${G(r.name)}</div>
        <div class="grid sm:grid-cols-3 gap-2 font-mono text-[11px]">
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-muted">Uji Tollens</div><strong class="${r.tollens.includes("+")?"text-accent":"text-muted"}">${G(r.tollens)}</strong></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-muted">Uji Fehling</div><strong class="${r.fehling.includes("+")?"text-amberlab":"text-muted"}">${G(r.fehling)}</strong></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-muted">Logam Na</div><strong class="${r.na.includes("+")?"text-accent":"text-muted"}">${G(r.na)}</strong></div>
        </div>
        <p class="text-[11px] text-muted">${G(r.note)}</p>
      </div>`},l=r=>{var s;const i=(s=r.target)==null?void 0:s.closest("button[data-g]");(i==null?void 0:i.dataset.g)!==void 0&&(a=Number(i.dataset.g),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Ja(t){const e=[{lbl:"Adisi Markovnikov",eq:"CH₃–CH=CH₂ + HBr → CH₃–CH(Br)–CH₃",rule:"H⁺ masuk ke atom C rangkap yang memiliki atom H lebih banyak (produk mayor)."},{lbl:"Eliminasi Zaitsev",eq:"CH₃–CH(Br)–CH₂–CH₃ → CH₃–CH=CH–CH₃ + HBr",rule:"Produk alkena mayor adalah yang paling tersubstitusi gugus alkil (lebih stabil)."},{lbl:"Esterifikasi",eq:"R–COOH + R′–OH ⇌ R–COO–R′ + H₂O",rule:"Reaksi kondensasi berkatalis H₂SO₄ pekat menghasilkan ester beraroma buah."},{lbl:"Saponifikasi",eq:"Trigliserida + 3 NaOH → Gliserol + 3 Sabun",rule:"Hidrolisis basa lemak/minyak menghasilkan gliserol dan garam asam lemak (sabun)."}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Peta Reaksi Utama Senyawa Karbon</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,s)=>`<button type="button" data-r="${s}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${s===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${G(i.lbl)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="font-mono text-xs sm:text-sm font-bold text-ink text-center bg-surface border border-hairline rounded-lg py-3 px-2">${G(r.eq)}</div>
        <p class="text-[11px] text-muted">${G(r.rule)}</p>
      </div>`},l=r=>{var s;const i=(s=r.target)==null?void 0:s.closest("button[data-r]");(i==null?void 0:i.dataset.r)!==void 0&&(a=Number(i.dataset.r),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Ua(t){const e=[{lbl:"Polimer",head:"Polimerisasi Adisi vs Kondensasi",detail:"Adisi (polietilena, PVC) tanpa produk samping dari monomer tak jenuh. Kondensasi (nilon, PET, protein) melepaskan molekul kecil seperti H₂O."},{lbl:"Karbohidrat",head:"Uji Iodin & Fehling/Benedict",detail:"Amilum + I₂ → biru kehitaman. Gula pereduksi (glukosa, fruktosa, maltosa, laktosa) positif Fehling (merah bata); sukrosa negatif!"},{lbl:"Protein",head:"Zwitter-ion & Uji Biuret",detail:"Asam amino membentuk zwitter-ion (+H₃N–CHR–COO⁻) pada titik isoelektrik (pI). Ikatan peptida positif uji Biuret (warna ungu)."},{lbl:"DNA / RNA",head:"Pasangan Basa Watson–Crick",detail:"DNA untai ganda: A berpasangan dengan T (2 ikatan H), G dengan C (3 ikatan H). RNA memakai urasil (U) menggantikan timin (T)."}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Ringkasan Interaktif Makromolekul &amp; Biokimia</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,s)=>`<button type="button" data-i="${s}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${s===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${G(i.lbl)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-1.5">
        <div class="text-sm font-bold text-ink">${G(r.head)}</div>
        <p class="text-xs text-muted leading-relaxed">${G(r.detail)}</p>
      </div>`},l=r=>{var s;const i=(s=r.target)==null?void 0:s.closest("button[data-i]");(i==null?void 0:i.dataset.i)!==void 0&&(a=Number(i.dataset.i),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function _a(t,e){const a=String(t.mode||"hydrocarbon-isomer");return a==="functional-groups"?Da(e):a==="reactions"?Ja(e):a==="macromolecules"?Ua(e):Ka(e)}function Va(t){let e=120,a=200;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Kalkulator Atom Economy (Kimia Hijau)</div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Σ Mr Produk Utama</span><strong data-lbl="p" class="text-accent"></strong></div><input data-in="p" type="range" min="20" max="200" step="10" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Σ Mr Seluruh Reaktan</span><strong data-lbl="t" class="text-amberlab"></strong></div><input data-in="t" type="range" min="40" max="300" step="10" value="${a}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2"></div>
  `,t.replaceChildren(n);const o=n.querySelector('[data-role="out"]'),l=()=>{const i=Math.max(e,a),s=e/i*100,d=100-s;n.querySelector('[data-lbl="p"]').textContent=`${e}`,n.querySelector('[data-lbl="t"]').textContent=`${i}`,o.innerHTML=`
      <div class="flex justify-between font-mono text-xs">
        <span class="text-accent font-bold">Atom Economy = ${s.toFixed(1).replace(".",",")}%</span>
        <span class="text-amberlab">Limbah atom = ${d.toFixed(1).replace(".",",")}%</span>
      </div>
      <div class="h-3 rounded-full bg-subtle overflow-hidden flex">
        <div class="h-full bg-accent" style="width:${Math.round(s)}%"></div>
        <div class="h-full bg-amberlab/70" style="width:${Math.round(d)}%"></div>
      </div>
      <p class="text-[11px] text-muted">Semakin mendekati 100%, semakin sedikit atom terbuang sebagai produk samping limbah (prinsip pencegahan limbah).</p>`},r=i=>{const s=i.target;s!=null&&s.dataset.in&&(s.dataset.in==="p"&&(e=Number(s.value)),s.dataset.in==="t"&&(a=Number(s.value)),l())};return n.addEventListener("input",r),l(),()=>n.removeEventListener("input",r)}function Ga(t){let e=2,a=30,n=2,o=63.5;const l=document.createElement("div");l.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",l.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Kalkulator Hukum Faraday I (w = e · i · t / 96.500)</div>
    <div class="flex flex-wrap gap-1.5">
      <button type="button" data-met="63.5,2" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">Cu²⁺ (Ar 63,5)</button>
      <button type="button" data-met="108,1" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">Ag⁺ (Ar 108)</button>
      <button type="button" data-met="27,3" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">Al³⁺ (Ar 27)</button>
    </div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Arus (i)</span><strong data-lbl="i" class="text-accent"></strong></div><input data-in="i" type="range" min="0.5" max="10" step="0.5" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Waktu (t)</span><strong data-lbl="t" class="text-amberlab"></strong></div><input data-in="t" type="range" min="5" max="120" step="5" value="${a}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(l);const r=l.querySelector('[data-role="out"]'),i=()=>{const c=a*60,u=e*c/96500,p=o/n*u;l.querySelector('[data-lbl="i"]').textContent=`${e.toFixed(1).replace(".",",")} A`,l.querySelector('[data-lbl="t"]').textContent=`${a} menit (${c} s)`,r.innerHTML=`
      <div class="grid sm:grid-cols-3 gap-2 text-xs font-mono">
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Mol elektron (F)</div><div class="font-bold text-ink">${u.toFixed(3).replace(".",",")} F</div></div>
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Massa ekuivalen (e)</div><div class="font-bold text-amberlab">${(o/n).toFixed(2).replace(".",",")} g/mol</div></div>
        <div class="rounded-lg border border-accent/40 bg-accent/5 p-2"><div class="text-[10px] text-muted">Endapan Logam (w)</div><div class="font-bold text-accent text-base">${p.toFixed(2).replace(".",",")} g</div></div>
      </div>`},s=c=>{const u=c.target;u!=null&&u.dataset.in&&(u.dataset.in==="i"&&(e=Number(u.value)),u.dataset.in==="t"&&(a=Number(u.value)),i())},d=c=>{var m;const u=(m=c.target)==null?void 0:m.closest("button[data-met]");if(!(u!=null&&u.dataset.met))return;const[p,x]=u.dataset.met.split(",").map(Number);o=p,n=x,i()};return l.addEventListener("input",s),l.addEventListener("click",d),i(),()=>{l.removeEventListener("input",s),l.removeEventListener("click",d)}}function Qa(t){let e=2;const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Kurva Peluruhan Radioaktif (N = N₀ · (½)^(t / t₁/₂))</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Jumlah waktu paruh (n = t / t₁/₂)</span><strong data-lbl="n" class="text-accent"></strong></div>
      <input data-in="n" type="range" min="0" max="5" step="1" value="${e}" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(a);const n=a.querySelector('[data-role="out"]'),o=()=>{const r=100*Math.pow(.5,e),i=[0,1,2,3,4,5].map(c=>`${26+c*52},${92-76*Math.pow(.5,c)}`).join(" "),s=26+e*52,d=92-76*Math.pow(.5,e);a.querySelector('[data-lbl="n"]').textContent=`${e} × t₁/₂`,n.innerHTML=`
      <svg viewBox="0 0 306 112" class="w-full h-auto" role="img" aria-label="Kurva peluruhan">
        <line x1="26" y1="92" x2="292" y2="92" stroke="#94A3B8" stroke-width="1.2" />
        <line x1="26" y1="12" x2="26" y2="92" stroke="#94A3B8" stroke-width="1.2" />
        <polyline points="${i}" fill="none" stroke="#0F5C59" stroke-width="2.5" />
        <circle cx="${s}" cy="${d}" r="5" fill="#B45309" stroke="#FFFFFF" stroke-width="1.5" />
        <text x="159" y="107" font-size="9.5" text-anchor="middle" fill="#64748B">Jumlah Waktu Paruh (t / t₁/₂) →</text>
      </svg>
      <div class="text-xs font-mono mt-1">Zat tersisa: <strong class="text-accent">${r.toFixed(2).replace(".",",")}%</strong> · Meluruh: <strong class="text-amberlab">${(100-r).toFixed(2).replace(".",",")}%</strong></div>`},l=r=>{const i=r.target;(i==null?void 0:i.dataset.in)==="n"&&(e=Number(i.value),o())};return a.addEventListener("input",l),o(),()=>a.removeEventListener("input",l)}function Za(t){let e=.21;const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Defek Massa &amp; Energi Ikat Inti (E = Δm × 931,5 MeV)</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Defek massa (Δm)</span><strong data-lbl="dm" class="text-accent"></strong></div>
      <input data-in="dm" type="range" min="0.01" max="0.5" step="0.01" value="${e}" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 text-xs font-mono"></div>
  `,t.replaceChildren(a);const n=a.querySelector('[data-role="out"]'),o=()=>{const r=e*931.5;a.querySelector('[data-lbl="dm"]').textContent=`${e.toFixed(2).replace(".",",")} sma`,n.innerHTML=`Energi ikat / reaksi: <strong class="text-accent text-base">${r.toFixed(1).replace(".",",")} MeV</strong> <span class="text-muted">(setara dengan ${(r*1602e-16).toExponential(2)} J per inti)</span>`},l=r=>{const i=r.target;(i==null?void 0:i.dataset.in)==="dm"&&(e=Number(i.value),o())};return a.addEventListener("input",l),o(),()=>a.removeEventListener("input",l)}function Ya(t){let e=.04;const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Hukum Lambert–Beer UV-Vis (A = ε · b · c)</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Konsentrasi larutan (c)</span><strong data-lbl="c" class="text-accent"></strong></div>
      <input data-in="c" type="range" min="0.00" max="0.08" step="0.01" value="${e}" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2"></div>
  `,t.replaceChildren(a);const n=a.querySelector('[data-role="out"]'),o=()=>{const r=20*e,i=Math.pow(10,-r)*100,s=Math.min(.95,.08+e/.08*.85);a.querySelector('[data-lbl="c"]').textContent=`${e.toFixed(2).replace(".",",")} mM`,n.innerHTML=`
      <div class="flex items-center gap-3">
        <div class="w-12 h-14 rounded-lg border border-hairline shrink-0" style="background:rgba(15,92,89,${s.toFixed(2)})" aria-label="Warna larutan"></div>
        <div class="text-xs font-mono space-y-1">
          <div>Absorbansi (A) = <strong class="text-accent">${r.toFixed(2).replace(".",",")}</strong></div>
          <div>Transmitansi (%T) = <strong class="text-amberlab">${i.toFixed(1).replace(".",",")}%</strong></div>
          <div class="text-[10px] text-muted">Semakin pekat c, cahaya makin terserap → A naik linear, %T turun logaritmik.</div>
        </div>
      </div>`},l=r=>{const i=r.target;(i==null?void 0:i.dataset.in)==="c"&&(e=Number(i.value),o())};return a.addEventListener("input",l),o(),()=>a.removeEventListener("input",l)}function Wa(t,e){const a=String(t.mode||"faraday-redox");return a==="lab-green-chem"?Va(e):a==="decay-half-life"?Qa(e):a==="fission-fusion"?Za(e):a==="beer-lambert"?Ya(e):Ga(e)}const Xa={phenomenonFigure:Pt,particleScene:qt,atomOrbitalDiagram:Jt,moleculeVseprView:Ut,energyProfileChart:_t,phTitrationPlot:Zt,reactionEquilibriumSim:Wt,electrochemCell:Xt,molBridgeSim:aa,acidBaseDissociationSim:na,colligativeSim:ia,stoichWorksheetWidget:la,basicLawsSim:pa,nomenclatureSim:ha,reactionBalancerSim:ka,periodicTrendsSim:Sa,kineticsRateSim:Aa,solutionEquilibriaSim:Oa,bondingPolaritySim:Ra,organicMechanismSim:_a,nuclearSpectroSim:Wa};function ct(t,e){const a=Xa[t.tipe];if(!a)return e.textContent=t.caption||"Visual tidak tersedia.",()=>{};const n=document.createElement("div");n.className="space-y-2";const o=document.createElement("div"),l=document.createElement("p");return l.className="text-xs text-muted leading-relaxed",l.textContent=t.caption,n.append(o,l),e.replaceChildren(n),a(t.config||{},o)}function B(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function V(t){return B(t).replace(/==([\s\S]+?)==/g,'<mark class="pk-stabilo">$1</mark>')}function gt(t){return String(t??"").split("||").map(a=>a.trim()).filter(Boolean).map(a=>B(a).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,'<span class="pk-frac"><span class="pk-frac-num">$1</span><span class="pk-frac-den">$2</span></span>')).map(a=>`<div class="leading-loose">${a}</div>`).join("")}function en(t){switch(t.tipe){case"prose":return`
        <div class="space-y-2.5">
          ${t.subjudul?`<h3 class="font-serif text-lg font-bold text-ink">${B(t.subjudul)}</h3>`:""}
          ${t.paragraf.map(e=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${V(e)}</p>`).join("")}
        </div>`;case"formulaBox":return`
        <div class="rounded-xl border-2 border-accent/40 bg-surface overflow-hidden">
          <div class="px-4 py-2 bg-accent/10 border-b border-accent/20 flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-wider font-bold text-accent">${B(t.judul)}</span>
            ${t.kapanDipakai?`<span class="text-[11px] text-muted">${B(t.kapanDipakai)}</span>`:""}
          </div>
          ${t.syarat?`<div data-role="formula-syarat" class="px-4 py-2 bg-subtle/70 border-b border-hairline text-xs text-muted text-center leading-relaxed">
                   <strong class="font-semibold text-ink">Syarat berlaku:</strong> ${V(t.syarat)}
                 </div>`:""}
          <div class="px-4 py-5 bg-canvas/60 text-center">
            <div class="font-mono text-lg sm:text-xl font-bold tracking-tight text-ink space-y-2">${gt(t.rumus)}</div>
          </div>
          <div class="px-4 py-3 border-t border-hairline space-y-2">
            <p class="font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">Keterangan Simbol</p>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              ${t.keterangan.map(e=>`<li class="flex items-baseline gap-1.5">
                    <span class="px-1.5 py-0.5 rounded bg-subtle font-mono font-bold text-accent shrink-0">${B(e.simbol)}</span>
                    <span class="text-ink/90">= ${B(e.arti)}${e.satuan?` <span class="font-mono text-muted">(${B(e.satuan)})</span>`:""}</span>
                  </li>`).join("")}
            </ul>
            ${t.catatan?`<p class="pt-2 mt-2 border-t border-hairline text-xs text-amberlab leading-relaxed text-justify"><strong class="font-semibold">Catatan:</strong> ${V(t.catatan)}</p>`:""}
          </div>
        </div>`;case"comparisonTable":return`
        <div class="rounded-xl border border-hairline bg-surface overflow-hidden">
          ${t.judul?`<div class="px-4 py-2.5 bg-subtle border-b border-hairline font-serif text-base font-bold text-ink">${B(t.judul)}</div>`:""}
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-[13px]">
              <thead class="bg-canvas border-b border-hairline font-mono text-[11px] uppercase text-muted">
                <tr>${t.kolom.map(e=>`<th class="px-3.5 py-2.5 font-semibold whitespace-nowrap">${B(e)}</th>`).join("")}</tr>
              </thead>
              <tbody class="divide-y divide-hairline">
                ${t.baris.map(e=>`<tr class="hover:bg-subtle/40">
                      ${e.map((a,n)=>`<td class="px-3.5 py-2.5 align-top ${n===0?"font-semibold text-ink whitespace-nowrap":"text-ink/90"}">${V(a)}</td>`).join("")}
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
          ${t.catatan?`<p class="px-4 py-2.5 border-t border-hairline text-xs text-muted bg-canvas/50 text-justify">${V(t.catatan)}</p>`:""}
        </div>`;case"workedRule":return`
        <div class="rounded-xl border border-hairline bg-surface p-4 sm:p-5 space-y-3">
          <p class="font-serif text-base font-bold text-ink">${B(t.judul)}</p>
          <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed text-justify">
            ${t.langkah.map(e=>`<li>${V(e)}</li>`).join("")}
          </ol>
          ${t.kesimpulan?`<p class="px-3.5 py-2 rounded-lg status-ok font-mono text-xs font-semibold">${V(t.kesimpulan)}</p>`:""}
        </div>`;case"misconceptionCards":return`
        <div class="space-y-3">
          ${t.judul?`<h3 class="font-serif text-lg font-bold text-ink">${B(t.judul)}</h3>`:""}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${t.item.map(e=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline border-l-4 border-l-amberlab space-y-2">
                <p class="font-mono text-[10px] uppercase tracking-wider text-amberlab font-bold">Luruskan Miskonsepsi</p>
                <p class="text-xs text-muted line-through">${B(e.salah)}</p>
                <p class="text-sm font-semibold text-ink">${V(e.benar)}</p>
                <p class="text-xs text-muted leading-relaxed text-justify">${V(e.alasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"applicationCards":return`
        <div class="space-y-3">
          ${t.judul?`<h3 class="font-serif text-lg font-bold text-ink">${B(t.judul)}</h3>`:""}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${t.item.map(e=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline space-y-1.5">
                ${e.tag?`<span class="inline-block px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-accent font-semibold">${B(e.tag)}</span>`:""}
                <p class="font-serif text-base font-bold text-ink leading-snug">${B(e.konteks)}</p>
                <p class="text-xs text-muted leading-relaxed text-justify">${V(e.penjelasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"callout":return`
        <div class="p-4 rounded-r-xl border border-hairline border-l-4 ${t.gaya==="warn"?"border-l-amberlab bg-subtle/60":t.gaya==="tip"?"border-l-accent bg-subtle/60":"border-l-hairline bg-surface"} space-y-1">
          <p class="font-mono text-[11px] uppercase tracking-wider font-bold text-ink">${B(t.judul)}</p>
          <p class="text-sm text-ink/90 leading-relaxed text-justify">${V(t.isi)}</p>
        </div>`;case"selfCheck":return`
        <details class="rounded-xl border border-hairline bg-surface p-4 space-y-2">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Cek Pikiran: ${B(t.pertanyaan)}</summary>
          <p class="pt-2 border-t border-hairline text-xs text-muted leading-relaxed text-justify"><strong>Petunjuk:</strong> ${V(t.petunjuk)}</p>
        </details>`}}function ut(t,e){const a=t.nodes.find(n=>n.id===e)||t.nodes[0];return`
    <div class="rounded-xl border border-hairline bg-surface p-5 space-y-4" data-role="concept-map">
      <div class="space-y-1">
        <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">Peta Konsep Interaktif</p>
        <h3 class="font-serif text-xl font-bold text-ink">${B(t.judul)}</h3>
        ${t.deskripsi?`<p class="text-xs text-muted">${B(t.deskripsi)}</p>`:""}
      </div>
      <div class="flex flex-wrap gap-2">
        ${t.nodes.map((n,o)=>{const l=(a==null?void 0:a.id)===n.id;return`<button type="button" data-map-node="${B(n.id)}" class="px-3 py-2 rounded-lg border text-xs font-semibold transition-colors text-left ${l?"border-accent bg-accent text-white":"border-hairline bg-canvas text-ink hover:border-accent"}"><span class="font-mono mr-1.5 opacity-80">0${o+1}</span>${B(n.label)}</button>`}).join("")}
      </div>
      ${a?`<div class="p-4 rounded-lg bg-canvas border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
               <div class="space-y-1">
                 <p class="font-semibold text-sm text-ink">${B(a.label)}</p>
                 <p class="text-xs text-muted leading-relaxed text-justify">${V(a.ringkasan)}</p>
               </div>
               ${typeof a.targetStepIndex=="number"?`<button type="button" data-jump-concept="${a.targetStepIndex}" class="shrink-0 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold">Pelajari →</button>`:""}
             </div>`:""}
    </div>`}function tn(t){var o;const e=t.ringkasanRumus||[],a=t.konstanta||[],n=((o=t.petaKonsep)==null?void 0:o.nodes)||[];return`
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

        ${e.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Ringkasan Rumus</h3>
                 ${e.map(l=>`<div class="p-3 rounded-lg border border-hairline bg-canvas space-y-1">
                       <p class="text-[11px] font-semibold text-accent">${B(l.label)}</p>
                       <div class="font-mono text-sm font-bold text-ink">${gt(l.rumus)}</div>
                       <p class="text-[11px] text-muted text-justify">${B(l.keterangan)}</p>
                     </div>`).join("")}
               </section>`:""}

        ${a.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Konstanta &amp; Data Acuan</h3>
                 <div class="rounded-lg border border-hairline overflow-hidden">
                   <table class="w-full text-left text-xs">
                     <tbody class="divide-y divide-hairline">
                       ${a.map(l=>`<tr>
                             <td class="px-3 py-2 font-mono font-bold text-accent whitespace-nowrap">${B(l.simbol)}</td>
                             <td class="px-3 py-2 font-mono text-ink">${B(l.nilai)}</td>
                             <td class="px-3 py-2 text-muted text-[11px]">${B(l.catatan||"")}</td>
                           </tr>`).join("")}
                     </tbody>
                   </table>
                 </div>
               </section>`:""}

        ${n.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Navigasi Peta Konsep</h3>
                 <div class="space-y-1.5">
                   ${n.map((l,r)=>`<button type="button" data-drawer-jump="${typeof l.targetStepIndex=="number"?l.targetStepIndex:r}" class="w-full text-left p-2.5 rounded-lg border border-hairline bg-canvas hover:border-accent transition-colors space-y-0.5">
                         <p class="text-xs font-semibold text-ink"><span class="font-mono text-accent mr-1.5">0${r+1}</span>${B(l.label)}</p>
                         <p class="text-[11px] text-muted line-clamp-2">${B(l.ringkasan)}</p>
                       </button>`).join("")}
                 </div>
               </section>`:""}
        <p class="text-[11px] text-muted border-t border-hairline pt-3">Drawer ini hanya memuat rumus, konstanta, dan kerangka konsep—tidak menampilkan kunci jawaban soal.</p>
      </aside>
    </div>`}const an="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function k(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function nn(t){return t==="teori"?"Soal Teori":t==="penerapan"?"Penerapan":"Perhitungan"}function rn(t,e){var Oe,Pe,Ie,qe,ze,Re,Ke,De,Je,Ue,_e,Ve,Ge,Qe,Ze;const a=!!t.praktikum,n=!a&&!!t.ayatOfTheDay,o=!!((Oe=t.ringkasanRumus)!=null&&Oe.length||(Pe=t.konstanta)!=null&&Pe.length||(qe=(Ie=t.petaKonsep)==null?void 0:Ie.nodes)!=null&&qe.length),l=a?[{key:"fenomena",label:"Fenomena"},{key:"konsep",label:"Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"praktikum",label:"Praktikum & LKPD"},{key:"latihan",label:"Latihan Mandiri"},{key:"evaluasi",label:"Evaluasi & Kirim"}]:[{key:"fenomena",label:"Fenomena & Peta"},{key:"konsep",label:"Materi & Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"latihan",label:"Latihan Uraian"},{key:"evaluasi",label:"Evaluasi PG"},{key:"refleksi-kirim",label:"Refleksi & Kirim"}],r=f=>l.findIndex(M=>M.key===f);let i=!n,s=0,d=0,c=(Ke=(Re=(ze=t.petaKonsep)==null?void 0:ze.nodes)==null?void 0:Re[0])==null?void 0:Ke.id,u=null;const p=`pk_quiz_draft_${t.id}`,x=t.evaluasi.map(()=>null);let m=null;const b=n&&t.ayatOfTheDay?`
    <section data-role="opening-cover" class="${i?"hidden ":""}min-h-screen flex flex-col bg-canvas pk-cover-enter">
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
              Kelas ${k(t.meta.kelas)} &middot; Fase ${k(t.meta.fase)}${t.meta.semester?` &middot; Semester ${k(t.meta.semester)}`:""} &middot; ${t.meta.estimasiMenit} menit
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl font-bold leading-tight text-ink">${k(t.meta.judul)}</h1>
            <p class="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">${k(t.meta.subjudul)}</p>
          </div>
          <div class="p-5 sm:p-7 rounded-2xl bg-surface border border-hairline space-y-3.5 text-center" data-role="ayat-of-the-day">
            <p class="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">Ayat of the Day &middot; Tadabbur Ilmiah</p>
            <p class="font-arabic text-2xl sm:text-[28px] text-ink leading-loose">${k(t.ayatOfTheDay.arab)}</p>
            <p class="text-sm sm:text-[15px] italic text-ink/90 max-w-2xl mx-auto leading-relaxed">${k(t.ayatOfTheDay.arti)}</p>
            <p class="font-mono text-xs text-muted">${k(t.ayatOfTheDay.sumber)}</p>
            ${t.ayatOfTheDay.tadabbur?`<p class="pt-3 border-t border-hairline text-xs sm:text-sm text-muted max-w-2xl mx-auto leading-relaxed text-justify">${k(t.ayatOfTheDay.tadabbur)}</p>`:""}
          </div>
          <div class="pt-2">
            <button type="button" data-action="start-learning" class="px-8 py-3 rounded-xl bg-accent text-white font-semibold text-sm shadow-sm hover:opacity-95 transition-opacity">
              Mulai Belajar →
            </button>
          </div>
        </div>
      </div>
    </section>`:"";e.innerHTML=`
    ${b}
    <div data-role="reader-shell" class="${i?"":"hidden "}pk-reader-enter">
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div class="min-w-0">
            <div class="flex items-center gap-3">
              <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Alur Belajar</a>
              ${n?'<button type="button" data-action="show-cover" class="text-xs text-muted hover:text-accent">Pembuka</button>':""}
            </div>
            <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${k(t.meta.judul)}</h1>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${o?'<button type="button" data-role="open-ref" class="px-3 py-1.5 rounded-lg border border-accent/40 bg-subtle/60 text-accent text-xs font-semibold hover:bg-accent hover:text-white transition-colors">Rumus &amp; Peta</button>':""}
            <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
          </div>
        </div>
        <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto" aria-label="Tahapan pembelajaran">
          ${l.map((f,M)=>`
            <button type="button" data-stage-btn="${M}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
              <span class="font-mono tabular-nums mr-1.5">0${M+1}</span>${k(f.label)}
            </button>`).join("")}
        </nav>
      </header>
      <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        ${l.map((f,M)=>`<section data-stage-panel="${M}" data-stage-key="${f.key}" class="${M===0?"":"hidden "}space-y-6"></section>`).join("")}
        <div class="mt-10 pt-5 border-t border-hairline flex items-center justify-between">
          <button type="button" data-nav="prev" class="px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium disabled:opacity-40">Sebelumnya</button>
          <span data-role="stage-indicator" class="font-mono tabular-nums text-xs text-muted"></span>
          <button type="button" data-nav="next" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium disabled:opacity-40">Lanjut</button>
        </div>
      </main>
    </div>
    ${o?tn(t):""}
  `;const g=f=>e.querySelector(`[data-stage-key="${f}"]`),y=g("fenomena"),h=!!!t.ayatOfTheDay&&a&&!!t.fenomena.integrasiIslam;y.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono tabular-nums text-xs uppercase tracking-wider text-accent">
          Kelas ${k(t.meta.kelas)} &middot; Fase ${k(t.meta.fase)}${t.meta.semester?` &middot; Semester ${k(t.meta.semester)}`:""} &middot; ${t.meta.estimasiMenit} menit
        </p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${k(t.fenomena.pertanyaanPemantik)}</h2>
        ${t.fenomena.narasi.map(f=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${V(f)}</p>`).join("")}
        ${h&&t.fenomena.integrasiIslam?`<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${k(t.fenomena.integrasiIslam.arab)}</p>
                <p class="text-xs italic text-muted">${k(t.fenomena.integrasiIslam.arti)} (${k(t.fenomena.integrasiIslam.sumber)})</p>
              </blockquote>`:""}
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
    ${(De=t.meta.tujuanPembelajaran)!=null&&De.length||(Je=t.meta.prasyarat)!=null&&Je.length||(Ue=t.meta.kataKunci)!=null&&Ue.length?`<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
             ${(_e=t.meta.tujuanPembelajaran)!=null&&_e.length?`<div class="lg:col-span-7 p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
                      <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-bold">Tujuan Pembelajaran</p>
                      <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed">
                        ${t.meta.tujuanPembelajaran.map(f=>`<li>${k(f)}</li>`).join("")}
                      </ol>
                    </div>`:""}
             <div class="${(Ve=t.meta.tujuanPembelajaran)!=null&&Ve.length?"lg:col-span-5":"lg:col-span-12"} p-5 rounded-xl bg-surface border border-hairline space-y-3">
               ${(Ge=t.meta.prasyarat)!=null&&Ge.length?`<div class="space-y-1.5">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Prasyarat</p>
                        <ul class="list-disc pl-4 space-y-1 text-xs text-ink/90">
                          ${t.meta.prasyarat.map(f=>`<li>${k(f)}</li>`).join("")}
                        </ul>
                      </div>`:""}
               ${(Qe=t.meta.kataKunci)!=null&&Qe.length?`<div class="space-y-1.5 pt-2 border-t border-hairline">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Kata Kunci</p>
                        <div class="flex flex-wrap gap-1.5">
                          ${t.meta.kataKunci.map(f=>`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[11px] text-ink">${k(f)}</span>`).join("")}
                        </div>
                      </div>`:""}
             </div>
           </div>`:""}
    ${t.petaKonsep?`<div data-role="concept-map-slot">${ut(t.petaKonsep,c)}</div>`:""}
  `;const v=y.querySelector('[data-role="phenomenon-slot"]');ct({tipe:"phenomenonFigure",config:t.fenomena.gambar,caption:t.fenomena.gambar.caption},v);const w=g("konsep"),C=()=>{var xe;u&&(u(),u=null);const f=t.langkahKonsep[d];if(!f){w.innerHTML='<p class="text-sm text-muted">Belum ada langkah konsep untuk materi ini.</p>';return}const M=f.layout||(f.visual?"split":"wide"),R=(f.blok||[]).map(en).join(""),j=`
      ${f.paragraf.map(se=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${V(se)}</p>`).join("")}
      ${(xe=f.poinKunci)!=null&&xe.length?`<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${f.poinKunci.map(se=>`<li>${k(se)}</li>`).join("")}</ul>`:""}
      ${R}
      ${f.miskonsepsi?`<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
              <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
              <p class="text-xs text-muted line-through">${k(f.miskonsepsi.salah)}</p>
              <p class="text-sm font-semibold text-ink">${k(f.miskonsepsi.benar)}</p>
              <p class="text-xs text-muted">${k(f.miskonsepsi.alasan)}</p>
            </div>`:""}
      ${f.cekPaham?`<div class="pt-3 border-t border-hairline text-xs space-y-1">
              <p class="font-semibold text-ink">Cek Pikiran: ${k(f.cekPaham.pertanyaan)}</p>
              <p class="text-muted">${k(f.cekPaham.petunjuk)}</p>
            </div>`:""}
    `,_=`
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
        <p class="font-mono tabular-nums text-xs text-muted">Sub-materi ${d+1} / ${t.langkahKonsep.length}</p>
        <div class="flex flex-wrap gap-1.5">
          ${t.langkahKonsep.map((se,oe)=>`<button type="button" data-concept-btn="${oe}" title="${k(se.judul)}" class="min-w-[28px] h-7 px-2 rounded border text-xs font-mono tabular-nums ${oe===d?"bg-accent text-white border-accent font-bold":"border-hairline bg-surface text-muted hover:border-accent"}">${oe+1}</button>`).join("")}
        </div>
      </div>
    `;let te="";M==="wide"?te=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${k(f.judul)}</h2>
          ${f.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="space-y-5">${j}</div>
        </div>
      `:M==="visual-top"?te=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${k(f.judul)}</h2>
          ${f.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="max-w-4xl space-y-5">${j}</div>
        </div>
      `:te=`
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="${f.visual?"lg:col-span-6 order-2 lg:order-1":"lg:col-span-12"} space-y-4">
            <h2 class="font-serif text-2xl font-bold leading-snug">${k(f.judul)}</h2>
            ${j}
          </div>
          ${f.visual?'<div class="lg:col-span-6 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
        </div>
      `;const ce=`
      <div class="pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2 text-xs">
        <button type="button" data-concept-nav="prev" ${d===0?"disabled":""} class="px-3 py-1.5 rounded-lg border border-hairline bg-surface font-medium disabled:opacity-40 hover:border-accent">← Sub-materi Sebelumnya</button>
        <button type="button" data-concept-nav="next" ${d>=t.langkahKonsep.length-1?"disabled":""} class="px-3 py-1.5 rounded-lg border border-accent/50 bg-surface text-accent font-semibold disabled:opacity-40 hover:bg-accent hover:text-white transition-colors">Sub-materi Berikutnya →</button>
      </div>
    `;w.innerHTML=`${_}${te}${ce}`;const re=w.querySelector('[data-role="concept-visual"]');re&&f.visual&&(u=ct(f.visual,re))};C();const H=g("contoh");H.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap (meliputi soal perhitungan, teori, dan penerapan). Buka tiap pembahasan setelah mencoba menalar sendiri.</p>
    </div>
    ${t.contohSoal.map((f,M)=>{var R;return`
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="font-mono tabular-nums text-xs text-accent font-semibold">Contoh ${M+1} &middot; ${k(f.judul)}</p>
          ${f.kategori?`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] font-semibold text-ink">${nn(f.kategori)}</span>`:""}
        </div>
        <p class="text-[15px] leading-relaxed font-medium">${k(f.soal)}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2.5 text-sm">
            ${(R=f.diketahui)!=null&&R.length?`<p><strong class="text-ink">Diketahui:</strong> ${f.diketahui.map(k).join("; ")}</p>`:""}
            <p><strong class="text-ink">Strategi:</strong> ${k(f.strategi)}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs leading-relaxed">${f.langkahPenyelesaian.map(j=>`<li>${k(j)}</li>`).join("")}</ol>
            <p class="pt-2 px-3 py-2 rounded-lg status-ok font-semibold font-mono text-xs">Jawaban Akhir: ${k(f.jawabanAkhir)}</p>
          </div>
        </details>
      </article>`}).join("")}
  `;const S=(Ze=t.praktikum)!=null&&Ze.labFile?bt(t.praktikum.labFile):null,A=g("praktikum");A&&t.praktikum&&(A.innerHTML=`
      <div class="space-y-1">
        <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
        <p class="text-sm text-muted">${k(t.praktikum.petunjuk)}</p>
      </div>
      ${S?`<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="font-semibold text-sm">${k(t.praktikum.judulLab||"Laboratorium Virtual Terkait")}</p>
                <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
              </div>
              <div class="flex gap-2">
                <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
                <a data-role="lab-link" href="${k(S)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
              </div>
              <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
                <iframe data-role="inline-lab-frame" title="${k(t.praktikum.judulLab||"Simulasi Laboratorium Virtual")}" sandbox="${an}" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
              </div>
            </div>`:""}
      <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
        <table class="w-full text-left text-xs">
          <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
            <tr>${t.praktikum.tabelLkpd.kolom.map(f=>`<th class="p-3">${k(f)}</th>`).join("")}</tr>
          </thead>
          <tbody class="divide-y divide-hairline">
            ${t.praktikum.tabelLkpd.baris.map((f,M)=>`
              <tr>
                <td class="p-3 font-medium text-ink">${k(f.label)}${f.sublabel?`<div class="text-[11px] text-muted">${k(f.sublabel)}</div>`:""}</td>
                ${Array.from({length:f.jumlahInput},(R,j)=>`<td class="p-2"><input type="text" id="lkpd-obs-r${M+1}-c${j+1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="space-y-4">
        ${t.praktikum.esaiAnalisis.map(f=>`
          <div class="space-y-1.5">
            <label for="${k(f.id)}" class="block text-sm font-semibold">${k(f.pertanyaan)}</label>
            <textarea id="${k(f.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${k(f.placeholder)}"></textarea>
          </div>`).join("")}
      </div>
    `);const E=g("latihan");E.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">${a?"Latihan Soal Mandiri":`Latihan Soal Uraian (${t.latihanMandiri.length} Soal)`}</h2>
      <p class="text-sm text-muted">
        ${a?"Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.":"Untuk soal perhitungan, kamu cukup menghitung di kertas lalu menuliskan <strong>Diketahui</strong>, <strong>Rumus yang Dipakai</strong>, dan <strong>Hasil Akhir</strong> agar analisis AI tepat dan adil."}
      </p>
    </div>
    ${t.latihanMandiri.map((f,M)=>f.tipe==="hitungan"?`
          <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3" data-calc-group="${k(f.id)}">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-mono tabular-nums text-accent font-semibold">Uraian ${M+1} · Hitungan Terstruktur</span>
              <span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-muted">${k(f.kategori)}</span>
            </div>
            <p class="text-[15px] leading-relaxed font-medium text-ink">${k(f.soal)}</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div class="space-y-1">
                <label for="${k(f.id)}-diketahui" class="block font-mono text-[11px] font-semibold text-muted">1. Diketahui</label>
                <input id="${k(f.id)}-diketahui" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: m = 11 g, Mr = 44" />
              </div>
              <div class="space-y-1">
                <label for="${k(f.id)}-rumus" class="block font-mono text-[11px] font-semibold text-muted">2. Rumus / Konsep</label>
                <input id="${k(f.id)}-rumus" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: n = m / Mr" />
              </div>
              <div class="space-y-1">
                <label for="${k(f.id)}-hasil" class="block font-mono text-[11px] font-semibold text-muted">3. Hasil Akhir &amp; Satuan</label>
                <input id="${k(f.id)}-hasil" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: 0,25 mol" />
              </div>
            </div>
          </div>`:`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-mono tabular-nums text-accent font-semibold">${a?`Latihan ${M+1}`:`Uraian ${M+1} · Konsep`}</span>
            <span class="text-muted">${k(f.kategori)}</span>
          </div>
          <label for="${k(f.id)}" class="block text-[15px] leading-relaxed">${k(f.soal)}</label>
          <textarea id="${k(f.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan penjelasan dan alasan ilmiah Anda..."></textarea>
        </div>`).join("")}
  `;const L=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-serif text-2xl font-bold">${a?"Evaluasi &amp; Pengumpulan Final":`Evaluasi Pilihan Ganda (${t.evaluasi.length} Soal)`}</h2>
        <p class="text-sm text-muted">Pilih satu jawaban paling tepat. Kunci jawaban dan skor tidak ditampilkan saat pengerjaan.</p>
      </div>
      <span data-role="quiz-progress" class="font-mono tabular-nums text-xs px-3 py-1.5 rounded-full bg-subtle border border-hairline">Terjawab: 0 / ${t.evaluasi.length}</span>
    </div>
    <div class="space-y-4">
      ${t.evaluasi.map((f,M)=>`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <p class="text-[15px] font-medium"><span class="font-mono tabular-nums text-accent mr-2">${M+1}.</span>${k(f.q)}</p>
          <div class="grid grid-cols-1 gap-2">
            ${f.options.map((R,j)=>`
              <button type="button" data-quiz-opt="${M}-${j}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65+j)}.</span>${k(R)}
              </button>`).join("")}
          </div>
        </div>`).join("")}
    </div>
  `,q=`
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${t.refleksi.map(f=>`
        <div class="space-y-1">
          <label for="${k(f.id)}" class="block text-sm font-medium">${k(f.pertanyaan)}</label>
          <textarea id="${k(f.id)}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
        </div>`).join("")}
    </div>
  `,K=`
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
  `,F=g("evaluasi");if(a)F.innerHTML=`${L}${q}${K}`;else{F.innerHTML=L;const f=g("refleksi-kirim");f.innerHTML=`${q}${K}`}const T=()=>{t.evaluasi.forEach((R,j)=>{const _=x[j];e.querySelectorAll(`[data-quiz-opt^="${j}-"]`).forEach(te=>{const ce=te,re=_!==null&&ce.dataset.quizOpt===`${j}-${_}`;ce.className=re?"text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold":"text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent"})});const f=x.filter(R=>R!==null).length,M=e.querySelector('[data-role="quiz-progress"]');M&&(M.textContent=`Terjawab: ${f} / ${t.evaluasi.length}`)},O=()=>{try{localStorage.setItem(p,JSON.stringify(x))}catch{}},D=()=>{try{const f=localStorage.getItem(p);if(!f)return;const M=JSON.parse(f);if(!Array.isArray(M))return;t.evaluasi.forEach((R,j)=>{const _=M[j];typeof _=="number"&&Number.isInteger(_)&&_>=0&&_<R.options.length&&(x[j]=_)})}catch{}},z=()=>{try{localStorage.removeItem(p)}catch{}};At(t.id),D(),T();const de=f=>{const M=e.querySelector('[data-role="ref-drawer"]');M&&M.classList.toggle("hidden",!f)},me=()=>{e.querySelectorAll("[data-stage-panel]").forEach((R,j)=>{R.classList.toggle("hidden",j!==s)}),e.querySelectorAll("[data-stage-btn]").forEach((R,j)=>{R.className=j===s?"shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),e.querySelector('[data-role="stage-indicator"]').textContent=`Tahap ${s+1} / ${l.length}`;const f=e.querySelector('[data-nav="prev"]'),M=e.querySelector('[data-nav="next"]');f&&(f.disabled=s===0),M&&(M.disabled=s===l.length-1)};e.addEventListener("input",()=>Ht(t.id)),e.addEventListener("click",async f=>{var Ye,We,Xe,et,tt,at;const M=f.target;if(M.closest('[data-action="start-learning"]')){i=!0,(Ye=e.querySelector('[data-role="opening-cover"]'))==null||Ye.classList.add("hidden"),(We=e.querySelector('[data-role="reader-shell"]'))==null||We.classList.remove("hidden"),me(),(Xe=window.scrollTo)==null||Xe.call(window,{top:0,behavior:"smooth"});return}if(M.closest('[data-action="show-cover"]')){i=!1,(et=e.querySelector('[data-role="opening-cover"]'))==null||et.classList.remove("hidden"),(tt=e.querySelector('[data-role="reader-shell"]'))==null||tt.classList.add("hidden"),(at=window.scrollTo)==null||at.call(window,{top:0,behavior:"smooth"});return}if(M.closest('[data-action="toggle-theme"]')||M.closest("#theme-toggle")){const P=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",P?"dark":"light")}catch{}return}if(M.closest('[data-role="open-ref"]')){de(!0);return}if(M.closest('[data-role="close-ref"]')||M.closest('[data-role="ref-backdrop"]')){de(!1);return}const R=M.closest("[data-drawer-jump]");if((R==null?void 0:R.dataset.drawerJump)!==void 0){const P=r("konsep");P>=0&&(s=P,d=Math.max(0,Math.min(t.langkahKonsep.length-1,Number(R.dataset.drawerJump))),C(),me()),de(!1);return}const j=M.closest("[data-map-node]");if(j!=null&&j.dataset.mapNode&&t.petaKonsep){c=j.dataset.mapNode;const P=e.querySelector('[data-role="concept-map-slot"]');P&&(P.innerHTML=ut(t.petaKonsep,c));return}const _=M.closest("[data-jump-concept]");if((_==null?void 0:_.dataset.jumpConcept)!==void 0){const P=r("konsep");P>=0&&(s=P,d=Math.max(0,Math.min(t.langkahKonsep.length-1,Number(_.dataset.jumpConcept))),C(),me());return}const te=M.closest("[data-stage-btn]");if(te){s=Number(te.dataset.stageBtn),me();return}const ce=M.closest("[data-concept-btn]");if(ce){d=Number(ce.dataset.conceptBtn),C();return}const re=M.closest("[data-concept-nav]");if(re){re.dataset.conceptNav==="prev"&&d>0&&d--,re.dataset.conceptNav==="next"&&d<t.langkahKonsep.length-1&&d++,C();return}const xe=M.closest("[data-nav]");if(xe){xe.dataset.nav==="prev"&&s>0&&s--,xe.dataset.nav==="next"&&s<l.length-1&&s++,me();return}if(M.closest('[data-role="toggle-lab"]')&&S){const P=e.querySelector('[data-role="inline-lab-wrap"]'),Q=e.querySelector('[data-role="inline-lab-frame"]'),ae=P.classList.contains("hidden");P.classList.toggle("hidden",!ae),ae&&!Q.src&&(Q.src=S);return}const se=M.closest("[data-quiz-opt]");if(se){const[P,Q]=String(se.dataset.quizOpt).split("-").map(Number);x[P]=Q,O(),T();return}const oe=M.closest("#pk-check");if(oe){if(oe.disabled)return;const P=e.querySelector("#portal-submission-status"),Q=e.querySelector("#pk-class-code").value.trim(),ae=e.querySelector("#pk-student-name").value.trim(),Z=e.querySelector('[data-role="verified-fields"]'),ne=e.querySelector("#btn-submit-db");if(!Q||!ae){m=null,Z==null||Z.classList.add("hidden"),ne.disabled=!0,P.textContent="Isi kode kelas dan nama lengkap terlebih dahulu.";return}oe.disabled=!0,P.textContent="Memeriksa kode kelas dan nama...";try{const J=await Ft(t.id,Q,ae);if(!J.success)throw new Error(String(J.message||"Verifikasi gagal."));const nt=J.due?new Date(String(J.due)).getTime():NaN,ht=Number.isFinite(nt)&&Date.now()>nt&&!J.allowLate;if(!J.stored&&(J.open===!1||ht)){m=null,Z==null||Z.classList.add("hidden"),ne.disabled=!0,P.textContent="Pengumpulan ditutup atau tenggat telah berakhir. Hubungi guru.";return}m={assignmentId:String(J.assignmentId||""),classCode:Q.toUpperCase(),studentAccessCode:String(J.studentAccessCode||Q.toUpperCase()),name:String(J.name||ae),className:String(J.className||""),nis:String(J.nis||""),revision:Number(J.revision||0)},e.querySelector("#student-name").value=m.name,e.querySelector("#student-class").value=m.className,e.querySelector("#student-nis").value=m.nis,Z==null||Z.classList.remove("hidden"),ne.disabled=!!J.stored,P.textContent=J.stored?`Jawaban atas nama ${m.name} sudah final (${J.submissionId}).`:`Terverifikasi: ${m.name} (${m.className}). Siap mengumpulkan.`}catch(J){m=null,Z==null||Z.classList.add("hidden"),ne.disabled=!0,P.textContent=J instanceof Error?J.message:"Verifikasi gagal."}finally{oe.disabled=!1}return}const be=M.closest("#btn-submit-db");if(be&&m&&!be.disabled){const P=e.querySelector("#portal-submission-status");be.disabled=!0;try{const Q=Nt(t.id,t.meta.judul,x,t.evaluasi,m,t.latihanMandiri),ae=`${m.assignmentId}|${m.name.toLowerCase()}|${m.studentAccessCode}|${m.revision}`,Z={...Q,assignmentId:m.assignmentId,classCode:m.classCode,studentName:m.name,studentAccessCode:m.studentAccessCode,assignmentRevision:m.revision,submissionId:await rt(ae),receiptToken:await rt("receipt|"+ae),submittedAt:new Date().toISOString()};P.textContent="Mengirim jawaban final...";const ne=await jt(Z);if(!ne.success||!ne.stored)throw new Error(ne.message||"Server menolak kiriman.");Bt(t.id),z(),P.textContent=`Tersimpan dan dikunci. Bukti: ${ne.submissionId}`}catch(Q){be.disabled=!1,P.textContent=Q instanceof Error?Q.message:"Pengiriman gagal."}}}),me()}const sn="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function ee(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function pt(t,e){t.innerHTML=`
    <div class="max-w-2xl mx-auto p-10 space-y-4">
      <h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1>
      <p class="text-sm text-muted leading-relaxed">${ee(e)}</p>
      <div class="flex flex-wrap gap-2">
        <button type="button" data-action="retry-material" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold">Coba Muat Ulang</button>
        <a href="./index.html" class="inline-block px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium hover:border-accent">Kembali ke Alur Belajar</a>
      </div>
    </div>
  `;const a=t.querySelector('[data-action="retry-material"]');a&&a.addEventListener("click",()=>window.location.reload())}async function mt(t,e,a){var n;try{const[o,l]=await Promise.all([yt(),kt()]);if(!o.length)return;const r=(l==null?void 0:l.hidden)||{},i=Array.isArray(l==null?void 0:l.learningOrder)&&l.learningOrder.length>0?new Set(l.learningOrder):null,s=o.filter($=>!(r[$.id]||$.mediaId&&r[$.mediaId]||i&&!i.has($.id)&&!($.mediaId&&i.has($.mediaId)))),d=$t(s,l),{current:c,prev:u,next:p}=wt(d,t);if(!c)return;const x=ee(c.chapter.name.split(":")[0]||c.chapter.name),m=`${ee(c.gradeLabel)} · ${x} · Materi ${c.stepInChapter} dari ${c.totalInChapter}`;if(e==="json"){const $=a.querySelector("header > div");if($){const v=document.createElement("p");v.dataset.role="curriculum-breadcrumb",v.className="font-mono tabular-nums text-[11px] text-muted truncate mt-0.5",v.textContent=m,(n=$.querySelector(".min-w-0"))==null||n.appendChild(v)}const h=a.querySelector("main");if(h){const v=document.createElement("nav");v.dataset.role="adjacent-materials",v.setAttribute("aria-label","Navigasi urutan materi"),v.className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch",v.innerHTML=`
          ${u?`<a href="${ee(fe(u))}" class="p-3.5 rounded-xl border border-hairline bg-surface hover:border-accent transition-colors text-left space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">← Materi Sebelumnya</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${ee(u.title??"")}</span>
                 </a>`:'<div class="hidden sm:block"></div>'}
          <a href="./index.html" class="px-4 py-3 rounded-xl border border-hairline bg-subtle/60 hover:border-accent transition-colors flex items-center justify-center text-xs font-mono font-semibold text-accent">
            Lihat Alur Belajar
          </a>
          ${p?`<a href="${ee(fe(p))}" class="p-3.5 rounded-xl border border-accent/40 bg-surface hover:border-accent transition-colors text-left sm:text-right space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-accent">Materi Selanjutnya →</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${ee(p.title??"")}</span>
                 </a>`:`<div class="p-3.5 rounded-xl border border-hairline bg-subtle/40 text-left sm:text-right flex flex-col justify-center">
                   <span class="font-mono text-[10px] uppercase tracking-wider text-muted">Akhir Jalur</span>
                   <span class="text-xs text-muted">Semua materi berurutan selesai.</span>
                 </div>`}
        `,h.appendChild(v)}return}const b=a.querySelector('[data-role="legacy-breadcrumb"]');b&&(b.textContent=m);const g=document.createElement("div");g.dataset.role="adjacent-materials",g.className="border-t border-hairline bg-surface px-4 py-2 flex items-center justify-between gap-3 text-xs",g.innerHTML=`
      ${u?`<a href="${ee(fe(u))}" class="text-muted hover:text-accent truncate max-w-[40%]">← ${ee(u.title??"")}</a>`:'<span class="text-muted">Awal Alur</span>'}
      <a href="./index.html" class="font-mono text-accent font-semibold shrink-0">Alur Belajar</a>
      ${p?`<a href="${ee(fe(p))}" class="text-accent font-medium hover:underline truncate max-w-[40%]">${ee(p.title??"")} →</a>`:'<span class="text-muted">Akhir Alur</span>'}
    `,a.appendChild(g);const y=a.querySelector("#legacy-frame");y&&(y.className="w-full h-[calc(100vh-84px)] border-0 bg-white")}catch{}}try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}const ie=document.getElementById("reader-app"),Se=new URLSearchParams(window.location.search),Fe=Se.get("id")||"",xt=Se.get("media")||"",on=Se.get("file")||"",ln=Se.get("title")||"";ie.innerHTML='<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>';vt({id:Fe,mediaId:xt,file:on,title:ln}).then(t=>{if(!t.success){pt(ie,t.message);return}if(t.format==="json"){if(document.title=`${t.content.meta.judul} · PortalKimia`,rn(t.content,ie),t.source==="fallback"){const a=ie.querySelector("main");if(a){const n=document.createElement("div");n.dataset.role="fallback-notice",n.className="mb-6 px-4 py-2.5 rounded-xl border border-amberlab/40 bg-subtle text-xs text-ink leading-relaxed",n.textContent="Server Google sedang lambat/terputus — menampilkan salinan cadangan materi. Pengumpulan tugas ke guru tetap membutuhkan koneksi ke script.google.com.",a.insertBefore(n,a.firstChild)}}mt({id:Fe,mediaId:xt||t.content.id,title:t.content.meta.judul},"json",ie);return}document.title=`${t.title} · PortalKimia (Edisi Klasik)`,ie.innerHTML=`
      <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-3 min-w-0">
          <a href="./index.html" class="text-accent font-medium hover:underline shrink-0">← Alur Belajar</a>
          <span data-role="legacy-breadcrumb" class="font-mono text-[11px] text-muted truncate"></span>
        </div>
        <span class="font-mono text-muted shrink-0">Mode Edisi Klasik</span>
      </div>
      <iframe id="legacy-frame" sandbox="${sn}" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
    `;const e=document.getElementById("legacy-frame");e.srcdoc=Ct(t.html),mt({id:Fe,title:t.title},"legacy",ie)}).catch(t=>{pt(ie,t instanceof Error?t.message:"Terjadi kesalahan saat memuat materi.")});
