import{L as pe,G as ge,b as _e,a as Qe,f as Ve}from"./gasApi-BnS2aExO.js";import{b as Ge,f as Ze,a as le}from"./curriculum-CzmBArlg.js";const Xe=/(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;function De(e){const t=String(e||"").trim();if(!t||/^javascript:/i.test(t)||/^data:/i.test(t))return null;const r=t.match(Xe);if(r&&r[1])return pe+r[1];const a=t.replace(new RegExp(`^(${We(pe)})+`,"i"),"").replace(/^\.?\//,"");return/^https?:\/\//i.test(a)?a:/^[A-Za-z0-9_-]+\.html$/i.test(a)?pe+a:null}function Ye(e){return String(e||"").replace(/href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,(t,r,a)=>{const o=De(a);return o?`href=${r}${o}${r}`:t})}function We(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const ye="pk_draft_fields_",Ke=2e4,et=12e3;function tt(){const e=new Uint8Array(24);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function V(e){const t=document.getElementById(e);return((t==null?void 0:t.value)||"").trim()}function Ne(e){const t=document.createElement("div");return t.innerHTML=String(e||""),(t.textContent||"").trim()}function at(e){try{const t={};document.querySelectorAll("input[id], textarea[id], select[id]").forEach(r=>{const a=r;/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(a.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(a.id)||a.value&&(t[a.id]=a.value)}),localStorage.setItem(ye+e,JSON.stringify(t))}catch{}}function rt(e){try{const t=localStorage.getItem(ye+e);if(!t)return;const r=JSON.parse(t);Object.entries(r).forEach(([a,o])=>{const s=document.getElementById(a);s&&!s.value&&typeof o=="string"&&(s.value=o)})}catch{}}function nt(e){try{localStorage.removeItem(ye+e)}catch{}}function st(e,t,r,a,o){const s={nama:V("student-name")||V("pk-student-name")||(o==null?void 0:o.name)||"",kelas:V("student-class")||(o==null?void 0:o.className)||V("pk-class-code")||"",nis:V("student-nis")||V("student-no")||(o==null?void 0:o.nis)||"",tanggal:V("student-date")};if(!s.nama||!s.kelas)throw new Error("Isi nama lengkap dan kelas sebelum mengirim.");const n={kuis:[],esai:{},lks:{},refleksi:{},isianLain:{}};let m=0;a.forEach((u,c)=>{const l=r[c]??null,x=l!==null&&l===u.answer;x&&m++,n.kuis.push({nomor:c+1,pertanyaan:Ne(u.q),pilihan:l,jawaban:l===null?"":Ne(u.options[l]||""),benar:x})}),document.querySelectorAll("input[id], textarea[id], select[id]").forEach(u=>{const c=u;if(/^(password|file|hidden|button|submit|reset)$/i.test(c.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(c.id))return;const l=c.id.replace(/^mob-/,""),x=/^(checkbox|radio)$/.test(c.type)?c.checked?c.value:"":c.value,f=/essay|esai/i.test(l)?n.esai:/^(obs-|lks-|lkpd-)/.test(l)?n.lks:/reflec|refleksi|^ref-/.test(l)?n.refleksi:n.isianLain;(!(l in f)||x!=="")&&(f[l]=x)}),document.querySelectorAll("[data-calc-group]").forEach(u=>{const c=u.getAttribute("data-calc-group")||"";if(!c)return;const l=V(`${c}-diketahui`),x=V(`${c}-rumus`),f=V(`${c}-hasil`);l||x||f?n.esai[c]=[`Diketahui: ${l||"-"}`,`Rumus/Konsep: ${x||"-"}`,`Hasil Akhir: ${f||"-"}`].join(`
`):c in n.esai||(n.esai[c]="")});const d=a.length?Math.round(m/a.length*100):0,i=[t,`${s.nama} | ${s.kelas}`,`Nilai kuis: ${d}`,...["esai","lks","isianLain","refleksi"].map(u=>`${u.toUpperCase()}
`+Object.entries(n[u]).map(([c,l])=>`${c}: ${l}`).join(`
`))].join(`

`);return{schemaVersion:3,mediaVersion:"submission-v3-final",mediaId:e,materi:t,siswa:s,nilai:{skorKuis:d,benar:m,total:a.length},jawaban:n,laporanTeks:i}}async function Pe(e){const t=new TextEncoder().encode(e),r=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(r),a=>a.toString(16).padStart(2,"0")).join("").slice(0,48)}async function ot(e,t,r){const a=t.trim().toUpperCase(),o=await fetch(ge,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(Ke),body:JSON.stringify({action:"studentAccess",mediaId:e,classCode:a,studentAccessCode:a,studentName:r})});if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.json()}function lt(e,t){return new Promise((r,a)=>{const o="pkReceipt_"+tt(),s=window,n=document.createElement("script"),m=()=>{clearTimeout(d),n.remove(),delete s[o]},d=setTimeout(()=>{m(),a(new Error("Konfirmasi server belum diterima."))},et);s[o]=i=>{m(),r(i)},n.onerror=()=>{m(),a(new Error("Konfirmasi server belum dapat diakses."))},n.src=`${ge}?action=submissionStatus&submissionId=${encodeURIComponent(e)}&receiptToken=${encodeURIComponent(t)}&callback=${o}`,document.head.appendChild(n)})}async function it(e){let t;try{t=await fetch(ge,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(Ke),body:JSON.stringify(e)})}catch(r){try{const a=await lt(e.submissionId,e.receiptToken);if((a==null?void 0:a.success)===!0&&a.stored===!0&&a.submissionId===e.submissionId)return{success:!0,stored:!0,submissionId:a.submissionId}}catch{}throw r}if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}function ae(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ct(e){const t=e.trim();return t&&(/^(https?:\/\/|data:image\/|\.{0,2}\/)/i.test(t)||!/^[a-z][a-z0-9+.-]*:/i.test(t))?ae(t):""}function ze(e){const t=Number(e);return Number.isFinite(t)?Math.min(100,Math.max(0,t)):50}function dt(e,t){const r=ct(String(e.src||"")),a=String(e.alt||"Ilustrasi fenomena kimia"),o=ae(a),s=e.credit?String(e.credit):"",n=Array.isArray(e.hotspots)?e.hotspots:[];t.innerHTML=`
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${r}" alt="${o}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${n.map((i,u)=>`
          <button type="button" data-hotspot="${ae(String(i.id))}"
            style="left:${ze(i.x)}%;top:${ze(i.y)}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${ae(String(i.label))}">${u+1}</button>`).join("")}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${n.length?`Klik nomor 1–${n.length} pada gambar untuk melihat penjelasan molekulernya.`:o}
      </div>
      ${s?`<p class="text-[11px] font-mono text-muted">${ae(s)}</p>`:""}
    </div>
  `;const m=t.querySelector('[data-role="hotspot-panel"]'),d=i=>{const u=i.target.closest("button[data-hotspot]");if(!u)return;const c=n.find(l=>String(l.id)===u.dataset.hotspot);c&&(m.innerHTML=`<strong class="text-ink font-semibold">${ae(String(c.label))}:</strong> ${ae(String(c.penjelasan))}`)};return t.addEventListener("click",d),()=>t.removeEventListener("click",d)}function ut(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function pt(e,t){const r=String(e.labelSolvent||"Pelarut (H₂O)"),a=String(e.labelSolute||"Zat Terlarut"),o=Number(e.maxSolute??24),s=Number.isFinite(o)&&o>=0?Math.round(o):24,n=Number(e.defaultSolute??8);let m=Number.isFinite(n)?Math.min(s,Math.max(0,Math.round(n))):0;const d=()=>{const c=[];for(let f=0;f<28;f++){const b=24+f*53%352,v=24+f*37%152;c.push(`<circle cx="${b}" cy="${v}" r="5" fill="#94A3B8" opacity="0.65" />`)}for(let f=0;f<m;f++){const b=30+(f*67+19)%340,v=28+(f*43+13)%144;c.push(`<circle cx="${b}" cy="${v}" r="6.5" fill="var(--accent-primary)" />`)}const l=t.querySelector('[data-role="scene"]'),x=t.querySelector('[data-role="readout"]');l.innerHTML=c.join(""),x.textContent=`Jumlah ${a}: ${m} partikel · Rasio terhadap ${r}: ${(m/28).toFixed(2)}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${ut(a)}</label>
        <input type="range" min="0" max="${s}" value="${m}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const i=t.querySelector('input[type="range"]'),u=()=>{m=Number(i.value),d()};return i.addEventListener("input",u),d(),()=>i.removeEventListener("input",u)}const ie=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"],mt=["K","L","M","N"],xt=[{z:3,sym:"Li"},{z:11,sym:"Na"},{z:15,sym:"P"},{z:17,sym:"Cl"},{z:19,sym:"K"},{z:20,sym:"Ca"}],ft={3:{color:"#DC2626",label:"Merah karmin",wavelength:"~671 nm",spectrumPct:86},5:{color:"#16A34A",label:"Hijau terang",wavelength:"~546 nm",spectrumPct:48},11:{color:"#EAB308",label:"Kuning keemasan",wavelength:"~589 nm",spectrumPct:62},19:{color:"#7C3AED",label:"Ungu pucat",wavelength:"~404 / 766 nm",spectrumPct:14},20:{color:"#EA580C",label:"Merah bata",wavelength:"~622 nm",spectrumPct:74}};function bt(e){const t=[2,8,8,2],r=[];let a=e;for(let o=0;o<t.length&&a>0;o++){const s=Math.min(a,t[o]);r.push(s),a-=s}return r}function ht(e,t){const r=Number(e.defaultZ??11);let a=Number.isFinite(r)?Math.min(20,Math.max(1,Math.round(r))):11;const o=!!e.showFlameTest,s=e.showExcitation!==!1;let n=!1,m=null;const d=()=>{const l=bt(a),x=t.querySelector('[data-role="bohr-svg"]'),f=l.length-1,b=ft[a],v=l.map((g,h)=>{const $=34+h*23,L=`<text x="140" y="${130-$+10}" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">${mt[h]}</text>`,A=h%2===0?"pk-orbit":"pk-orbit-rev",E=Array.from({length:g},(j,C)=>{const B=2*Math.PI*C/g-Math.PI/2,J=n&&h===f&&C===0,I=J?Math.min(120,$+18):$,q=140+I*Math.cos(B),P=130+I*Math.sin(B),R=J?(b==null?void 0:b.color)||"var(--accent-amber)":"var(--accent-primary)";return`<circle cx="${q}" cy="${P}" r="${J?5.5:4.5}" fill="${R}" />`}).join("");return`<circle cx="140" cy="130" r="${$}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="${h===f?"none":"3 2"}" />${L}<g class="${A}" style="animation-duration:${14+h*7}s">${E}</g>`}).join(""),M=n?`<g class="pk-photon">
           <path d="M 162 42 Q 170 30 178 42 T 194 42 T 210 42" fill="none" stroke="${(b==null?void 0:b.color)||"#D97706"}" stroke-width="2.5" />
           <text x="190" y="24" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${(b==null?void 0:b.color)||"#D97706"}">foton h·ν</text>
         </g>`:"";x.innerHTML=`
      ${v}
      ${M}
      <circle cx="140" cy="130" r="15" fill="var(--accent-amber)" />
      <text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11.5" font-family="JetBrains Mono" font-weight="700">${ie[a]||"X"}</text>
    `,t.querySelectorAll("[data-quick-z]").forEach(g=>{const h=g;h.className=Number(h.dataset.quickZ)===a?"px-2.5 py-0.5 rounded border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-0.5 rounded border border-hairline bg-surface text-muted font-mono text-[11px] hover:text-ink"});const w=t.querySelector('[data-role="bohr-info"]');if(w.textContent=`Z = ${a} (${ie[a]||"Unsur"}) · Kulit (K,L,M,N): ${l.join(", ")} · Elektron valensi: ${l[l.length-1]}`,o){const g=t.querySelector('[data-role="flame-bar"]'),h=t.querySelector('[data-role="flame-swatch"]'),$=t.querySelector('[data-role="flame-text"]'),L=t.querySelector('[data-role="spectrum-line"]');b?(g.classList.remove("opacity-70"),h.style.backgroundColor=b.color,$.textContent=`Uji nyala ${ie[a]}: ${b.label} (${b.wavelength})`,L.style.left=`${b.spectrumPct}%`,L.style.backgroundColor=b.color,L.classList.remove("hidden")):(g.classList.add("opacity-70"),h.style.backgroundColor="var(--border-hairline)",$.textContent=`Uji nyala ${ie[a]}: Tidak memancarkan warna dominan di spektrum tampak`,L.classList.add("hidden"))}};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1" role="group" aria-label="Pilih unsur cepat">
          ${xt.map(l=>`<button type="button" data-quick-z="${l.z}">${l.sym} (${l.z})</button>`).join("")}
        </div>
        ${s?'<button type="button" data-role="excite-btn" class="px-2.5 py-1 rounded-lg border border-amberlab/50 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle transition-colors">Berikan Energi (Eksitasi)</button>':""}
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
  `;const i=t.querySelector('input[type="range"]'),u=()=>{a=Number(i.value),d()},c=l=>{const x=l.target,f=x.closest("[data-quick-z]");if(f!=null&&f.dataset.quickZ){a=Number(f.dataset.quickZ),i.value=String(a),d();return}x.closest('[data-role="excite-btn"]')&&(n=!0,d(),m&&clearTimeout(m),m=setTimeout(()=>{n=!1,d()},1150))};return i.addEventListener("input",u),t.addEventListener("click",c),d(),()=>{m&&clearTimeout(m),i.removeEventListener("input",u),t.removeEventListener("click",c)}}const me={linear:{label:"Linear (AX₂)",angle:"180°",example:"CO₂",bonds:[[70,100],[210,100]]},trigonal:{label:"Trigonal Planar (AX₃)",angle:"120°",example:"BF₃",bonds:[[140,35],[80,145],[200,145]]},tetrahedral:{label:"Tetrahedral (AX₄)",angle:"109,5°",example:"CH₄",bonds:[[140,35],[75,140],[205,140],[140,165]]},bent:{label:"Bengkok / V (AX₂E₂)",angle:"104,5°",example:"H₂O",bonds:[[85,145],[195,145]]}};function gt(e,t){const r=String(e.defaultShape||"tetrahedral");t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(me).map(([s,n])=>`<button type="button" data-shape="${s}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${n.example}</button>`).join("")}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const a=s=>{const n=me[s]||me.tetrahedral,m=t.querySelector('[data-role="vsepr-svg"]');m.innerHTML=n.bonds.map(([d,i])=>`<line x1="140" y1="100" x2="${d}" y2="${i}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${d}" cy="${i}" r="12" fill="var(--accent-primary)" />`).join("")+'<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />',t.querySelector('[data-role="vsepr-info"]').textContent=`${n.label} · Sudut ikatan: ${n.angle} · Contoh: ${n.example}`},o=s=>{const n=s.target.closest("button[data-shape]");n!=null&&n.dataset.shape&&a(n.dataset.shape)};return t.addEventListener("click",o),a(r),()=>t.removeEventListener("click",o)}function yt(e,t){const r=Number(e.deltaH??-57.2),a=Number.isFinite(r)?r:-57.2,o=Number(e.ea??80),s=Number.isFinite(o)?o:80,n=Number(e.eaCatalyst??45),m=Number.isFinite(n)?n:45;let d=!1;const i=()=>{const l=a<0?96:a>0?146:122,x=a<0?152:a>0?94:122,f=Math.max(22,l-s*.72),b=Math.max(30,l-m*.72),v=d?b:f,M=a<0?"Reaksi Eksoterm":a>0?"Reaksi Endoterm":"Reaksi Isotermal (ΔH = 0)",w=t.querySelector('[data-role="energy-svg"]');w.innerHTML=`
      <!-- Axes -->
      <line x1="40" y1="18" x2="40" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="40" y1="178" x2="380" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <text x="16" y="102" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" transform="rotate(-90 16 102)" text-anchor="middle">Energi (H)</text>
      <text x="210" y="193" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" text-anchor="middle">Koordinat Reaksi →</text>

      <!-- Baseline reference for Reactant level -->
      <line x1="120" y1="${l}" x2="335" y2="${l}" stroke="var(--border-hairline)" stroke-width="1.2" stroke-dasharray="4 3" />

      <!-- ΔH vertical double arrow (shaded region hint) -->
      ${a!==0?`<line x1="322" y1="${l}" x2="322" y2="${x}" stroke="var(--accent-amber)" stroke-width="2" />
             <text x="328" y="${(l+x)/2+4}" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">ΔH = ${a}</text>`:`<text x="328" y="${l-6}" font-size="9.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔH = 0</text>`}

      <!-- Uncatalyzed solid curve (always shown for direct comparison) -->
      <path d="M 52 ${l} L 120 ${l} Q 200 ${f} 280 ${x} L 362 ${x}" fill="none" stroke="var(--accent-primary)" stroke-width="${d?2:3}" opacity="${d?"0.45":"1"}" />

      <!-- Catalyzed dashed curve -->
      ${d?`<path d="M 120 ${l} Q 200 ${b} 280 ${x}" fill="none" stroke="var(--accent-amber)" stroke-width="3" stroke-dasharray="6 3" />`:""}

      <!-- Eₐ vertical measurement arrow -->
      <line x1="200" y1="${l}" x2="200" y2="${v+14}" stroke="${d?"var(--accent-amber)":"var(--accent-primary)"}" stroke-width="1.5" stroke-dasharray="2 2" />
      <text x="200" y="${Math.max(15,v+8)}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="${d?"var(--accent-amber)":"var(--accent-primary)"}">Eₐ = ${d?m:s} kJ/mol</text>
      ${d?`<text x="200" y="${Math.max(14,f+6)}" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">tanpa katalis: ${s}</text>`:""}

      <text x="54" y="${l-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Reaktan</text>
      <text x="284" y="${x-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Produk</text>
    `,t.querySelector('[data-role="energy-info"]').textContent=`${M} · ΔH = ${a} kJ/mol · Lintasan: ${d?"dengan katalis (ΔH tetap!)":"tanpa katalis"}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 202" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="pk-range" /> Tambahkan katalis (menurunkan Eₐ tanpa mengubah ΔH)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const u=t.querySelector('input[type="checkbox"]'),c=()=>{d=u.checked,i()};return u.addEventListener("change",c),i(),()=>u.removeEventListener("change",c)}const vt=[{id:"universal",label:"Universal"},{id:"kubis",label:"Kubis Ungu"},{id:"pp",label:"Fenolftalein"},{id:"lakmus",label:"Lakmus"}],kt=[{label:"HCl 0,1M",ph:1},{label:"CH₃COOH",ph:3},{label:"Air Murni",ph:7},{label:"NH₃",ph:10.5},{label:"NaOH 0,1M",ph:13}];function $t(e,t){return t==="pp"?e<8.3?{bg:"#F1F5F9",ink:"#1E293B",label:"Tak berwarna (< 8,3)"}:e<10?{bg:"#F472B6",ink:"#FFFFFF",label:"Merah muda transisi (8,3–10,0)"}:{bg:"#DB2777",ink:"#FFFFFF",label:"Merah keunguan (≥ 10,0)"}:t==="lakmus"?e<6.5?{bg:"#DC2626",ink:"#FFFFFF",label:"Merah (Asam)"}:e<=7.5?{bg:"#7C3AED",ink:"#FFFFFF",label:"Ungu (Netral)"}:{bg:"#2563EB",ink:"#FFFFFF",label:"Biru (Basa)"}:t==="kubis"?e<=2.5?{bg:"#BE123C",ink:"#FFFFFF",label:"Merah menyala"}:e<=4.5?{bg:"#DB2777",ink:"#FFFFFF",label:"Merah muda"}:e<=7.5?{bg:"#7E22CE",ink:"#FFFFFF",label:"Ungu antosianin"}:e<=9.5?{bg:"#0284C7",ink:"#FFFFFF",label:"Biru"}:e<=11.5?{bg:"#0D9488",ink:"#FFFFFF",label:"Hijau kebiruan"}:{bg:"#EAB308",ink:"#17191C",label:"Kuning kehijauan"}:e<=2?{bg:"#DC2626",ink:"#FFFFFF",label:"Asam kuat"}:e<=4?{bg:"#EA580C",ink:"#FFFFFF",label:"Asam sedang"}:e<=6?{bg:"#EAB308",ink:"#17191C",label:"Asam lemah"}:e<8?{bg:"#16A34A",ink:"#FFFFFF",label:"Netral"}:e<=10?{bg:"#0284C7",ink:"#FFFFFF",label:"Basa lemah"}:{bg:"#1E3A8A",ink:"#FFFFFF",label:"Basa kuat"}}function wt(e,t){const r=Number(e.defaultPh??7);let a=Number.isFinite(r)?Math.min(14,Math.max(0,r)):7,o=e.defaultIndicator||"universal";const s=()=>{const i=Math.pow(10,-a),u=Math.pow(10,-(14-a)),c=a<7?"Asam":a>7?"Basa":"Netral",l=$t(a,o),x=Math.max(4,Math.min(100,(14-a)/14*100)),f=Math.max(4,Math.min(100,a/14*100)),b=a/14*100;t.querySelectorAll("[data-ind]").forEach(w=>{const g=w;g.className=g.dataset.ind===o?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted text-[11px] hover:text-ink"});const v=t.querySelector('[data-role="ph-stage"]');v.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-3 rounded-xl border border-hairline bg-surface">
        <div class="sm:col-span-5 flex flex-col items-center">
          <svg viewBox="0 0 150 132" class="w-full max-w-[160px]">
            <rect x="28" y="44" width="94" height="70" rx="8" fill="${l.bg}" opacity="0.92" />
            <path d="M 24 24 L 24 108 Q 24 116 32 116 L 118 116 Q 126 116 126 108 L 126 24" fill="none" stroke="var(--ink-secondary)" stroke-width="2.2" />
            <line x1="18" y1="24" x2="132" y2="24" stroke="var(--ink-secondary)" stroke-width="2" />
            <text x="75" y="76" text-anchor="middle" font-size="18" font-family="JetBrains Mono" font-weight="700" fill="${l.ink}">pH ${a.toFixed(1)}</text>
            <text x="75" y="94" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="${l.ink}">${c}</text>
          </svg>
          <span class="font-mono text-[10px] text-muted text-center">${l.label}</span>
        </div>
        <div class="sm:col-span-7 space-y-2.5 text-xs">
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[H⁺]</span>
              <span class="tabular-nums text-muted">${i.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#DC2626] transition-all" style="width:${x}%"></div>
            </div>
          </div>
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[OH⁻]</span>
              <span class="tabular-nums text-muted">${u.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#2563EB] transition-all" style="width:${f}%"></div>
            </div>
          </div>
          <div class="pt-1 flex flex-wrap gap-1">
            ${kt.map(w=>`<button type="button" data-ph-preset="${w.ph}" class="px-2 py-0.5 rounded border border-hairline bg-canvas text-[10px] font-mono text-ink hover:border-accent">${w.label}</button>`).join("")}
          </div>
        </div>
      </div>
    `;const M=t.querySelector('[data-role="ph-pointer"]');M.style.left=`calc(${b}% - 5px)`,t.querySelector('[data-role="ph-info"]').textContent=`[H⁺] = ${i.toExponential(2)} M · [OH⁻] = ${u.toExponential(2)} M · pOH = ${(14-a).toFixed(1)}`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih indikator">
        ${vt.map(i=>`<button type="button" data-ind="${i.id}">${i.label}</button>`).join("")}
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
  `;const n=t.querySelector('input[type="range"]'),m=()=>{a=Number(n.value),s()},d=i=>{const u=i.target,c=u.closest("[data-ind]");if(c!=null&&c.dataset.ind){o=c.dataset.ind,s();return}const l=u.closest("[data-ph-preset]");(l==null?void 0:l.dataset.phPreset)!==void 0&&(a=Number(l.dataset.phPreset),n.value=String(a),s())};return n.addEventListener("input",m),t.addEventListener("click",d),s(),()=>{n.removeEventListener("input",m),t.removeEventListener("click",d)}}function Mt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function St(e,t){const r=String(e.reaction||"2 NO₂(g) ⇌ N₂O₄(g)"),a=Number(e.deltaH??-57.2),o=Number.isFinite(a)?a:-57.2;let s=300,n=1;const m=()=>{const l=o<0?(300-s)*.25:(s-300)*.25,x=(n-1)*10,f=Math.min(92,Math.max(8,Math.round(50+l+x))),b=100-f,v=44+(n-1)*12,M=Math.min(.88,Math.max(.12,b/100*.85*(.65+n*.12))),w=Math.max(1,Math.round(b/100*12)),g=Math.max(1,Math.round(f/100*6)),h=v+12,$=Math.max(36,152-h),L=Array.from({length:w},(I,q)=>{const P=34+q*37%162,R=h+q*23%Math.max(14,$-12)+6;return`<circle cx="${P}" cy="${R}" r="5.5" fill="#B45309" stroke="#fff" stroke-width="0.8" />`}).join(""),A=Array.from({length:g},(I,q)=>{const P=42+q*49%146,R=h+(q*31+10)%Math.max(14,$-14)+6;return`<g>
        <circle cx="${P-4.5}" cy="${R}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
        <circle cx="${P+4.5}" cy="${R}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
      </g>`}).join(""),E=f>=50?1:-1,j=E>0?"M 232 95 L 270 95 L 276 62 Q 305 80 335 84 L 388 84":"M 232 95 L 270 95 L 276 122 Q 305 104 335 98 L 388 98",C=E>0?"M 232 95 L 270 95 Q 305 88 335 84 L 388 84":"M 232 95 L 270 95 Q 305 97 335 98 L 388 98",B=Math.abs(f-50)<4?"Kesetimbangan awal":f>50?"Bergeser ke kanan (N₂O₄)":"Bergeser ke kiri (NO₂)",J=t.querySelector('[data-role="eq-stage"]');J.innerHTML=`
      <svg viewBox="0 0 400 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Sealed Syringe / Piston Chamber -->
        <text x="115" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SILINDER PISTON TERTUTUP</text>
        <!-- Handle rod -->
        <rect x="111" y="24" width="8" height="${v-24}" fill="#64748B" />
        <rect x="86" y="24" width="58" height="6" rx="2" fill="#475569" />
        <!-- Piston head -->
        <rect x="24" y="${v}" width="182" height="10" rx="2" fill="#334155" />
        <!-- Gas tint background -->
        <rect x="24" y="${v+10}" width="182" height="${154-(v+10)}" fill="#B45309" opacity="${M.toFixed(2)}" />
        <!-- Chamber glass walls -->
        <path d="M 22 36 L 22 156 L 208 156 L 208 36" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${L}
        ${A}
        <!-- Legend -->
        <circle cx="34" cy="172" r="4.5" fill="#B45309" />
        <text x="43" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">NO₂ (cokelat) ${b}%</text>
        <circle cx="132" cy="172" r="4" fill="#0F5C59" /><circle cx="139" cy="172" r="4" fill="#0F5C59" />
        <text x="148" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">N₂O₄ ${f}%</text>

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
    `,t.querySelector('[data-role="bar-r"]').style.width=`${b}%`,t.querySelector('[data-role="bar-p"]').style.width=`${f}%`,t.querySelector('[data-role="eq-info"]').textContent=`T = ${s} K · P = ${n} atm · Reaktan ${b}% : Produk ${f}%`};t.innerHTML=`
    <div class="space-y-3">
      <p class="font-mono text-xs font-semibold text-ink">${Mt(r)} (ΔH = ${o} kJ/mol)</p>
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
  `;const d=t.querySelector('[data-role="temp"]'),i=t.querySelector('[data-role="press"]'),u=()=>{s=Number(d.value),m()},c=()=>{n=Number(i.value),m()};return d.addEventListener("input",u),i.addEventListener("input",c),m(),()=>{d.removeEventListener("input",u),i.removeEventListener("input",c)}}function qe(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ct(e,t){const r=String(e.anode||"Zn"),a=String(e.cathode||"Cu"),o=Number(e.eCell??1.1),s=Number.isFinite(o)?o:1.1,n=qe(r),m=qe(a);return t.innerHTML=`
    <div class="space-y-3">
      <svg viewBox="0 0 380 180" class="w-full rounded-xl border border-hairline bg-surface">
        <rect x="30" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="240" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="65" y="40" width="22" height="95" rx="3" fill="var(--ink-secondary)" />
        <rect x="293" y="40" width="22" height="95" rx="3" fill="var(--accent-amber)" />
        <path d="M 76 40 L 76 20 L 304 20 L 304 40" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" />
        <path d="M 115 95 L 115 55 L 265 55 L 265 95" fill="none" stroke="#64748B" stroke-width="10" stroke-linecap="round" />
        <text x="190" y="15" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-primary)">e⁻ → (${s.toFixed(2)} V)</text>
        <text x="76" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Anoda (−): ${n}</text>
        <text x="304" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Katoda (+): ${m}</text>
      </svg>
      <p class="font-mono tabular-nums text-xs text-muted text-center">Oksidasi di anoda (${n}) · Reduksi di katoda (${m}) · E°sel = +${s.toFixed(2)} V</p>
    </div>
  `,()=>{}}const ce=[{id:"h2o",formula:"H₂O",name:"Air",mr:18,phase:"liquid",defaultMass:18,maxMass:72,step:4.5,atomSvg:()=>`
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
      <text x="0" y="3" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#0F5C59">Glc</text>`}];function xe(e){if(e===0)return"0";const t=Math.floor(Math.log10(Math.abs(e))),r=e/Math.pow(10,t),a={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"},o=String(t).split("").map(s=>a[s]||s).join("");return`${r.toFixed(2).replace(".",",")} × 10${o}`}function Lt(e,t){const r=String(e.defaultSubstance||"co2");let a=ce.find(i=>i.id===r)||ce[1],o=Number.isFinite(Number(e.defaultMass))?Number(e.defaultMass):a.defaultMass;const s=()=>{const i=o/a.mr,u=i*602e21,c=i*22.4,l=Math.min(12,Math.max(1,Math.round(i*3))),x=a.phase==="gas",f=x?Math.min(82,Math.max(8,c/45*82)):0,b=Array.from({length:l},(M,w)=>{const g=w%4,h=Math.floor(w/4),$=32+g*38+h%2*8,L=30+h*32;return`<g transform="translate(${$}, ${L})" class="pk-bob" style="animation-delay:${w*.14}s">${a.atomSvg()}</g>`}).join("");t.querySelectorAll("[data-sub]").forEach(M=>{const w=M,g=w.dataset.sub===a.id;w.className=g?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const v=t.querySelector('[data-role="mol-stage"]');v.innerHTML=`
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
        <text x="210" y="120" text-anchor="middle" font-size="21" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${i.toFixed(2).replace(".",",")}</text>
        <text x="210" y="138" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">mol ${a.formula}</text>

        <!-- Arrow to Particle Chamber (top right) -->
        <path d="M 256 96 L 284 74" fill="none" stroke="var(--accent-amber)" stroke-width="2" />
        <polygon points="280,70 289,70 286,78" fill="var(--accent-amber)" />
        <rect x="290" y="28" width="118" height="92" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <svg x="268" y="24" width="160" height="104" viewBox="0 0 180 120">${b}</svg>
        <text x="349" y="134" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${xe(u)} partikel</text>

        <!-- Arrow to Volume STP cylinder (bottom right) -->
        <path d="M 256 128 L 284 164" fill="none" stroke="var(--accent-primary)" stroke-width="2" />
        <rect x="290" y="148" width="118" height="62" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        ${x?`<rect x="304" y="160" width="22" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.2" />
               <rect x="305" y="${200-f*.44}" width="20" height="${Math.min(38,f*.44)}" rx="2" fill="var(--accent-primary)" opacity="0.55" />
               <text x="366" y="176" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${c.toFixed(1).replace(".",",")} L</text>
               <text x="366" y="191" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Gas STP (0 °C)</text>`:`<text x="349" y="176" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="var(--accent-amber)">Bukan gas STP</text>
               <text x="349" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">Fasa: ${a.phase==="liquid"?"cair":"padat"}</text>`}

        <!-- Bottom formula strip -->
        <text x="14" y="192" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = m / Mr = ${o.toFixed(1).replace(".",",")} / ${a.mr} = ${i.toFixed(2).replace(".",",")} mol</text>
        <text x="14" y="208" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">1 mol = 6,02 × 10²³ partikel · Vₘ(STP) = 22,4 L/mol (khusus gas)</text>
      </svg>
    `,t.querySelector('[data-role="mol-summary"]').textContent=x?`${a.formula}: m = ${o.toFixed(1).replace(".",",")} g · n = ${i.toFixed(2).replace(".",",")} mol · ${xe(u)} molekul · V(STP) = ${c.toFixed(1).replace(".",",")} L`:`${a.formula}: m = ${o.toFixed(1).replace(".",",")} g · n = ${i.toFixed(2).replace(".",",")} mol · ${xe(u)} molekul (Vₘ 22,4 L/mol hanya untuk gas)`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih zat">
        ${ce.map(i=>`<button type="button" data-sub="${i.id}">${i.formula} (${i.mr})</button>`).join("")}
      </div>
      <div data-role="mol-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Massa zat (g)</span>
        <input data-role="mass-slider" type="range" min="${a.step}" max="${a.maxMass}" step="${a.step}" value="${o}" class="flex-1 pk-range" />
      </label>
      <p data-role="mol-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const n=t.querySelector('[data-role="mass-slider"]'),m=()=>{o=Number(n.value),s()},d=i=>{const u=i.target.closest("[data-sub]");if(!(u!=null&&u.dataset.sub))return;const c=ce.find(l=>l.id===u.dataset.sub);c&&(a=c,o=c.defaultMass,n.min=String(c.step),n.max=String(c.maxMass),n.step=String(c.step),n.value=String(o),s())};return n.addEventListener("input",m),t.addEventListener("click",d),s(),()=>{n.removeEventListener("input",m),t.removeEventListener("click",d)}}function Bt(e){let t=.6,r=1.2;const a=()=>{const d=Math.min(t/2,r/6),i=Math.max(0,t-2*d),u=Math.max(0,r-6*d),c=2*d,l=3*d,x=l*22.4,f=Math.abs(t/2-r/6)<.01?"Stoikiometris (habis bersamaan)":t/2<r/6?"Al (pereaksi pembatas)":"HCl (pereaksi pembatas)",b=Math.min(10,Math.round(t*5)),v=Math.min(12,Math.round(r*2)),M=Math.min(9,Math.round(l*4)),w=Math.min(6,Math.round(i*5)),g=Math.min(6,Math.round(u*2)),h=(L,A,E,j,C,B=5)=>Array.from({length:L},(J,I)=>{const q=A+I%B*20,P=E+Math.floor(I/B)*20;return`<circle cx="${q}" cy="${P}" r="7" fill="${j}" /><text x="${q}" y="${P+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${C}</text>`}).join(""),$=e.querySelector('[data-role="stoich-stage"]');$.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">2 Al(s) + 6 HCl(aq) → 2 AlCl₃(aq) + 3 H₂(g)</text>

        <!-- Reactants Beaker -->
        <rect x="20" y="36" width="140" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <text x="90" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">AWAL (REAKTAN)</text>
        ${h(b,42,72,"#64748B","Al")}
        ${h(v,42,118,"#B45309","HCl",6)}
        <text x="90" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">${t.toFixed(2)} mol Al · ${r.toFixed(2)} mol HCl</text>

        <!-- Arrow -->
        <line x1="170" y1="98" x2="218" y2="98" stroke="var(--accent-primary)" stroke-width="2.5" />
        <polygon points="214,91 226,98 214,105" fill="var(--accent-primary)" />
        <text x="196" y="88" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">bereaksi</text>

        <!-- Products + Leftover Beaker -->
        <rect x="234" y="36" width="166" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" stroke-width="1.8" />
        <text x="317" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">AKHIR (PRODUK + SISA)</text>
        ${Array.from({length:M},(L,A)=>{const E=258+A%5*26,j=76+Math.floor(A/5)*18;return`<g class="pk-vapor" style="animation-delay:${A*.18}s"><circle cx="${E}" cy="${j}" r="5.5" fill="none" stroke="var(--accent-primary)" stroke-width="1.5" /><text x="${E}" y="${j+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" fill="var(--accent-primary)">H₂</text></g>`}).join("")}
        ${h(w,256,126,"#94A3B8","Al",6)}
        ${h(g,256,144,"#D97706","HCl",6)}
        <text x="317" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">${l.toFixed(2)} mol H₂ (${x.toFixed(1)} L STP)</text>

        <!-- Limiter pill -->
        <rect x="20" y="182" width="380" height="18" rx="6" fill="var(--status-ok-bg)" />
        <text x="210" y="194" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Pembatas: ${f} · AlCl₃ = ${c.toFixed(2)} mol · Sisa: ${i.toFixed(2)} Al, ${u.toFixed(2)} HCl</text>
      </svg>
    `,e.querySelector('[data-role="stoich-summary"]').textContent=`Rasio n/koef: Al = ${(t/2).toFixed(2)} · HCl = ${(r/6).toFixed(2)} → ${f}`};e.innerHTML=`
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
  `;const o=e.querySelector('[data-role="al-slider"]'),s=e.querySelector('[data-role="hcl-slider"]'),n=()=>{t=Number(o.value),a()},m=()=>{r=Number(s.value),a()};return o.addEventListener("input",n),s.addEventListener("input",m),a(),()=>{o.removeEventListener("input",n),s.removeEventListener("input",m)}}function Et(e,t){return String(e.mode||"bridge")==="stoichiometry"?Bt(t):Lt(e,t)}function Ft(e,t){let r=e.pair==="base"?"base":"acid",a=Number.isFinite(Number(e.defaultConc))?Number(e.defaultConc):.1;const o=18e-6,s=18e-6,n=()=>{const u=r==="acid",c=u?"HCl (Asam Kuat)":"NaOH (Basa Kuat)",l=u?"CH₃COOH (Asam Lemah)":"NH₃ (Basa Lemah)",x="Terionisasi 100% (α = 1)",f=u?"H₃O⁺":"Na⁺",b=u?"Cl⁻":"OH⁻",v=u?"HA":"NH₃",M=u?"H₃O⁺":"NH₄⁺",w=u?"A⁻":"OH⁻",g=u?-Math.log10(a):14+Math.log10(a),h=Math.sqrt((u?o:s)*a),$=Math.min(100,h/a*100),L=u?-Math.log10(h):14+Math.log10(h),A=(C,B)=>{if(C)return Array.from({length:10},(q,P)=>{const R=P%2===0,O=B+22+P*29%108,_=114+Math.floor(P/2)*15;return`<circle cx="${O}" cy="${_}" r="8" fill="${R?"#DC2626":"#0F5C59"}" />
            <text x="${O}" y="${_+2.5}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${R?f:b}</text>`}).join("");const J=Array.from({length:8},(q,P)=>{const R=B+24+P*33%104,O=116+Math.floor(P/2)*17;return`<rect x="${R-11}" y="${O-6.5}" width="22" height="13" rx="6.5" fill="#64748B" />
          <text x="${R}" y="${O+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${v}</text>`}).join(""),I=`
        <circle cx="${B+42}" cy="176" r="7.5" fill="#DC2626" />
        <text x="${B+42}" y="178.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${M}</text>
        <circle cx="${B+108}" cy="172" r="7.5" fill="#0F5C59" />
        <text x="${B+108}" y="174.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${w}</text>
      `;return J+I},E=(C,B)=>`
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
        <text x="102" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${c}</text>
        ${E(102,!0)}
        <rect x="30" y="96" width="144" height="96" rx="8" fill="${u?"#FEE2E2":"#DBEAFE"}" opacity="0.55" />
        <path d="M 28 84 L 28 188 Q 28 194 34 194 L 170 194 Q 176 194 176 188 L 176 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${A(!0,28)}
        <text x="102" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">pH = ${Math.max(0,Math.min(14,g)).toFixed(2)} · ${x}</text>

        <!-- Weak Beaker -->
        <text x="298" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${l}</text>
        ${E(298,!1)}
        <rect x="226" y="96" width="144" height="96" rx="8" fill="${u?"#FEF3C7":"#E0F2FE"}" opacity="0.55" />
        <path d="M 224 84 L 224 188 Q 224 194 230 194 L 366 194 Q 372 194 372 188 L 372 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${A(!1,224)}
        <text x="298" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">pH = ${Math.max(0,Math.min(14,L)).toFixed(2)} · α ≈ ${$.toFixed(1)}%</text>
      </svg>
    `,t.querySelector('[data-role="dissoc-info"]').textContent=`M = ${a.toFixed(2)} M · Kuat (pH ${Math.max(0,Math.min(14,g)).toFixed(2)}, ion bebas banyak) vs Lemah (pH ${Math.max(0,Math.min(14,L)).toFixed(2)}, sebagian besar tetap molekul ${v})`};t.innerHTML=`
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
  `;const m=t.querySelector('[data-role="conc-slider"]'),d=()=>{a=Number(m.value),n()},i=u=>{const c=u.target.closest("[data-pair]");((c==null?void 0:c.dataset.pair)==="acid"||(c==null?void 0:c.dataset.pair)==="base")&&(r=c.dataset.pair,n())};return m.addEventListener("input",d),t.addEventListener("click",i),n(),()=>{m.removeEventListener("input",d),t.removeEventListener("click",i)}}function At(e){let r=.08,a=!1;const o=()=>{const i=r,u=1-r,c=a?2:1,l=i*c/(i*c+u),x=l*23.8,f=23.8-x,b=Math.min(10,Math.max(1,Math.round(l*30))),v=Math.max(1,Math.round(f/23.8*5)),M=(h,$)=>Array.from({length:$},(L,A)=>{const E=h+A*22;return`<g class="pk-vapor" style="animation-delay:${A*.25}s">
          <line x1="${E}" y1="108" x2="${E}" y2="74" stroke="var(--accent-primary)" stroke-width="1.8" />
          <polygon points="${E-3.5},78 ${E},70 ${E+3.5},78" fill="var(--accent-primary)" />
        </g>`}).join(""),w=Array.from({length:b},(h,$)=>{const L=238+$%5*26,A=114+Math.floor($/5)*22;return`<circle cx="${L}" cy="${A}" r="6.5" fill="var(--accent-amber)" />
        <text x="${L}" y="${A+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${a?"Na⁺":"S"}</text>`}).join(""),g=e.querySelector('[data-role="vp-stage"]');g.innerHTML=`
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
        ${M(248,v)}
        ${w}
        <rect x="234" y="191" width="128" height="20" rx="5" fill="var(--status-ok-bg)" />
        <text x="298" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">P = ${f.toFixed(1).replace(".",",")} mmHg (ΔP ${x.toFixed(1).replace(".",",")})</text>
      </svg>
    `,e.querySelector('[data-role="vp-info"]').textContent=`Xt,ef = ${l.toFixed(3).replace(".",",")} · ΔP = Xt,ef × P° = ${x.toFixed(2).replace(".",",")} mmHg · Tekanan uap turun dari ${23.8} menjadi ${f.toFixed(2).replace(".",",")} mmHg`};e.innerHTML=`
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
  `;const s=e.querySelector('[data-role="xt-slider"]'),n=e.querySelector('[data-role="electrolyte-toggle"]'),m=()=>{r=Number(s.value),o()},d=()=>{a=n.checked,o()};return s.addEventListener("input",m),n.addEventListener("change",d),o(),()=>{s.removeEventListener("input",m),n.removeEventListener("change",d)}}function Ht(e){const t=[{id:"urea",label:"Urea (i = 1)",i:1,iReal:1,ions:["CO(NH₂)₂"],note:"Nonelektrolit: tidak terionisasi dalam air."},{id:"nacl",label:"NaCl (i = 2)",i:2,iReal:1.87,ions:["Na⁺","Cl⁻"],note:"Elektrolit biner (i terukur ≈ 1,87 karena ion pairing)."},{id:"cacl2",label:"CaCl₂ (i = 3)",i:3,iReal:2.6,ions:["Ca²⁺","Cl⁻","Cl⁻"],note:"Elektrolit terner (i terukur ≈ 2,60 pada 0,1 m)."}];let r=t[1],a=.5;const o=()=>{const d=a*1.86*r.i,i=a*.52*r.i,u=0-d,c=100+i,l=Math.max(10,Math.min(82,50-d*7)),x=Math.min(92,Math.max(20,48+i*14)),f=r.ions.flatMap((v,M)=>[0,1].map(w=>{const g=M*2+w,h=36+g%3*44+Math.floor(g/3)%2*14,$=78+Math.floor(g/3)*32,L=v.includes("⁻")?"#0F5C59":v.includes("⁺")?"#B45309":"#64748B";return`<circle cx="${h}" cy="${$}" r="${v.length>4?14:10}" fill="${L}" />
            <text x="${h}" y="${$+3}" text-anchor="middle" font-size="${v.length>4?5.5:7}" font-family="JetBrains Mono" font-weight="700" fill="#fff">${v}</text>`})).join("");e.querySelectorAll("[data-solute]").forEach(v=>{const M=v;M.className=M.dataset.solute===r.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted font-mono text-xs hover:text-ink"});const b=e.querySelector('[data-role="vh-stage"]');b.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Beaker -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PARTIKEL DALAM AIR (2 satuan)</text>
        <rect x="24" y="42" width="148" height="120" rx="8" fill="#E0F2FE" opacity="0.65" />
        <path d="M 22 32 L 22 158 Q 22 164 28 164 L 168 164 Q 174 164 174 158 L 174 32" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${f}
        <text x="98" y="184" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${r.ions.length*2} partikel aktif (i ideal = ${r.i})</text>

        <!-- Tf Thermometer -->
        <text x="248" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">TITIK BEKU (Tf)</text>
        <rect x="239" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="243" y="${138-l}" width="10" height="${l}" rx="5" fill="#0284C7" />
        <circle cx="248" cy="148" r="14" fill="#0284C7" />
        <text x="248" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#0284C7">${u.toFixed(2).replace(".",",")} °C</text>
        <text x="248" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTf = ${d.toFixed(2).replace(".",",")} °C</text>

        <!-- Tb Thermometer -->
        <text x="342" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">TITIK DIDIH (Tb)</text>
        <rect x="333" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="337" y="${138-x}" width="10" height="${x}" rx="5" fill="#DC2626" />
        <circle cx="342" cy="148" r="14" fill="#DC2626" />
        <text x="342" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">${c.toFixed(2).replace(".",",")} °C</text>
        <text x="342" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTb = ${i.toFixed(2).replace(".",",")} °C</text>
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
  `;const s=e.querySelector('[data-role="m-slider"]'),n=()=>{a=Number(s.value),o()},m=d=>{const i=d.target.closest("[data-solute]");if(!(i!=null&&i.dataset.solute))return;const u=t.find(c=>c.id===i.dataset.solute);u&&(r=u,o())};return s.addEventListener("input",n),e.addEventListener("click",m),o(),()=>{s.removeEventListener("input",n),e.removeEventListener("click",m)}}function Tt(e){const t=[{id:"hypo",label:"Hipotonik (Air Murni)",leftH:76,rightH:48,arrowDir:"in",cellRx:26,cellRy:22,cellTitle:"Sel Membengkak",cellDesc:"Air masuk → risiko pecah (hemolisis)"},{id:"iso",label:"Isotonik (NaCl 0,9%)",leftH:62,rightH:62,arrowDir:"eq",cellRx:20,cellRy:13,cellTitle:"Sel Normal (Bikonkaf)",cellDesc:"Laju air masuk = air keluar (stabil)"},{id:"hyper",label:"Hipertonik (Air Garam Pekat)",leftH:44,rightH:82,arrowDir:"out",cellRx:14,cellRy:9,cellTitle:"Sel Mengerut",cellDesc:"Air keluar → dehidrasi sel (plasmolisis)"}];let r=t[1];const a=()=>{e.querySelectorAll("[data-tonicity]").forEach(d=>{const i=d;i.className=i.dataset.tonicity===r.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const s=128-r.leftH,n=128-r.rightH,m=e.querySelector('[data-role="osm-stage"]');m.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- U-Tube -->
        <text x="122" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PIPA U &amp; MEMBRAN SEMIPERMEABEL</text>
        <path d="M 52 34 L 52 128 Q 52 162 122 162 Q 192 162 192 128 L 192 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <path d="M 88 34 L 88 122 Q 88 134 122 134 Q 156 134 156 122 L 156 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <!-- Liquid Left -->
        <rect x="54" y="${s}" width="32" height="${128-s}" fill="#93C5FD" opacity="0.8" />
        <!-- Liquid Right -->
        <rect x="158" y="${n}" width="32" height="${128-n}" fill="#60A5FA" opacity="0.8" />
        <!-- Bottom connector liquid -->
        <path d="M 54 128 Q 54 160 122 160 Q 190 160 190 128 L 156 128 Q 156 136 122 136 Q 88 136 88 128 Z" fill="#93C5FD" opacity="0.7" />
        <!-- Membrane dashed line -->
        <line x1="122" y1="134" x2="122" y2="162" stroke="#B45309" stroke-width="3" stroke-dasharray="4 3" />
        <text x="122" y="176" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="#B45309">Membran</text>
        <!-- Water flow arrow -->
        <text x="122" y="151" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#1E3A8A">${r.arrowDir==="in"?"←":r.arrowDir==="out"?"→":"⇌"}</text>
        <!-- Solute dots on right -->
        <circle cx="168" cy="${n+14}" r="4.5" fill="#B45309" />
        <circle cx="180" cy="${n+28}" r="4.5" fill="#B45309" />
        <circle cx="168" cy="${n+42}" r="4.5" fill="#B45309" />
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
        ${t.map(s=>`<button type="button" data-tonicity="${s.id}">${s.label}</button>`).join("")}
      </div>
      <div data-role="osm-stage"></div>
    </div>
  `;const o=s=>{const n=s.target.closest("[data-tonicity]");if(!(n!=null&&n.dataset.tonicity))return;const m=t.find(d=>d.id===n.dataset.tonicity);m&&(r=m,a())};return e.addEventListener("click",o),a(),()=>e.removeEventListener("click",o)}function jt(e,t){const r=String(e.mode||"vapor-pressure");return r==="vant-hoff"?Ht(t):r==="osmosis"?Tt(t):At(t)}const fe=[{id:"glukosa",label:"Glukosa (C₆H₁₂O₆)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:180,re:"CH₂O",reMr:30,rm:"C₆H₁₂O₆"},{id:"etana",label:"Etana (C₂H₆)",elements:[{sym:"C",pct:80,ar:12},{sym:"H",pct:20,ar:1}],mr:30,re:"CH₃",reMr:15,rm:"C₂H₆"},{id:"asam-asetat",label:"Asam Asetat (C₂H₄O₂)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:60,re:"CH₂O",reMr:30,rm:"C₂H₄O₂"}];function Nt(e,t){let r=e.defaultTab==="empirical"?"empirical":"gas",a=1,o=0,s=1,n=fe[0];const m=.082057,d=()=>{t.querySelectorAll("[data-sw-tab]").forEach(b=>{const v=b;v.className=v.dataset.swTab===r?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const c=t.querySelector('[data-role="sw-body"]');if(r==="gas"){const b=o+273.15,v=a*m*b/s,M=Math.abs(o-0)<.5&&Math.abs(s-1)<.05?"STP (0 °C, 1 atm → 22,4 L/mol)":Math.abs(o-25)<.5&&Math.abs(s-1)<.05?"RTP (25 °C, 1 atm → 24,4 L/mol)":Math.abs(o-0)<.5&&Math.abs(s-.987)<.02?"IUPAC Modern (0 °C, 1 bar → 22,7 L/mol)":"Kondisi Umum (PV = nRT)",w=Math.min(94,Math.max(8,v/60*94));c.innerHTML=`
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
            <text x="61" y="146" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${v.toFixed(1).replace(".",",")} L</text>

            <text x="122" y="34" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${M}</text>
            <text x="122" y="60" font-size="12" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">V = (n × R × T) / P</text>
            <text x="122" y="82" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = ${a.toFixed(1).replace(".",",")} mol · T = ${b.toFixed(1).replace(".",",")} K · P = ${s.toFixed(1).replace(".",",")} atm</text>
            <text x="122" y="106" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">V = ${v.toFixed(2).replace(".",",")} Liter</text>
            <text x="122" y="126" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">Vₘ aktual = ${(v/a).toFixed(2).replace(".",",")} L/mol</text>
          </svg>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <label class="space-y-1"><span class="text-muted">Mol (n): ${a.toFixed(1)}</span><input data-sw-n type="range" min="0.5" max="2.5" step="0.5" value="${a}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Suhu (°C): ${o}</span><input data-sw-t type="range" min="0" max="100" step="5" value="${o}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Tekanan (atm): ${s.toFixed(1)}</span><input data-sw-p type="range" min="0.5" max="3.0" step="0.5" value="${s}" class="w-full pk-range" /></label>
          </div>
        </div>`;return}const l=n.elements.map(b=>({...b,mol:b.pct/b.ar})),x=Math.min(...l.map(b=>b.mol)),f=Math.round(n.mr/n.reMr);c.innerHTML=`
      <div class="space-y-3">
        <div class="flex flex-wrap gap-1.5">
          ${fe.map(b=>`<button type="button" data-emp="${b.id}" class="px-2.5 py-1 rounded-lg border text-[11px] font-mono ${b.id===n.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-surface text-muted hover:text-ink"}">${b.label}</button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-surface overflow-x-auto">
          <table class="w-full text-left text-xs font-mono">
            <thead class="bg-canvas border-b border-hairline text-muted">
              <tr><th class="p-2.5">Unsur</th><th class="p-2.5">% (g/100 g)</th><th class="p-2.5">Ar</th><th class="p-2.5">Mol (m/Ar)</th><th class="p-2.5">Rasio Bulat</th></tr>
            </thead>
            <tbody class="divide-y divide-hairline">
              ${l.map(b=>`<tr>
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
          <p><strong>Rumus Empiris (RE):</strong> ${n.re} (Mr = ${n.reMr} g/mol)</p>
          <p><strong>Kelipatan k = Mr / Mr(RE):</strong> ${n.mr} / ${n.reMr} = ${f} → <strong>Rumus Molekul: ${n.rm}</strong></p>
        </div>
      </div>`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        <button type="button" data-sw-tab="gas">Gas Ideal &amp; STP/RTP</button>
        <button type="button" data-sw-tab="empirical">Rumus Empiris &amp; Molekul</button>
      </div>
      <div data-role="sw-body"></div>
    </div>
  `;const i=c=>{const l=c.target,x=l.closest("[data-sw-tab]");if((x==null?void 0:x.dataset.swTab)==="gas"||(x==null?void 0:x.dataset.swTab)==="empirical"){r=x.dataset.swTab,d();return}const f=l.closest("[data-gas-preset]");if(f!=null&&f.dataset.gasPreset){f.dataset.gasPreset==="stp"?(a=1,o=0,s=1):f.dataset.gasPreset==="rtp"?(a=1,o=25,s=1):(a=1,o=0,s=2),d();return}const b=l.closest("[data-emp]");if(b!=null&&b.dataset.emp){const v=fe.find(M=>M.id===b.dataset.emp);v&&(n=v,d())}},u=c=>{const l=c.target;l.matches("[data-sw-n]")?(a=Number(l.value),d()):l.matches("[data-sw-t]")?(o=Number(l.value),d()):l.matches("[data-sw-p]")&&(s=Number(l.value),d())};return t.addEventListener("click",i),t.addEventListener("input",u),d(),()=>{t.removeEventListener("click",i),t.removeEventListener("input",u)}}function F(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const de=[{id:"h2o",formula:"H₂O",label:"H₂O (H : O = 1 : 8)",el1:"H₂",el2:"O₂",r1:1,r2:8,def1:4,def2:32,max1:10,max2:64,step1:1,step2:4,gasNote:"Uap air (gas)"},{id:"fes",formula:"FeS",label:"FeS (Fe : S = 7 : 4)",el1:"Fe",el2:"S",r1:7,r2:4,def1:21,def2:16,max1:42,max2:28,step1:7,step2:4,gasNote:"Uap belerang"},{id:"cuo",formula:"CuO",label:"CuO (Cu : O = 4 : 1)",el1:"Cu",el2:"O₂",r1:4,r2:1,def1:20,def2:8,max1:32,max2:12,step1:4,step2:1,gasNote:"Gas oksigen"}];function Pt(e,t){const r=String(e.defaultCompound||"h2o");let a=de.find(M=>M.id===r)||de[0],o=a.def1,s=a.def2,n=!0;const m=()=>{const M=o/a.r1,w=s/a.r2,g=Math.min(M,w),h=g*a.r1,$=g*a.r2,L=h+$,A=Math.max(0,o-h),E=Math.max(0,s-$),j=o+s,C=n?0:Math.min(j*.25,$*.35+E*.5),B=Math.max(0,j-C);t.querySelectorAll("[data-bl-sys]").forEach(O=>{const _=O,ne=_.dataset.blSys==="closed"===n;_.className=ne?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink text-[11px]"}),t.querySelectorAll("[data-bl-comp]").forEach(O=>{const _=O,ne=_.dataset.blComp===a.id;_.className=ne?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const J=Math.max(1,j),I=Math.round(L/J*100),q=Math.round((A+E)/J*100),P=Math.max(0,Math.round(C/J*100)),R=t.querySelector('[data-role="bl-stage"]');R.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Balance & Flask -->
        <text x="108" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${n?"SISTEM TERTUTUP (TERSUMBAT)":"SISTEM TERBUKA (GAS LEPAS)"}</text>
        ${n?`<ellipse cx="108" cy="48" rx="18" ry="15" fill="var(--accent-primary)" opacity="0.28" stroke="var(--accent-primary)" stroke-width="1.6" class="pk-bob" />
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
        <text x="108" y="174" text-anchor="middle" font-size="11.5" font-family="JetBrains Mono" font-weight="700" fill="${n?"#4ADE80":"#FBBF24"}">${B.toFixed(1).replace(".",",")} g</text>
        <text x="108" y="199" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Awal: ${j.toFixed(1).replace(".",",")} g · Terbaca: ${B.toFixed(1).replace(".",",")} g</text>

        <!-- Mass Breakdown Panel (right) -->
        <text x="302" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">NERACA MASSA (${F(a.el1)} : ${F(a.el2)} = ${a.r1} : ${a.r2})</text>
        <rect x="206" y="34" width="194" height="156" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />

        <text x="218" y="54" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Produk ${F(a.formula)}: <tspan font-weight="700" fill="var(--accent-primary)">${L.toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="60" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="60" width="${Math.max(0,Math.round(I*1.7))}" height="12" rx="4" fill="var(--accent-primary)" />

        <text x="218" y="92" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Sisa ${A>.01?F(a.el1):E>.01?F(a.el2):"tidak ada"}: <tspan font-weight="700" fill="var(--accent-amber)">${(A+E).toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="98" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="98" width="${Math.max(0,Math.round(q*1.7))}" height="12" rx="4" fill="var(--accent-amber)" />

        ${C>0?`<text x="218" y="128" font-size="8.5" font-family="JetBrains Mono" fill="#B91C1C">Gas lepas (tidak tertimbang): ${C.toFixed(1).replace(".",",")} g</text>
               <rect x="218" y="134" width="170" height="10" rx="4" fill="var(--bg-subtle)" />
               <rect x="218" y="134" width="${Math.max(4,Math.round(P*1.7))}" height="10" rx="4" fill="#DC2626" opacity="0.7" />`:'<text x="218" y="132" font-size="8.5" font-family="JetBrains Mono" fill="var(--status-ok-ink)">Tidak ada gas yang hilang ke udara.</text>'}

        <line x1="218" y1="154" x2="388" y2="154" stroke="var(--border-hairline)" stroke-width="1" />
        <text x="218" y="169" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Bereaksi: ${h.toFixed(1).replace(".",",")} g ${F(a.el1)} + ${$.toFixed(1).replace(".",",")} g ${F(a.el2)}</text>
        <text x="218" y="182" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Total kekal = ${(L+A+E).toFixed(1).replace(".",",")} g (produk + sisa)</text>
      </svg>
    `,t.querySelector('[data-role="bl-summary"]').textContent=n?`Lavoisier terpenuhi: massa awal (${j.toFixed(1).replace(".",",")} g) = produk (${L.toFixed(1).replace(".",",")} g) + sisa (${(A+E).toFixed(1).replace(".",",")} g).`:`Di wadah terbuka, neraca tampak turun ${C.toFixed(1).replace(".",",")} g karena gas lepas — massa total alam semesta tetap ${j.toFixed(1).replace(".",",")} g.`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih senyawa Proust">
          ${de.map(M=>`<button type="button" data-bl-comp="${M.id}">${F(M.label)}</button>`).join("")}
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
          <span class="text-muted">Massa awal <span data-role="bl-l2">${F(a.el2)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v2">${s}</strong></span>
          <input data-role="bl-m2" type="range" min="${a.step2}" max="${a.max2}" step="${a.step2}" value="${s}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="bl-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const d=t.querySelector('[data-role="bl-m1"]'),i=t.querySelector('[data-role="bl-m2"]'),u=t.querySelector('[data-role="bl-v1"]'),c=t.querySelector('[data-role="bl-v2"]'),l=t.querySelector('[data-role="bl-l1"]'),x=t.querySelector('[data-role="bl-l2"]'),f=()=>{o=Number(d.value),u.textContent=String(o),m()},b=()=>{s=Number(i.value),c.textContent=String(s),m()},v=M=>{const w=M.target,g=w.closest("[data-bl-sys]");if(g!=null&&g.dataset.blSys){n=g.dataset.blSys==="closed",m();return}const h=w.closest("[data-bl-comp]");if(h!=null&&h.dataset.blComp){const $=de.find(L=>L.id===h.dataset.blComp);if(!$)return;a=$,o=$.def1,s=$.def2,d.min=String($.step1),d.max=String($.max1),d.step=String($.step1),d.value=String(o),i.min=String($.step2),i.max=String($.max2),i.step=String($.step2),i.value=String(s),l.textContent=$.el1,x.textContent=$.el2,u.textContent=String(o),c.textContent=String(s),m()}};return d.addEventListener("input",f),i.addEventListener("input",b),t.addEventListener("click",v),m(),()=>{d.removeEventListener("input",f),i.removeEventListener("input",b),t.removeEventListener("click",v)}}const be=[{id:"co",label:"CO vs CO₂",el1:"C",el2:"O",c1Name:"CO",c1M1:12,c1M2:16,c2Name:"CO₂",c2M1:24,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"no",label:"NO vs NO₂",el1:"N",el2:"O",c1Name:"NO",c1M1:14,c1M2:16,c2Name:"NO₂",c2M1:28,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"so",label:"SO₂ vs SO₃",el1:"S",el2:"O",c1Name:"SO₂",c1M1:32,c1M2:32,c2Name:"SO₃",c2M1:16,c2M2:24,ratioText:"2 : 3",c1Atoms:[1,2],c2Atoms:[1,3]},{id:"feo",label:"FeO vs Fe₂O₃",el1:"Fe",el2:"O",c1Name:"FeO",c1M1:56,c1M2:16,c2Name:"Fe₂O₃",c2M1:112,c2M2:48,ratioText:"2 : 3",c1Atoms:[1,1],c2Atoms:[2,3]}];function zt(e){let t=be[0],r=!1;const a=(n,m,d,i,u,c)=>{const l=[];for(let x=0;x<d;x++){const f=n-10+x*16-(d-1)*8;l.push(`<circle cx="${f}" cy="${m}" r="8" fill="#0F5C59" /><text x="${f}" y="${m+3}" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${F(u)}</text>`)}for(let x=0;x<i;x++){const f=n+10+x*14-(i-1)*6,b=m+(x%2===0?-12:12);l.push(`<circle cx="${f}" cy="${b}" r="6.5" fill="#B45309" /><text x="${f}" y="${b+2.5}" text-anchor="middle" font-size="6" font-family="JetBrains Mono" font-weight="700" fill="#fff">${F(c)}</text>`)}return l.join("")},o=()=>{const n=r?t.c1M1/t.c2M1:1,m=t.c2M1*n,d=t.c2M2*n,i=Math.max(t.c1M1,t.c1M2,m,d);e.querySelectorAll("[data-dl-pair]").forEach(l=>{const x=l;x.className=x.dataset.dlPair===t.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const u=e.querySelector('[data-role="dl-eq-btn"]');u.className=r?"px-3 py-1 rounded-lg border border-accent bg-status-ok text-accent text-[11px] font-bold":"px-3 py-1 rounded-lg border border-amberlab/60 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle",u.textContent=r?`Massa ${t.el1} Sudah Sama (${t.c1M1} g)`:`Samakan Massa ${t.el1}`;const c=e.querySelector('[data-role="dl-stage"]');c.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Compound 1 -->
        <rect x="16" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />
        <text x="109" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa I: ${F(t.c1Name)}</text>
        ${a(109,64,t.c1Atoms[0],t.c1Atoms[1],t.el1,t.el2)}
        <text x="28" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${F(t.el1)}: ${t.c1M1} g</text>
        <rect x="86" y="94" width="${Math.max(8,Math.round(t.c1M1/i*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="28" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${F(t.el2)}: ${t.c1M2} g</text>
        <rect x="86" y="114" width="${Math.max(8,Math.round(t.c1M2/i*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Compound 2 -->
        <rect x="218" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="${r?"var(--accent-primary)":"var(--border-hairline)"}" stroke-width="${r?"2":"1.4"}" />
        <text x="311" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa II: ${F(t.c2Name)}</text>
        ${a(311,64,t.c2Atoms[0],t.c2Atoms[1],t.el1,t.el2)}
        <text x="230" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${F(t.el1)}: ${m.toFixed(0)} g</text>
        <rect x="288" y="94" width="${Math.max(8,Math.round(m/i*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="230" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${F(t.el2)}: ${d.toFixed(0)} g</text>
        <rect x="288" y="114" width="${Math.max(8,Math.round(d/i*100))}" height="10" rx="3" fill="#B45309" />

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
          ${be.map(n=>`<button type="button" data-dl-pair="${n.id}">${F(n.label)}</button>`).join("")}
        </div>
        <button type="button" data-role="dl-eq-btn"></button>
      </div>
      <div data-role="dl-stage"></div>
    </div>
  `;const s=n=>{const m=n.target,d=m.closest("[data-dl-pair]");if(d!=null&&d.dataset.dlPair){const i=be.find(u=>u.id===d.dataset.dlPair);i&&(t=i,r=!1,o());return}m.closest('[data-role="dl-eq-btn"]')&&(r=!r,o())};return e.addEventListener("click",s),o(),()=>e.removeEventListener("click",s)}const ue=[{id:"h2o",label:"2 H₂ + O₂ → 2 H₂O(g)",equation:"2 H₂(g) + O₂(g) → 2 H₂O(g)",species:[{formula:"H₂",coef:2,side:"r",color:"#0F5C59"},{formula:"O₂",coef:1,side:"r",color:"#DC2626"},{formula:"H₂O(g)",coef:2,side:"p",color:"#2563EB"}]},{id:"nh3",label:"N₂ + 3 H₂ → 2 NH₃",equation:"N₂(g) + 3 H₂(g) → 2 NH₃(g)",species:[{formula:"N₂",coef:1,side:"r",color:"#1D4ED8"},{formula:"H₂",coef:3,side:"r",color:"#0F5C59"},{formula:"NH₃",coef:2,side:"p",color:"#B45309"}]},{id:"c3h8",label:"C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O(g)",equation:"C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)",species:[{formula:"C₃H₈",coef:1,side:"r",color:"#334155"},{formula:"O₂",coef:5,side:"r",color:"#DC2626"},{formula:"CO₂",coef:3,side:"p",color:"#0F5C59"},{formula:"H₂O(g)",coef:4,side:"p",color:"#2563EB"}]}];function qt(e,t){const r=String(e.defaultReaction||"h2o");let a=ue.find(i=>i.id===r)||ue[0],o=10;const s=()=>{t.querySelectorAll("[data-gl-rx]").forEach(g=>{const h=g;h.className=h.dataset.glRx===a.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[10.5px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[10.5px]"});const i=a.species.reduce((g,h)=>g+h.coef,0),u=24,c=8,l=396-u-c*(a.species.length-1);let x=12,f=!1;const b=a.species.map(g=>{const h=[];g.side==="p"&&!f&&(f=!0,h.push(`<text x="${x+9}" y="94" text-anchor="middle" font-size="14" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">→</text>`),x+=u);const $=Math.max(44,Math.round(g.coef/i*l)),L=g.coef*o,A=Array.from({length:g.coef},(E,j)=>{const C=Math.min(g.coef,Math.max(1,Math.floor(($-10)/16))),B=j%C,J=Math.floor(j/C),I=x+$/2-(C-1)*14/2+B*14,q=74+J*16;return`<circle cx="${I}" cy="${q}" r="5.5" fill="${g.color}" class="pk-bob" style="animation-delay:${j*.12}s" />`}).join("");return h.push(`
          <rect x="${x}" y="42" width="${$}" height="86" rx="8" fill="var(--bg-canvas)" stroke="${g.color}" stroke-width="1.8" />
          ${A}
          <text x="${x+$/2}" y="57" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${g.color}">${F(g.formula)}</text>
          <text x="${x+$/2}" y="142" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${L} L</text>
          <text x="${x+$/2}" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">koef ${g.coef}</text>
        `),x+=$+c,h.join("")}).join(""),v=a.species.map(g=>g.coef*o).join(" : "),M=a.species.map(g=>g.coef).join(" : "),w=t.querySelector('[data-role="gl-stage"]');w.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${F(a.equation)} (P, T sama)</text>
        ${b}
        <rect x="12" y="162" width="396" height="17" rx="5" fill="var(--status-ok-bg)" />
        <text x="210" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Rasio Volume = ${v} L  =  Rasio Koefisien (${M})  =  Rasio Molekul (Avogadro)</text>
      </svg>
    `,t.querySelector('[data-role="gl-val"]').textContent=String(o)};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih reaksi gas">
        ${ue.map(i=>`<button type="button" data-gl-rx="${i.id}">${F(i.label)}</button>`).join("")}
      </div>
      <div data-role="gl-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Volume dasar 1 koefisien: <strong class="font-mono" data-role="gl-val">${o}</strong> L</span>
        <input data-role="gl-slider" type="range" min="5" max="30" step="5" value="${o}" class="flex-1 pk-range" />
      </label>
    </div>
  `;const n=t.querySelector('[data-role="gl-slider"]'),m=()=>{o=Number(n.value),s()},d=i=>{const u=i.target.closest("[data-gl-rx]");if(!(u!=null&&u.dataset.glRx))return;const c=ue.find(l=>l.id===u.dataset.glRx);c&&(a=c,s())};return n.addEventListener("input",m),t.addEventListener("click",d),s(),()=>{n.removeEventListener("input",m),t.removeEventListener("click",d)}}function Rt(e,t){const r=String(e.mode||"lavoisier-proust");return r==="dalton"?zt(t):r==="gay-lussac-avogadro"?qt(e,t):Pt(e,t)}const Jt={phenomenonFigure:dt,particleScene:pt,atomOrbitalDiagram:ht,moleculeVseprView:gt,energyProfileChart:yt,phTitrationPlot:wt,reactionEquilibriumSim:St,electrochemCell:Ct,molBridgeSim:Et,acidBaseDissociationSim:Ft,colligativeSim:jt,stoichWorksheetWidget:Nt,basicLawsSim:Rt};function Re(e,t){const r=Jt[e.tipe];if(!r)return t.textContent=e.caption||"Visual tidak tersedia.",()=>{};const a=document.createElement("div");a.className="space-y-2";const o=document.createElement("div"),s=document.createElement("p");return s.className="text-xs text-muted leading-relaxed",s.textContent=e.caption,a.append(o,s),t.replaceChildren(a),r(e.config||{},o)}function S(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function It(e){switch(e.tipe){case"prose":return`
        <div class="space-y-2.5">
          ${e.subjudul?`<h3 class="font-serif text-lg font-bold text-ink">${S(e.subjudul)}</h3>`:""}
          ${e.paragraf.map(t=>`<p class="text-[15px] leading-relaxed text-ink/90">${S(t)}</p>`).join("")}
        </div>`;case"formulaBox":return`
        <div class="rounded-xl border-2 border-accent/40 bg-surface overflow-hidden">
          <div class="px-4 py-2 bg-accent/10 border-b border-accent/20 flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-wider font-bold text-accent">${S(e.judul)}</span>
            ${e.kapanDipakai?`<span class="text-[11px] text-muted">${S(e.kapanDipakai)}</span>`:""}
          </div>
          <div class="px-4 py-4 bg-canvas/60 text-center">
            <p class="font-mono text-lg sm:text-xl font-bold tracking-tight text-ink">${S(e.rumus)}</p>
          </div>
          <div class="px-4 py-3 border-t border-hairline space-y-1.5">
            <p class="font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">Keterangan Simbol</p>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs">
              ${e.keterangan.map(t=>`<li class="flex items-baseline gap-1.5">
                    <span class="font-mono font-bold text-accent shrink-0">${S(t.simbol)}</span>
                    <span class="text-ink/90">= ${S(t.arti)}${t.satuan?` <span class="font-mono text-muted">(${S(t.satuan)})</span>`:""}</span>
                  </li>`).join("")}
            </ul>
            ${e.catatan?`<p class="pt-2 mt-2 border-t border-hairline text-xs text-amberlab leading-relaxed"><strong class="font-semibold">Catatan:</strong> ${S(e.catatan)}</p>`:""}
          </div>
        </div>`;case"comparisonTable":return`
        <div class="rounded-xl border border-hairline bg-surface overflow-hidden">
          ${e.judul?`<div class="px-4 py-2.5 bg-subtle border-b border-hairline font-serif text-base font-bold text-ink">${S(e.judul)}</div>`:""}
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-[13px]">
              <thead class="bg-canvas border-b border-hairline font-mono text-[11px] uppercase text-muted">
                <tr>${e.kolom.map(t=>`<th class="px-3.5 py-2.5 font-semibold whitespace-nowrap">${S(t)}</th>`).join("")}</tr>
              </thead>
              <tbody class="divide-y divide-hairline">
                ${e.baris.map(t=>`<tr class="hover:bg-subtle/40">
                      ${t.map((r,a)=>`<td class="px-3.5 py-2.5 align-top ${a===0?"font-semibold text-ink whitespace-nowrap":"text-ink/90"}">${S(r)}</td>`).join("")}
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
          ${e.catatan?`<p class="px-4 py-2.5 border-t border-hairline text-xs text-muted bg-canvas/50">${S(e.catatan)}</p>`:""}
        </div>`;case"workedRule":return`
        <div class="rounded-xl border border-hairline bg-surface p-4 sm:p-5 space-y-3">
          <p class="font-serif text-base font-bold text-ink">${S(e.judul)}</p>
          <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed">
            ${e.langkah.map(t=>`<li>${S(t)}</li>`).join("")}
          </ol>
          ${e.kesimpulan?`<p class="px-3.5 py-2 rounded-lg status-ok font-mono text-xs font-semibold">${S(e.kesimpulan)}</p>`:""}
        </div>`;case"misconceptionCards":return`
        <div class="space-y-3">
          ${e.judul?`<h3 class="font-serif text-lg font-bold text-ink">${S(e.judul)}</h3>`:""}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${e.item.map(t=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline border-l-4 border-l-amberlab space-y-2">
                <p class="font-mono text-[10px] uppercase tracking-wider text-amberlab font-bold">Luruskan Miskonsepsi</p>
                <p class="text-xs text-muted line-through">${S(t.salah)}</p>
                <p class="text-sm font-semibold text-ink">${S(t.benar)}</p>
                <p class="text-xs text-muted leading-relaxed">${S(t.alasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"applicationCards":return`
        <div class="space-y-3">
          ${e.judul?`<h3 class="font-serif text-lg font-bold text-ink">${S(e.judul)}</h3>`:""}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${e.item.map(t=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline space-y-1.5">
                ${t.tag?`<span class="inline-block px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-accent font-semibold">${S(t.tag)}</span>`:""}
                <p class="font-serif text-base font-bold text-ink leading-snug">${S(t.konteks)}</p>
                <p class="text-xs text-muted leading-relaxed">${S(t.penjelasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"callout":return`
        <div class="p-4 rounded-r-xl border border-hairline border-l-4 ${e.gaya==="warn"?"border-l-amberlab bg-subtle/60":e.gaya==="tip"?"border-l-accent bg-subtle/60":"border-l-hairline bg-surface"} space-y-1">
          <p class="font-mono text-[11px] uppercase tracking-wider font-bold text-ink">${S(e.judul)}</p>
          <p class="text-sm text-ink/90 leading-relaxed">${S(e.isi)}</p>
        </div>`;case"selfCheck":return`
        <details class="rounded-xl border border-hairline bg-surface p-4 space-y-2">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Cek Pikiran: ${S(e.pertanyaan)}</summary>
          <p class="pt-2 border-t border-hairline text-xs text-muted leading-relaxed"><strong>Petunjuk:</strong> ${S(e.petunjuk)}</p>
        </details>`}}function Je(e,t){const r=e.nodes.find(a=>a.id===t)||e.nodes[0];return`
    <div class="rounded-xl border border-hairline bg-surface p-5 space-y-4" data-role="concept-map">
      <div class="space-y-1">
        <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">Peta Konsep Interaktif</p>
        <h3 class="font-serif text-xl font-bold text-ink">${S(e.judul)}</h3>
        ${e.deskripsi?`<p class="text-xs text-muted">${S(e.deskripsi)}</p>`:""}
      </div>
      <div class="flex flex-wrap gap-2">
        ${e.nodes.map((a,o)=>{const s=(r==null?void 0:r.id)===a.id;return`<button type="button" data-map-node="${S(a.id)}" class="px-3 py-2 rounded-lg border text-xs font-semibold transition-colors text-left ${s?"border-accent bg-accent text-white":"border-hairline bg-canvas text-ink hover:border-accent"}"><span class="font-mono mr-1.5 opacity-80">0${o+1}</span>${S(a.label)}</button>`}).join("")}
      </div>
      ${r?`<div class="p-4 rounded-lg bg-canvas border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
               <div class="space-y-1">
                 <p class="font-semibold text-sm text-ink">${S(r.label)}</p>
                 <p class="text-xs text-muted leading-relaxed">${S(r.ringkasan)}</p>
               </div>
               ${typeof r.targetStepIndex=="number"?`<button type="button" data-jump-concept="${r.targetStepIndex}" class="shrink-0 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold">Pelajari →</button>`:""}
             </div>`:""}
    </div>`}function Ot(e){var o;const t=e.ringkasanRumus||[],r=e.konstanta||[],a=((o=e.petaKonsep)==null?void 0:o.nodes)||[];return`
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
                 ${t.map(s=>`<div class="p-3 rounded-lg border border-hairline bg-canvas space-y-1">
                       <p class="text-[11px] font-semibold text-accent">${S(s.label)}</p>
                       <p class="font-mono text-sm font-bold text-ink">${S(s.rumus)}</p>
                       <p class="text-[11px] text-muted">${S(s.keterangan)}</p>
                     </div>`).join("")}
               </section>`:""}

        ${r.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Konstanta &amp; Data Acuan</h3>
                 <div class="rounded-lg border border-hairline overflow-hidden">
                   <table class="w-full text-left text-xs">
                     <tbody class="divide-y divide-hairline">
                       ${r.map(s=>`<tr>
                             <td class="px-3 py-2 font-mono font-bold text-accent whitespace-nowrap">${S(s.simbol)}</td>
                             <td class="px-3 py-2 font-mono text-ink">${S(s.nilai)}</td>
                             <td class="px-3 py-2 text-muted text-[11px]">${S(s.catatan||"")}</td>
                           </tr>`).join("")}
                     </tbody>
                   </table>
                 </div>
               </section>`:""}

        ${a.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Navigasi Peta Konsep</h3>
                 <div class="space-y-1.5">
                   ${a.map((s,n)=>`<button type="button" data-drawer-jump="${typeof s.targetStepIndex=="number"?s.targetStepIndex:n}" class="w-full text-left p-2.5 rounded-lg border border-hairline bg-canvas hover:border-accent transition-colors space-y-0.5">
                         <p class="text-xs font-semibold text-ink"><span class="font-mono text-accent mr-1.5">0${n+1}</span>${S(s.label)}</p>
                         <p class="text-[11px] text-muted line-clamp-2">${S(s.ringkasan)}</p>
                       </button>`).join("")}
                 </div>
               </section>`:""}
        <p class="text-[11px] text-muted border-t border-hairline pt-3">Drawer ini hanya memuat rumus, konstanta, dan kerangka konsep—tidak menampilkan kunci jawaban soal.</p>
      </aside>
    </div>`}const Dt="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function y(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Kt(e){return e==="teori"?"Soal Teori":e==="penerapan"?"Penerapan":"Perhitungan"}function Ut(e,t){var _,ne,ke,$e,we,Me,Se,Ce,Le,Be,Ee,Fe,Ae,He,Te;const r=!!e.praktikum,a=!!((_=e.ringkasanRumus)!=null&&_.length||(ne=e.konstanta)!=null&&ne.length||($e=(ke=e.petaKonsep)==null?void 0:ke.nodes)!=null&&$e.length),o=r?[{key:"fenomena",label:"Fenomena"},{key:"konsep",label:"Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"praktikum",label:"Praktikum & LKPD"},{key:"latihan",label:"Latihan Mandiri"},{key:"evaluasi",label:"Evaluasi & Kirim"}]:[{key:"fenomena",label:"Fenomena & Peta"},{key:"konsep",label:"Materi & Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"latihan",label:"Latihan Uraian"},{key:"evaluasi",label:"Evaluasi PG"},{key:"ayat-kirim",label:"Ayat, Refleksi & Kirim"}],s=p=>o.findIndex(k=>k.key===p);let n=0,m=0,d=(Se=(Me=(we=e.petaKonsep)==null?void 0:we.nodes)==null?void 0:Me[0])==null?void 0:Se.id,i=null;const u=`pk_quiz_draft_${e.id}`,c=e.evaluasi.map(()=>null);let l=null;t.innerHTML=`
    <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div class="min-w-0">
          <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Alur Belajar</a>
          <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${y(e.meta.judul)}</h1>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          ${a?'<button type="button" data-role="open-ref" class="px-3 py-1.5 rounded-lg border border-accent/40 bg-subtle/60 text-accent text-xs font-semibold hover:bg-accent hover:text-white transition-colors">Rumus &amp; Peta</button>':""}
          <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
        </div>
      </div>
      <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto" aria-label="Tahapan pembelajaran">
        ${o.map((p,k)=>`
          <button type="button" data-stage-btn="${k}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
            <span class="font-mono tabular-nums mr-1.5">0${k+1}</span>${y(p.label)}
          </button>`).join("")}
      </nav>
    </header>
    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      ${o.map((p,k)=>`<section data-stage-panel="${k}" data-stage-key="${p.key}" class="${k===0?"":"hidden "}space-y-6"></section>`).join("")}
      <div class="mt-10 pt-5 border-t border-hairline flex items-center justify-between">
        <button type="button" data-nav="prev" class="px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium disabled:opacity-40">Sebelumnya</button>
        <span data-role="stage-indicator" class="font-mono tabular-nums text-xs text-muted"></span>
        <button type="button" data-nav="next" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium disabled:opacity-40">Lanjut</button>
      </div>
    </main>
    ${a?Ot(e):""}
  `;const x=p=>t.querySelector(`[data-stage-key="${p}"]`),f=x("fenomena"),v=!!!e.ayatOfTheDay&&r&&!!e.fenomena.integrasiIslam;f.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono tabular-nums text-xs uppercase tracking-wider text-accent">
          Kelas ${y(e.meta.kelas)} &middot; Fase ${y(e.meta.fase)}${e.meta.semester?` &middot; Semester ${y(e.meta.semester)}`:""} &middot; ${e.meta.estimasiMenit} menit
        </p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${y(e.fenomena.pertanyaanPemantik)}</h2>
        ${e.fenomena.narasi.map(p=>`<p class="text-[15px] leading-relaxed text-ink/90">${y(p)}</p>`).join("")}
        ${v&&e.fenomena.integrasiIslam?`<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${y(e.fenomena.integrasiIslam.arab)}</p>
                <p class="text-xs italic text-muted">${y(e.fenomena.integrasiIslam.arti)} (${y(e.fenomena.integrasiIslam.sumber)})</p>
              </blockquote>`:""}
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
    ${(Ce=e.meta.tujuanPembelajaran)!=null&&Ce.length||(Le=e.meta.prasyarat)!=null&&Le.length||(Be=e.meta.kataKunci)!=null&&Be.length?`<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
             ${(Ee=e.meta.tujuanPembelajaran)!=null&&Ee.length?`<div class="lg:col-span-7 p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
                      <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-bold">Tujuan Pembelajaran</p>
                      <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed">
                        ${e.meta.tujuanPembelajaran.map(p=>`<li>${y(p)}</li>`).join("")}
                      </ol>
                    </div>`:""}
             <div class="${(Fe=e.meta.tujuanPembelajaran)!=null&&Fe.length?"lg:col-span-5":"lg:col-span-12"} p-5 rounded-xl bg-surface border border-hairline space-y-3">
               ${(Ae=e.meta.prasyarat)!=null&&Ae.length?`<div class="space-y-1.5">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Prasyarat</p>
                        <ul class="list-disc pl-4 space-y-1 text-xs text-ink/90">
                          ${e.meta.prasyarat.map(p=>`<li>${y(p)}</li>`).join("")}
                        </ul>
                      </div>`:""}
               ${(He=e.meta.kataKunci)!=null&&He.length?`<div class="space-y-1.5 pt-2 border-t border-hairline">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Kata Kunci</p>
                        <div class="flex flex-wrap gap-1.5">
                          ${e.meta.kataKunci.map(p=>`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[11px] text-ink">${y(p)}</span>`).join("")}
                        </div>
                      </div>`:""}
             </div>
           </div>`:""}
    ${e.petaKonsep?`<div data-role="concept-map-slot">${Je(e.petaKonsep,d)}</div>`:""}
  `;const M=f.querySelector('[data-role="phenomenon-slot"]');Re({tipe:"phenomenonFigure",config:e.fenomena.gambar,caption:e.fenomena.gambar.caption},M);const w=x("konsep"),g=()=>{var se;i&&(i(),i=null);const p=e.langkahKonsep[m];if(!p){w.innerHTML='<p class="text-sm text-muted">Belum ada langkah konsep untuk materi ini.</p>';return}const k=p.layout||(p.visual?"split":"wide"),N=(p.blok||[]).map(It).join(""),H=`
      ${p.paragraf.map(W=>`<p class="text-[15px] leading-relaxed text-ink/90">${y(W)}</p>`).join("")}
      ${(se=p.poinKunci)!=null&&se.length?`<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${p.poinKunci.map(W=>`<li>${y(W)}</li>`).join("")}</ul>`:""}
      ${N}
      ${p.miskonsepsi?`<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
              <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
              <p class="text-xs text-muted line-through">${y(p.miskonsepsi.salah)}</p>
              <p class="text-sm font-semibold text-ink">${y(p.miskonsepsi.benar)}</p>
              <p class="text-xs text-muted">${y(p.miskonsepsi.alasan)}</p>
            </div>`:""}
      ${p.cekPaham?`<div class="pt-3 border-t border-hairline text-xs space-y-1">
              <p class="font-semibold text-ink">Cek Pikiran: ${y(p.cekPaham.pertanyaan)}</p>
              <p class="text-muted">${y(p.cekPaham.petunjuk)}</p>
            </div>`:""}
    `,D=`
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
        <p class="font-mono tabular-nums text-xs text-muted">Sub-materi ${m+1} / ${e.langkahKonsep.length}</p>
        <div class="flex flex-wrap gap-1.5">
          ${e.langkahKonsep.map((W,ee)=>`<button type="button" data-concept-btn="${ee}" title="${y(W.judul)}" class="min-w-[28px] h-7 px-2 rounded border text-xs font-mono tabular-nums ${ee===m?"bg-accent text-white border-accent font-bold":"border-hairline bg-surface text-muted hover:border-accent"}">${ee+1}</button>`).join("")}
        </div>
      </div>
    `;let G="";k==="wide"?G=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${y(p.judul)}</h2>
          ${p.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="space-y-5">${H}</div>
        </div>
      `:k==="visual-top"?G=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${y(p.judul)}</h2>
          ${p.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="max-w-4xl space-y-5">${H}</div>
        </div>
      `:G=`
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="${p.visual?"lg:col-span-6 order-2 lg:order-1":"lg:col-span-12"} space-y-4">
            <h2 class="font-serif text-2xl font-bold leading-snug">${y(p.judul)}</h2>
            ${H}
          </div>
          ${p.visual?'<div class="lg:col-span-6 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
        </div>
      `;const re=`
      <div class="pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2 text-xs">
        <button type="button" data-concept-nav="prev" ${m===0?"disabled":""} class="px-3 py-1.5 rounded-lg border border-hairline bg-surface font-medium disabled:opacity-40 hover:border-accent">← Sub-materi Sebelumnya</button>
        <button type="button" data-concept-nav="next" ${m>=e.langkahKonsep.length-1?"disabled":""} class="px-3 py-1.5 rounded-lg border border-accent/50 bg-surface text-accent font-semibold disabled:opacity-40 hover:bg-accent hover:text-white transition-colors">Sub-materi Berikutnya →</button>
      </div>
    `;w.innerHTML=`${D}${G}${re}`;const Y=w.querySelector('[data-role="concept-visual"]');Y&&p.visual&&(i=Re(p.visual,Y))};g();const h=x("contoh");h.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap (meliputi soal perhitungan, teori, dan penerapan). Buka tiap pembahasan setelah mencoba menalar sendiri.</p>
    </div>
    ${e.contohSoal.map((p,k)=>{var N;return`
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="font-mono tabular-nums text-xs text-accent font-semibold">Contoh ${k+1} &middot; ${y(p.judul)}</p>
          ${p.kategori?`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] font-semibold text-ink">${Kt(p.kategori)}</span>`:""}
        </div>
        <p class="text-[15px] leading-relaxed font-medium">${y(p.soal)}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2.5 text-sm">
            ${(N=p.diketahui)!=null&&N.length?`<p><strong class="text-ink">Diketahui:</strong> ${p.diketahui.map(y).join("; ")}</p>`:""}
            <p><strong class="text-ink">Strategi:</strong> ${y(p.strategi)}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs leading-relaxed">${p.langkahPenyelesaian.map(H=>`<li>${y(H)}</li>`).join("")}</ol>
            <p class="pt-2 px-3 py-2 rounded-lg status-ok font-semibold font-mono text-xs">Jawaban Akhir: ${y(p.jawabanAkhir)}</p>
          </div>
        </details>
      </article>`}).join("")}
  `;const $=(Te=e.praktikum)!=null&&Te.labFile?De(e.praktikum.labFile):null,L=x("praktikum");L&&e.praktikum&&(L.innerHTML=`
      <div class="space-y-1">
        <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
        <p class="text-sm text-muted">${y(e.praktikum.petunjuk)}</p>
      </div>
      ${$?`<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="font-semibold text-sm">${y(e.praktikum.judulLab||"Laboratorium Virtual Terkait")}</p>
                <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
              </div>
              <div class="flex gap-2">
                <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
                <a data-role="lab-link" href="${y($)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
              </div>
              <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
                <iframe data-role="inline-lab-frame" title="${y(e.praktikum.judulLab||"Simulasi Laboratorium Virtual")}" sandbox="${Dt}" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
              </div>
            </div>`:""}
      <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
        <table class="w-full text-left text-xs">
          <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
            <tr>${e.praktikum.tabelLkpd.kolom.map(p=>`<th class="p-3">${y(p)}</th>`).join("")}</tr>
          </thead>
          <tbody class="divide-y divide-hairline">
            ${e.praktikum.tabelLkpd.baris.map((p,k)=>`
              <tr>
                <td class="p-3 font-medium text-ink">${y(p.label)}${p.sublabel?`<div class="text-[11px] text-muted">${y(p.sublabel)}</div>`:""}</td>
                ${Array.from({length:p.jumlahInput},(N,H)=>`<td class="p-2"><input type="text" id="lkpd-obs-r${k+1}-c${H+1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="space-y-4">
        ${e.praktikum.esaiAnalisis.map(p=>`
          <div class="space-y-1.5">
            <label for="${y(p.id)}" class="block text-sm font-semibold">${y(p.pertanyaan)}</label>
            <textarea id="${y(p.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${y(p.placeholder)}"></textarea>
          </div>`).join("")}
      </div>
    `);const A=x("latihan");A.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">${r?"Latihan Soal Mandiri":`Latihan Soal Uraian (${e.latihanMandiri.length} Soal)`}</h2>
      <p class="text-sm text-muted">
        ${r?"Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.":"Untuk soal perhitungan, kamu cukup menghitung di kertas lalu menuliskan <strong>Diketahui</strong>, <strong>Rumus yang Dipakai</strong>, dan <strong>Hasil Akhir</strong> agar analisis AI tepat dan adil."}
      </p>
    </div>
    ${e.latihanMandiri.map((p,k)=>p.tipe==="hitungan"?`
          <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3" data-calc-group="${y(p.id)}">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-mono tabular-nums text-accent font-semibold">Uraian ${k+1} · Hitungan Terstruktur</span>
              <span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-muted">${y(p.kategori)}</span>
            </div>
            <p class="text-[15px] leading-relaxed font-medium text-ink">${y(p.soal)}</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div class="space-y-1">
                <label for="${y(p.id)}-diketahui" class="block font-mono text-[11px] font-semibold text-muted">1. Diketahui</label>
                <input id="${y(p.id)}-diketahui" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: m = 11 g, Mr = 44" />
              </div>
              <div class="space-y-1">
                <label for="${y(p.id)}-rumus" class="block font-mono text-[11px] font-semibold text-muted">2. Rumus / Konsep</label>
                <input id="${y(p.id)}-rumus" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: n = m / Mr" />
              </div>
              <div class="space-y-1">
                <label for="${y(p.id)}-hasil" class="block font-mono text-[11px] font-semibold text-muted">3. Hasil Akhir &amp; Satuan</label>
                <input id="${y(p.id)}-hasil" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: 0,25 mol" />
              </div>
            </div>
          </div>`:`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-mono tabular-nums text-accent font-semibold">${r?`Latihan ${k+1}`:`Uraian ${k+1} · Konsep`}</span>
            <span class="text-muted">${y(p.kategori)}</span>
          </div>
          <label for="${y(p.id)}" class="block text-[15px] leading-relaxed">${y(p.soal)}</label>
          <textarea id="${y(p.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan penjelasan dan alasan ilmiah Anda..."></textarea>
        </div>`).join("")}
  `;const E=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-serif text-2xl font-bold">${r?"Evaluasi &amp; Pengumpulan Final":`Evaluasi Pilihan Ganda (${e.evaluasi.length} Soal)`}</h2>
        <p class="text-sm text-muted">Pilih satu jawaban paling tepat. Kunci jawaban dan skor tidak ditampilkan saat pengerjaan.</p>
      </div>
      <span data-role="quiz-progress" class="font-mono tabular-nums text-xs px-3 py-1.5 rounded-full bg-subtle border border-hairline">Terjawab: 0 / ${e.evaluasi.length}</span>
    </div>
    <div class="space-y-4">
      ${e.evaluasi.map((p,k)=>`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <p class="text-[15px] font-medium"><span class="font-mono tabular-nums text-accent mr-2">${k+1}.</span>${y(p.q)}</p>
          <div class="grid grid-cols-1 gap-2">
            ${p.options.map((N,H)=>`
              <button type="button" data-quiz-opt="${k}-${H}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65+H)}.</span>${y(N)}
              </button>`).join("")}
          </div>
        </div>`).join("")}
    </div>
  `,j=`
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${e.refleksi.map(p=>`
        <div class="space-y-1">
          <label for="${y(p.id)}" class="block text-sm font-medium">${y(p.pertanyaan)}</label>
          <textarea id="${y(p.id)}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
        </div>`).join("")}
    </div>
  `,C=`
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
  `,B=x("evaluasi");if(r)B.innerHTML=`${E}${j}${C}`;else{B.innerHTML=E;const p=x("ayat-kirim"),k=e.ayatOfTheDay||(e.fenomena.integrasiIslam?{...e.fenomena.integrasiIslam,tadabbur:void 0}:void 0);p.innerHTML=`
      ${k?`<section class="p-6 sm:p-8 rounded-xl bg-surface border border-hairline space-y-4 text-center" data-role="ayat-of-the-day">
               <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-bold">Ayat of the Day · Tadabbur Ilmiah</p>
               <p class="font-arabic text-2xl sm:text-3xl text-ink leading-loose">${y(k.arab)}</p>
               <p class="text-sm sm:text-[15px] italic text-ink/90 max-w-2xl mx-auto leading-relaxed">${y(k.arti)}</p>
               <p class="font-mono text-xs text-muted">${y(k.sumber)}</p>
               ${k.tadabbur?`<p class="pt-3 border-t border-hairline text-sm text-muted max-w-2xl mx-auto leading-relaxed">${y(k.tadabbur)}</p>`:""}
             </section>`:""}
      ${j}
      ${C}
    `}const J=()=>{e.evaluasi.forEach((N,H)=>{const D=c[H];t.querySelectorAll(`[data-quiz-opt^="${H}-"]`).forEach(G=>{const re=G,Y=D!==null&&re.dataset.quizOpt===`${H}-${D}`;re.className=Y?"text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold":"text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent"})});const p=c.filter(N=>N!==null).length,k=t.querySelector('[data-role="quiz-progress"]');k&&(k.textContent=`Terjawab: ${p} / ${e.evaluasi.length}`)},I=()=>{try{localStorage.setItem(u,JSON.stringify(c))}catch{}},q=()=>{try{const p=localStorage.getItem(u);if(!p)return;const k=JSON.parse(p);if(!Array.isArray(k))return;e.evaluasi.forEach((N,H)=>{const D=k[H];typeof D=="number"&&Number.isInteger(D)&&D>=0&&D<N.options.length&&(c[H]=D)})}catch{}},P=()=>{try{localStorage.removeItem(u)}catch{}};rt(e.id),q(),J();const R=p=>{const k=t.querySelector('[data-role="ref-drawer"]');k&&k.classList.toggle("hidden",!p)},O=()=>{t.querySelectorAll("[data-stage-panel]").forEach((N,H)=>{N.classList.toggle("hidden",H!==n)}),t.querySelectorAll("[data-stage-btn]").forEach((N,H)=>{N.className=H===n?"shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),t.querySelector('[data-role="stage-indicator"]').textContent=`Tahap ${n+1} / ${o.length}`;const p=t.querySelector('[data-nav="prev"]'),k=t.querySelector('[data-nav="next"]');p&&(p.disabled=n===0),k&&(k.disabled=n===o.length-1)};t.addEventListener("input",()=>at(e.id)),t.addEventListener("click",async p=>{const k=p.target;if(k.closest('[data-role="open-ref"]')){R(!0);return}if(k.closest('[data-role="close-ref"]')||k.closest('[data-role="ref-backdrop"]')){R(!1);return}const N=k.closest("[data-drawer-jump]");if((N==null?void 0:N.dataset.drawerJump)!==void 0){const T=s("konsep");T>=0&&(n=T,m=Math.max(0,Math.min(e.langkahKonsep.length-1,Number(N.dataset.drawerJump))),g(),O()),R(!1);return}const H=k.closest("[data-map-node]");if(H!=null&&H.dataset.mapNode&&e.petaKonsep){d=H.dataset.mapNode;const T=t.querySelector('[data-role="concept-map-slot"]');T&&(T.innerHTML=Je(e.petaKonsep,d));return}const D=k.closest("[data-jump-concept]");if((D==null?void 0:D.dataset.jumpConcept)!==void 0){const T=s("konsep");T>=0&&(n=T,m=Math.max(0,Math.min(e.langkahKonsep.length-1,Number(D.dataset.jumpConcept))),g(),O());return}const G=k.closest("[data-stage-btn]");if(G){n=Number(G.dataset.stageBtn),O();return}const re=k.closest("[data-concept-btn]");if(re){m=Number(re.dataset.conceptBtn),g();return}const Y=k.closest("[data-concept-nav]");if(Y){Y.dataset.conceptNav==="prev"&&m>0&&m--,Y.dataset.conceptNav==="next"&&m<e.langkahKonsep.length-1&&m++,g();return}const se=k.closest("[data-nav]");if(se){se.dataset.nav==="prev"&&n>0&&n--,se.dataset.nav==="next"&&n<o.length-1&&n++,O();return}if(k.closest('[data-role="toggle-lab"]')&&$){const T=t.querySelector('[data-role="inline-lab-wrap"]'),K=t.querySelector('[data-role="inline-lab-frame"]'),Z=T.classList.contains("hidden");T.classList.toggle("hidden",!Z),Z&&!K.src&&(K.src=$);return}const W=k.closest("[data-quiz-opt]");if(W){const[T,K]=String(W.dataset.quizOpt).split("-").map(Number);c[T]=K,I(),J();return}if(k.closest("#theme-toggle")){const T=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",T?"dark":"light")}catch{}return}const ee=k.closest("#pk-check");if(ee){if(ee.disabled)return;const T=t.querySelector("#portal-submission-status"),K=t.querySelector("#pk-class-code").value.trim(),Z=t.querySelector("#pk-student-name").value.trim(),U=t.querySelector('[data-role="verified-fields"]'),X=t.querySelector("#btn-submit-db");if(!K||!Z){l=null,U==null||U.classList.add("hidden"),X.disabled=!0,T.textContent="Isi kode kelas dan nama lengkap terlebih dahulu.";return}ee.disabled=!0,T.textContent="Memeriksa kode kelas dan nama...";try{const z=await ot(e.id,K,Z);if(!z.success)throw new Error(String(z.message||"Verifikasi gagal."));const je=z.due?new Date(String(z.due)).getTime():NaN,Ue=Number.isFinite(je)&&Date.now()>je&&!z.allowLate;if(!z.stored&&(z.open===!1||Ue)){l=null,U==null||U.classList.add("hidden"),X.disabled=!0,T.textContent="Pengumpulan ditutup atau tenggat telah berakhir. Hubungi guru.";return}l={assignmentId:String(z.assignmentId||""),classCode:K.toUpperCase(),studentAccessCode:String(z.studentAccessCode||K.toUpperCase()),name:String(z.name||Z),className:String(z.className||""),nis:String(z.nis||""),revision:Number(z.revision||0)},t.querySelector("#student-name").value=l.name,t.querySelector("#student-class").value=l.className,t.querySelector("#student-nis").value=l.nis,U==null||U.classList.remove("hidden"),X.disabled=!!z.stored,T.textContent=z.stored?`Jawaban atas nama ${l.name} sudah final (${z.submissionId}).`:`Terverifikasi: ${l.name} (${l.className}). Siap mengumpulkan.`}catch(z){l=null,U==null||U.classList.add("hidden"),X.disabled=!0,T.textContent=z instanceof Error?z.message:"Verifikasi gagal."}finally{ee.disabled=!1}return}const oe=k.closest("#btn-submit-db");if(oe&&l&&!oe.disabled){const T=t.querySelector("#portal-submission-status");oe.disabled=!0;try{const K=st(e.id,e.meta.judul,c,e.evaluasi,l),Z=`${l.assignmentId}|${l.name.toLowerCase()}|${l.studentAccessCode}|${l.revision}`,U={...K,assignmentId:l.assignmentId,classCode:l.classCode,studentName:l.name,studentAccessCode:l.studentAccessCode,assignmentRevision:l.revision,submissionId:await Pe(Z),receiptToken:await Pe("receipt|"+Z),submittedAt:new Date().toISOString()};T.textContent="Mengirim jawaban final...";const X=await it(U);if(!X.success||!X.stored)throw new Error(X.message||"Server menolak kiriman.");nt(e.id),P(),T.textContent=`Tersimpan dan dikunci. Bukti: ${X.submissionId}`}catch(K){oe.disabled=!1,T.textContent=K instanceof Error?K.message:"Pengiriman gagal."}}}),O()}const _t="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function Q(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ie(e,t){e.innerHTML=`
    <div class="max-w-2xl mx-auto p-10 space-y-4">
      <h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1>
      <p class="text-sm text-muted leading-relaxed">${Q(t)}</p>
      <div class="flex flex-wrap gap-2">
        <button type="button" data-action="retry-material" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold">Coba Muat Ulang</button>
        <a href="./index.html" class="inline-block px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium hover:border-accent">Kembali ke Alur Belajar</a>
      </div>
    </div>
  `;const r=e.querySelector('[data-action="retry-material"]');r&&r.addEventListener("click",()=>window.location.reload())}async function Oe(e,t,r){var a;try{const[o,s]=await Promise.all([Qe(),Ve()]);if(!o.length)return;const n=(s==null?void 0:s.hidden)||{},m=Array.isArray(s==null?void 0:s.learningOrder)&&s.learningOrder.length>0?new Set(s.learningOrder):null,d=o.filter(w=>!(n[w.id]||w.mediaId&&n[w.mediaId]||m&&!m.has(w.id)&&!(w.mediaId&&m.has(w.mediaId)))),i=Ge(d,s),{current:u,prev:c,next:l}=Ze(i,e);if(!u)return;const x=Q(u.chapter.name.split(":")[0]||u.chapter.name),f=`${Q(u.gradeLabel)} · ${x} · Materi ${u.stepInChapter} dari ${u.totalInChapter}`;if(t==="json"){const w=r.querySelector("header > div");if(w){const h=document.createElement("p");h.dataset.role="curriculum-breadcrumb",h.className="font-mono tabular-nums text-[11px] text-muted truncate mt-0.5",h.textContent=f,(a=w.querySelector(".min-w-0"))==null||a.appendChild(h)}const g=r.querySelector("main");if(g){const h=document.createElement("nav");h.dataset.role="adjacent-materials",h.setAttribute("aria-label","Navigasi urutan materi"),h.className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch",h.innerHTML=`
          ${c?`<a href="${Q(le(c))}" class="p-3.5 rounded-xl border border-hairline bg-surface hover:border-accent transition-colors text-left space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">← Materi Sebelumnya</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${Q(c.title??"")}</span>
                 </a>`:'<div class="hidden sm:block"></div>'}
          <a href="./index.html" class="px-4 py-3 rounded-xl border border-hairline bg-subtle/60 hover:border-accent transition-colors flex items-center justify-center text-xs font-mono font-semibold text-accent">
            Lihat Alur Belajar
          </a>
          ${l?`<a href="${Q(le(l))}" class="p-3.5 rounded-xl border border-accent/40 bg-surface hover:border-accent transition-colors text-left sm:text-right space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-accent">Materi Selanjutnya →</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${Q(l.title??"")}</span>
                 </a>`:`<div class="p-3.5 rounded-xl border border-hairline bg-subtle/40 text-left sm:text-right flex flex-col justify-center">
                   <span class="font-mono text-[10px] uppercase tracking-wider text-muted">Akhir Jalur</span>
                   <span class="text-xs text-muted">Semua materi berurutan selesai.</span>
                 </div>`}
        `,g.appendChild(h)}return}const b=r.querySelector('[data-role="legacy-breadcrumb"]');b&&(b.textContent=f);const v=document.createElement("div");v.dataset.role="adjacent-materials",v.className="border-t border-hairline bg-surface px-4 py-2 flex items-center justify-between gap-3 text-xs",v.innerHTML=`
      ${c?`<a href="${Q(le(c))}" class="text-muted hover:text-accent truncate max-w-[40%]">← ${Q(c.title??"")}</a>`:'<span class="text-muted">Awal Alur</span>'}
      <a href="./index.html" class="font-mono text-accent font-semibold shrink-0">Alur Belajar</a>
      ${l?`<a href="${Q(le(l))}" class="text-accent font-medium hover:underline truncate max-w-[40%]">${Q(l.title??"")} →</a>`:'<span class="text-muted">Akhir Alur</span>'}
    `,r.appendChild(v);const M=r.querySelector("#legacy-frame");M&&(M.className="w-full h-[calc(100vh-84px)] border-0 bg-white")}catch{}}try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}const te=document.getElementById("reader-app"),ve=new URLSearchParams(window.location.search),he=ve.get("id")||"",Qt=ve.get("file")||"",Vt=ve.get("title")||"";te.innerHTML='<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>';_e({id:he,file:Qt,title:Vt}).then(e=>{if(!e.success){Ie(te,e.message);return}if(e.format==="json"){if(document.title=`${e.content.meta.judul} · PortalKimia`,Ut(e.content,te),e.source==="fallback"){const r=te.querySelector("main");if(r){const a=document.createElement("div");a.dataset.role="fallback-notice",a.className="mb-6 px-4 py-2.5 rounded-xl border border-amberlab/40 bg-subtle text-xs text-ink leading-relaxed",a.textContent="Server Google sedang lambat/terputus — menampilkan salinan cadangan materi. Pengumpulan tugas ke guru tetap membutuhkan koneksi ke script.google.com.",r.insertBefore(a,r.firstChild)}}Oe({id:he,mediaId:e.content.id,title:e.content.meta.judul},"json",te);return}document.title=`${e.title} · PortalKimia (Edisi Klasik)`,te.innerHTML=`
      <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-3 min-w-0">
          <a href="./index.html" class="text-accent font-medium hover:underline shrink-0">← Alur Belajar</a>
          <span data-role="legacy-breadcrumb" class="font-mono text-[11px] text-muted truncate"></span>
        </div>
        <span class="font-mono text-muted shrink-0">Mode Edisi Klasik</span>
      </div>
      <iframe id="legacy-frame" sandbox="${_t}" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
    `;const t=document.getElementById("legacy-frame");t.srcdoc=Ye(e.html),Oe({id:he,title:e.title},"legacy",te)}).catch(e=>{Ie(te,e instanceof Error?e.message:"Terjadi kesalahan saat memuat materi.")});
