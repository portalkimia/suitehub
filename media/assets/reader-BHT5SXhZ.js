import{L as He,G as Ie,b as Ct,a as Mt,f as At}from"./gasApi-NPt8lCli.js";import{b as Bt,f as St,a as ye}from"./curriculum-DJbpXRiF.js";const Et=/(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;function yt(t){const e=String(t||"").trim();if(!e||/^javascript:/i.test(e)||/^data:/i.test(e))return null;const a=e.match(Et);if(a&&a[1])return He+a[1];const n=e.replace(new RegExp(`^(${Ht(He)})+`,"i"),"").replace(/^\.?\//,"");return/^https?:\/\//i.test(n)?n:/^[A-Za-z0-9_-]+\.html$/i.test(n)?He+n:null}function Lt(t){return String(t||"").replace(/href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,(e,a,n)=>{const o=yt(n);return o?`href=${a}${o}${a}`:e})}function Ht(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const Ke="pk_draft_fields_",wt=2e4,Nt=12e3;function jt(){const t=new Uint8Array(24);return crypto.getRandomValues(t),Array.from(t,e=>e.toString(16).padStart(2,"0")).join("")}function ne(t){const e=document.getElementById(t);return((e==null?void 0:e.value)||"").trim()}function we(t){const e=document.createElement("div");return e.innerHTML=String(t||""),(e.textContent||"").trim()}function Tt(t){try{const e={};document.querySelectorAll("input[id], textarea[id], select[id]").forEach(a=>{const n=a;/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(n.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(n.id)||n.value&&(e[n.id]=n.value)}),localStorage.setItem(Ke+t,JSON.stringify(e))}catch{}}function Ot(t){try{const e=localStorage.getItem(Ke+t);if(!e)return;const a=JSON.parse(e);Object.entries(a).forEach(([n,o])=>{const l=document.getElementById(n);l&&!l.value&&typeof o=="string"&&(l.value=o)})}catch{}}function Pt(t){try{localStorage.removeItem(Ke+t)}catch{}}function zt(t,e,a,n,o,l){const r={nama:ne("student-name")||ne("pk-student-name")||(o==null?void 0:o.name)||"",kelas:ne("student-class")||(o==null?void 0:o.className)||ne("pk-class-code")||"",nis:ne("student-nis")||ne("student-no")||(o==null?void 0:o.nis)||"",tanggal:ne("student-date")};if(!r.nama||!r.kelas)throw new Error("Isi nama lengkap dan kelas sebelum mengirim.");const s={kuis:[],esai:{},lks:{},refleksi:{},isianLain:{}};let i=0;n.forEach((p,m)=>{const f=a[m]??null,x=f!==null&&f===p.answer;x&&i++,s.kuis.push({nomor:m+1,pertanyaan:we(p.q),pilihan:f,jawaban:f===null?"":we(p.options[f]||""),benar:x})}),document.querySelectorAll("input[id], textarea[id], select[id]").forEach(p=>{const m=p;if(/^(password|file|hidden|button|submit|reset)$/i.test(m.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(m.id))return;const f=m.id.replace(/^mob-/,""),x=/^(checkbox|radio)$/.test(m.type)?m.checked?m.value:"":m.value,h=/essay|esai/i.test(f)?s.esai:/^(obs-|lks-|lkpd-)/.test(f)?s.lks:/reflec|refleksi|^ref-/.test(f)?s.refleksi:s.isianLain;(!(f in h)||x!=="")&&(h[f]=x)});const d=new Map((l||[]).map(p=>[p.id,p]));document.querySelectorAll("[data-calc-group]").forEach(p=>{const m=p.getAttribute("data-calc-group")||"";if(!m)return;const f=ne(`${m}-diketahui`),x=ne(`${m}-rumus`),h=ne(`${m}-hasil`),y=d.has(m)?`Soal: ${we(d.get(m).soal)}
`:"";f||x||h?s.esai[m]=[`${y}Diketahui: ${f||"-"}`,`Rumus/Konsep: ${x||"-"}`,`Hasil Akhir: ${h||"-"}`].join(`
`):y?s.esai[m]=`${y}Diketahui: -
Rumus/Konsep: -
Hasil Akhir: -`:m in s.esai||(s.esai[m]=""),d.has(m)&&(delete s.isianLain[`${m}-diketahui`],delete s.isianLain[`${m}-rumus`],delete s.isianLain[`${m}-hasil`])}),Array.isArray(l)&&l.length>0&&l.forEach(p=>{if(document.querySelector(`[data-calc-group="${p.id}"]`))return;const m=ne(p.id);s.esai[p.id]=`Soal: ${we(p.soal)}
Jawaban: ${m||"-"}`,delete s.isianLain[p.id]});const c=n.length?Math.round(i/n.length*100):0,u=[e,`${r.nama} | ${r.kelas}`,`Nilai kuis: ${c}`,...["esai","lks","isianLain","refleksi"].map(p=>`${p.toUpperCase()}
`+Object.entries(s[p]).map(([m,f])=>`${m}: ${f}`).join(`
`))].join(`

`);return{schemaVersion:3,mediaVersion:"submission-v3-final",mediaId:t,materi:e,siswa:r,nilai:{skorKuis:c,benar:i,total:n.length},jawaban:s,laporanTeks:u}}async function ct(t){const e=new TextEncoder().encode(t),a=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(a),n=>n.toString(16).padStart(2,"0")).join("").slice(0,48)}async function Dt(t,e,a){const n=e.trim().toUpperCase(),o=await fetch(Ie,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(wt),body:JSON.stringify({action:"studentAccess",mediaId:t,classCode:n,studentAccessCode:n,studentName:a})});if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.json()}function It(t,e){return new Promise((a,n)=>{const o="pkReceipt_"+jt(),l=window,r=document.createElement("script"),s=()=>{clearTimeout(i),r.remove(),delete l[o]},i=setTimeout(()=>{s(),n(new Error("Konfirmasi server belum diterima."))},Nt);l[o]=d=>{s(),a(d)},r.onerror=()=>{s(),n(new Error("Konfirmasi server belum dapat diakses."))},r.src=`${Ie}?action=submissionStatus&submissionId=${encodeURIComponent(t)}&receiptToken=${encodeURIComponent(e)}&callback=${o}`,document.head.appendChild(r)})}async function Kt(t){let e;try{e=await fetch(Ie,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(wt),body:JSON.stringify(t)})}catch(a){try{const n=await It(t.submissionId,t.receiptToken);if((n==null?void 0:n.success)===!0&&n.stored===!0&&n.submissionId===t.submissionId)return{success:!0,stored:!0,submissionId:n.submissionId}}catch{}throw a}if(!e.ok)throw new Error(`HTTP ${e.status}`);return e.json()}function me(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Rt(t){const e=t.trim();return e&&(/^(https?:\/\/|data:image\/|\.{0,2}\/)/i.test(e)||!/^[a-z][a-z0-9+.-]*:/i.test(e))?me(e):""}function ut(t){const e=Number(t);return Number.isFinite(e)?Math.min(100,Math.max(0,e)):50}function qt(t,e){const a=Rt(String(t.src||"")),n=String(t.alt||"Ilustrasi fenomena kimia"),o=me(n),l=t.credit?String(t.credit):"",r=Array.isArray(t.hotspots)?t.hotspots:[];e.innerHTML=`
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${a}" alt="${o}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${r.map((d,c)=>`
          <button type="button" data-hotspot="${me(String(d.id))}"
            style="left:${ut(d.x)}%;top:${ut(d.y)}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${me(String(d.label))}">${c+1}</button>`).join("")}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${r.length?`Klik nomor 1–${r.length} pada gambar untuk melihat penjelasan molekulernya.`:o}
      </div>
      ${l?`<p class="text-[11px] font-mono text-muted">${me(l)}</p>`:""}
    </div>
  `;const s=e.querySelector('[data-role="hotspot-panel"]'),i=d=>{const c=d.target.closest("button[data-hotspot]");if(!c)return;const u=r.find(p=>String(p.id)===c.dataset.hotspot);u&&(s.innerHTML=`<strong class="text-ink font-semibold">${me(String(u.label))}:</strong> ${me(String(u.penjelasan))}`)};return e.addEventListener("click",i),()=>e.removeEventListener("click",i)}function Ne(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Jt(t,e){const a=String(t.labelSolvent||"Pelarut (H₂O)"),n=String(t.labelSolute||"Zat Terlarut"),o=Number(t.maxSolute??24),l=Number.isFinite(o)&&o>=0?Math.round(o):24,r=Number(t.defaultSolute??8);let s=Number.isFinite(r)?Math.min(l,Math.max(0,Math.round(r))):0,i=!1;const d=()=>{const f=[];for(let v=0;v<16;v++){const g=32+v*59%336,k=28+v*41%144,w=v%2===0?"pk-drift-a":"pk-drift-b",C=(v%5*.35).toFixed(2);f.push(`<g class="${w}" style="animation-delay:${C}s">
        <circle cx="${g}" cy="${k}" r="9.5" fill="#0284C7" opacity="0.22" stroke="#0369A1" stroke-width="1.2" />
        <text x="${g}" y="${k+3}" font-size="6.8" font-weight="700" text-anchor="middle" fill="#0369A1" font-family="ui-monospace, monospace">H₂O</text>
      </g>`)}for(let v=0;v<s;v++){const g=34+(v*67+21)%332,k=30+(v*47+15)%140,w=v%2===0?"pk-drift-b":"pk-drift-a",C=(v%4*.4).toFixed(2);f.push(`<g class="${w}" style="animation-delay:${C}s">
        <circle cx="${g}" cy="${k}" r="10.5" fill="#0F5C59" stroke="#0B3E3C" stroke-width="1.4" />
        <text x="${g}" y="${k+3}" font-size="6.8" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Zat</text>
      </g>`)}const x=e.querySelector('[data-role="scene"]'),h=e.querySelector('[data-role="readout"]'),y=e.querySelector('[data-role="scene-wrap"]');y&&(y.className=i?"pk-anim-paused":""),x.innerHTML=f.join(""),h.textContent=`Jumlah ${n}: ${s} partikel · Rasio terhadap ${a}: ${(s/16).toFixed(2)}`};e.innerHTML=`
    <div class="space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] font-semibold uppercase tracking-wide text-accent">Simulasi Gerak Partikel Larutan</span>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">Jeda Animasi</button>
      </div>
      <div data-role="scene-wrap">
        <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface" role="img" aria-label="Animasi gerak partikel pelarut dan zat terlarut"></svg>
      </div>
      <div class="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
        <span class="inline-flex items-center gap-1.5"><span class="inline-block w-3 h-3 rounded-full bg-sky-500/30 border border-sky-700"></span>${Ne(a)}</span>
        <span class="inline-flex items-center gap-1.5"><span class="inline-block w-3 h-3 rounded-full bg-accent border border-teal-900"></span>${Ne(n)}</span>
      </div>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${Ne(n)}</label>
        <input type="range" min="0" max="${l}" value="${s}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const c=e.querySelector('input[type="range"]'),u=e.querySelector('button[data-action="toggle-anim"]'),p=()=>{s=Number(c.value),d()},m=()=>{i=!i,u.textContent=i?"Putar Animasi":"Jeda Animasi",d()};return c.addEventListener("input",p),u.addEventListener("click",m),d(),()=>{c.removeEventListener("input",p),u.removeEventListener("click",m)}}const $e=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"],Qt=["K","L","M","N"],Ut=[{z:3,sym:"Li"},{z:11,sym:"Na"},{z:15,sym:"P"},{z:17,sym:"Cl"},{z:19,sym:"K"},{z:20,sym:"Ca"}],Gt={3:{color:"#DC2626",label:"Merah karmin",wavelength:"~671 nm",spectrumPct:86},5:{color:"#16A34A",label:"Hijau terang",wavelength:"~546 nm",spectrumPct:48},11:{color:"#EAB308",label:"Kuning keemasan",wavelength:"~589 nm",spectrumPct:62},19:{color:"#7C3AED",label:"Ungu pucat",wavelength:"~404 / 766 nm",spectrumPct:14},20:{color:"#EA580C",label:"Merah bata",wavelength:"~622 nm",spectrumPct:74}};function Vt(t){const e=[2,8,8,2],a=[];let n=t;for(let o=0;o<e.length&&n>0;o++){const l=Math.min(n,e[o]);a.push(l),n-=l}return a}function _t(t,e){const a=Number(t.defaultZ??11);let n=Number.isFinite(a)?Math.min(20,Math.max(1,Math.round(a))):11;const o=!!t.showFlameTest,l=t.showExcitation!==!1;let r=!1,s=null;const i=()=>{const p=Vt(n),m=e.querySelector('[data-role="bohr-svg"]'),f=p.length-1,x=Gt[n],h=p.map((g,k)=>{const w=34+k*23,C=`<text x="140" y="${130-w+10}" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">${Qt[k]}</text>`,S=k%2===0?"pk-orbit":"pk-orbit-rev",A=Array.from({length:g},(E,B)=>{const L=2*Math.PI*B/g-Math.PI/2,q=r&&k===f&&B===0,U=q?Math.min(120,w+18):w,T=140+U*Math.cos(L),O=130+U*Math.sin(L),D=q?(x==null?void 0:x.color)||"var(--accent-amber)":"var(--accent-primary)";return`<circle cx="${T}" cy="${O}" r="${q?5.5:4.5}" fill="${D}" />`}).join("");return`<circle cx="140" cy="130" r="${w}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="${k===f?"none":"3 2"}" />${C}<g class="${S}" style="animation-duration:${14+k*7}s">${A}</g>`}).join(""),y=r?`<g class="pk-photon">
           <path d="M 162 42 Q 170 30 178 42 T 194 42 T 210 42" fill="none" stroke="${(x==null?void 0:x.color)||"#D97706"}" stroke-width="2.5" />
           <text x="190" y="24" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${(x==null?void 0:x.color)||"#D97706"}">foton h·ν</text>
         </g>`:"";m.innerHTML=`
      ${h}
      ${y}
      <circle cx="140" cy="130" r="15" fill="var(--accent-amber)" />
      <text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11.5" font-family="JetBrains Mono" font-weight="700">${$e[n]||"X"}</text>
    `,e.querySelectorAll("[data-quick-z]").forEach(g=>{const k=g;k.className=Number(k.dataset.quickZ)===n?"px-2.5 py-0.5 rounded border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-0.5 rounded border border-hairline bg-surface text-muted font-mono text-[11px] hover:text-ink"});const v=e.querySelector('[data-role="bohr-info"]');if(v.textContent=`Z = ${n} (${$e[n]||"Unsur"}) · Kulit (K,L,M,N): ${p.join(", ")} · Elektron valensi: ${p[p.length-1]}`,o){const g=e.querySelector('[data-role="flame-bar"]'),k=e.querySelector('[data-role="flame-swatch"]'),w=e.querySelector('[data-role="flame-text"]'),C=e.querySelector('[data-role="spectrum-line"]');x?(g.classList.remove("opacity-70"),k.style.backgroundColor=x.color,w.textContent=`Uji nyala ${$e[n]}: ${x.label} (${x.wavelength})`,C.style.left=`${x.spectrumPct}%`,C.style.backgroundColor=x.color,C.classList.remove("hidden")):(g.classList.add("opacity-70"),k.style.backgroundColor="var(--border-hairline)",w.textContent=`Uji nyala ${$e[n]}: Tidak memancarkan warna dominan di spektrum tampak`,C.classList.add("hidden"))}};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1" role="group" aria-label="Pilih unsur cepat">
          ${Ut.map(p=>`<button type="button" data-quick-z="${p.z}">${p.sym} (${p.z})</button>`).join("")}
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
  `;const d=e.querySelector('input[type="range"]'),c=()=>{n=Number(d.value),i()},u=p=>{const m=p.target,f=m.closest("[data-quick-z]");if(f!=null&&f.dataset.quickZ){n=Number(f.dataset.quickZ),d.value=String(n),i();return}m.closest('[data-role="excite-btn"]')&&(r=!0,i(),s&&clearTimeout(s),s=setTimeout(()=>{r=!1,i()},1150))};return d.addEventListener("input",c),e.addEventListener("click",u),i(),()=>{s&&clearTimeout(s),d.removeEventListener("input",c),e.removeEventListener("click",u)}}const je={linear:{label:"Linear (AX₂)",angle:"180°",example:"CO₂",bonds:[[70,100],[210,100]]},trigonal:{label:"Trigonal Planar (AX₃)",angle:"120°",example:"BF₃",bonds:[[140,35],[80,145],[200,145]]},tetrahedral:{label:"Tetrahedral (AX₄)",angle:"109,5°",example:"CH₄",bonds:[[140,35],[75,140],[205,140],[140,165]]},bent:{label:"Bengkok / V (AX₂E₂)",angle:"104,5°",example:"H₂O",bonds:[[85,145],[195,145]]}};function Zt(t,e){const a=String(t.defaultShape||"tetrahedral");e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(je).map(([l,r])=>`<button type="button" data-shape="${l}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${r.example}</button>`).join("")}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const n=l=>{const r=je[l]||je.tetrahedral,s=e.querySelector('[data-role="vsepr-svg"]');s.innerHTML=r.bonds.map(([i,d])=>`<line x1="140" y1="100" x2="${i}" y2="${d}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${i}" cy="${d}" r="12" fill="var(--accent-primary)" />`).join("")+'<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />',e.querySelector('[data-role="vsepr-info"]').textContent=`${r.label} · Sudut ikatan: ${r.angle} · Contoh: ${r.example}`},o=l=>{const r=l.target.closest("button[data-shape]");r!=null&&r.dataset.shape&&n(r.dataset.shape)};return e.addEventListener("click",o),n(a),()=>e.removeEventListener("click",o)}function Yt(t,e){const a=Number(t.deltaH??-57.2),n=Number.isFinite(a)?a:-57.2,o=Number(t.ea??80),l=Number.isFinite(o)?o:80,r=Number(t.eaCatalyst??45),s=Number.isFinite(r)?r:45;let i=!1;const d=()=>{const p=n<0?96:n>0?146:122,m=n<0?152:n>0?94:122,f=Math.max(22,p-l*.72),x=Math.max(30,p-s*.72),h=i?x:f,y=n<0?"Reaksi Eksoterm":n>0?"Reaksi Endoterm":"Reaksi Isotermal (ΔH = 0)",v=e.querySelector('[data-role="energy-svg"]');v.innerHTML=`
      <!-- Axes -->
      <line x1="40" y1="18" x2="40" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="40" y1="178" x2="380" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <text x="16" y="102" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" transform="rotate(-90 16 102)" text-anchor="middle">Energi (H)</text>
      <text x="210" y="193" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" text-anchor="middle">Koordinat Reaksi →</text>

      <!-- Baseline reference for Reactant level -->
      <line x1="120" y1="${p}" x2="335" y2="${p}" stroke="var(--border-hairline)" stroke-width="1.2" stroke-dasharray="4 3" />

      <!-- ΔH vertical double arrow (shaded region hint) -->
      ${n!==0?`<line x1="322" y1="${p}" x2="322" y2="${m}" stroke="var(--accent-amber)" stroke-width="2" />
             <text x="328" y="${(p+m)/2+4}" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">ΔH = ${n}</text>`:`<text x="328" y="${p-6}" font-size="9.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔH = 0</text>`}

      <!-- Uncatalyzed solid curve (always shown for direct comparison) -->
      <path d="M 52 ${p} L 120 ${p} Q 200 ${f} 280 ${m} L 362 ${m}" fill="none" stroke="var(--accent-primary)" stroke-width="${i?2:3}" opacity="${i?"0.45":"1"}" />

      <!-- Catalyzed dashed curve -->
      ${i?`<path d="M 120 ${p} Q 200 ${x} 280 ${m}" fill="none" stroke="var(--accent-amber)" stroke-width="3" stroke-dasharray="6 3" />`:""}

      <!-- Eₐ vertical measurement arrow -->
      <line x1="200" y1="${p}" x2="200" y2="${h+14}" stroke="${i?"var(--accent-amber)":"var(--accent-primary)"}" stroke-width="1.5" stroke-dasharray="2 2" />
      <text x="200" y="${Math.max(15,h+8)}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="${i?"var(--accent-amber)":"var(--accent-primary)"}">Eₐ = ${i?s:l} kJ/mol</text>
      ${i?`<text x="200" y="${Math.max(14,f+6)}" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">tanpa katalis: ${l}</text>`:""}

      <text x="54" y="${p-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Reaktan</text>
      <text x="284" y="${m-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Produk</text>
    `,e.querySelector('[data-role="energy-info"]').textContent=`${y} · ΔH = ${n} kJ/mol · Lintasan: ${i?"dengan katalis (ΔH tetap!)":"tanpa katalis"}`};e.innerHTML=`
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 202" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="pk-range" /> Tambahkan katalis (menurunkan Eₐ tanpa mengubah ΔH)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const c=e.querySelector('input[type="checkbox"]'),u=()=>{i=c.checked,d()};return c.addEventListener("change",u),d(),()=>c.removeEventListener("change",u)}const Wt=[{id:"universal",label:"Universal"},{id:"kubis",label:"Kubis Ungu"},{id:"pp",label:"Fenolftalein"},{id:"lakmus",label:"Lakmus"}],Xt=[{label:"HCl 0,1M",ph:1},{label:"CH₃COOH",ph:3},{label:"Air Murni",ph:7},{label:"NH₃",ph:10.5},{label:"NaOH 0,1M",ph:13}];function ea(t,e){return e==="pp"?t<8.3?{bg:"#F1F5F9",ink:"#1E293B",label:"Tak berwarna (< 8,3)"}:t<10?{bg:"#F472B6",ink:"#FFFFFF",label:"Merah muda transisi (8,3–10,0)"}:{bg:"#DB2777",ink:"#FFFFFF",label:"Merah keunguan (≥ 10,0)"}:e==="lakmus"?t<6.5?{bg:"#DC2626",ink:"#FFFFFF",label:"Merah (Asam)"}:t<=7.5?{bg:"#7C3AED",ink:"#FFFFFF",label:"Ungu (Netral)"}:{bg:"#2563EB",ink:"#FFFFFF",label:"Biru (Basa)"}:e==="kubis"?t<=2.5?{bg:"#BE123C",ink:"#FFFFFF",label:"Merah menyala"}:t<=4.5?{bg:"#DB2777",ink:"#FFFFFF",label:"Merah muda"}:t<=7.5?{bg:"#7E22CE",ink:"#FFFFFF",label:"Ungu antosianin"}:t<=9.5?{bg:"#0284C7",ink:"#FFFFFF",label:"Biru"}:t<=11.5?{bg:"#0D9488",ink:"#FFFFFF",label:"Hijau kebiruan"}:{bg:"#EAB308",ink:"#17191C",label:"Kuning kehijauan"}:t<=2?{bg:"#DC2626",ink:"#FFFFFF",label:"Asam kuat"}:t<=4?{bg:"#EA580C",ink:"#FFFFFF",label:"Asam sedang"}:t<=6?{bg:"#EAB308",ink:"#17191C",label:"Asam lemah"}:t<8?{bg:"#16A34A",ink:"#FFFFFF",label:"Netral"}:t<=10?{bg:"#0284C7",ink:"#FFFFFF",label:"Basa lemah"}:{bg:"#1E3A8A",ink:"#FFFFFF",label:"Basa kuat"}}function ta(t,e){const a=Number(t.defaultPh??7);let n=Number.isFinite(a)?Math.min(14,Math.max(0,a)):7,o=t.defaultIndicator||"universal";const l=()=>{const d=Math.pow(10,-n),c=Math.pow(10,-(14-n)),u=n<7?"Asam":n>7?"Basa":"Netral",p=ea(n,o),m=Math.max(4,Math.min(100,(14-n)/14*100)),f=Math.max(4,Math.min(100,n/14*100)),x=n/14*100;e.querySelectorAll("[data-ind]").forEach(v=>{const g=v;g.className=g.dataset.ind===o?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted text-[11px] hover:text-ink"});const h=e.querySelector('[data-role="ph-stage"]');h.innerHTML=`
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
              <div class="h-full bg-[#DC2626] transition-all" style="width:${m}%"></div>
            </div>
          </div>
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[OH⁻]</span>
              <span class="tabular-nums text-muted">${c.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#2563EB] transition-all" style="width:${f}%"></div>
            </div>
          </div>
          <div class="pt-1 flex flex-wrap gap-1">
            ${Xt.map(v=>`<button type="button" data-ph-preset="${v.ph}" class="px-2 py-0.5 rounded border border-hairline bg-canvas text-[10px] font-mono text-ink hover:border-accent">${v.label}</button>`).join("")}
          </div>
        </div>
      </div>
    `;const y=e.querySelector('[data-role="ph-pointer"]');y.style.left=`calc(${x}% - 5px)`,e.querySelector('[data-role="ph-info"]').textContent=`[H⁺] = ${d.toExponential(2)} M · [OH⁻] = ${c.toExponential(2)} M · pOH = ${(14-n).toFixed(1)}`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih indikator">
        ${Wt.map(d=>`<button type="button" data-ind="${d.id}">${d.label}</button>`).join("")}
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
  `;const r=e.querySelector('input[type="range"]'),s=()=>{n=Number(r.value),l()},i=d=>{const c=d.target,u=c.closest("[data-ind]");if(u!=null&&u.dataset.ind){o=u.dataset.ind,l();return}const p=c.closest("[data-ph-preset]");(p==null?void 0:p.dataset.phPreset)!==void 0&&(n=Number(p.dataset.phPreset),r.value=String(n),l())};return r.addEventListener("input",s),e.addEventListener("click",i),l(),()=>{r.removeEventListener("input",s),e.removeEventListener("click",i)}}function aa(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function na(t,e){const a=String(t.reaction||"2 NO₂(g) ⇌ N₂O₄(g)"),n=Number(t.deltaH??-57.2),o=Number.isFinite(n)?n:-57.2;let l=300,r=1;const s=()=>{const p=o<0?(300-l)*.25:(l-300)*.25,m=(r-1)*10,f=Math.min(92,Math.max(8,Math.round(50+p+m))),x=100-f,h=44+(r-1)*12,y=Math.min(.88,Math.max(.12,x/100*.85*(.65+r*.12))),v=Math.max(1,Math.round(x/100*12)),g=Math.max(1,Math.round(f/100*6)),k=h+12,w=Math.max(36,152-k),C=Array.from({length:v},(U,T)=>{const O=34+T*37%162,D=k+T*23%Math.max(14,w-12)+6;return`<circle cx="${O}" cy="${D}" r="5.5" fill="#B45309" stroke="#fff" stroke-width="0.8" />`}).join(""),S=Array.from({length:g},(U,T)=>{const O=42+T*49%146,D=k+(T*31+10)%Math.max(14,w-14)+6;return`<g>
        <circle cx="${O-4.5}" cy="${D}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
        <circle cx="${O+4.5}" cy="${D}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
      </g>`}).join(""),A=f>=50?1:-1,E=A>0?"M 232 95 L 270 95 L 276 62 Q 305 80 335 84 L 388 84":"M 232 95 L 270 95 L 276 122 Q 305 104 335 98 L 388 98",B=A>0?"M 232 95 L 270 95 Q 305 88 335 84 L 388 84":"M 232 95 L 270 95 Q 305 97 335 98 L 388 98",L=Math.abs(f-50)<4?"Kesetimbangan awal":f>50?"Bergeser ke kanan (N₂O₄)":"Bergeser ke kiri (NO₂)",q=e.querySelector('[data-role="eq-stage"]');q.innerHTML=`
      <svg viewBox="0 0 400 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Sealed Syringe / Piston Chamber -->
        <text x="115" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SILINDER PISTON TERTUTUP</text>
        <!-- Handle rod -->
        <rect x="111" y="24" width="8" height="${h-24}" fill="#64748B" />
        <rect x="86" y="24" width="58" height="6" rx="2" fill="#475569" />
        <!-- Piston head -->
        <rect x="24" y="${h}" width="182" height="10" rx="2" fill="#334155" />
        <!-- Gas tint background -->
        <rect x="24" y="${h+10}" width="182" height="${154-(h+10)}" fill="#B45309" opacity="${y.toFixed(2)}" />
        <!-- Chamber glass walls -->
        <path d="M 22 36 L 22 156 L 208 156 L 208 36" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${C}
        ${S}
        <!-- Legend -->
        <circle cx="34" cy="172" r="4.5" fill="#B45309" />
        <text x="43" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">NO₂ (cokelat) ${x}%</text>
        <circle cx="132" cy="172" r="4" fill="#0F5C59" /><circle cx="139" cy="172" r="4" fill="#0F5C59" />
        <text x="148" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">N₂O₄ ${f}%</text>

        <!-- Rate vs Time Mini Graph -->
        <text x="310" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">KURVA LAJU REAKSI</text>
        <line x1="232" y1="36" x2="232" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
        <line x1="232" y1="144" x2="388" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
        <line x1="270" y1="38" x2="270" y2="144" stroke="var(--border-hairline)" stroke-width="1" stroke-dasharray="3 2" />
        <path d="${E}" fill="none" stroke="#0F5C59" stroke-width="2.2" />
        <path d="${B}" fill="none" stroke="#B45309" stroke-width="2" stroke-dasharray="4 2" />
        <text x="270" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">gangguan</text>
        <text x="352" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">setimbang baru</text>
        <text x="310" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${L}</text>
      </svg>
    `,e.querySelector('[data-role="bar-r"]').style.width=`${x}%`,e.querySelector('[data-role="bar-p"]').style.width=`${f}%`,e.querySelector('[data-role="eq-info"]').textContent=`T = ${l} K · P = ${r} atm · Reaktan ${x}% : Produk ${f}%`};e.innerHTML=`
    <div class="space-y-3">
      <p class="font-mono text-xs font-semibold text-ink">${aa(a)} (ΔH = ${o} kJ/mol)</p>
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
  `;const i=e.querySelector('[data-role="temp"]'),d=e.querySelector('[data-role="press"]'),c=()=>{l=Number(i.value),s()},u=()=>{r=Number(d.value),s()};return i.addEventListener("input",c),d.addEventListener("input",u),s(),()=>{i.removeEventListener("input",c),d.removeEventListener("input",u)}}function pt(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ra(t,e){const a=String(t.anode||"Zn"),n=String(t.cathode||"Cu"),o=Number(t.eCell??1.1),l=Number.isFinite(o)?o:1.1,r=pt(a),s=pt(n);return e.innerHTML=`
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
        <text x="304" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Katoda (+): ${s}</text>
      </svg>
      <p class="font-mono tabular-nums text-xs text-muted text-center">Oksidasi di anoda (${r}) · Reduksi di katoda (${s}) · E°sel = +${l.toFixed(2)} V</p>
    </div>
  `,()=>{}}const Fe=[{id:"h2o",formula:"H₂O",name:"Air",mr:18,phase:"liquid",defaultMass:18,maxMass:72,step:4.5,atomSvg:()=>`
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
      <text x="0" y="3" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#0F5C59">Glc</text>`}];function Te(t){if(t===0)return"0";const e=Math.floor(Math.log10(Math.abs(t))),a=t/Math.pow(10,e),n={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"},o=String(e).split("").map(l=>n[l]||l).join("");return`${a.toFixed(2).replace(".",",")} × 10${o}`}function ia(t,e){const a=String(t.defaultSubstance||"co2");let n=Fe.find(d=>d.id===a)||Fe[1],o=Number.isFinite(Number(t.defaultMass))?Number(t.defaultMass):n.defaultMass;const l=()=>{const d=o/n.mr,c=d*602e21,u=d*22.4,p=Math.min(12,Math.max(1,Math.round(d*3))),m=n.phase==="gas",f=m?Math.min(82,Math.max(8,u/45*82)):0,x=Array.from({length:p},(y,v)=>{const g=v%4,k=Math.floor(v/4),w=32+g*38+k%2*8,C=30+k*32;return`<g transform="translate(${w}, ${C})" class="pk-bob" style="animation-delay:${v*.14}s">${n.atomSvg()}</g>`}).join("");e.querySelectorAll("[data-sub]").forEach(y=>{const v=y,g=v.dataset.sub===n.id;v.className=g?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const h=e.querySelector('[data-role="mol-stage"]');h.innerHTML=`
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
        <svg x="268" y="24" width="160" height="104" viewBox="0 0 180 120">${x}</svg>
        <text x="349" y="134" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${Te(c)} partikel</text>

        <!-- Arrow to Volume STP cylinder (bottom right) -->
        <path d="M 256 128 L 284 164" fill="none" stroke="var(--accent-primary)" stroke-width="2" />
        <rect x="290" y="148" width="118" height="62" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        ${m?`<rect x="304" y="160" width="22" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.2" />
               <rect x="305" y="${200-f*.44}" width="20" height="${Math.min(38,f*.44)}" rx="2" fill="var(--accent-primary)" opacity="0.55" />
               <text x="366" y="176" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${u.toFixed(1).replace(".",",")} L</text>
               <text x="366" y="191" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Gas STP (0 °C)</text>`:`<text x="349" y="176" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="var(--accent-amber)">Bukan gas STP</text>
               <text x="349" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">Fasa: ${n.phase==="liquid"?"cair":"padat"}</text>`}

        <!-- Bottom formula strip -->
        <text x="14" y="192" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = m / Mr = ${o.toFixed(1).replace(".",",")} / ${n.mr} = ${d.toFixed(2).replace(".",",")} mol</text>
        <text x="14" y="208" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">1 mol = 6,02 × 10²³ partikel · Vₘ(STP) = 22,4 L/mol (khusus gas)</text>
      </svg>
    `,e.querySelector('[data-role="mol-summary"]').textContent=m?`${n.formula}: m = ${o.toFixed(1).replace(".",",")} g · n = ${d.toFixed(2).replace(".",",")} mol · ${Te(c)} molekul · V(STP) = ${u.toFixed(1).replace(".",",")} L`:`${n.formula}: m = ${o.toFixed(1).replace(".",",")} g · n = ${d.toFixed(2).replace(".",",")} mol · ${Te(c)} molekul (Vₘ 22,4 L/mol hanya untuk gas)`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih zat">
        ${Fe.map(d=>`<button type="button" data-sub="${d.id}">${d.formula} (${d.mr})</button>`).join("")}
      </div>
      <div data-role="mol-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Massa zat (g)</span>
        <input data-role="mass-slider" type="range" min="${n.step}" max="${n.maxMass}" step="${n.step}" value="${o}" class="flex-1 pk-range" />
      </label>
      <p data-role="mol-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const r=e.querySelector('[data-role="mass-slider"]'),s=()=>{o=Number(r.value),l()},i=d=>{const c=d.target.closest("[data-sub]");if(!(c!=null&&c.dataset.sub))return;const u=Fe.find(p=>p.id===c.dataset.sub);u&&(n=u,o=u.defaultMass,r.min=String(u.step),r.max=String(u.maxMass),r.step=String(u.step),r.value=String(o),l())};return r.addEventListener("input",s),e.addEventListener("click",i),l(),()=>{r.removeEventListener("input",s),e.removeEventListener("click",i)}}function sa(t){let e=.6,a=1.2;const n=()=>{const i=Math.min(e/2,a/6),d=Math.max(0,e-2*i),c=Math.max(0,a-6*i),u=2*i,p=3*i,m=p*22.4,f=Math.abs(e/2-a/6)<.01?"Stoikiometris (habis bersamaan)":e/2<a/6?"Al (pereaksi pembatas)":"HCl (pereaksi pembatas)",x=Math.min(10,Math.round(e*5)),h=Math.min(12,Math.round(a*2)),y=Math.min(9,Math.round(p*4)),v=Math.min(6,Math.round(d*5)),g=Math.min(6,Math.round(c*2)),k=(C,S,A,E,B,L=5)=>Array.from({length:C},(q,U)=>{const T=S+U%L*20,O=A+Math.floor(U/L)*20;return`<circle cx="${T}" cy="${O}" r="7" fill="${E}" /><text x="${T}" y="${O+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${B}</text>`}).join(""),w=t.querySelector('[data-role="stoich-stage"]');w.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">2 Al(s) + 6 HCl(aq) → 2 AlCl₃(aq) + 3 H₂(g)</text>

        <!-- Reactants Beaker -->
        <rect x="20" y="36" width="140" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <text x="90" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">AWAL (REAKTAN)</text>
        ${k(x,42,72,"#64748B","Al")}
        ${k(h,42,118,"#B45309","HCl",6)}
        <text x="90" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">${e.toFixed(2)} mol Al · ${a.toFixed(2)} mol HCl</text>

        <!-- Arrow -->
        <line x1="170" y1="98" x2="218" y2="98" stroke="var(--accent-primary)" stroke-width="2.5" />
        <polygon points="214,91 226,98 214,105" fill="var(--accent-primary)" />
        <text x="196" y="88" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">bereaksi</text>

        <!-- Products + Leftover Beaker -->
        <rect x="234" y="36" width="166" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" stroke-width="1.8" />
        <text x="317" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">AKHIR (PRODUK + SISA)</text>
        ${Array.from({length:y},(C,S)=>{const A=258+S%5*26,E=76+Math.floor(S/5)*18;return`<g class="pk-vapor" style="animation-delay:${S*.18}s"><circle cx="${A}" cy="${E}" r="5.5" fill="none" stroke="var(--accent-primary)" stroke-width="1.5" /><text x="${A}" y="${E+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" fill="var(--accent-primary)">H₂</text></g>`}).join("")}
        ${k(v,256,126,"#94A3B8","Al",6)}
        ${k(g,256,144,"#D97706","HCl",6)}
        <text x="317" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">${p.toFixed(2)} mol H₂ (${m.toFixed(1)} L STP)</text>

        <!-- Limiter pill -->
        <rect x="20" y="182" width="380" height="18" rx="6" fill="var(--status-ok-bg)" />
        <text x="210" y="194" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Pembatas: ${f} · AlCl₃ = ${u.toFixed(2)} mol · Sisa: ${d.toFixed(2)} Al, ${c.toFixed(2)} HCl</text>
      </svg>
    `,t.querySelector('[data-role="stoich-summary"]').textContent=`Rasio n/koef: Al = ${(e/2).toFixed(2)} · HCl = ${(a/6).toFixed(2)} → ${f}`};t.innerHTML=`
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
  `;const o=t.querySelector('[data-role="al-slider"]'),l=t.querySelector('[data-role="hcl-slider"]'),r=()=>{e=Number(o.value),n()},s=()=>{a=Number(l.value),n()};return o.addEventListener("input",r),l.addEventListener("input",s),n(),()=>{o.removeEventListener("input",r),l.removeEventListener("input",s)}}function oa(t,e){return String(t.mode||"bridge")==="stoichiometry"?sa(e):ia(t,e)}function la(t,e){let a=t.pair==="base"?"base":"acid",n=Number.isFinite(Number(t.defaultConc))?Number(t.defaultConc):.1;const o=18e-6,l=18e-6,r=()=>{const c=a==="acid",u=c?"HCl (Asam Kuat)":"NaOH (Basa Kuat)",p=c?"CH₃COOH (Asam Lemah)":"NH₃ (Basa Lemah)",m="Terionisasi 100% (α = 1)",f=c?"H₃O⁺":"Na⁺",x=c?"Cl⁻":"OH⁻",h=c?"HA":"NH₃",y=c?"H₃O⁺":"NH₄⁺",v=c?"A⁻":"OH⁻",g=c?-Math.log10(n):14+Math.log10(n),k=Math.sqrt((c?o:l)*n),w=Math.min(100,k/n*100),C=c?-Math.log10(k):14+Math.log10(k),S=(B,L)=>{if(B)return Array.from({length:10},(T,O)=>{const D=O%2===0,G=L+22+O*29%108,J=114+Math.floor(O/2)*15;return`<circle cx="${G}" cy="${J}" r="8" fill="${D?"#DC2626":"#0F5C59"}" />
            <text x="${G}" y="${J+2.5}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${D?f:x}</text>`}).join("");const q=Array.from({length:8},(T,O)=>{const D=L+24+O*33%104,G=116+Math.floor(O/2)*17;return`<rect x="${D-11}" y="${G-6.5}" width="22" height="13" rx="6.5" fill="#64748B" />
          <text x="${D}" y="${G+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${h}</text>`}).join(""),U=`
        <circle cx="${L+42}" cy="176" r="7.5" fill="#DC2626" />
        <text x="${L+42}" y="178.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${y}</text>
        <circle cx="${L+108}" cy="172" r="7.5" fill="#0F5C59" />
        <text x="${L+108}" y="174.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${v}</text>
      `;return q+U},A=(B,L)=>`
      <line x1="${B-24}" y1="42" x2="${B-24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${B+24}" y1="42" x2="${B+24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${B-24}" y1="42" x2="${B-8}" y2="42" stroke="#475569" stroke-width="2" />
      <line x1="${B+8}" y1="42" x2="${B+24}" y2="42" stroke="#475569" stroke-width="2" />
      ${L?`<circle cx="${B}" cy="38" r="17" fill="#FDE047" opacity="0.38" />`:""}
      <circle cx="${B}" cy="38" r="10" fill="${L?"#FACC15":"#CBD5E1"}" stroke="${L?"#B45309":"#64748B"}" stroke-width="1.5" />
      <text x="${B}" y="62" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="${L?"var(--accent-amber)":"var(--ink-secondary)"}">${L?"NYALA TERANG":"NYALA REDUP"}</text>
    `;e.querySelectorAll("[data-pair]").forEach(B=>{const L=B;L.className=L.dataset.pair===a?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const E=e.querySelector('[data-role="dissoc-stage"]');E.innerHTML=`
      <svg viewBox="0 0 400 232" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Strong Beaker -->
        <text x="102" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${u}</text>
        ${A(102,!0)}
        <rect x="30" y="96" width="144" height="96" rx="8" fill="${c?"#FEE2E2":"#DBEAFE"}" opacity="0.55" />
        <path d="M 28 84 L 28 188 Q 28 194 34 194 L 170 194 Q 176 194 176 188 L 176 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${S(!0,28)}
        <text x="102" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">pH = ${Math.max(0,Math.min(14,g)).toFixed(2)} · ${m}</text>

        <!-- Weak Beaker -->
        <text x="298" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${p}</text>
        ${A(298,!1)}
        <rect x="226" y="96" width="144" height="96" rx="8" fill="${c?"#FEF3C7":"#E0F2FE"}" opacity="0.55" />
        <path d="M 224 84 L 224 188 Q 224 194 230 194 L 366 194 Q 372 194 372 188 L 372 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${S(!1,224)}
        <text x="298" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">pH = ${Math.max(0,Math.min(14,C)).toFixed(2)} · α ≈ ${w.toFixed(1)}%</text>
      </svg>
    `,e.querySelector('[data-role="dissoc-info"]').textContent=`M = ${n.toFixed(2)} M · Kuat (pH ${Math.max(0,Math.min(14,g)).toFixed(2)}, ion bebas banyak) vs Lemah (pH ${Math.max(0,Math.min(14,C)).toFixed(2)}, sebagian besar tetap molekul ${h})`};e.innerHTML=`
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
  `;const s=e.querySelector('[data-role="conc-slider"]'),i=()=>{n=Number(s.value),r()},d=c=>{const u=c.target.closest("[data-pair]");((u==null?void 0:u.dataset.pair)==="acid"||(u==null?void 0:u.dataset.pair)==="base")&&(a=u.dataset.pair,r())};return s.addEventListener("input",i),e.addEventListener("click",d),r(),()=>{s.removeEventListener("input",i),e.removeEventListener("click",d)}}function da(t){let a=.08,n=!1;const o=()=>{const d=a,c=1-a,u=n?2:1,p=d*u/(d*u+c),m=p*23.8,f=23.8-m,x=Math.min(10,Math.max(1,Math.round(p*30))),h=Math.max(1,Math.round(f/23.8*5)),y=(k,w)=>Array.from({length:w},(C,S)=>{const A=k+S*22;return`<g class="pk-vapor" style="animation-delay:${S*.25}s">
          <line x1="${A}" y1="108" x2="${A}" y2="74" stroke="var(--accent-primary)" stroke-width="1.8" />
          <polygon points="${A-3.5},78 ${A},70 ${A+3.5},78" fill="var(--accent-primary)" />
        </g>`}).join(""),v=Array.from({length:x},(k,w)=>{const C=238+w%5*26,S=114+Math.floor(w/5)*22;return`<circle cx="${C}" cy="${S}" r="6.5" fill="var(--accent-amber)" />
        <text x="${C}" y="${S+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${n?"Na⁺":"S"}</text>`}).join(""),g=t.querySelector('[data-role="vp-stage"]');g.innerHTML=`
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
        ${y(248,h)}
        ${v}
        <rect x="234" y="191" width="128" height="20" rx="5" fill="var(--status-ok-bg)" />
        <text x="298" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">P = ${f.toFixed(1).replace(".",",")} mmHg (ΔP ${m.toFixed(1).replace(".",",")})</text>
      </svg>
    `,t.querySelector('[data-role="vp-info"]').textContent=`Xt,ef = ${p.toFixed(3).replace(".",",")} · ΔP = Xt,ef × P° = ${m.toFixed(2).replace(".",",")} mmHg · Tekanan uap turun dari ${23.8} menjadi ${f.toFixed(2).replace(".",",")} mmHg`};t.innerHTML=`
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
  `;const l=t.querySelector('[data-role="xt-slider"]'),r=t.querySelector('[data-role="electrolyte-toggle"]'),s=()=>{a=Number(l.value),o()},i=()=>{n=r.checked,o()};return l.addEventListener("input",s),r.addEventListener("change",i),o(),()=>{l.removeEventListener("input",s),r.removeEventListener("change",i)}}function ca(t){const e=[{id:"urea",label:"Urea (i = 1)",i:1,iReal:1,ions:["CO(NH₂)₂"],note:"Nonelektrolit: tidak terionisasi dalam air."},{id:"nacl",label:"NaCl (i = 2)",i:2,iReal:1.87,ions:["Na⁺","Cl⁻"],note:"Elektrolit biner (i terukur ≈ 1,87 karena ion pairing)."},{id:"cacl2",label:"CaCl₂ (i = 3)",i:3,iReal:2.6,ions:["Ca²⁺","Cl⁻","Cl⁻"],note:"Elektrolit terner (i terukur ≈ 2,60 pada 0,1 m)."}];let a=e[1],n=.5;const o=()=>{const i=n*1.86*a.i,d=n*.52*a.i,c=0-i,u=100+d,p=Math.max(10,Math.min(82,50-i*7)),m=Math.min(92,Math.max(20,48+d*14)),f=a.ions.flatMap((h,y)=>[0,1].map(v=>{const g=y*2+v,k=36+g%3*44+Math.floor(g/3)%2*14,w=78+Math.floor(g/3)*32,C=h.includes("⁻")?"#0F5C59":h.includes("⁺")?"#B45309":"#64748B";return`<circle cx="${k}" cy="${w}" r="${h.length>4?14:10}" fill="${C}" />
            <text x="${k}" y="${w+3}" text-anchor="middle" font-size="${h.length>4?5.5:7}" font-family="JetBrains Mono" font-weight="700" fill="#fff">${h}</text>`})).join("");t.querySelectorAll("[data-solute]").forEach(h=>{const y=h;y.className=y.dataset.solute===a.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted font-mono text-xs hover:text-ink"});const x=t.querySelector('[data-role="vh-stage"]');x.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Beaker -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PARTIKEL DALAM AIR (2 satuan)</text>
        <rect x="24" y="42" width="148" height="120" rx="8" fill="#E0F2FE" opacity="0.65" />
        <path d="M 22 32 L 22 158 Q 22 164 28 164 L 168 164 Q 174 164 174 158 L 174 32" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${f}
        <text x="98" y="184" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${a.ions.length*2} partikel aktif (i ideal = ${a.i})</text>

        <!-- Tf Thermometer -->
        <text x="248" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">TITIK BEKU (Tf)</text>
        <rect x="239" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="243" y="${138-p}" width="10" height="${p}" rx="5" fill="#0284C7" />
        <circle cx="248" cy="148" r="14" fill="#0284C7" />
        <text x="248" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#0284C7">${c.toFixed(2).replace(".",",")} °C</text>
        <text x="248" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTf = ${i.toFixed(2).replace(".",",")} °C</text>

        <!-- Tb Thermometer -->
        <text x="342" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">TITIK DIDIH (Tb)</text>
        <rect x="333" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="337" y="${138-m}" width="10" height="${m}" rx="5" fill="#DC2626" />
        <circle cx="342" cy="148" r="14" fill="#DC2626" />
        <text x="342" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">${u.toFixed(2).replace(".",",")} °C</text>
        <text x="342" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTb = ${d.toFixed(2).replace(".",",")} °C</text>
      </svg>
    `,t.querySelector('[data-role="vh-info"]').textContent=`m = ${n.toFixed(1).replace(".",",")} m · ${a.note}`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih zat terlarut">
        ${e.map(i=>`<button type="button" data-solute="${i.id}">${i.label}</button>`).join("")}
      </div>
      <div data-role="vh-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Molalitas (m)</span>
        <input data-role="m-slider" type="range" min="0.1" max="1.0" step="0.1" value="${n}" class="flex-1 pk-range" />
      </label>
      <p data-role="vh-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const l=t.querySelector('[data-role="m-slider"]'),r=()=>{n=Number(l.value),o()},s=i=>{const d=i.target.closest("[data-solute]");if(!(d!=null&&d.dataset.solute))return;const c=e.find(u=>u.id===d.dataset.solute);c&&(a=c,o())};return l.addEventListener("input",r),t.addEventListener("click",s),o(),()=>{l.removeEventListener("input",r),t.removeEventListener("click",s)}}function ua(t){const e=[{id:"hypo",label:"Hipotonik (Air Murni)",leftH:76,rightH:48,arrowDir:"in",cellRx:26,cellRy:22,cellTitle:"Sel Membengkak",cellDesc:"Air masuk → risiko pecah (hemolisis)"},{id:"iso",label:"Isotonik (NaCl 0,9%)",leftH:62,rightH:62,arrowDir:"eq",cellRx:20,cellRy:13,cellTitle:"Sel Normal (Bikonkaf)",cellDesc:"Laju air masuk = air keluar (stabil)"},{id:"hyper",label:"Hipertonik (Air Garam Pekat)",leftH:44,rightH:82,arrowDir:"out",cellRx:14,cellRy:9,cellTitle:"Sel Mengerut",cellDesc:"Air keluar → dehidrasi sel (plasmolisis)"}];let a=e[1];const n=()=>{t.querySelectorAll("[data-tonicity]").forEach(i=>{const d=i;d.className=d.dataset.tonicity===a.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const l=128-a.leftH,r=128-a.rightH,s=t.querySelector('[data-role="osm-stage"]');s.innerHTML=`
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
  `;const o=l=>{const r=l.target.closest("[data-tonicity]");if(!(r!=null&&r.dataset.tonicity))return;const s=e.find(i=>i.id===r.dataset.tonicity);s&&(a=s,n())};return t.addEventListener("click",o),n(),()=>t.removeEventListener("click",o)}function pa(t,e){const a=String(t.mode||"vapor-pressure");return a==="vant-hoff"?ca(e):a==="osmosis"?ua(e):da(e)}const Oe=[{id:"glukosa",label:"Glukosa (C₆H₁₂O₆)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:180,re:"CH₂O",reMr:30,rm:"C₆H₁₂O₆"},{id:"etana",label:"Etana (C₂H₆)",elements:[{sym:"C",pct:80,ar:12},{sym:"H",pct:20,ar:1}],mr:30,re:"CH₃",reMr:15,rm:"C₂H₆"},{id:"asam-asetat",label:"Asam Asetat (C₂H₄O₂)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:60,re:"CH₂O",reMr:30,rm:"C₂H₄O₂"}];function ma(t,e){let a=t.defaultTab==="empirical"?"empirical":"gas",n=1,o=0,l=1,r=Oe[0];const s=.082057,i=()=>{e.querySelectorAll("[data-sw-tab]").forEach(x=>{const h=x;h.className=h.dataset.swTab===a?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const u=e.querySelector('[data-role="sw-body"]');if(a==="gas"){const x=o+273.15,h=n*s*x/l,y=Math.abs(o-0)<.5&&Math.abs(l-1)<.05?"STP (0 °C, 1 atm → 22,4 L/mol)":Math.abs(o-25)<.5&&Math.abs(l-1)<.05?"RTP (25 °C, 1 atm → 24,4 L/mol)":Math.abs(o-0)<.5&&Math.abs(l-.987)<.02?"IUPAC Modern (0 °C, 1 bar → 22,7 L/mol)":"Kondisi Umum (PV = nRT)",v=Math.min(94,Math.max(8,h/60*94));u.innerHTML=`
        <div class="space-y-3">
          <div class="flex flex-wrap gap-1.5">
            <button type="button" data-gas-preset="stp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">STP (0 °C, 1 atm)</button>
            <button type="button" data-gas-preset="rtp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">RTP (25 °C, 1 atm)</button>
            <button type="button" data-gas-preset="highp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">Tekanan 2 atm</button>
          </div>
          <svg viewBox="0 0 380 155" class="w-full rounded-xl border border-hairline bg-surface">
            <rect x="28" y="24" width="66" height="108" rx="6" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
            <rect x="30" y="${130-v}" width="62" height="${v}" rx="4" fill="var(--accent-primary)" opacity="0.35" />
            <rect x="26" y="${126-v}" width="70" height="7" rx="2" fill="#334155" />
            <text x="61" y="146" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${h.toFixed(1).replace(".",",")} L</text>

            <text x="122" y="34" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${y}</text>
            <text x="122" y="60" font-size="12" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">V = (n × R × T) / P</text>
            <text x="122" y="82" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = ${n.toFixed(1).replace(".",",")} mol · T = ${x.toFixed(1).replace(".",",")} K · P = ${l.toFixed(1).replace(".",",")} atm</text>
            <text x="122" y="106" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">V = ${h.toFixed(2).replace(".",",")} Liter</text>
            <text x="122" y="126" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">Vₘ aktual = ${(h/n).toFixed(2).replace(".",",")} L/mol</text>
          </svg>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <label class="space-y-1"><span class="text-muted">Mol (n): ${n.toFixed(1)}</span><input data-sw-n type="range" min="0.5" max="2.5" step="0.5" value="${n}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Suhu (°C): ${o}</span><input data-sw-t type="range" min="0" max="100" step="5" value="${o}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Tekanan (atm): ${l.toFixed(1)}</span><input data-sw-p type="range" min="0.5" max="3.0" step="0.5" value="${l}" class="w-full pk-range" /></label>
          </div>
        </div>`;return}const p=r.elements.map(x=>({...x,mol:x.pct/x.ar})),m=Math.min(...p.map(x=>x.mol)),f=Math.round(r.mr/r.reMr);u.innerHTML=`
      <div class="space-y-3">
        <div class="flex flex-wrap gap-1.5">
          ${Oe.map(x=>`<button type="button" data-emp="${x.id}" class="px-2.5 py-1 rounded-lg border text-[11px] font-mono ${x.id===r.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-surface text-muted hover:text-ink"}">${x.label}</button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-surface overflow-x-auto">
          <table class="w-full text-left text-xs font-mono">
            <thead class="bg-canvas border-b border-hairline text-muted">
              <tr><th class="p-2.5">Unsur</th><th class="p-2.5">% (g/100 g)</th><th class="p-2.5">Ar</th><th class="p-2.5">Mol (m/Ar)</th><th class="p-2.5">Rasio Bulat</th></tr>
            </thead>
            <tbody class="divide-y divide-hairline">
              ${p.map(x=>`<tr>
                    <td class="p-2.5 font-bold text-accent">${x.sym}</td>
                    <td class="p-2.5">${x.pct.toFixed(2).replace(".",",")}%</td>
                    <td class="p-2.5">${x.ar}</td>
                    <td class="p-2.5">${x.mol.toFixed(2).replace(".",",")}</td>
                    <td class="p-2.5 font-bold text-ink">${Math.round(x.mol/m)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="p-3 rounded-lg status-ok font-mono text-xs space-y-0.5">
          <p><strong>Rumus Empiris (RE):</strong> ${r.re} (Mr = ${r.reMr} g/mol)</p>
          <p><strong>Kelipatan k = Mr / Mr(RE):</strong> ${r.mr} / ${r.reMr} = ${f} → <strong>Rumus Molekul: ${r.rm}</strong></p>
        </div>
      </div>`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        <button type="button" data-sw-tab="gas">Gas Ideal &amp; STP/RTP</button>
        <button type="button" data-sw-tab="empirical">Rumus Empiris &amp; Molekul</button>
      </div>
      <div data-role="sw-body"></div>
    </div>
  `;const d=u=>{const p=u.target,m=p.closest("[data-sw-tab]");if((m==null?void 0:m.dataset.swTab)==="gas"||(m==null?void 0:m.dataset.swTab)==="empirical"){a=m.dataset.swTab,i();return}const f=p.closest("[data-gas-preset]");if(f!=null&&f.dataset.gasPreset){f.dataset.gasPreset==="stp"?(n=1,o=0,l=1):f.dataset.gasPreset==="rtp"?(n=1,o=25,l=1):(n=1,o=0,l=2),i();return}const x=p.closest("[data-emp]");if(x!=null&&x.dataset.emp){const h=Oe.find(y=>y.id===x.dataset.emp);h&&(r=h,i())}},c=u=>{const p=u.target;p.matches("[data-sw-n]")?(n=Number(p.value),i()):p.matches("[data-sw-t]")?(o=Number(p.value),i()):p.matches("[data-sw-p]")&&(l=Number(p.value),i())};return e.addEventListener("click",d),e.addEventListener("input",c),i(),()=>{e.removeEventListener("click",d),e.removeEventListener("input",c)}}function j(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Ce=[{id:"h2o",formula:"H₂O",label:"H₂O (H : O = 1 : 8)",el1:"H₂",el2:"O₂",r1:1,r2:8,def1:4,def2:32,max1:10,max2:64,step1:1,step2:4,gasNote:"Uap air (gas)"},{id:"fes",formula:"FeS",label:"FeS (Fe : S = 7 : 4)",el1:"Fe",el2:"S",r1:7,r2:4,def1:21,def2:16,max1:42,max2:28,step1:7,step2:4,gasNote:"Uap belerang"},{id:"cuo",formula:"CuO",label:"CuO (Cu : O = 4 : 1)",el1:"Cu",el2:"O₂",r1:4,r2:1,def1:20,def2:8,max1:32,max2:12,step1:4,step2:1,gasNote:"Gas oksigen"}];function xa(t,e){const a=String(t.defaultCompound||"h2o");let n=Ce.find(y=>y.id===a)||Ce[0],o=n.def1,l=n.def2,r=!0;const s=()=>{const y=o/n.r1,v=l/n.r2,g=Math.min(y,v),k=g*n.r1,w=g*n.r2,C=k+w,S=Math.max(0,o-k),A=Math.max(0,l-w),E=o+l,B=r?0:Math.min(E*.25,w*.35+A*.5),L=Math.max(0,E-B);e.querySelectorAll("[data-bl-sys]").forEach(G=>{const J=G,xe=J.dataset.blSys==="closed"===r;J.className=xe?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink text-[11px]"}),e.querySelectorAll("[data-bl-comp]").forEach(G=>{const J=G,xe=J.dataset.blComp===n.id;J.className=xe?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const q=Math.max(1,E),U=Math.round(C/q*100),T=Math.round((S+A)/q*100),O=Math.max(0,Math.round(B/q*100)),D=e.querySelector('[data-role="bl-stage"]');D.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Balance & Flask -->
        <text x="108" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${r?"SISTEM TERTUTUP (TERSUMBAT)":"SISTEM TERBUKA (GAS LEPAS)"}</text>
        ${r?`<ellipse cx="108" cy="48" rx="18" ry="15" fill="var(--accent-primary)" opacity="0.28" stroke="var(--accent-primary)" stroke-width="1.6" class="pk-bob" />
               <rect x="96" y="61" width="24" height="9" rx="2" fill="#B45309" />`:`<g class="pk-vapor">
                 <path d="M 100 62 Q 95 48 103 36" fill="none" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3 2" />
                 <path d="M 114 62 Q 120 46 112 34" fill="none" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3 2" />
               </g>
               <text x="108" y="29" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--accent-amber)">${j(n.gasNote||"gas keluar")}</text>`}
        <!-- Erlenmeyer flask -->
        <path d="M 96 70 L 96 90 L 66 136 Q 63 142 70 142 L 146 142 Q 153 142 150 136 L 120 90 L 120 70" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
        <path d="M 76 122 L 140 122 L 147 137 Q 149 140 144 140 L 72 140 Q 67 140 69 137 Z" fill="var(--accent-primary)" opacity="0.38" />
        <text x="108" y="135" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${j(n.formula)}</text>

        <!-- Digital Analytical Balance -->
        <rect x="52" y="143" width="112" height="6" rx="2" fill="var(--border-hairline)" />
        <path d="M 42 151 L 174 151 L 182 188 L 34 188 Z" fill="var(--bg-subtle)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <rect x="56" y="159" width="104" height="22" rx="4" fill="#0F172A" />
        <text x="108" y="174" text-anchor="middle" font-size="11.5" font-family="JetBrains Mono" font-weight="700" fill="${r?"#4ADE80":"#FBBF24"}">${L.toFixed(1).replace(".",",")} g</text>
        <text x="108" y="199" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Awal: ${E.toFixed(1).replace(".",",")} g · Terbaca: ${L.toFixed(1).replace(".",",")} g</text>

        <!-- Mass Breakdown Panel (right) -->
        <text x="302" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">NERACA MASSA (${j(n.el1)} : ${j(n.el2)} = ${n.r1} : ${n.r2})</text>
        <rect x="206" y="34" width="194" height="156" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />

        <text x="218" y="54" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Produk ${j(n.formula)}: <tspan font-weight="700" fill="var(--accent-primary)">${C.toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="60" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="60" width="${Math.max(0,Math.round(U*1.7))}" height="12" rx="4" fill="var(--accent-primary)" />

        <text x="218" y="92" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Sisa ${S>.01?j(n.el1):A>.01?j(n.el2):"tidak ada"}: <tspan font-weight="700" fill="var(--accent-amber)">${(S+A).toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="98" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="98" width="${Math.max(0,Math.round(T*1.7))}" height="12" rx="4" fill="var(--accent-amber)" />

        ${B>0?`<text x="218" y="128" font-size="8.5" font-family="JetBrains Mono" fill="#B91C1C">Gas lepas (tidak tertimbang): ${B.toFixed(1).replace(".",",")} g</text>
               <rect x="218" y="134" width="170" height="10" rx="4" fill="var(--bg-subtle)" />
               <rect x="218" y="134" width="${Math.max(4,Math.round(O*1.7))}" height="10" rx="4" fill="#DC2626" opacity="0.7" />`:'<text x="218" y="132" font-size="8.5" font-family="JetBrains Mono" fill="var(--status-ok-ink)">Tidak ada gas yang hilang ke udara.</text>'}

        <line x1="218" y1="154" x2="388" y2="154" stroke="var(--border-hairline)" stroke-width="1" />
        <text x="218" y="169" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Bereaksi: ${k.toFixed(1).replace(".",",")} g ${j(n.el1)} + ${w.toFixed(1).replace(".",",")} g ${j(n.el2)}</text>
        <text x="218" y="182" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Total kekal = ${(C+S+A).toFixed(1).replace(".",",")} g (produk + sisa)</text>
      </svg>
    `,e.querySelector('[data-role="bl-summary"]').textContent=r?`Lavoisier terpenuhi: massa awal (${E.toFixed(1).replace(".",",")} g) = produk (${C.toFixed(1).replace(".",",")} g) + sisa (${(S+A).toFixed(1).replace(".",",")} g).`:`Di wadah terbuka, neraca tampak turun ${B.toFixed(1).replace(".",",")} g karena gas lepas — massa total alam semesta tetap ${E.toFixed(1).replace(".",",")} g.`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih senyawa Proust">
          ${Ce.map(y=>`<button type="button" data-bl-comp="${y.id}">${j(y.label)}</button>`).join("")}
        </div>
        <div class="flex gap-1.5" role="group" aria-label="Jenis sistem">
          <button type="button" data-bl-sys="closed">Sistem Tertutup</button>
          <button type="button" data-bl-sys="open">Sistem Terbuka</button>
        </div>
      </div>
      <div data-role="bl-stage"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l1">${j(n.el1)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v1">${o}</strong></span>
          <input data-role="bl-m1" type="range" min="${n.step1}" max="${n.max1}" step="${n.step1}" value="${o}" class="w-full pk-range" />
        </label>
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l2">${j(n.el2)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v2">${l}</strong></span>
          <input data-role="bl-m2" type="range" min="${n.step2}" max="${n.max2}" step="${n.step2}" value="${l}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="bl-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const i=e.querySelector('[data-role="bl-m1"]'),d=e.querySelector('[data-role="bl-m2"]'),c=e.querySelector('[data-role="bl-v1"]'),u=e.querySelector('[data-role="bl-v2"]'),p=e.querySelector('[data-role="bl-l1"]'),m=e.querySelector('[data-role="bl-l2"]'),f=()=>{o=Number(i.value),c.textContent=String(o),s()},x=()=>{l=Number(d.value),u.textContent=String(l),s()},h=y=>{const v=y.target,g=v.closest("[data-bl-sys]");if(g!=null&&g.dataset.blSys){r=g.dataset.blSys==="closed",s();return}const k=v.closest("[data-bl-comp]");if(k!=null&&k.dataset.blComp){const w=Ce.find(C=>C.id===k.dataset.blComp);if(!w)return;n=w,o=w.def1,l=w.def2,i.min=String(w.step1),i.max=String(w.max1),i.step=String(w.step1),i.value=String(o),d.min=String(w.step2),d.max=String(w.max2),d.step=String(w.step2),d.value=String(l),p.textContent=w.el1,m.textContent=w.el2,c.textContent=String(o),u.textContent=String(l),s()}};return i.addEventListener("input",f),d.addEventListener("input",x),e.addEventListener("click",h),s(),()=>{i.removeEventListener("input",f),d.removeEventListener("input",x),e.removeEventListener("click",h)}}const Pe=[{id:"co",label:"CO vs CO₂",el1:"C",el2:"O",c1Name:"CO",c1M1:12,c1M2:16,c2Name:"CO₂",c2M1:24,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"no",label:"NO vs NO₂",el1:"N",el2:"O",c1Name:"NO",c1M1:14,c1M2:16,c2Name:"NO₂",c2M1:28,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"so",label:"SO₂ vs SO₃",el1:"S",el2:"O",c1Name:"SO₂",c1M1:32,c1M2:32,c2Name:"SO₃",c2M1:16,c2M2:24,ratioText:"2 : 3",c1Atoms:[1,2],c2Atoms:[1,3]},{id:"feo",label:"FeO vs Fe₂O₃",el1:"Fe",el2:"O",c1Name:"FeO",c1M1:56,c1M2:16,c2Name:"Fe₂O₃",c2M1:112,c2M2:48,ratioText:"2 : 3",c1Atoms:[1,1],c2Atoms:[2,3]}];function fa(t){let e=Pe[0],a=!1;const n=(r,s,i,d,c,u)=>{const p=[];for(let m=0;m<i;m++){const f=r-10+m*16-(i-1)*8;p.push(`<circle cx="${f}" cy="${s}" r="8" fill="#0F5C59" /><text x="${f}" y="${s+3}" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${j(c)}</text>`)}for(let m=0;m<d;m++){const f=r+10+m*14-(d-1)*6,x=s+(m%2===0?-12:12);p.push(`<circle cx="${f}" cy="${x}" r="6.5" fill="#B45309" /><text x="${f}" y="${x+2.5}" text-anchor="middle" font-size="6" font-family="JetBrains Mono" font-weight="700" fill="#fff">${j(u)}</text>`)}return p.join("")},o=()=>{const r=a?e.c1M1/e.c2M1:1,s=e.c2M1*r,i=e.c2M2*r,d=Math.max(e.c1M1,e.c1M2,s,i);t.querySelectorAll("[data-dl-pair]").forEach(p=>{const m=p;m.className=m.dataset.dlPair===e.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const c=t.querySelector('[data-role="dl-eq-btn"]');c.className=a?"px-3 py-1 rounded-lg border border-accent bg-status-ok text-accent text-[11px] font-bold":"px-3 py-1 rounded-lg border border-amberlab/60 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle",c.textContent=a?`Massa ${e.el1} Sudah Sama (${e.c1M1} g)`:`Samakan Massa ${e.el1}`;const u=t.querySelector('[data-role="dl-stage"]');u.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Compound 1 -->
        <rect x="16" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />
        <text x="109" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa I: ${j(e.c1Name)}</text>
        ${n(109,64,e.c1Atoms[0],e.c1Atoms[1],e.el1,e.el2)}
        <text x="28" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${j(e.el1)}: ${e.c1M1} g</text>
        <rect x="86" y="94" width="${Math.max(8,Math.round(e.c1M1/d*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="28" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${j(e.el2)}: ${e.c1M2} g</text>
        <rect x="86" y="114" width="${Math.max(8,Math.round(e.c1M2/d*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Compound 2 -->
        <rect x="218" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="${a?"var(--accent-primary)":"var(--border-hairline)"}" stroke-width="${a?"2":"1.4"}" />
        <text x="311" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa II: ${j(e.c2Name)}</text>
        ${n(311,64,e.c2Atoms[0],e.c2Atoms[1],e.el1,e.el2)}
        <text x="230" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${j(e.el1)}: ${s.toFixed(0)} g</text>
        <rect x="288" y="94" width="${Math.max(8,Math.round(s/d*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="230" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${j(e.el2)}: ${i.toFixed(0)} g</text>
        <rect x="288" y="114" width="${Math.max(8,Math.round(i/d*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Ratio Strip -->
        <rect x="16" y="148" width="388" height="24" rx="7" fill="${a?"var(--status-ok-bg)":"var(--bg-subtle)"}" />
        <text x="210" y="164" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="${a?"var(--accent-primary)":"var(--ink-secondary)"}">
          ${a?`Massa ${j(e.el1)} tetap (${e.c1M1} g) → Rasio ${j(e.el2)} = ${e.c1M2} : ${i.toFixed(0)} = ${j(e.ratioText)} (bulat sederhana)`:`Tekan "Samakan Massa ${j(e.el1)}" untuk melihat rasio bilangan bulat massa ${j(e.el2)}`}
        </text>
      </svg>
    `};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          ${Pe.map(r=>`<button type="button" data-dl-pair="${r.id}">${j(r.label)}</button>`).join("")}
        </div>
        <button type="button" data-role="dl-eq-btn"></button>
      </div>
      <div data-role="dl-stage"></div>
    </div>
  `;const l=r=>{const s=r.target,i=s.closest("[data-dl-pair]");if(i!=null&&i.dataset.dlPair){const d=Pe.find(c=>c.id===i.dataset.dlPair);d&&(e=d,a=!1,o());return}s.closest('[data-role="dl-eq-btn"]')&&(a=!a,o())};return t.addEventListener("click",l),o(),()=>t.removeEventListener("click",l)}const Me=[{id:"h2o",label:"2 H₂ + O₂ → 2 H₂O(g)",equation:"2 H₂(g) + O₂(g) → 2 H₂O(g)",species:[{formula:"H₂",coef:2,side:"r",color:"#0F5C59"},{formula:"O₂",coef:1,side:"r",color:"#DC2626"},{formula:"H₂O(g)",coef:2,side:"p",color:"#2563EB"}]},{id:"nh3",label:"N₂ + 3 H₂ → 2 NH₃",equation:"N₂(g) + 3 H₂(g) → 2 NH₃(g)",species:[{formula:"N₂",coef:1,side:"r",color:"#1D4ED8"},{formula:"H₂",coef:3,side:"r",color:"#0F5C59"},{formula:"NH₃",coef:2,side:"p",color:"#B45309"}]},{id:"c3h8",label:"C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O(g)",equation:"C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)",species:[{formula:"C₃H₈",coef:1,side:"r",color:"#334155"},{formula:"O₂",coef:5,side:"r",color:"#DC2626"},{formula:"CO₂",coef:3,side:"p",color:"#0F5C59"},{formula:"H₂O(g)",coef:4,side:"p",color:"#2563EB"}]}];function ga(t,e){const a=String(t.defaultReaction||"h2o");let n=Me.find(d=>d.id===a)||Me[0],o=10;const l=()=>{e.querySelectorAll("[data-gl-rx]").forEach(g=>{const k=g;k.className=k.dataset.glRx===n.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[10.5px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[10.5px]"});const d=n.species.reduce((g,k)=>g+k.coef,0),c=24,u=8,p=396-c-u*(n.species.length-1);let m=12,f=!1;const x=n.species.map(g=>{const k=[];g.side==="p"&&!f&&(f=!0,k.push(`<text x="${m+9}" y="94" text-anchor="middle" font-size="14" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">→</text>`),m+=c);const w=Math.max(44,Math.round(g.coef/d*p)),C=g.coef*o,S=Array.from({length:g.coef},(A,E)=>{const B=Math.min(g.coef,Math.max(1,Math.floor((w-10)/16))),L=E%B,q=Math.floor(E/B),U=m+w/2-(B-1)*14/2+L*14,T=74+q*16;return`<circle cx="${U}" cy="${T}" r="5.5" fill="${g.color}" class="pk-bob" style="animation-delay:${E*.12}s" />`}).join("");return k.push(`
          <rect x="${m}" y="42" width="${w}" height="86" rx="8" fill="var(--bg-canvas)" stroke="${g.color}" stroke-width="1.8" />
          ${S}
          <text x="${m+w/2}" y="57" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${g.color}">${j(g.formula)}</text>
          <text x="${m+w/2}" y="142" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${C} L</text>
          <text x="${m+w/2}" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">koef ${g.coef}</text>
        `),m+=w+u,k.join("")}).join(""),h=n.species.map(g=>g.coef*o).join(" : "),y=n.species.map(g=>g.coef).join(" : "),v=e.querySelector('[data-role="gl-stage"]');v.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${j(n.equation)} (P, T sama)</text>
        ${x}
        <rect x="12" y="162" width="396" height="17" rx="5" fill="var(--status-ok-bg)" />
        <text x="210" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Rasio Volume = ${h} L  =  Rasio Koefisien (${y})  =  Rasio Molekul (Avogadro)</text>
      </svg>
    `,e.querySelector('[data-role="gl-val"]').textContent=String(o)};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih reaksi gas">
        ${Me.map(d=>`<button type="button" data-gl-rx="${d.id}">${j(d.label)}</button>`).join("")}
      </div>
      <div data-role="gl-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Volume dasar 1 koefisien: <strong class="font-mono" data-role="gl-val">${o}</strong> L</span>
        <input data-role="gl-slider" type="range" min="5" max="30" step="5" value="${o}" class="flex-1 pk-range" />
      </label>
    </div>
  `;const r=e.querySelector('[data-role="gl-slider"]'),s=()=>{o=Number(r.value),l()},i=d=>{const c=d.target.closest("[data-gl-rx]");if(!(c!=null&&c.dataset.glRx))return;const u=Me.find(p=>p.id===c.dataset.glRx);u&&(n=u,l())};return r.addEventListener("input",s),e.addEventListener("click",i),l(),()=>{r.removeEventListener("input",s),e.removeEventListener("click",i)}}function ba(t,e){const a=String(t.mode||"lavoisier-proust");return a==="dalton"?fa(e):a==="gay-lussac-avogadro"?ga(t,e):xa(t,e)}function K(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const ha=["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉"];function Ae(t){return String(t).split("").map(e=>ha[Number(e)]??e).join("")}function ka(t,e){let a=Math.abs(t),n=Math.abs(e);for(;n!==0;){const o=n;n=a%n,a=o}return a||1}const Se=[{id:"na",label:"Na⁺",sym:"Na",charge:1,poly:!1,varCharge:!1,name:"natrium",note:"Gol. IA (muatan tetap +1)"},{id:"ca",label:"Ca²⁺",sym:"Ca",charge:2,poly:!1,varCharge:!1,name:"kalsium",note:"Gol. IIA (muatan tetap +2)"},{id:"al",label:"Al³⁺",sym:"Al",charge:3,poly:!1,varCharge:!1,name:"aluminium",note:"Gol. IIIA (muatan tetap +3)"},{id:"fe2",label:"Fe²⁺",sym:"Fe",charge:2,poly:!1,varCharge:!0,name:"besi(II)",note:"Transisi (muatan ganda)"},{id:"fe3",label:"Fe³⁺",sym:"Fe",charge:3,poly:!1,varCharge:!0,name:"besi(III)",note:"Transisi (muatan ganda)"},{id:"cu2",label:"Cu²⁺",sym:"Cu",charge:2,poly:!1,varCharge:!0,name:"tembaga(II)",note:"Transisi (muatan ganda)"},{id:"nh4",label:"NH₄⁺",sym:"NH₄",charge:1,poly:!0,varCharge:!1,name:"amonium",note:"Kation poliatomik (+1)"}],Ee=[{id:"cl",label:"Cl⁻",sym:"Cl",charge:1,poly:!1,name:"klorida",note:"Halida (−1)"},{id:"o",label:"O²⁻",sym:"O",charge:2,poly:!1,name:"oksida",note:"Oksigen (−2)"},{id:"oh",label:"OH⁻",sym:"OH",charge:1,poly:!0,name:"hidroksida",note:"Poliatomik (−1)"},{id:"so4",label:"SO₄²⁻",sym:"SO₄",charge:2,poly:!0,name:"sulfat",note:"Poliatomik (−2)"},{id:"no3",label:"NO₃⁻",sym:"NO₃",charge:1,poly:!0,name:"nitrat",note:"Poliatomik (−1)"},{id:"co3",label:"CO₃²⁻",sym:"CO₃",charge:2,poly:!0,name:"karbonat",note:"Poliatomik (−2)"},{id:"po4",label:"PO₄³⁻",sym:"PO₄",charge:3,poly:!0,name:"fosfat",note:"Poliatomik (−3)"}];function mt(t){const e=String(t??"").trim().toLowerCase();return e&&Se.find(a=>a.id===e||a.label.toLowerCase()===e||a.sym.toLowerCase()===e)||Se[0]}function xt(t){const e=String(t??"").trim().toLowerCase();return e&&Ee.find(a=>a.id===e||a.label.toLowerCase()===e||a.sym.toLowerCase()===e)||Ee[0]}function va(t,e){let a=mt(t.defaultCation),n=xt(t.defaultAnion);const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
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
          ${Se.map(i=>`<button type="button" data-cat="${K(i.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] transition cursor-pointer">${K(i.label)}</button>`).join("")}
        </div>
      </div>
      <div>
        <div class="text-[10px] font-semibold uppercase tracking-wider text-muted mb-1">2. Anion (−)</div>
        <div class="flex flex-wrap gap-1.5" data-role="an-list">
          ${Ee.map(i=>`<button type="button" data-an="${K(i.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] transition cursor-pointer">${K(i.label)}</button>`).join("")}
        </div>
      </div>
    </div>

    <div data-role="stage" class="rounded-xl border border-hairline bg-canvas p-3 space-y-3"></div>
  `,e.replaceChildren(o);const l=o.querySelector('[data-role="stage"]'),r=()=>{o.querySelectorAll("button[data-cat]").forEach(D=>{const G=D,J=G.dataset.cat===a.id;G.className=J?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"}),o.querySelectorAll("button[data-an]").forEach(D=>{const G=D,J=G.dataset.an===n.id;G.className=J?"px-2.5 py-1 rounded-lg border border-amberlab bg-amberlab text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"});const i=n.charge,d=a.charge,c=ka(i,d),u=i/c,p=d/c,m=u>1?a.poly?`(${a.sym})${Ae(u)}`:`${a.sym}${Ae(u)}`:a.sym,f=p>1?n.poly?`(${n.sym})${Ae(p)}`:`${n.sym}${Ae(p)}`:n.sym,x=`${m}${f}`,h=`${a.name} ${n.name}`,y=u*a.charge,v=p*n.charge,g=76,k=44,w=8,C=Math.max(u,p),S=Math.max(280,C*g+(C-1)*w+120),A=18,E=74,B=Array.from({length:u},(D,G)=>{const J=104+G*(g+w);return`
        <g>
          <rect x="${J}" y="${A}" width="${g}" height="${k}" rx="10" fill="#E6F2F1" stroke="#0F5C59" stroke-width="1.5" />
          <text x="${J+g/2}" y="${A+21}" text-anchor="middle" font-size="13" font-weight="700" fill="#0F5C59" font-family="ui-monospace, monospace">${K(a.label)}</text>
          <text x="${J+g/2}" y="${A+35}" text-anchor="middle" font-size="9.5" fill="#1F4F4D">+${a.charge}</text>
        </g>`}).join(""),L=Array.from({length:p},(D,G)=>{const J=104+G*(g+w);return`
        <g>
          <rect x="${J}" y="${E}" width="${g}" height="${k}" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5" />
          <text x="${J+g/2}" y="${E+21}" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E" font-family="ui-monospace, monospace">${K(n.label)}</text>
          <text x="${J+g/2}" y="${E+35}" text-anchor="middle" font-size="9.5" fill="#92400E">−${n.charge}</text>
        </g>`}).join(""),q=a.poly&&u>1||n.poly&&p>1,U=c>1?`Silang awal ${i} : ${d} disederhanakan ÷ FPB (${c}) → ${u} : ${p}`:`Rasio ${u} : ${p} sudah paling sederhana (FPB = 1)`,T=q?"Aktif — ion poliatomik berjumlah lebih dari 1":a.poly||n.poly?"Tidak perlu — ion poliatomik berjumlah tepat 1":"Tidak perlu — kedua ion monoatomik",O=a.varCharge?`Wajib — ${a.sym} punya lebih dari satu tingkat oksidasi (${a.name})`:`Dilarang — ${a.sym} bermuatan tetap (+${a.charge}), tanpa Romawi`;l.innerHTML=`
      <div class="grid sm:grid-cols-2 gap-3 items-center pb-2.5 border-b border-hairline">
        <div>
          <div class="text-[10px] uppercase tracking-wider text-muted font-semibold">Rumus Empiris Ionik</div>
          <div class="text-2xl font-mono font-bold text-ink tracking-tight" data-role="formula">${K(x)}</div>
        </div>
        <div class="sm:text-right">
          <div class="text-[10px] uppercase tracking-wider text-muted font-semibold">Nama Resmi IUPAC</div>
          <div class="text-lg font-bold text-accent" data-role="iupac-name">${K(h)}</div>
        </div>
      </div>

      <div class="overflow-x-auto">
        <svg viewBox="0 0 ${S} 134" class="w-full max-w-full h-auto" role="img" aria-label="Diagram keseimbangan muatan ${K(x)}">
          <text x="8" y="${A+19}" font-size="10.5" font-weight="600" fill="#0F5C59">Kation × ${u}</text>
          <text x="8" y="${A+34}" font-size="10" fill="#64748B" font-family="ui-monospace, monospace">Total +${y}</text>
          ${B}
          <text x="8" y="${E+19}" font-size="10.5" font-weight="600" fill="#B45309">Anion × ${p}</text>
          <text x="8" y="${E+34}" font-size="10" fill="#64748B" font-family="ui-monospace, monospace">Total −${v}</text>
          ${L}
        </svg>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-surface border border-hairline text-[11px] font-mono">
        <span class="text-ink">Neraca muatan: <strong class="text-accent">+${y}</strong> + (<strong class="text-amberlab">−${v}</strong>) = <strong>0</strong></span>
        <span class="text-muted">${K(a.note)} · ${K(n.note)}</span>
      </div>

      <div class="grid sm:grid-cols-3 gap-2 text-[11px]">
        <div class="rounded-lg border ${c>1?"border-accent/50 bg-accent/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Penyederhanaan FPB</div>
          <div class="text-muted leading-snug mt-0.5">${K(U)}</div>
        </div>
        <div class="rounded-lg border ${q?"border-amberlab/50 bg-amberlab/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Tanda Kurung</div>
          <div class="text-muted leading-snug mt-0.5">${K(T)}</div>
        </div>
        <div class="rounded-lg border ${a.varCharge?"border-accent/50 bg-accent/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Angka Romawi Stock</div>
          <div class="text-muted leading-snug mt-0.5">${K(O)}</div>
        </div>
      </div>
    `},s=i=>{const d=i.target,c=d==null?void 0:d.closest("button[data-cat]");if(c!=null&&c.dataset.cat){a=mt(c.dataset.cat),r();return}const u=d==null?void 0:d.closest("button[data-an]");u!=null&&u.dataset.an&&(n=xt(u.dataset.an),r())};return o.addEventListener("click",s),r(),()=>o.removeEventListener("click",s)}const ze=[{id:"cacl2-ccl4",pill:"CaCl₂ vs CCl₄",heading:"Logam + Nonlogam (Ionik) vs Nonlogam + Nonlogam (Kovalen)",reason:'Ca adalah logam Gol. IIA sehingga CaCl₂ memakai aturan ionik tanpa awalan "di-". Sebaliknya, C dan Cl sama-sama nonlogam sehingga CCl₄ wajib memakai awalan Yunani "tetra-".',wrongNote:'Miskonsepsi umum: menyebut CaCl₂ sebagai "kalsium diklorida".',left:{badge:"IONIK",formula:"CaCl₂",name:"kalsium klorida",subRule:"Tanpa awalan Yunani & tanpa (II)",svgKind:"ionic",dots:[{x:54,y:34,r:15,fill:"#0F5C59",label:"Ca²⁺"},{x:96,y:24,r:11,fill:"#B45309",label:"Cl⁻"},{x:96,y:46,r:11,fill:"#B45309",label:"Cl⁻"}]},right:{badge:"KOVALEN",formula:"CCl₄",name:"karbon tetraklorida",subRule:'Awalan "tetra-" untuk 4 atom Cl',svgKind:"covalent",dots:[{x:75,y:34,r:13,fill:"#334155",label:"C"},{x:46,y:18,r:10,fill:"#0F5C59",label:"Cl"},{x:104,y:18,r:10,fill:"#0F5C59",label:"Cl"},{x:46,y:50,r:10,fill:"#0F5C59",label:"Cl"},{x:104,y:50,r:10,fill:"#0F5C59",label:"Cl"}]}},{id:"co-co2",pill:"CO vs CO₂",heading:'Elisi Huruf Vokal & Larangan Awalan "mono-" pada Unsur Pertama',reason:'Awalan "mono-" tidak pernah dipakai pada unsur pertama (bukan monokarbon). Pada unsur kedua, "mono-" + "oksida" diluluhkan menjadi "monoksida" (bukan "monooksida").',wrongNote:'Miskonsepsi umum: menulis "monokarbon monooksida".',left:{badge:"KOVALEN",formula:"CO",name:"karbon monoksida",subRule:"1 C (tanpa mono-) + 1 O (monoksida)",svgKind:"covalent",dots:[{x:58,y:34,r:13,fill:"#334155",label:"C"},{x:92,y:34,r:12,fill:"#B45309",label:"O"}]},right:{badge:"KOVALEN",formula:"CO₂",name:"karbon dioksida",subRule:"1 C (tanpa mono-) + 2 O (dioksida)",svgKind:"covalent",dots:[{x:75,y:34,r:13,fill:"#334155",label:"C"},{x:44,y:34,r:12,fill:"#B45309",label:"O"},{x:106,y:34,r:12,fill:"#B45309",label:"O"}]}},{id:"n2o4-n2o5",pill:"N₂O₄ vs N₂O₅",heading:"Dua Unsur Nonlogam dengan Indeks Pertama > 1",reason:'Karena jumlah atom N adalah 2 (> 1), unsur pertama memakai awalan "di-". Pada tata nama Indonesia dikenal "tetraoksida / tetroksida" dan "pentaoksida / pentoksida" (peluluhan vokal IUPAC).',wrongNote:"Perhatikan: rasio kovalen TIDAK disederhanakan seperti senyawa ionik (N₂O₄ ≠ NO₂).",left:{badge:"KOVALEN",formula:"N₂O₄",name:"dinitrogen tetraoksida",subRule:"Juga baku: dinitrogen tetroksida",svgKind:"covalent",dots:[{x:58,y:34,r:11,fill:"#0F5C59",label:"N"},{x:92,y:34,r:11,fill:"#0F5C59",label:"N"},{x:38,y:18,r:9,fill:"#B45309",label:"O"},{x:38,y:50,r:9,fill:"#B45309",label:"O"},{x:112,y:18,r:9,fill:"#B45309",label:"O"},{x:112,y:50,r:9,fill:"#B45309",label:"O"}]},right:{badge:"KOVALEN",formula:"N₂O₅",name:"dinitrogen pentaoksida",subRule:"Juga baku: dinitrogen pentoksida",svgKind:"covalent",dots:[{x:53,y:34,r:11,fill:"#0F5C59",label:"N"},{x:97,y:34,r:11,fill:"#0F5C59",label:"N"},{x:75,y:34,r:9,fill:"#B45309",label:"O"},{x:35,y:18,r:9,fill:"#B45309",label:"O"},{x:35,y:50,r:9,fill:"#B45309",label:"O"},{x:115,y:18,r:9,fill:"#B45309",label:"O"},{x:115,y:50,r:9,fill:"#B45309",label:"O"}]}},{id:"fecl2-fecl3",pill:"FeCl₂ vs FeCl₃",heading:"Kation Logam Transisi: Sistem Stock, Bukan Awalan Yunani",reason:'Besi (Fe) adalah logam bermuatan ganda (+2 atau +3). Muatan kation ditandai angka Romawi di dalam kurung tanpa spasi setelah nama logam, bukan awalan "di-" atau "tri-".',wrongNote:'Miskonsepsi umum: menyebut FeCl₃ sebagai "besi triklorida".',left:{badge:"IONIK",formula:"FeCl₂",name:"besi(II) klorida",subRule:"Biloks Fe = +2 (hijau pucat)",svgKind:"ionic",dots:[{x:54,y:34,r:15,fill:"#0F5C59",label:"Fe²⁺"},{x:96,y:23,r:11,fill:"#B45309",label:"Cl⁻"},{x:96,y:45,r:11,fill:"#B45309",label:"Cl⁻"}]},right:{badge:"IONIK",formula:"FeCl₃",name:"besi(III) klorida",subRule:"Biloks Fe = +3 (kuning kecokelatan)",svgKind:"ionic",dots:[{x:52,y:34,r:15,fill:"#92400E",label:"Fe³⁺"},{x:92,y:17,r:10,fill:"#0F5C59",label:"Cl⁻"},{x:106,y:34,r:10,fill:"#0F5C59",label:"Cl⁻"},{x:92,y:51,r:10,fill:"#0F5C59",label:"Cl⁻"}]}},{id:"cuso4-hydrate",pill:"CuSO₄·5H₂O",heading:"Senyawa Hidrat vs Garam Anhidrat (Pengikatan Molekul Air Kristal)",reason:"Tanda titik tengah (·) menandakan 5 molekul H₂O terikat di dalam kisi kristal setiap 1 satuan rumus CuSO₄—bukan operasi perkalian. Saat dipanaskan, air menguap menjadi anhidrat putih.",wrongNote:"Perhatikan: bilangan oksidasi Cu tetap +2 karena H₂O adalah molekul netral (0).",left:{badge:"IONIK",formula:"CuSO₄",name:"tembaga(II) sulfat anhidrat",subRule:"Tanpa air kristal (serbuk putih)",svgKind:"ionic",dots:[{x:56,y:34,r:14,fill:"#64748B",label:"Cu²⁺"},{x:94,y:34,r:15,fill:"#475569",label:"SO₄"}]},right:{badge:"HIDRAT",formula:"CuSO₄·5H₂O",name:"tembaga(II) sulfat pentahidrat",subRule:"5 H₂O kristal (biru azure / terusi)",svgKind:"hydrate",dots:[{x:54,y:34,r:13,fill:"#0F5C59",label:"Cu²⁺"},{x:86,y:34,r:14,fill:"#B45309",label:"SO₄"},{x:118,y:18,r:7,fill:"#2563EB",label:"H₂O"},{x:124,y:34,r:7,fill:"#2563EB",label:"H₂O"},{x:118,y:50,r:7,fill:"#2563EB",label:"H₂O"},{x:30,y:20,r:7,fill:"#2563EB",label:"H₂O"},{x:30,y:48,r:7,fill:"#2563EB",label:"H₂O"}]}}];function ya(t){return t==="IONIK"?"bg-accent/10 text-accent border-accent/30":t==="HIDRAT"?"bg-sky-50 text-sky-800 border-sky-200":"bg-amberlab/10 text-amberlab border-amberlab/30"}function ft(t){const e=t.dots.map(a=>`
        <g>
          <circle cx="${a.x}" cy="${a.y}" r="${a.r}" fill="${a.fill}" opacity="0.92" />
          <text x="${a.x}" y="${a.y+3}" text-anchor="middle" font-size="${a.r<=8?"5.2":"8"}" font-weight="700" fill="#FFFFFF" font-family="ui-monospace, monospace">${K(a.label)}</text>
        </g>`).join("");return`
    <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${ya(t.badge)}">${K(t.badge)}</span>
        <span class="text-base font-mono font-bold text-ink">${K(t.formula)}</span>
      </div>
      <svg viewBox="0 0 150 68" class="w-full h-auto rounded-lg bg-surface border border-hairline/70" role="img" aria-label="Skema partikel ${K(t.formula)}">
        ${e}
      </svg>
      <div>
        <div class="text-sm font-bold text-ink">${K(t.name)}</div>
        <div class="text-[11px] text-muted">${K(t.subRule)}</div>
      </div>
    </div>
  `}function wa(t){let e=ze[0];const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.innerHTML=`
    <div class="space-y-1">
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Pembeda Kovalen, Ionik Stock, &amp; Hidrat</div>
      <div class="text-[11px] text-muted">Pilih pasangan senyawa yang paling sering tertukar dalam ujian tata nama IUPAC.</div>
    </div>
    <div class="flex flex-wrap gap-1.5" data-role="pills">
      ${ze.map(r=>`<button type="button" data-case="${K(r.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer">${K(r.pill)}</button>`).join("")}
    </div>
    <div data-role="stage" class="space-y-2.5"></div>
  `,t.replaceChildren(a);const n=a.querySelector('[data-role="stage"]'),o=()=>{a.querySelectorAll("button[data-case]").forEach(r=>{const s=r,i=s.dataset.case===e.id;s.className=i?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"}),n.innerHTML=`
      <div class="text-xs font-semibold text-ink">${K(e.heading)}</div>
      <div class="grid sm:grid-cols-2 gap-2.5">
        ${ft(e.left)}
        ${ft(e.right)}
      </div>
      <div class="rounded-lg border border-hairline bg-canvas p-2.5 text-[11px] leading-relaxed text-ink">
        <strong>Alasan IUPAC:</strong> ${K(e.reason)}
      </div>
      <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 px-2.5 py-1.5 text-[11px] text-ink">
        ${K(e.wrongNote)}
      </div>
    `},l=r=>{var d;const s=(d=r.target)==null?void 0:d.closest("button[data-case]");if(!(s!=null&&s.dataset.case))return;const i=ze.find(c=>c.id===s.dataset.case);i&&(e=i,o())};return a.addEventListener("click",l),o(),()=>a.removeEventListener("click",l)}function $a(t,e){return String(t.mode||"ionic-builder")==="covalent-hydrates"?wa(e):va(t,e)}function ge(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Be=[{id:"h2o",label:"H₂ + O₂ → H₂O",reactants:[{formula:"H₂",state:"(g)",atoms:{H:2}},{formula:"O₂",state:"(g)",atoms:{O:2}}],products:[{formula:"H₂O",state:"(l)",atoms:{H:2,O:1}}],solved:[2,1,2],note:"Setarakan O dahulu (koefisien H₂O = 2), lalu sesuaikan H₂ = 2. Indeks dalam rumus tidak boleh diubah."},{id:"nh3",label:"N₂ + H₂ → NH₃",reactants:[{formula:"N₂",state:"(g)",atoms:{N:2}},{formula:"H₂",state:"(g)",atoms:{H:2}}],products:[{formula:"NH₃",state:"(g)",atoms:{N:1,H:3}}],solved:[1,3,2],note:"Proses Haber-Bosch: 2 atom N menghasilkan 2 NH₃ (6 atom H), sehingga diperlukan 3 H₂."},{id:"ch4",label:"CH₄ + O₂ → CO₂ + H₂O",reactants:[{formula:"CH₄",state:"(g)",atoms:{C:1,H:4}},{formula:"O₂",state:"(g)",atoms:{O:2}}],products:[{formula:"CO₂",state:"(g)",atoms:{C:1,O:2}},{formula:"H₂O",state:"(g)",atoms:{H:2,O:1}}],solved:[1,2,1,2],note:"Urutan aman pembakaran hidrokarbon: C → H → O."},{id:"fe2o3",label:"Fe + O₂ → Fe₂O₃",reactants:[{formula:"Fe",state:"(s)",atoms:{Fe:1}},{formula:"O₂",state:"(g)",atoms:{O:2}}],products:[{formula:"Fe₂O₃",state:"(s)",atoms:{Fe:2,O:3}}],solved:[4,3,2],note:"KPK atom O antara 2 dan 3 adalah 6 → 3 O₂ dan 2 Fe₂O₃ → 4 Fe."}];function Fa(t,e){const a=String(t.defaultReaction||"h2o");let n=Be.find(i=>i.id===a)||Be[0],o=new Array(n.reactants.length+n.products.length).fill(1);const l=document.createElement("div");l.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",e.replaceChildren(l);const r=()=>{const i={},d={},c=new Set;n.reactants.forEach((x,h)=>{Object.entries(x.atoms).forEach(([y,v])=>{c.add(y),i[y]=(i[y]||0)+v*o[h]})}),n.products.forEach((x,h)=>{const y=n.reactants.length+h;Object.entries(x.atoms).forEach(([v,g])=>{c.add(v),d[v]=(d[v]||0)+g*o[y]})});const u=[...c],p=u.every(x=>(i[x]||0)===(d[x]||0)),m=(x,h)=>x.map((y,v)=>{const g=h+v;return`
            <span class="inline-flex items-center gap-1 rounded-lg border border-hairline bg-canvas px-2 py-1">
              <button type="button" data-step="-1" data-idx="${g}" class="w-5 h-5 rounded bg-subtle text-ink font-mono text-xs hover:border-accent border border-transparent cursor-pointer">−</button>
              <span class="w-5 text-center font-mono font-bold text-accent text-sm">${o[g]}</span>
              <button type="button" data-step="1" data-idx="${g}" class="w-5 h-5 rounded bg-subtle text-ink font-mono text-xs hover:border-accent border border-transparent cursor-pointer">+</button>
              <span class="font-mono font-semibold text-sm text-ink ml-0.5">${ge(y.formula)}<span class="text-[10px] text-muted">${ge(y.state)}</span></span>
            </span>`}).join('<span class="font-mono text-muted font-bold px-0.5">+</span>'),f=u.map(x=>{const h=i[x]||0,y=d[x]||0,v=Math.max(1,h,y),g=h===y;return`
          <div class="space-y-1">
            <div class="flex items-center justify-between text-[11px] font-mono">
              <span class="font-bold text-ink">Atom ${ge(x)}</span>
              <span class="${g?"text-accent font-semibold":"text-amberlab font-semibold"}">${h} kiri · ${y} kanan ${g?"(setara)":"(belum sama)"}</span>
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <div class="h-2.5 rounded-full bg-subtle overflow-hidden flex justify-end">
                <div class="h-full rounded-full ${g?"bg-accent":"bg-amberlab"}" style="width:${Math.round(h/v*100)}%"></div>
              </div>
              <div class="h-2.5 rounded-full bg-subtle overflow-hidden">
                <div class="h-full rounded-full ${g?"bg-accent":"bg-amberlab"}" style="width:${Math.round(y/v*100)}%"></div>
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
        ${Be.map(x=>`<button type="button" data-rx="${ge(x.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${x.id===n.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:text-ink"}">${ge(x.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-surface p-3 flex flex-wrap items-center justify-center gap-1.5">
        ${m(n.reactants,0)}
        <span class="font-mono font-bold text-ink px-1">→</span>
        ${m(n.products,n.reactants.length)}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5">${f}</div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="text-[11px] text-muted flex-1">${ge(n.note)}</p>
        <div class="flex gap-1.5 shrink-0">
          <button type="button" data-action="solve" class="px-2.5 py-1 rounded-lg border border-accent/40 bg-accent/10 text-accent text-[11px] font-semibold cursor-pointer">Tunjukkan Setara</button>
          <button type="button" data-action="reset" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted text-[11px] cursor-pointer">Reset</button>
        </div>
      </div>
    `},s=i=>{var m;const d=i.target,c=d==null?void 0:d.closest("button[data-rx]");if(c!=null&&c.dataset.rx){const f=Be.find(x=>x.id===c.dataset.rx);f&&(n=f,o=new Array(n.reactants.length+n.products.length).fill(1),r());return}const u=d==null?void 0:d.closest("button[data-step]");if((u==null?void 0:u.dataset.idx)!==void 0){const f=Number(u.dataset.idx),x=Number(u.dataset.step);o[f]=Math.max(1,Math.min(8,o[f]+x)),r();return}const p=(m=d==null?void 0:d.closest("button[data-action]"))==null?void 0:m.dataset.action;p==="solve"?(o=[...n.solved],r()):p==="reset"&&(o=new Array(n.reactants.length+n.products.length).fill(1),r())};return l.addEventListener("click",s),r(),()=>l.removeEventListener("click",s)}function Ca(t,e){const a=String(t.variant||"nh3");let n=a==="nh3"?2:.04,o=a==="nh3"?3:.06,l=80;const r=a==="gravimetry",s=r?.1:5,i=r?.1:9,d=r?.01:.5,c=r?.01:.5,u=document.createElement("div");u.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",u.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">${r?"Stoikiometri Pengendapan AgCl & Kadar":"Pereaksi Pembatas & Persen Hasil"}</div>
        <div class="text-[11px] text-muted">${r?"Ag⁺(aq) + Cl⁻(aq) → AgCl(s)↓ (Mr AgCl = 143,3 g/mol)":"N₂(g) + 3 H₂(g) → 2 NH₃(g) (Mr NH₃ = 17 g/mol)"}</div>
      </div>
    </div>
    <div class="grid sm:grid-cols-3 gap-2.5 text-[11px]">
      <label class="space-y-1">
        <div class="flex justify-between font-mono"><span>${r?"n(Ag⁺)":"n(N₂)"}</span><strong data-lbl="a" class="text-accent"></strong></div>
        <input data-in="a" type="range" min="0" max="${s}" step="${d}" value="${n}" class="w-full accent-accent" />
      </label>
      <label class="space-y-1">
        <div class="flex justify-between font-mono"><span>${r?"n(Cl⁻)":"n(H₂)"}</span><strong data-lbl="b" class="text-amberlab"></strong></div>
        <input data-in="b" type="range" min="0" max="${i}" step="${c}" value="${o}" class="w-full accent-accent" />
      </label>
      <label class="space-y-1">
        <div class="flex justify-between font-mono"><span>Persen hasil</span><strong data-lbl="y" class="text-ink"></strong></div>
        <input data-in="y" type="range" min="20" max="100" step="5" value="${l}" class="w-full accent-accent" />
      </label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5"></div>
  `,e.replaceChildren(u);const p=u.querySelector('[data-role="out"]'),m=u.querySelector('[data-lbl="a"]'),f=u.querySelector('[data-lbl="b"]'),x=u.querySelector('[data-lbl="y"]'),h=(g,k=2)=>g.toFixed(k).replace(".",","),y=()=>{const k=r?1:3,w=r?1:2,C=r?143.3:17,S=n/1,A=o/k,E=Math.min(S,A),B=S===A?"Tepat habis (stoikiometris)":S<A?r?"Ag⁺ (pembatas)":"N₂ (pembatas)":r?"Cl⁻ (pembatas)":"H₂ (pembatas)",L=Math.max(0,n-E*1),q=Math.max(0,o-E*k),U=E*w,T=U*C,O=T*(l/100);m.textContent=`${h(n,r?2:1)} mol`,f.textContent=`${h(o,r?2:1)} mol`,x.textContent=`${l}%`;const D=T>0?Math.round(O/T*100):0;p.innerHTML=`
      <div class="grid sm:grid-cols-3 gap-2 text-xs">
        <div class="rounded-lg border border-hairline bg-surface p-2">
          <div class="text-[10px] uppercase tracking-wider text-muted font-mono">Pereaksi Pembatas</div>
          <div class="font-bold text-accent mt-0.5">${ge(B)}</div>
        </div>
        <div class="rounded-lg border border-hairline bg-surface p-2">
          <div class="text-[10px] uppercase tracking-wider text-muted font-mono">Hasil Teoretis</div>
          <div class="font-mono font-bold text-ink mt-0.5">${h(T,2)} g (${h(U,2)} mol)</div>
        </div>
        <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 p-2">
          <div class="text-[10px] uppercase tracking-wider text-muted font-mono">Hasil Aktual (${l}%)</div>
          <div class="font-mono font-bold text-amberlab mt-0.5">${h(O,2)} g</div>
        </div>
      </div>
      <div class="space-y-1 text-[11px] font-mono">
        <div class="flex justify-between text-muted"><span>Perbandingan massa aktual terhadap teoretis</span><span>${D}%</span></div>
        <div class="h-3 rounded-full bg-subtle overflow-hidden">
          <div class="h-full rounded-full bg-accent transition-all" style="width:${D}%"></div>
        </div>
      </div>
      <div class="text-[11px] text-muted font-mono">
        Sisa pereaksi: ${r?"Ag⁺":"N₂"} = ${h(L,r?2:1)} mol · ${r?"Cl⁻":"H₂"} = ${h(q,r?2:1)} mol.
      </div>
    `},v=g=>{const k=g.target;k!=null&&k.dataset.in&&(k.dataset.in==="a"&&(n=Number(k.value)),k.dataset.in==="b"&&(o=Number(k.value)),k.dataset.in==="y"&&(l=Number(k.value)),y())};return u.addEventListener("input",v),y(),()=>u.removeEventListener("input",v)}function Ma(t,e){return String(t.mode||"balancer")==="limiting-yield"?Ca(t,e):Fa(t,e)}function _(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Aa(t){let e=6,a=6;const n={1:"H",2:"He",3:"Li",4:"Be",5:"B",6:"C",7:"N",8:"O",9:"F",10:"Ne",11:"Na",12:"Mg"},o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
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
  `,t.replaceChildren(o);const l=o.querySelector('[data-role="out"]'),r=o.querySelector('[data-lbl="z"]'),s=o.querySelector('[data-lbl="n"]'),i=()=>{const u=e+a,p=n[e]||"X";r.textContent=`${e}`,s.textContent=`${a}`;let m="Bandingkan dengan ¹⁴C (Z=6, A=14, n=8)";e===6&&u===14?m="Referensi: Karbon-14 (radioaktif penentuan umur fosil)":e===6?m="Isotop dengan ¹⁴C (proton Z sama, neutron berbeda)":u===14?m="Isobar dengan ¹⁴C (nomor massa A sama, unsur berbeda)":a===8&&(m="Isoton dengan ¹⁴C (jumlah neutron n = 8 sama)"),l.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="px-3 py-2 rounded-xl border border-accent/40 bg-accent/5 font-mono leading-none flex items-center gap-1">
            <div class="flex flex-col text-right text-xs font-bold text-amberlab"><span>${u}</span><span class="text-accent mt-1">${e}</span></div>
            <div class="text-3xl font-bold text-ink">${_(p)}</div>
          </div>
          <div class="text-xs space-y-0.5">
            <div class="font-semibold text-ink">Atom netral ${_(p)}-${u}</div>
            <div class="font-mono text-muted">p⁺ = ${e} · e⁻ = ${e} · n⁰ = ${a}</div>
            <div class="font-mono text-[11px] text-accent">A = Z + n = ${e} + ${a} = ${u}</div>
          </div>
        </div>
        <div class="text-[11px] rounded-lg border border-hairline bg-surface px-2.5 py-1.5 text-ink">${_(m)}</div>
      </div>
    `},d=u=>{const p=u.target;p!=null&&p.dataset.in&&(p.dataset.in==="z"&&(e=Number(p.value)),p.dataset.in==="n"&&(a=Number(p.value)),i())},c=u=>{var x;const p=(x=u.target)==null?void 0:x.closest("button[data-pre]");if(!(p!=null&&p.dataset.pre))return;const[m,f]=p.dataset.pre.split(",").map(Number);e=m,a=f,o.querySelector('input[data-in="z"]').value=String(e),o.querySelector('input[data-in="n"]').value=String(a),i()};return o.addEventListener("input",d),o.addEventListener("click",c),i(),()=>{o.removeEventListener("input",d),o.removeEventListener("click",c)}}function Ba(t){const e=[{z:6,sym:"C",cfg:"1s² 2s² 2p²",last:"2p²",n:2,l:1,m:"0",s:"+½",sub:"2p",boxes:[["↑","↓"],["↑"],["↑"],[]],note:"Aturan Hund: 2 elektron di 2p menempati orbital berbeda dengan spin sejajar."},{z:7,sym:"N",cfg:"1s² 2s² 2p³",last:"2p³",n:2,l:1,m:"+1",s:"+½",sub:"2p",boxes:[["↑"],["↑"],["↑"]],note:"Subkulit 2p setengah penuh (3 elektron tak berpasangan) — relatif stabil."},{z:8,sym:"O",cfg:"1s² 2s² 2p⁴",last:"2p⁴",n:2,l:1,m:"−1",s:"−½",sub:"2p",boxes:[["↑","↓"],["↑"],["↑"]],note:"Elektron ke-4 mulai berpasangan di orbital m = −1 dengan spin berlawanan."},{z:24,sym:"Cr",cfg:"[Ar] 4s¹ 3d⁵",last:"3d⁵",n:3,l:2,m:"+2",s:"+½",sub:"3d",boxes:[["↑"],["↑"],["↑"],["↑"],["↑"]],note:"Pengecualian kestabilan setengah penuh: [Ar] 4s¹ 3d⁵ (bukan 4s² 3d⁴)."},{z:26,sym:"Fe",cfg:"[Ar] 4s² 3d⁶",last:"3d⁶",n:3,l:2,m:"−2",s:"−½",sub:"3d",boxes:[["↑","↓"],["↑"],["↑"],["↑"],["↑"]],note:"4 elektron tak berpasangan di subkulit 3d menyebabkan Fe bersifat feromagnetik."},{z:29,sym:"Cu",cfg:"[Ar] 4s¹ 3d¹⁰",last:"3d¹⁰",n:3,l:2,m:"+2",s:"−½",sub:"3d",boxes:[["↑","↓"],["↑","↓"],["↑","↓"],["↑","↓"],["↑","↓"]],note:"Pengecualian kestabilan penuh: [Ar] 4s¹ 3d¹⁰ (bukan 4s² 3d⁹)."}];let a=e[0];const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=a.sub==="3d"?5:3,s=r===5?["−2","−1","0","+1","+2"]:["−1","0","+1"],i=Array.from({length:r},(d,c)=>{const u=(a.boxes[c]||[]).join("");return`
        <div class="flex flex-col items-center gap-1">
          <div class="w-11 h-10 rounded-lg border border-accent/50 bg-surface flex items-center justify-center font-mono text-sm font-bold text-ink">${_(u)}</div>
          <span class="font-mono text-[10px] text-muted">m=${s[c]}</span>
        </div>`}).join("");n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Diagram Orbital &amp; Bilangan Kuantum Elektron Terakhir</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map(d=>`<button type="button" data-z="${d.z}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${d.z===a.z?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${d.z} ${d.sym}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-3">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div class="font-mono text-sm font-bold text-ink">${a.z}${a.sym}: ${_(a.cfg)}</div>
          <div class="font-mono text-[11px] text-accent">Elektron terakhir: ${_(a.last)}</div>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-mono text-xs font-semibold text-muted mr-1">${_(a.sub)}</span>
          ${i}
        </div>
        <div class="grid grid-cols-4 gap-2 text-center font-mono text-xs">
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">n (kulit)</div><div class="font-bold text-accent">${a.n}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">l (subkulit)</div><div class="font-bold text-ink">${a.l}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">m (orbital)</div><div class="font-bold text-amberlab">${_(a.m)}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">s (spin)</div><div class="font-bold text-ink">${_(a.s)}</div></div>
        </div>
        <p class="text-[11px] text-muted leading-relaxed">${_(a.note)}</p>
      </div>
    `},l=r=>{var d;const s=(d=r.target)==null?void 0:d.closest("button[data-z]");if(!(s!=null&&s.dataset.z))return;const i=e.find(c=>c.z===Number(s.dataset.z));i&&(a=i,o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Sa(t){const e=[{id:"radius",label:"Jari-jari Atom",unit:"pm",vals:[186,160,143,117,110,104,99],desc:"Menurun ke kanan (muatan inti efektif Z_eff meningkat menarik kulit elektron lebih kuat)."},{id:"ie",label:"Energi Ionisasi 1",unit:"kJ/mol",vals:[496,738,578,787,1012,1e3,1251],desc:"Cenderung naik ke kanan (perhatikan anomali kecil Mg→Al dan P→S karena kestabilan subkulit)."},{id:"en",label:"Keelektronegatifan",unit:"Pauling",vals:[.93,1.31,1.61,1.9,2.19,2.58,3.16],desc:"Meningkat tajam dari logam alkali Na menuju halogen Cl (kecenderungan menarik elektron ikatan)."}],a=["Na","Mg","Al","Si","P","S","Cl"];let n=e[0];const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(o);const l=()=>{const s=Math.max(...n.vals),i=a.map((d,c)=>{const u=Math.max(12,Math.round(n.vals[c]/s*100));return`
        <div class="flex flex-col items-center gap-1 flex-1 min-w-0">
          <span class="font-mono text-[10px] text-ink font-semibold">${n.vals[c]}</span>
          <div class="w-full h-24 rounded-t-lg bg-subtle flex items-end overflow-hidden">
            <div class="w-full rounded-t-lg bg-accent transition-all" style="height:${u}%"></div>
          </div>
          <span class="font-mono text-xs font-bold text-ink">${d}</span>
        </div>`}).join("");o.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Grafik Tren Keperiodikan Periode 3 (Na → Cl)</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map(d=>`<button type="button" data-prop="${d.id}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${d.id===n.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${_(d.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5">
        <div class="text-[10px] font-mono text-muted">Satuan: ${_(n.unit)}</div>
        <div class="flex items-end gap-1.5">${i}</div>
        <p class="text-[11px] text-muted leading-relaxed">${_(n.desc)}</p>
      </div>
    `},r=s=>{var c;const i=(c=s.target)==null?void 0:c.closest("button[data-prop]");if(!(i!=null&&i.dataset.prop))return;const d=e.find(u=>u.id===i.dataset.prop);d&&(n=d,l())};return o.addEventListener("click",r),l(),()=>o.removeEventListener("click",r)}function Ea(t){const e=[{formula:"Na₂O",el:"Na",sifat:"Basa kuat",ikatan:"Ionik",ph:"13",color:"#0F5C59",note:"Bereaksi cepat dengan air membentuk NaOH."},{formula:"MgO",el:"Mg",sifat:"Basa lemah",ikatan:"Ionik",ph:"9",color:"#1A7A75",note:"Sukar larut; dipakai sebagai antasida ringan."},{formula:"Al₂O₃",el:"Al",sifat:"Amfoter",ikatan:"Ionik-kovalen",ph:"7",color:"#64748B",note:"Bereaksi dengan asam (HCl) maupun basa kuat (NaOH)."},{formula:"SiO₂",el:"Si",sifat:"Asam sangat lemah",ikatan:"Kovalen raksasa",ph:"7",color:"#78716C",note:"Tidak larut dalam air; bereaksi dengan NaOH pekat panas."},{formula:"P₄O₁₀",el:"P",sifat:"Asam lemah–sedang",ikatan:"Kovalen",ph:"2",color:"#D97706",note:"Dengan air membentuk H₃PO₄."},{formula:"SO₃",el:"S",sifat:"Asam kuat",ikatan:"Kovalen",ph:"1",color:"#B45309",note:"Dengan air membentuk H₂SO₄ (hujan asam)."},{formula:"Cl₂O₇",el:"Cl",sifat:"Asam sangat kuat",ikatan:"Kovalen",ph:"0,5",color:"#991B1B",note:"Dengan air membentuk HClO₄ (asam perklorat)."}];let a=2;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Perubahan Sifat Asam–Basa Oksida Periode 3</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-ox="${i}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${i===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${_(s.formula)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-mono text-xl font-bold text-ink">${_(r.formula)}</div>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold text-white" style="background:${r.color}">${_(r.sifat)}</span>
        </div>
        <div class="grid sm:grid-cols-2 gap-2 text-xs font-mono">
          <div class="rounded-lg border border-hairline bg-surface p-2"><span class="text-muted">Jenis ikatan:</span> <strong>${_(r.ikatan)}</strong></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><span class="text-muted">Perkiraan pH larutan:</span> <strong>~${_(r.ph)}</strong></div>
        </div>
        <p class="text-[11px] text-muted leading-relaxed">${_(r.note)}</p>
      </div>
    `},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-ox]");(s==null?void 0:s.dataset.ox)!==void 0&&(a=Number(s.dataset.ox),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function La(t,e){const a=String(t.mode||"trends");return a==="isotopes"?Aa(e):a==="quantum"?Ba(e):a==="period3-oxides"?Ea(e):Sa(e)}function be(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ha(t){let e=300,a=!1;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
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
  `,t.replaceChildren(n);const o=n.querySelector('[data-role="out"]'),l=n.querySelector('[data-lbl="t"]'),r=()=>{l.textContent=`${e} K`,n.querySelectorAll("button[data-cat]").forEach(f=>{const x=f,h=x.dataset.cat==="on"===a;x.className=h?"px-2.5 py-1.5 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold cursor-pointer":"px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas text-muted text-[11px] cursor-pointer"});const d=a?162:210,c=(e-250)/250,u=76+c*52,p=40+c*22,m=Math.min(85,Math.round(8+c*34+(a?24:0)));o.innerHTML=`
      <svg viewBox="0 0 320 120" class="w-full h-auto" role="img" aria-label="Kurva Maxwell-Boltzmann">
        <line x1="24" y1="100" x2="304" y2="100" stroke="#94A3B8" stroke-width="1.2" />
        <line x1="24" y1="16" x2="24" y2="100" stroke="#94A3B8" stroke-width="1.2" />
        <path d="M24,100 Q${u-18},${p-22} ${u},${p} T295,98" fill="rgba(15,92,89,0.12)" stroke="#0F5C59" stroke-width="2" />
        <line x1="${d}" y1="16" x2="${d}" y2="100" stroke="${a?"#B45309":"#DC2626"}" stroke-width="2" stroke-dasharray="4 3" />
        <text x="${d+4}" y="26" font-size="9.5" font-weight="700" fill="${a?"#B45309":"#DC2626"}" font-family="ui-monospace, monospace">${a?"Ea katalis":"Ea awal"}</text>
        <text x="164" y="114" font-size="9.5" text-anchor="middle" fill="#64748B">Energi Kinetik Molekul →</text>
      </svg>
      <div class="grid sm:grid-cols-2 gap-2 text-xs font-mono">
        <div class="rounded-lg border border-hairline bg-surface p-2">Fraksi tumbukan efektif (E ≥ Ea): <strong class="text-accent">${m}%</strong></div>
        <div class="rounded-lg border border-hairline bg-surface p-2">Status Ea: <strong class="${a?"text-amberlab":"text-ink"}">${a?"Turun (jalur baru)":"Tetap"}</strong></div>
      </div>
    `},s=d=>{const c=d.target;(c==null?void 0:c.dataset.in)==="t"&&(e=Number(c.value),r())},i=d=>{var u;const c=(u=d.target)==null?void 0:u.closest("button[data-cat]");c!=null&&c.dataset.cat&&(a=c.dataset.cat==="on",r())};return n.addEventListener("input",s),n.addEventListener("click",i),r(),()=>{n.removeEventListener("input",s),n.removeEventListener("click",i)}}function Na(t){const e=[{o:0,label:"Orde 0",eq:"v = k",half:"t₁/₂ = [A]₀ / (2k)",pts:"20,20 120,45 220,70 300,90",note:"Laju konstan; tidak dipengaruhi perubahan konsentrasi [A]."},{o:1,label:"Orde 1",eq:"v = k[A]",half:"t₁/₂ = 0,693 / k (konstan!)",pts:"20,20 75,46 130,65 185,78 240,87 300,93",note:"Waktu paruh t₁/₂ tetap berapa pun konsentrasi awal [A]₀."},{o:2,label:"Orde 2",eq:"v = k[A]²",half:"t₁/₂ = 1 / (k[A]₀)",pts:"20,20 48,54 88,73 145,84 220,91 300,94",note:"Konsentrasi awal digandakan → laju menjadi 4× lipat; t₁/₂ berbanding terbalik dengan [A]₀."}];let a=e[1];const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Profil Peluruhan Konsentrasi &amp; Waktu Paruh per Orde</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map(r=>`<button type="button" data-ord="${r.o}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${r.o===a.o?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${be(r.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="flex flex-wrap justify-between gap-2 font-mono text-xs">
          <strong class="text-ink">${be(a.eq)}</strong>
          <strong class="text-amberlab">${be(a.half)}</strong>
        </div>
        <svg viewBox="0 0 320 112" class="w-full h-auto" role="img" aria-label="Kurva ${be(a.label)}">
          <line x1="20" y1="96" x2="306" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <line x1="20" y1="12" x2="20" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <polyline points="${a.pts}" fill="none" stroke="#0F5C59" stroke-width="2.5" />
          <text x="163" y="109" font-size="9.5" text-anchor="middle" fill="#64748B">Waktu (t) →</text>
          <text x="26" y="18" font-size="9.5" fill="#0F5C59">[A]</text>
        </svg>
        <p class="text-[11px] text-muted">${be(a.note)}</p>
      </div>
    `},l=r=>{var d;const s=(d=r.target)==null?void 0:d.closest("button[data-ord]");if((s==null?void 0:s.dataset.ord)===void 0)return;const i=e.find(c=>c.o===Number(s.dataset.ord));i&&(a=i,o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function ja(t){let e="normal";const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(a);const n=()=>{const l=e==="noncomp"?56:86,r=e==="comp"?68:28,s=[];for(let c=0;c<=260;c+=20){const u=c/2,p=l*u/(r+u);s.push(`${24+c},${96-p}`)}const i=[];for(let c=0;c<=260;c+=20){const u=c/2,p=86*u/(28+u);i.push(`${24+c},${96-p}`)}const d=e==="normal"?{title:"Enzim Normal",desc:"Vmax tetap, Km menunjukkan afinitas substrat (Km kecil = afinitas tinggi)."}:e==="comp"?{title:"Inhibitor Kompetitif",desc:"Bersaing di sisi aktif: Km naik (terlihat), tetapi Vmax tetap tercapai pada [S] sangat tinggi."}:{title:"Inhibitor Nonkompetitif",desc:"Mengikat sisi alosterik: Vmax turun, tetapi nilai Km tidak berubah."};a.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Kinetika Enzim Michaelis–Menten</div>
      <div class="flex flex-wrap gap-1.5">
        ${[["normal","Normal"],["comp","Inhibitor Kompetitif"],["noncomp","Inhibitor Nonkompetitif"]].map(([c,u])=>`<button type="button" data-mm="${c}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${c===e?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${u}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <svg viewBox="0 0 304 112" class="w-full h-auto" role="img" aria-label="Kurva Michaelis-Menten">
          <line x1="24" y1="96" x2="292" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <line x1="24" y1="8" x2="24" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <polyline points="${i.join(" ")}" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3" />
          <polyline points="${s.join(" ")}" fill="none" stroke="#0F5C59" stroke-width="2.5" />
          <text x="158" y="109" font-size="9.5" text-anchor="middle" fill="#64748B">Konsentrasi Substrat [S] →</text>
          <text x="30" y="18" font-size="9" fill="#0F5C59">v</text>
        </svg>
        <div class="text-xs font-semibold text-ink">${be(d.title)}</div>
        <p class="text-[11px] text-muted">${be(d.desc)}</p>
      </div>
    `},o=l=>{var s;const r=(s=l.target)==null?void 0:s.closest("button[data-mm]");r!=null&&r.dataset.mm&&(e=r.dataset.mm,n())};return a.addEventListener("click",o),n(),()=>a.removeEventListener("click",o)}function Ta(t,e){const a=String(t.mode||"collision-arrhenius");return a==="rate-law"?Na(e):a==="enzyme-mm"?ja(e):Ha(e)}function ae(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Oa(t){let e=2,a=50,n=250,o=!1;const l=document.createElement("div");l.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",l.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Pengenceran &amp; Gerak Ion Na⁺/Cl⁻ (M₁·V₁ = M₂·V₂)</div>
      <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">Jeda Animasi</button>
    </div>
    <div class="grid sm:grid-cols-3 gap-2.5 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>M₁ (awal)</span><strong data-lbl="m1" class="text-accent"></strong></div><input data-in="m1" type="range" min="0.5" max="6" step="0.5" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>V₁ (mL)</span><strong data-lbl="v1" class="text-ink"></strong></div><input data-in="v1" type="range" min="10" max="100" step="10" value="${a}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>V₂ (total mL)</span><strong data-lbl="v2" class="text-amberlab"></strong></div><input data-in="v2" type="range" min="100" max="500" step="50" value="${n}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5"></div>
  `,t.replaceChildren(l);const r=l.querySelector('[data-role="out"]'),s=l.querySelector('button[data-action="toggle-anim"]'),i=()=>{const u=Math.max(a,n),p=e*a/u,m=u-a,f=Math.min(1,Math.max(.28,u/500)),x=Math.round(92-f*66),h=92-x-16,y=Math.min(6,Math.max(2,Math.round(e*a/50))),v=[];for(let g=0;g<y;g++){const k=x+12+(g*29+7)%Math.max(12,h),w=52+(g*41+11)%210,C=x+12+(g*23+17)%Math.max(12,h),S=64+(g*53+29)%200,A=g%2===0?"pk-drift-a":"pk-drift-b",E=g%2===0?"pk-drift-b":"pk-drift-a";v.push(`<g class="${A}" style="animation-delay:${(g*.28).toFixed(2)}s"><circle cx="${w}" cy="${k}" r="8" fill="#7C3AED" stroke="#4C1D95" stroke-width="1.2"/><text x="${w}" y="${k+2.8}" font-size="6.4" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Na⁺</text></g>`),v.push(`<g class="${E}" style="animation-delay:${(g*.31).toFixed(2)}s"><circle cx="${S}" cy="${C}" r="9" fill="#15803D" stroke="#14532D" stroke-width="1.2"/><text x="${S}" y="${C+3}" font-size="6.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Cl⁻</text></g>`)}l.querySelector('[data-lbl="m1"]').textContent=`${e.toFixed(1).replace(".",",")} M`,l.querySelector('[data-lbl="v1"]').textContent=`${a} mL`,l.querySelector('[data-lbl="v2"]').textContent=`${u} mL`,r.innerHTML=`
      <div class="${o?"pk-anim-paused":""}">
        <svg viewBox="0 0 320 104" class="w-full h-24" role="img" aria-label="Gelas kimia animasi ion Na+ dan Cl- saat pengenceran">
          <rect x="34" y="${x}" width="252" height="${92-x}" fill="#38BDF8" opacity="0.24"/>
          <path d="M30,18 L34,90 Q34,94 40,94 L280,94 Q286,94 286,90 L290,18" fill="none" stroke="#0F5C59" stroke-width="2.2"/>
          <line x1="34" y1="${x}" x2="286" y2="${x}" stroke="#0284C7" stroke-width="1.6"/>
          ${v.join("")}
          <text x="160" y="14" font-size="8" text-anchor="middle" fill="#0369A1" font-family="ui-monospace, monospace" font-weight="700">Jumlah pasangan ion TETAP (${y} Na⁺ + ${y} Cl⁻) · Volume = ${u} mL</text>
        </svg>
        <div class="flex flex-wrap gap-x-4 gap-y-1 text-[10.5px] text-muted pt-1 border-t border-hairline">
          <span class="inline-flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#7C3AED"></span>Kation Na⁺ (bergerak bebas)</span>
          <span class="inline-flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#15803D"></span>Anion Cl⁻ (bergerak bebas)</span>
          <span class="inline-flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 rounded-full bg-sky-400/50 border border-sky-600"></span>Pelarut H₂O</span>
        </div>
      </div>
      <div class="grid sm:grid-cols-3 gap-2 text-xs font-mono">
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Mol zat terlarut</div><div class="font-bold text-ink">${(e*a/1e3).toFixed(3).replace(".",",")} mol (tetap)</div></div>
        <div class="rounded-lg border border-accent/40 bg-accent/5 p-2"><div class="text-[10px] text-muted">Konsentrasi akhir M₂</div><div class="font-bold text-accent">${p.toFixed(2).replace(".",",")} M</div></div>
        <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 p-2"><div class="text-[10px] text-muted">Volume air ditambahkan</div><div class="font-bold text-amberlab">${m} mL</div></div>
      </div>`},d=u=>{const p=u.target;p!=null&&p.dataset.in&&(p.dataset.in==="m1"&&(e=Number(p.value)),p.dataset.in==="v1"&&(a=Number(p.value)),p.dataset.in==="v2"&&(n=Number(p.value)),i())},c=u=>{var p;(p=u.target)!=null&&p.closest('button[data-action="toggle-anim"]')&&(o=!o,s.textContent=o?"Putar Animasi":"Jeda Animasi",i())};return l.addEventListener("input",d),l.addEventListener("click",c),i(),()=>{l.removeEventListener("input",d),l.removeEventListener("click",c)}}function Pa(t){let e=0;const a=4.74,n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Uji Ketahanan pH Buffer (CH₃COOH / CH₃COO⁻ · pKa = 4,74)</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Penambahan Asam/Basa kuat (mol/L)</span><strong data-lbl="add" class="text-accent"></strong></div>
      <input data-in="add" type="range" min="-0.05" max="0.05" step="0.01" value="0" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(n);const o=n.querySelector('[data-role="out"]'),l=()=>{const s=Math.max(.01,.1+e),i=Math.max(.01,.1-e),d=a+Math.log10(i/s),c=Math.abs(e)<.001?7:e>0?-Math.log10(e):14+Math.log10(-e),u=Math.abs(e)<.001?"0,00 mol (awal)":e>0?`+${e.toFixed(2).replace(".",",")} mol H⁺`:`+${(-e).toFixed(2).replace(".",",")} mol OH⁻`;n.querySelector('[data-lbl="add"]').textContent=u,o.innerHTML=`
      <div class="grid sm:grid-cols-2 gap-2.5 text-xs">
        <div class="rounded-lg border border-accent/40 bg-accent/5 p-2.5">
          <div class="text-[10px] font-mono uppercase text-muted">pH Larutan Buffer</div>
          <div class="text-2xl font-mono font-bold text-accent">${d.toFixed(2).replace(".",",")}</div>
          <div class="text-[11px] font-mono text-muted">[HA]=${s.toFixed(2)} M · [A⁻]=${i.toFixed(2)} M</div>
        </div>
        <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 p-2.5">
          <div class="text-[10px] font-mono uppercase text-muted">Pembanding: Air Murni</div>
          <div class="text-2xl font-mono font-bold text-amberlab">${c.toFixed(2).replace(".",",")}</div>
          <div class="text-[11px] text-muted">Berubah drastis tanpa pasangan asam–basa konjugasi.</div>
        </div>
      </div>`},r=s=>{const i=s.target;(i==null?void 0:i.dataset.in)==="add"&&(e=Number(i.value),l())};return n.addEventListener("input",r),l(),()=>n.removeEventListener("input",r)}function za(t){const e=[{formula:"NaCl",jenis:"AK + BK",sifat:"Netral (pH = 7)",hyd:"Tidak terhidrolisis",note:"Ion Na⁺ dan Cl⁻ tidak bereaksi dengan air."},{formula:"CH₃COONa",jenis:"AL + BK",sifat:"Basa (pH > 7)",hyd:"Hidrolisis parsial anion",note:"CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (melepas OH⁻)."},{formula:"NH₄Cl",jenis:"AK + BL",sifat:"Asam (pH < 7)",hyd:"Hidrolisis parsial kation",note:"NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ (melepas H₃O⁺)."},{formula:"CH₃COONH₄",jenis:"AL + BL",sifat:"Tergantung Ka vs Kb",hyd:"Hidrolisis total",note:"Ka ≈ Kb (1,8×10⁻⁵) → pH ≈ 7; bila Ka > Kb bersifat asam."}];let a=1;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Penguji Sifat Hidrolisis 4 Jenis Garam</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-s="${i}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${i===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${ae(s.formula)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 text-xs">
        <div class="flex flex-wrap justify-between gap-2">
          <strong class="font-mono text-lg text-ink">${ae(r.formula)} (${ae(r.jenis)})</strong>
          <span class="px-2.5 py-0.5 rounded-full border border-accent/40 bg-accent/10 font-mono text-accent font-semibold">${ae(r.sifat)}</span>
        </div>
        <div class="font-mono text-amberlab">${ae(r.hyd)}</div>
        <p class="text-[11px] text-muted">${ae(r.note)}</p>
      </div>`},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-s]");(s==null?void 0:s.dataset.s)!==void 0&&(a=Number(s.dataset.s),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Da(t){let e=-5,a=-5;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Detektor Pengendapan AgCl (Ksp = 1,8 × 10⁻¹⁰)</div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>[Ag⁺] = 10ˣ M</span><strong data-lbl="ag" class="text-accent"></strong></div><input data-in="ag" type="range" min="-8" max="-2" step="0.5" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>[Cl⁻] = 10ʸ M</span><strong data-lbl="cl" class="text-amberlab"></strong></div><input data-in="cl" type="range" min="-8" max="-2" step="0.5" value="${a}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(n);const o=n.querySelector('[data-role="out"]'),l=()=>{const s=e+a,i=Math.pow(10,s),d=18e-11,c=i<d*.99?{lbl:"BELUM JENUH (Larut sempurna)",cls:"text-accent",desc:"Qsp < Ksp — ion tetap larut tanpa endapan."}:i>d*1.01?{lbl:"LEWAT JENUH (Terbentuk endapan AgCl↓)",cls:"text-amberlab",desc:"Qsp > Ksp — reaksi bergeser membentuk padatan putih AgCl."}:{lbl:"TEPAT JENUH (Setimbang)",cls:"text-ink",desc:"Qsp = Ksp — batas tepat mulai mengendap."};n.querySelector('[data-lbl="ag"]').textContent=`10^${e} M`,n.querySelector('[data-lbl="cl"]').textContent=`10^${a} M`,o.innerHTML=`
      <div class="space-y-1.5 text-xs">
        <div class="font-mono">Qsp = [Ag⁺][Cl⁻] = <strong>${i.toExponential(1)}</strong> · Ksp = <strong>1,8×10⁻¹⁰</strong></div>
        <div class="font-bold ${c.cls}">${ae(c.lbl)}</div>
        <p class="text-[11px] text-muted">${ae(c.desc)}</p>
      </div>`},r=s=>{const i=s.target;i!=null&&i.dataset.in&&(i.dataset.in==="ag"&&(e=Number(i.value)),i.dataset.in==="cl"&&(a=Number(i.value)),l())};return n.addEventListener("input",r),l(),()=>n.removeEventListener("input",r)}function Ia(t){const e=[{id:"larutan",label:"Larutan Sejati",size:"< 1 nm",tyndall:"Tidak menghamburkan cahaya",sep:"Tak dapat disaring",ex:"Air garam, larutan gula"},{id:"koloid",label:"Koloid",size:"1–100 nm",tyndall:"Efek Tyndall positif (tampak berkas)",sep:"Hanya penyaring ultra",ex:"Susu, santan, kabut, asap"},{id:"suspensi",label:"Suspensi",size:"> 100 nm",tyndall:"Keruh / mengendap",sep:"Dapat disaring kertas saring",ex:"Air kopi, pasir + air"}];let a=1;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a],s=a===0?.08:a===1?.72:.35;n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Perbandingan Larutan, Koloid &amp; Suspensi (Uji Tyndall)</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,d)=>`<button type="button" data-c="${d}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${d===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${ae(i.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5">
        <svg viewBox="0 0 300 72" class="w-full h-auto rounded-lg bg-slate-900" role="img" aria-label="Berkas cahaya ${ae(r.label)}">
          <rect x="8" y="28" width="26" height="16" rx="3" fill="#475569" />
          <rect x="92" y="10" width="116" height="52" rx="6" fill="rgba(226,232,240,0.16)" stroke="#CBD5E1" />
          <line x1="34" y1="36" x2="92" y2="36" stroke="#FBBF24" stroke-width="5" opacity="0.85" />
          <line x1="92" y1="36" x2="208" y2="36" stroke="#FDE047" stroke-width="${a===1?10:5}" opacity="${s}" />
          <line x1="208" y1="36" x2="290" y2="36" stroke="#FBBF24" stroke-width="4" opacity="${a===2?.2:.8}" />
        </svg>
        <div class="grid sm:grid-cols-3 gap-2 text-[11px]">
          <div class="rounded-lg border border-hairline bg-surface p-2"><strong>Ukuran:</strong> ${ae(r.size)}</div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><strong>Uji Tyndall:</strong> ${ae(r.tyndall)}</div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><strong>Contoh:</strong> ${ae(r.ex)}</div>
        </div>
      </div>`},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-c]");(s==null?void 0:s.dataset.c)!==void 0&&(a=Number(s.dataset.c),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Ka(t,e){const a=String(t.mode||"buffer");return a==="dilution-electrolyte"?Oa(e):a==="hydrolysis"?za(e):a==="ksp"?Da(e):a==="colloid"?Ia(e):Pa(e)}function te(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ra(t){const e=[{label:"Cl₂ (Cl–Cl)",en1:3.16,en2:3.16,jenis:"Kovalen Nonpolar",note:"ΔEN = 0; pasangan elektron ikatan tertarik sama kuat di tengah kedua atom Cl.",legend:[{color:"#15803D",text:"Atom Klorin (Cl)"},{color:"#F59E0B",text:"Pasangan elektron ikatan (2 e⁻)"}],svg:`<svg viewBox="0 0 320 96" class="w-full h-24" role="img" aria-label="Ikatan kovalen nonpolar Cl2">
        <rect x="8" y="6" width="304" height="84" rx="10" fill="rgba(21,128,61,0.05)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <ellipse cx="160" cy="48" rx="68" ry="26" fill="rgba(21,128,61,0.12)" stroke="#15803D" stroke-dasharray="3 2"/>
        <g class="pk-vibrate">
          <circle cx="116" cy="48" r="18" fill="#15803D" stroke="#14532D" stroke-width="1.8"/>
          <text x="116" y="52" font-size="11" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Cl</text>
        </g>
        <g class="pk-vibrate" style="animation-delay:0.2s">
          <circle cx="204" cy="48" r="18" fill="#15803D" stroke="#14532D" stroke-width="1.8"/>
          <text x="204" y="52" font-size="11" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Cl</text>
        </g>
        <g class="pk-e-share">
          <circle cx="160" cy="42" r="6" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
          <text x="160" y="45" font-size="6.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">e⁻</text>
          <circle cx="160" cy="56" r="6" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
          <text x="160" y="59" font-size="6.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">e⁻</text>
        </g>
        <text x="160" y="84" font-size="8" text-anchor="middle" fill="#14532D" font-family="ui-monospace, monospace">Awan elektron simetris (dipol = 0)</text>
      </svg>`},{label:"HCl (H–Cl)",en1:2.2,en2:3.16,jenis:"Kovalen Polar",note:"ΔEN = 0,96; elektron lebih tertarik ke Cl (δ−) sehingga H bermuatan parsial positif (δ+).",legend:[{color:"#F8FAFC",text:"Atom Hidrogen (H, δ⁺)"},{color:"#15803D",text:"Atom Klorin (Cl, δ⁻)"},{color:"#F59E0B",text:"Pasangan elektron tertarik ke Cl"}],svg:`<svg viewBox="0 0 320 96" class="w-full h-24" role="img" aria-label="Ikatan kovalen polar HCl">
        <rect x="8" y="6" width="304" height="84" rx="10" fill="rgba(14,165,233,0.05)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <ellipse cx="176" cy="48" rx="68" ry="26" fill="rgba(2,132,199,0.12)" stroke="#0284C7" stroke-dasharray="3 2"/>
        <line x1="126" y1="19" x2="196" y2="19" stroke="#B45309" stroke-width="1.8"/>
        <line x1="132" y1="14" x2="132" y2="24" stroke="#B45309" stroke-width="1.8"/>
        <polygon points="194,15 204,19 194,23" fill="#B45309"/>
        <text x="160" y="13" font-size="7.5" text-anchor="middle" fill="#B45309" font-family="ui-monospace, monospace" font-weight="700">momen dipol (+→)</text>
        <g class="pk-vibrate">
          <circle cx="118" cy="48" r="13" fill="#F8FAFC" stroke="#475569" stroke-width="1.8"/>
          <text x="118" y="51.5" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F172A" font-family="ui-monospace, monospace">H</text>
          <text x="98" y="42" font-size="9" font-weight="700" fill="#DC2626" font-family="ui-monospace, monospace">δ⁺</text>
        </g>
        <g class="pk-vibrate" style="animation-delay:0.25s">
          <circle cx="196" cy="48" r="19" fill="#15803D" stroke="#14532D" stroke-width="1.8"/>
          <text x="196" y="52" font-size="11" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Cl</text>
          <text x="220" y="42" font-size="9" font-weight="700" fill="#0284C7" font-family="ui-monospace, monospace">δ⁻</text>
        </g>
        <g class="pk-e-share">
          <circle cx="164" cy="42" r="5.8" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
          <text x="164" y="45" font-size="6.2" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">e⁻</text>
          <circle cx="164" cy="56" r="5.8" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
          <text x="164" y="59" font-size="6.2" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">e⁻</text>
        </g>
        <text x="160" y="84" font-size="8" text-anchor="middle" fill="#0369A1" font-family="ui-monospace, monospace">Pasangan elektron bergeser ke Cl (lebih elektronegatif)</text>
      </svg>`},{label:"H₂O (O–H)",en1:2.2,en2:3.44,jenis:"Kovalen Polar (Ikatan H)",note:"ΔEN = 1,24; bentuk bengkok menghasilkan dipol netto kuat dan ikatan hidrogen antarmolekul.",legend:[{color:"#DC2626",text:"Atom Oksigen (O, δ⁻)"},{color:"#F8FAFC",text:"Atom Hidrogen (H, δ⁺)"},{color:"#0284C7",text:"Garis putus: ikatan hidrogen antarmolekul"}],svg:`<svg viewBox="0 0 320 96" class="w-full h-24" role="img" aria-label="Dua molekul air H2O terhubung ikatan hidrogen">
        <rect x="8" y="6" width="304" height="84" rx="10" fill="rgba(220,38,38,0.04)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <g class="pk-drift-a">
          <line x1="88" y1="42" x2="66" y2="62" stroke="#475569" stroke-width="2.5"/>
          <line x1="88" y1="42" x2="112" y2="54" stroke="#475569" stroke-width="2.5"/>
          <circle cx="88" cy="42" r="13" fill="#DC2626" stroke="#991B1B" stroke-width="1.6"/>
          <text x="88" y="45.5" font-size="9.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">O</text>
          <text x="72" y="29" font-size="8" font-weight="700" fill="#0284C7" font-family="ui-monospace, monospace">δ⁻</text>
          <circle cx="64" cy="63" r="8.5" fill="#F8FAFC" stroke="#475569" stroke-width="1.5"/>
          <text x="64" y="66" font-size="8" font-weight="700" text-anchor="middle" fill="#0F172A" font-family="ui-monospace, monospace">H</text>
          <circle cx="114" cy="55" r="8.5" fill="#F8FAFC" stroke="#475569" stroke-width="1.5"/>
          <text x="114" y="58" font-size="8" font-weight="700" text-anchor="middle" fill="#0F172A" font-family="ui-monospace, monospace">H</text>
          <text x="116" y="44" font-size="7.5" font-weight="700" fill="#DC2626" font-family="ui-monospace, monospace">δ⁺</text>
        </g>
        <line x1="126" y1="53" x2="196" y2="44" stroke="#0284C7" stroke-width="2.4" stroke-dasharray="5 4" class="pk-hbond-pulse"/>
        <text x="161" y="40" font-size="7.5" text-anchor="middle" fill="#0284C7" font-family="ui-monospace, monospace" font-weight="700">Ikatan H</text>
        <g class="pk-drift-b" style="animation-delay:0.4s">
          <line x1="212" y1="42" x2="236" y2="62" stroke="#475569" stroke-width="2.5"/>
          <line x1="212" y1="42" x2="238" y2="29" stroke="#475569" stroke-width="2.5"/>
          <circle cx="212" cy="42" r="13" fill="#DC2626" stroke="#991B1B" stroke-width="1.6"/>
          <text x="212" y="45.5" font-size="9.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">O</text>
          <text x="200" y="28" font-size="8" font-weight="700" fill="#0284C7" font-family="ui-monospace, monospace">δ⁻</text>
          <circle cx="238" cy="63" r="8.5" fill="#F8FAFC" stroke="#475569" stroke-width="1.5"/>
          <text x="238" y="66" font-size="8" font-weight="700" text-anchor="middle" fill="#0F172A" font-family="ui-monospace, monospace">H</text>
          <circle cx="240" cy="28" r="8.5" fill="#F8FAFC" stroke="#475569" stroke-width="1.5"/>
          <text x="240" y="31" font-size="8" font-weight="700" text-anchor="middle" fill="#0F172A" font-family="ui-monospace, monospace">H</text>
        </g>
        <text x="160" y="84" font-size="8" text-anchor="middle" fill="#0F5C59" font-family="ui-monospace, monospace">Molekul H₂O bengkok (104,5°) membentuk jaringan ikatan H</text>
      </svg>`},{label:"NaCl (Na⁺Cl⁻)",en1:.93,en2:3.16,jenis:"Ionik",note:"ΔEN = 2,23 (> 1,7); atom Na melepas 1 elektron ke Cl sehingga terbentuk kation Na⁺ dan anion Cl⁻ yang saling tarik elektrostatik.",legend:[{color:"#7C3AED",text:"Kation Natrium (Na⁺, melepas e⁻)"},{color:"#15803D",text:"Anion Klorida (Cl⁻, menerima e⁻)"},{color:"#F59E0B",text:"Elektron yang ditransfer (e⁻)"}],svg:`<svg viewBox="0 0 320 96" class="w-full h-24" role="img" aria-label="Animasi serah terima elektron pada ikatan ionik NaCl">
        <rect x="8" y="6" width="304" height="84" rx="10" fill="rgba(124,58,237,0.05)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <path d="M108,42 Q160,12 204,40" fill="none" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="158" y="20" font-size="7.5" text-anchor="middle" fill="#B45309" font-family="ui-monospace, monospace" font-weight="700">transfer 1 e⁻</text>
        <g class="pk-vibrate">
          <circle cx="94" cy="48" r="18" fill="#7C3AED" stroke="#4C1D95" stroke-width="1.8"/>
          <text x="94" y="52" font-size="10.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Na⁺</text>
        </g>
        <g class="pk-vibrate" style="animation-delay:0.25s">
          <circle cx="222" cy="48" r="21" fill="#15803D" stroke="#14532D" stroke-width="1.8"/>
          <text x="222" y="52" font-size="11" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Cl⁻</text>
        </g>
        <g class="pk-e-transfer">
          <circle cx="104" cy="42" r="6.8" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
          <text x="104" y="45" font-size="7" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">e⁻</text>
        </g>
        <line x1="118" y1="54" x2="195" y2="54" stroke="#7C3AED" stroke-width="1.6" stroke-dasharray="3 3" class="pk-hbond-pulse"/>
        <text x="158" y="66" font-size="7.5" text-anchor="middle" fill="#5B21B6" font-family="ui-monospace, monospace">gaya tarik elektrostatik</text>
        <text x="160" y="84" font-size="8" text-anchor="middle" fill="#475569" font-family="ui-monospace, monospace">Serah-terima elektron membentuk pasangan &amp; kisi ion Na⁺Cl⁻</text>
      </svg>`}];let a=3,n=!1;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(o);const l=()=>{const s=e[a],i=Math.abs(s.en2-s.en1),d=Math.min(96,Math.round(i/3*100)),c=s.legend.map(u=>`<span class="inline-flex items-center gap-1.5 text-[10.5px] text-muted"><span class="inline-block w-2.5 h-2.5 rounded-full shrink-0" style="background:${u.color};border:1px solid rgba(0,0,0,0.2)"></span>${te(u.text)}</span>`).join("");o.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Animasi Ikatan &amp; Skala Keelektronegatifan (ΔEN)</div>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">${n?"Putar Animasi":"Jeda Animasi"}</button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((u,p)=>`<button type="button" data-p="${p}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${p===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${te(u.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5 ${n?"pk-anim-paused":""}">
        ${s.svg}
        <div class="flex flex-wrap gap-x-3 gap-y-1 pb-2 border-b border-hairline">${c}</div>
        <div class="relative h-4 rounded-full bg-gradient-to-r from-slate-300 via-teal-400 to-amber-500">
          <div class="absolute -top-1 w-3 h-6 rounded bg-ink border border-white" style="left:calc(${d}% - 6px)"></div>
        </div>
        <div class="flex justify-between font-mono text-[10px] text-muted"><span>0 · Nonpolar</span><span>0,5 · Polar</span><span>1,7 · Ionik</span><span>3,0</span></div>
        <div class="text-xs"><strong class="font-mono text-accent">ΔEN = ${i.toFixed(2).replace(".",",")}</strong> → <strong>${te(s.jenis)}</strong></div>
        <p class="text-[11px] text-muted">${te(s.note)}</p>
      </div>`},r=s=>{const i=s.target;if(i!=null&&i.closest('button[data-action="toggle-anim"]')){n=!n,l();return}const d=i==null?void 0:i.closest("button[data-p]");(d==null?void 0:d.dataset.p)!==void 0&&(a=Number(d.dataset.p),l())};return o.addEventListener("click",r),l(),()=>o.removeEventListener("click",r)}function qa(t){const e=[{id:"h2o",formula:"H₂O",rule:"Oktet Terpenuhi",struct:"H — O — H  (2 PEI, 2 PEB)",note:"O mencapai 8 elektron valensi; setiap H mencapai duplet (2).",svg:`<svg viewBox="0 0 220 90" class="w-full h-24" role="img" aria-label="Struktur Lewis H2O">
        <line x1="68" y1="54" x2="110" y2="42" stroke="#334155" stroke-width="2.5"/>
        <line x1="152" y1="54" x2="110" y2="42" stroke="#334155" stroke-width="2.5"/>
        <circle cx="110" cy="42" r="14" fill="#DC2626" stroke="#991B1B" stroke-width="1.6"/>
        <text x="110" y="46" font-size="11" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">O</text>
        <circle cx="64" cy="56" r="10" fill="#F8FAFC" stroke="#475569" stroke-width="1.6"/>
        <text x="64" y="60" font-size="9" font-weight="700" text-anchor="middle" fill="#0F172A" font-family="ui-monospace, monospace">H</text>
        <circle cx="156" cy="56" r="10" fill="#F8FAFC" stroke="#475569" stroke-width="1.6"/>
        <text x="156" y="60" font-size="9" font-weight="700" text-anchor="middle" fill="#0F172A" font-family="ui-monospace, monospace">H</text>
        <circle cx="101" cy="21" r="3.6" fill="#F59E0B"/><circle cx="111" cy="19" r="3.6" fill="#F59E0B"/>
        <circle cx="122" cy="23" r="3.6" fill="#F59E0B"/><circle cx="130" cy="31" r="3.6" fill="#F59E0B"/>
        <text x="110" y="80" font-size="8" text-anchor="middle" fill="#475569" font-family="ui-monospace, monospace">2 PEI (garis) + 2 PEB (4 titik kuning)</text>
      </svg>`},{id:"bf3",formula:"BF₃",rule:"Oktet Tak Lengkap",struct:"B dikelilingi 3 F (6 e⁻ pada B)",note:"Pengecualian oktet: boron stabil dengan 6 elektron (berfungsi sebagai asam Lewis).",svg:`<svg viewBox="0 0 220 90" class="w-full h-24" role="img" aria-label="Struktur Lewis BF3">
        <line x1="110" y1="46" x2="110" y2="18" stroke="#334155" stroke-width="2.5"/>
        <line x1="110" y1="46" x2="78" y2="66" stroke="#334155" stroke-width="2.5"/>
        <line x1="110" y1="46" x2="142" y2="66" stroke="#334155" stroke-width="2.5"/>
        <circle cx="110" cy="46" r="13" fill="#0F5C59" stroke="#0B3E3C" stroke-width="1.6"/>
        <text x="110" y="50" font-size="10.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">B</text>
        <circle cx="110" cy="18" r="11" fill="#15803D"/><text x="110" y="22" font-size="9.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">F</text>
        <circle cx="76" cy="68" r="11" fill="#15803D"/><text x="76" y="72" font-size="9.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">F</text>
        <circle cx="144" cy="68" r="11" fill="#15803D"/><text x="144" y="72" font-size="9.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">F</text>
        <text x="110" y="86" font-size="8" text-anchor="middle" fill="#B45309" font-family="ui-monospace, monospace">Atom B hanya memiliki 6 e⁻ (kurang 2 e⁻)</text>
      </svg>`},{id:"sf6",formula:"SF₆",rule:"Oktet Diperluas",struct:"S dikelilingi 6 F (12 e⁻ pada S)",note:"Unsur periode ≥ 3 dapat menampung > 8 elektron di kulit valensi (12 e⁻ pada S).",svg:`<svg viewBox="0 0 220 90" class="w-full h-24" role="img" aria-label="Struktur Lewis SF6">
        <line x1="110" y1="45" x2="110" y2="14" stroke="#334155" stroke-width="2.2"/>
        <line x1="110" y1="45" x2="110" y2="76" stroke="#334155" stroke-width="2.2"/>
        <line x1="110" y1="45" x2="72" y2="30" stroke="#334155" stroke-width="2.2"/>
        <line x1="110" y1="45" x2="148" y2="30" stroke="#334155" stroke-width="2.2"/>
        <line x1="110" y1="45" x2="72" y2="60" stroke="#334155" stroke-width="2.2"/>
        <line x1="110" y1="45" x2="148" y2="60" stroke="#334155" stroke-width="2.2"/>
        <circle cx="110" cy="45" r="13" fill="#D97706" stroke="#92400E" stroke-width="1.6"/>
        <text x="110" y="49" font-size="10.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">S</text>
        ${[[110,14],[110,76],[72,30],[148,30],[72,60],[148,60]].map(([r,s])=>`<circle cx="${r}" cy="${s}" r="9.5" fill="#15803D"/><text x="${r}" y="${s+3.2}" font-size="8.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">F</text>`).join("")}
      </svg>`},{id:"co2",formula:"CO₂",rule:"Ikatan Rangkap Dua",struct:"O = C = O  (C: 4 ikatan, 0 PEB)",note:"Semua atom memenuhi kaidah oktet dengan dua ikatan rangkap dua (linear 180°).",svg:`<svg viewBox="0 0 220 90" class="w-full h-24" role="img" aria-label="Struktur Lewis CO2">
        <line x1="64" y1="42" x2="156" y2="42" stroke="#334155" stroke-width="2.4"/>
        <line x1="64" y1="48" x2="156" y2="48" stroke="#334155" stroke-width="2.4"/>
        <circle cx="110" cy="45" r="13" fill="#334155" stroke="#0F172A" stroke-width="1.6"/>
        <text x="110" y="49" font-size="10.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">C</text>
        <circle cx="58" cy="45" r="13" fill="#DC2626" stroke="#991B1B" stroke-width="1.6"/>
        <text x="58" y="49" font-size="10.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">O</text>
        <circle cx="162" cy="45" r="13" fill="#DC2626" stroke="#991B1B" stroke-width="1.6"/>
        <text x="162" y="49" font-size="10.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">O</text>
        <circle cx="42" cy="39" r="3" fill="#F59E0B"/><circle cx="42" cy="51" r="3" fill="#F59E0B"/>
        <circle cx="178" cy="39" r="3" fill="#F59E0B"/><circle cx="178" cy="51" r="3" fill="#F59E0B"/>
        <text x="110" y="79" font-size="8" text-anchor="middle" fill="#475569" font-family="ui-monospace, monospace">Setiap atom O &amp; C tepat 8 elektron valensi</text>
      </svg>`}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Pemeriksa Struktur Lewis &amp; Pengecualian Oktet</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-m="${i}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${i===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${te(s.formula)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-lg font-bold text-ink">${te(r.formula)}</span>
          <span class="px-2 py-0.5 rounded-full border border-accent/40 bg-accent/10 text-[11px] font-mono text-accent font-semibold">${te(r.rule)}</span>
        </div>
        <div class="rounded-lg border border-hairline bg-surface py-2 px-3">${r.svg}</div>
        <div class="flex flex-wrap gap-x-3 gap-y-1 text-[10.5px] text-muted">
          <span class="inline-flex items-center gap-1"><span class="inline-block w-3 h-0.5 bg-slate-700"></span>Garis = pasangan elektron ikatan (PEI)</span>
          <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full bg-amber-500"></span>Titik kuning = pasangan elektron bebas (PEB)</span>
        </div>
        <p class="text-[11px] text-muted">${te(r.note)}</p>
      </div>`},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-m]");(s==null?void 0:s.dataset.m)!==void 0&&(a=Number(s.dataset.m),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Ja(t){const e=[{id:"sp3",label:"sp³ (CH₄)",angle:"109,5°",geom:"Tetrahedral",sigma:4,pi:0,note:"Ikatan tunggal C–H seluruhnya tersusun atas 4 ikatan sigma (σ)."},{id:"sp2",label:"sp² (C₂H₄)",angle:"120°",geom:"Trigonal Planar",sigma:5,pi:1,note:"Ikatan rangkap dua C=C terdiri dari 1 σ + 1 π; total molekul 5 σ dan 1 π."},{id:"sp",label:"sp (C₂H₂)",angle:"180°",geom:"Linear",sigma:3,pi:2,note:"Ikatan rangkap tiga C≡C terdiri dari 1 σ + 2 π; total molekul 3 σ dan 2 π."}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Hibridisasi Karbon: Ikatan Sigma (σ) &amp; Pi (π)</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-h="${i}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${i===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${te(s.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 text-xs">
        <div class="grid grid-cols-3 gap-2 font-mono text-center">
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Geometri</div><div class="font-bold text-ink">${te(r.geom)}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Sudut</div><div class="font-bold text-accent">${te(r.angle)}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">σ / π</div><div class="font-bold text-amberlab">${r.sigma} σ · ${r.pi} π</div></div>
        </div>
        <p class="text-[11px] text-muted">${te(r.note)}</p>
      </div>`},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-h]");(s==null?void 0:s.dataset.h)!==void 0&&(a=Number(s.dataset.h),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Qa(t){const e=[{f:"H₂O",bp:100,imf:"Ikatan Hidrogen (kuat)"},{f:"H₂S",bp:-60,imf:"Dipol–dipol"},{f:"H₂Se",bp:-41,imf:"Dipol–dipol + London"},{f:"H₂Te",bp:-2,imf:"London dominan (Mr besar)"}],a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-2.5";const n=e.map(o=>{const l=Math.round((o.bp+80)/200*100),r=o.f==="H₂O";return`
      <div class="flex flex-col items-center gap-1 flex-1">
        <span class="font-mono text-[10px] font-bold ${r?"text-accent":"text-ink"}">${o.bp}°C</span>
        <div class="w-full h-24 rounded-t-lg bg-subtle flex items-end overflow-hidden">
          <div class="w-full rounded-t-lg ${r?"bg-accent":"bg-amberlab/70"}" style="height:${l}%"></div>
        </div>
        <span class="font-mono text-xs font-bold text-ink">${te(o.f)}</span>
        <span class="text-[9.5px] text-center text-muted leading-tight">${te(o.imf)}</span>
      </div>`}).join("");return a.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Anomali Titik Didih Hidrida Golongan VIA</div>
    <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
      <div class="flex items-end gap-2">${n}</div>
      <p class="text-[11px] text-muted">Meski Mr H₂O paling kecil, titik didihnya melonjak ke 100 °C akibat <strong>ikatan hidrogen antarmolekul</strong> yang sangat kuat.</p>
    </div>`,t.replaceChildren(a),()=>{}}function Ua(t,e){const a=String(t.mode||"bond-type");return a==="lewis-octet"?qa(e):a==="hybridization"?Ja(e):a==="imf-boiling"?Qa(e):Ra(e)}function W(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ga(t){let e=4,a="alkana";const n=["","met","et","prop","but","pent","heks","hept","okt"],o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Generator Deret Homolog Hidrokarbon</div>
    <div class="flex flex-wrap gap-1.5">
      ${["alkana","alkena","alkuna"].map(d=>`<button type="button" data-sr="${d}" class="px-2.5 py-1 rounded-lg border text-[11px] capitalize cursor-pointer">${d}</button>`).join("")}
    </div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Jumlah atom karbon (n)</span><strong data-lbl="n" class="text-accent"></strong></div>
      <input data-in="n" type="range" min="1" max="8" value="4" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(o);const l=o.querySelector('[data-role="out"]'),r=()=>{const d=a==="alkana"?1:2;e<d&&(e=d);const c=a==="alkana"?2*e+2:a==="alkena"?2*e:2*e-2,u=a==="alkana"?"ana":a==="alkena"?"ena":"una",p=a==="alkana"?"CₙH₂ₙ₊₂":a==="alkena"?"CₙH₂ₙ":"CₙH₂ₙ₋₂",m=a==="alkana"?"Tunggal (jenuh)":a==="alkena"?"Rangkap 2 (tak jenuh)":"Rangkap 3 (tak jenuh)";o.querySelector('[data-lbl="n"]').textContent=`C = ${e}`,o.querySelectorAll("button[data-sr]").forEach(f=>{const x=f;x.className=x.dataset.sr===a?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold capitalize cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted text-[11px] capitalize cursor-pointer"}),l.innerHTML=`
      <div class="grid sm:grid-cols-3 gap-2 text-xs">
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] font-mono text-muted">Rumus Molekul</div><div class="font-mono font-bold text-lg text-ink">C${e===1?"":e}H${c}</div></div>
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] font-mono text-muted">Nama Dasar</div><div class="font-bold text-accent">${W(n[e]+u)}</div></div>
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] font-mono text-muted">Rumus Umum</div><div class="font-mono font-bold text-amberlab">${W(p)}</div></div>
      </div>
      <div class="text-[11px] text-muted mt-2">Jenis ikatan: <strong>${W(m)}</strong>.</div>`},s=d=>{const c=d.target;(c==null?void 0:c.dataset.in)==="n"&&(e=Number(c.value),r())},i=d=>{var u;const c=(u=d.target)==null?void 0:u.closest("button[data-sr]");c!=null&&c.dataset.sr&&(a=c.dataset.sr,r())};return o.addEventListener("input",s),o.addEventListener("click",i),r(),()=>{o.removeEventListener("input",s),o.removeEventListener("click",i)}}function Va(t){const e=[{name:"Aldehida (R–CHO)",tollens:"Cermin perak (+)",fehling:"Endapan merah bata Cu₂O (+)",na:"Negatif (−)",note:"Aldehida mudah dioksidasi menjadi asam karboksilat."},{name:"Keton (R–CO–R′)",tollens:"Negatif (−)",fehling:"Negatif (−)",na:"Negatif (−)",note:"Tidak memiliki atom H pada karbon karbonil sehingga tahan oksidasi ringan."},{name:"Alkohol (R–OH)",tollens:"Negatif (−)",fehling:"Negatif (−)",na:"Gelembung gas H₂ (+)",note:"Memiliki gugus –OH yang bereaksi dengan logam Na."},{name:"Eter (R–O–R′)",tollens:"Negatif (−)",fehling:"Negatif (−)",na:"Negatif (−)",note:"Kurang reaktif dibanding alkohol; isomer gugus fungsi alkohol."},{name:"Asam Karboksilat (R–COOH)",tollens:"Negatif (−)",fehling:"Negatif (−)",na:"Gas H₂ (+), lakmus merah",note:"Bersifat asam lemah; dengan alkohol membentuk ester harum."}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Simulator Uji Identifikasi Gugus Fungsi</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-g="${i}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${i===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${W(s.name.split(" ")[0])}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 text-xs">
        <div class="font-bold text-ink">${W(r.name)}</div>
        <div class="grid sm:grid-cols-3 gap-2 font-mono text-[11px]">
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-muted">Uji Tollens</div><strong class="${r.tollens.includes("+")?"text-accent":"text-muted"}">${W(r.tollens)}</strong></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-muted">Uji Fehling</div><strong class="${r.fehling.includes("+")?"text-amberlab":"text-muted"}">${W(r.fehling)}</strong></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-muted">Logam Na</div><strong class="${r.na.includes("+")?"text-accent":"text-muted"}">${W(r.na)}</strong></div>
        </div>
        <p class="text-[11px] text-muted">${W(r.note)}</p>
      </div>`},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-g]");(s==null?void 0:s.dataset.g)!==void 0&&(a=Number(s.dataset.g),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function _a(t){const e=[{lbl:"Adisi Markovnikov",eq:"CH₃–CH=CH₂ + HBr → CH₃–CH(Br)–CH₃",rule:"H⁺ masuk ke atom C rangkap yang memiliki atom H lebih banyak (produk mayor)."},{lbl:"Eliminasi Zaitsev",eq:"CH₃–CH(Br)–CH₂–CH₃ → CH₃–CH=CH–CH₃ + HBr",rule:"Produk alkena mayor adalah yang paling tersubstitusi gugus alkil (lebih stabil)."},{lbl:"Esterifikasi",eq:"R–COOH + R′–OH ⇌ R–COO–R′ + H₂O",rule:"Reaksi kondensasi berkatalis H₂SO₄ pekat menghasilkan ester beraroma buah."},{lbl:"Saponifikasi",eq:"Trigliserida + 3 NaOH → Gliserol + 3 Sabun",rule:"Hidrolisis basa lemak/minyak menghasilkan gliserol dan garam asam lemak (sabun)."}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Peta Reaksi Utama Senyawa Karbon</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-r="${i}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${i===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${W(s.lbl)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="font-mono text-xs sm:text-sm font-bold text-ink text-center bg-surface border border-hairline rounded-lg py-3 px-2">${W(r.eq)}</div>
        <p class="text-[11px] text-muted">${W(r.rule)}</p>
      </div>`},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-r]");(s==null?void 0:s.dataset.r)!==void 0&&(a=Number(s.dataset.r),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Za(t){const e=[{lbl:"Polimer",head:"Polimerisasi Adisi vs Kondensasi",detail:"Adisi (polietilena, PVC) tanpa produk samping dari monomer tak jenuh. Kondensasi (nilon, PET, protein) melepaskan molekul kecil seperti H₂O."},{lbl:"Karbohidrat",head:"Uji Iodin & Fehling/Benedict",detail:"Amilum + I₂ → biru kehitaman. Gula pereduksi (glukosa, fruktosa, maltosa, laktosa) positif Fehling (merah bata); sukrosa negatif!"},{lbl:"Protein",head:"Zwitter-ion & Uji Biuret",detail:"Asam amino membentuk zwitter-ion (+H₃N–CHR–COO⁻) pada titik isoelektrik (pI). Ikatan peptida positif uji Biuret (warna ungu)."},{lbl:"DNA / RNA",head:"Pasangan Basa Watson–Crick",detail:"DNA untai ganda: A berpasangan dengan T (2 ikatan H), G dengan C (3 ikatan H). RNA memakai urasil (U) menggantikan timin (T)."}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Ringkasan Interaktif Makromolekul &amp; Biokimia</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-i="${i}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${i===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${W(s.lbl)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-1.5">
        <div class="text-sm font-bold text-ink">${W(r.head)}</div>
        <p class="text-xs text-muted leading-relaxed">${W(r.detail)}</p>
      </div>`},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-i]");(s==null?void 0:s.dataset.i)!==void 0&&(a=Number(s.dataset.i),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function Ya(t,e){const a=String(t.mode||"hydrocarbon-isomer");return a==="functional-groups"?Va(e):a==="reactions"?_a(e):a==="macromolecules"?Za(e):Ga(e)}function Wa(t){let e=120,a=200;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Kalkulator Atom Economy (Kimia Hijau)</div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Σ Mr Produk Utama</span><strong data-lbl="p" class="text-accent"></strong></div><input data-in="p" type="range" min="20" max="200" step="10" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Σ Mr Seluruh Reaktan</span><strong data-lbl="t" class="text-amberlab"></strong></div><input data-in="t" type="range" min="40" max="300" step="10" value="${a}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2"></div>
  `,t.replaceChildren(n);const o=n.querySelector('[data-role="out"]'),l=()=>{const s=Math.max(e,a),i=e/s*100,d=100-i;n.querySelector('[data-lbl="p"]').textContent=`${e}`,n.querySelector('[data-lbl="t"]').textContent=`${s}`,o.innerHTML=`
      <div class="flex justify-between font-mono text-xs">
        <span class="text-accent font-bold">Atom Economy = ${i.toFixed(1).replace(".",",")}%</span>
        <span class="text-amberlab">Limbah atom = ${d.toFixed(1).replace(".",",")}%</span>
      </div>
      <div class="h-3 rounded-full bg-subtle overflow-hidden flex">
        <div class="h-full bg-accent" style="width:${Math.round(i)}%"></div>
        <div class="h-full bg-amberlab/70" style="width:${Math.round(d)}%"></div>
      </div>
      <p class="text-[11px] text-muted">Semakin mendekati 100%, semakin sedikit atom terbuang sebagai produk samping limbah (prinsip pencegahan limbah).</p>`},r=s=>{const i=s.target;i!=null&&i.dataset.in&&(i.dataset.in==="p"&&(e=Number(i.value)),i.dataset.in==="t"&&(a=Number(i.value)),l())};return n.addEventListener("input",r),l(),()=>n.removeEventListener("input",r)}function Xa(t){let e=2,a=30,n=2,o=63.5;const l=document.createElement("div");l.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",l.innerHTML=`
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
  `,t.replaceChildren(l);const r=l.querySelector('[data-role="out"]'),s=()=>{const c=a*60,u=e*c/96500,p=o/n*u;l.querySelector('[data-lbl="i"]').textContent=`${e.toFixed(1).replace(".",",")} A`,l.querySelector('[data-lbl="t"]').textContent=`${a} menit (${c} s)`,r.innerHTML=`
      <div class="grid sm:grid-cols-3 gap-2 text-xs font-mono">
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Mol elektron (F)</div><div class="font-bold text-ink">${u.toFixed(3).replace(".",",")} F</div></div>
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Massa ekuivalen (e)</div><div class="font-bold text-amberlab">${(o/n).toFixed(2).replace(".",",")} g/mol</div></div>
        <div class="rounded-lg border border-accent/40 bg-accent/5 p-2"><div class="text-[10px] text-muted">Endapan Logam (w)</div><div class="font-bold text-accent text-base">${p.toFixed(2).replace(".",",")} g</div></div>
      </div>`},i=c=>{const u=c.target;u!=null&&u.dataset.in&&(u.dataset.in==="i"&&(e=Number(u.value)),u.dataset.in==="t"&&(a=Number(u.value)),s())},d=c=>{var f;const u=(f=c.target)==null?void 0:f.closest("button[data-met]");if(!(u!=null&&u.dataset.met))return;const[p,m]=u.dataset.met.split(",").map(Number);o=p,n=m,s()};return l.addEventListener("input",i),l.addEventListener("click",d),s(),()=>{l.removeEventListener("input",i),l.removeEventListener("click",d)}}function en(t){let e=2;const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Kurva Peluruhan Radioaktif (N = N₀ · (½)^(t / t₁/₂))</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Jumlah waktu paruh (n = t / t₁/₂)</span><strong data-lbl="n" class="text-accent"></strong></div>
      <input data-in="n" type="range" min="0" max="5" step="1" value="${e}" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,t.replaceChildren(a);const n=a.querySelector('[data-role="out"]'),o=()=>{const r=100*Math.pow(.5,e),s=[0,1,2,3,4,5].map(c=>`${26+c*52},${92-76*Math.pow(.5,c)}`).join(" "),i=26+e*52,d=92-76*Math.pow(.5,e);a.querySelector('[data-lbl="n"]').textContent=`${e} × t₁/₂`,n.innerHTML=`
      <svg viewBox="0 0 306 112" class="w-full h-auto" role="img" aria-label="Kurva peluruhan">
        <line x1="26" y1="92" x2="292" y2="92" stroke="#94A3B8" stroke-width="1.2" />
        <line x1="26" y1="12" x2="26" y2="92" stroke="#94A3B8" stroke-width="1.2" />
        <polyline points="${s}" fill="none" stroke="#0F5C59" stroke-width="2.5" />
        <circle cx="${i}" cy="${d}" r="5" fill="#B45309" stroke="#FFFFFF" stroke-width="1.5" />
        <text x="159" y="107" font-size="9.5" text-anchor="middle" fill="#64748B">Jumlah Waktu Paruh (t / t₁/₂) →</text>
      </svg>
      <div class="text-xs font-mono mt-1">Zat tersisa: <strong class="text-accent">${r.toFixed(2).replace(".",",")}%</strong> · Meluruh: <strong class="text-amberlab">${(100-r).toFixed(2).replace(".",",")}%</strong></div>`},l=r=>{const s=r.target;(s==null?void 0:s.dataset.in)==="n"&&(e=Number(s.value),o())};return a.addEventListener("input",l),o(),()=>a.removeEventListener("input",l)}function tn(t){let e=.21;const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Defek Massa &amp; Energi Ikat Inti (E = Δm × 931,5 MeV)</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Defek massa (Δm)</span><strong data-lbl="dm" class="text-accent"></strong></div>
      <input data-in="dm" type="range" min="0.01" max="0.5" step="0.01" value="${e}" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 text-xs font-mono"></div>
  `,t.replaceChildren(a);const n=a.querySelector('[data-role="out"]'),o=()=>{const r=e*931.5;a.querySelector('[data-lbl="dm"]').textContent=`${e.toFixed(2).replace(".",",")} sma`,n.innerHTML=`Energi ikat / reaksi: <strong class="text-accent text-base">${r.toFixed(1).replace(".",",")} MeV</strong> <span class="text-muted">(setara dengan ${(r*1602e-16).toExponential(2)} J per inti)</span>`},l=r=>{const s=r.target;(s==null?void 0:s.dataset.in)==="dm"&&(e=Number(s.value),o())};return a.addEventListener("input",l),o(),()=>a.removeEventListener("input",l)}function an(t){let e=.04;const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Hukum Lambert–Beer UV-Vis (A = ε · b · c)</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Konsentrasi larutan (c)</span><strong data-lbl="c" class="text-accent"></strong></div>
      <input data-in="c" type="range" min="0.00" max="0.08" step="0.01" value="${e}" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2"></div>
  `,t.replaceChildren(a);const n=a.querySelector('[data-role="out"]'),o=()=>{const r=20*e,s=Math.pow(10,-r)*100,i=Math.min(.95,.08+e/.08*.85);a.querySelector('[data-lbl="c"]').textContent=`${e.toFixed(2).replace(".",",")} mM`,n.innerHTML=`
      <div class="flex items-center gap-3">
        <div class="w-12 h-14 rounded-lg border border-hairline shrink-0" style="background:rgba(15,92,89,${i.toFixed(2)})" aria-label="Warna larutan"></div>
        <div class="text-xs font-mono space-y-1">
          <div>Absorbansi (A) = <strong class="text-accent">${r.toFixed(2).replace(".",",")}</strong></div>
          <div>Transmitansi (%T) = <strong class="text-amberlab">${s.toFixed(1).replace(".",",")}%</strong></div>
          <div class="text-[10px] text-muted">Semakin pekat c, cahaya makin terserap → A naik linear, %T turun logaritmik.</div>
        </div>
      </div>`},l=r=>{const s=r.target;(s==null?void 0:s.dataset.in)==="c"&&(e=Number(s.value),o())};return a.addEventListener("input",l),o(),()=>a.removeEventListener("input",l)}function nn(t,e){const a=String(t.mode||"faraday-redox");return a==="lab-green-chem"?Wa(e):a==="decay-half-life"?en(e):a==="fission-fusion"?tn(e):a==="beer-lambert"?an(e):Xa(e)}function M(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function N(t,e,a,n,o,l,r="#FFFFFF",s=8.5){return`<g>
    <circle cx="${t}" cy="${e}" r="${a}" fill="${n}" stroke="${o}" stroke-width="1.3" />
    <circle cx="${t-a*.28}" cy="${e-a*.3}" r="${Math.max(1.5,a*.22)}" fill="#FFFFFF" opacity="0.32" />
    <text x="${t}" y="${e+s*.36}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${r}" font-family="ui-monospace, monospace">${M(l)}</text>
  </g>`}function R(t,e,a="rgba(0,0,0,0.18)"){return`<span class="inline-flex items-center gap-1.5 text-[11px] text-muted">
    <span class="inline-block w-3 h-3 rounded-full shrink-0" style="background:${t};border:1px solid ${a}"></span>
    <span>${M(e)}</span>
  </span>`}function z(t,e,a,n=0){return`<g class="${a}" style="animation-delay:${n}s">
    <line x1="${t}" y1="${e}" x2="${t-10}" y2="${e+9}" stroke="#94A3B8" stroke-width="2" />
    <line x1="${t}" y1="${e}" x2="${t+10}" y2="${e+9}" stroke="#94A3B8" stroke-width="2" />
    ${N(t,e,8.5,"#DC2626","#991B1B","O","#FFFFFF",8)}
    ${N(t-11,e+10,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
    ${N(t+11,e+10,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
  </g>`}function rn(t){const e=[{id:"boil",tab:"Air Mendidih (H₂O)",makroTitle:"Pengamatan Langsung",makroDesc:"Cairan bening mendidih pada 100 °C, muncul gelembung uap panas yang naik ke udara.",makroSvg:`<svg viewBox="0 0 120 90" class="w-full h-24" role="img" aria-label="Gelas air mendidih">
        <rect x="28" y="28" width="64" height="52" rx="4" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/>
        <rect x="30" y="42" width="60" height="36" rx="2" fill="#38BDF8" opacity="0.45"/>
        <path d="M44,24 Q40,16 45,9 M60,22 Q64,13 58,6 M76,24 Q72,16 77,9" fill="none" stroke="#64748B" stroke-width="2" stroke-linecap="round" class="pk-vapor"/>
        <circle cx="48" cy="64" r="3" fill="#FFFFFF" opacity="0.85" class="pk-vapor"/>
        <circle cx="66" cy="58" r="2.5" fill="#FFFFFF" opacity="0.85" class="pk-vapor" style="animation-delay:0.5s"/>
        <line x1="22" y1="81" x2="98" y2="81" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
      </svg>`,subTitle:"Model Partikel Bergerak (Molekul H₂O)",subLegend:[R("#DC2626","Atom Oksigen (O)"),R("#F8FAFC","Atom Hidrogen (H)","#475569")],subSvg:()=>`<svg viewBox="0 0 260 128" class="w-full h-auto" role="img" aria-label="Animasi molekul H2O menguap">
        <rect x="8" y="6" width="244" height="116" rx="10" fill="rgba(14,165,233,0.06)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <text x="18" y="22" font-size="8.5" fill="#0F5C59" font-family="ui-monospace, monospace" font-weight="700">FASE GAS (uap, jarak jauh, gerak cepat)</text>
        ${z(68,42,"pk-drift-c",0)}
        ${z(190,38,"pk-drift-c",.9)}
        <line x1="16" y1="68" x2="244" y2="68" stroke="#0284C7" stroke-width="1.2" stroke-dasharray="5 3" opacity="0.65"/>
        <text x="18" y="116" font-size="8.5" fill="#0369A1" font-family="ui-monospace, monospace" font-weight="700">FASE CAIR (rapat, meluncur)</text>
        ${z(56,86,"pk-drift-a",0)}
        ${z(128,90,"pk-drift-b",.4)}
        ${z(200,86,"pk-drift-a",1.1)}
      </svg>`,simbolik:"H₂O(l) → H₂O(g)",simNote:"Rumus molekul tetap H₂O (tidak ada zat baru) — menandakan perubahan fisika."},{id:"nacl",tab:"Garam Melarut (NaCl)",makroTitle:"Pengamatan Langsung",makroDesc:"Kristal garam dapur putih menghilang saat diaduk dalam air; larutan menjadi bening dan berasa asin.",makroSvg:`<svg viewBox="0 0 120 90" class="w-full h-24" role="img" aria-label="Garam melarut dalam air">
        <path d="M30,22 L34,76 Q34,82 40,82 L80,82 Q86,82 86,76 L90,22" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/>
        <rect x="34" y="42" width="52" height="38" rx="2" fill="#7DD3FC" opacity="0.45"/>
        <rect x="44" y="68" width="7" height="7" fill="#FFFFFF" stroke="#64748B" stroke-width="1"/>
        <rect x="53" y="70" width="6" height="6" fill="#FFFFFF" stroke="#64748B" stroke-width="1"/>
        <line x1="68" y1="12" x2="54" y2="66" stroke="#B45309" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,subTitle:"Ion Na⁺ & Cl⁻ Terhidrasi Molekul Air",subLegend:[R("#7C3AED","Kation Natrium (Na⁺)"),R("#15803D","Anion Klorida (Cl⁻)"),R("#DC2626","Oksigen pada H₂O"),R("#F8FAFC","Hidrogen pada H₂O","#475569")],subSvg:()=>`<svg viewBox="0 0 260 128" class="w-full h-auto" role="img" aria-label="Animasi ion Na+ dan Cl- terpisah dalam air">
        <rect x="8" y="6" width="244" height="116" rx="10" fill="rgba(14,165,233,0.06)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <text x="18" y="21" font-size="8.2" fill="#5B21B6" font-family="ui-monospace, monospace" font-weight="700">Ion terpisah &amp; dikelilingi H₂O (bergerak bebas)</text>
        <g class="pk-drift-a">${N(74,62,11.5,"#7C3AED","#4C1D95","Na⁺","#FFFFFF",8)}</g>
        <g class="pk-drift-b" style="animation-delay:0.4s">${N(182,64,13.5,"#15803D","#14532D","Cl⁻","#FFFFFF",8.5)}</g>
        ${z(38,44,"pk-drift-b",.2)}
        ${z(124,42,"pk-drift-a",.8)}
        ${z(126,94,"pk-drift-b",1.3)}
        ${z(222,46,"pk-drift-a",.5)}
        ${z(60,98,"pk-drift-a",1)}
        ${z(218,96,"pk-drift-b",1.5)}
      </svg>`,simbolik:"NaCl(s) —(H₂O)→ Na⁺(aq) + Cl⁻(aq)",simNote:"Kisi kristal ion terurai menjadi ion Na⁺ dan Cl⁻ yang bergerak bebas (tetap bisa dikristalkan lagi)."},{id:"burn",tab:"Pembakaran CH₄",makroTitle:"Pengamatan Langsung",makroDesc:"Gas kompor terbakar dengan nyala biru panas; muncul embun air pada dasar panci dingin.",makroSvg:`<svg viewBox="0 0 120 90" class="w-full h-24" role="img" aria-label="Nyala api biru pembakaran gas">
        <rect x="26" y="68" width="68" height="12" rx="3" fill="#475569"/>
        <path d="M60,16 Q76,40 72,66 Q60,72 48,66 Q44,40 60,16 Z" fill="#0284C7" opacity="0.88" class="pk-bob"/>
        <path d="M60,30 Q68,46 66,64 Q60,68 54,64 Q52,46 60,30 Z" fill="#E0F2FE" opacity="0.9"/>
      </svg>`,subTitle:"Penataan Ulang Atom (Zat Baru Terbentuk)",subLegend:[R("#334155","Karbon (C)"),R("#F8FAFC","Hidrogen (H)","#475569"),R("#DC2626","Oksigen (O)")],subSvg:()=>`<svg viewBox="0 0 260 128" class="w-full h-auto" role="img" aria-label="Animasi reaksi pembakaran CH4 dan O2 menjadi CO2 dan H2O">
        <rect x="8" y="6" width="244" height="116" rx="10" fill="rgba(245,158,11,0.06)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <text x="58" y="21" font-size="8.2" text-anchor="middle" fill="#475569" font-family="ui-monospace, monospace" font-weight="700">REAKTAN</text>
        <g class="pk-drift-a">
          <line x1="56" y1="54" x2="40" y2="42" stroke="#94A3B8" stroke-width="1.8"/>
          <line x1="56" y1="54" x2="72" y2="42" stroke="#94A3B8" stroke-width="1.8"/>
          <line x1="56" y1="54" x2="40" y2="66" stroke="#94A3B8" stroke-width="1.8"/>
          <line x1="56" y1="54" x2="72" y2="66" stroke="#94A3B8" stroke-width="1.8"/>
          ${N(56,54,9,"#334155","#0F172A","C","#FFFFFF",8)}
          ${N(40,42,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
          ${N(72,42,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
          ${N(40,66,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
          ${N(72,66,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
        </g>
        <g class="pk-drift-b" style="animation-delay:0.4s">
          <line x1="46" y1="96" x2="66" y2="96" stroke="#991B1B" stroke-width="3"/>
          ${N(44,96,8,"#DC2626","#991B1B","O","#FFFFFF",7.5)}
          ${N(68,96,8,"#DC2626","#991B1B","O","#FFFFFF",7.5)}
        </g>
        <text x="128" y="68" font-size="18" font-weight="700" text-anchor="middle" fill="#B45309">→</text>
        <text x="196" y="21" font-size="8.2" text-anchor="middle" fill="#0F5C59" font-family="ui-monospace, monospace" font-weight="700">PRODUK BARU</text>
        <g class="pk-drift-b" style="animation-delay:0.2s">
          <line x1="176" y1="50" x2="216" y2="50" stroke="#475569" stroke-width="3"/>
          ${N(174,50,8,"#DC2626","#991B1B","O","#FFFFFF",7.5)}
          ${N(196,50,9,"#334155","#0F172A","C","#FFFFFF",8)}
          ${N(218,50,8,"#DC2626","#991B1B","O","#FFFFFF",7.5)}
        </g>
        ${z(196,88,"pk-drift-a",.6)}
        <text x="196" y="114" font-size="7.5" text-anchor="middle" fill="#64748B" font-family="ui-monospace, monospace">CO₂ + 2 H₂O (zat baru)</text>
      </svg>`,simbolik:"CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g)",simNote:"Ikatan lama putus dan ikatan baru terbentuk — menandakan perubahan kimia (reaksi)."}];let a=0,n=!1;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(o);const l=()=>{const s=e[a];o.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Segitiga Representasi Johnstone (Animasi Partikel)</div>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[11px] font-mono text-ink hover:border-accent cursor-pointer">${n?"Putar Animasi":"Jeda Animasi"}</button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,d)=>`<button type="button" data-tab="${d}" class="px-2.5 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer ${d===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:border-accent"}">${M(i.tab)}</button>`).join("")}
      </div>
      <div class="grid md:grid-cols-3 gap-3 ${n?"pk-anim-paused":""}">
        <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 flex flex-col">
          <div class="text-[10px] font-mono uppercase font-bold text-accent">1. Makroskopik</div>
          <div class="flex-1 flex items-center justify-center rounded-lg bg-surface border border-hairline p-2">${s.makroSvg}</div>
          <p class="text-[11px] text-muted leading-relaxed">${M(s.makroDesc)}</p>
        </div>
        <div class="rounded-xl border border-accent/40 bg-canvas p-3 space-y-2">
          <div class="text-[10px] font-mono uppercase font-bold text-accent">2. Submikroskopik</div>
          <div>${s.subSvg()}</div>
          <div class="flex flex-wrap gap-x-3 gap-y-1 pt-1 border-t border-hairline">${s.subLegend.join("")}</div>
        </div>
        <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 flex flex-col justify-between">
          <div class="space-y-2">
            <div class="text-[10px] font-mono uppercase font-bold text-amberlab">3. Simbolik</div>
            <div class="rounded-lg border border-hairline bg-surface p-3 text-center font-mono text-sm font-bold text-ink leading-relaxed">${M(s.simbolik)}</div>
          </div>
          <p class="text-[11px] text-muted leading-relaxed">${M(s.simNote)}</p>
        </div>
      </div>
    `},r=s=>{const i=s.target;if(i!=null&&i.closest('button[data-action="toggle-anim"]')){n=!n,l();return}const d=i==null?void 0:i.closest("button[data-tab]");(d==null?void 0:d.dataset.tab)!==void 0&&(a=Number(d.dataset.tab),l())};return o.addEventListener("click",r),l(),()=>o.removeEventListener("click",r)}function sn(t){const e=[{num:1,title:"Observasi",desc:"Mengamati gejala nyata dengan pancaindra atau alat ukur secara cermat.",example:"Tablet vitamin C effervescent tampak lebih cepat habis bergelembung saat dimasukkan ke air hangat daripada air dingin.",badge:"Fakta Awal",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><circle cx="52" cy="38" r="20" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><line x1="66" y1="52" x2="82" y2="66" stroke="#B45309" stroke-width="4" stroke-linecap="round"/><text x="52" y="42" font-size="9" text-anchor="middle" fill="#0F5C59" font-family="ui-monospace, monospace" font-weight="700">CEK</text><rect x="100" y="20" width="24" height="44" rx="3" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/><rect x="136" y="20" width="24" height="44" rx="3" fill="#FED7AA" stroke="#B45309" stroke-width="1.5"/><text x="112" y="72" font-size="7.5" text-anchor="middle" fill="#0369A1" font-family="ui-monospace, monospace">15 °C</text><text x="148" y="72" font-size="7.5" text-anchor="middle" fill="#B45309" font-family="ui-monospace, monospace">60 °C</text></svg>'},{num:2,title:"Rumusan Masalah",desc:"Menyusun pertanyaan ilmiah spesifik berbentuk hubungan sebab–akibat (bukan opini).",example:'"Apakah kenaikan suhu air memengaruhi kecepatan larut tablet vitamin C effervescent?"',badge:"Kalimat Tanya",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><rect x="18" y="14" width="144" height="48" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8"/><text x="90" y="44" font-size="22" font-weight="700" text-anchor="middle" fill="#B45309" font-family="Georgia, serif">?</text><text x="90" y="56" font-size="7.5" text-anchor="middle" fill="#92400E" font-family="ui-monospace, monospace">SEBAB → AKIBAT</text></svg>'},{num:3,title:"Hipotesis",desc:"Merumuskan dugaan sementara yang logis dan dapat diuji melalui percobaan.",example:'"Semakin tinggi suhu air, semakin singkat waktu yang dibutuhkan tablet vitamin C untuk larut sempurna."',badge:"Dugaan Teruji",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><rect x="18" y="20" width="60" height="36" rx="8" fill="#CCFBF1" stroke="#0F5C59" stroke-width="1.8"/><text x="48" y="41" font-size="9" text-anchor="middle" fill="#0F5C59" font-weight="700">Suhu ↑</text><line x1="80" y1="38" x2="100" y2="38" stroke="#0F5C59" stroke-width="2.2"/><polygon points="98,33 106,38 98,43" fill="#0F5C59"/><rect x="108" y="20" width="56" height="36" rx="8" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8"/><text x="136" y="41" font-size="9" text-anchor="middle" fill="#B45309" font-weight="700">Waktu ↓</text></svg>'},{num:4,title:"Eksperimen & Variabel",desc:"Merancang uji adil (fair test): ubah 1 variabel bebas, ukur variabel terikat, samakan variabel kontrol.",example:"Bebas: suhu air (15, 30, 60 °C). Terikat: waktu larut (detik). Kontrol: volume air 200 mL, 1 tablet jenis sama, tanpa diaduk.",badge:"Uji Terkontrol",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><rect x="10" y="16" width="50" height="44" rx="6" fill="#0F5C59"/><text x="35" y="34" font-size="7.5" text-anchor="middle" fill="#FFFFFF" font-weight="700">BEBAS</text><text x="35" y="48" font-size="7" text-anchor="middle" fill="#CCFBF1">Suhu Air</text><rect x="65" y="16" width="50" height="44" rx="6" fill="#B45309"/><text x="90" y="34" font-size="7.5" text-anchor="middle" fill="#FFFFFF" font-weight="700">TERIKAT</text><text x="90" y="48" font-size="7" text-anchor="middle" fill="#FEF3C7">Waktu Larut</text><rect x="120" y="16" width="50" height="44" rx="6" fill="#475569"/><text x="145" y="34" font-size="7.5" text-anchor="middle" fill="#FFFFFF" font-weight="700">KONTROL</text><text x="145" y="48" font-size="7" text-anchor="middle" fill="#E2E8F0">200 mL</text></svg>'},{num:5,title:"Analisis Data",desc:"Menyusun tabel pengamatan jujur (diulang minimal 3 kali/triplo) dan membaca pola kecenderungannya.",example:"Data tercatat: pada 15 °C larut dalam 85 detik, 30 °C dalam 52 detik, dan 60 °C dalam 24 detik — terlihat pola waktu semakin singkat.",badge:"Bukti Empiris",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><line x1="26" y1="62" x2="160" y2="62" stroke="#64748B" stroke-width="1.5"/><line x1="26" y1="12" x2="26" y2="62" stroke="#64748B" stroke-width="1.5"/><rect x="42" y="18" width="22" height="44" rx="2" fill="#0284C7"/><rect x="82" y="34" width="22" height="28" rx="2" fill="#0F5C59"/><rect x="122" y="49" width="22" height="13" rx="2" fill="#B45309"/><text x="53" y="72" font-size="7" text-anchor="middle" fill="#475569">15°C</text><text x="93" y="72" font-size="7" text-anchor="middle" fill="#475569">30°C</text><text x="133" y="72" font-size="7" text-anchor="middle" fill="#475569">60°C</text></svg>'},{num:6,title:"Kesimpulan",desc:"Menyatakan hipotesis diterima atau ditolak sesuai bukti data tanpa merekayasa hasil.",example:'"Hipotesis diterima: kenaikan suhu air mempercepat pelarutan tablet vitamin C. Hasil dapat diuji ulang kelompok lain."',badge:"Objektif & Jujur",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><circle cx="90" cy="36" r="22" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><path d="M80,36 L87,44 L102,28" fill="none" stroke="#15803D" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><text x="90" y="69" font-size="7.5" text-anchor="middle" fill="#15803D" font-family="ui-monospace, monospace" font-weight="700">LAPORAN TRANSPARAN</text></svg>'}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Alur Interaktif 6 Langkah Metode Ilmiah</div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-step="${i}" class="px-2 py-2 rounded-lg border text-[11px] text-left cursor-pointer transition-colors ${i===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:border-accent"}"><span class="font-mono text-[10px] opacity-80 block">0${s.num}</span><span class="leading-tight block">${M(s.title)}</span></button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3.5 grid sm:grid-cols-[180px_1fr] gap-3 items-center">
        <div class="rounded-lg border border-hairline bg-surface p-2">${r.svg}</div>
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs font-bold text-ink">Langkah ${r.num}: ${M(r.title)}</span>
            <span class="px-2 py-0.5 rounded-full bg-accent/10 border border-accent/30 text-[10px] font-mono text-accent font-semibold">${M(r.badge)}</span>
          </div>
          <p class="text-xs text-ink leading-relaxed">${M(r.desc)}</p>
          <p class="text-[11px] text-muted bg-surface border border-hairline rounded-lg px-2.5 py-2 leading-relaxed"><strong>Contoh kasus:</strong> ${M(r.example)}</p>
        </div>
      </div>
    `},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-step]");(s==null?void 0:s.dataset.step)!==void 0&&(a=Number(s.dataset.step),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function on(t){const e=[{name:"Jas Lab Katun",role:"Pelindung Badan & Lengan",fungsi:"Melindungi kulit dan pakaian dari percikan asam, basa, maupun api ringan.",hindari:"Membiarkan kancing terbuka atau menggulung lengan di atas siku.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M26,16 L33,12 L40,22 L47,12 L54,16 L66,28 L59,36 L55,31 L55,68 L25,68 L25,31 L21,36 L14,28 Z" fill="#F8FAFC" stroke="#0F5C59" stroke-width="2.2" stroke-linejoin="round"/><line x1="40" y1="22" x2="40" y2="68" stroke="#0F5C59" stroke-width="1.6"/><circle cx="43" cy="34" r="1.6" fill="#0F5C59"/><circle cx="43" cy="44" r="1.6" fill="#0F5C59"/><circle cx="43" cy="54" r="1.6" fill="#0F5C59"/><rect x="44" y="47" width="8" height="8" rx="1" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.2"/></svg>'},{name:"Safety Goggles",role:"Pelindung Mata Tertutup",fungsi:"Menutup mata depan sekaligus samping dari percikan korosif, uap iritan, dan serpihan kaca.",hindari:"Menggantinya dengan kacamata minus biasa yang celah sampingnya terbuka.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M12,32 Q12,24 22,24 L58,24 Q68,24 68,32 L68,46 Q68,54 58,54 L46,54 Q40,46 34,54 L22,54 Q12,54 12,46 Z" fill="#BAE6FD" stroke="#0F5C59" stroke-width="2.5"/><path d="M16,32 Q26,28 36,34" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.8"/><path d="M44,32 Q54,28 64,34" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.8"/><line x1="8" y1="36" x2="12" y2="36" stroke="#334155" stroke-width="3"/><line x1="68" y1="36" x2="72" y2="36" stroke="#334155" stroke-width="3"/></svg>'},{name:"Sarung Tangan Nitril",role:"Pelindung Tangan",fungsi:"Mencegah penyerapan bahan kimia berbahaya, asam/basa, dan pelarut organik ke kulit tangan.",hindari:"Menyentuh wajah, ponsel, atau gagang pintu saat sarung tangan masih kotor.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M27,66 L27,46 L18,38 Q15,34 19,31 Q22,29 26,34 L28,36 L28,19 Q28,14 32,14 Q36,14 36,19 L36,32 L38,15 Q38,10 42,10 Q46,10 46,15 L46,32 L48,18 Q48,13 52,13 Q56,13 56,18 L56,34 L58,25 Q59,20 63,22 Q66,24 64,30 L57,50 L54,66 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="2" stroke-linejoin="round"/><line x1="27" y1="58" x2="55" y2="58" stroke="#0369A1" stroke-width="1.5" stroke-dasharray="3 2"/></svg>'},{name:"Masker / Respirator",role:"Pelindung Saluran Napas",fungsi:"Menyaring debu halus, serbuk zat padat, dan uap berbau menyengat agar tidak terhirup.",hindari:"Mengira masker kain biasa mampu menahan gas beracun pekat tanpa lemari asam.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M18,36 Q40,22 62,36 L58,58 Q40,68 22,58 Z" fill="#F1F5F9" stroke="#0F5C59" stroke-width="2.2"/><circle cx="28" cy="48" r="6" fill="#94A3B8" stroke="#334155" stroke-width="1.6"/><circle cx="52" cy="48" r="6" fill="#94A3B8" stroke="#334155" stroke-width="1.6"/><path d="M18,38 L10,32 M62,38 L70,32 M21,54 L10,56 M59,54 L70,56" stroke="#475569" stroke-width="2" stroke-linecap="round"/></svg>'},{name:"Sepatu Tertutup",role:"Pelindung Kaki",fungsi:"Melindungi punggung kaki dan jari kaki dari tumpahan zat korosif serta pecahan gelas.",hindari:"Memakai sandal jepit, sepatu selop, atau sepatu berjaring terbuka di laboratorium.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M14,56 L14,34 L30,30 L38,44 L64,49 Q70,51 68,58 L14,58 Z" fill="#334155" stroke="#0F172A" stroke-width="2" stroke-linejoin="round"/><rect x="14" y="57" width="54" height="5" rx="2" fill="#B45309"/><path d="M40,42 L48,40 M43,45 L51,43" stroke="#F8FAFC" stroke-width="1.6" stroke-linecap="round"/></svg>'},{name:"Lemari Asam",role:"Pelindung Uap Berbahaya",fungsi:"Menyedot gas/uap beracun (HCl, HNO₃, NH₃ pekat) keluar ruangan agar tidak mencemari udara lab.",hindari:"Menutup kaca penahan (sash) tidak benar atau memasukkan kepala ke dalam lemari.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><rect x="14" y="12" width="52" height="56" rx="3" fill="#F1F5F9" stroke="#334155" stroke-width="2.2"/><rect x="20" y="24" width="40" height="28" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.6"/><line x1="20" y1="36" x2="60" y2="36" stroke="#0F5C59" stroke-width="2"/><path d="M32,20 L32,14 M40,20 L40,14 M48,20 L48,14" stroke="#0284C7" stroke-width="2" class="pk-vapor"/><rect x="20" y="56" width="40" height="8" fill="#CBD5E1"/></svg>'}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Galeri Visual Alat Pelindung Diri (APD) &amp; Fasilitas K3</div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        ${e.map((s,i)=>`<button type="button" data-apd="${i}" class="p-2.5 rounded-xl border text-center cursor-pointer transition-colors flex flex-col items-center gap-1 ${i===a?"border-accent bg-accent/10 ring-1 ring-accent":"border-hairline bg-canvas hover:border-accent"}">${s.svg}<span class="text-[11px] font-semibold text-ink leading-tight">${M(s.name)}</span></button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3.5 grid sm:grid-cols-[84px_1fr] gap-3 items-center">
        <div class="flex items-center justify-center rounded-lg bg-surface border border-hairline p-2">${r.svg}</div>
        <div class="space-y-1 text-xs">
          <div class="flex flex-wrap items-center gap-2"><strong class="text-sm text-ink">${M(r.name)}</strong><span class="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-mono text-[10px] font-semibold">${M(r.role)}</span></div>
          <p class="text-ink leading-relaxed"><strong>Fungsi utama:</strong> ${M(r.fungsi)}</p>
          <p class="text-[11px] text-amberlab leading-relaxed"><strong>Hindari:</strong> ${M(r.hindari)}</p>
        </div>
      </div>
    `},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-apd]");(s==null?void 0:s.dataset.apd)!==void 0&&(a=Number(s.dataset.apd),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function le(t,e){return`<svg viewBox="0 0 80 80" class="w-16 h-16 shrink-0" role="img" aria-label="Piktogram GHS ${M(e)}">
    <polygon points="40,5 75,40 40,75 5,40" fill="#FFFFFF" stroke="#DC2626" stroke-width="5.2" stroke-linejoin="miter"/>
    <g fill="#111827" stroke="#111827" stroke-linejoin="round" stroke-linecap="round">${t}</g>
  </svg>`}function ln(t){const e=[{name:"Korosif",en:"Corrosive",contoh:"H₂SO₄ pekat, HCl pekat, NaOH pekat",risiko:"Merusak permanen jaringan kulit/mata dan mengikis permukaan logam.",aman:"Wajib goggles + sarung tangan tahan kimia; encerkan asam ke air di lemari asam.",svg:le(`<rect x="24" y="25" width="12" height="5" transform="rotate(-35 28 28)" fill="#FFFFFF" stroke-width="1.6"/>
         <rect x="44" y="25" width="12" height="5" transform="rotate(35 52 28)" fill="#FFFFFF" stroke-width="1.6"/>
         <line x1="33" y1="32" x2="33" y2="41" stroke-width="1.8"/><line x1="47" y1="32" x2="47" y2="41" stroke-width="1.8"/>
         <rect x="21" y="45" width="16" height="5" rx="1"/>
         <path d="M41,49 L56,49 L59,46 L55,44 L45,44 Z"/>`,"Korosif")},{name:"Mudah Menyala",en:"Flammable",contoh:"Etanol, aseton, heksana, gas LPG",risiko:"Sangat mudah terbakar oleh percikan api, panas berlebih, atau gesekan statis.",aman:"Jauhkan dari pembakar bunsen, stopkontak listrik, dan zat pengoksidasi.",svg:le(`<path d="M40,21 C45,30 53,34 51,46 C49,54 45,57 40,57 C34,57 29,52 29,45 C29,39 33,35 35,32 C35,37 38,39 39,38 C38,32 39,26 40,21 Z" stroke="none"/>
         <path d="M40,36 C43,41 46,44 45,50 C44,53 42,55 40,55 C38,55 36,53 36,49 C36,45 39,42 40,36 Z" fill="#FFFFFF" stroke="none"/>
         <line x1="28" y1="58" x2="52" y2="58" stroke-width="2.4"/>`,"Mudah Menyala")},{name:"Pengoksidasi",en:"Oxidizer",contoh:"KMnO₄, H₂O₂ pekat, HNO₃, KClO₃",risiko:"Melepaskan oksigen yang dapat memicu atau memperhebat kebakaran bahan lain.",aman:"Simpan terpisah dari pelarut organik, kayu, kertas, dan zat reduktor.",svg:le(`<circle cx="40" cy="49" r="8.5" fill="none" stroke-width="2.8"/>
         <path d="M40,20 C44,27 49,30 47,38 C46,40 43,41 40,41 C37,41 34,39 34,36 C34,32 37,29 40,20 Z" stroke="none"/>`,"Pengoksidasi")},{name:"Toksik Akut",en:"Acute Toxicity",contoh:"Kalium sianida, metanol, garam raksa",risiko:"Dapat menyebabkan keracunan berat hingga kematian walau dalam dosis kecil.",aman:"Tangani tertutup di lemari asam; jangan terhirup, tertelan, atau kena kulit.",svg:le(`<line x1="27" y1="50" x2="53" y2="39" stroke-width="2.6"/><line x1="27" y1="39" x2="53" y2="50" stroke-width="2.6"/>
         <circle cx="40" cy="34" r="9" stroke="none"/><rect x="35" y="40" width="10" height="7" rx="2" stroke="none"/>
         <circle cx="37" cy="34" r="2" fill="#FFFFFF" stroke="none"/><circle cx="43" cy="34" r="2" fill="#FFFFFF" stroke="none"/>
         <polygon points="40,36 38.5,39.5 41.5,39.5" fill="#FFFFFF" stroke="none"/>`,"Toksik Akut")},{name:"Iritan / Bahaya",en:"Exclamation Mark",contoh:"Amonia encer, Na₂CO₃, detergen pekat",risiko:"Dapat mengiritasi kulit, mata, atau saluran pernapasan dan memicu alergi ringan.",aman:"Gunakan goggles & sarung tangan; hindari kontak langsung dan uap berlebih.",svg:le(`<path d="M36.5,24 L43.5,24 L42,46 L38,46 Z" stroke="none"/>
         <circle cx="40" cy="54" r="3.8" stroke="none"/>`,"Iritan")},{name:"Bahaya Lingkungan",en:"Environmental",contoh:"Limbah CuSO₄, Pb(NO₃)₂, pelarut organik",risiko:"Beracun bagi ikan, alga, dan ekosistem perairan bila dibuang sembarangan.",aman:"Kumpulkan di jeriken limbah B3 khusus; DILARANG dibuang ke wastafel.",svg:le(`<line x1="30" y1="52" x2="30" y2="27" stroke-width="2.4"/>
         <line x1="30" y1="38" x2="23" y2="31" stroke-width="2"/><line x1="30" y1="35" x2="37" y2="28" stroke-width="2"/>
         <path d="M39,47 Q47,42 54,47 Q47,52 39,47 Z" fill="#FFFFFF" stroke-width="1.8"/>
         <polygon points="54,47 59,43 59,51" fill="#FFFFFF" stroke-width="1.4"/>
         <line x1="21" y1="55" x2="59" y2="55" stroke-width="2.2"/>`,"Bahaya Lingkungan")},{name:"Mudah Meledak",en:"Explosive",contoh:"Amonium nitrat kering, peroksida organik",risiko:"Dapat meledak akibat benturan keras, gesekan, percikan api, atau pemanasan.",aman:"Hindari guncangan, pemanasan langsung, dan simpan pada ruang khusus sejuk.",svg:le(`<circle cx="35" cy="46" r="8.5" stroke="none"/>
         <path d="M41,38 L47,30 M44,41 L55,36 M45,46 L57,46 M43,51 L54,56 M36,36 L38,24 M28,37 L22,28" stroke-width="2"/>`,"Mudah Meledak")},{name:"Gas Bertekanan",en:"Gas Under Pressure",contoh:"Tabung gas O₂, N₂, H₂, CO₂ bertekanan",risiko:"Tabung bisa meledak seperti proyektil bila dipanaskan atau jatuh terguling.",aman:"Ikat tabung tegak dengan rantai pengaman dan jauhkan dari sumber panas.",svg:le(`<g transform="rotate(-35 40 42)">
           <rect x="27" y="34" width="26" height="14" rx="6" stroke="none"/>
           <rect x="52" y="38.5" width="7" height="5" rx="1" stroke="none"/>
         </g>`,"Gas Bertekanan")},{name:"Bahaya Kesehatan",en:"Health Hazard",contoh:"Benzena, formaldehida, logam berat kronis",risiko:"Risiko jangka panjang seperti gangguan napas, kerusakan organ, atau karsinogen.",aman:"Wajib bekerja di lemari asam dan patuhi batas paparan pada SDS.",svg:le(`<circle cx="40" cy="28" r="6" stroke="none"/>
         <path d="M27,56 L29,40 Q40,34 51,40 L53,56 Z" stroke="none"/>
         <polygon points="40,38 42.5,44 49,43.5 43.5,47.5 46,53.5 40,49.5 34,53.5 36.5,47.5 31,43.5 37.5,44" fill="#FFFFFF" stroke="none"/>`,"Bahaya Kesehatan")}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">9 Piktogram Bahaya Standar GHS (Klik untuk Detail)</div>
      <div class="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
        ${e.map((s,i)=>`<button type="button" data-ghs="${i}" class="p-1.5 rounded-xl border text-center cursor-pointer flex flex-col items-center gap-1 transition-colors ${i===a?"border-red-500 bg-red-500/10 ring-1 ring-red-500":"border-hairline bg-canvas hover:border-red-400"}">${s.svg}<span class="text-[9.5px] font-semibold text-ink leading-tight">${M(s.name)}</span></button>`).join("")}
      </div>
      <div class="rounded-xl border border-red-500/30 bg-canvas p-3.5 grid sm:grid-cols-[84px_1fr] gap-3 items-center">
        <div class="flex items-center justify-center">${r.svg}</div>
        <div class="space-y-1 text-xs">
          <div class="flex flex-wrap items-center gap-2"><strong class="text-sm text-ink">${M(r.name)}</strong><span class="px-2 py-0.5 rounded-full bg-red-500/10 text-red-700 dark:text-red-300 font-mono text-[10px] font-semibold">${M(r.en)}</span></div>
          <p class="text-muted"><strong>Contoh bahan:</strong> ${M(r.contoh)}</p>
          <p class="text-ink leading-relaxed"><strong>Risiko:</strong> ${M(r.risiko)}</p>
          <p class="text-accent font-medium leading-relaxed"><strong>Pengamanan wajib:</strong> ${M(r.aman)}</p>
        </div>
      </div>
    `},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-ghs]");(s==null?void 0:s.dataset.ghs)!==void 0&&(a=Number(s.dataset.ghs),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function dn(t){const e=[{name:"Labu Ukur",acc:"Presisi Tinggi",accCls:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",fungsi:"Membuat dan mengencerkan larutan hingga satu volume tepat (satu tanda batas leher).",tips:"Jangan dipakai untuk memanaskan larutan agar kalibrasi volume tidak berubah.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><rect x="35" y="10" width="10" height="28" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><line x1="33" y1="22" x2="47" y2="22" stroke="#DC2626" stroke-width="1.8"/><path d="M35,38 L19,66 Q18,70 24,70 L56,70 Q62,70 61,66 L45,38 Z" fill="#BAE6FD" stroke="#0F5C59" stroke-width="2"/></svg>'},{name:"Pipet Volumetrik",acc:"Presisi Tinggi",accCls:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",fungsi:"Memindahkan satu volume tetap larutan secara sangat akurat (misal tepat 10 mL atau 25 mL).",tips:"Wajib memakai bulb/filler karet — DILARANG menyedot dengan mulut!",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><line x1="40" y1="8" x2="40" y2="27" stroke="#0F5C59" stroke-width="4"/><line x1="35" y1="16" x2="45" y2="16" stroke="#DC2626" stroke-width="1.6"/><ellipse cx="40" cy="40" rx="8" ry="13" fill="#BAE6FD" stroke="#0F5C59" stroke-width="2"/><line x1="40" y1="53" x2="40" y2="72" stroke="#0F5C59" stroke-width="3.2"/><polygon points="38,70 42,70 40,75" fill="#0F5C59"/></svg>'},{name:"Buret & Statif",acc:"Presisi Tinggi",accCls:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",fungsi:"Mengeluarkan volume larutan titran tetes demi tetes saat titrasi (skala 0,1 mL).",tips:"Bilas terlebih dahulu dengan titran dan pastikan tidak ada gelembung udara di ujung keran.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><line x1="20" y1="10" x2="20" y2="70" stroke="#475569" stroke-width="3"/><rect x="12" y="68" width="24" height="5" fill="#334155"/><line x1="20" y1="30" x2="46" y2="30" stroke="#475569" stroke-width="2.2"/><rect x="46" y="10" width="9" height="48" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.8"/><line x1="46" y1="20" x2="52" y2="20" stroke="#334155" stroke-width="1"/><line x1="46" y1="30" x2="52" y2="30" stroke="#334155" stroke-width="1"/><line x1="46" y1="40" x2="52" y2="40" stroke="#334155" stroke-width="1"/><line x1="46" y1="50" x2="52" y2="50" stroke="#334155" stroke-width="1"/><rect x="43" y="57" width="15" height="4" rx="1" fill="#B45309"/><polygon points="48.5,61 52.5,61 50.5,69" fill="#0F5C59"/></svg>'},{name:"Gelas Ukur",acc:"Sedang",accCls:"bg-amber-500/15 text-amber-700 dark:text-amber-300",fungsi:"Mengukur volume cairan untuk persiapan umum dengan ketelitian sedang (0,5–1 mL).",tips:"Baca dasar meniskus cekung tepat sejajar mata agar bebas galat paralaks.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><rect x="30" y="12" width="20" height="54" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><rect x="31" y="34" width="18" height="31" fill="#38BDF8" opacity="0.45"/><line x1="30" y1="22" x2="38" y2="22" stroke="#334155" stroke-width="1.2"/><line x1="30" y1="32" x2="40" y2="32" stroke="#334155" stroke-width="1.2"/><line x1="30" y1="42" x2="38" y2="42" stroke="#334155" stroke-width="1.2"/><line x1="30" y1="52" x2="40" y2="52" stroke="#334155" stroke-width="1.2"/><rect x="21" y="66" width="38" height="5" rx="2" fill="#0F5C59"/></svg>'},{name:"Gelas Kimia (Beaker)",acc:"Wadah Kasar",accCls:"bg-slate-500/15 text-slate-700 dark:text-slate-300",fungsi:"Wadah melarutkan zat, mengaduk, dan memanaskan cairan (bukan alat ukur akurat).",tips:"Skala pada dinding hanya perkiraan kasar (±5%); jangan menggantikan labu ukur.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><path d="M19,18 L22,64 Q22,68 27,68 L53,68 Q58,68 58,64 L61,18" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2.2"/><path d="M22,38 L58,38 L57,64 Q57,66 53,66 L27,66 Q23,66 23,64 Z" fill="#38BDF8" opacity="0.45"/><line x1="25" y1="34" x2="34" y2="34" stroke="#334155" stroke-width="1.2"/><line x1="25" y1="46" x2="34" y2="46" stroke="#334155" stroke-width="1.2"/><line x1="25" y1="58" x2="34" y2="58" stroke="#334155" stroke-width="1.2"/></svg>'},{name:"Labu Erlenmeyer",acc:"Wadah Kasar",accCls:"bg-slate-500/15 text-slate-700 dark:text-slate-300",fungsi:"Wadah titrasi dan reaksi agar larutan mudah digoyang memutar tanpa mudah tumpah.",tips:"Lehernya yang menyempit mengurangi percikan serta penguapan saat dikocok.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><path d="M32,12 L32,29 L17,64 Q16,69 22,69 L58,69 Q64,69 63,64 L48,29 L48,12" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2.2"/><path d="M24,49 L56,49 L62,64 Q62,67 57,67 L23,67 Q18,67 18,64 Z" fill="#34D399" opacity="0.45"/><line x1="29" y1="12" x2="51" y2="12" stroke="#0F5C59" stroke-width="2.2"/></svg>'},{name:"Tabung Reaksi & Penjepit",acc:"Wadah Uji",accCls:"bg-slate-500/15 text-slate-700 dark:text-slate-300",fungsi:"Mereaksikan zat dalam jumlah kecil dan menguji perubahan warna/endapan/gas.",tips:"Saat dipanaskan, jepit dengan penjepit kayu dan arahkan mulut tabung menjauhi wajah.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><g transform="rotate(24 40 40)"><rect x="33" y="14" width="14" height="48" rx="7" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><rect x="34" y="40" width="12" height="21" rx="5" fill="#FDE68A" opacity="0.8"/><line x1="31" y1="14" x2="49" y2="14" stroke="#0F5C59" stroke-width="2.2"/></g><rect x="8" y="25" width="28" height="7" rx="2" fill="#B45309" stroke="#78350F" stroke-width="1.4"/></svg>'},{name:"Corong Pisah",acc:"Alat Pemisah",accCls:"bg-blue-500/15 text-blue-700 dark:text-blue-300",fungsi:"Memisahkan dua cairan yang tidak saling bercampur (misal air dan minyak) berdasarkan massa jenis.",tips:"Buka tutup atas terlebih dahulu sebelum membuka keran bawah agar aliran lancar.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><path d="M32,14 L48,14 L48,20 L58,34 Q54,48 40,56 Q26,48 22,34 L32,20 Z" fill="#FDE68A" stroke="#0F5C59" stroke-width="2"/><path d="M26,42 Q40,42 54,42 Q48,51 40,56 Q32,51 26,42 Z" fill="#38BDF8" opacity="0.8"/><rect x="37" y="55" width="6" height="16" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.8"/><rect x="32" y="60" width="16" height="3.5" rx="1" fill="#B45309"/></svg>'},{name:"Pembakar Bunsen",acc:"Sumber Panas",accCls:"bg-orange-500/15 text-orange-700 dark:text-orange-300",fungsi:"Memanaskan larutan atau uji nyala dengan mengatur bukaan kerah udara.",tips:"Api biru (udara cukup) jauh lebih panas dan bersih daripada api kuning berasap.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><path d="M40,12 Q50,26 47,36 Q40,39 33,36 Q30,26 40,12 Z" fill="#0284C7" class="pk-bob"/><path d="M40,21 Q45,29 44,35 Q40,37 36,35 Q35,29 40,21 Z" fill="#E0F2FE"/><rect x="35" y="37" width="10" height="24" fill="#94A3B8" stroke="#334155" stroke-width="1.8"/><path d="M24,68 L30,60 L50,60 L56,68 Z" fill="#475569" stroke="#1E293B" stroke-width="1.8"/></svg>'},{name:"Neraca Analitik",acc:"Presisi Tinggi",accCls:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",fungsi:"Menimbang massa padatan kimia dengan ketelitian sangat tinggi (hingga 0,0001 g).",tips:"Gunakan kaca arloji/kertas timbang dan tekan TARE; jangan taruh zat langsung di piringan.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><rect x="18" y="16" width="44" height="32" rx="2" fill="#F8FAFC" stroke="#475569" stroke-width="1.8"/><rect x="26" y="40" width="28" height="3.5" rx="1" fill="#94A3B8"/><rect x="14" y="48" width="52" height="20" rx="4" fill="#E2E8F0" stroke="#334155" stroke-width="2"/><rect x="22" y="54" width="28" height="9" rx="2" fill="#0F172A"/><text x="36" y="61" font-size="7" text-anchor="middle" fill="#4ADE80" font-family="ui-monospace, monospace">2,500 g</text><circle cx="57" cy="58" r="3" fill="#0F5C59"/></svg>'}],a=[{id:"high",btn:"Mata Terlalu Tinggi",eyeY:22,lineEndY:66,reading:"24,4 mL",status:"SALAH (Paralaks — terlalu rendah)",ok:!1,note:"Melihat dari atas membuat garis pandang memotong skala di bawah dasar meniskus sehingga angka terbaca lebih kecil dari sebenarnya."},{id:"level",btn:"Sejajar Dasar Meniskus",eyeY:50,lineEndY:50,reading:"25,0 mL",status:"BENAR (Akurat & Bebas Paralaks)",ok:!0,note:"Garis pandang mendatar tepat menyinggung titik terbawah cekungan meniskus air."},{id:"low",btn:"Mata Terlalu Rendah",eyeY:78,lineEndY:34,reading:"25,6 mL",status:"SALAH (Paralaks — terlalu tinggi)",ok:!1,note:"Melihat dari bawah membuat garis pandang memotong skala di atas dasar meniskus sehingga angka terbaca lebih besar."}];let n=0,o=1;const l=document.createElement("div");l.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-4",t.replaceChildren(l);const r=()=>{const i=e[n],d=a[o];l.innerHTML=`
      <div class="space-y-2.5">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Katalog Visual 10 Alat Laboratorium (Klik Alat)</div>
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
          ${e.map((c,u)=>`<button type="button" data-tool="${u}" class="p-2 rounded-xl border text-center cursor-pointer flex flex-col items-center gap-1 transition-colors ${u===n?"border-accent bg-accent/10 ring-1 ring-accent":"border-hairline bg-canvas hover:border-accent"}">${c.svg}<span class="text-[10.5px] font-semibold text-ink leading-tight">${M(c.name)}</span></button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-canvas p-3 grid sm:grid-cols-[72px_1fr] gap-3 items-center text-xs">
          <div class="flex items-center justify-center rounded-lg bg-surface border border-hairline p-1.5">${i.svg}</div>
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2"><strong class="text-sm text-ink">${M(i.name)}</strong><span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${i.accCls}">${M(i.acc)}</span></div>
            <p class="text-ink leading-relaxed"><strong>Fungsi:</strong> ${M(i.fungsi)}</p>
            <p class="text-[11px] text-muted leading-relaxed"><strong>Tips aman:</strong> ${M(i.tips)}</p>
          </div>
        </div>
      </div>

      <div class="pt-3 border-t border-hairline space-y-2.5">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Simulator Pembacaan Meniskus &amp; Galat Paralaks</div>
        <div class="flex flex-wrap gap-1.5">
          ${a.map((c,u)=>`<button type="button" data-eye="${u}" class="px-2.5 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer ${u===o?c.ok?"border-emerald-600 bg-emerald-600 text-white font-semibold":"border-red-600 bg-red-600 text-white font-semibold":"border-hairline bg-canvas text-muted"}">${M(c.btn)}</button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-canvas p-3 grid sm:grid-cols-[240px_1fr] gap-3 items-center">
          <svg viewBox="0 0 240 100" class="w-full h-24" role="img" aria-label="Simulator sudut pandang membaca meniskus air">
            <g transform="translate(28, ${d.eyeY})">
              <path d="M-14,0 Q0,-10 14,0 Q0,10 -14,0 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.8"/>
              <circle cx="4" cy="0" r="4" fill="#0F5C59"/>
              <circle cx="5" cy="-1.2" r="1.2" fill="#FFFFFF"/>
            </g>
            <line x1="42" y1="${d.eyeY}" x2="176" y2="${d.lineEndY}" stroke="${d.ok?"#15803D":"#DC2626"}" stroke-width="1.8" stroke-dasharray="5 3"/>
            <rect x="132" y="10" width="44" height="80" fill="#F8FAFC" stroke="#0F5C59" stroke-width="2"/>
            <path d="M133,42 Q154,56 175,42 L175,89 L133,89 Z" fill="#38BDF8" opacity="0.45"/>
            <path d="M133,42 Q154,56 175,42" fill="none" stroke="#0284C7" stroke-width="2.2"/>
            <line x1="164" y1="34" x2="176" y2="34" stroke="#334155" stroke-width="1.2"/>
            <line x1="160" y1="50" x2="176" y2="50" stroke="#0F5C59" stroke-width="1.6"/>
            <line x1="164" y1="66" x2="176" y2="66" stroke="#334155" stroke-width="1.2"/>
            <text x="182" y="37" font-size="8.5" fill="#475569" font-family="ui-monospace, monospace">25,6</text>
            <text x="182" y="53" font-size="9" font-weight="700" fill="#0F5C59" font-family="ui-monospace, monospace">25,0 mL</text>
            <text x="182" y="69" font-size="8.5" fill="#475569" font-family="ui-monospace, monospace">24,4</text>
          </svg>
          <div class="space-y-1.5 text-xs">
            <div class="font-mono font-bold ${d.ok?"text-emerald-700 dark:text-emerald-400":"text-red-600 dark:text-red-400"}">${M(d.status)}</div>
            <div class="font-mono text-ink">Volume terbaca: <strong class="text-base">${M(d.reading)}</strong> (sebenarnya: 25,0 mL)</div>
            <p class="text-[11px] text-muted leading-relaxed">${M(d.note)}</p>
          </div>
        </div>
      </div>
    `},s=i=>{const d=i.target,c=d==null?void 0:d.closest("button[data-tool]");if((c==null?void 0:c.dataset.tool)!==void 0){n=Number(c.dataset.tool),r();return}const u=d==null?void 0:d.closest("button[data-eye]");(u==null?void 0:u.dataset.eye)!==void 0&&(o=Number(u.dataset.eye),r())};return l.addEventListener("click",s),r(),()=>l.removeEventListener("click",s)}function cn(t){const e=[{label:"Unsur Monoatomik (He)",badge:"Zat Murni · Gas",desc:"Tersusun dari satu jenis atom tunggal (He) yang tidak berikatan dan bergerak bebas berjauhan.",legend:[R("#0284C7","Atom Helium (He)")],svg:`<svg viewBox="0 0 320 132" class="w-full h-auto" role="img" aria-label="Partikel gas helium">
        <rect x="8" y="6" width="304" height="120" rx="10" fill="rgba(2,132,199,0.05)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <g class="pk-drift-c">${N(54,40,10,"#0284C7","#0369A1","He","#FFFFFF",8)}</g>
        <g class="pk-drift-c" style="animation-delay:0.6s">${N(148,86,10,"#0284C7","#0369A1","He","#FFFFFF",8)}</g>
        <g class="pk-drift-c" style="animation-delay:1.2s">${N(228,38,10,"#0284C7","#0369A1","He","#FFFFFF",8)}</g>
        <g class="pk-drift-c" style="animation-delay:1.8s">${N(270,92,10,"#0284C7","#0369A1","He","#FFFFFF",8)}</g>
        <g class="pk-drift-c" style="animation-delay:0.3s">${N(94,68,10,"#0284C7","#0369A1","He","#FFFFFF",8)}</g>
      </svg>`},{label:"Unsur Diatomik (O₂)",badge:"Zat Murni · Gas",desc:"Setiap molekul terdiri dari dua atom oksigen (O) identik yang terikat kovalen rangkap dua.",legend:[R("#DC2626","Atom Oksigen (O)")],svg:`<svg viewBox="0 0 320 132" class="w-full h-auto" role="img" aria-label="Molekul gas oksigen O2">
        <rect x="8" y="6" width="304" height="120" rx="10" fill="rgba(220,38,38,0.05)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        ${[[66,44,0],[190,40,.7],[126,90,1.3],[256,86,.4]].map(([s,i,d])=>`<g class="pk-drift-c" style="animation-delay:${d}s">
              <line x1="${s}" y1="${i}" x2="${s+22}" y2="${i}" stroke="#991B1B" stroke-width="3.2"/>
              ${N(s,i,9,"#DC2626","#991B1B","O","#FFFFFF",8)}
              ${N(s+22,i,9,"#DC2626","#991B1B","O","#FFFFFF",8)}
            </g>`).join("")}
      </svg>`},{label:"Senyawa Murni (H₂O)",badge:"Zat Murni · Cair",desc:"Seluruh partikel berupa molekul identik (2 H + 1 O) dengan perbandingan tetap.",legend:[R("#DC2626","Atom Oksigen (O)"),R("#F8FAFC","Atom Hidrogen (H)","#475569")],svg:`<svg viewBox="0 0 320 132" class="w-full h-auto" role="img" aria-label="Senyawa murni air H2O">
        <rect x="8" y="6" width="304" height="120" rx="10" fill="rgba(14,165,233,0.06)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        ${z(66,48,"pk-drift-a",0)}
        ${z(138,42,"pk-drift-b",.4)}
        ${z(216,48,"pk-drift-a",.9)}
        ${z(102,92,"pk-drift-b",.2)}
        ${z(182,94,"pk-drift-a",.7)}
        ${z(262,86,"pk-drift-b",1.1)}
      </svg>`},{label:"Campuran Homogen (NaCl + H₂O)",badge:"Larutan · Seragam",desc:"Ion Na⁺ dan Cl⁻ tersebar merata di sela molekul air H₂O tanpa bidang batas fase.",legend:[R("#7C3AED","Kation Na⁺"),R("#15803D","Anion Cl⁻"),R("#DC2626","Oksigen (H₂O)"),R("#F8FAFC","Hidrogen (H₂O)","#475569")],svg:`<svg viewBox="0 0 320 132" class="w-full h-auto" role="img" aria-label="Larutan homogen garam dalam air">
        <rect x="8" y="6" width="304" height="120" rx="10" fill="rgba(14,165,233,0.07)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        ${z(56,46,"pk-drift-a",0)}
        ${z(160,42,"pk-drift-b",.5)}
        ${z(260,48,"pk-drift-a",1)}
        ${z(110,94,"pk-drift-b",.3)}
        ${z(216,94,"pk-drift-a",.8)}
        <g class="pk-drift-b">${N(108,48,10.5,"#7C3AED","#4C1D95","Na⁺","#FFFFFF",7.5)}</g>
        <g class="pk-drift-a" style="animation-delay:0.4s">${N(212,46,12,"#15803D","#14532D","Cl⁻","#FFFFFF",8)}</g>
        <g class="pk-drift-a" style="animation-delay:0.9s">${N(62,92,12,"#15803D","#14532D","Cl⁻","#FFFFFF",8)}</g>
        <g class="pk-drift-b" style="animation-delay:0.7s">${N(266,92,10.5,"#7C3AED","#4C1D95","Na⁺","#FFFFFF",7.5)}</g>
      </svg>`},{label:"Campuran Heterogen (Pasir + H₂O)",badge:"Suspensi · 2 Fase",desc:"Butiran pasir padat (SiO₂) mengendap di dasar wadah sehingga batas dengan air tampak jelas.",legend:[R("#B45309","Butiran Pasir Padat (SiO₂)"),R("#DC2626","Oksigen (H₂O)"),R("#F8FAFC","Hidrogen (H₂O)","#475569")],svg:`<svg viewBox="0 0 320 132" class="w-full h-auto" role="img" aria-label="Campuran heterogen pasir dan air">
        <rect x="8" y="6" width="304" height="120" rx="10" fill="rgba(14,165,233,0.06)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        ${z(68,38,"pk-drift-a",0)}
        ${z(160,34,"pk-drift-b",.4)}
        ${z(252,40,"pk-drift-a",.8)}
        <line x1="14" y1="74" x2="306" y2="74" stroke="#B45309" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65"/>
        <text x="18" y="69" font-size="7.5" fill="#B45309" font-family="ui-monospace, monospace" font-weight="700">BATAS FASE CAIR / PADAT</text>
        ${[42,74,106,138,170,202,234,266].map((s,i)=>`<g class="pk-vibrate" style="animation-delay:${i%3*.15}s">${N(s,i%2===0?94:108,12.5,"#D97706","#92400E","SiO₂","#FFFFFF",6.8)}</g>`).join("")}
      </svg>`}];let a=3,n=!1;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(o);const l=()=>{const s=e[a];o.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Laboratorium Model Partikel Materi (Berlabel &amp; Bergerak)</div>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[11px] font-mono text-ink hover:border-accent cursor-pointer">${n?"Putar Animasi":"Jeda Animasi"}</button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,d)=>`<button type="button" data-mp="${d}" class="px-2.5 py-1 rounded-lg border text-[11px] font-medium cursor-pointer ${d===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:border-accent"}">${M(i.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 ${n?"pk-anim-paused":""}">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <strong class="text-ink">${M(s.label)}</strong>
          <span class="px-2 py-0.5 rounded-full bg-accent/10 border border-accent/30 font-mono text-[10px] text-accent font-semibold">${M(s.badge)}</span>
        </div>
        ${s.svg}
        <div class="flex flex-wrap gap-x-4 gap-y-1 pt-1 border-t border-hairline">${s.legend.join("")}</div>
        <p class="text-[11px] text-muted leading-relaxed">${M(s.desc)}</p>
      </div>
    `},r=s=>{const i=s.target;if(i!=null&&i.closest('button[data-action="toggle-anim"]')){n=!n,l();return}const d=i==null?void 0:i.closest("button[data-mp]");(d==null?void 0:d.dataset.mp)!==void 0&&(a=Number(d.dataset.mp),l())};return o.addEventListener("click",r),l(),()=>o.removeEventListener("click",r)}function un(t){const e=[{name:"Filtrasi",basis:"Ukuran Partikel",desc:"Kertas saring menahan padatan tak larut (residu pasir) dan meloloskan cairan jernih (filtrat).",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><polygon points="18,16 62,16 44,40 36,40" fill="#FEF3C7" stroke="#0F5C59" stroke-width="2"/><rect x="37" y="40" width="6" height="10" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.6"/><circle cx="38" cy="28" r="2.2" fill="#B45309"/><circle cx="43" cy="25" r="2.2" fill="#B45309"/><circle cx="40" cy="33" r="2" fill="#B45309"/><path d="M26,48 L54,48 L58,68 L22,68 Z" fill="#BAE6FD" stroke="#0F5C59" stroke-width="1.8"/><circle cx="40" cy="54" r="1.8" fill="#0284C7" class="pk-vapor"/></svg>'},{name:"Distilasi",basis:"Perbedaan Titik Didih",desc:"Zat bertitik didih lebih rendah menguap lebih dulu, didinginkan di kondensor, lalu menetes murni.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><circle cx="22" cy="48" r="12" fill="#BAE6FD" stroke="#0F5C59" stroke-width="2"/><rect x="19" y="24" width="6" height="14" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.6"/><line x1="25" y1="28" x2="58" y2="42" stroke="#0284C7" stroke-width="7" opacity="0.45"/><line x1="25" y1="28" x2="58" y2="42" stroke="#0F5C59" stroke-width="2"/><path d="M54,48 L70,48 L72,68 L52,68 Z" fill="#CCFBF1" stroke="#0F5C59" stroke-width="1.8"/><path d="M16,64 L28,64" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/></svg>'},{name:"Kristalisasi",basis:"Penguapan Pelarut",desc:"Memanaskan larutan hingga air menguap habis meninggalkan kristal zat padat (mis. garam NaCl).",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M18,40 Q40,56 62,40 Z" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><rect x="33" y="40" width="5" height="5" fill="#FFFFFF" stroke="#475569" stroke-width="1"/><rect x="41" y="42" width="5" height="5" fill="#FFFFFF" stroke="#475569" stroke-width="1"/><path d="M32,34 Q30,26 34,20 M40,32 Q42,24 38,17 M48,34 Q46,26 50,20" fill="none" stroke="#64748B" stroke-width="1.8" class="pk-vapor"/><path d="M40,55 Q46,62 40,68 Q34,62 40,55 Z" fill="#F97316"/></svg>'},{name:"Sublimasi",basis:"Padat → Gas Langsung",desc:"Uap kapur barus/iodin naik lalu mengkristal kembali menempel pada corong terbalik dingin.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><polygon points="18,38 62,38 40,14" fill="#F1F5F9" stroke="#0F5C59" stroke-width="1.8"/><rect x="20" y="38" width="40" height="30" rx="2" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><circle cx="34" cy="60" r="3" fill="#B45309"/><circle cx="44" cy="60" r="3" fill="#7C3AED"/><path d="M42,54 Q40,42 40,28" stroke="#7C3AED" stroke-width="2" stroke-dasharray="3 2" class="pk-vapor"/></svg>'},{name:"Ekstraksi",basis:"Beda Kelarutan",desc:"Corong pisah memisahkan dua lapisan cairan tak saling campur (lapisan bawah dialirkan keluar).",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M32,12 L48,12 L56,34 Q50,48 40,56 Q30,48 24,34 Z" fill="#FDE68A" stroke="#0F5C59" stroke-width="2"/><path d="M27,40 Q40,40 53,40 Q48,50 40,56 Q32,50 27,40 Z" fill="#38BDF8" opacity="0.8"/><rect x="37" y="56" width="6" height="14" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.6"/><rect x="32" y="60" width="16" height="3.5" rx="1" fill="#B45309"/></svg>'},{name:"Kromatografi",basis:"Kecepatan Rambat",desc:"Pelarut naik di kertas membawa noda tinta terpisah sesuai kekuatan daya serap dan kelarutannya.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><rect x="20" y="14" width="40" height="54" rx="3" fill="#F8FAFC" stroke="#475569" stroke-width="2"/><rect x="22" y="54" width="36" height="12" fill="#BAE6FD" opacity="0.7"/><rect x="31" y="18" width="18" height="44" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/><line x1="31" y1="24" x2="49" y2="24" stroke="#0284C7" stroke-width="1" stroke-dasharray="2 2"/><circle cx="40" cy="31" r="3.2" fill="#0284C7"/><circle cx="40" cy="44" r="3.2" fill="#EAB308"/><line x1="31" y1="53" x2="49" y2="53" stroke="#64748B" stroke-width="1"/></svg>'}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Ilustrasi Rangkaian 6 Teknik Pemisahan Campuran</div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        ${e.map((s,i)=>`<button type="button" data-sep="${i}" class="p-2 rounded-xl border text-center cursor-pointer flex flex-col items-center gap-1 ${i===a?"border-accent bg-accent/10 ring-1 ring-accent":"border-hairline bg-canvas hover:border-accent"}">${s.svg}<span class="text-[11px] font-semibold text-ink">${M(s.name)}</span></button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 grid sm:grid-cols-[80px_1fr] gap-3 items-center text-xs">
        <div class="flex items-center justify-center rounded-lg bg-surface border border-hairline p-1.5">${r.svg}</div>
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-2"><strong class="text-sm text-ink">${M(r.name)}</strong><span class="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-mono text-[10px] font-semibold">Dasar: ${M(r.basis)}</span></div>
          <p class="text-ink leading-relaxed">${M(r.desc)}</p>
        </div>
      </div>
    `},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-sep]");(s==null?void 0:s.dataset.sep)!==void 0&&(a=Number(s.dataset.sep),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function pn(t){const e=[{name:"1. Koagulasi Tawas",color:"#92400E",turbidity:"Tinggi → Menggumpal",note:"Tawas Al₂(SO₄)₃ membentuk flok agar-agar Al(OH)₃ yang menangkap partikel lumpur halus."},{name:"2. Sedimentasi",color:"#B45309",turbidity:"Flok Mengendap",note:"Gumpalan berat perlahan mengendap di dasar bak penenang sehingga air atas mulai bening."},{name:"3. Filtrasi & Karbon Aktif",color:"#0284C7",turbidity:"Jernih & Tak Berbau",note:"Pasir menyaring partikel halus tersisa, sementara pori karbon aktif menyerap bau dan zat warna organik."},{name:"4. Disinfeksi",color:"#0F5C59",turbidity:"Aman Mikrobiologis",note:"Klorinasi (kaporit), ozon, atau sinar UV membunuh bakteri patogen seperti E. coli."}];let a=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(n);const o=()=>{const r=e[a],s=[.65,.42,.2,.14][a];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Alur Visual 4 Tahap IPAL &amp; Penjernihan Air</div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        ${e.map((i,d)=>`<button type="button" data-wt="${d}" class="px-2.5 py-2 rounded-lg border text-[11px] text-left cursor-pointer ${d===a?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:border-accent"}">${M(i.name)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 grid sm:grid-cols-[220px_1fr] gap-3 items-center">
        <svg viewBox="0 0 220 96" class="w-full h-24" role="img" aria-label="Bak pengolahan air tahap ${M(r.name)}">
          <rect x="16" y="16" width="188" height="66" rx="6" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/>
          <rect x="18" y="30" width="184" height="50" rx="4" fill="${r.color}" opacity="${s}"/>
          ${a===0?'<circle cx="62" cy="46" r="4" fill="#78350F" class="pk-drift-a"/><circle cx="112" cy="52" r="5" fill="#78350F" class="pk-drift-b"/><circle cx="158" cy="44" r="4.5" fill="#78350F" class="pk-drift-a"/>':""}
          ${a===1?'<circle cx="60" cy="44" r="5" fill="#78350F" class="pk-settle"/><circle cx="112" cy="40" r="5.5" fill="#78350F" class="pk-settle" style="animation-delay:0.6s"/><circle cx="158" cy="46" r="4.8" fill="#78350F" class="pk-settle" style="animation-delay:1.2s"/><rect x="18" y="70" width="184" height="10" fill="#78350F" opacity="0.65"/>':""}
          ${a===2?'<rect x="18" y="54" width="184" height="9" fill="#FDE68A"/><rect x="18" y="63" width="184" height="9" fill="#334155"/><rect x="18" y="72" width="184" height="8" fill="#94A3B8"/>':""}
          ${a===3?'<line x1="66" y1="20" x2="66" y2="76" stroke="#8B5CF6" stroke-width="3" stroke-dasharray="4 3" class="pk-hbond-pulse"/><line x1="110" y1="20" x2="110" y2="76" stroke="#8B5CF6" stroke-width="3" stroke-dasharray="4 3" class="pk-hbond-pulse"/><line x1="154" y1="20" x2="154" y2="76" stroke="#8B5CF6" stroke-width="3" stroke-dasharray="4 3" class="pk-hbond-pulse"/>':""}
          <text x="110" y="92" font-size="8" text-anchor="middle" fill="#475569" font-family="ui-monospace, monospace">Status: ${M(r.turbidity)}</text>
        </svg>
        <div class="space-y-1 text-xs">
          <strong class="text-sm text-ink">${M(r.name)}</strong>
          <p class="text-ink leading-relaxed">${M(r.note)}</p>
        </div>
      </div>
    `},l=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-wt]");(s==null?void 0:s.dataset.wt)!==void 0&&(a=Number(s.dataset.wt),o())};return n.addEventListener("click",l),o(),()=>n.removeEventListener("click",l)}function mn(t){let e="h2";const a=document.createElement("div");a.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.replaceChildren(a);const n=()=>{a.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Visual Energi Terbarukan &amp; Skala Nanometer</div>
      <div class="flex flex-wrap gap-1.5">
        <button type="button" data-ce="h2" class="px-2.5 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer ${e==="h2"?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">Sel Surya + Hidrogen Hijau</button>
        <button type="button" data-ce="nano" class="px-2.5 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer ${e==="nano"?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">Perbandingan Skala Nano (SA/V)</button>
      </div>
      ${e==="h2"?`<div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
              <svg viewBox="0 0 320 120" class="w-full h-auto" role="img" aria-label="Elektrolisis air bertenaga panel surya menghasilkan H2 dan O2">
                <rect x="14" y="20" width="76" height="44" rx="4" fill="#0F5C59" stroke="#0B3E3C" stroke-width="2"/>
                <line x1="14" y1="35" x2="90" y2="35" stroke="#5EEAD4" stroke-width="1"/><line x1="14" y1="49" x2="90" y2="49" stroke="#5EEAD4" stroke-width="1"/>
                <line x1="39" y1="20" x2="39" y2="64" stroke="#5EEAD4" stroke-width="1"/><line x1="65" y1="20" x2="65" y2="64" stroke="#5EEAD4" stroke-width="1"/>
                <text x="52" y="79" font-size="8" text-anchor="middle" fill="#0F5C59" font-family="ui-monospace, monospace" font-weight="700">Panel Surya</text>
                <polyline points="90,34 150,34 150,48" fill="none" stroke="#B45309" stroke-width="2"/>
                <polyline points="90,50 240,50 240,48" fill="none" stroke="#0F5C59" stroke-width="2"/>
                <circle cx="120" cy="34" r="5" fill="#F59E0B" class="pk-drift-a"/><text x="120" y="37" font-size="6.5" text-anchor="middle" fill="#FFFFFF" font-weight="700">e⁻</text>
                <rect x="128" y="48" width="136" height="58" rx="6" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
                <rect x="145" y="48" width="10" height="46" fill="#475569"/>
                <rect x="235" y="48" width="10" height="46" fill="#475569"/>
                <g class="pk-vapor">${N(164,72,7.5,"#0284C7","#0369A1","H₂","#FFFFFF",6.8)}</g>
                <g class="pk-vapor" style="animation-delay:0.8s">${N(152,86,7.5,"#0284C7","#0369A1","H₂","#FFFFFF",6.8)}</g>
                <g class="pk-vapor" style="animation-delay:0.4s">${N(224,76,8.5,"#DC2626","#991B1B","O₂","#FFFFFF",6.8)}</g>
                <text x="196" y="116" font-size="8" text-anchor="middle" fill="#0369A1" font-family="ui-monospace, monospace" font-weight="700">2 H₂O(l) → 2 H₂(g) + O₂(g)</text>
              </svg>
              <div class="flex flex-wrap gap-x-4 gap-y-1 pt-1 border-t border-hairline">
                ${R("#0284C7","Gas Hidrogen Hijau (H₂)")}
                ${R("#DC2626","Gas Oksigen (O₂)")}
                ${R("#F59E0B","Aliran Elektron (e⁻)")}
              </div>
            </div>`:`<div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
              <svg viewBox="0 0 320 116" class="w-full h-auto" role="img" aria-label="Perbandingan kubus besar dan kubus kecil untuk rasio SA/V">
                <rect x="34" y="24" width="60" height="60" fill="#CCFBF1" stroke="#0F5C59" stroke-width="2.2"/>
                <text x="64" y="58" font-size="10" text-anchor="middle" fill="#0F5C59" font-family="ui-monospace, monospace" font-weight="700">s = 20 nm</text>
                <text x="64" y="102" font-size="8.5" text-anchor="middle" fill="#475569" font-family="ui-monospace, monospace">SA/V = 0,3 nm⁻¹</text>
                <text x="148" y="58" font-size="18" text-anchor="middle" fill="#B45309" font-weight="700">→</text>
                ${[0,1,2].map(l=>[0,1,2].map(r=>`<rect x="${192+r*22}" y="${22+l*22}" width="18" height="18" fill="#FDE68A" stroke="#B45309" stroke-width="1.6"/>`).join("")).join("")}
                <text x="223" y="102" font-size="8.5" text-anchor="middle" fill="#B45309" font-family="ui-monospace, monospace" font-weight="700">s kecil → SA/V melonjak!</text>
              </svg>
              <p class="text-[11px] text-muted leading-relaxed">Volume total tetap sama, tetapi sisi yang terpapar di permukaan bertambah berlipat ganda sehingga katalis nano jauh lebih reaktif.</p>
            </div>`}
    `},o=l=>{var s;const r=(s=l.target)==null?void 0:s.closest("button[data-ce]");((r==null?void 0:r.dataset.ce)==="h2"||(r==null?void 0:r.dataset.ce)==="nano")&&(e=r.dataset.ce,n())};return a.addEventListener("click",o),n(),()=>a.removeEventListener("click",o)}function xn(t,e){const a=String(t.mode||"three-levels");return a==="scientific-method"?sn(e):a==="apd-gallery"?on(e):a==="ghs-pictograms"?ln(e):a==="lab-apparatus"?dn(e):a==="matter-particles"?cn(e):a==="separation-apparatus"?un(e):a==="water-treatment"?pn(e):a==="clean-energy-nano"?mn(e):rn(e)}const fn={phenomenonFigure:qt,particleScene:Jt,atomOrbitalDiagram:_t,moleculeVseprView:Zt,energyProfileChart:Yt,phTitrationPlot:ta,reactionEquilibriumSim:na,electrochemCell:ra,molBridgeSim:oa,acidBaseDissociationSim:la,colligativeSim:pa,stoichWorksheetWidget:ma,basicLawsSim:ba,nomenclatureSim:$a,reactionBalancerSim:Ma,periodicTrendsSim:La,kineticsRateSim:Ta,solutionEquilibriaSim:Ka,bondingPolaritySim:Ua,organicMechanismSim:Ya,nuclearSpectroSim:nn,labSafetyAndMatterSim:xn};function gt(t,e){const a=fn[t.tipe];if(!a)return e.textContent=t.caption||"Visual tidak tersedia.",()=>{};const n=document.createElement("div");n.className="space-y-2";const o=document.createElement("div"),l=document.createElement("p");return l.className="text-xs text-muted leading-relaxed",l.textContent=t.caption,n.append(o,l),e.replaceChildren(n),a(t.config||{},o)}function H(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Y(t){return H(t).replace(/==([\s\S]+?)==/g,'<mark class="pk-stabilo">$1</mark>')}function $t(t){return String(t??"").split("||").map(a=>a.trim()).filter(Boolean).map(a=>H(a).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,'<span class="pk-frac"><span class="pk-frac-num">$1</span><span class="pk-frac-den">$2</span></span>')).map(a=>`<div class="leading-loose">${a}</div>`).join("")}function gn(t){switch(t.tipe){case"prose":return`
        <div class="space-y-2.5">
          ${t.subjudul?`<h3 class="font-serif text-lg font-bold text-ink">${H(t.subjudul)}</h3>`:""}
          ${t.paragraf.map(e=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${Y(e)}</p>`).join("")}
        </div>`;case"formulaBox":return`
        <div class="rounded-xl border-2 border-accent/40 bg-surface overflow-hidden">
          <div class="px-4 py-2 bg-accent/10 border-b border-accent/20 flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-wider font-bold text-accent">${H(t.judul)}</span>
            ${t.kapanDipakai?`<span class="text-[11px] text-muted">${H(t.kapanDipakai)}</span>`:""}
          </div>
          ${t.syarat?`<div data-role="formula-syarat" class="px-4 py-2 bg-subtle/70 border-b border-hairline text-xs text-muted text-center leading-relaxed">
                   <strong class="font-semibold text-ink">Syarat berlaku:</strong> ${Y(t.syarat)}
                 </div>`:""}
          <div class="px-4 py-5 bg-canvas/60 text-center">
            <div class="font-mono text-lg sm:text-xl font-bold tracking-tight text-ink space-y-2">${$t(t.rumus)}</div>
          </div>
          <div class="px-4 py-3 border-t border-hairline space-y-2">
            <p class="font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">Keterangan Simbol</p>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              ${t.keterangan.map(e=>`<li class="flex items-baseline gap-1.5">
                    <span class="px-1.5 py-0.5 rounded bg-subtle font-mono font-bold text-accent shrink-0">${H(e.simbol)}</span>
                    <span class="text-ink/90">= ${H(e.arti)}${e.satuan?` <span class="font-mono text-muted">(${H(e.satuan)})</span>`:""}</span>
                  </li>`).join("")}
            </ul>
            ${t.catatan?`<p class="pt-2 mt-2 border-t border-hairline text-xs text-amberlab leading-relaxed text-justify"><strong class="font-semibold">Catatan:</strong> ${Y(t.catatan)}</p>`:""}
          </div>
        </div>`;case"comparisonTable":return`
        <div class="rounded-xl border border-hairline bg-surface overflow-hidden">
          ${t.judul?`<div class="px-4 py-2.5 bg-subtle border-b border-hairline font-serif text-base font-bold text-ink">${H(t.judul)}</div>`:""}
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-[13px]">
              <thead class="bg-canvas border-b border-hairline font-mono text-[11px] uppercase text-muted">
                <tr>${t.kolom.map(e=>`<th class="px-3.5 py-2.5 font-semibold whitespace-nowrap">${H(e)}</th>`).join("")}</tr>
              </thead>
              <tbody class="divide-y divide-hairline">
                ${t.baris.map(e=>`<tr class="hover:bg-subtle/40">
                      ${e.map((a,n)=>`<td class="px-3.5 py-2.5 align-top ${n===0?"font-semibold text-ink whitespace-nowrap":"text-ink/90"}">${Y(a)}</td>`).join("")}
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
          ${t.catatan?`<p class="px-4 py-2.5 border-t border-hairline text-xs text-muted bg-canvas/50 text-justify">${Y(t.catatan)}</p>`:""}
        </div>`;case"workedRule":return`
        <div class="rounded-xl border border-hairline bg-surface p-4 sm:p-5 space-y-3">
          <p class="font-serif text-base font-bold text-ink">${H(t.judul)}</p>
          <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed text-justify">
            ${t.langkah.map(e=>`<li>${Y(e)}</li>`).join("")}
          </ol>
          ${t.kesimpulan?`<p class="px-3.5 py-2 rounded-lg status-ok font-mono text-xs font-semibold">${Y(t.kesimpulan)}</p>`:""}
        </div>`;case"misconceptionCards":return`
        <div class="space-y-3">
          ${t.judul?`<h3 class="font-serif text-lg font-bold text-ink">${H(t.judul)}</h3>`:""}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${t.item.map(e=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline border-l-4 border-l-amberlab space-y-2">
                <p class="font-mono text-[10px] uppercase tracking-wider text-amberlab font-bold">Luruskan Miskonsepsi</p>
                <p class="text-xs text-muted line-through">${H(e.salah)}</p>
                <p class="text-sm font-semibold text-ink">${Y(e.benar)}</p>
                <p class="text-xs text-muted leading-relaxed text-justify">${Y(e.alasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"applicationCards":return`
        <div class="space-y-3">
          ${t.judul?`<h3 class="font-serif text-lg font-bold text-ink">${H(t.judul)}</h3>`:""}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${t.item.map(e=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline space-y-1.5">
                ${e.tag?`<span class="inline-block px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-accent font-semibold">${H(e.tag)}</span>`:""}
                <p class="font-serif text-base font-bold text-ink leading-snug">${H(e.konteks)}</p>
                <p class="text-xs text-muted leading-relaxed text-justify">${Y(e.penjelasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"callout":return`
        <div class="p-4 rounded-r-xl border border-hairline border-l-4 ${t.gaya==="warn"?"border-l-amberlab bg-subtle/60":t.gaya==="tip"?"border-l-accent bg-subtle/60":"border-l-hairline bg-surface"} space-y-1">
          <p class="font-mono text-[11px] uppercase tracking-wider font-bold text-ink">${H(t.judul)}</p>
          <p class="text-sm text-ink/90 leading-relaxed text-justify">${Y(t.isi)}</p>
        </div>`;case"selfCheck":return`
        <details class="rounded-xl border border-hairline bg-surface p-4 space-y-2">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Cek Pikiran: ${H(t.pertanyaan)}</summary>
          <p class="pt-2 border-t border-hairline text-xs text-muted leading-relaxed text-justify"><strong>Petunjuk:</strong> ${Y(t.petunjuk)}</p>
        </details>`}}function bt(t,e){const a=t.nodes.find(n=>n.id===e)||t.nodes[0];return`
    <div class="rounded-xl border border-hairline bg-surface p-5 space-y-4" data-role="concept-map">
      <div class="space-y-1">
        <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">Peta Konsep Interaktif</p>
        <h3 class="font-serif text-xl font-bold text-ink">${H(t.judul)}</h3>
        ${t.deskripsi?`<p class="text-xs text-muted">${H(t.deskripsi)}</p>`:""}
      </div>
      <div class="flex flex-wrap gap-2">
        ${t.nodes.map((n,o)=>{const l=(a==null?void 0:a.id)===n.id;return`<button type="button" data-map-node="${H(n.id)}" class="px-3 py-2 rounded-lg border text-xs font-semibold transition-colors text-left ${l?"border-accent bg-accent text-white":"border-hairline bg-canvas text-ink hover:border-accent"}"><span class="font-mono mr-1.5 opacity-80">0${o+1}</span>${H(n.label)}</button>`}).join("")}
      </div>
      ${a?`<div class="p-4 rounded-lg bg-canvas border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
               <div class="space-y-1">
                 <p class="font-semibold text-sm text-ink">${H(a.label)}</p>
                 <p class="text-xs text-muted leading-relaxed text-justify">${Y(a.ringkasan)}</p>
               </div>
               ${typeof a.targetStepIndex=="number"?`<button type="button" data-jump-concept="${a.targetStepIndex}" class="shrink-0 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold">Pelajari →</button>`:""}
             </div>`:""}
    </div>`}function bn(t){var o;const e=t.ringkasanRumus||[],a=t.konstanta||[],n=((o=t.petaKonsep)==null?void 0:o.nodes)||[];return`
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
                       <p class="text-[11px] font-semibold text-accent">${H(l.label)}</p>
                       <div class="font-mono text-sm font-bold text-ink">${$t(l.rumus)}</div>
                       <p class="text-[11px] text-muted text-justify">${H(l.keterangan)}</p>
                     </div>`).join("")}
               </section>`:""}

        ${a.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Konstanta &amp; Data Acuan</h3>
                 <div class="rounded-lg border border-hairline overflow-hidden">
                   <table class="w-full text-left text-xs">
                     <tbody class="divide-y divide-hairline">
                       ${a.map(l=>`<tr>
                             <td class="px-3 py-2 font-mono font-bold text-accent whitespace-nowrap">${H(l.simbol)}</td>
                             <td class="px-3 py-2 font-mono text-ink">${H(l.nilai)}</td>
                             <td class="px-3 py-2 text-muted text-[11px]">${H(l.catatan||"")}</td>
                           </tr>`).join("")}
                     </tbody>
                   </table>
                 </div>
               </section>`:""}

        ${n.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Navigasi Peta Konsep</h3>
                 <div class="space-y-1.5">
                   ${n.map((l,r)=>`<button type="button" data-drawer-jump="${typeof l.targetStepIndex=="number"?l.targetStepIndex:r}" class="w-full text-left p-2.5 rounded-lg border border-hairline bg-canvas hover:border-accent transition-colors space-y-0.5">
                         <p class="text-xs font-semibold text-ink"><span class="font-mono text-accent mr-1.5">0${r+1}</span>${H(l.label)}</p>
                         <p class="text-[11px] text-muted line-clamp-2">${H(l.ringkasan)}</p>
                       </button>`).join("")}
                 </div>
               </section>`:""}
        <p class="text-[11px] text-muted border-t border-hairline pt-3">Drawer ini hanya memuat rumus, konstanta, dan kerangka konsep—tidak menampilkan kunci jawaban soal.</p>
      </aside>
    </div>`}const hn="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function $(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function kn(t){return t==="teori"?"Soal Teori":t==="penerapan"?"Penerapan":"Perhitungan"}function vn(t,e){var Re,qe,Je,Qe,Ue,Ge,Ve,_e,Ze,Ye,We,Xe,et,tt,at;const a=!!t.praktikum,n=!a&&!!t.ayatOfTheDay,o=!!((Re=t.ringkasanRumus)!=null&&Re.length||(qe=t.konstanta)!=null&&qe.length||(Qe=(Je=t.petaKonsep)==null?void 0:Je.nodes)!=null&&Qe.length),l=a?[{key:"fenomena",label:"Fenomena"},{key:"konsep",label:"Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"praktikum",label:"Praktikum & LKPD"},{key:"latihan",label:"Latihan Mandiri"},{key:"evaluasi",label:"Evaluasi & Kirim"}]:[{key:"fenomena",label:"Fenomena & Peta"},{key:"konsep",label:"Materi & Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"latihan",label:"Latihan Uraian"},{key:"evaluasi",label:"Evaluasi PG"},{key:"refleksi-kirim",label:"Refleksi & Kirim"}],r=b=>l.findIndex(F=>F.key===b);let s=!n,i=0,d=0,c=(Ve=(Ge=(Ue=t.petaKonsep)==null?void 0:Ue.nodes)==null?void 0:Ge[0])==null?void 0:Ve.id,u=null;const p=`pk_quiz_draft_${t.id}`,m=t.evaluasi.map(()=>null);let f=null;const x=n&&t.ayatOfTheDay?`
    <section data-role="opening-cover" class="${s?"hidden ":""}min-h-screen flex flex-col bg-canvas pk-cover-enter">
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
              Kelas ${$(t.meta.kelas)} &middot; Fase ${$(t.meta.fase)}${t.meta.semester?` &middot; Semester ${$(t.meta.semester)}`:""} &middot; ${t.meta.estimasiMenit} menit
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl font-bold leading-tight text-ink">${$(t.meta.judul)}</h1>
            <p class="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">${$(t.meta.subjudul)}</p>
          </div>
          <div class="p-5 sm:p-7 rounded-2xl bg-surface border border-hairline space-y-3.5 text-center" data-role="ayat-of-the-day">
            <p class="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">Ayat of the Day &middot; Tadabbur Ilmiah</p>
            <p class="font-arabic text-2xl sm:text-[28px] text-ink leading-loose">${$(t.ayatOfTheDay.arab)}</p>
            <p class="text-sm sm:text-[15px] italic text-ink/90 max-w-2xl mx-auto leading-relaxed">${$(t.ayatOfTheDay.arti)}</p>
            <p class="font-mono text-xs text-muted">${$(t.ayatOfTheDay.sumber)}</p>
            ${t.ayatOfTheDay.tadabbur?`<p class="pt-3 border-t border-hairline text-xs sm:text-sm text-muted max-w-2xl mx-auto leading-relaxed text-justify">${$(t.ayatOfTheDay.tadabbur)}</p>`:""}
          </div>
          <div class="pt-2">
            <button type="button" data-action="start-learning" class="px-8 py-3 rounded-xl bg-accent text-white font-semibold text-sm shadow-sm hover:opacity-95 transition-opacity">
              Mulai Belajar →
            </button>
          </div>
        </div>
      </div>
    </section>`:"";e.innerHTML=`
    ${x}
    <div data-role="reader-shell" class="${s?"":"hidden "}pk-reader-enter">
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div class="min-w-0">
            <div class="flex items-center gap-3">
              <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Alur Belajar</a>
              ${n?'<button type="button" data-action="show-cover" class="text-xs text-muted hover:text-accent">Pembuka</button>':""}
            </div>
            <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${$(t.meta.judul)}</h1>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${o?'<button type="button" data-role="open-ref" class="px-3 py-1.5 rounded-lg border border-accent/40 bg-subtle/60 text-accent text-xs font-semibold hover:bg-accent hover:text-white transition-colors">Rumus &amp; Peta</button>':""}
            <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
          </div>
        </div>
        <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto" aria-label="Tahapan pembelajaran">
          ${l.map((b,F)=>`
            <button type="button" data-stage-btn="${F}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
              <span class="font-mono tabular-nums mr-1.5">0${F+1}</span>${$(b.label)}
            </button>`).join("")}
        </nav>
      </header>
      <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        ${l.map((b,F)=>`<section data-stage-panel="${F}" data-stage-key="${b.key}" class="${F===0?"":"hidden "}space-y-6"></section>`).join("")}
        <div class="mt-10 pt-5 border-t border-hairline flex items-center justify-between">
          <button type="button" data-nav="prev" class="px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium disabled:opacity-40">Sebelumnya</button>
          <span data-role="stage-indicator" class="font-mono tabular-nums text-xs text-muted"></span>
          <button type="button" data-nav="next" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium disabled:opacity-40">Lanjut</button>
        </div>
      </main>
    </div>
    ${o?bn(t):""}
  `;const h=b=>e.querySelector(`[data-stage-key="${b}"]`),y=h("fenomena"),g=!!!t.ayatOfTheDay&&a&&!!t.fenomena.integrasiIslam;y.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono tabular-nums text-xs uppercase tracking-wider text-accent">
          Kelas ${$(t.meta.kelas)} &middot; Fase ${$(t.meta.fase)}${t.meta.semester?` &middot; Semester ${$(t.meta.semester)}`:""} &middot; ${t.meta.estimasiMenit} menit
        </p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${$(t.fenomena.pertanyaanPemantik)}</h2>
        ${t.fenomena.narasi.map(b=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${Y(b)}</p>`).join("")}
        ${g&&t.fenomena.integrasiIslam?`<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${$(t.fenomena.integrasiIslam.arab)}</p>
                <p class="text-xs italic text-muted">${$(t.fenomena.integrasiIslam.arti)} (${$(t.fenomena.integrasiIslam.sumber)})</p>
              </blockquote>`:""}
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
    ${(_e=t.meta.tujuanPembelajaran)!=null&&_e.length||(Ze=t.meta.prasyarat)!=null&&Ze.length||(Ye=t.meta.kataKunci)!=null&&Ye.length?`<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
             ${(We=t.meta.tujuanPembelajaran)!=null&&We.length?`<div class="lg:col-span-7 p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
                      <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-bold">Tujuan Pembelajaran</p>
                      <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed">
                        ${t.meta.tujuanPembelajaran.map(b=>`<li>${$(b)}</li>`).join("")}
                      </ol>
                    </div>`:""}
             <div class="${(Xe=t.meta.tujuanPembelajaran)!=null&&Xe.length?"lg:col-span-5":"lg:col-span-12"} p-5 rounded-xl bg-surface border border-hairline space-y-3">
               ${(et=t.meta.prasyarat)!=null&&et.length?`<div class="space-y-1.5">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Prasyarat</p>
                        <ul class="list-disc pl-4 space-y-1 text-xs text-ink/90">
                          ${t.meta.prasyarat.map(b=>`<li>${$(b)}</li>`).join("")}
                        </ul>
                      </div>`:""}
               ${(tt=t.meta.kataKunci)!=null&&tt.length?`<div class="space-y-1.5 pt-2 border-t border-hairline">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Kata Kunci</p>
                        <div class="flex flex-wrap gap-1.5">
                          ${t.meta.kataKunci.map(b=>`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[11px] text-ink">${$(b)}</span>`).join("")}
                        </div>
                      </div>`:""}
             </div>
           </div>`:""}
    ${t.petaKonsep?`<div data-role="concept-map-slot">${bt(t.petaKonsep,c)}</div>`:""}
  `;const k=y.querySelector('[data-role="phenomenon-slot"]');gt({tipe:"phenomenonFigure",config:t.fenomena.gambar,caption:t.fenomena.gambar.caption},k);const w=h("konsep"),C=()=>{var ke;u&&(u(),u=null);const b=t.langkahKonsep[d];if(!b){w.innerHTML='<p class="text-sm text-muted">Belum ada langkah konsep untuk materi ini.</p>';return}const F=b.layout||(b.visual?"split":"wide"),Q=(b.blok||[]).map(gn).join(""),P=`
      ${b.paragraf.map(ce=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${Y(ce)}</p>`).join("")}
      ${(ke=b.poinKunci)!=null&&ke.length?`<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${b.poinKunci.map(ce=>`<li>${$(ce)}</li>`).join("")}</ul>`:""}
      ${Q}
      ${b.miskonsepsi?`<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
              <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
              <p class="text-xs text-muted line-through">${$(b.miskonsepsi.salah)}</p>
              <p class="text-sm font-semibold text-ink">${$(b.miskonsepsi.benar)}</p>
              <p class="text-xs text-muted">${$(b.miskonsepsi.alasan)}</p>
            </div>`:""}
      ${b.cekPaham?`<div class="pt-3 border-t border-hairline text-xs space-y-1">
              <p class="font-semibold text-ink">Cek Pikiran: ${$(b.cekPaham.pertanyaan)}</p>
              <p class="text-muted">${$(b.cekPaham.petunjuk)}</p>
            </div>`:""}
    `,Z=`
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
        <p class="font-mono tabular-nums text-xs text-muted">Sub-materi ${d+1} / ${t.langkahKonsep.length}</p>
        <div class="flex flex-wrap gap-1.5">
          ${t.langkahKonsep.map((ce,ue)=>`<button type="button" data-concept-btn="${ue}" title="${$(ce.judul)}" class="min-w-[28px] h-7 px-2 rounded border text-xs font-mono tabular-nums ${ue===d?"bg-accent text-white border-accent font-bold":"border-hairline bg-surface text-muted hover:border-accent"}">${ue+1}</button>`).join("")}
        </div>
      </div>
    `;let ie="";F==="wide"?ie=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${$(b.judul)}</h2>
          ${b.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="space-y-5">${P}</div>
        </div>
      `:F==="visual-top"?ie=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${$(b.judul)}</h2>
          ${b.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="max-w-4xl space-y-5">${P}</div>
        </div>
      `:ie=`
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="${b.visual?"lg:col-span-6 order-2 lg:order-1":"lg:col-span-12"} space-y-4">
            <h2 class="font-serif text-2xl font-bold leading-snug">${$(b.judul)}</h2>
            ${P}
          </div>
          ${b.visual?'<div class="lg:col-span-6 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
        </div>
      `;const fe=`
      <div class="pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2 text-xs">
        <button type="button" data-concept-nav="prev" ${d===0?"disabled":""} class="px-3 py-1.5 rounded-lg border border-hairline bg-surface font-medium disabled:opacity-40 hover:border-accent">← Sub-materi Sebelumnya</button>
        <button type="button" data-concept-nav="next" ${d>=t.langkahKonsep.length-1?"disabled":""} class="px-3 py-1.5 rounded-lg border border-accent/50 bg-surface text-accent font-semibold disabled:opacity-40 hover:bg-accent hover:text-white transition-colors">Sub-materi Berikutnya →</button>
      </div>
    `;w.innerHTML=`${Z}${ie}${fe}`;const de=w.querySelector('[data-role="concept-visual"]');de&&b.visual&&(u=gt(b.visual,de))};C();const S=h("contoh");S.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap (meliputi soal perhitungan, teori, dan penerapan). Buka tiap pembahasan setelah mencoba menalar sendiri.</p>
    </div>
    ${t.contohSoal.map((b,F)=>{var Q;return`
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="font-mono tabular-nums text-xs text-accent font-semibold">Contoh ${F+1} &middot; ${$(b.judul)}</p>
          ${b.kategori?`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] font-semibold text-ink">${kn(b.kategori)}</span>`:""}
        </div>
        <p class="text-[15px] leading-relaxed font-medium">${$(b.soal)}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2.5 text-sm">
            ${(Q=b.diketahui)!=null&&Q.length?`<p><strong class="text-ink">Diketahui:</strong> ${b.diketahui.map($).join("; ")}</p>`:""}
            <p><strong class="text-ink">Strategi:</strong> ${$(b.strategi)}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs leading-relaxed">${b.langkahPenyelesaian.map(P=>`<li>${$(P)}</li>`).join("")}</ol>
            <p class="pt-2 px-3 py-2 rounded-lg status-ok font-semibold font-mono text-xs">Jawaban Akhir: ${$(b.jawabanAkhir)}</p>
          </div>
        </details>
      </article>`}).join("")}
  `;const A=(at=t.praktikum)!=null&&at.labFile?yt(t.praktikum.labFile):null,E=h("praktikum");E&&t.praktikum&&(E.innerHTML=`
      <div class="space-y-1">
        <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
        <p class="text-sm text-muted">${$(t.praktikum.petunjuk)}</p>
      </div>
      ${A?`<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="font-semibold text-sm">${$(t.praktikum.judulLab||"Laboratorium Virtual Terkait")}</p>
                <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
              </div>
              <div class="flex gap-2">
                <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
                <a data-role="lab-link" href="${$(A)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
              </div>
              <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
                <iframe data-role="inline-lab-frame" title="${$(t.praktikum.judulLab||"Simulasi Laboratorium Virtual")}" sandbox="${hn}" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
              </div>
            </div>`:""}
      <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
        <table class="w-full text-left text-xs">
          <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
            <tr>${t.praktikum.tabelLkpd.kolom.map(b=>`<th class="p-3">${$(b)}</th>`).join("")}</tr>
          </thead>
          <tbody class="divide-y divide-hairline">
            ${t.praktikum.tabelLkpd.baris.map((b,F)=>`
              <tr>
                <td class="p-3 font-medium text-ink">${$(b.label)}${b.sublabel?`<div class="text-[11px] text-muted">${$(b.sublabel)}</div>`:""}</td>
                ${Array.from({length:b.jumlahInput},(Q,P)=>`<td class="p-2"><input type="text" id="lkpd-obs-r${F+1}-c${P+1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="space-y-4">
        ${t.praktikum.esaiAnalisis.map(b=>`
          <div class="space-y-1.5">
            <label for="${$(b.id)}" class="block text-sm font-semibold">${$(b.pertanyaan)}</label>
            <textarea id="${$(b.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${$(b.placeholder)}"></textarea>
          </div>`).join("")}
      </div>
    `);const B=h("latihan");B.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">${a?"Latihan Soal Mandiri":`Latihan Soal Uraian (${t.latihanMandiri.length} Soal)`}</h2>
      <p class="text-sm text-muted">
        ${a?"Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.":"Untuk soal perhitungan, kamu cukup menghitung di kertas lalu menuliskan <strong>Diketahui</strong>, <strong>Rumus yang Dipakai</strong>, dan <strong>Hasil Akhir</strong> agar analisis AI tepat dan adil."}
      </p>
    </div>
    ${t.latihanMandiri.map((b,F)=>b.tipe==="hitungan"?`
          <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3" data-calc-group="${$(b.id)}">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-mono tabular-nums text-accent font-semibold">Uraian ${F+1} · Hitungan Terstruktur</span>
              <span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-muted">${$(b.kategori)}</span>
            </div>
            <p class="text-[15px] leading-relaxed font-medium text-ink">${$(b.soal)}</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div class="space-y-1">
                <label for="${$(b.id)}-diketahui" class="block font-mono text-[11px] font-semibold text-muted">1. Diketahui</label>
                <input id="${$(b.id)}-diketahui" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: m = 11 g, Mr = 44" />
              </div>
              <div class="space-y-1">
                <label for="${$(b.id)}-rumus" class="block font-mono text-[11px] font-semibold text-muted">2. Rumus / Konsep</label>
                <input id="${$(b.id)}-rumus" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: n = m / Mr" />
              </div>
              <div class="space-y-1">
                <label for="${$(b.id)}-hasil" class="block font-mono text-[11px] font-semibold text-muted">3. Hasil Akhir &amp; Satuan</label>
                <input id="${$(b.id)}-hasil" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: 0,25 mol" />
              </div>
            </div>
          </div>`:`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-mono tabular-nums text-accent font-semibold">${a?`Latihan ${F+1}`:`Uraian ${F+1} · Konsep`}</span>
            <span class="text-muted">${$(b.kategori)}</span>
          </div>
          <label for="${$(b.id)}" class="block text-[15px] leading-relaxed">${$(b.soal)}</label>
          <textarea id="${$(b.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan penjelasan dan alasan ilmiah Anda..."></textarea>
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
      ${t.evaluasi.map((b,F)=>`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <p class="text-[15px] font-medium"><span class="font-mono tabular-nums text-accent mr-2">${F+1}.</span>${$(b.q)}</p>
          <div class="grid grid-cols-1 gap-2">
            ${b.options.map((Q,P)=>`
              <button type="button" data-quiz-opt="${F}-${P}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65+P)}.</span>${$(Q)}
              </button>`).join("")}
          </div>
        </div>`).join("")}
    </div>
  `,q=`
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${t.refleksi.map(b=>`
        <div class="space-y-1">
          <label for="${$(b.id)}" class="block text-sm font-medium">${$(b.pertanyaan)}</label>
          <textarea id="${$(b.id)}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
        </div>`).join("")}
    </div>
  `,U=`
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
  `,T=h("evaluasi");if(a)T.innerHTML=`${L}${q}${U}`;else{T.innerHTML=L;const b=h("refleksi-kirim");b.innerHTML=`${q}${U}`}const O=()=>{t.evaluasi.forEach((Q,P)=>{const Z=m[P];e.querySelectorAll(`[data-quiz-opt^="${P}-"]`).forEach(ie=>{const fe=ie,de=Z!==null&&fe.dataset.quizOpt===`${P}-${Z}`;fe.className=de?"text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold":"text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent"})});const b=m.filter(Q=>Q!==null).length,F=e.querySelector('[data-role="quiz-progress"]');F&&(F.textContent=`Terjawab: ${b} / ${t.evaluasi.length}`)},D=()=>{try{localStorage.setItem(p,JSON.stringify(m))}catch{}},G=()=>{try{const b=localStorage.getItem(p);if(!b)return;const F=JSON.parse(b);if(!Array.isArray(F))return;t.evaluasi.forEach((Q,P)=>{const Z=F[P];typeof Z=="number"&&Number.isInteger(Z)&&Z>=0&&Z<Q.options.length&&(m[P]=Z)})}catch{}},J=()=>{try{localStorage.removeItem(p)}catch{}};Ot(t.id),G(),O();const xe=b=>{const F=e.querySelector('[data-role="ref-drawer"]');F&&F.classList.toggle("hidden",!b)},he=()=>{e.querySelectorAll("[data-stage-panel]").forEach((Q,P)=>{Q.classList.toggle("hidden",P!==i)}),e.querySelectorAll("[data-stage-btn]").forEach((Q,P)=>{Q.className=P===i?"shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),e.querySelector('[data-role="stage-indicator"]').textContent=`Tahap ${i+1} / ${l.length}`;const b=e.querySelector('[data-nav="prev"]'),F=e.querySelector('[data-nav="next"]');b&&(b.disabled=i===0),F&&(F.disabled=i===l.length-1)};e.addEventListener("input",()=>Tt(t.id)),e.addEventListener("click",async b=>{var nt,rt,it,st,ot,lt;const F=b.target;if(F.closest('[data-action="start-learning"]')){s=!0,(nt=e.querySelector('[data-role="opening-cover"]'))==null||nt.classList.add("hidden"),(rt=e.querySelector('[data-role="reader-shell"]'))==null||rt.classList.remove("hidden"),he(),(it=window.scrollTo)==null||it.call(window,{top:0,behavior:"smooth"});return}if(F.closest('[data-action="show-cover"]')){s=!1,(st=e.querySelector('[data-role="opening-cover"]'))==null||st.classList.remove("hidden"),(ot=e.querySelector('[data-role="reader-shell"]'))==null||ot.classList.add("hidden"),(lt=window.scrollTo)==null||lt.call(window,{top:0,behavior:"smooth"});return}if(F.closest('[data-action="toggle-theme"]')||F.closest("#theme-toggle")){const I=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",I?"dark":"light")}catch{}return}if(F.closest('[data-role="open-ref"]')){xe(!0);return}if(F.closest('[data-role="close-ref"]')||F.closest('[data-role="ref-backdrop"]')){xe(!1);return}const Q=F.closest("[data-drawer-jump]");if((Q==null?void 0:Q.dataset.drawerJump)!==void 0){const I=r("konsep");I>=0&&(i=I,d=Math.max(0,Math.min(t.langkahKonsep.length-1,Number(Q.dataset.drawerJump))),C(),he()),xe(!1);return}const P=F.closest("[data-map-node]");if(P!=null&&P.dataset.mapNode&&t.petaKonsep){c=P.dataset.mapNode;const I=e.querySelector('[data-role="concept-map-slot"]');I&&(I.innerHTML=bt(t.petaKonsep,c));return}const Z=F.closest("[data-jump-concept]");if((Z==null?void 0:Z.dataset.jumpConcept)!==void 0){const I=r("konsep");I>=0&&(i=I,d=Math.max(0,Math.min(t.langkahKonsep.length-1,Number(Z.dataset.jumpConcept))),C(),he());return}const ie=F.closest("[data-stage-btn]");if(ie){i=Number(ie.dataset.stageBtn),he();return}const fe=F.closest("[data-concept-btn]");if(fe){d=Number(fe.dataset.conceptBtn),C();return}const de=F.closest("[data-concept-nav]");if(de){de.dataset.conceptNav==="prev"&&d>0&&d--,de.dataset.conceptNav==="next"&&d<t.langkahKonsep.length-1&&d++,C();return}const ke=F.closest("[data-nav]");if(ke){ke.dataset.nav==="prev"&&i>0&&i--,ke.dataset.nav==="next"&&i<l.length-1&&i++,he();return}if(F.closest('[data-role="toggle-lab"]')&&A){const I=e.querySelector('[data-role="inline-lab-wrap"]'),X=e.querySelector('[data-role="inline-lab-frame"]'),se=I.classList.contains("hidden");I.classList.toggle("hidden",!se),se&&!X.src&&(X.src=A);return}const ce=F.closest("[data-quiz-opt]");if(ce){const[I,X]=String(ce.dataset.quizOpt).split("-").map(Number);m[I]=X,D(),O();return}const ue=F.closest("#pk-check");if(ue){if(ue.disabled)return;const I=e.querySelector("#portal-submission-status"),X=e.querySelector("#pk-class-code").value.trim(),se=e.querySelector("#pk-student-name").value.trim(),ee=e.querySelector('[data-role="verified-fields"]'),oe=e.querySelector("#btn-submit-db");if(!X||!se){f=null,ee==null||ee.classList.add("hidden"),oe.disabled=!0,I.textContent="Isi kode kelas dan nama lengkap terlebih dahulu.";return}ue.disabled=!0,I.textContent="Memeriksa kode kelas dan nama...";try{const V=await Dt(t.id,X,se);if(!V.success)throw new Error(String(V.message||"Verifikasi gagal."));const dt=V.due?new Date(String(V.due)).getTime():NaN,Ft=Number.isFinite(dt)&&Date.now()>dt&&!V.allowLate;if(!V.stored&&(V.open===!1||Ft)){f=null,ee==null||ee.classList.add("hidden"),oe.disabled=!0,I.textContent="Pengumpulan ditutup atau tenggat telah berakhir. Hubungi guru.";return}f={assignmentId:String(V.assignmentId||""),classCode:X.toUpperCase(),studentAccessCode:String(V.studentAccessCode||X.toUpperCase()),name:String(V.name||se),className:String(V.className||""),nis:String(V.nis||""),revision:Number(V.revision||0)},e.querySelector("#student-name").value=f.name,e.querySelector("#student-class").value=f.className,e.querySelector("#student-nis").value=f.nis,ee==null||ee.classList.remove("hidden"),oe.disabled=!!V.stored,I.textContent=V.stored?`Jawaban atas nama ${f.name} sudah final (${V.submissionId}).`:`Terverifikasi: ${f.name} (${f.className}). Siap mengumpulkan.`}catch(V){f=null,ee==null||ee.classList.add("hidden"),oe.disabled=!0,I.textContent=V instanceof Error?V.message:"Verifikasi gagal."}finally{ue.disabled=!1}return}const ve=F.closest("#btn-submit-db");if(ve&&f&&!ve.disabled){const I=e.querySelector("#portal-submission-status");ve.disabled=!0;try{const X=zt(t.id,t.meta.judul,m,t.evaluasi,f,t.latihanMandiri),se=`${f.assignmentId}|${f.name.toLowerCase()}|${f.studentAccessCode}|${f.revision}`,ee={...X,assignmentId:f.assignmentId,classCode:f.classCode,studentName:f.name,studentAccessCode:f.studentAccessCode,assignmentRevision:f.revision,submissionId:await ct(se),receiptToken:await ct("receipt|"+se),submittedAt:new Date().toISOString()};I.textContent="Mengirim jawaban final...";const oe=await Kt(ee);if(!oe.success||!oe.stored)throw new Error(oe.message||"Server menolak kiriman.");Pt(t.id),J(),I.textContent=`Tersimpan dan dikunci. Bukti: ${oe.submissionId}`}catch(X){ve.disabled=!1,I.textContent=X instanceof Error?X.message:"Pengiriman gagal."}}}),he()}const yn="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function re(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ht(t,e){t.innerHTML=`
    <div class="max-w-2xl mx-auto p-10 space-y-4">
      <h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1>
      <p class="text-sm text-muted leading-relaxed">${re(e)}</p>
      <div class="flex flex-wrap gap-2">
        <button type="button" data-action="retry-material" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold">Coba Muat Ulang</button>
        <a href="./index.html" class="inline-block px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium hover:border-accent">Kembali ke Alur Belajar</a>
      </div>
    </div>
  `;const a=t.querySelector('[data-action="retry-material"]');a&&a.addEventListener("click",()=>window.location.reload())}async function kt(t,e,a){var n;try{const[o,l]=await Promise.all([Mt(),At()]);if(!o.length)return;const r=(l==null?void 0:l.hidden)||{},s=Array.isArray(l==null?void 0:l.learningOrder)&&l.learningOrder.length>0?new Set(l.learningOrder):null,i=o.filter(v=>!(r[v.id]||v.mediaId&&r[v.mediaId]||s&&!s.has(v.id)&&!(v.mediaId&&s.has(v.mediaId)))),d=Bt(i,l),{current:c,prev:u,next:p}=St(d,t);if(!c)return;const m=re(c.chapter.name.split(":")[0]||c.chapter.name),f=`${re(c.gradeLabel)} · ${m} · Materi ${c.stepInChapter} dari ${c.totalInChapter}`;if(e==="json"){const v=a.querySelector("header > div");if(v){const k=document.createElement("p");k.dataset.role="curriculum-breadcrumb",k.className="font-mono tabular-nums text-[11px] text-muted truncate mt-0.5",k.textContent=f,(n=v.querySelector(".min-w-0"))==null||n.appendChild(k)}const g=a.querySelector("main");if(g){const k=document.createElement("nav");k.dataset.role="adjacent-materials",k.setAttribute("aria-label","Navigasi urutan materi"),k.className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch",k.innerHTML=`
          ${u?`<a href="${re(ye(u))}" class="p-3.5 rounded-xl border border-hairline bg-surface hover:border-accent transition-colors text-left space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">← Materi Sebelumnya</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${re(u.title??"")}</span>
                 </a>`:'<div class="hidden sm:block"></div>'}
          <a href="./index.html" class="px-4 py-3 rounded-xl border border-hairline bg-subtle/60 hover:border-accent transition-colors flex items-center justify-center text-xs font-mono font-semibold text-accent">
            Lihat Alur Belajar
          </a>
          ${p?`<a href="${re(ye(p))}" class="p-3.5 rounded-xl border border-accent/40 bg-surface hover:border-accent transition-colors text-left sm:text-right space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-accent">Materi Selanjutnya →</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${re(p.title??"")}</span>
                 </a>`:`<div class="p-3.5 rounded-xl border border-hairline bg-subtle/40 text-left sm:text-right flex flex-col justify-center">
                   <span class="font-mono text-[10px] uppercase tracking-wider text-muted">Akhir Jalur</span>
                   <span class="text-xs text-muted">Semua materi berurutan selesai.</span>
                 </div>`}
        `,g.appendChild(k)}return}const x=a.querySelector('[data-role="legacy-breadcrumb"]');x&&(x.textContent=f);const h=document.createElement("div");h.dataset.role="adjacent-materials",h.className="border-t border-hairline bg-surface px-4 py-2 flex items-center justify-between gap-3 text-xs",h.innerHTML=`
      ${u?`<a href="${re(ye(u))}" class="text-muted hover:text-accent truncate max-w-[40%]">← ${re(u.title??"")}</a>`:'<span class="text-muted">Awal Alur</span>'}
      <a href="./index.html" class="font-mono text-accent font-semibold shrink-0">Alur Belajar</a>
      ${p?`<a href="${re(ye(p))}" class="text-accent font-medium hover:underline truncate max-w-[40%]">${re(p.title??"")} →</a>`:'<span class="text-muted">Akhir Alur</span>'}
    `,a.appendChild(h);const y=a.querySelector("#legacy-frame");y&&(y.className="w-full h-[calc(100vh-84px)] border-0 bg-white")}catch{}}try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}const pe=document.getElementById("reader-app"),Le=new URLSearchParams(window.location.search),De=Le.get("id")||"",vt=Le.get("media")||"",wn=Le.get("file")||"",$n=Le.get("title")||"";pe.innerHTML='<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>';Ct({id:De,mediaId:vt,file:wn,title:$n}).then(t=>{if(!t.success){ht(pe,t.message);return}if(t.format==="json"){if(document.title=`${t.content.meta.judul} · PortalKimia`,vn(t.content,pe),t.source==="fallback"){const a=pe.querySelector("main");if(a){const n=document.createElement("div");n.dataset.role="fallback-notice",n.className="mb-6 px-4 py-2.5 rounded-xl border border-amberlab/40 bg-subtle text-xs text-ink leading-relaxed",n.textContent="Server Google sedang lambat/terputus — menampilkan salinan cadangan materi. Pengumpulan tugas ke guru tetap membutuhkan koneksi ke script.google.com.",a.insertBefore(n,a.firstChild)}}kt({id:De,mediaId:vt||t.content.id,title:t.content.meta.judul},"json",pe);return}document.title=`${t.title} · PortalKimia (Edisi Klasik)`,pe.innerHTML=`
      <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-3 min-w-0">
          <a href="./index.html" class="text-accent font-medium hover:underline shrink-0">← Alur Belajar</a>
          <span data-role="legacy-breadcrumb" class="font-mono text-[11px] text-muted truncate"></span>
        </div>
        <span class="font-mono text-muted shrink-0">Mode Edisi Klasik</span>
      </div>
      <iframe id="legacy-frame" sandbox="${yn}" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
    `;const e=document.getElementById("legacy-frame");e.srcdoc=Lt(t.html),kt({id:De,title:t.title},"legacy",pe)}).catch(t=>{ht(pe,t instanceof Error?t.message:"Terjadi kesalahan saat memuat materi.")});
