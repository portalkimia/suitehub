import{L as _,G,b as ce,a as de,f as ue}from"./gasApi-Ck2uZahK.js";import{b as me,f as pe,a as D}from"./curriculum-CzmBArlg.js";const xe=/(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;function ie(e){const t=String(e||"").trim();if(!t||/^javascript:/i.test(t)||/^data:/i.test(t))return null;const n=t.match(xe);if(n&&n[1])return _+n[1];const a=t.replace(new RegExp(`^(${he(_)})+`,"i"),"").replace(/^\.?\//,"");return/^https?:\/\//i.test(a)?a:/^[A-Za-z0-9_-]+\.html$/i.test(a)?_+a:null}function fe(e){return String(e||"").replace(/href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,(t,n,a)=>{const s=ie(a);return s?`href=${n}${s}${n}`:t})}function he(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const Z="pk_draft_fields_",le=2e4,be=12e3;function ge(){const e=new Uint8Array(24);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function I(e){const t=document.getElementById(e);return((t==null?void 0:t.value)||"").trim()}function W(e){const t=document.createElement("div");return t.innerHTML=String(e||""),(t.textContent||"").trim()}function ye(e){try{const t={};document.querySelectorAll("input[id], textarea[id], select[id]").forEach(n=>{const a=n;/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(a.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(a.id)||a.value&&(t[a.id]=a.value)}),localStorage.setItem(Z+e,JSON.stringify(t))}catch{}}function ve(e){try{const t=localStorage.getItem(Z+e);if(!t)return;const n=JSON.parse(t);Object.entries(n).forEach(([a,s])=>{const i=document.getElementById(a);i&&!i.value&&typeof s=="string"&&(i.value=s)})}catch{}}function ke(e){try{localStorage.removeItem(Z+e)}catch{}}function $e(e,t,n,a,s){const i={nama:I("student-name")||I("pk-student-name")||(s==null?void 0:s.name)||"",kelas:I("student-class")||(s==null?void 0:s.className)||I("pk-class-code")||"",nis:I("student-nis")||I("student-no")||(s==null?void 0:s.nis)||"",tanggal:I("student-date")};if(!i.nama||!i.kelas)throw new Error("Isi nama lengkap dan kelas sebelum mengirim.");const r={kuis:[],esai:{},lks:{},refleksi:{},isianLain:{}};let l=0;a.forEach((u,m)=>{const c=n[m]??null,b=c!==null&&c===u.answer;b&&l++,r.kuis.push({nomor:m+1,pertanyaan:W(u.q),pilihan:c,jawaban:c===null?"":W(u.options[c]||""),benar:b})}),document.querySelectorAll("input[id], textarea[id], select[id]").forEach(u=>{const m=u;if(/^(password|file|hidden|button|submit|reset)$/i.test(m.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(m.id))return;const c=m.id.replace(/^mob-/,""),b=/^(checkbox|radio)$/.test(m.type)?m.checked?m.value:"":m.value,x=/essay|esai/i.test(c)?r.esai:/^(obs-|lks-|lkpd-)/.test(c)?r.lks:/reflec|refleksi|^ref-/.test(c)?r.refleksi:r.isianLain;(!(c in x)||b!=="")&&(x[c]=b)});const p=a.length?Math.round(l/a.length*100):0,d=[t,`${i.nama} | ${i.kelas}`,`Nilai kuis: ${p}`,...["esai","lks","isianLain","refleksi"].map(u=>`${u.toUpperCase()}
`+Object.entries(r[u]).map(([m,c])=>`${m}: ${c}`).join(`
`))].join(`

`);return{schemaVersion:3,mediaVersion:"submission-v3-final",mediaId:e,materi:t,siswa:i,nilai:{skorKuis:p,benar:l,total:a.length},jawaban:r,laporanTeks:d}}async function ee(e){const t=new TextEncoder().encode(e),n=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(n),a=>a.toString(16).padStart(2,"0")).join("").slice(0,48)}async function we(e,t,n){const a=t.trim().toUpperCase(),s=await fetch(G,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(le),body:JSON.stringify({action:"studentAccess",mediaId:e,classCode:a,studentAccessCode:a,studentName:n})});if(!s.ok)throw new Error(`HTTP ${s.status}`);return s.json()}function Me(e,t){return new Promise((n,a)=>{const s="pkReceipt_"+ge(),i=window,r=document.createElement("script"),l=()=>{clearTimeout(p),r.remove(),delete i[s]},p=setTimeout(()=>{l(),a(new Error("Konfirmasi server belum diterima."))},be);i[s]=d=>{l(),n(d)},r.onerror=()=>{l(),a(new Error("Konfirmasi server belum dapat diakses."))},r.src=`${G}?action=submissionStatus&submissionId=${encodeURIComponent(e)}&receiptToken=${encodeURIComponent(t)}&callback=${s}`,document.head.appendChild(r)})}async function Se(e){let t;try{t=await fetch(G,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(le),body:JSON.stringify(e)})}catch(n){try{const a=await Me(e.submissionId,e.receiptToken);if((a==null?void 0:a.success)===!0&&a.stored===!0&&a.submissionId===e.submissionId)return{success:!0,stored:!0,submissionId:a.submissionId}}catch{}throw n}if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}function j(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Le(e){const t=e.trim();return t&&(/^(https?:\/\/|data:image\/|\.{0,2}\/)/i.test(t)||!/^[a-z][a-z0-9+.-]*:/i.test(t))?j(t):""}function te(e){const t=Number(e);return Number.isFinite(t)?Math.min(100,Math.max(0,t)):50}function Ee(e,t){const n=Le(String(e.src||"")),a=String(e.alt||"Ilustrasi fenomena kimia"),s=j(a),i=e.credit?String(e.credit):"",r=Array.isArray(e.hotspots)?e.hotspots:[];t.innerHTML=`
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${n}" alt="${s}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${r.map((d,u)=>`
          <button type="button" data-hotspot="${j(String(d.id))}"
            style="left:${te(d.x)}%;top:${te(d.y)}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${j(String(d.label))}">${u+1}</button>`).join("")}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${r.length?`Klik nomor 1–${r.length} pada gambar untuk melihat penjelasan molekulernya.`:s}
      </div>
      ${i?`<p class="text-[11px] font-mono text-muted">${j(i)}</p>`:""}
    </div>
  `;const l=t.querySelector('[data-role="hotspot-panel"]'),p=d=>{const u=d.target.closest("button[data-hotspot]");if(!u)return;const m=r.find(c=>String(c.id)===u.dataset.hotspot);m&&(l.innerHTML=`<strong class="text-ink font-semibold">${j(String(m.label))}:</strong> ${j(String(m.penjelasan))}`)};return t.addEventListener("click",p),()=>t.removeEventListener("click",p)}function Ce(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Be(e,t){const n=String(e.labelSolvent||"Pelarut (H₂O)"),a=String(e.labelSolute||"Zat Terlarut"),s=Number(e.maxSolute??24),i=Number.isFinite(s)&&s>=0?Math.round(s):24,r=Number(e.defaultSolute??8);let l=Number.isFinite(r)?Math.min(i,Math.max(0,Math.round(r))):0;const p=()=>{const m=[];for(let x=0;x<28;x++){const g=24+x*53%352,v=24+x*37%152;m.push(`<circle cx="${g}" cy="${v}" r="5" fill="#94A3B8" opacity="0.65" />`)}for(let x=0;x<l;x++){const g=30+(x*67+19)%340,v=28+(x*43+13)%144;m.push(`<circle cx="${g}" cy="${v}" r="6.5" fill="var(--accent-primary)" />`)}const c=t.querySelector('[data-role="scene"]'),b=t.querySelector('[data-role="readout"]');c.innerHTML=m.join(""),b.textContent=`Jumlah ${a}: ${l} partikel · Rasio terhadap ${n}: ${(l/28).toFixed(2)}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${Ce(a)}</label>
        <input type="range" min="0" max="${i}" value="${l}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const d=t.querySelector('input[type="range"]'),u=()=>{l=Number(d.value),p()};return d.addEventListener("input",u),p(),()=>d.removeEventListener("input",u)}const R=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"],Fe=["K","L","M","N"],Ae=[{z:3,sym:"Li"},{z:11,sym:"Na"},{z:15,sym:"P"},{z:17,sym:"Cl"},{z:19,sym:"K"},{z:20,sym:"Ca"}],He={3:{color:"#DC2626",label:"Merah karmin",wavelength:"~671 nm",spectrumPct:86},5:{color:"#16A34A",label:"Hijau terang",wavelength:"~546 nm",spectrumPct:48},11:{color:"#EAB308",label:"Kuning keemasan",wavelength:"~589 nm",spectrumPct:62},19:{color:"#7C3AED",label:"Ungu pucat",wavelength:"~404 / 766 nm",spectrumPct:14},20:{color:"#EA580C",label:"Merah bata",wavelength:"~622 nm",spectrumPct:74}};function Te(e){const t=[2,8,8,2],n=[];let a=e;for(let s=0;s<t.length&&a>0;s++){const i=Math.min(a,t[s]);n.push(i),a-=i}return n}function Ne(e,t){const n=Number(e.defaultZ??11);let a=Number.isFinite(n)?Math.min(20,Math.max(1,Math.round(n))):11;const s=!!e.showFlameTest,i=e.showExcitation!==!1;let r=!1,l=null;const p=()=>{const c=Te(a),b=t.querySelector('[data-role="bohr-svg"]'),x=c.length-1,g=He[a],v=c.map((S,h)=>{const B=34+h*23,o=`<text x="140" y="${130-B+10}" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">${Fe[h]}</text>`,f=h%2===0?"pk-orbit":"pk-orbit-rev",$=Array.from({length:S},(M,k)=>{const F=2*Math.PI*k/S-Math.PI/2,N=r&&h===x&&k===0,z=N?Math.min(120,B+18):B,E=140+z*Math.cos(F),L=130+z*Math.sin(F),A=N?(g==null?void 0:g.color)||"var(--accent-amber)":"var(--accent-primary)";return`<circle cx="${E}" cy="${L}" r="${N?5.5:4.5}" fill="${A}" />`}).join("");return`<circle cx="140" cy="130" r="${B}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="${h===x?"none":"3 2"}" />${o}<g class="${f}" style="animation-duration:${14+h*7}s">${$}</g>`}).join(""),C=r?`<g class="pk-photon">
           <path d="M 162 42 Q 170 30 178 42 T 194 42 T 210 42" fill="none" stroke="${(g==null?void 0:g.color)||"#D97706"}" stroke-width="2.5" />
           <text x="190" y="24" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${(g==null?void 0:g.color)||"#D97706"}">foton h·ν</text>
         </g>`:"";b.innerHTML=`
      ${v}
      ${C}
      <circle cx="140" cy="130" r="15" fill="var(--accent-amber)" />
      <text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11.5" font-family="JetBrains Mono" font-weight="700">${R[a]||"X"}</text>
    `,t.querySelectorAll("[data-quick-z]").forEach(S=>{const h=S;h.className=Number(h.dataset.quickZ)===a?"px-2.5 py-0.5 rounded border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-0.5 rounded border border-hairline bg-surface text-muted font-mono text-[11px] hover:text-ink"});const w=t.querySelector('[data-role="bohr-info"]');if(w.textContent=`Z = ${a} (${R[a]||"Unsur"}) · Kulit (K,L,M,N): ${c.join(", ")} · Elektron valensi: ${c[c.length-1]}`,s){const S=t.querySelector('[data-role="flame-bar"]'),h=t.querySelector('[data-role="flame-swatch"]'),B=t.querySelector('[data-role="flame-text"]'),o=t.querySelector('[data-role="spectrum-line"]');g?(S.classList.remove("opacity-70"),h.style.backgroundColor=g.color,B.textContent=`Uji nyala ${R[a]}: ${g.label} (${g.wavelength})`,o.style.left=`${g.spectrumPct}%`,o.style.backgroundColor=g.color,o.classList.remove("hidden")):(S.classList.add("opacity-70"),h.style.backgroundColor="var(--border-hairline)",B.textContent=`Uji nyala ${R[a]}: Tidak memancarkan warna dominan di spektrum tampak`,o.classList.add("hidden"))}};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1" role="group" aria-label="Pilih unsur cepat">
          ${Ae.map(c=>`<button type="button" data-quick-z="${c.z}">${c.sym} (${c.z})</button>`).join("")}
        </div>
        ${i?'<button type="button" data-role="excite-btn" class="px-2.5 py-1 rounded-lg border border-amberlab/50 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle transition-colors">Berikan Energi (Eksitasi)</button>':""}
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
  `;const d=t.querySelector('input[type="range"]'),u=()=>{a=Number(d.value),p()},m=c=>{const b=c.target,x=b.closest("[data-quick-z]");if(x!=null&&x.dataset.quickZ){a=Number(x.dataset.quickZ),d.value=String(a),p();return}b.closest('[data-role="excite-btn"]')&&(r=!0,p(),l&&clearTimeout(l),l=setTimeout(()=>{r=!1,p()},1150))};return d.addEventListener("input",u),t.addEventListener("click",m),p(),()=>{l&&clearTimeout(l),d.removeEventListener("input",u),t.removeEventListener("click",m)}}const U={linear:{label:"Linear (AX₂)",angle:"180°",example:"CO₂",bonds:[[70,100],[210,100]]},trigonal:{label:"Trigonal Planar (AX₃)",angle:"120°",example:"BF₃",bonds:[[140,35],[80,145],[200,145]]},tetrahedral:{label:"Tetrahedral (AX₄)",angle:"109,5°",example:"CH₄",bonds:[[140,35],[75,140],[205,140],[140,165]]},bent:{label:"Bengkok / V (AX₂E₂)",angle:"104,5°",example:"H₂O",bonds:[[85,145],[195,145]]}};function ze(e,t){const n=String(e.defaultShape||"tetrahedral");t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(U).map(([i,r])=>`<button type="button" data-shape="${i}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${r.example}</button>`).join("")}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const a=i=>{const r=U[i]||U.tetrahedral,l=t.querySelector('[data-role="vsepr-svg"]');l.innerHTML=r.bonds.map(([p,d])=>`<line x1="140" y1="100" x2="${p}" y2="${d}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${p}" cy="${d}" r="12" fill="var(--accent-primary)" />`).join("")+'<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />',t.querySelector('[data-role="vsepr-info"]').textContent=`${r.label} · Sudut ikatan: ${r.angle} · Contoh: ${r.example}`},s=i=>{const r=i.target.closest("button[data-shape]");r!=null&&r.dataset.shape&&a(r.dataset.shape)};return t.addEventListener("click",s),a(n),()=>t.removeEventListener("click",s)}function qe(e,t){const n=Number(e.deltaH??-57.2),a=Number.isFinite(n)?n:-57.2,s=Number(e.ea??80),i=Number.isFinite(s)?s:80,r=Number(e.eaCatalyst??45),l=Number.isFinite(r)?r:45;let p=!1;const d=()=>{const c=a<0?96:a>0?146:122,b=a<0?152:a>0?94:122,x=Math.max(22,c-i*.72),g=Math.max(30,c-l*.72),v=p?g:x,C=a<0?"Reaksi Eksoterm":a>0?"Reaksi Endoterm":"Reaksi Isotermal (ΔH = 0)",w=t.querySelector('[data-role="energy-svg"]');w.innerHTML=`
      <!-- Axes -->
      <line x1="40" y1="18" x2="40" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="40" y1="178" x2="380" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <text x="16" y="102" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" transform="rotate(-90 16 102)" text-anchor="middle">Energi (H)</text>
      <text x="210" y="193" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" text-anchor="middle">Koordinat Reaksi →</text>

      <!-- Baseline reference for Reactant level -->
      <line x1="120" y1="${c}" x2="335" y2="${c}" stroke="var(--border-hairline)" stroke-width="1.2" stroke-dasharray="4 3" />

      <!-- ΔH vertical double arrow (shaded region hint) -->
      ${a!==0?`<line x1="322" y1="${c}" x2="322" y2="${b}" stroke="var(--accent-amber)" stroke-width="2" />
             <text x="328" y="${(c+b)/2+4}" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">ΔH = ${a}</text>`:`<text x="328" y="${c-6}" font-size="9.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔH = 0</text>`}

      <!-- Uncatalyzed solid curve (always shown for direct comparison) -->
      <path d="M 52 ${c} L 120 ${c} Q 200 ${x} 280 ${b} L 362 ${b}" fill="none" stroke="var(--accent-primary)" stroke-width="${p?2:3}" opacity="${p?"0.45":"1"}" />

      <!-- Catalyzed dashed curve -->
      ${p?`<path d="M 120 ${c} Q 200 ${g} 280 ${b}" fill="none" stroke="var(--accent-amber)" stroke-width="3" stroke-dasharray="6 3" />`:""}

      <!-- Eₐ vertical measurement arrow -->
      <line x1="200" y1="${c}" x2="200" y2="${v+14}" stroke="${p?"var(--accent-amber)":"var(--accent-primary)"}" stroke-width="1.5" stroke-dasharray="2 2" />
      <text x="200" y="${Math.max(15,v+8)}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="${p?"var(--accent-amber)":"var(--accent-primary)"}">Eₐ = ${p?l:i} kJ/mol</text>
      ${p?`<text x="200" y="${Math.max(14,x+6)}" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">tanpa katalis: ${i}</text>`:""}

      <text x="54" y="${c-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Reaktan</text>
      <text x="284" y="${b-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Produk</text>
    `,t.querySelector('[data-role="energy-info"]').textContent=`${C} · ΔH = ${a} kJ/mol · Lintasan: ${p?"dengan katalis (ΔH tetap!)":"tanpa katalis"}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 202" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="pk-range" /> Tambahkan katalis (menurunkan Eₐ tanpa mengubah ΔH)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const u=t.querySelector('input[type="checkbox"]'),m=()=>{p=u.checked,d()};return u.addEventListener("change",m),d(),()=>u.removeEventListener("change",m)}const Pe=[{id:"universal",label:"Universal"},{id:"kubis",label:"Kubis Ungu"},{id:"pp",label:"Fenolftalein"},{id:"lakmus",label:"Lakmus"}],je=[{label:"HCl 0,1M",ph:1},{label:"CH₃COOH",ph:3},{label:"Air Murni",ph:7},{label:"NH₃",ph:10.5},{label:"NaOH 0,1M",ph:13}];function Ie(e,t){return t==="pp"?e<8.3?{bg:"#F1F5F9",ink:"#1E293B",label:"Tak berwarna (< 8,3)"}:e<10?{bg:"#F472B6",ink:"#FFFFFF",label:"Merah muda transisi (8,3–10,0)"}:{bg:"#DB2777",ink:"#FFFFFF",label:"Merah keunguan (≥ 10,0)"}:t==="lakmus"?e<6.5?{bg:"#DC2626",ink:"#FFFFFF",label:"Merah (Asam)"}:e<=7.5?{bg:"#7C3AED",ink:"#FFFFFF",label:"Ungu (Netral)"}:{bg:"#2563EB",ink:"#FFFFFF",label:"Biru (Basa)"}:t==="kubis"?e<=2.5?{bg:"#BE123C",ink:"#FFFFFF",label:"Merah menyala"}:e<=4.5?{bg:"#DB2777",ink:"#FFFFFF",label:"Merah muda"}:e<=7.5?{bg:"#7E22CE",ink:"#FFFFFF",label:"Ungu antosianin"}:e<=9.5?{bg:"#0284C7",ink:"#FFFFFF",label:"Biru"}:e<=11.5?{bg:"#0D9488",ink:"#FFFFFF",label:"Hijau kebiruan"}:{bg:"#EAB308",ink:"#17191C",label:"Kuning kehijauan"}:e<=2?{bg:"#DC2626",ink:"#FFFFFF",label:"Asam kuat"}:e<=4?{bg:"#EA580C",ink:"#FFFFFF",label:"Asam sedang"}:e<=6?{bg:"#EAB308",ink:"#17191C",label:"Asam lemah"}:e<8?{bg:"#16A34A",ink:"#FFFFFF",label:"Netral"}:e<=10?{bg:"#0284C7",ink:"#FFFFFF",label:"Basa lemah"}:{bg:"#1E3A8A",ink:"#FFFFFF",label:"Basa kuat"}}function Je(e,t){const n=Number(e.defaultPh??7);let a=Number.isFinite(n)?Math.min(14,Math.max(0,n)):7,s=e.defaultIndicator||"universal";const i=()=>{const d=Math.pow(10,-a),u=Math.pow(10,-(14-a)),m=a<7?"Asam":a>7?"Basa":"Netral",c=Ie(a,s),b=Math.max(4,Math.min(100,(14-a)/14*100)),x=Math.max(4,Math.min(100,a/14*100)),g=a/14*100;t.querySelectorAll("[data-ind]").forEach(w=>{const S=w;S.className=S.dataset.ind===s?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted text-[11px] hover:text-ink"});const v=t.querySelector('[data-role="ph-stage"]');v.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-3 rounded-xl border border-hairline bg-surface">
        <div class="sm:col-span-5 flex flex-col items-center">
          <svg viewBox="0 0 150 132" class="w-full max-w-[160px]">
            <rect x="28" y="44" width="94" height="70" rx="8" fill="${c.bg}" opacity="0.92" />
            <path d="M 24 24 L 24 108 Q 24 116 32 116 L 118 116 Q 126 116 126 108 L 126 24" fill="none" stroke="var(--ink-secondary)" stroke-width="2.2" />
            <line x1="18" y1="24" x2="132" y2="24" stroke="var(--ink-secondary)" stroke-width="2" />
            <text x="75" y="76" text-anchor="middle" font-size="18" font-family="JetBrains Mono" font-weight="700" fill="${c.ink}">pH ${a.toFixed(1)}</text>
            <text x="75" y="94" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="${c.ink}">${m}</text>
          </svg>
          <span class="font-mono text-[10px] text-muted text-center">${c.label}</span>
        </div>
        <div class="sm:col-span-7 space-y-2.5 text-xs">
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[H⁺]</span>
              <span class="tabular-nums text-muted">${d.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#DC2626] transition-all" style="width:${b}%"></div>
            </div>
          </div>
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[OH⁻]</span>
              <span class="tabular-nums text-muted">${u.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#2563EB] transition-all" style="width:${x}%"></div>
            </div>
          </div>
          <div class="pt-1 flex flex-wrap gap-1">
            ${je.map(w=>`<button type="button" data-ph-preset="${w.ph}" class="px-2 py-0.5 rounded border border-hairline bg-canvas text-[10px] font-mono text-ink hover:border-accent">${w.label}</button>`).join("")}
          </div>
        </div>
      </div>
    `;const C=t.querySelector('[data-role="ph-pointer"]');C.style.left=`calc(${g}% - 5px)`,t.querySelector('[data-role="ph-info"]').textContent=`[H⁺] = ${d.toExponential(2)} M · [OH⁻] = ${u.toExponential(2)} M · pOH = ${(14-a).toFixed(1)}`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih indikator">
        ${Pe.map(d=>`<button type="button" data-ind="${d.id}">${d.label}</button>`).join("")}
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
  `;const r=t.querySelector('input[type="range"]'),l=()=>{a=Number(r.value),i()},p=d=>{const u=d.target,m=u.closest("[data-ind]");if(m!=null&&m.dataset.ind){s=m.dataset.ind,i();return}const c=u.closest("[data-ph-preset]");(c==null?void 0:c.dataset.phPreset)!==void 0&&(a=Number(c.dataset.phPreset),r.value=String(a),i())};return r.addEventListener("input",l),t.addEventListener("click",p),i(),()=>{r.removeEventListener("input",l),t.removeEventListener("click",p)}}function De(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Re(e,t){const n=String(e.reaction||"2 NO₂(g) ⇌ N₂O₄(g)"),a=Number(e.deltaH??-57.2),s=Number.isFinite(a)?a:-57.2;let i=300,r=1;const l=()=>{const c=s<0?(300-i)*.25:(i-300)*.25,b=(r-1)*10,x=Math.min(92,Math.max(8,Math.round(50+c+b))),g=100-x,v=44+(r-1)*12,C=Math.min(.88,Math.max(.12,g/100*.85*(.65+r*.12))),w=Math.max(1,Math.round(g/100*12)),S=Math.max(1,Math.round(x/100*6)),h=v+12,B=Math.max(36,152-h),o=Array.from({length:w},(z,E)=>{const L=34+E*37%162,A=h+E*23%Math.max(14,B-12)+6;return`<circle cx="${L}" cy="${A}" r="5.5" fill="#B45309" stroke="#fff" stroke-width="0.8" />`}).join(""),f=Array.from({length:S},(z,E)=>{const L=42+E*49%146,A=h+(E*31+10)%Math.max(14,B-14)+6;return`<g>
        <circle cx="${L-4.5}" cy="${A}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
        <circle cx="${L+4.5}" cy="${A}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
      </g>`}).join(""),$=x>=50?1:-1,M=$>0?"M 232 95 L 270 95 L 276 62 Q 305 80 335 84 L 388 84":"M 232 95 L 270 95 L 276 122 Q 305 104 335 98 L 388 98",k=$>0?"M 232 95 L 270 95 Q 305 88 335 84 L 388 84":"M 232 95 L 270 95 Q 305 97 335 98 L 388 98",F=Math.abs(x-50)<4?"Kesetimbangan awal":x>50?"Bergeser ke kanan (N₂O₄)":"Bergeser ke kiri (NO₂)",N=t.querySelector('[data-role="eq-stage"]');N.innerHTML=`
      <svg viewBox="0 0 400 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Sealed Syringe / Piston Chamber -->
        <text x="115" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SILINDER PISTON TERTUTUP</text>
        <!-- Handle rod -->
        <rect x="111" y="24" width="8" height="${v-24}" fill="#64748B" />
        <rect x="86" y="24" width="58" height="6" rx="2" fill="#475569" />
        <!-- Piston head -->
        <rect x="24" y="${v}" width="182" height="10" rx="2" fill="#334155" />
        <!-- Gas tint background -->
        <rect x="24" y="${v+10}" width="182" height="${154-(v+10)}" fill="#B45309" opacity="${C.toFixed(2)}" />
        <!-- Chamber glass walls -->
        <path d="M 22 36 L 22 156 L 208 156 L 208 36" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${o}
        ${f}
        <!-- Legend -->
        <circle cx="34" cy="172" r="4.5" fill="#B45309" />
        <text x="43" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">NO₂ (cokelat) ${g}%</text>
        <circle cx="132" cy="172" r="4" fill="#0F5C59" /><circle cx="139" cy="172" r="4" fill="#0F5C59" />
        <text x="148" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">N₂O₄ ${x}%</text>

        <!-- Rate vs Time Mini Graph -->
        <text x="310" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">KURVA LAJU REAKSI</text>
        <line x1="232" y1="36" x2="232" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
        <line x1="232" y1="144" x2="388" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
        <line x1="270" y1="38" x2="270" y2="144" stroke="var(--border-hairline)" stroke-width="1" stroke-dasharray="3 2" />
        <path d="${M}" fill="none" stroke="#0F5C59" stroke-width="2.2" />
        <path d="${k}" fill="none" stroke="#B45309" stroke-width="2" stroke-dasharray="4 2" />
        <text x="270" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">gangguan</text>
        <text x="352" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">setimbang baru</text>
        <text x="310" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${F}</text>
      </svg>
    `,t.querySelector('[data-role="bar-r"]').style.width=`${g}%`,t.querySelector('[data-role="bar-p"]').style.width=`${x}%`,t.querySelector('[data-role="eq-info"]').textContent=`T = ${i} K · P = ${r} atm · Reaktan ${g}% : Produk ${x}%`};t.innerHTML=`
    <div class="space-y-3">
      <p class="font-mono text-xs font-semibold text-ink">${De(n)} (ΔH = ${s} kJ/mol)</p>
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
  `;const p=t.querySelector('[data-role="temp"]'),d=t.querySelector('[data-role="press"]'),u=()=>{i=Number(p.value),l()},m=()=>{r=Number(d.value),l()};return p.addEventListener("input",u),d.addEventListener("input",m),l(),()=>{p.removeEventListener("input",u),d.removeEventListener("input",m)}}function ae(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Oe(e,t){const n=String(e.anode||"Zn"),a=String(e.cathode||"Cu"),s=Number(e.eCell??1.1),i=Number.isFinite(s)?s:1.1,r=ae(n),l=ae(a);return t.innerHTML=`
    <div class="space-y-3">
      <svg viewBox="0 0 380 180" class="w-full rounded-xl border border-hairline bg-surface">
        <rect x="30" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="240" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="65" y="40" width="22" height="95" rx="3" fill="var(--ink-secondary)" />
        <rect x="293" y="40" width="22" height="95" rx="3" fill="var(--accent-amber)" />
        <path d="M 76 40 L 76 20 L 304 20 L 304 40" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" />
        <path d="M 115 95 L 115 55 L 265 55 L 265 95" fill="none" stroke="#64748B" stroke-width="10" stroke-linecap="round" />
        <text x="190" y="15" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-primary)">e⁻ → (${i.toFixed(2)} V)</text>
        <text x="76" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Anoda (−): ${r}</text>
        <text x="304" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Katoda (+): ${l}</text>
      </svg>
      <p class="font-mono tabular-nums text-xs text-muted text-center">Oksidasi di anoda (${r}) · Reduksi di katoda (${l}) · E°sel = +${i.toFixed(2)} V</p>
    </div>
  `,()=>{}}const O=[{id:"h2o",formula:"H₂O",name:"Air",mr:18,phase:"liquid",defaultMass:18,maxMass:72,step:4.5,atomSvg:()=>`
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
      <text x="0" y="3" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#0F5C59">Glc</text>`}];function Q(e){if(e===0)return"0";const t=Math.floor(Math.log10(Math.abs(e))),n=e/Math.pow(10,t),a={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"},s=String(t).split("").map(i=>a[i]||i).join("");return`${n.toFixed(2).replace(".",",")} × 10${s}`}function Ke(e,t){const n=String(e.defaultSubstance||"co2");let a=O.find(d=>d.id===n)||O[1],s=Number.isFinite(Number(e.defaultMass))?Number(e.defaultMass):a.defaultMass;const i=()=>{const d=s/a.mr,u=d*602e21,m=d*22.4,c=Math.min(12,Math.max(1,Math.round(d*3))),b=a.phase==="gas",x=b?Math.min(82,Math.max(8,m/45*82)):0,g=Array.from({length:c},(C,w)=>{const S=w%4,h=Math.floor(w/4),B=32+S*38+h%2*8,o=30+h*32;return`<g transform="translate(${B}, ${o})" class="pk-bob" style="animation-delay:${w*.14}s">${a.atomSvg()}</g>`}).join("");t.querySelectorAll("[data-sub]").forEach(C=>{const w=C,S=w.dataset.sub===a.id;w.className=S?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const v=t.querySelector('[data-role="mol-stage"]');v.innerHTML=`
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
        <text x="210" y="120" text-anchor="middle" font-size="21" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${d.toFixed(2).replace(".",",")}</text>
        <text x="210" y="138" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">mol ${a.formula}</text>

        <!-- Arrow to Particle Chamber (top right) -->
        <path d="M 256 96 L 284 74" fill="none" stroke="var(--accent-amber)" stroke-width="2" />
        <polygon points="280,70 289,70 286,78" fill="var(--accent-amber)" />
        <rect x="290" y="28" width="118" height="92" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <svg x="268" y="24" width="160" height="104" viewBox="0 0 180 120">${g}</svg>
        <text x="349" y="134" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${Q(u)} partikel</text>

        <!-- Arrow to Volume STP cylinder (bottom right) -->
        <path d="M 256 128 L 284 164" fill="none" stroke="var(--accent-primary)" stroke-width="2" />
        <rect x="290" y="148" width="118" height="62" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        ${b?`<rect x="304" y="160" width="22" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.2" />
               <rect x="305" y="${200-x*.44}" width="20" height="${Math.min(38,x*.44)}" rx="2" fill="var(--accent-primary)" opacity="0.55" />
               <text x="366" y="176" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${m.toFixed(1).replace(".",",")} L</text>
               <text x="366" y="191" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Gas STP (0 °C)</text>`:`<text x="349" y="176" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="var(--accent-amber)">Bukan gas STP</text>
               <text x="349" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">Fasa: ${a.phase==="liquid"?"cair":"padat"}</text>`}

        <!-- Bottom formula strip -->
        <text x="14" y="192" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = m / Mr = ${s.toFixed(1).replace(".",",")} / ${a.mr} = ${d.toFixed(2).replace(".",",")} mol</text>
        <text x="14" y="208" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">1 mol = 6,02 × 10²³ partikel · Vₘ(STP) = 22,4 L/mol (khusus gas)</text>
      </svg>
    `,t.querySelector('[data-role="mol-summary"]').textContent=b?`${a.formula}: m = ${s.toFixed(1).replace(".",",")} g · n = ${d.toFixed(2).replace(".",",")} mol · ${Q(u)} molekul · V(STP) = ${m.toFixed(1).replace(".",",")} L`:`${a.formula}: m = ${s.toFixed(1).replace(".",",")} g · n = ${d.toFixed(2).replace(".",",")} mol · ${Q(u)} molekul (Vₘ 22,4 L/mol hanya untuk gas)`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih zat">
        ${O.map(d=>`<button type="button" data-sub="${d.id}">${d.formula} (${d.mr})</button>`).join("")}
      </div>
      <div data-role="mol-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Massa zat (g)</span>
        <input data-role="mass-slider" type="range" min="${a.step}" max="${a.maxMass}" step="${a.step}" value="${s}" class="flex-1 pk-range" />
      </label>
      <p data-role="mol-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const r=t.querySelector('[data-role="mass-slider"]'),l=()=>{s=Number(r.value),i()},p=d=>{const u=d.target.closest("[data-sub]");if(!(u!=null&&u.dataset.sub))return;const m=O.find(c=>c.id===u.dataset.sub);m&&(a=m,s=m.defaultMass,r.min=String(m.step),r.max=String(m.maxMass),r.step=String(m.step),r.value=String(s),i())};return r.addEventListener("input",l),t.addEventListener("click",p),i(),()=>{r.removeEventListener("input",l),t.removeEventListener("click",p)}}function _e(e){let t=.6,n=1.2;const a=()=>{const p=Math.min(t/2,n/6),d=Math.max(0,t-2*p),u=Math.max(0,n-6*p),m=2*p,c=3*p,b=c*22.4,x=Math.abs(t/2-n/6)<.01?"Stoikiometris (habis bersamaan)":t/2<n/6?"Al (pereaksi pembatas)":"HCl (pereaksi pembatas)",g=Math.min(10,Math.round(t*5)),v=Math.min(12,Math.round(n*2)),C=Math.min(9,Math.round(c*4)),w=Math.min(6,Math.round(d*5)),S=Math.min(6,Math.round(u*2)),h=(o,f,$,M,k,F=5)=>Array.from({length:o},(N,z)=>{const E=f+z%F*20,L=$+Math.floor(z/F)*20;return`<circle cx="${E}" cy="${L}" r="7" fill="${M}" /><text x="${E}" y="${L+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${k}</text>`}).join(""),B=e.querySelector('[data-role="stoich-stage"]');B.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">2 Al(s) + 6 HCl(aq) → 2 AlCl₃(aq) + 3 H₂(g)</text>

        <!-- Reactants Beaker -->
        <rect x="20" y="36" width="140" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <text x="90" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">AWAL (REAKTAN)</text>
        ${h(g,42,72,"#64748B","Al")}
        ${h(v,42,118,"#B45309","HCl",6)}
        <text x="90" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">${t.toFixed(2)} mol Al · ${n.toFixed(2)} mol HCl</text>

        <!-- Arrow -->
        <line x1="170" y1="98" x2="218" y2="98" stroke="var(--accent-primary)" stroke-width="2.5" />
        <polygon points="214,91 226,98 214,105" fill="var(--accent-primary)" />
        <text x="196" y="88" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">bereaksi</text>

        <!-- Products + Leftover Beaker -->
        <rect x="234" y="36" width="166" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" stroke-width="1.8" />
        <text x="317" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">AKHIR (PRODUK + SISA)</text>
        ${Array.from({length:C},(o,f)=>{const $=258+f%5*26,M=76+Math.floor(f/5)*18;return`<g class="pk-vapor" style="animation-delay:${f*.18}s"><circle cx="${$}" cy="${M}" r="5.5" fill="none" stroke="var(--accent-primary)" stroke-width="1.5" /><text x="${$}" y="${M+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" fill="var(--accent-primary)">H₂</text></g>`}).join("")}
        ${h(w,256,126,"#94A3B8","Al",6)}
        ${h(S,256,144,"#D97706","HCl",6)}
        <text x="317" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">${c.toFixed(2)} mol H₂ (${b.toFixed(1)} L STP)</text>

        <!-- Limiter pill -->
        <rect x="20" y="182" width="380" height="18" rx="6" fill="var(--status-ok-bg)" />
        <text x="210" y="194" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Pembatas: ${x} · AlCl₃ = ${m.toFixed(2)} mol · Sisa: ${d.toFixed(2)} Al, ${u.toFixed(2)} HCl</text>
      </svg>
    `,e.querySelector('[data-role="stoich-summary"]').textContent=`Rasio n/koef: Al = ${(t/2).toFixed(2)} · HCl = ${(n/6).toFixed(2)} → ${x}`};e.innerHTML=`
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
  `;const s=e.querySelector('[data-role="al-slider"]'),i=e.querySelector('[data-role="hcl-slider"]'),r=()=>{t=Number(s.value),a()},l=()=>{n=Number(i.value),a()};return s.addEventListener("input",r),i.addEventListener("input",l),a(),()=>{s.removeEventListener("input",r),i.removeEventListener("input",l)}}function Ue(e,t){return String(e.mode||"bridge")==="stoichiometry"?_e(t):Ke(e,t)}function Qe(e,t){let n=e.pair==="base"?"base":"acid",a=Number.isFinite(Number(e.defaultConc))?Number(e.defaultConc):.1;const s=18e-6,i=18e-6,r=()=>{const u=n==="acid",m=u?"HCl (Asam Kuat)":"NaOH (Basa Kuat)",c=u?"CH₃COOH (Asam Lemah)":"NH₃ (Basa Lemah)",b="Terionisasi 100% (α = 1)",x=u?"H₃O⁺":"Na⁺",g=u?"Cl⁻":"OH⁻",v=u?"HA":"NH₃",C=u?"H₃O⁺":"NH₄⁺",w=u?"A⁻":"OH⁻",S=u?-Math.log10(a):14+Math.log10(a),h=Math.sqrt((u?s:i)*a),B=Math.min(100,h/a*100),o=u?-Math.log10(h):14+Math.log10(h),f=(k,F)=>{if(k)return Array.from({length:10},(E,L)=>{const A=L%2===0,H=F+22+L*29%108,q=114+Math.floor(L/2)*15;return`<circle cx="${H}" cy="${q}" r="8" fill="${A?"#DC2626":"#0F5C59"}" />
            <text x="${H}" y="${q+2.5}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${A?x:g}</text>`}).join("");const N=Array.from({length:8},(E,L)=>{const A=F+24+L*33%104,H=116+Math.floor(L/2)*17;return`<rect x="${A-11}" y="${H-6.5}" width="22" height="13" rx="6.5" fill="#64748B" />
          <text x="${A}" y="${H+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${v}</text>`}).join(""),z=`
        <circle cx="${F+42}" cy="176" r="7.5" fill="#DC2626" />
        <text x="${F+42}" y="178.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${C}</text>
        <circle cx="${F+108}" cy="172" r="7.5" fill="#0F5C59" />
        <text x="${F+108}" y="174.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${w}</text>
      `;return N+z},$=(k,F)=>`
      <line x1="${k-24}" y1="42" x2="${k-24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${k+24}" y1="42" x2="${k+24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${k-24}" y1="42" x2="${k-8}" y2="42" stroke="#475569" stroke-width="2" />
      <line x1="${k+8}" y1="42" x2="${k+24}" y2="42" stroke="#475569" stroke-width="2" />
      ${F?`<circle cx="${k}" cy="38" r="17" fill="#FDE047" opacity="0.38" />`:""}
      <circle cx="${k}" cy="38" r="10" fill="${F?"#FACC15":"#CBD5E1"}" stroke="${F?"#B45309":"#64748B"}" stroke-width="1.5" />
      <text x="${k}" y="62" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="${F?"var(--accent-amber)":"var(--ink-secondary)"}">${F?"NYALA TERANG":"NYALA REDUP"}</text>
    `;t.querySelectorAll("[data-pair]").forEach(k=>{const F=k;F.className=F.dataset.pair===n?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const M=t.querySelector('[data-role="dissoc-stage"]');M.innerHTML=`
      <svg viewBox="0 0 400 232" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Strong Beaker -->
        <text x="102" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${m}</text>
        ${$(102,!0)}
        <rect x="30" y="96" width="144" height="96" rx="8" fill="${u?"#FEE2E2":"#DBEAFE"}" opacity="0.55" />
        <path d="M 28 84 L 28 188 Q 28 194 34 194 L 170 194 Q 176 194 176 188 L 176 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${f(!0,28)}
        <text x="102" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">pH = ${Math.max(0,Math.min(14,S)).toFixed(2)} · ${b}</text>

        <!-- Weak Beaker -->
        <text x="298" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${c}</text>
        ${$(298,!1)}
        <rect x="226" y="96" width="144" height="96" rx="8" fill="${u?"#FEF3C7":"#E0F2FE"}" opacity="0.55" />
        <path d="M 224 84 L 224 188 Q 224 194 230 194 L 366 194 Q 372 194 372 188 L 372 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${f(!1,224)}
        <text x="298" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">pH = ${Math.max(0,Math.min(14,o)).toFixed(2)} · α ≈ ${B.toFixed(1)}%</text>
      </svg>
    `,t.querySelector('[data-role="dissoc-info"]').textContent=`M = ${a.toFixed(2)} M · Kuat (pH ${Math.max(0,Math.min(14,S)).toFixed(2)}, ion bebas banyak) vs Lemah (pH ${Math.max(0,Math.min(14,o)).toFixed(2)}, sebagian besar tetap molekul ${v})`};t.innerHTML=`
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
  `;const l=t.querySelector('[data-role="conc-slider"]'),p=()=>{a=Number(l.value),r()},d=u=>{const m=u.target.closest("[data-pair]");((m==null?void 0:m.dataset.pair)==="acid"||(m==null?void 0:m.dataset.pair)==="base")&&(n=m.dataset.pair,r())};return l.addEventListener("input",p),t.addEventListener("click",d),r(),()=>{l.removeEventListener("input",p),t.removeEventListener("click",d)}}function Ve(e){let n=.08,a=!1;const s=()=>{const d=n,u=1-n,m=a?2:1,c=d*m/(d*m+u),b=c*23.8,x=23.8-b,g=Math.min(10,Math.max(1,Math.round(c*30))),v=Math.max(1,Math.round(x/23.8*5)),C=(h,B)=>Array.from({length:B},(o,f)=>{const $=h+f*22;return`<g class="pk-vapor" style="animation-delay:${f*.25}s">
          <line x1="${$}" y1="108" x2="${$}" y2="74" stroke="var(--accent-primary)" stroke-width="1.8" />
          <polygon points="${$-3.5},78 ${$},70 ${$+3.5},78" fill="var(--accent-primary)" />
        </g>`}).join(""),w=Array.from({length:g},(h,B)=>{const o=238+B%5*26,f=114+Math.floor(B/5)*22;return`<circle cx="${o}" cy="${f}" r="6.5" fill="var(--accent-amber)" />
        <text x="${o}" y="${f+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${a?"Na⁺":"S"}</text>`}).join(""),S=e.querySelector('[data-role="vp-stage"]');S.innerHTML=`
      <svg viewBox="0 0 400 220" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Left: Pure H2O -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PELARUT MURNI (H₂O)</text>
        <rect x="28" y="36" width="140" height="148" rx="10" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <rect x="30" y="110" width="136" height="72" rx="8" fill="#DBEAFE" opacity="0.7" />
        ${C(48,5)}
        <text x="98" y="156" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="#1E3A8A">100% molekul H₂O di permukaan</text>
        <rect x="34" y="191" width="128" height="20" rx="5" fill="var(--status-info-bg)" />
        <text x="98" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">P° = ${23.8.toFixed(1).replace(".",",")} mmHg</text>

        <!-- Right: Solution -->
        <text x="298" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">LARUTAN (${a?"NaCl, i=2":"Glukosa, i=1"})</text>
        <rect x="228" y="36" width="140" height="148" rx="10" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <rect x="230" y="110" width="136" height="72" rx="8" fill="#DBEAFE" opacity="0.7" />
        ${C(248,v)}
        ${w}
        <rect x="234" y="191" width="128" height="20" rx="5" fill="var(--status-ok-bg)" />
        <text x="298" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">P = ${x.toFixed(1).replace(".",",")} mmHg (ΔP ${b.toFixed(1).replace(".",",")})</text>
      </svg>
    `,e.querySelector('[data-role="vp-info"]').textContent=`Xt,ef = ${c.toFixed(3).replace(".",",")} · ΔP = Xt,ef × P° = ${b.toFixed(2).replace(".",",")} mmHg · Tekanan uap turun dari ${23.8} menjadi ${x.toFixed(2).replace(".",",")} mmHg`};e.innerHTML=`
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
  `;const i=e.querySelector('[data-role="xt-slider"]'),r=e.querySelector('[data-role="electrolyte-toggle"]'),l=()=>{n=Number(i.value),s()},p=()=>{a=r.checked,s()};return i.addEventListener("input",l),r.addEventListener("change",p),s(),()=>{i.removeEventListener("input",l),r.removeEventListener("change",p)}}function Ge(e){const t=[{id:"urea",label:"Urea (i = 1)",i:1,iReal:1,ions:["CO(NH₂)₂"],note:"Nonelektrolit: tidak terionisasi dalam air."},{id:"nacl",label:"NaCl (i = 2)",i:2,iReal:1.87,ions:["Na⁺","Cl⁻"],note:"Elektrolit biner (i terukur ≈ 1,87 karena ion pairing)."},{id:"cacl2",label:"CaCl₂ (i = 3)",i:3,iReal:2.6,ions:["Ca²⁺","Cl⁻","Cl⁻"],note:"Elektrolit terner (i terukur ≈ 2,60 pada 0,1 m)."}];let n=t[1],a=.5;const s=()=>{const p=a*1.86*n.i,d=a*.52*n.i,u=0-p,m=100+d,c=Math.max(10,Math.min(82,50-p*7)),b=Math.min(92,Math.max(20,48+d*14)),x=n.ions.flatMap((v,C)=>[0,1].map(w=>{const S=C*2+w,h=36+S%3*44+Math.floor(S/3)%2*14,B=78+Math.floor(S/3)*32,o=v.includes("⁻")?"#0F5C59":v.includes("⁺")?"#B45309":"#64748B";return`<circle cx="${h}" cy="${B}" r="${v.length>4?14:10}" fill="${o}" />
            <text x="${h}" y="${B+3}" text-anchor="middle" font-size="${v.length>4?5.5:7}" font-family="JetBrains Mono" font-weight="700" fill="#fff">${v}</text>`})).join("");e.querySelectorAll("[data-solute]").forEach(v=>{const C=v;C.className=C.dataset.solute===n.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted font-mono text-xs hover:text-ink"});const g=e.querySelector('[data-role="vh-stage"]');g.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Beaker -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PARTIKEL DALAM AIR (2 satuan)</text>
        <rect x="24" y="42" width="148" height="120" rx="8" fill="#E0F2FE" opacity="0.65" />
        <path d="M 22 32 L 22 158 Q 22 164 28 164 L 168 164 Q 174 164 174 158 L 174 32" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${x}
        <text x="98" y="184" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${n.ions.length*2} partikel aktif (i ideal = ${n.i})</text>

        <!-- Tf Thermometer -->
        <text x="248" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">TITIK BEKU (Tf)</text>
        <rect x="239" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="243" y="${138-c}" width="10" height="${c}" rx="5" fill="#0284C7" />
        <circle cx="248" cy="148" r="14" fill="#0284C7" />
        <text x="248" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#0284C7">${u.toFixed(2).replace(".",",")} °C</text>
        <text x="248" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTf = ${p.toFixed(2).replace(".",",")} °C</text>

        <!-- Tb Thermometer -->
        <text x="342" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">TITIK DIDIH (Tb)</text>
        <rect x="333" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="337" y="${138-b}" width="10" height="${b}" rx="5" fill="#DC2626" />
        <circle cx="342" cy="148" r="14" fill="#DC2626" />
        <text x="342" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">${m.toFixed(2).replace(".",",")} °C</text>
        <text x="342" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTb = ${d.toFixed(2).replace(".",",")} °C</text>
      </svg>
    `,e.querySelector('[data-role="vh-info"]').textContent=`m = ${a.toFixed(1).replace(".",",")} m · ${n.note}`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih zat terlarut">
        ${t.map(p=>`<button type="button" data-solute="${p.id}">${p.label}</button>`).join("")}
      </div>
      <div data-role="vh-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Molalitas (m)</span>
        <input data-role="m-slider" type="range" min="0.1" max="1.0" step="0.1" value="${a}" class="flex-1 pk-range" />
      </label>
      <p data-role="vh-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const i=e.querySelector('[data-role="m-slider"]'),r=()=>{a=Number(i.value),s()},l=p=>{const d=p.target.closest("[data-solute]");if(!(d!=null&&d.dataset.solute))return;const u=t.find(m=>m.id===d.dataset.solute);u&&(n=u,s())};return i.addEventListener("input",r),e.addEventListener("click",l),s(),()=>{i.removeEventListener("input",r),e.removeEventListener("click",l)}}function Ze(e){const t=[{id:"hypo",label:"Hipotonik (Air Murni)",leftH:76,rightH:48,arrowDir:"in",cellRx:26,cellRy:22,cellTitle:"Sel Membengkak",cellDesc:"Air masuk → risiko pecah (hemolisis)"},{id:"iso",label:"Isotonik (NaCl 0,9%)",leftH:62,rightH:62,arrowDir:"eq",cellRx:20,cellRy:13,cellTitle:"Sel Normal (Bikonkaf)",cellDesc:"Laju air masuk = air keluar (stabil)"},{id:"hyper",label:"Hipertonik (Air Garam Pekat)",leftH:44,rightH:82,arrowDir:"out",cellRx:14,cellRy:9,cellTitle:"Sel Mengerut",cellDesc:"Air keluar → dehidrasi sel (plasmolisis)"}];let n=t[1];const a=()=>{e.querySelectorAll("[data-tonicity]").forEach(p=>{const d=p;d.className=d.dataset.tonicity===n.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const i=128-n.leftH,r=128-n.rightH,l=e.querySelector('[data-role="osm-stage"]');l.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- U-Tube -->
        <text x="122" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PIPA U &amp; MEMBRAN SEMIPERMEABEL</text>
        <path d="M 52 34 L 52 128 Q 52 162 122 162 Q 192 162 192 128 L 192 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <path d="M 88 34 L 88 122 Q 88 134 122 134 Q 156 134 156 122 L 156 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <!-- Liquid Left -->
        <rect x="54" y="${i}" width="32" height="${128-i}" fill="#93C5FD" opacity="0.8" />
        <!-- Liquid Right -->
        <rect x="158" y="${r}" width="32" height="${128-r}" fill="#60A5FA" opacity="0.8" />
        <!-- Bottom connector liquid -->
        <path d="M 54 128 Q 54 160 122 160 Q 190 160 190 128 L 156 128 Q 156 136 122 136 Q 88 136 88 128 Z" fill="#93C5FD" opacity="0.7" />
        <!-- Membrane dashed line -->
        <line x1="122" y1="134" x2="122" y2="162" stroke="#B45309" stroke-width="3" stroke-dasharray="4 3" />
        <text x="122" y="176" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="#B45309">Membran</text>
        <!-- Water flow arrow -->
        <text x="122" y="151" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#1E3A8A">${n.arrowDir==="in"?"←":n.arrowDir==="out"?"→":"⇌"}</text>
        <!-- Solute dots on right -->
        <circle cx="168" cy="${r+14}" r="4.5" fill="#B45309" />
        <circle cx="180" cy="${r+28}" r="4.5" fill="#B45309" />
        <circle cx="168" cy="${r+42}" r="4.5" fill="#B45309" />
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
        ${t.map(i=>`<button type="button" data-tonicity="${i.id}">${i.label}</button>`).join("")}
      </div>
      <div data-role="osm-stage"></div>
    </div>
  `;const s=i=>{const r=i.target.closest("[data-tonicity]");if(!(r!=null&&r.dataset.tonicity))return;const l=t.find(p=>p.id===r.dataset.tonicity);l&&(n=l,a())};return e.addEventListener("click",s),a(),()=>e.removeEventListener("click",s)}function Xe(e,t){const n=String(e.mode||"vapor-pressure");return n==="vant-hoff"?Ge(t):n==="osmosis"?Ze(t):Ve(t)}const Ye={phenomenonFigure:Ee,particleScene:Be,atomOrbitalDiagram:Ne,moleculeVseprView:ze,energyProfileChart:qe,phTitrationPlot:Je,reactionEquilibriumSim:Re,electrochemCell:Oe,molBridgeSim:Ue,acidBaseDissociationSim:Qe,colligativeSim:Xe};function ne(e,t){const n=Ye[e.tipe];if(!n)return t.textContent=e.caption||"Visual tidak tersedia.",()=>{};const a=document.createElement("div");a.className="space-y-2";const s=document.createElement("div"),i=document.createElement("p");return i.className="text-xs text-muted leading-relaxed",i.textContent=e.caption,a.append(s,i),t.replaceChildren(a),n(e.config||{},s)}const K=["Fenomena","Konsep","Contoh Soal","Praktikum & LKPD","Latihan Mandiri","Evaluasi & Kirim"],We="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function y(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function et(e,t){let n=0,a=0,s=null;const i=`pk_quiz_draft_${e.id}`,r=e.evaluasi.map(()=>null);let l=null;t.innerHTML=`
    <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div class="min-w-0">
          <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Katalog</a>
          <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${y(e.meta.judul)}</h1>
        </div>
        <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
      </div>
      <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto" aria-label="Tahapan pembelajaran">
        ${K.map((o,f)=>`
          <button type="button" data-stage-btn="${f}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
            <span class="font-mono tabular-nums mr-1.5">0${f+1}</span>${y(o)}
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
  `;const p=t.querySelector('[data-stage-panel="0"]');p.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono tabular-nums text-xs uppercase tracking-wider text-accent">Kelas ${y(e.meta.kelas)} &middot; Fase ${y(e.meta.fase)} &middot; ${e.meta.estimasiMenit} menit</p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${y(e.fenomena.pertanyaanPemantik)}</h2>
        ${e.fenomena.narasi.map(o=>`<p class="text-[15px] leading-relaxed text-ink/90">${y(o)}</p>`).join("")}
        ${e.fenomena.integrasiIslam?`<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${y(e.fenomena.integrasiIslam.arab)}</p>
                <p class="text-xs italic text-muted">${y(e.fenomena.integrasiIslam.arti)} (${y(e.fenomena.integrasiIslam.sumber)})</p>
              </blockquote>`:""}
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
  `;const d=p.querySelector('[data-role="phenomenon-slot"]');ne({tipe:"phenomenonFigure",config:e.fenomena.gambar,caption:e.fenomena.gambar.caption},d);const u=t.querySelector('[data-stage-panel="1"]'),m=()=>{var $;s&&(s(),s=null);const o=e.langkahKonsep[a];if(!o){u.innerHTML='<p class="text-sm text-muted">Belum ada langkah konsep untuk materi ini.</p>';return}u.innerHTML=`
      <div class="mb-4 flex items-center justify-between gap-2">
        <p class="font-mono tabular-nums text-xs text-muted">Langkah Konsep ${a+1} / ${e.langkahKonsep.length}</p>
        <div class="flex gap-1.5">
          ${e.langkahKonsep.map((M,k)=>`<button type="button" data-concept-btn="${k}" class="w-7 h-7 rounded border text-xs font-mono tabular-nums ${k===a?"bg-accent text-white border-accent":"border-hairline bg-surface text-muted"}">${k+1}</button>`).join("")}
        </div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-5 space-y-4 order-2 lg:order-1">
          <h2 class="font-serif text-2xl font-bold leading-snug">${y(o.judul)}</h2>
          ${o.paragraf.map(M=>`<p class="text-[15px] leading-relaxed text-ink/90">${y(M)}</p>`).join("")}
          ${($=o.poinKunci)!=null&&$.length?`<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${o.poinKunci.map(M=>`<li>${y(M)}</li>`).join("")}</ul>`:""}
          ${o.miskonsepsi?`<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
                  <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
                  <p class="text-xs text-muted line-through">${y(o.miskonsepsi.salah)}</p>
                  <p class="text-sm font-semibold text-ink">${y(o.miskonsepsi.benar)}</p>
                  <p class="text-xs text-muted">${y(o.miskonsepsi.alasan)}</p>
                </div>`:""}
          ${o.cekPaham?`<div class="pt-3 border-t border-hairline text-xs space-y-1">
                  <p class="font-semibold text-ink">Cek Pikiran: ${y(o.cekPaham.pertanyaan)}</p>
                  <p class="text-muted">${y(o.cekPaham.petunjuk)}</p>
                </div>`:""}
        </div>
        <div class="lg:col-span-7 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>
      </div>
    `;const f=u.querySelector('[data-role="concept-visual"]');s=ne(o.visual,f)};m();const c=t.querySelector('[data-stage-panel="2"]');c.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap. Buka tiap tahap setelah Anda mencoba menalar terlebih dahulu.</p>
    </div>
    ${e.contohSoal.map((o,f)=>`
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <p class="font-mono tabular-nums text-xs text-accent">Contoh ${f+1} &middot; ${y(o.judul)}</p>
        <p class="text-[15px] leading-relaxed font-medium">${y(o.soal)}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2 text-sm">
            <p><strong class="text-ink">Diketahui:</strong> ${o.diketahui.map(y).join("; ")}</p>
            <p><strong class="text-ink">Strategi:</strong> ${y(o.strategi)}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs">${o.langkahPenyelesaian.map($=>`<li>${y($)}</li>`).join("")}</ol>
            <p class="pt-2 font-semibold text-accent font-mono">Jawaban Akhir: ${y(o.jawabanAkhir)}</p>
          </div>
        </details>
      </article>`).join("")}
  `;const b=e.praktikum.labFile?ie(e.praktikum.labFile):null,x=t.querySelector('[data-stage-panel="3"]');x.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
      <p class="text-sm text-muted">${y(e.praktikum.petunjuk)}</p>
    </div>
    ${b?`<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="font-semibold text-sm">${y(e.praktikum.judulLab||"Laboratorium Virtual Terkait")}</p>
              <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
            </div>
            <div class="flex gap-2">
              <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
              <a data-role="lab-link" href="${y(b)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
            </div>
            <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
              <iframe data-role="inline-lab-frame" title="${y(e.praktikum.judulLab||"Simulasi Laboratorium Virtual")}" sandbox="${We}" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
            </div>
          </div>`:""}
    <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
      <table class="w-full text-left text-xs">
        <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
          <tr>${e.praktikum.tabelLkpd.kolom.map(o=>`<th class="p-3">${y(o)}</th>`).join("")}</tr>
        </thead>
        <tbody class="divide-y divide-hairline">
          ${e.praktikum.tabelLkpd.baris.map((o,f)=>`
            <tr>
              <td class="p-3 font-medium text-ink">${y(o.label)}${o.sublabel?`<div class="text-[11px] text-muted">${y(o.sublabel)}</div>`:""}</td>
              ${Array.from({length:o.jumlahInput},($,M)=>`<td class="p-2"><input type="text" id="lkpd-obs-r${f+1}-c${M+1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join("")}
            </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <div class="space-y-4">
      ${e.praktikum.esaiAnalisis.map(o=>`
        <div class="space-y-1.5">
          <label for="${y(o.id)}" class="block text-sm font-semibold">${y(o.pertanyaan)}</label>
          <textarea id="${y(o.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${y(o.placeholder)}"></textarea>
        </div>`).join("")}
    </div>
  `;const g=t.querySelector('[data-stage-panel="4"]');g.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Latihan Soal Mandiri</h2>
      <p class="text-sm text-muted">Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.</p>
    </div>
    ${e.latihanMandiri.map((o,f)=>`
      <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
        <div class="flex items-center justify-between text-xs">
          <span class="font-mono tabular-nums text-accent font-semibold">Latihan ${f+1}</span>
          <span class="text-muted">${y(o.kategori)}</span>
        </div>
        <label for="${y(o.id)}" class="block text-[15px] leading-relaxed">${y(o.soal)}</label>
        <textarea id="${y(o.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan langkah penyelesaian dan alasan ilmiah Anda..."></textarea>
      </div>`).join("")}
  `;const v=t.querySelector('[data-stage-panel="5"]');v.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-serif text-2xl font-bold">Evaluasi &amp; Pengumpulan Final</h2>
        <p class="text-sm text-muted">Kunci jawaban dan skor tidak ditampilkan saat pengerjaan.</p>
      </div>
      <span data-role="quiz-progress" class="font-mono tabular-nums text-xs px-3 py-1.5 rounded-full bg-subtle border border-hairline">Terjawab: 0 / ${e.evaluasi.length}</span>
    </div>
    <div class="space-y-4">
      ${e.evaluasi.map((o,f)=>`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <p class="text-[15px] font-medium"><span class="font-mono tabular-nums text-accent mr-2">${f+1}.</span>${y(o.q)}</p>
          <div class="grid grid-cols-1 gap-2">
            ${o.options.map(($,M)=>`
              <button type="button" data-quiz-opt="${f}-${M}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65+M)}.</span>${y($)}
              </button>`).join("")}
          </div>
        </div>`).join("")}
    </div>
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${e.refleksi.map(o=>`
        <div class="space-y-1">
          <label for="${y(o.id)}" class="block text-sm font-medium">${y(o.pertanyaan)}</label>
          <textarea id="${y(o.id)}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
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
  `;const C=()=>{e.evaluasi.forEach(($,M)=>{const k=r[M];t.querySelectorAll(`[data-quiz-opt^="${M}-"]`).forEach(F=>{const N=F,z=k!==null&&N.dataset.quizOpt===`${M}-${k}`;N.className=z?"text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold":"text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent"})});const o=r.filter($=>$!==null).length,f=t.querySelector('[data-role="quiz-progress"]');f&&(f.textContent=`Terjawab: ${o} / ${e.evaluasi.length}`)},w=()=>{try{localStorage.setItem(i,JSON.stringify(r))}catch{}},S=()=>{try{const o=localStorage.getItem(i);if(!o)return;const f=JSON.parse(o);if(!Array.isArray(f))return;e.evaluasi.forEach(($,M)=>{const k=f[M];typeof k=="number"&&Number.isInteger(k)&&k>=0&&k<$.options.length&&(r[M]=k)})}catch{}},h=()=>{try{localStorage.removeItem(i)}catch{}};ve(e.id),S(),C();const B=()=>{t.querySelectorAll("[data-stage-panel]").forEach(($,M)=>{$.classList.toggle("hidden",M!==n)}),t.querySelectorAll("[data-stage-btn]").forEach(($,M)=>{$.className=M===n?"shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),t.querySelector('[data-role="stage-indicator"]').textContent=`Tahap ${n+1} / ${K.length}`;const o=t.querySelector('[data-nav="prev"]'),f=t.querySelector('[data-nav="next"]');o&&(o.disabled=n===0),f&&(f.disabled=n===K.length-1)};t.addEventListener("input",()=>ye(e.id)),t.addEventListener("click",async o=>{const f=o.target,$=f.closest("[data-stage-btn]");if($){n=Number($.dataset.stageBtn),B();return}const M=f.closest("[data-concept-btn]");if(M){a=Number(M.dataset.conceptBtn),m();return}const k=f.closest("[data-nav]");if(k){k.dataset.nav==="prev"&&n>0&&n--,k.dataset.nav==="next"&&n<K.length-1&&n++,B();return}if(f.closest('[data-role="toggle-lab"]')&&b){const E=t.querySelector('[data-role="inline-lab-wrap"]'),L=t.querySelector('[data-role="inline-lab-frame"]'),A=E.classList.contains("hidden");E.classList.toggle("hidden",!A),A&&!L.src&&(L.src=b);return}const F=f.closest("[data-quiz-opt]");if(F){const[E,L]=String(F.dataset.quizOpt).split("-").map(Number);r[E]=L,w(),C();return}if(f.closest("#theme-toggle")){const E=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",E?"dark":"light")}catch{}return}const N=f.closest("#pk-check");if(N){if(N.disabled)return;const E=t.querySelector("#portal-submission-status"),L=t.querySelector("#pk-class-code").value.trim(),A=t.querySelector("#pk-student-name").value.trim(),H=t.querySelector('[data-role="verified-fields"]'),q=t.querySelector("#btn-submit-db");if(!L||!A){l=null,H==null||H.classList.add("hidden"),q.disabled=!0,E.textContent="Isi kode kelas dan nama lengkap terlebih dahulu.";return}N.disabled=!0,E.textContent="Memeriksa kode kelas dan nama...";try{const T=await we(e.id,L,A);if(!T.success)throw new Error(String(T.message||"Verifikasi gagal."));const Y=T.due?new Date(String(T.due)).getTime():NaN,oe=Number.isFinite(Y)&&Date.now()>Y&&!T.allowLate;if(!T.stored&&(T.open===!1||oe)){l=null,H==null||H.classList.add("hidden"),q.disabled=!0,E.textContent="Pengumpulan ditutup atau tenggat telah berakhir. Hubungi guru.";return}l={assignmentId:String(T.assignmentId||""),classCode:L.toUpperCase(),studentAccessCode:String(T.studentAccessCode||L.toUpperCase()),name:String(T.name||A),className:String(T.className||""),nis:String(T.nis||""),revision:Number(T.revision||0)},t.querySelector("#student-name").value=l.name,t.querySelector("#student-class").value=l.className,t.querySelector("#student-nis").value=l.nis,H==null||H.classList.remove("hidden"),q.disabled=!!T.stored,E.textContent=T.stored?`Jawaban atas nama ${l.name} sudah final (${T.submissionId}).`:`Terverifikasi: ${l.name} (${l.className}). Siap mengumpulkan.`}catch(T){l=null,H==null||H.classList.add("hidden"),q.disabled=!0,E.textContent=T instanceof Error?T.message:"Verifikasi gagal."}finally{N.disabled=!1}return}const z=f.closest("#btn-submit-db");if(z&&l&&!z.disabled){const E=t.querySelector("#portal-submission-status");z.disabled=!0;try{const L=$e(e.id,e.meta.judul,r,e.evaluasi,l),A=`${l.assignmentId}|${l.name.toLowerCase()}|${l.studentAccessCode}|${l.revision}`,H={...L,assignmentId:l.assignmentId,classCode:l.classCode,studentName:l.name,studentAccessCode:l.studentAccessCode,assignmentRevision:l.revision,submissionId:await ee(A),receiptToken:await ee("receipt|"+A),submittedAt:new Date().toISOString()};E.textContent="Mengirim jawaban final...";const q=await Se(H);if(!q.success||!q.stored)throw new Error(q.message||"Server menolak kiriman.");ke(e.id),h(),E.textContent=`Tersimpan dan dikunci. Bukti: ${q.submissionId}`}catch(L){z.disabled=!1,E.textContent=L instanceof Error?L.message:"Pengiriman gagal."}}}),B()}const tt="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function P(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function re(e,t){e.innerHTML=`
    <div class="max-w-2xl mx-auto p-10 space-y-3">
      <h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1>
      <p class="text-sm text-muted">${P(t)}</p>
      <a href="./index.html" class="inline-block px-4 py-2 rounded-lg bg-accent text-white text-sm">Kembali ke Alur Belajar</a>
    </div>
  `}async function se(e,t,n){var a;try{const[s,i]=await Promise.all([de(),ue()]);if(!s.length)return;const r=(i==null?void 0:i.hidden)||{},l=Array.isArray(i==null?void 0:i.learningOrder)&&i.learningOrder.length>0?new Set(i.learningOrder):null,p=s.filter(w=>!(r[w.id]||w.mediaId&&r[w.mediaId]||l&&!l.has(w.id)&&!(w.mediaId&&l.has(w.mediaId)))),d=me(p,i),{current:u,prev:m,next:c}=pe(d,e);if(!u)return;const b=P(u.chapter.name.split(":")[0]||u.chapter.name),x=`${P(u.gradeLabel)} · ${b} · Materi ${u.stepInChapter} dari ${u.totalInChapter}`;if(t==="json"){const w=n.querySelector("header > div");if(w){const h=document.createElement("p");h.dataset.role="curriculum-breadcrumb",h.className="font-mono tabular-nums text-[11px] text-muted truncate mt-0.5",h.textContent=x,(a=w.querySelector(".min-w-0"))==null||a.appendChild(h)}const S=n.querySelector("main");if(S){const h=document.createElement("nav");h.dataset.role="adjacent-materials",h.setAttribute("aria-label","Navigasi urutan materi"),h.className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch",h.innerHTML=`
          ${m?`<a href="${P(D(m))}" class="p-3.5 rounded-xl border border-hairline bg-surface hover:border-accent transition-colors text-left space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">← Materi Sebelumnya</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${P(m.title??"")}</span>
                 </a>`:'<div class="hidden sm:block"></div>'}
          <a href="./index.html" class="px-4 py-3 rounded-xl border border-hairline bg-subtle/60 hover:border-accent transition-colors flex items-center justify-center text-xs font-mono font-semibold text-accent">
            Lihat Alur Belajar
          </a>
          ${c?`<a href="${P(D(c))}" class="p-3.5 rounded-xl border border-accent/40 bg-surface hover:border-accent transition-colors text-left sm:text-right space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-accent">Materi Selanjutnya →</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${P(c.title??"")}</span>
                 </a>`:`<div class="p-3.5 rounded-xl border border-hairline bg-subtle/40 text-left sm:text-right flex flex-col justify-center">
                   <span class="font-mono text-[10px] uppercase tracking-wider text-muted">Akhir Jalur</span>
                   <span class="text-xs text-muted">Semua materi berurutan selesai.</span>
                 </div>`}
        `,S.appendChild(h)}return}const g=n.querySelector('[data-role="legacy-breadcrumb"]');g&&(g.textContent=x);const v=document.createElement("div");v.dataset.role="adjacent-materials",v.className="border-t border-hairline bg-surface px-4 py-2 flex items-center justify-between gap-3 text-xs",v.innerHTML=`
      ${m?`<a href="${P(D(m))}" class="text-muted hover:text-accent truncate max-w-[40%]">← ${P(m.title??"")}</a>`:'<span class="text-muted">Awal Alur</span>'}
      <a href="./index.html" class="font-mono text-accent font-semibold shrink-0">Alur Belajar</a>
      ${c?`<a href="${P(D(c))}" class="text-accent font-medium hover:underline truncate max-w-[40%]">${P(c.title??"")} →</a>`:'<span class="text-muted">Akhir Alur</span>'}
    `,n.appendChild(v);const C=n.querySelector("#legacy-frame");C&&(C.className="w-full h-[calc(100vh-84px)] border-0 bg-white")}catch{}}try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}const J=document.getElementById("reader-app"),X=new URLSearchParams(window.location.search),V=X.get("id")||"",at=X.get("file")||"",nt=X.get("title")||"";J.innerHTML='<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>';ce({id:V,file:at,title:nt}).then(e=>{if(!e.success){re(J,e.message);return}if(e.format==="json"){document.title=`${e.content.meta.judul} · PortalKimia`,et(e.content,J),se({id:V,mediaId:e.content.id,title:e.content.meta.judul},"json",J);return}document.title=`${e.title} · PortalKimia (Edisi Klasik)`,J.innerHTML=`
      <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-3 min-w-0">
          <a href="./index.html" class="text-accent font-medium hover:underline shrink-0">← Alur Belajar</a>
          <span data-role="legacy-breadcrumb" class="font-mono text-[11px] text-muted truncate"></span>
        </div>
        <span class="font-mono text-muted shrink-0">Mode Edisi Klasik</span>
      </div>
      <iframe id="legacy-frame" sandbox="${tt}" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
    `;const t=document.getElementById("legacy-frame");t.srcdoc=fe(e.html),se({id:V,title:e.title},"legacy",J)}).catch(e=>{re(J,e instanceof Error?e.message:"Terjadi kesalahan saat memuat materi.")});
