import{L as Ne,G as Ke,b as Bt,a as At,f as Et}from"./gasApi-Dih01LD7.js";import{b as Lt,f as St,a as we}from"./curriculum-Ccy56qhA.js";const Ht=/(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;function $t(a){const e=String(a||"").trim();if(!e||/^javascript:/i.test(e)||/^data:/i.test(e))return null;const t=e.match(Ht);if(t&&t[1])return Ne+t[1];const n=e.replace(new RegExp(`^(${jt(Ne)})+`,"i"),"").replace(/^\.?\//,"");return/^https?:\/\//i.test(n)?n:/^[A-Za-z0-9_-]+\.html$/i.test(n)?Ne+n:null}function Nt(a){return String(a||"").replace(/href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,(e,t,n)=>{const o=$t(n);return o?`href=${t}${o}${t}`:e})}function jt(a){return a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const Re="pk_draft_fields_",Ft=2e4,Tt=12e3;function zt(){const a=new Uint8Array(24);return crypto.getRandomValues(a),Array.from(a,e=>e.toString(16).padStart(2,"0")).join("")}function re(a){const e=document.getElementById(a);return((e==null?void 0:e.value)||"").trim()}function $e(a){const e=document.createElement("div");return e.innerHTML=String(a||""),(e.textContent||"").trim()}function Ot(a){try{const e={};document.querySelectorAll("input[id], textarea[id], select[id]").forEach(t=>{const n=t;/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(n.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(n.id)||n.value&&(e[n.id]=n.value)}),localStorage.setItem(Re+a,JSON.stringify(e))}catch{}}function Dt(a){try{const e=localStorage.getItem(Re+a);if(!e)return;const t=JSON.parse(e);Object.entries(t).forEach(([n,o])=>{const d=document.getElementById(n);d&&!d.value&&typeof o=="string"&&(d.value=o)})}catch{}}function Pt(a){try{localStorage.removeItem(Re+a)}catch{}}function It(a,e,t,n,o,d){const r={nama:re("student-name")||re("pk-student-name")||(o==null?void 0:o.name)||"",kelas:re("student-class")||(o==null?void 0:o.className)||re("pk-class-code")||"",nis:re("student-nis")||re("student-no")||(o==null?void 0:o.nis)||"",tanggal:re("student-date")};if(!r.nama||!r.kelas)throw new Error("Isi nama lengkap dan kelas sebelum mengirim.");const s={kuis:[],esai:{},lks:{},refleksi:{},isianLain:{}};let i=0;n.forEach((m,x)=>{const u=t[x]??null,f=u!==null&&u===m.answer;f&&i++,s.kuis.push({nomor:x+1,pertanyaan:$e(m.q),pilihan:u,jawaban:u===null?"":$e(m.options[u]||""),benar:f})}),document.querySelectorAll("input[id], textarea[id], select[id]").forEach(m=>{const x=m;if(/^(password|file|hidden|button|submit|reset)$/i.test(x.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(x.id))return;const u=x.id.replace(/^mob-/,""),f=/^(checkbox|radio)$/.test(x.type)?x.checked?x.value:"":x.value,b=/essay|esai/i.test(u)?s.esai:/^(obs-|lks-|lkpd-)/.test(u)?s.lks:/reflec|refleksi|^ref-/.test(u)?s.refleksi:s.isianLain;(!(u in b)||f!=="")&&(b[u]=f)});const l=new Map((d||[]).map(m=>[m.id,m]));document.querySelectorAll("[data-calc-group]").forEach(m=>{const x=m.getAttribute("data-calc-group")||"";if(!x)return;const u=re(`${x}-diketahui`),f=re(`${x}-rumus`),b=re(`${x}-hasil`),h=l.has(x)?`Soal: ${$e(l.get(x).soal)}
`:"";u||f||b?s.esai[x]=[`${h}Diketahui: ${u||"-"}`,`Rumus/Konsep: ${f||"-"}`,`Hasil Akhir: ${b||"-"}`].join(`
`):h?s.esai[x]=`${h}Diketahui: -
Rumus/Konsep: -
Hasil Akhir: -`:x in s.esai||(s.esai[x]=""),l.has(x)&&(delete s.isianLain[`${x}-diketahui`],delete s.isianLain[`${x}-rumus`],delete s.isianLain[`${x}-hasil`])}),Array.isArray(d)&&d.length>0&&d.forEach(m=>{if(document.querySelector(`[data-calc-group="${m.id}"]`))return;const x=re(m.id);s.esai[m.id]=`Soal: ${$e(m.soal)}
Jawaban: ${x||"-"}`,delete s.isianLain[m.id]});const p=n.length?Math.round(i/n.length*100):0,c=[e,`${r.nama} | ${r.kelas}`,`Nilai kuis: ${p}`,...["esai","lks","isianLain","refleksi"].map(m=>`${m.toUpperCase()}
`+Object.entries(s[m]).map(([x,u])=>`${x}: ${u}`).join(`
`))].join(`

`);return{schemaVersion:3,mediaVersion:"submission-v3-final",mediaId:a,materi:e,siswa:r,nilai:{skorKuis:p,benar:i,total:n.length},jawaban:s,laporanTeks:c}}async function mt(a){const e=new TextEncoder().encode(a),t=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(t),n=>n.toString(16).padStart(2,"0")).join("").slice(0,48)}async function Kt(a,e,t){const n=e.trim().toUpperCase(),o=await fetch(Ke,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(Ft),body:JSON.stringify({action:"studentAccess",mediaId:a,classCode:n,studentAccessCode:n,studentName:t})});if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.json()}function Rt(a,e){return new Promise((t,n)=>{const o="pkReceipt_"+zt(),d=window,r=document.createElement("script"),s=()=>{clearTimeout(i),r.remove(),delete d[o]},i=setTimeout(()=>{s(),n(new Error("Konfirmasi server belum diterima."))},Tt);d[o]=l=>{s(),t(l)},r.onerror=()=>{s(),n(new Error("Konfirmasi server belum dapat diakses."))},r.src=`${Ke}?action=submissionStatus&submissionId=${encodeURIComponent(a)}&receiptToken=${encodeURIComponent(e)}&callback=${o}`,document.head.appendChild(r)})}async function qt(a){let e;try{e=await fetch(Ke,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(Ft),body:JSON.stringify(a)})}catch(t){try{const n=await Rt(a.submissionId,a.receiptToken);if((n==null?void 0:n.success)===!0&&n.stored===!0&&n.submissionId===a.submissionId)return{success:!0,stored:!0,submissionId:n.submissionId}}catch{}throw t}if(!e.ok)throw new Error(`HTTP ${e.status}`);return e.json()}function ge(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Jt(a){const e=a.trim();return e&&(/^(https?:\/\/|data:image\/|\.{0,2}\/)/i.test(e)||!/^[a-z][a-z0-9+.-]*:/i.test(e))?ge(e):""}function pt(a){const e=Number(a);return Number.isFinite(e)?Math.min(100,Math.max(0,e)):50}function Qt(a,e){const t=Jt(String(a.src||"")),n=String(a.alt||"Ilustrasi fenomena kimia"),o=ge(n),d=a.credit?String(a.credit):"",r=Array.isArray(a.hotspots)?a.hotspots:[];e.innerHTML=`
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${t}" alt="${o}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${r.map((l,p)=>`
          <button type="button" data-hotspot="${ge(String(l.id))}"
            style="left:${pt(l.x)}%;top:${pt(l.y)}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${ge(String(l.label))}">${p+1}</button>`).join("")}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${r.length?`Klik nomor 1–${r.length} pada gambar untuk melihat penjelasan molekulernya.`:o}
      </div>
      ${d?`<p class="text-[11px] font-mono text-muted">${ge(d)}</p>`:""}
    </div>
  `;const s=e.querySelector('[data-role="hotspot-panel"]'),i=l=>{const p=l.target.closest("button[data-hotspot]");if(!p)return;const c=r.find(m=>String(m.id)===p.dataset.hotspot);c&&(s.innerHTML=`<strong class="text-ink font-semibold">${ge(String(c.label))}:</strong> ${ge(String(c.penjelasan))}`)};return e.addEventListener("click",i),()=>e.removeEventListener("click",i)}function je(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ut(a,e){const t=String(a.labelSolvent||"Pelarut (H₂O)"),n=String(a.labelSolute||"Zat Terlarut"),o=Number(a.maxSolute??24),d=Number.isFinite(o)&&o>=0?Math.round(o):24,r=Number(a.defaultSolute??8);let s=Number.isFinite(r)?Math.min(d,Math.max(0,Math.round(r))):0,i=!1;const l=()=>{const u=[];for(let g=0;g<16;g++){const k=32+g*59%336,y=28+g*41%144,w=g%2===0?"pk-drift-a":"pk-drift-b",C=(g%5*.35).toFixed(2);u.push(`<g class="${w}" style="animation-delay:${C}s">
        <circle cx="${k}" cy="${y}" r="9.5" fill="#0284C7" opacity="0.22" stroke="#0369A1" stroke-width="1.2" />
        <text x="${k}" y="${y+3}" font-size="6.8" font-weight="700" text-anchor="middle" fill="#0369A1" font-family="ui-monospace, monospace">H₂O</text>
      </g>`)}for(let g=0;g<s;g++){const k=34+(g*67+21)%332,y=30+(g*47+15)%140,w=g%2===0?"pk-drift-b":"pk-drift-a",C=(g%4*.4).toFixed(2);u.push(`<g class="${w}" style="animation-delay:${C}s">
        <circle cx="${k}" cy="${y}" r="10.5" fill="#0F5C59" stroke="#0B3E3C" stroke-width="1.4" />
        <text x="${k}" y="${y+3}" font-size="6.8" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Zat</text>
      </g>`)}const f=e.querySelector('[data-role="scene"]'),b=e.querySelector('[data-role="readout"]'),h=e.querySelector('[data-role="scene-wrap"]');h&&(h.className=i?"pk-anim-paused":""),f.innerHTML=u.join(""),b.textContent=`Jumlah ${n}: ${s} partikel · Rasio terhadap ${t}: ${(s/16).toFixed(2)}`};e.innerHTML=`
    <div class="space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] font-semibold uppercase tracking-wide text-accent">Simulasi Gerak Partikel Larutan</span>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">Jeda Animasi</button>
      </div>
      <div data-role="scene-wrap">
        <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface" role="img" aria-label="Animasi gerak partikel pelarut dan zat terlarut"></svg>
      </div>
      <div class="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
        <span class="inline-flex items-center gap-1.5"><span class="inline-block w-3 h-3 rounded-full bg-sky-500/30 border border-sky-700"></span>${je(t)}</span>
        <span class="inline-flex items-center gap-1.5"><span class="inline-block w-3 h-3 rounded-full bg-accent border border-teal-900"></span>${je(n)}</span>
      </div>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${je(n)}</label>
        <input type="range" min="0" max="${d}" value="${s}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const p=e.querySelector('input[type="range"]'),c=e.querySelector('button[data-action="toggle-anim"]'),m=()=>{s=Number(p.value),l()},x=()=>{i=!i,c.textContent=i?"Putar Animasi":"Jeda Animasi",l()};return p.addEventListener("input",m),c.addEventListener("click",x),l(),()=>{p.removeEventListener("input",m),c.removeEventListener("click",x)}}const Fe=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"],Gt=["K","L","M","N"],_t=[{z:3,sym:"Li"},{z:11,sym:"Na"},{z:15,sym:"P"},{z:17,sym:"Cl"},{z:19,sym:"K"},{z:20,sym:"Ca"}],Vt={3:{color:"#DC2626",label:"Merah karmin",wavelength:"~671 nm",spectrumPct:86},5:{color:"#16A34A",label:"Hijau terang",wavelength:"~546 nm",spectrumPct:48},11:{color:"#EAB308",label:"Kuning keemasan",wavelength:"~589 nm",spectrumPct:62},19:{color:"#7C3AED",label:"Ungu pucat",wavelength:"~404 / 766 nm",spectrumPct:14},20:{color:"#EA580C",label:"Merah bata",wavelength:"~622 nm",spectrumPct:74}};function Zt(a){const e=[2,8,8,2],t=[];let n=a;for(let o=0;o<e.length&&n>0;o++){const d=Math.min(n,e[o]);t.push(d),n-=d}return t}function Wt(a,e){const t=Number(a.defaultZ??11);let n=Number.isFinite(t)?Math.min(20,Math.max(1,Math.round(t))):11;const o=!!a.showFlameTest,d=a.showExcitation!==!1;let r=!1,s=null;const i=()=>{const m=Zt(n),x=e.querySelector('[data-role="bohr-svg"]'),u=m.length-1,f=Vt[n],b=m.map((k,y)=>{const w=34+y*23,C=`<text x="140" y="${130-w+10}" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">${Gt[y]}</text>`,B=y%2===0?"pk-orbit":"pk-orbit-rev",F=Array.from({length:k},(E,O)=>{const R=2*Math.PI*O/k-Math.PI/2,S=r&&y===u&&O===0,H=S?Math.min(120,w+18):w,P=140+H*Math.cos(R),Q=130+H*Math.sin(R),V=S?(f==null?void 0:f.color)||"var(--accent-amber)":"var(--accent-primary)";return`<circle cx="${P}" cy="${Q}" r="${S?5.5:4.5}" fill="${V}" />`}).join("");return`<circle cx="140" cy="130" r="${w}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="${y===u?"none":"3 2"}" />${C}<g class="${B}" style="animation-duration:${14+y*7}s">${F}</g>`}).join(""),h=r?`<g class="pk-photon">
           <path d="M 162 42 Q 170 30 178 42 T 194 42 T 210 42" fill="none" stroke="${(f==null?void 0:f.color)||"#D97706"}" stroke-width="2.5" />
           <text x="190" y="24" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${(f==null?void 0:f.color)||"#D97706"}">foton h·ν</text>
         </g>`:"";x.innerHTML=`
      ${b}
      ${h}
      <circle cx="140" cy="130" r="15" fill="var(--accent-amber)" />
      <text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11.5" font-family="JetBrains Mono" font-weight="700">${Fe[n]||"X"}</text>
    `,e.querySelectorAll("[data-quick-z]").forEach(k=>{const y=k;y.className=Number(y.dataset.quickZ)===n?"px-2.5 py-0.5 rounded border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-0.5 rounded border border-hairline bg-surface text-muted font-mono text-[11px] hover:text-ink"});const g=e.querySelector('[data-role="bohr-info"]');if(g.textContent=`Z = ${n} (${Fe[n]||"Unsur"}) · Kulit (K,L,M,N): ${m.join(", ")} · Elektron valensi: ${m[m.length-1]}`,o){const k=e.querySelector('[data-role="flame-bar"]'),y=e.querySelector('[data-role="flame-swatch"]'),w=e.querySelector('[data-role="flame-text"]'),C=e.querySelector('[data-role="spectrum-line"]');f?(k.classList.remove("opacity-70"),y.style.backgroundColor=f.color,w.textContent=`Uji nyala ${Fe[n]}: ${f.label} (${f.wavelength})`,C.style.left=`${f.spectrumPct}%`,C.style.backgroundColor=f.color,C.classList.remove("hidden")):(k.classList.add("opacity-70"),y.style.backgroundColor="var(--border-hairline)",w.textContent=`Uji nyala ${Fe[n]}: Tidak memancarkan warna dominan di spektrum tampak`,C.classList.add("hidden"))}};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1" role="group" aria-label="Pilih unsur cepat">
          ${_t.map(m=>`<button type="button" data-quick-z="${m.z}">${m.sym} (${m.z})</button>`).join("")}
        </div>
        ${d?'<button type="button" data-role="excite-btn" class="px-2.5 py-1 rounded-lg border border-amberlab/50 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle transition-colors">Berikan Energi (Eksitasi)</button>':""}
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
  `;const l=e.querySelector('input[type="range"]'),p=()=>{n=Number(l.value),i()},c=m=>{const x=m.target,u=x.closest("[data-quick-z]");if(u!=null&&u.dataset.quickZ){n=Number(u.dataset.quickZ),l.value=String(n),i();return}x.closest('[data-role="excite-btn"]')&&(r=!0,i(),s&&clearTimeout(s),s=setTimeout(()=>{r=!1,i()},1150))};return l.addEventListener("input",p),e.addEventListener("click",c),i(),()=>{s&&clearTimeout(s),l.removeEventListener("input",p),e.removeEventListener("click",c)}}const Te={linear:{label:"Linear (AX₂)",angle:"180°",example:"CO₂",bonds:[[70,100],[210,100]]},trigonal:{label:"Trigonal Planar (AX₃)",angle:"120°",example:"BF₃",bonds:[[140,35],[80,145],[200,145]]},tetrahedral:{label:"Tetrahedral (AX₄)",angle:"109,5°",example:"CH₄",bonds:[[140,35],[75,140],[205,140],[140,165]]},bent:{label:"Bengkok / V (AX₂E₂)",angle:"104,5°",example:"H₂O",bonds:[[85,145],[195,145]]}};function Yt(a,e){const t=String(a.defaultShape||"tetrahedral");e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(Te).map(([d,r])=>`<button type="button" data-shape="${d}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${r.example}</button>`).join("")}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const n=d=>{const r=Te[d]||Te.tetrahedral,s=e.querySelector('[data-role="vsepr-svg"]');s.innerHTML=r.bonds.map(([i,l])=>`<line x1="140" y1="100" x2="${i}" y2="${l}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${i}" cy="${l}" r="12" fill="var(--accent-primary)" />`).join("")+'<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />',e.querySelector('[data-role="vsepr-info"]').textContent=`${r.label} · Sudut ikatan: ${r.angle} · Contoh: ${r.example}`},o=d=>{const r=d.target.closest("button[data-shape]");r!=null&&r.dataset.shape&&n(r.dataset.shape)};return e.addEventListener("click",o),n(t),()=>e.removeEventListener("click",o)}function Xt(a,e){const t=Number(a.deltaH??-57.2),n=Number.isFinite(t)?t:-57.2,o=Number(a.ea??80),d=Number.isFinite(o)?o:80,r=Number(a.eaCatalyst??45),s=Number.isFinite(r)?r:45;let i=!1;const l=()=>{const m=n<0?96:n>0?146:122,x=n<0?152:n>0?94:122,u=Math.max(22,m-d*.72),f=Math.max(30,m-s*.72),b=i?f:u,h=n<0?"Reaksi Eksoterm":n>0?"Reaksi Endoterm":"Reaksi Isotermal (ΔH = 0)",g=e.querySelector('[data-role="energy-svg"]');g.innerHTML=`
      <!-- Axes -->
      <line x1="40" y1="18" x2="40" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="40" y1="178" x2="380" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <text x="16" y="102" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" transform="rotate(-90 16 102)" text-anchor="middle">Energi (H)</text>
      <text x="210" y="193" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" text-anchor="middle">Koordinat Reaksi →</text>

      <!-- Baseline reference for Reactant level -->
      <line x1="120" y1="${m}" x2="335" y2="${m}" stroke="var(--border-hairline)" stroke-width="1.2" stroke-dasharray="4 3" />

      <!-- ΔH vertical double arrow (shaded region hint) -->
      ${n!==0?`<line x1="322" y1="${m}" x2="322" y2="${x}" stroke="var(--accent-amber)" stroke-width="2" />
             <text x="328" y="${(m+x)/2+4}" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">ΔH = ${n}</text>`:`<text x="328" y="${m-6}" font-size="9.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔH = 0</text>`}

      <!-- Uncatalyzed solid curve (always shown for direct comparison) -->
      <path d="M 52 ${m} L 120 ${m} Q 200 ${u} 280 ${x} L 362 ${x}" fill="none" stroke="var(--accent-primary)" stroke-width="${i?2:3}" opacity="${i?"0.45":"1"}" />

      <!-- Catalyzed dashed curve -->
      ${i?`<path d="M 120 ${m} Q 200 ${f} 280 ${x}" fill="none" stroke="var(--accent-amber)" stroke-width="3" stroke-dasharray="6 3" />`:""}

      <!-- Eₐ vertical measurement arrow -->
      <line x1="200" y1="${m}" x2="200" y2="${b+14}" stroke="${i?"var(--accent-amber)":"var(--accent-primary)"}" stroke-width="1.5" stroke-dasharray="2 2" />
      <text x="200" y="${Math.max(15,b+8)}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="${i?"var(--accent-amber)":"var(--accent-primary)"}">Eₐ = ${i?s:d} kJ/mol</text>
      ${i?`<text x="200" y="${Math.max(14,u+6)}" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">tanpa katalis: ${d}</text>`:""}

      <text x="54" y="${m-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Reaktan</text>
      <text x="284" y="${x-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Produk</text>
    `,e.querySelector('[data-role="energy-info"]').textContent=`${h} · ΔH = ${n} kJ/mol · Lintasan: ${i?"dengan katalis (ΔH tetap!)":"tanpa katalis"}`};e.innerHTML=`
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 202" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="pk-range" /> Tambahkan katalis (menurunkan Eₐ tanpa mengubah ΔH)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const p=e.querySelector('input[type="checkbox"]'),c=()=>{i=p.checked,l()};return p.addEventListener("change",c),l(),()=>p.removeEventListener("change",c)}const ea=[{id:"universal",label:"Universal"},{id:"kubis",label:"Kubis Ungu"},{id:"pp",label:"Fenolftalein"},{id:"lakmus",label:"Lakmus"}],ta=[{label:"HCl 0,1M",ph:1},{label:"CH₃COOH",ph:3},{label:"Air Murni",ph:7},{label:"NH₃",ph:10.5},{label:"NaOH 0,1M",ph:13}];function aa(a,e){return e==="pp"?a<8.3?{bg:"#F1F5F9",ink:"#1E293B",label:"Tak berwarna (< 8,3)"}:a<10?{bg:"#F472B6",ink:"#FFFFFF",label:"Merah muda transisi (8,3–10,0)"}:{bg:"#DB2777",ink:"#FFFFFF",label:"Merah keunguan (≥ 10,0)"}:e==="lakmus"?a<6.5?{bg:"#DC2626",ink:"#FFFFFF",label:"Merah (Asam)"}:a<=7.5?{bg:"#7C3AED",ink:"#FFFFFF",label:"Ungu (Netral)"}:{bg:"#2563EB",ink:"#FFFFFF",label:"Biru (Basa)"}:e==="kubis"?a<=2.5?{bg:"#BE123C",ink:"#FFFFFF",label:"Merah menyala"}:a<=4.5?{bg:"#DB2777",ink:"#FFFFFF",label:"Merah muda"}:a<=7.5?{bg:"#7E22CE",ink:"#FFFFFF",label:"Ungu antosianin"}:a<=9.5?{bg:"#0284C7",ink:"#FFFFFF",label:"Biru"}:a<=11.5?{bg:"#0D9488",ink:"#FFFFFF",label:"Hijau kebiruan"}:{bg:"#EAB308",ink:"#17191C",label:"Kuning kehijauan"}:a<=2?{bg:"#DC2626",ink:"#FFFFFF",label:"Asam kuat"}:a<=4?{bg:"#EA580C",ink:"#FFFFFF",label:"Asam sedang"}:a<=6?{bg:"#EAB308",ink:"#17191C",label:"Asam lemah"}:a<8?{bg:"#16A34A",ink:"#FFFFFF",label:"Netral"}:a<=10?{bg:"#0284C7",ink:"#FFFFFF",label:"Basa lemah"}:{bg:"#1E3A8A",ink:"#FFFFFF",label:"Basa kuat"}}function na(a,e){const t=Number(a.defaultPh??7);let n=Number.isFinite(t)?Math.min(14,Math.max(0,t)):7,o=a.defaultIndicator||"universal";const d=()=>{const l=Math.pow(10,-n),p=Math.pow(10,-(14-n)),c=n<7?"Asam":n>7?"Basa":"Netral",m=aa(n,o),x=Math.max(4,Math.min(100,(14-n)/14*100)),u=Math.max(4,Math.min(100,n/14*100)),f=n/14*100;e.querySelectorAll("[data-ind]").forEach(g=>{const k=g;k.className=k.dataset.ind===o?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted text-[11px] hover:text-ink"});const b=e.querySelector('[data-role="ph-stage"]');b.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-3 rounded-xl border border-hairline bg-surface">
        <div class="sm:col-span-5 flex flex-col items-center">
          <svg viewBox="0 0 150 132" class="w-full max-w-[160px]">
            <rect x="28" y="44" width="94" height="70" rx="8" fill="${m.bg}" opacity="0.92" />
            <path d="M 24 24 L 24 108 Q 24 116 32 116 L 118 116 Q 126 116 126 108 L 126 24" fill="none" stroke="var(--ink-secondary)" stroke-width="2.2" />
            <line x1="18" y1="24" x2="132" y2="24" stroke="var(--ink-secondary)" stroke-width="2" />
            <text x="75" y="76" text-anchor="middle" font-size="18" font-family="JetBrains Mono" font-weight="700" fill="${m.ink}">pH ${n.toFixed(1)}</text>
            <text x="75" y="94" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="${m.ink}">${c}</text>
          </svg>
          <span class="font-mono text-[10px] text-muted text-center">${m.label}</span>
        </div>
        <div class="sm:col-span-7 space-y-2.5 text-xs">
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[H⁺]</span>
              <span class="tabular-nums text-muted">${l.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#DC2626] transition-all" style="width:${x}%"></div>
            </div>
          </div>
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[OH⁻]</span>
              <span class="tabular-nums text-muted">${p.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#2563EB] transition-all" style="width:${u}%"></div>
            </div>
          </div>
          <div class="pt-1 flex flex-wrap gap-1">
            ${ta.map(g=>`<button type="button" data-ph-preset="${g.ph}" class="px-2 py-0.5 rounded border border-hairline bg-canvas text-[10px] font-mono text-ink hover:border-accent">${g.label}</button>`).join("")}
          </div>
        </div>
      </div>
    `;const h=e.querySelector('[data-role="ph-pointer"]');h.style.left=`calc(${f}% - 5px)`,e.querySelector('[data-role="ph-info"]').textContent=`[H⁺] = ${l.toExponential(2)} M · [OH⁻] = ${p.toExponential(2)} M · pOH = ${(14-n).toFixed(1)}`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih indikator">
        ${ea.map(l=>`<button type="button" data-ind="${l.id}">${l.label}</button>`).join("")}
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
  `;const r=e.querySelector('input[type="range"]'),s=()=>{n=Number(r.value),d()},i=l=>{const p=l.target,c=p.closest("[data-ind]");if(c!=null&&c.dataset.ind){o=c.dataset.ind,d();return}const m=p.closest("[data-ph-preset]");(m==null?void 0:m.dataset.phPreset)!==void 0&&(n=Number(m.dataset.phPreset),r.value=String(n),d())};return r.addEventListener("input",s),e.addEventListener("click",i),d(),()=>{r.removeEventListener("input",s),e.removeEventListener("click",i)}}function ia(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ra(a,e){const t=String(a.reaction||"2 NO₂(g) ⇌ N₂O₄(g)"),n=Number(a.deltaH??-57.2),o=Number.isFinite(n)?n:-57.2;let d=300,r=1,s=!1;const i=()=>{const u=o<0?(300-d)*.25:(d-300)*.25,f=(r-1)*10,b=Math.min(92,Math.max(8,Math.round(50+u+f))),h=100-b,g=44+(r-1)*12,k=Math.min(.88,Math.max(.12,h/100*.85*(.65+r*.12))),y=Math.max(1,Math.round(h/100*10)),w=Math.max(1,Math.round(b/100*6)),C=g+14,B=Math.max(36,150-C),F=d>380?"2.4s":d>310?"3.8s":"5.6s",E=Array.from({length:y},(j,N)=>{const W=36+N*37%156,ie=C+N*23%Math.max(14,B-12)+6;return`<g class="${N%3===0?"pk-drift-a":N%3===1?"pk-drift-b":"pk-drift-c"}" style="animation-duration:${F};animation-delay:${(N*.22).toFixed(2)}s">
        <circle cx="${W}" cy="${ie}" r="6" fill="#B45309" stroke="#fff" stroke-width="0.9" />
      </g>`}).join(""),O=Array.from({length:w},(j,N)=>{const W=44+N*49%142,ie=C+(N*31+10)%Math.max(14,B-14)+6;return`<g class="${N%2===0?"pk-drift-b":"pk-drift-a"}" style="animation-duration:${F};animation-delay:${(N*.29).toFixed(2)}s">
        <circle cx="${W-4.8}" cy="${ie}" r="5.2" fill="#0F5C59" stroke="#fff" stroke-width="0.9" />
        <circle cx="${W+4.8}" cy="${ie}" r="5.2" fill="#0F5C59" stroke="#fff" stroke-width="0.9" />
      </g>`}).join(""),R=b>=50?1:-1,S=R>0?"M 232 95 L 270 95 L 276 62 Q 305 80 335 84 L 388 84":"M 232 95 L 270 95 L 276 122 Q 305 104 335 98 L 388 98",H=R>0?"M 232 95 L 270 95 Q 305 88 335 84 L 388 84":"M 232 95 L 270 95 Q 305 97 335 98 L 388 98",P=Math.abs(b-50)<4?"Kesetimbangan awal":b>50?"Bergeser ke kanan (N₂O₄)":"Bergeser ke kiri (NO₂)",Q=e.querySelector('button[data-action="toggle-anim"]');Q&&(Q.textContent=s?"Putar Animasi":"Jeda Animasi");const V=e.querySelector('[data-role="eq-stage"]');V.innerHTML=`
      <div class="${s?"pk-anim-paused":""}">
        <svg viewBox="0 0 400 185" class="w-full rounded-xl border border-hairline bg-surface" role="img" aria-label="Simulasi animasi kesetimbangan gas NO2 dan N2O4">
          <text x="115" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SILINDER PISTON TERTUTUP</text>
          <rect x="111" y="24" width="8" height="${g-24}" fill="#64748B" />
          <rect x="86" y="24" width="58" height="6" rx="2" fill="#475569" />
          <rect x="24" y="${g}" width="182" height="10" rx="2" fill="#334155" />
          <rect x="24" y="${g+10}" width="182" height="${154-(g+10)}" fill="#B45309" opacity="${k.toFixed(2)}" />
          <path d="M 22 36 L 22 156 L 208 156 L 208 36" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
          ${E}
          ${O}
          <circle cx="34" cy="172" r="4.5" fill="#B45309" />
          <text x="43" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">NO₂ (cokelat) ${h}%</text>
          <circle cx="132" cy="172" r="4" fill="#0F5C59" /><circle cx="139" cy="172" r="4" fill="#0F5C59" />
          <text x="148" y="175" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">N₂O₄ ${b}%</text>

          <text x="310" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">KURVA LAJU REAKSI</text>
          <line x1="232" y1="36" x2="232" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
          <line x1="232" y1="144" x2="388" y2="144" stroke="var(--ink-secondary)" stroke-width="1.3" />
          <line x1="270" y1="38" x2="270" y2="144" stroke="var(--border-hairline)" stroke-width="1" stroke-dasharray="3 2" />
          <path d="${S}" fill="none" stroke="#0F5C59" stroke-width="2.2" />
          <path d="${H}" fill="none" stroke="#B45309" stroke-width="2" stroke-dasharray="4 2" />
          <text x="270" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">gangguan</text>
          <text x="352" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">setimbang baru</text>
          <text x="310" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${P}</text>
        </svg>
      </div>
    `,e.querySelector('[data-role="bar-r"]').style.width=`${h}%`,e.querySelector('[data-role="bar-p"]').style.width=`${b}%`,e.querySelector('[data-role="eq-info"]').textContent=`T = ${d} K · P = ${r} atm · Reaktan ${h}% : Produk ${b}%`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="font-mono text-xs font-semibold text-ink">${ia(t)} (ΔH = ${o} kJ/mol)</p>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">Jeda Animasi</button>
      </div>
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
  `;const l=e.querySelector('[data-role="temp"]'),p=e.querySelector('[data-role="press"]'),c=()=>{d=Number(l.value),i()},m=()=>{r=Number(p.value),i()},x=u=>{var f;(f=u.target)!=null&&f.closest('button[data-action="toggle-anim"]')&&(s=!s,i())};return l.addEventListener("input",c),p.addEventListener("input",m),e.addEventListener("click",x),i(),()=>{l.removeEventListener("input",c),p.removeEventListener("input",m),e.removeEventListener("click",x)}}function ut(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function sa(a,e){const t=String(a.anode||"Zn"),n=String(a.cathode||"Cu"),o=Number(a.eCell??1.1),d=Number.isFinite(o)?o:1.1,r=ut(t),s=ut(n);let i=!1;const l=document.createElement("div");l.className="space-y-2.5 rounded-xl border border-hairline bg-surface p-3",e.replaceChildren(l);const p=()=>{l.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Animasi Sel Volta (${r} | ${r}²⁺ || ${s}²⁺ | ${s})</div>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">${i?"Putar Animasi":"Jeda Animasi"}</button>
      </div>
      <div class="${i?"pk-anim-paused":""}">
        <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-canvas" role="img" aria-label="Animasi sel Volta ${r} dan ${s}">
          <!-- External Wire -->
          <path d="M 76 48 L 76 22 L 324 22 L 324 48" fill="none" stroke="#0F5C59" stroke-width="2.6" />
          <!-- Voltmeter -->
          <circle cx="200" cy="22" r="16" fill="#FFFFFF" stroke="#0F5C59" stroke-width="2" />
          <text x="200" y="25.5" text-anchor="middle" font-size="8.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0F5C59">${d.toFixed(2)}V</text>

          <!-- Moving electrons on wire -->
          <g class="pk-e-share" style="animation-duration:2.6s">
            <circle cx="132" cy="22" r="5" fill="#FACC15" stroke="#B45309" stroke-width="1.2" />
            <text x="132" y="24.5" text-anchor="middle" font-size="6.2" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0F172A">e⁻</text>
          </g>
          <g class="pk-e-share" style="animation-duration:2.6s;animation-delay:0.8s">
            <circle cx="268" cy="22" r="5" fill="#FACC15" stroke="#B45309" stroke-width="1.2" />
            <text x="268" y="24.5" text-anchor="middle" font-size="6.2" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0F172A">e⁻</text>
          </g>
          <text x="132" y="13" text-anchor="middle" font-size="8" font-family="JetBrains Mono, monospace" font-weight="700" fill="#B45309">aliran e⁻ →</text>

          <!-- Left Half-Cell (Anode) -->
          <rect x="26" y="88" width="124" height="82" rx="6" fill="#E0F2FE" opacity="0.65" />
          <path d="M 26 72 L 26 168 Q 26 174 32 174 L 144 174 Q 150 174 150 168 L 150 72" fill="none" stroke="#475569" stroke-width="2" />
          <rect x="64" y="48" width="24" height="104" rx="3" fill="#64748B" stroke="#334155" stroke-width="1.4" />
          <text x="76" y="102" text-anchor="middle" font-size="8.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#FFFFFF">${r}</text>

          <!-- Right Half-Cell (Cathode) -->
          <rect x="250" y="88" width="124" height="82" rx="6" fill="#38BDF8" opacity="0.38" />
          <path d="M 250 72 L 250 168 Q 250 174 256 174 L 368 174 Q 374 174 374 168 L 374 72" fill="none" stroke="#475569" stroke-width="2" />
          <rect x="312" y="48" width="24" height="104" rx="3" fill="#D97706" stroke="#92400E" stroke-width="1.4" />
          <text x="324" y="102" text-anchor="middle" font-size="8.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#FFFFFF">${s}</text>

          <!-- Salt Bridge -->
          <path d="M 122 108 L 122 66 L 278 66 L 278 108" fill="none" stroke="#CBD5E1" stroke-width="18" stroke-linecap="round" />
          <path d="M 122 108 L 122 66 L 278 66 L 278 108" fill="none" stroke="#475569" stroke-width="1.5" stroke-linecap="round" />
          <text x="200" y="53" text-anchor="middle" font-size="7.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#334155">Jembatan Garam (KNO₃)</text>
          <g class="pk-drift-b">
            <text x="164" y="69" text-anchor="middle" font-size="7.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#15803D">← NO₃⁻</text>
          </g>
          <g class="pk-drift-a">
            <text x="236" y="69" text-anchor="middle" font-size="7.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#7C3AED">K⁺ →</text>
          </g>

          <!-- Migrating ions inside beakers -->
          <g class="pk-drift-a">
            <circle cx="104" cy="136" r="10" fill="#7C3AED" stroke="#4C1D95" stroke-width="1.1" />
            <text x="104" y="138.8" text-anchor="middle" font-size="6.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#FFFFFF">${r}²⁺</text>
          </g>
          <g class="pk-drift-c">
            <circle cx="46" cy="148" r="9.5" fill="#7C3AED" stroke="#4C1D95" stroke-width="1.1" />
            <text x="46" y="150.6" text-anchor="middle" font-size="6.2" font-weight="700" font-family="JetBrains Mono, monospace" fill="#FFFFFF">${r}²⁺</text>
          </g>
          <g class="pk-drift-b">
            <circle cx="282" cy="140" r="10" fill="#0284C7" stroke="#0369A1" stroke-width="1.1" />
            <text x="282" y="142.8" text-anchor="middle" font-size="6.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#FFFFFF">${s}²⁺</text>
          </g>
          <g class="pk-drift-a" style="animation-delay:0.5s">
            <circle cx="352" cy="148" r="9.5" fill="#0284C7" stroke="#0369A1" stroke-width="1.1" />
            <text x="352" y="150.6" text-anchor="middle" font-size="6.2" font-weight="700" font-family="JetBrains Mono, monospace" fill="#FFFFFF">${s}²⁺</text>
          </g>

          <text x="88" y="191" text-anchor="middle" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700" fill="#0F172A">Anoda (−): ${r} (Oksidasi)</text>
          <text x="312" y="191" text-anchor="middle" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700" fill="#0F172A">Katoda (+): ${s} (Reduksi)</text>
        </svg>
        <div class="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[10.5px] text-muted pt-1.5">
          <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full bg-yellow-400 border border-amber-700"></span>Elektron (e⁻) mengalir di kawat luar</span>
          <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#7C3AED"></span>Kation ${r}²⁺ dilepas</span>
          <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#0284C7"></span>Kation ${s}²⁺ mengendap</span>
        </div>
      </div>
      <p class="font-mono tabular-nums text-[11px] text-muted text-center">E°sel = +${d.toFixed(2)} V · Anoda larut, katoda bertambah tebal.</p>
    `},c=m=>{var x;(x=m.target)!=null&&x.closest('button[data-action="toggle-anim"]')&&(i=!i,p())};return l.addEventListener("click",c),p(),()=>l.removeEventListener("click",c)}const Ce=[{id:"h2o",formula:"H₂O",name:"Air",mr:18,phase:"liquid",defaultMass:18,maxMass:72,step:4.5,atomSvg:()=>`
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
      <text x="0" y="3" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#0F5C59">Glc</text>`}];function ze(a){if(a===0)return"0";const e=Math.floor(Math.log10(Math.abs(a))),t=a/Math.pow(10,e),n={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"},o=String(e).split("").map(d=>n[d]||d).join("");return`${t.toFixed(2).replace(".",",")} × 10${o}`}function oa(a,e){const t=String(a.defaultSubstance||"co2");let n=Ce.find(l=>l.id===t)||Ce[1],o=Number.isFinite(Number(a.defaultMass))?Number(a.defaultMass):n.defaultMass;const d=()=>{const l=o/n.mr,p=l*602e21,c=l*22.4,m=Math.min(12,Math.max(1,Math.round(l*3))),x=n.phase==="gas",u=x?Math.min(82,Math.max(8,c/45*82)):0,f=Array.from({length:m},(h,g)=>{const k=g%4,y=Math.floor(g/4),w=32+k*38+y%2*8,C=30+y*32;return`<g transform="translate(${w}, ${C})" class="pk-bob" style="animation-delay:${g*.14}s">${n.atomSvg()}</g>`}).join("");e.querySelectorAll("[data-sub]").forEach(h=>{const g=h,k=g.dataset.sub===n.id;g.className=k?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const b=e.querySelector('[data-role="mol-stage"]');b.innerHTML=`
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
        <text x="210" y="120" text-anchor="middle" font-size="21" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${l.toFixed(2).replace(".",",")}</text>
        <text x="210" y="138" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">mol ${n.formula}</text>

        <!-- Arrow to Particle Chamber (top right) -->
        <path d="M 256 96 L 284 74" fill="none" stroke="var(--accent-amber)" stroke-width="2" />
        <polygon points="280,70 289,70 286,78" fill="var(--accent-amber)" />
        <rect x="290" y="28" width="118" height="92" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <svg x="268" y="24" width="160" height="104" viewBox="0 0 180 120">${f}</svg>
        <text x="349" y="134" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${ze(p)} partikel</text>

        <!-- Arrow to Volume STP cylinder (bottom right) -->
        <path d="M 256 128 L 284 164" fill="none" stroke="var(--accent-primary)" stroke-width="2" />
        <rect x="290" y="148" width="118" height="62" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        ${x?`<rect x="304" y="160" width="22" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.2" />
               <rect x="305" y="${200-u*.44}" width="20" height="${Math.min(38,u*.44)}" rx="2" fill="var(--accent-primary)" opacity="0.55" />
               <text x="366" y="176" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${c.toFixed(1).replace(".",",")} L</text>
               <text x="366" y="191" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Gas STP (0 °C)</text>`:`<text x="349" y="176" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="var(--accent-amber)">Bukan gas STP</text>
               <text x="349" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">Fasa: ${n.phase==="liquid"?"cair":"padat"}</text>`}

        <!-- Bottom formula strip -->
        <text x="14" y="192" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = m / Mr = ${o.toFixed(1).replace(".",",")} / ${n.mr} = ${l.toFixed(2).replace(".",",")} mol</text>
        <text x="14" y="208" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">1 mol = 6,02 × 10²³ partikel · Vₘ(STP) = 22,4 L/mol (khusus gas)</text>
      </svg>
    `,e.querySelector('[data-role="mol-summary"]').textContent=x?`${n.formula}: m = ${o.toFixed(1).replace(".",",")} g · n = ${l.toFixed(2).replace(".",",")} mol · ${ze(p)} molekul · V(STP) = ${c.toFixed(1).replace(".",",")} L`:`${n.formula}: m = ${o.toFixed(1).replace(".",",")} g · n = ${l.toFixed(2).replace(".",",")} mol · ${ze(p)} molekul (Vₘ 22,4 L/mol hanya untuk gas)`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih zat">
        ${Ce.map(l=>`<button type="button" data-sub="${l.id}">${l.formula} (${l.mr})</button>`).join("")}
      </div>
      <div data-role="mol-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Massa zat (g)</span>
        <input data-role="mass-slider" type="range" min="${n.step}" max="${n.maxMass}" step="${n.step}" value="${o}" class="flex-1 pk-range" />
      </label>
      <p data-role="mol-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const r=e.querySelector('[data-role="mass-slider"]'),s=()=>{o=Number(r.value),d()},i=l=>{const p=l.target.closest("[data-sub]");if(!(p!=null&&p.dataset.sub))return;const c=Ce.find(m=>m.id===p.dataset.sub);c&&(n=c,o=c.defaultMass,r.min=String(c.step),r.max=String(c.maxMass),r.step=String(c.step),r.value=String(o),d())};return r.addEventListener("input",s),e.addEventListener("click",i),d(),()=>{r.removeEventListener("input",s),e.removeEventListener("click",i)}}function la(a){let e=.6,t=1.2;const n=()=>{const i=Math.min(e/2,t/6),l=Math.max(0,e-2*i),p=Math.max(0,t-6*i),c=2*i,m=3*i,x=m*22.4,u=Math.abs(e/2-t/6)<.01?"Stoikiometris (habis bersamaan)":e/2<t/6?"Al (pereaksi pembatas)":"HCl (pereaksi pembatas)",f=Math.min(10,Math.round(e*5)),b=Math.min(12,Math.round(t*2)),h=Math.min(9,Math.round(m*4)),g=Math.min(6,Math.round(l*5)),k=Math.min(6,Math.round(p*2)),y=(C,B,F,E,O,R=5)=>Array.from({length:C},(S,H)=>{const P=B+H%R*20,Q=F+Math.floor(H/R)*20;return`<circle cx="${P}" cy="${Q}" r="7" fill="${E}" /><text x="${P}" y="${Q+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${O}</text>`}).join(""),w=a.querySelector('[data-role="stoich-stage"]');w.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">2 Al(s) + 6 HCl(aq) → 2 AlCl₃(aq) + 3 H₂(g)</text>

        <!-- Reactants Beaker -->
        <rect x="20" y="36" width="140" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <text x="90" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">AWAL (REAKTAN)</text>
        ${y(f,42,72,"#64748B","Al")}
        ${y(b,42,118,"#B45309","HCl",6)}
        <text x="90" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">${e.toFixed(2)} mol Al · ${t.toFixed(2)} mol HCl</text>

        <!-- Arrow -->
        <line x1="170" y1="98" x2="218" y2="98" stroke="var(--accent-primary)" stroke-width="2.5" />
        <polygon points="214,91 226,98 214,105" fill="var(--accent-primary)" />
        <text x="196" y="88" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">bereaksi</text>

        <!-- Products + Leftover Beaker -->
        <rect x="234" y="36" width="166" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" stroke-width="1.8" />
        <text x="317" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">AKHIR (PRODUK + SISA)</text>
        ${Array.from({length:h},(C,B)=>{const F=258+B%5*26,E=76+Math.floor(B/5)*18;return`<g class="pk-vapor" style="animation-delay:${B*.18}s"><circle cx="${F}" cy="${E}" r="5.5" fill="none" stroke="var(--accent-primary)" stroke-width="1.5" /><text x="${F}" y="${E+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" fill="var(--accent-primary)">H₂</text></g>`}).join("")}
        ${y(g,256,126,"#94A3B8","Al",6)}
        ${y(k,256,144,"#D97706","HCl",6)}
        <text x="317" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">${m.toFixed(2)} mol H₂ (${x.toFixed(1)} L STP)</text>

        <!-- Limiter pill -->
        <rect x="20" y="182" width="380" height="18" rx="6" fill="var(--status-ok-bg)" />
        <text x="210" y="194" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Pembatas: ${u} · AlCl₃ = ${c.toFixed(2)} mol · Sisa: ${l.toFixed(2)} Al, ${p.toFixed(2)} HCl</text>
      </svg>
    `,a.querySelector('[data-role="stoich-summary"]').textContent=`Rasio n/koef: Al = ${(e/2).toFixed(2)} · HCl = ${(t/6).toFixed(2)} → ${u}`};a.innerHTML=`
    <div class="space-y-3">
      <div data-role="stoich-stage"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <span class="text-muted">Mol awal Al (koef 2)</span>
          <input data-role="al-slider" type="range" min="0.2" max="2.0" step="0.1" value="${e}" class="w-full pk-range" />
        </label>
        <label class="space-y-1">
          <span class="text-muted">Mol awal HCl (koef 6)</span>
          <input data-role="hcl-slider" type="range" min="0.6" max="6.0" step="0.2" value="${t}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="stoich-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const o=a.querySelector('[data-role="al-slider"]'),d=a.querySelector('[data-role="hcl-slider"]'),r=()=>{e=Number(o.value),n()},s=()=>{t=Number(d.value),n()};return o.addEventListener("input",r),d.addEventListener("input",s),n(),()=>{o.removeEventListener("input",r),d.removeEventListener("input",s)}}function da(a,e){return String(a.mode||"bridge")==="stoichiometry"?la(e):oa(a,e)}function ca(a,e){let t=a.pair==="base"?"base":"acid",n=Number.isFinite(Number(a.defaultConc))?Number(a.defaultConc):.1,o=!1;const d=18e-6,r=18e-6,s=()=>{const c=t==="acid",m=c?"HCl (Asam Kuat)":"NaOH (Basa Kuat)",x=c?"CH₃COOH (Asam Lemah)":"NH₃ (Basa Lemah)",u="Terionisasi 100% (α = 1)",f=c?"H₃O⁺":"Na⁺",b=c?"Cl⁻":"OH⁻",h=c?"HA":"NH₃",g=c?"H₃O⁺":"NH₄⁺",k=c?"A⁻":"OH⁻",y=c?-Math.log10(n):14+Math.log10(n),w=Math.sqrt((c?d:r)*n),C=Math.min(100,w/n*100),B=c?-Math.log10(w):14+Math.log10(w),F=(S,H)=>{if(S)return Array.from({length:10},(V,j)=>{const N=j%2===0,W=H+22+j*29%108,ie=114+Math.floor(j/2)*15;return`<g class="${j%3===0?"pk-drift-a":j%3===1?"pk-drift-b":"pk-drift-c"}" style="animation-delay:${(j*.2).toFixed(2)}s">
            <circle cx="${W}" cy="${ie}" r="8" fill="${N?"#DC2626":"#0F5C59"}" stroke="#fff" stroke-width="0.9" />
            <text x="${W}" y="${ie+2.5}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${N?f:b}</text>
          </g>`}).join("");const P=Array.from({length:8},(V,j)=>{const N=H+24+j*33%104,W=116+Math.floor(j/2)*17;return`<g class="${j%2===0?"pk-drift-a":"pk-drift-b"}" style="animation-duration:6s;animation-delay:${(j*.25).toFixed(2)}s">
          <rect x="${N-11}" y="${W-6.5}" width="22" height="13" rx="6.5" fill="#64748B" stroke="#fff" stroke-width="0.8" />
          <text x="${N}" y="${W+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${h}</text>
        </g>`}).join(""),Q=`
        <g class="pk-drift-c">
          <circle cx="${H+42}" cy="176" r="7.5" fill="#DC2626" stroke="#fff" stroke-width="0.8" />
          <text x="${H+42}" y="178.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${g}</text>
        </g>
        <g class="pk-drift-b">
          <circle cx="${H+108}" cy="172" r="7.5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
          <text x="${H+108}" y="174.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${k}</text>
        </g>
      `;return P+Q},E=(S,H)=>`
      <line x1="${S-24}" y1="42" x2="${S-24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${S+24}" y1="42" x2="${S+24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${S-24}" y1="42" x2="${S-8}" y2="42" stroke="#475569" stroke-width="2" />
      <line x1="${S+8}" y1="42" x2="${S+24}" y2="42" stroke="#475569" stroke-width="2" />
      ${H?`<circle cx="${S}" cy="38" r="17" fill="#FDE047" opacity="0.4" class="pk-hbond-pulse" />`:""}
      <circle cx="${S}" cy="38" r="10" fill="${H?"#FACC15":"#CBD5E1"}" stroke="${H?"#B45309":"#64748B"}" stroke-width="1.5" />
      <text x="${S}" y="62" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="${H?"var(--accent-amber)":"var(--ink-secondary)"}">${H?"NYALA TERANG":"NYALA REDUP"}</text>
    `;e.querySelectorAll("[data-pair]").forEach(S=>{const H=S;H.className=H.dataset.pair===t?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold cursor-pointer":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink cursor-pointer"});const O=e.querySelector('button[data-action="toggle-anim"]');O&&(O.textContent=o?"Putar Animasi":"Jeda Animasi");const R=e.querySelector('[data-role="dissoc-stage"]');R.innerHTML=`
      <div class="${o?"pk-anim-paused":""}">
        <svg viewBox="0 0 400 232" class="w-full rounded-xl border border-hairline bg-surface" role="img" aria-label="Animasi perbandingan ionisasi kuat vs lemah">
          <text x="102" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${m}</text>
          ${E(102,!0)}
          <rect x="30" y="96" width="144" height="96" rx="8" fill="${c?"#FEE2E2":"#DBEAFE"}" opacity="0.55" />
          <path d="M 28 84 L 28 188 Q 28 194 34 194 L 170 194 Q 176 194 176 188 L 176 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
          ${F(!0,28)}
          <text x="102" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">pH = ${Math.max(0,Math.min(14,y)).toFixed(2)} · ${u}</text>

          <text x="298" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${x}</text>
          ${E(298,!1)}
          <rect x="226" y="96" width="144" height="96" rx="8" fill="${c?"#FEF3C7":"#E0F2FE"}" opacity="0.55" />
          <path d="M 224 84 L 224 188 Q 224 194 230 194 L 366 194 Q 372 194 372 188 L 372 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
          ${F(!1,224)}
          <text x="298" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">pH = ${Math.max(0,Math.min(14,B)).toFixed(2)} · α ≈ ${C.toFixed(1)}%</text>
        </svg>
      </div>
    `,e.querySelector('[data-role="dissoc-info"]').textContent=`M = ${n.toFixed(2)} M · Kuat (pH ${Math.max(0,Math.min(14,y)).toFixed(2)}, ion bebas banyak) vs Lemah (pH ${Math.max(0,Math.min(14,B)).toFixed(2)}, sebagian besar tetap molekul ${h})`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" data-pair="acid">Asam: HCl vs CH₃COOH</button>
          <button type="button" data-pair="base">Basa: NaOH vs NH₃</button>
        </div>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">Jeda Animasi</button>
      </div>
      <div data-role="dissoc-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Konsentrasi [M]</span>
        <input data-role="conc-slider" type="range" min="0.01" max="0.50" step="0.01" value="${n}" class="flex-1 pk-range" />
      </label>
      <p data-role="dissoc-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const i=e.querySelector('[data-role="conc-slider"]'),l=()=>{n=Number(i.value),s()},p=c=>{const m=c.target;if(m.closest('button[data-action="toggle-anim"]')){o=!o,s();return}const x=m.closest("[data-pair]");((x==null?void 0:x.dataset.pair)==="acid"||(x==null?void 0:x.dataset.pair)==="base")&&(t=x.dataset.pair,s())};return i.addEventListener("input",l),e.addEventListener("click",p),s(),()=>{i.removeEventListener("input",l),e.removeEventListener("click",p)}}function ma(a){let t=.08,n=!1;const o=()=>{const l=t,p=1-t,c=n?2:1,m=l*c/(l*c+p),x=m*23.8,u=23.8-x,f=Math.min(10,Math.max(1,Math.round(m*30))),b=Math.max(1,Math.round(u/23.8*5)),h=(y,w)=>Array.from({length:w},(C,B)=>{const F=y+B*22;return`<g class="pk-vapor" style="animation-delay:${B*.25}s">
          <line x1="${F}" y1="108" x2="${F}" y2="74" stroke="var(--accent-primary)" stroke-width="1.8" />
          <polygon points="${F-3.5},78 ${F},70 ${F+3.5},78" fill="var(--accent-primary)" />
        </g>`}).join(""),g=Array.from({length:f},(y,w)=>{const C=238+w%5*26,B=114+Math.floor(w/5)*22;return`<circle cx="${C}" cy="${B}" r="6.5" fill="var(--accent-amber)" />
        <text x="${C}" y="${B+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${n?"Na⁺":"S"}</text>`}).join(""),k=a.querySelector('[data-role="vp-stage"]');k.innerHTML=`
      <svg viewBox="0 0 400 220" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Left: Pure H2O -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PELARUT MURNI (H₂O)</text>
        <rect x="28" y="36" width="140" height="148" rx="10" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <rect x="30" y="110" width="136" height="72" rx="8" fill="#DBEAFE" opacity="0.7" />
        ${h(48,5)}
        <text x="98" y="156" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="#1E3A8A">100% molekul H₂O di permukaan</text>
        <rect x="34" y="191" width="128" height="20" rx="5" fill="var(--status-info-bg)" />
        <text x="98" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">P° = ${23.8.toFixed(1).replace(".",",")} mmHg</text>

        <!-- Right: Solution -->
        <text x="298" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">LARUTAN (${n?"NaCl, i=2":"Glukosa, i=1"})</text>
        <rect x="228" y="36" width="140" height="148" rx="10" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <rect x="230" y="110" width="136" height="72" rx="8" fill="#DBEAFE" opacity="0.7" />
        ${h(248,b)}
        ${g}
        <rect x="234" y="191" width="128" height="20" rx="5" fill="var(--status-ok-bg)" />
        <text x="298" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">P = ${u.toFixed(1).replace(".",",")} mmHg (ΔP ${x.toFixed(1).replace(".",",")})</text>
      </svg>
    `,a.querySelector('[data-role="vp-info"]').textContent=`Xt,ef = ${m.toFixed(3).replace(".",",")} · ΔP = Xt,ef × P° = ${x.toFixed(2).replace(".",",")} mmHg · Tekanan uap turun dari ${23.8} menjadi ${u.toFixed(2).replace(".",",")} mmHg`};a.innerHTML=`
    <div class="space-y-3">
      <div data-role="vp-stage"></div>
      <div class="flex flex-wrap items-center gap-3 text-xs">
        <label class="flex items-center gap-2 flex-1 min-w-[200px]">
          <span class="font-medium text-ink shrink-0">Fraksi mol (Xt)</span>
          <input data-role="xt-slider" type="range" min="0.02" max="0.25" step="0.01" value="${t}" class="flex-1 pk-range" />
        </label>
        <label class="inline-flex items-center gap-2 cursor-pointer text-ink">
          <input data-role="electrolyte-toggle" type="checkbox" class="pk-range" /> Elektrolit NaCl (i = 2)
        </label>
      </div>
      <p data-role="vp-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const d=a.querySelector('[data-role="xt-slider"]'),r=a.querySelector('[data-role="electrolyte-toggle"]'),s=()=>{t=Number(d.value),o()},i=()=>{n=r.checked,o()};return d.addEventListener("input",s),r.addEventListener("change",i),o(),()=>{d.removeEventListener("input",s),r.removeEventListener("change",i)}}function pa(a){const e=[{id:"urea",label:"Urea (i = 1)",i:1,iReal:1,ions:["CO(NH₂)₂"],note:"Nonelektrolit: tidak terionisasi dalam air."},{id:"nacl",label:"NaCl (i = 2)",i:2,iReal:1.87,ions:["Na⁺","Cl⁻"],note:"Elektrolit biner (i terukur ≈ 1,87 karena ion pairing)."},{id:"cacl2",label:"CaCl₂ (i = 3)",i:3,iReal:2.6,ions:["Ca²⁺","Cl⁻","Cl⁻"],note:"Elektrolit terner (i terukur ≈ 2,60 pada 0,1 m)."}];let t=e[1],n=.5;const o=()=>{const i=n*1.86*t.i,l=n*.52*t.i,p=0-i,c=100+l,m=Math.max(10,Math.min(82,50-i*7)),x=Math.min(92,Math.max(20,48+l*14)),u=t.ions.flatMap((b,h)=>[0,1].map(g=>{const k=h*2+g,y=36+k%3*44+Math.floor(k/3)%2*14,w=78+Math.floor(k/3)*32,C=b.includes("⁻")?"#0F5C59":b.includes("⁺")?"#B45309":"#64748B";return`<circle cx="${y}" cy="${w}" r="${b.length>4?14:10}" fill="${C}" />
            <text x="${y}" y="${w+3}" text-anchor="middle" font-size="${b.length>4?5.5:7}" font-family="JetBrains Mono" font-weight="700" fill="#fff">${b}</text>`})).join("");a.querySelectorAll("[data-solute]").forEach(b=>{const h=b;h.className=h.dataset.solute===t.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted font-mono text-xs hover:text-ink"});const f=a.querySelector('[data-role="vh-stage"]');f.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Beaker -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PARTIKEL DALAM AIR (2 satuan)</text>
        <rect x="24" y="42" width="148" height="120" rx="8" fill="#E0F2FE" opacity="0.65" />
        <path d="M 22 32 L 22 158 Q 22 164 28 164 L 168 164 Q 174 164 174 158 L 174 32" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${u}
        <text x="98" y="184" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${t.ions.length*2} partikel aktif (i ideal = ${t.i})</text>

        <!-- Tf Thermometer -->
        <text x="248" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">TITIK BEKU (Tf)</text>
        <rect x="239" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="243" y="${138-m}" width="10" height="${m}" rx="5" fill="#0284C7" />
        <circle cx="248" cy="148" r="14" fill="#0284C7" />
        <text x="248" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#0284C7">${p.toFixed(2).replace(".",",")} °C</text>
        <text x="248" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTf = ${i.toFixed(2).replace(".",",")} °C</text>

        <!-- Tb Thermometer -->
        <text x="342" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">TITIK DIDIH (Tb)</text>
        <rect x="333" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="337" y="${138-x}" width="10" height="${x}" rx="5" fill="#DC2626" />
        <circle cx="342" cy="148" r="14" fill="#DC2626" />
        <text x="342" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">${c.toFixed(2).replace(".",",")} °C</text>
        <text x="342" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTb = ${l.toFixed(2).replace(".",",")} °C</text>
      </svg>
    `,a.querySelector('[data-role="vh-info"]').textContent=`m = ${n.toFixed(1).replace(".",",")} m · ${t.note}`};a.innerHTML=`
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
  `;const d=a.querySelector('[data-role="m-slider"]'),r=()=>{n=Number(d.value),o()},s=i=>{const l=i.target.closest("[data-solute]");if(!(l!=null&&l.dataset.solute))return;const p=e.find(c=>c.id===l.dataset.solute);p&&(t=p,o())};return d.addEventListener("input",r),a.addEventListener("click",s),o(),()=>{d.removeEventListener("input",r),a.removeEventListener("click",s)}}function ua(a){const e=[{id:"hypo",label:"Hipotonik (Air Murni)",leftH:76,rightH:48,arrowDir:"in",cellRx:26,cellRy:22,cellTitle:"Sel Membengkak",cellDesc:"Air masuk → risiko pecah (hemolisis)"},{id:"iso",label:"Isotonik (NaCl 0,9%)",leftH:62,rightH:62,arrowDir:"eq",cellRx:20,cellRy:13,cellTitle:"Sel Normal (Bikonkaf)",cellDesc:"Laju air masuk = air keluar (stabil)"},{id:"hyper",label:"Hipertonik (Air Garam Pekat)",leftH:44,rightH:82,arrowDir:"out",cellRx:14,cellRy:9,cellTitle:"Sel Mengerut",cellDesc:"Air keluar → dehidrasi sel (plasmolisis)"}];let t=e[1];const n=()=>{a.querySelectorAll("[data-tonicity]").forEach(i=>{const l=i;l.className=l.dataset.tonicity===t.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const d=128-t.leftH,r=128-t.rightH,s=a.querySelector('[data-role="osm-stage"]');s.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- U-Tube -->
        <text x="122" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PIPA U &amp; MEMBRAN SEMIPERMEABEL</text>
        <path d="M 52 34 L 52 128 Q 52 162 122 162 Q 192 162 192 128 L 192 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <path d="M 88 34 L 88 122 Q 88 134 122 134 Q 156 134 156 122 L 156 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <!-- Liquid Left -->
        <rect x="54" y="${d}" width="32" height="${128-d}" fill="#93C5FD" opacity="0.8" />
        <!-- Liquid Right -->
        <rect x="158" y="${r}" width="32" height="${128-r}" fill="#60A5FA" opacity="0.8" />
        <!-- Bottom connector liquid -->
        <path d="M 54 128 Q 54 160 122 160 Q 190 160 190 128 L 156 128 Q 156 136 122 136 Q 88 136 88 128 Z" fill="#93C5FD" opacity="0.7" />
        <!-- Membrane dashed line -->
        <line x1="122" y1="134" x2="122" y2="162" stroke="#B45309" stroke-width="3" stroke-dasharray="4 3" />
        <text x="122" y="176" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="#B45309">Membran</text>
        <!-- Water flow arrow -->
        <text x="122" y="151" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#1E3A8A">${t.arrowDir==="in"?"←":t.arrowDir==="out"?"→":"⇌"}</text>
        <!-- Solute dots on right -->
        <circle cx="168" cy="${r+14}" r="4.5" fill="#B45309" />
        <circle cx="180" cy="${r+28}" r="4.5" fill="#B45309" />
        <circle cx="168" cy="${r+42}" r="4.5" fill="#B45309" />
        <text x="70" y="189" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Sel</text>
        <text x="174" y="189" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Larutan</text>

        <!-- Red Blood Cell Box -->
        <rect x="228" y="34" width="152" height="156" rx="12" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <text x="304" y="54" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">SEL DARAH MERAH</text>
        <ellipse cx="304" cy="108" rx="${t.cellRx}" ry="${t.cellRy}" fill="#DC2626" class="pk-bob" />
        <ellipse cx="304" cy="108" rx="${Math.max(4,t.cellRx*.45)}" ry="${Math.max(3,t.cellRy*.4)}" fill="#991B1B" opacity="0.55" />
        <text x="304" y="156" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${t.cellTitle}</text>
        <text x="304" y="172" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">${t.cellDesc}</text>
      </svg>
    `};a.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih kondisi tonisitas">
        ${e.map(d=>`<button type="button" data-tonicity="${d.id}">${d.label}</button>`).join("")}
      </div>
      <div data-role="osm-stage"></div>
    </div>
  `;const o=d=>{const r=d.target.closest("[data-tonicity]");if(!(r!=null&&r.dataset.tonicity))return;const s=e.find(i=>i.id===r.dataset.tonicity);s&&(t=s,n())};return a.addEventListener("click",o),n(),()=>a.removeEventListener("click",o)}function xa(a,e){const t=String(a.mode||"vapor-pressure");return t==="vant-hoff"?pa(e):t==="osmosis"?ua(e):ma(e)}const Oe=[{id:"glukosa",label:"Glukosa (C₆H₁₂O₆)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:180,re:"CH₂O",reMr:30,rm:"C₆H₁₂O₆"},{id:"etana",label:"Etana (C₂H₆)",elements:[{sym:"C",pct:80,ar:12},{sym:"H",pct:20,ar:1}],mr:30,re:"CH₃",reMr:15,rm:"C₂H₆"},{id:"asam-asetat",label:"Asam Asetat (C₂H₄O₂)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:60,re:"CH₂O",reMr:30,rm:"C₂H₄O₂"}];function fa(a,e){let t=a.defaultTab==="empirical"?"empirical":"gas",n=1,o=0,d=1,r=Oe[0];const s=.082057,i=()=>{e.querySelectorAll("[data-sw-tab]").forEach(f=>{const b=f;b.className=b.dataset.swTab===t?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const c=e.querySelector('[data-role="sw-body"]');if(t==="gas"){const f=o+273.15,b=n*s*f/d,h=Math.abs(o-0)<.5&&Math.abs(d-1)<.05?"STP (0 °C, 1 atm → 22,4 L/mol)":Math.abs(o-25)<.5&&Math.abs(d-1)<.05?"RTP (25 °C, 1 atm → 24,4 L/mol)":Math.abs(o-0)<.5&&Math.abs(d-.987)<.02?"IUPAC Modern (0 °C, 1 bar → 22,7 L/mol)":"Kondisi Umum (PV = nRT)",g=Math.min(94,Math.max(8,b/60*94));c.innerHTML=`
        <div class="space-y-3">
          <div class="flex flex-wrap gap-1.5">
            <button type="button" data-gas-preset="stp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">STP (0 °C, 1 atm)</button>
            <button type="button" data-gas-preset="rtp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">RTP (25 °C, 1 atm)</button>
            <button type="button" data-gas-preset="highp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">Tekanan 2 atm</button>
          </div>
          <svg viewBox="0 0 380 155" class="w-full rounded-xl border border-hairline bg-surface">
            <rect x="28" y="24" width="66" height="108" rx="6" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
            <rect x="30" y="${130-g}" width="62" height="${g}" rx="4" fill="var(--accent-primary)" opacity="0.35" />
            <rect x="26" y="${126-g}" width="70" height="7" rx="2" fill="#334155" />
            <text x="61" y="146" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${b.toFixed(1).replace(".",",")} L</text>

            <text x="122" y="34" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${h}</text>
            <text x="122" y="60" font-size="12" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">V = (n × R × T) / P</text>
            <text x="122" y="82" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = ${n.toFixed(1).replace(".",",")} mol · T = ${f.toFixed(1).replace(".",",")} K · P = ${d.toFixed(1).replace(".",",")} atm</text>
            <text x="122" y="106" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">V = ${b.toFixed(2).replace(".",",")} Liter</text>
            <text x="122" y="126" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">Vₘ aktual = ${(b/n).toFixed(2).replace(".",",")} L/mol</text>
          </svg>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <label class="space-y-1"><span class="text-muted">Mol (n): ${n.toFixed(1)}</span><input data-sw-n type="range" min="0.5" max="2.5" step="0.5" value="${n}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Suhu (°C): ${o}</span><input data-sw-t type="range" min="0" max="100" step="5" value="${o}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Tekanan (atm): ${d.toFixed(1)}</span><input data-sw-p type="range" min="0.5" max="3.0" step="0.5" value="${d}" class="w-full pk-range" /></label>
          </div>
        </div>`;return}const m=r.elements.map(f=>({...f,mol:f.pct/f.ar})),x=Math.min(...m.map(f=>f.mol)),u=Math.round(r.mr/r.reMr);c.innerHTML=`
      <div class="space-y-3">
        <div class="flex flex-wrap gap-1.5">
          ${Oe.map(f=>`<button type="button" data-emp="${f.id}" class="px-2.5 py-1 rounded-lg border text-[11px] font-mono ${f.id===r.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-surface text-muted hover:text-ink"}">${f.label}</button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-surface overflow-x-auto">
          <table class="w-full text-left text-xs font-mono">
            <thead class="bg-canvas border-b border-hairline text-muted">
              <tr><th class="p-2.5">Unsur</th><th class="p-2.5">% (g/100 g)</th><th class="p-2.5">Ar</th><th class="p-2.5">Mol (m/Ar)</th><th class="p-2.5">Rasio Bulat</th></tr>
            </thead>
            <tbody class="divide-y divide-hairline">
              ${m.map(f=>`<tr>
                    <td class="p-2.5 font-bold text-accent">${f.sym}</td>
                    <td class="p-2.5">${f.pct.toFixed(2).replace(".",",")}%</td>
                    <td class="p-2.5">${f.ar}</td>
                    <td class="p-2.5">${f.mol.toFixed(2).replace(".",",")}</td>
                    <td class="p-2.5 font-bold text-ink">${Math.round(f.mol/x)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="p-3 rounded-lg status-ok font-mono text-xs space-y-0.5">
          <p><strong>Rumus Empiris (RE):</strong> ${r.re} (Mr = ${r.reMr} g/mol)</p>
          <p><strong>Kelipatan k = Mr / Mr(RE):</strong> ${r.mr} / ${r.reMr} = ${u} → <strong>Rumus Molekul: ${r.rm}</strong></p>
        </div>
      </div>`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        <button type="button" data-sw-tab="gas">Gas Ideal &amp; STP/RTP</button>
        <button type="button" data-sw-tab="empirical">Rumus Empiris &amp; Molekul</button>
      </div>
      <div data-role="sw-body"></div>
    </div>
  `;const l=c=>{const m=c.target,x=m.closest("[data-sw-tab]");if((x==null?void 0:x.dataset.swTab)==="gas"||(x==null?void 0:x.dataset.swTab)==="empirical"){t=x.dataset.swTab,i();return}const u=m.closest("[data-gas-preset]");if(u!=null&&u.dataset.gasPreset){u.dataset.gasPreset==="stp"?(n=1,o=0,d=1):u.dataset.gasPreset==="rtp"?(n=1,o=25,d=1):(n=1,o=0,d=2),i();return}const f=m.closest("[data-emp]");if(f!=null&&f.dataset.emp){const b=Oe.find(h=>h.id===f.dataset.emp);b&&(r=b,i())}},p=c=>{const m=c.target;m.matches("[data-sw-n]")?(n=Number(m.value),i()):m.matches("[data-sw-t]")?(o=Number(m.value),i()):m.matches("[data-sw-p]")&&(d=Number(m.value),i())};return e.addEventListener("click",l),e.addEventListener("input",p),i(),()=>{e.removeEventListener("click",l),e.removeEventListener("input",p)}}function D(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Me=[{id:"h2o",formula:"H₂O",label:"H₂O (H : O = 1 : 8)",el1:"H₂",el2:"O₂",r1:1,r2:8,def1:4,def2:32,max1:10,max2:64,step1:1,step2:4,gasNote:"Uap air (gas)"},{id:"fes",formula:"FeS",label:"FeS (Fe : S = 7 : 4)",el1:"Fe",el2:"S",r1:7,r2:4,def1:21,def2:16,max1:42,max2:28,step1:7,step2:4,gasNote:"Uap belerang"},{id:"cuo",formula:"CuO",label:"CuO (Cu : O = 4 : 1)",el1:"Cu",el2:"O₂",r1:4,r2:1,def1:20,def2:8,max1:32,max2:12,step1:4,step2:1,gasNote:"Gas oksigen"}];function ga(a,e){const t=String(a.defaultCompound||"h2o");let n=Me.find(h=>h.id===t)||Me[0],o=n.def1,d=n.def2,r=!0;const s=()=>{const h=o/n.r1,g=d/n.r2,k=Math.min(h,g),y=k*n.r1,w=k*n.r2,C=y+w,B=Math.max(0,o-y),F=Math.max(0,d-w),E=o+d,O=r?0:Math.min(E*.25,w*.35+F*.5),R=Math.max(0,E-O);e.querySelectorAll("[data-bl-sys]").forEach(j=>{const N=j,W=N.dataset.blSys==="closed"===r;N.className=W?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink text-[11px]"}),e.querySelectorAll("[data-bl-comp]").forEach(j=>{const N=j,W=N.dataset.blComp===n.id;N.className=W?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const S=Math.max(1,E),H=Math.round(C/S*100),P=Math.round((B+F)/S*100),Q=Math.max(0,Math.round(O/S*100)),V=e.querySelector('[data-role="bl-stage"]');V.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Balance & Flask -->
        <text x="108" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${r?"SISTEM TERTUTUP (TERSUMBAT)":"SISTEM TERBUKA (GAS LEPAS)"}</text>
        ${r?`<ellipse cx="108" cy="48" rx="18" ry="15" fill="var(--accent-primary)" opacity="0.28" stroke="var(--accent-primary)" stroke-width="1.6" class="pk-bob" />
               <rect x="96" y="61" width="24" height="9" rx="2" fill="#B45309" />`:`<g class="pk-vapor">
                 <path d="M 100 62 Q 95 48 103 36" fill="none" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3 2" />
                 <path d="M 114 62 Q 120 46 112 34" fill="none" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3 2" />
               </g>
               <text x="108" y="29" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--accent-amber)">${D(n.gasNote||"gas keluar")}</text>`}
        <!-- Erlenmeyer flask -->
        <path d="M 96 70 L 96 90 L 66 136 Q 63 142 70 142 L 146 142 Q 153 142 150 136 L 120 90 L 120 70" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
        <path d="M 76 122 L 140 122 L 147 137 Q 149 140 144 140 L 72 140 Q 67 140 69 137 Z" fill="var(--accent-primary)" opacity="0.38" />
        <text x="108" y="135" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${D(n.formula)}</text>

        <!-- Digital Analytical Balance -->
        <rect x="52" y="143" width="112" height="6" rx="2" fill="var(--border-hairline)" />
        <path d="M 42 151 L 174 151 L 182 188 L 34 188 Z" fill="var(--bg-subtle)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <rect x="56" y="159" width="104" height="22" rx="4" fill="#0F172A" />
        <text x="108" y="174" text-anchor="middle" font-size="11.5" font-family="JetBrains Mono" font-weight="700" fill="${r?"#4ADE80":"#FBBF24"}">${R.toFixed(1).replace(".",",")} g</text>
        <text x="108" y="199" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Awal: ${E.toFixed(1).replace(".",",")} g · Terbaca: ${R.toFixed(1).replace(".",",")} g</text>

        <!-- Mass Breakdown Panel (right) -->
        <text x="302" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">NERACA MASSA (${D(n.el1)} : ${D(n.el2)} = ${n.r1} : ${n.r2})</text>
        <rect x="206" y="34" width="194" height="156" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />

        <text x="218" y="54" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Produk ${D(n.formula)}: <tspan font-weight="700" fill="var(--accent-primary)">${C.toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="60" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="60" width="${Math.max(0,Math.round(H*1.7))}" height="12" rx="4" fill="var(--accent-primary)" />

        <text x="218" y="92" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Sisa ${B>.01?D(n.el1):F>.01?D(n.el2):"tidak ada"}: <tspan font-weight="700" fill="var(--accent-amber)">${(B+F).toFixed(1).replace(".",",")} g</tspan></text>
        <rect x="218" y="98" width="170" height="12" rx="4" fill="var(--bg-subtle)" />
        <rect x="218" y="98" width="${Math.max(0,Math.round(P*1.7))}" height="12" rx="4" fill="var(--accent-amber)" />

        ${O>0?`<text x="218" y="128" font-size="8.5" font-family="JetBrains Mono" fill="#B91C1C">Gas lepas (tidak tertimbang): ${O.toFixed(1).replace(".",",")} g</text>
               <rect x="218" y="134" width="170" height="10" rx="4" fill="var(--bg-subtle)" />
               <rect x="218" y="134" width="${Math.max(4,Math.round(Q*1.7))}" height="10" rx="4" fill="#DC2626" opacity="0.7" />`:'<text x="218" y="132" font-size="8.5" font-family="JetBrains Mono" fill="var(--status-ok-ink)">Tidak ada gas yang hilang ke udara.</text>'}

        <line x1="218" y1="154" x2="388" y2="154" stroke="var(--border-hairline)" stroke-width="1" />
        <text x="218" y="169" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Bereaksi: ${y.toFixed(1).replace(".",",")} g ${D(n.el1)} + ${w.toFixed(1).replace(".",",")} g ${D(n.el2)}</text>
        <text x="218" y="182" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">Total kekal = ${(C+B+F).toFixed(1).replace(".",",")} g (produk + sisa)</text>
      </svg>
    `,e.querySelector('[data-role="bl-summary"]').textContent=r?`Lavoisier terpenuhi: massa awal (${E.toFixed(1).replace(".",",")} g) = produk (${C.toFixed(1).replace(".",",")} g) + sisa (${(B+F).toFixed(1).replace(".",",")} g).`:`Di wadah terbuka, neraca tampak turun ${O.toFixed(1).replace(".",",")} g karena gas lepas — massa total alam semesta tetap ${E.toFixed(1).replace(".",",")} g.`};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih senyawa Proust">
          ${Me.map(h=>`<button type="button" data-bl-comp="${h.id}">${D(h.label)}</button>`).join("")}
        </div>
        <div class="flex gap-1.5" role="group" aria-label="Jenis sistem">
          <button type="button" data-bl-sys="closed">Sistem Tertutup</button>
          <button type="button" data-bl-sys="open">Sistem Terbuka</button>
        </div>
      </div>
      <div data-role="bl-stage"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l1">${D(n.el1)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v1">${o}</strong></span>
          <input data-role="bl-m1" type="range" min="${n.step1}" max="${n.max1}" step="${n.step1}" value="${o}" class="w-full pk-range" />
        </label>
        <label class="space-y-1">
          <span class="text-muted">Massa awal <span data-role="bl-l2">${D(n.el2)}</span> (g): <strong class="font-mono text-ink" data-role="bl-v2">${d}</strong></span>
          <input data-role="bl-m2" type="range" min="${n.step2}" max="${n.max2}" step="${n.step2}" value="${d}" class="w-full pk-range" />
        </label>
      </div>
      <p data-role="bl-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const i=e.querySelector('[data-role="bl-m1"]'),l=e.querySelector('[data-role="bl-m2"]'),p=e.querySelector('[data-role="bl-v1"]'),c=e.querySelector('[data-role="bl-v2"]'),m=e.querySelector('[data-role="bl-l1"]'),x=e.querySelector('[data-role="bl-l2"]'),u=()=>{o=Number(i.value),p.textContent=String(o),s()},f=()=>{d=Number(l.value),c.textContent=String(d),s()},b=h=>{const g=h.target,k=g.closest("[data-bl-sys]");if(k!=null&&k.dataset.blSys){r=k.dataset.blSys==="closed",s();return}const y=g.closest("[data-bl-comp]");if(y!=null&&y.dataset.blComp){const w=Me.find(C=>C.id===y.dataset.blComp);if(!w)return;n=w,o=w.def1,d=w.def2,i.min=String(w.step1),i.max=String(w.max1),i.step=String(w.step1),i.value=String(o),l.min=String(w.step2),l.max=String(w.max2),l.step=String(w.step2),l.value=String(d),m.textContent=w.el1,x.textContent=w.el2,p.textContent=String(o),c.textContent=String(d),s()}};return i.addEventListener("input",u),l.addEventListener("input",f),e.addEventListener("click",b),s(),()=>{i.removeEventListener("input",u),l.removeEventListener("input",f),e.removeEventListener("click",b)}}const De=[{id:"co",label:"CO vs CO₂",el1:"C",el2:"O",c1Name:"CO",c1M1:12,c1M2:16,c2Name:"CO₂",c2M1:24,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"no",label:"NO vs NO₂",el1:"N",el2:"O",c1Name:"NO",c1M1:14,c1M2:16,c2Name:"NO₂",c2M1:28,c2M2:64,ratioText:"1 : 2",c1Atoms:[1,1],c2Atoms:[1,2]},{id:"so",label:"SO₂ vs SO₃",el1:"S",el2:"O",c1Name:"SO₂",c1M1:32,c1M2:32,c2Name:"SO₃",c2M1:16,c2M2:24,ratioText:"2 : 3",c1Atoms:[1,2],c2Atoms:[1,3]},{id:"feo",label:"FeO vs Fe₂O₃",el1:"Fe",el2:"O",c1Name:"FeO",c1M1:56,c1M2:16,c2Name:"Fe₂O₃",c2M1:112,c2M2:48,ratioText:"2 : 3",c1Atoms:[1,1],c2Atoms:[2,3]}];function ba(a){let e=De[0],t=!1;const n=(r,s,i,l,p,c)=>{const m=[];for(let x=0;x<i;x++){const u=r-10+x*16-(i-1)*8;m.push(`<circle cx="${u}" cy="${s}" r="8" fill="#0F5C59" /><text x="${u}" y="${s+3}" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${D(p)}</text>`)}for(let x=0;x<l;x++){const u=r+10+x*14-(l-1)*6,f=s+(x%2===0?-12:12);m.push(`<circle cx="${u}" cy="${f}" r="6.5" fill="#B45309" /><text x="${u}" y="${f+2.5}" text-anchor="middle" font-size="6" font-family="JetBrains Mono" font-weight="700" fill="#fff">${D(c)}</text>`)}return m.join("")},o=()=>{const r=t?e.c1M1/e.c2M1:1,s=e.c2M1*r,i=e.c2M2*r,l=Math.max(e.c1M1,e.c1M2,s,i);a.querySelectorAll("[data-dl-pair]").forEach(m=>{const x=m;x.className=x.dataset.dlPair===e.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const p=a.querySelector('[data-role="dl-eq-btn"]');p.className=t?"px-3 py-1 rounded-lg border border-accent bg-status-ok text-accent text-[11px] font-bold":"px-3 py-1 rounded-lg border border-amberlab/60 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle",p.textContent=t?`Massa ${e.el1} Sudah Sama (${e.c1M1} g)`:`Samakan Massa ${e.el1}`;const c=a.querySelector('[data-role="dl-stage"]');c.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Compound 1 -->
        <rect x="16" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.4" />
        <text x="109" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa I: ${D(e.c1Name)}</text>
        ${n(109,64,e.c1Atoms[0],e.c1Atoms[1],e.el1,e.el2)}
        <text x="28" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${D(e.el1)}: ${e.c1M1} g</text>
        <rect x="86" y="94" width="${Math.max(8,Math.round(e.c1M1/l*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="28" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${D(e.el2)}: ${e.c1M2} g</text>
        <rect x="86" y="114" width="${Math.max(8,Math.round(e.c1M2/l*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Compound 2 -->
        <rect x="218" y="16" width="186" height="122" rx="10" fill="var(--bg-canvas)" stroke="${t?"var(--accent-primary)":"var(--border-hairline)"}" stroke-width="${t?"2":"1.4"}" />
        <text x="311" y="34" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">Senyawa II: ${D(e.c2Name)}</text>
        ${n(311,64,e.c2Atoms[0],e.c2Atoms[1],e.el1,e.el2)}
        <text x="230" y="102" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${D(e.el1)}: ${s.toFixed(0)} g</text>
        <rect x="288" y="94" width="${Math.max(8,Math.round(s/l*100))}" height="10" rx="3" fill="#0F5C59" />
        <text x="230" y="122" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${D(e.el2)}: ${i.toFixed(0)} g</text>
        <rect x="288" y="114" width="${Math.max(8,Math.round(i/l*100))}" height="10" rx="3" fill="#B45309" />

        <!-- Ratio Strip -->
        <rect x="16" y="148" width="388" height="24" rx="7" fill="${t?"var(--status-ok-bg)":"var(--bg-subtle)"}" />
        <text x="210" y="164" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="${t?"var(--accent-primary)":"var(--ink-secondary)"}">
          ${t?`Massa ${D(e.el1)} tetap (${e.c1M1} g) → Rasio ${D(e.el2)} = ${e.c1M2} : ${i.toFixed(0)} = ${D(e.ratioText)} (bulat sederhana)`:`Tekan "Samakan Massa ${D(e.el1)}" untuk melihat rasio bilangan bulat massa ${D(e.el2)}`}
        </text>
      </svg>
    `};a.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          ${De.map(r=>`<button type="button" data-dl-pair="${r.id}">${D(r.label)}</button>`).join("")}
        </div>
        <button type="button" data-role="dl-eq-btn"></button>
      </div>
      <div data-role="dl-stage"></div>
    </div>
  `;const d=r=>{const s=r.target,i=s.closest("[data-dl-pair]");if(i!=null&&i.dataset.dlPair){const l=De.find(p=>p.id===i.dataset.dlPair);l&&(e=l,t=!1,o());return}s.closest('[data-role="dl-eq-btn"]')&&(t=!t,o())};return a.addEventListener("click",d),o(),()=>a.removeEventListener("click",d)}const Be=[{id:"h2o",label:"2 H₂ + O₂ → 2 H₂O(g)",equation:"2 H₂(g) + O₂(g) → 2 H₂O(g)",species:[{formula:"H₂",coef:2,side:"r",color:"#0F5C59"},{formula:"O₂",coef:1,side:"r",color:"#DC2626"},{formula:"H₂O(g)",coef:2,side:"p",color:"#2563EB"}]},{id:"nh3",label:"N₂ + 3 H₂ → 2 NH₃",equation:"N₂(g) + 3 H₂(g) → 2 NH₃(g)",species:[{formula:"N₂",coef:1,side:"r",color:"#1D4ED8"},{formula:"H₂",coef:3,side:"r",color:"#0F5C59"},{formula:"NH₃",coef:2,side:"p",color:"#B45309"}]},{id:"c3h8",label:"C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O(g)",equation:"C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)",species:[{formula:"C₃H₈",coef:1,side:"r",color:"#334155"},{formula:"O₂",coef:5,side:"r",color:"#DC2626"},{formula:"CO₂",coef:3,side:"p",color:"#0F5C59"},{formula:"H₂O(g)",coef:4,side:"p",color:"#2563EB"}]}];function ha(a,e){const t=String(a.defaultReaction||"h2o");let n=Be.find(l=>l.id===t)||Be[0],o=10;const d=()=>{e.querySelectorAll("[data-gl-rx]").forEach(k=>{const y=k;y.className=y.dataset.glRx===n.id?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[10.5px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[10.5px]"});const l=n.species.reduce((k,y)=>k+y.coef,0),p=24,c=8,m=396-p-c*(n.species.length-1);let x=12,u=!1;const f=n.species.map(k=>{const y=[];k.side==="p"&&!u&&(u=!0,y.push(`<text x="${x+9}" y="94" text-anchor="middle" font-size="14" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">→</text>`),x+=p);const w=Math.max(44,Math.round(k.coef/l*m)),C=k.coef*o,B=Array.from({length:k.coef},(F,E)=>{const O=Math.min(k.coef,Math.max(1,Math.floor((w-10)/16))),R=E%O,S=Math.floor(E/O),H=x+w/2-(O-1)*14/2+R*14,P=74+S*16;return`<circle cx="${H}" cy="${P}" r="5.5" fill="${k.color}" class="pk-bob" style="animation-delay:${E*.12}s" />`}).join("");return y.push(`
          <rect x="${x}" y="42" width="${w}" height="86" rx="8" fill="var(--bg-canvas)" stroke="${k.color}" stroke-width="1.8" />
          ${B}
          <text x="${x+w/2}" y="57" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${k.color}">${D(k.formula)}</text>
          <text x="${x+w/2}" y="142" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${C} L</text>
          <text x="${x+w/2}" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">koef ${k.coef}</text>
        `),x+=w+c,y.join("")}).join(""),b=n.species.map(k=>k.coef*o).join(" : "),h=n.species.map(k=>k.coef).join(" : "),g=e.querySelector('[data-role="gl-stage"]');g.innerHTML=`
      <svg viewBox="0 0 420 185" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${D(n.equation)} (P, T sama)</text>
        ${f}
        <rect x="12" y="162" width="396" height="17" rx="5" fill="var(--status-ok-bg)" />
        <text x="210" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Rasio Volume = ${b} L  =  Rasio Koefisien (${h})  =  Rasio Molekul (Avogadro)</text>
      </svg>
    `,e.querySelector('[data-role="gl-val"]').textContent=String(o)};e.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih reaksi gas">
        ${Be.map(l=>`<button type="button" data-gl-rx="${l.id}">${D(l.label)}</button>`).join("")}
      </div>
      <div data-role="gl-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Volume dasar 1 koefisien: <strong class="font-mono" data-role="gl-val">${o}</strong> L</span>
        <input data-role="gl-slider" type="range" min="5" max="30" step="5" value="${o}" class="flex-1 pk-range" />
      </label>
    </div>
  `;const r=e.querySelector('[data-role="gl-slider"]'),s=()=>{o=Number(r.value),d()},i=l=>{const p=l.target.closest("[data-gl-rx]");if(!(p!=null&&p.dataset.glRx))return;const c=Be.find(m=>m.id===p.dataset.glRx);c&&(n=c,d())};return r.addEventListener("input",s),e.addEventListener("click",i),d(),()=>{r.removeEventListener("input",s),e.removeEventListener("click",i)}}function ka(a,e){const t=String(a.mode||"lavoisier-proust");return t==="dalton"?ba(e):t==="gay-lussac-avogadro"?ha(a,e):ga(a,e)}function J(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const ya=["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉"];function Ae(a){return String(a).split("").map(e=>ya[Number(e)]??e).join("")}function va(a,e){let t=Math.abs(a),n=Math.abs(e);for(;n!==0;){const o=n;n=t%n,t=o}return t||1}const Le=[{id:"na",label:"Na⁺",sym:"Na",charge:1,poly:!1,varCharge:!1,name:"natrium",note:"Gol. IA (muatan tetap +1)"},{id:"ca",label:"Ca²⁺",sym:"Ca",charge:2,poly:!1,varCharge:!1,name:"kalsium",note:"Gol. IIA (muatan tetap +2)"},{id:"al",label:"Al³⁺",sym:"Al",charge:3,poly:!1,varCharge:!1,name:"aluminium",note:"Gol. IIIA (muatan tetap +3)"},{id:"fe2",label:"Fe²⁺",sym:"Fe",charge:2,poly:!1,varCharge:!0,name:"besi(II)",note:"Transisi (muatan ganda)"},{id:"fe3",label:"Fe³⁺",sym:"Fe",charge:3,poly:!1,varCharge:!0,name:"besi(III)",note:"Transisi (muatan ganda)"},{id:"cu2",label:"Cu²⁺",sym:"Cu",charge:2,poly:!1,varCharge:!0,name:"tembaga(II)",note:"Transisi (muatan ganda)"},{id:"nh4",label:"NH₄⁺",sym:"NH₄",charge:1,poly:!0,varCharge:!1,name:"amonium",note:"Kation poliatomik (+1)"}],Se=[{id:"cl",label:"Cl⁻",sym:"Cl",charge:1,poly:!1,name:"klorida",note:"Halida (−1)"},{id:"o",label:"O²⁻",sym:"O",charge:2,poly:!1,name:"oksida",note:"Oksigen (−2)"},{id:"oh",label:"OH⁻",sym:"OH",charge:1,poly:!0,name:"hidroksida",note:"Poliatomik (−1)"},{id:"so4",label:"SO₄²⁻",sym:"SO₄",charge:2,poly:!0,name:"sulfat",note:"Poliatomik (−2)"},{id:"no3",label:"NO₃⁻",sym:"NO₃",charge:1,poly:!0,name:"nitrat",note:"Poliatomik (−1)"},{id:"co3",label:"CO₃²⁻",sym:"CO₃",charge:2,poly:!0,name:"karbonat",note:"Poliatomik (−2)"},{id:"po4",label:"PO₄³⁻",sym:"PO₄",charge:3,poly:!0,name:"fosfat",note:"Poliatomik (−3)"}];function xt(a){const e=String(a??"").trim().toLowerCase();return e&&Le.find(t=>t.id===e||t.label.toLowerCase()===e||t.sym.toLowerCase()===e)||Le[0]}function ft(a){const e=String(a??"").trim().toLowerCase();return e&&Se.find(t=>t.id===e||t.label.toLowerCase()===e||t.sym.toLowerCase()===e)||Se[0]}function wa(a,e){let t=xt(a.defaultCation),n=ft(a.defaultAnion);const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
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
          ${Le.map(i=>`<button type="button" data-cat="${J(i.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] transition cursor-pointer">${J(i.label)}</button>`).join("")}
        </div>
      </div>
      <div>
        <div class="text-[10px] font-semibold uppercase tracking-wider text-muted mb-1">2. Anion (−)</div>
        <div class="flex flex-wrap gap-1.5" data-role="an-list">
          ${Se.map(i=>`<button type="button" data-an="${J(i.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] transition cursor-pointer">${J(i.label)}</button>`).join("")}
        </div>
      </div>
    </div>

    <div data-role="stage" class="rounded-xl border border-hairline bg-canvas p-3 space-y-3"></div>
  `,e.replaceChildren(o);const d=o.querySelector('[data-role="stage"]'),r=()=>{o.querySelectorAll("button[data-cat]").forEach(V=>{const j=V,N=j.dataset.cat===t.id;j.className=N?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"}),o.querySelectorAll("button[data-an]").forEach(V=>{const j=V,N=j.dataset.an===n.id;j.className=N?"px-2.5 py-1 rounded-lg border border-amberlab bg-amberlab text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"});const i=n.charge,l=t.charge,p=va(i,l),c=i/p,m=l/p,x=c>1?t.poly?`(${t.sym})${Ae(c)}`:`${t.sym}${Ae(c)}`:t.sym,u=m>1?n.poly?`(${n.sym})${Ae(m)}`:`${n.sym}${Ae(m)}`:n.sym,f=`${x}${u}`,b=`${t.name} ${n.name}`,h=c*t.charge,g=m*n.charge,k=76,y=44,w=8,C=Math.max(c,m),B=Math.max(280,C*k+(C-1)*w+120),F=18,E=74,O=Array.from({length:c},(V,j)=>{const N=104+j*(k+w);return`
        <g>
          <rect x="${N}" y="${F}" width="${k}" height="${y}" rx="10" fill="#E6F2F1" stroke="#0F5C59" stroke-width="1.5" />
          <text x="${N+k/2}" y="${F+21}" text-anchor="middle" font-size="13" font-weight="700" fill="#0F5C59" font-family="ui-monospace, monospace">${J(t.label)}</text>
          <text x="${N+k/2}" y="${F+35}" text-anchor="middle" font-size="9.5" fill="#1F4F4D">+${t.charge}</text>
        </g>`}).join(""),R=Array.from({length:m},(V,j)=>{const N=104+j*(k+w);return`
        <g>
          <rect x="${N}" y="${E}" width="${k}" height="${y}" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5" />
          <text x="${N+k/2}" y="${E+21}" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E" font-family="ui-monospace, monospace">${J(n.label)}</text>
          <text x="${N+k/2}" y="${E+35}" text-anchor="middle" font-size="9.5" fill="#92400E">−${n.charge}</text>
        </g>`}).join(""),S=t.poly&&c>1||n.poly&&m>1,H=p>1?`Silang awal ${i} : ${l} disederhanakan ÷ FPB (${p}) → ${c} : ${m}`:`Rasio ${c} : ${m} sudah paling sederhana (FPB = 1)`,P=S?"Aktif — ion poliatomik berjumlah lebih dari 1":t.poly||n.poly?"Tidak perlu — ion poliatomik berjumlah tepat 1":"Tidak perlu — kedua ion monoatomik",Q=t.varCharge?`Wajib — ${t.sym} punya lebih dari satu tingkat oksidasi (${t.name})`:`Dilarang — ${t.sym} bermuatan tetap (+${t.charge}), tanpa Romawi`;d.innerHTML=`
      <div class="grid sm:grid-cols-2 gap-3 items-center pb-2.5 border-b border-hairline">
        <div>
          <div class="text-[10px] uppercase tracking-wider text-muted font-semibold">Rumus Empiris Ionik</div>
          <div class="text-2xl font-mono font-bold text-ink tracking-tight" data-role="formula">${J(f)}</div>
        </div>
        <div class="sm:text-right">
          <div class="text-[10px] uppercase tracking-wider text-muted font-semibold">Nama Resmi IUPAC</div>
          <div class="text-lg font-bold text-accent" data-role="iupac-name">${J(b)}</div>
        </div>
      </div>

      <div class="overflow-x-auto">
        <svg viewBox="0 0 ${B} 134" class="w-full max-w-full h-auto" role="img" aria-label="Diagram keseimbangan muatan ${J(f)}">
          <text x="8" y="${F+19}" font-size="10.5" font-weight="600" fill="#0F5C59">Kation × ${c}</text>
          <text x="8" y="${F+34}" font-size="10" fill="#64748B" font-family="ui-monospace, monospace">Total +${h}</text>
          ${O}
          <text x="8" y="${E+19}" font-size="10.5" font-weight="600" fill="#B45309">Anion × ${m}</text>
          <text x="8" y="${E+34}" font-size="10" fill="#64748B" font-family="ui-monospace, monospace">Total −${g}</text>
          ${R}
        </svg>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-surface border border-hairline text-[11px] font-mono">
        <span class="text-ink">Neraca muatan: <strong class="text-accent">+${h}</strong> + (<strong class="text-amberlab">−${g}</strong>) = <strong>0</strong></span>
        <span class="text-muted">${J(t.note)} · ${J(n.note)}</span>
      </div>

      <div class="grid sm:grid-cols-3 gap-2 text-[11px]">
        <div class="rounded-lg border ${p>1?"border-accent/50 bg-accent/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Penyederhanaan FPB</div>
          <div class="text-muted leading-snug mt-0.5">${J(H)}</div>
        </div>
        <div class="rounded-lg border ${S?"border-amberlab/50 bg-amberlab/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Tanda Kurung</div>
          <div class="text-muted leading-snug mt-0.5">${J(P)}</div>
        </div>
        <div class="rounded-lg border ${t.varCharge?"border-accent/50 bg-accent/5":"border-hairline bg-surface"} p-2">
          <div class="font-semibold text-ink">Angka Romawi Stock</div>
          <div class="text-muted leading-snug mt-0.5">${J(Q)}</div>
        </div>
      </div>
    `},s=i=>{const l=i.target,p=l==null?void 0:l.closest("button[data-cat]");if(p!=null&&p.dataset.cat){t=xt(p.dataset.cat),r();return}const c=l==null?void 0:l.closest("button[data-an]");c!=null&&c.dataset.an&&(n=ft(c.dataset.an),r())};return o.addEventListener("click",s),r(),()=>o.removeEventListener("click",s)}const Pe=[{id:"cacl2-ccl4",pill:"CaCl₂ vs CCl₄",heading:"Logam + Nonlogam (Ionik) vs Nonlogam + Nonlogam (Kovalen)",reason:'Ca adalah logam Gol. IIA sehingga CaCl₂ memakai aturan ionik tanpa awalan "di-". Sebaliknya, C dan Cl sama-sama nonlogam sehingga CCl₄ wajib memakai awalan Yunani "tetra-".',wrongNote:'Miskonsepsi umum: menyebut CaCl₂ sebagai "kalsium diklorida".',left:{badge:"IONIK",formula:"CaCl₂",name:"kalsium klorida",subRule:"Tanpa awalan Yunani & tanpa (II)",svgKind:"ionic",dots:[{x:54,y:34,r:15,fill:"#0F5C59",label:"Ca²⁺"},{x:96,y:24,r:11,fill:"#B45309",label:"Cl⁻"},{x:96,y:46,r:11,fill:"#B45309",label:"Cl⁻"}]},right:{badge:"KOVALEN",formula:"CCl₄",name:"karbon tetraklorida",subRule:'Awalan "tetra-" untuk 4 atom Cl',svgKind:"covalent",dots:[{x:75,y:34,r:13,fill:"#334155",label:"C"},{x:46,y:18,r:10,fill:"#0F5C59",label:"Cl"},{x:104,y:18,r:10,fill:"#0F5C59",label:"Cl"},{x:46,y:50,r:10,fill:"#0F5C59",label:"Cl"},{x:104,y:50,r:10,fill:"#0F5C59",label:"Cl"}]}},{id:"co-co2",pill:"CO vs CO₂",heading:'Elisi Huruf Vokal & Larangan Awalan "mono-" pada Unsur Pertama',reason:'Awalan "mono-" tidak pernah dipakai pada unsur pertama (bukan monokarbon). Pada unsur kedua, "mono-" + "oksida" diluluhkan menjadi "monoksida" (bukan "monooksida").',wrongNote:'Miskonsepsi umum: menulis "monokarbon monooksida".',left:{badge:"KOVALEN",formula:"CO",name:"karbon monoksida",subRule:"1 C (tanpa mono-) + 1 O (monoksida)",svgKind:"covalent",dots:[{x:58,y:34,r:13,fill:"#334155",label:"C"},{x:92,y:34,r:12,fill:"#B45309",label:"O"}]},right:{badge:"KOVALEN",formula:"CO₂",name:"karbon dioksida",subRule:"1 C (tanpa mono-) + 2 O (dioksida)",svgKind:"covalent",dots:[{x:75,y:34,r:13,fill:"#334155",label:"C"},{x:44,y:34,r:12,fill:"#B45309",label:"O"},{x:106,y:34,r:12,fill:"#B45309",label:"O"}]}},{id:"n2o4-n2o5",pill:"N₂O₄ vs N₂O₅",heading:"Dua Unsur Nonlogam dengan Indeks Pertama > 1",reason:'Karena jumlah atom N adalah 2 (> 1), unsur pertama memakai awalan "di-". Pada tata nama Indonesia dikenal "tetraoksida / tetroksida" dan "pentaoksida / pentoksida" (peluluhan vokal IUPAC).',wrongNote:"Perhatikan: rasio kovalen TIDAK disederhanakan seperti senyawa ionik (N₂O₄ ≠ NO₂).",left:{badge:"KOVALEN",formula:"N₂O₄",name:"dinitrogen tetraoksida",subRule:"Juga baku: dinitrogen tetroksida",svgKind:"covalent",dots:[{x:58,y:34,r:11,fill:"#0F5C59",label:"N"},{x:92,y:34,r:11,fill:"#0F5C59",label:"N"},{x:38,y:18,r:9,fill:"#B45309",label:"O"},{x:38,y:50,r:9,fill:"#B45309",label:"O"},{x:112,y:18,r:9,fill:"#B45309",label:"O"},{x:112,y:50,r:9,fill:"#B45309",label:"O"}]},right:{badge:"KOVALEN",formula:"N₂O₅",name:"dinitrogen pentaoksida",subRule:"Juga baku: dinitrogen pentoksida",svgKind:"covalent",dots:[{x:53,y:34,r:11,fill:"#0F5C59",label:"N"},{x:97,y:34,r:11,fill:"#0F5C59",label:"N"},{x:75,y:34,r:9,fill:"#B45309",label:"O"},{x:35,y:18,r:9,fill:"#B45309",label:"O"},{x:35,y:50,r:9,fill:"#B45309",label:"O"},{x:115,y:18,r:9,fill:"#B45309",label:"O"},{x:115,y:50,r:9,fill:"#B45309",label:"O"}]}},{id:"fecl2-fecl3",pill:"FeCl₂ vs FeCl₃",heading:"Kation Logam Transisi: Sistem Stock, Bukan Awalan Yunani",reason:'Besi (Fe) adalah logam bermuatan ganda (+2 atau +3). Muatan kation ditandai angka Romawi di dalam kurung tanpa spasi setelah nama logam, bukan awalan "di-" atau "tri-".',wrongNote:'Miskonsepsi umum: menyebut FeCl₃ sebagai "besi triklorida".',left:{badge:"IONIK",formula:"FeCl₂",name:"besi(II) klorida",subRule:"Biloks Fe = +2 (hijau pucat)",svgKind:"ionic",dots:[{x:54,y:34,r:15,fill:"#0F5C59",label:"Fe²⁺"},{x:96,y:23,r:11,fill:"#B45309",label:"Cl⁻"},{x:96,y:45,r:11,fill:"#B45309",label:"Cl⁻"}]},right:{badge:"IONIK",formula:"FeCl₃",name:"besi(III) klorida",subRule:"Biloks Fe = +3 (kuning kecokelatan)",svgKind:"ionic",dots:[{x:52,y:34,r:15,fill:"#92400E",label:"Fe³⁺"},{x:92,y:17,r:10,fill:"#0F5C59",label:"Cl⁻"},{x:106,y:34,r:10,fill:"#0F5C59",label:"Cl⁻"},{x:92,y:51,r:10,fill:"#0F5C59",label:"Cl⁻"}]}},{id:"cuso4-hydrate",pill:"CuSO₄·5H₂O",heading:"Senyawa Hidrat vs Garam Anhidrat (Pengikatan Molekul Air Kristal)",reason:"Tanda titik tengah (·) menandakan 5 molekul H₂O terikat di dalam kisi kristal setiap 1 satuan rumus CuSO₄—bukan operasi perkalian. Saat dipanaskan, air menguap menjadi anhidrat putih.",wrongNote:"Perhatikan: bilangan oksidasi Cu tetap +2 karena H₂O adalah molekul netral (0).",left:{badge:"IONIK",formula:"CuSO₄",name:"tembaga(II) sulfat anhidrat",subRule:"Tanpa air kristal (serbuk putih)",svgKind:"ionic",dots:[{x:56,y:34,r:14,fill:"#64748B",label:"Cu²⁺"},{x:94,y:34,r:15,fill:"#475569",label:"SO₄"}]},right:{badge:"HIDRAT",formula:"CuSO₄·5H₂O",name:"tembaga(II) sulfat pentahidrat",subRule:"5 H₂O kristal (biru azure / terusi)",svgKind:"hydrate",dots:[{x:54,y:34,r:13,fill:"#0F5C59",label:"Cu²⁺"},{x:86,y:34,r:14,fill:"#B45309",label:"SO₄"},{x:118,y:18,r:7,fill:"#2563EB",label:"H₂O"},{x:124,y:34,r:7,fill:"#2563EB",label:"H₂O"},{x:118,y:50,r:7,fill:"#2563EB",label:"H₂O"},{x:30,y:20,r:7,fill:"#2563EB",label:"H₂O"},{x:30,y:48,r:7,fill:"#2563EB",label:"H₂O"}]}}];function $a(a){return a==="IONIK"?"bg-accent/10 text-accent border-accent/30":a==="HIDRAT"?"bg-sky-50 text-sky-800 border-sky-200":"bg-amberlab/10 text-amberlab border-amberlab/30"}function gt(a){const e=a.dots.map(t=>`
        <g>
          <circle cx="${t.x}" cy="${t.y}" r="${t.r}" fill="${t.fill}" opacity="0.92" />
          <text x="${t.x}" y="${t.y+3}" text-anchor="middle" font-size="${t.r<=8?"5.2":"8"}" font-weight="700" fill="#FFFFFF" font-family="ui-monospace, monospace">${J(t.label)}</text>
        </g>`).join("");return`
    <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${$a(a.badge)}">${J(a.badge)}</span>
        <span class="text-base font-mono font-bold text-ink">${J(a.formula)}</span>
      </div>
      <svg viewBox="0 0 150 68" class="w-full h-auto rounded-lg bg-surface border border-hairline/70" role="img" aria-label="Skema partikel ${J(a.formula)}">
        ${e}
      </svg>
      <div>
        <div class="text-sm font-bold text-ink">${J(a.name)}</div>
        <div class="text-[11px] text-muted">${J(a.subRule)}</div>
      </div>
    </div>
  `}function Fa(a){let e=Pe[0];const t=document.createElement("div");t.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.innerHTML=`
    <div class="space-y-1">
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Pembeda Kovalen, Ionik Stock, &amp; Hidrat</div>
      <div class="text-[11px] text-muted">Pilih pasangan senyawa yang paling sering tertukar dalam ujian tata nama IUPAC.</div>
    </div>
    <div class="flex flex-wrap gap-1.5" data-role="pills">
      ${Pe.map(r=>`<button type="button" data-case="${J(r.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer">${J(r.pill)}</button>`).join("")}
    </div>
    <div data-role="stage" class="space-y-2.5"></div>
  `,a.replaceChildren(t);const n=t.querySelector('[data-role="stage"]'),o=()=>{t.querySelectorAll("button[data-case]").forEach(r=>{const s=r,i=s.dataset.case===e.id;s.className=i?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted hover:text-ink font-mono text-[11px] cursor-pointer"}),n.innerHTML=`
      <div class="text-xs font-semibold text-ink">${J(e.heading)}</div>
      <div class="grid sm:grid-cols-2 gap-2.5">
        ${gt(e.left)}
        ${gt(e.right)}
      </div>
      <div class="rounded-lg border border-hairline bg-canvas p-2.5 text-[11px] leading-relaxed text-ink">
        <strong>Alasan IUPAC:</strong> ${J(e.reason)}
      </div>
      <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 px-2.5 py-1.5 text-[11px] text-ink">
        ${J(e.wrongNote)}
      </div>
    `},d=r=>{var l;const s=(l=r.target)==null?void 0:l.closest("button[data-case]");if(!(s!=null&&s.dataset.case))return;const i=Pe.find(p=>p.id===s.dataset.case);i&&(e=i,o())};return t.addEventListener("click",d),o(),()=>t.removeEventListener("click",d)}function Ca(a,e){return String(a.mode||"ionic-builder")==="covalent-hydrates"?Fa(e):wa(a,e)}function be(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Ma={H:"#0284C7",O:"#DC2626",N:"#7C3AED",C:"#1E293B",Fe:"#B45309"},Ee=[{id:"h2o",label:"H₂ + O₂ → H₂O",reactants:[{formula:"H₂",state:"(g)",atoms:{H:2}},{formula:"O₂",state:"(g)",atoms:{O:2}}],products:[{formula:"H₂O",state:"(l)",atoms:{H:2,O:1}}],solved:[2,1,2],note:"Setarakan O dahulu (koefisien H₂O = 2), lalu sesuaikan H₂ = 2. Indeks dalam rumus tidak boleh diubah."},{id:"nh3",label:"N₂ + H₂ → NH₃",reactants:[{formula:"N₂",state:"(g)",atoms:{N:2}},{formula:"H₂",state:"(g)",atoms:{H:2}}],products:[{formula:"NH₃",state:"(g)",atoms:{N:1,H:3}}],solved:[1,3,2],note:"Proses Haber-Bosch: 2 atom N menghasilkan 2 NH₃ (6 atom H), sehingga diperlukan 3 H₂."},{id:"ch4",label:"CH₄ + O₂ → CO₂ + H₂O",reactants:[{formula:"CH₄",state:"(g)",atoms:{C:1,H:4}},{formula:"O₂",state:"(g)",atoms:{O:2}}],products:[{formula:"CO₂",state:"(g)",atoms:{C:1,O:2}},{formula:"H₂O",state:"(g)",atoms:{H:2,O:1}}],solved:[1,2,1,2],note:"Urutan aman pembakaran hidrokarbon: C → H → O."},{id:"fe2o3",label:"Fe + O₂ → Fe₂O₃",reactants:[{formula:"Fe",state:"(s)",atoms:{Fe:1}},{formula:"O₂",state:"(g)",atoms:{O:2}}],products:[{formula:"Fe₂O₃",state:"(s)",atoms:{Fe:2,O:3}}],solved:[4,3,2],note:"KPK atom O antara 2 dan 3 adalah 6 → 3 O₂ dan 2 Fe₂O₃ → 4 Fe."}];function bt(a,e){const t=Math.min(12,e),n=Ma[a]||"#0F5C59";return`${Array.from({length:t},()=>`<span class="inline-flex items-center justify-center w-4 h-4 rounded-full text-[8px] font-mono font-bold text-white" style="background:${n}">${be(a)}</span>`).join("")}${e>12?`<span class="text-[9px] font-mono text-muted">+${e-12}</span>`:""}`}function Ba(a,e){const t=String(a.defaultReaction||"h2o");let n=Ee.find(i=>i.id===t)||Ee[0],o=new Array(n.reactants.length+n.products.length).fill(1);const d=document.createElement("div");d.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",e.replaceChildren(d);const r=()=>{const i={},l={},p=new Set;n.reactants.forEach((f,b)=>{Object.entries(f.atoms).forEach(([h,g])=>{p.add(h),i[h]=(i[h]||0)+g*o[b]})}),n.products.forEach((f,b)=>{const h=n.reactants.length+b;Object.entries(f.atoms).forEach(([g,k])=>{p.add(g),l[g]=(l[g]||0)+k*o[h]})});const c=[...p],m=c.every(f=>(i[f]||0)===(l[f]||0)),x=(f,b)=>f.map((h,g)=>{const k=b+g;return`
            <span class="inline-flex items-center gap-1 rounded-lg border border-hairline bg-canvas px-2 py-1">
              <button type="button" data-step="-1" data-idx="${k}" class="w-5 h-5 rounded bg-subtle text-ink font-mono text-xs hover:border-accent border border-transparent cursor-pointer">−</button>
              <span class="w-5 text-center font-mono font-bold text-accent text-sm">${o[k]}</span>
              <button type="button" data-step="1" data-idx="${k}" class="w-5 h-5 rounded bg-subtle text-ink font-mono text-xs hover:border-accent border border-transparent cursor-pointer">+</button>
              <span class="font-mono font-semibold text-sm text-ink ml-0.5">${be(h.formula)}<span class="text-[10px] text-muted">${be(h.state)}</span></span>
            </span>`}).join('<span class="font-mono text-muted font-bold px-0.5">+</span>'),u=c.map(f=>{const b=i[f]||0,h=l[f]||0,g=b===h;return`
          <div class="space-y-1.5 pb-2 border-b border-hairline/60 last:border-b-0 last:pb-0">
            <div class="flex items-center justify-between text-[11px] font-mono">
              <span class="font-bold text-ink">Atom ${be(f)}</span>
              <span class="${g?"text-accent font-semibold":"text-amberlab font-semibold"}">${b} kiri · ${h} kanan ${g?"(setara)":"(belum sama)"}</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div class="flex flex-wrap gap-0.5 justify-end min-h-[18px] items-center rounded-md bg-surface px-1.5 py-1 border ${g?"border-accent/30":"border-amberlab/30"}">${bt(f,b)}</div>
              <div class="flex flex-wrap gap-0.5 min-h-[18px] items-center rounded-md bg-surface px-1.5 py-1 border ${g?"border-accent/30":"border-amberlab/30"}">${bt(f,h)}</div>
            </div>
          </div>`}).join("");d.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Neraca Visual Penyetaraan Koefisien</div>
          <div class="text-[11px] text-muted">Atur koefisien hingga jumlah bola atom di sisi kiri dan kanan sama persis.</div>
        </div>
        <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border ${m?"border-accent/40 bg-accent/10 text-accent font-bold":"border-amberlab/40 bg-amberlab/10 text-amberlab font-semibold"}">${m?"PERSAMAAN SETARA":"BELUM SETARA"}</span>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${Ee.map(f=>`<button type="button" data-rx="${be(f.id)}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${f.id===n.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:text-ink"}">${be(f.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-surface p-3 flex flex-wrap items-center justify-center gap-1.5">
        ${x(n.reactants,0)}
        <span class="font-mono font-bold text-ink px-1">→</span>
        ${x(n.products,n.reactants.length)}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5">${u}</div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="text-[11px] text-muted flex-1">${be(n.note)}</p>
        <div class="flex gap-1.5 shrink-0">
          <button type="button" data-action="solve" class="px-2.5 py-1 rounded-lg border border-accent/40 bg-accent/10 text-accent text-[11px] font-semibold cursor-pointer">Tunjukkan Setara</button>
          <button type="button" data-action="reset" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted text-[11px] cursor-pointer">Reset</button>
        </div>
      </div>
    `},s=i=>{var x;const l=i.target,p=l==null?void 0:l.closest("button[data-rx]");if(p!=null&&p.dataset.rx){const u=Ee.find(f=>f.id===p.dataset.rx);u&&(n=u,o=new Array(n.reactants.length+n.products.length).fill(1),r());return}const c=l==null?void 0:l.closest("button[data-step]");if((c==null?void 0:c.dataset.idx)!==void 0){const u=Number(c.dataset.idx),f=Number(c.dataset.step);o[u]=Math.max(1,Math.min(8,o[u]+f)),r();return}const m=(x=l==null?void 0:l.closest("button[data-action]"))==null?void 0:x.dataset.action;m==="solve"?(o=[...n.solved],r()):m==="reset"&&(o=new Array(n.reactants.length+n.products.length).fill(1),r())};return d.addEventListener("click",s),r(),()=>d.removeEventListener("click",s)}function Aa(a,e){const t=String(a.variant||"nh3");let n=t==="nh3"?2:.04,o=t==="nh3"?3:.06,d=80;const r=t==="gravimetry",s=r?.1:5,i=r?.1:9,l=r?.01:.5,p=r?.01:.5,c=document.createElement("div");c.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",c.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">${r?"Stoikiometri Pengendapan AgCl & Kadar":"Pereaksi Pembatas & Persen Hasil"}</div>
        <div class="text-[11px] text-muted">${r?"Ag⁺(aq) + Cl⁻(aq) → AgCl(s)↓ (Mr AgCl = 143,3 g/mol)":"N₂(g) + 3 H₂(g) → 2 NH₃(g) (Mr NH₃ = 17 g/mol)"}</div>
      </div>
    </div>
    <div class="grid sm:grid-cols-3 gap-2.5 text-[11px]">
      <label class="space-y-1">
        <div class="flex justify-between font-mono"><span>${r?"n(Ag⁺)":"n(N₂)"}</span><strong data-lbl="a" class="text-accent"></strong></div>
        <input data-in="a" type="range" min="0" max="${s}" step="${l}" value="${n}" class="w-full accent-accent" />
      </label>
      <label class="space-y-1">
        <div class="flex justify-between font-mono"><span>${r?"n(Cl⁻)":"n(H₂)"}</span><strong data-lbl="b" class="text-amberlab"></strong></div>
        <input data-in="b" type="range" min="0" max="${i}" step="${p}" value="${o}" class="w-full accent-accent" />
      </label>
      <label class="space-y-1">
        <div class="flex justify-between font-mono"><span>Persen hasil</span><strong data-lbl="y" class="text-ink"></strong></div>
        <input data-in="y" type="range" min="20" max="100" step="5" value="${d}" class="w-full accent-accent" />
      </label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5"></div>
  `,e.replaceChildren(c);const m=c.querySelector('[data-role="out"]'),x=c.querySelector('[data-lbl="a"]'),u=c.querySelector('[data-lbl="b"]'),f=c.querySelector('[data-lbl="y"]'),b=(k,y=2)=>k.toFixed(y).replace(".",","),h=()=>{const y=r?1:3,w=r?1:2,C=r?143.3:17,B=n/1,F=o/y,E=Math.min(B,F),O=B===F?"Tepat habis (stoikiometris)":B<F?r?"Ag⁺ (pembatas)":"N₂ (pembatas)":r?"Cl⁻ (pembatas)":"H₂ (pembatas)",R=Math.max(0,n-E*1),S=Math.max(0,o-E*y),H=E*w,P=H*C,Q=P*(d/100);x.textContent=`${b(n,r?2:1)} mol`,u.textContent=`${b(o,r?2:1)} mol`,f.textContent=`${d}%`;const V=P>0?Math.round(Q/P*100):0;m.innerHTML=`
      <div class="grid sm:grid-cols-3 gap-2 text-xs">
        <div class="rounded-lg border border-hairline bg-surface p-2">
          <div class="text-[10px] uppercase tracking-wider text-muted font-mono">Pereaksi Pembatas</div>
          <div class="font-bold text-accent mt-0.5">${be(O)}</div>
        </div>
        <div class="rounded-lg border border-hairline bg-surface p-2">
          <div class="text-[10px] uppercase tracking-wider text-muted font-mono">Hasil Teoretis</div>
          <div class="font-mono font-bold text-ink mt-0.5">${b(P,2)} g (${b(H,2)} mol)</div>
        </div>
        <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 p-2">
          <div class="text-[10px] uppercase tracking-wider text-muted font-mono">Hasil Aktual (${d}%)</div>
          <div class="font-mono font-bold text-amberlab mt-0.5">${b(Q,2)} g</div>
        </div>
      </div>
      <div class="space-y-1 text-[11px] font-mono">
        <div class="flex justify-between text-muted"><span>Perbandingan massa aktual terhadap teoretis</span><span>${V}%</span></div>
        <div class="h-3 rounded-full bg-subtle overflow-hidden">
          <div class="h-full rounded-full bg-accent transition-all" style="width:${V}%"></div>
        </div>
      </div>
      <div class="text-[11px] text-muted font-mono">
        Sisa pereaksi: ${r?"Ag⁺":"N₂"} = ${b(R,r?2:1)} mol · ${r?"Cl⁻":"H₂"} = ${b(S,r?2:1)} mol.
      </div>
    `},g=k=>{const y=k.target;y!=null&&y.dataset.in&&(y.dataset.in==="a"&&(n=Number(y.value)),y.dataset.in==="b"&&(o=Number(y.value)),y.dataset.in==="y"&&(d=Number(y.value)),h())};return c.addEventListener("input",g),h(),()=>c.removeEventListener("input",g)}function Ea(a,e){return String(a.mode||"balancer")==="limiting-yield"?Aa(a,e):Ba(a,e)}function L(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function La(a){let e=6,t=6,n=!1;const o={1:"H",2:"He",3:"Li",4:"Be",5:"B",6:"C",7:"N",8:"O",9:"F",10:"Ne",11:"Na",12:"Mg"},d=document.createElement("div");d.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",d.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Perakit Model Atom, Isotop, Isobar &amp; Isoton</div>
      <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">Jeda Animasi</button>
    </div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Proton (Z)</span><strong data-lbl="z" class="text-accent"></strong></div><input data-in="z" type="range" min="1" max="12" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Neutron (n)</span><strong data-lbl="n" class="text-amberlab"></strong></div><input data-in="n" type="range" min="0" max="14" value="${t}" class="w-full accent-accent" /></label>
    </div>
    <div class="flex flex-wrap gap-1.5">
      <button type="button" data-pre="6,6" class="px-2 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">¹²C</button>
      <button type="button" data-pre="6,8" class="px-2 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">¹⁴C (Isotop)</button>
      <button type="button" data-pre="7,7" class="px-2 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">¹⁴N (Isobar ¹⁴C)</button>
      <button type="button" data-pre="8,8" class="px-2 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">¹⁶O (Isoton ¹⁴C)</button>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2"></div>
  `,a.replaceChildren(d);const r=d.querySelector('[data-role="out"]'),s=d.querySelector('[data-lbl="z"]'),i=d.querySelector('[data-lbl="n"]'),l=d.querySelector('button[data-action="toggle-anim"]'),p=()=>{const x=e+t,u=o[e]||"X";s.textContent=`${e}`,i.textContent=`${t}`;let f="Bandingkan dengan ¹⁴C (Z=6, A=14, n=8)";e===6&&x===14?f="Referensi: Karbon-14 (radioaktif penentuan umur fosil)":e===6?f="Isotop dengan ¹⁴C (proton Z sama, neutron berbeda)":x===14?f="Isobar dengan ¹⁴C (nomor massa A sama, unsur berbeda)":t===8&&(f="Isoton dengan ¹⁴C (jumlah neutron n = 8 sama)");const b=86,h=62,g=e+t,k=[];for(let F=0;F<g;F++){const E=F%2===0?Math.floor(F/2)<e:F-Math.floor(F/2)>=t,O=E?"#DC2626":"#64748B",R=E?"#991B1B":"#334155",S=F*2.39996,H=F===0?0:Math.min(18,4.4*Math.sqrt(F)),P=b+H*Math.cos(S),Q=h+H*Math.sin(S);k.push(`<circle cx="${P.toFixed(1)}" cy="${Q.toFixed(1)}" r="4.8" fill="${O}" stroke="${R}" stroke-width="0.9"/>`)}const y=Math.min(2,e),w=Math.min(8,Math.max(0,e-2)),C=Math.max(0,e-10),B=(F,E,O,R)=>{if(F<=0)return"";const S=Array.from({length:F},(H,P)=>{const Q=P/F*Math.PI*2,V=b+E*Math.cos(Q),j=h+E*Math.sin(Q);return`<circle cx="${V.toFixed(1)}" cy="${j.toFixed(1)}" r="4" fill="#0284C7" stroke="#FFFFFF" stroke-width="1"/>`}).join("");return`
        <circle cx="${b}" cy="${h}" r="${E}" fill="none" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 2"/>
        <g class="${O}" style="transform-origin:${b}px ${h}px;animation-duration:${R}">${S}</g>`};r.innerHTML=`
      <div class="grid sm:grid-cols-[180px_1fr] gap-3 items-center ${n?"pk-anim-paused":""}">
        <svg viewBox="0 0 172 124" class="w-full max-w-[200px] mx-auto rounded-lg border border-hairline bg-surface" role="img" aria-label="Model atom ${L(u)}-${x} dengan proton, neutron, dan elektron">
          ${B(y,30,"pk-orbit","9s")}
          ${B(w,43,"pk-orbit-rev","14s")}
          ${B(C,54,"pk-orbit","18s")}
          <g class="pk-vibrate">${k.join("")}</g>
          <text x="${b}" y="120" text-anchor="middle" font-size="8" font-family="ui-monospace, monospace" fill="#475569">Model Kulit ${L(u)}-${x}</text>
        </svg>
        <div class="space-y-2.5">
          <div class="flex flex-wrap items-center gap-3">
            <div class="px-3 py-2 rounded-xl border border-accent/40 bg-accent/5 font-mono leading-none flex items-center gap-1">
              <div class="flex flex-col text-right text-xs font-bold text-amberlab"><span>${x}</span><span class="text-accent mt-1">${e}</span></div>
              <div class="text-3xl font-bold text-ink">${L(u)}</div>
            </div>
            <div class="text-xs space-y-0.5">
              <div class="font-semibold text-ink">Atom netral ${L(u)}-${x}</div>
              <div class="font-mono text-muted">p⁺ = ${e} · e⁻ = ${e} · n⁰ = ${t}</div>
              <div class="font-mono text-[11px] text-accent">A = Z + n = ${e} + ${t} = ${x}</div>
            </div>
          </div>
          <div class="text-[11px] rounded-lg border border-hairline bg-surface px-2.5 py-1.5 text-ink">${L(f)}</div>
          <div class="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-muted">
            <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#DC2626"></span>Proton (p⁺)</span>
            <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#64748B"></span>Neutron (n⁰)</span>
            <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#0284C7"></span>Elektron (e⁻)</span>
          </div>
        </div>
      </div>
    `},c=x=>{const u=x.target;u!=null&&u.dataset.in&&(u.dataset.in==="z"&&(e=Number(u.value)),u.dataset.in==="n"&&(t=Number(u.value)),p())},m=x=>{const u=x.target;if(u!=null&&u.closest('button[data-action="toggle-anim"]')){n=!n,l.textContent=n?"Putar Animasi":"Jeda Animasi",p();return}const f=u==null?void 0:u.closest("button[data-pre]");if(!(f!=null&&f.dataset.pre))return;const[b,h]=f.dataset.pre.split(",").map(Number);e=b,t=h,d.querySelector('input[data-in="z"]').value=String(e),d.querySelector('input[data-in="n"]').value=String(t),p()};return d.addEventListener("input",c),d.addEventListener("click",m),p(),()=>{d.removeEventListener("input",c),d.removeEventListener("click",m)}}function Sa(a){const e=[{z:6,sym:"C",cfg:"1s² 2s² 2p²",last:"2p²",n:2,l:1,m:"0",s:"+½",sub:"2p",boxes:[["↑"],["↑"],[]],note:"Aturan Hund: 2 elektron di 2p menempati orbital berbeda (m = −1 dan m = 0) dengan spin sejajar (+½)."},{z:7,sym:"N",cfg:"1s² 2s² 2p³",last:"2p³",n:2,l:1,m:"+1",s:"+½",sub:"2p",boxes:[["↑"],["↑"],["↑"]],note:"Subkulit 2p setengah penuh (3 elektron tak berpasangan) — relatif stabil."},{z:8,sym:"O",cfg:"1s² 2s² 2p⁴",last:"2p⁴",n:2,l:1,m:"−1",s:"−½",sub:"2p",boxes:[["↑","↓"],["↑"],["↑"]],note:"Elektron ke-4 mulai berpasangan di orbital m = −1 dengan spin berlawanan (−½)."},{z:24,sym:"Cr",cfg:"[Ar] 4s¹ 3d⁵",last:"3d⁵",n:3,l:2,m:"+2",s:"+½",sub:"3d",boxes:[["↑"],["↑"],["↑"],["↑"],["↑"]],note:"Pengecualian kestabilan setengah penuh: [Ar] 4s¹ 3d⁵ (bukan 4s² 3d⁴)."},{z:26,sym:"Fe",cfg:"[Ar] 4s² 3d⁶",last:"3d⁶",n:3,l:2,m:"−2",s:"−½",sub:"3d",boxes:[["↑","↓"],["↑"],["↑"],["↑"],["↑"]],note:"4 elektron tak berpasangan di subkulit 3d menyebabkan Fe bersifat feromagnetik."},{z:29,sym:"Cu",cfg:"[Ar] 4s¹ 3d¹⁰",last:"3d¹⁰",n:3,l:2,m:"+2",s:"−½",sub:"3d",boxes:[["↑","↓"],["↑","↓"],["↑","↓"],["↑","↓"],["↑","↓"]],note:"Pengecualian kestabilan penuh: [Ar] 4s¹ 3d¹⁰ (bukan 4s² 3d⁹)."}];let t=e[0];const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=s=>`
    <div class="rounded-lg border border-hairline bg-surface p-2">
      <div class="text-[10px] font-mono text-muted mb-1 text-center">Bentuk 3D Orbital Subkulit (s, p, d)</div>
      <svg viewBox="0 0 320 76" class="w-full h-auto" role="img" aria-label="Bentuk orbital s bola, p balon terpilin, d empat cuping">
        <!-- Orbital s (l=0) -->
        <g opacity="${s===0?1:.45}">
          <rect x="6" y="4" width="94" height="68" rx="8" fill="${s===0?"#ECFDF5":"none"}" stroke="${s===0?"#0F5C59":"#CBD5E1"}" stroke-width="${s===0?1.8:1}"/>
          <circle cx="53" cy="34" r="16" fill="#0F5C59" opacity="0.28" stroke="#0F5C59" stroke-width="1.6"/>
          <circle cx="53" cy="34" r="2.2" fill="#0F5C59"/>
          <text x="53" y="64" text-anchor="middle" font-size="8.5" font-family="ui-monospace, monospace" font-weight="700" fill="#0F5C59">s (l=0) · Bola</text>
        </g>
        <!-- Orbital p (l=1) -->
        <g opacity="${s===1?1:.45}">
          <rect x="113" y="4" width="94" height="68" rx="8" fill="${s===1?"#ECFDF5":"none"}" stroke="${s===1?"#0F5C59":"#CBD5E1"}" stroke-width="${s===1?1.8:1}"/>
          <ellipse cx="146" cy="34" rx="14" ry="9" fill="#0284C7" opacity="0.35" stroke="#0369A1" stroke-width="1.4"/>
          <ellipse cx="174" cy="34" rx="14" ry="9" fill="#B45309" opacity="0.35" stroke="#92400E" stroke-width="1.4"/>
          <circle cx="160" cy="34" r="2.2" fill="#0F172A"/>
          <text x="160" y="64" text-anchor="middle" font-size="8.5" font-family="ui-monospace, monospace" font-weight="700" fill="#0369A1">p (l=1) · 2 Cuping</text>
        </g>
        <!-- Orbital d (l=2) -->
        <g opacity="${s===2?1:.45}">
          <rect x="220" y="4" width="94" height="68" rx="8" fill="${s===2?"#ECFDF5":"none"}" stroke="${s===2?"#0F5C59":"#CBD5E1"}" stroke-width="${s===2?1.8:1}"/>
          <ellipse cx="256" cy="24" rx="9" ry="12" transform="rotate(-40 256 24)" fill="#7C3AED" opacity="0.32" stroke="#5B21B6" stroke-width="1.3"/>
          <ellipse cx="278" cy="44" rx="9" ry="12" transform="rotate(-40 278 44)" fill="#7C3AED" opacity="0.32" stroke="#5B21B6" stroke-width="1.3"/>
          <ellipse cx="278" cy="24" rx="9" ry="12" transform="rotate(40 278 24)" fill="#B45309" opacity="0.32" stroke="#92400E" stroke-width="1.3"/>
          <ellipse cx="256" cy="44" rx="9" ry="12" transform="rotate(40 256 44)" fill="#B45309" opacity="0.32" stroke="#92400E" stroke-width="1.3"/>
          <circle cx="267" cy="34" r="2.2" fill="#0F172A"/>
          <text x="267" y="64" text-anchor="middle" font-size="8.5" font-family="ui-monospace, monospace" font-weight="700" fill="#5B21B6">d (l=2) · 4 Cuping</text>
        </g>
      </svg>
    </div>`,d=()=>{const s=t.sub==="3d"?5:3,i=s===5?["−2","−1","0","+1","+2"]:["−1","0","+1"],l=Array.from({length:s},(p,c)=>{const m=(t.boxes[c]||[]).join(""),x=i[c]===t.m;return`
        <div class="flex flex-col items-center gap-1">
          <div class="w-11 h-10 rounded-lg border ${x?"border-amberlab bg-amberlab/10":"border-accent/50 bg-surface"} flex items-center justify-center font-mono text-sm font-bold text-ink">${L(m)}</div>
          <span class="font-mono text-[10px] ${x?"text-amberlab font-bold":"text-muted"}">m=${i[c]}</span>
        </div>`}).join("");n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Diagram Orbital &amp; Bilangan Kuantum Elektron Terakhir</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map(p=>`<button type="button" data-z="${p.z}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${p.z===t.z?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${p.z} ${p.sym}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-3">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div class="font-mono text-sm font-bold text-ink">${t.z}${t.sym}: ${L(t.cfg)}</div>
          <div class="font-mono text-[11px] text-accent">Elektron terakhir: ${L(t.last)}</div>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-mono text-xs font-semibold text-muted mr-1">${L(t.sub)}</span>
          ${l}
        </div>
        <div class="grid grid-cols-4 gap-2 text-center font-mono text-xs">
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">n (kulit)</div><div class="font-bold text-accent">${t.n}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">l (subkulit)</div><div class="font-bold text-ink">${t.l}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">m (orbital)</div><div class="font-bold text-amberlab">${L(t.m)}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-1.5"><div class="text-[10px] text-muted">s (spin)</div><div class="font-bold text-ink">${L(t.s)}</div></div>
        </div>
        ${o(t.l)}
        <p class="text-[11px] text-muted leading-relaxed">${L(t.note)}</p>
      </div>
    `},r=s=>{var p;const i=(p=s.target)==null?void 0:p.closest("button[data-z]");if(!(i!=null&&i.dataset.z))return;const l=e.find(c=>c.z===Number(i.dataset.z));l&&(t=l,d())};return n.addEventListener("click",r),d(),()=>n.removeEventListener("click",r)}function Ha(a){const e=[{id:"radius",label:"Jari-jari Atom",unit:"pm",vals:[186,160,143,117,110,104,99],desc:"Menurun ke kanan: jumlah kulit tetap (3 kulit), tetapi muatan inti efektif meningkat sehingga kulit elektron ditarik makin rapat."},{id:"ie",label:"Energi Ionisasi 1",unit:"kJ/mol",vals:[496,738,578,787,1012,1e3,1251],desc:"Cenderung naik ke kanan (perhatikan anomali kecil Mg→Al dan P→S karena kestabilan subkulit)."},{id:"en",label:"Keelektronegatifan",unit:"Skala Relatif",vals:[.93,1.31,1.61,1.9,2.19,2.58,3.16],desc:"Meningkat tajam dari logam alkali Na menuju halogen Cl (kecenderungan menarik elektron ikatan)."}],t=["Na","Mg","Al","Si","P","S","Cl"],n=["#0F5C59","#0E7490","#2563EB","#4F46E5","#7C3AED","#B45309","#DC2626"];let o=e[0];const d=document.createElement("div");d.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(d);const r=()=>{const i=Math.max(...o.vals),l=o.id==="radius"?`<svg viewBox="0 0 364 90" class="w-full h-auto" role="img" aria-label="Perbandingan ukuran jari-jari atom Periode 3">
            ${t.map((p,c)=>{const m=28+c*51,x=Math.max(10,Math.round(o.vals[c]/i*23));return`
                <circle cx="${m}" cy="38" r="${x}" fill="${n[c]}" opacity="0.22" stroke="${n[c]}" stroke-width="1.8"/>
                <circle cx="${m}" cy="38" r="2.2" fill="${n[c]}"/>
                <text x="${m}" y="41" text-anchor="middle" font-size="8.5" font-weight="700" font-family="ui-monospace, monospace" fill="#0F172A">${p}</text>
                <text x="${m}" y="76" text-anchor="middle" font-size="8" font-family="ui-monospace, monospace" fill="#475569">${o.vals[c]} pm</text>`}).join("")}
          </svg>`:`<div class="flex items-end gap-1.5">${t.map((p,c)=>{const m=Math.max(12,Math.round(o.vals[c]/i*100));return`
              <div class="flex flex-col items-center gap-1 flex-1 min-w-0">
                <span class="font-mono text-[10px] text-ink font-semibold">${o.vals[c]}</span>
                <div class="w-full h-24 rounded-t-lg bg-subtle flex items-end overflow-hidden">
                  <div class="w-full rounded-t-lg transition-all" style="height:${m}%;background:${n[c]}"></div>
                </div>
                <span class="font-mono text-xs font-bold text-ink">${p}</span>
              </div>`}).join("")}</div>`;d.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Visualisasi Tren Keperiodikan Periode 3 (Na → Cl)</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map(p=>`<button type="button" data-prop="${p.id}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${p.id===o.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${L(p.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5">
        <div class="text-[10px] font-mono text-muted">Satuan: ${L(o.unit)}</div>
        ${l}
        <p class="text-[11px] text-muted leading-relaxed">${L(o.desc)}</p>
      </div>
    `},s=i=>{var c;const l=(c=i.target)==null?void 0:c.closest("button[data-prop]");if(!(l!=null&&l.dataset.prop))return;const p=e.find(m=>m.id===l.dataset.prop);p&&(o=p,r())};return d.addEventListener("click",s),r(),()=>d.removeEventListener("click",s)}function Na(a){const e=[{formula:"Na₂O",el:"Na",sifat:"Basa kuat",ikatan:"Ionik",ph:"13",color:"#0F5C59",liq:"#93C5FD",note:"Bereaksi cepat dengan air membentuk NaOH."},{formula:"MgO",el:"Mg",sifat:"Basa lemah",ikatan:"Ionik",ph:"9",color:"#1A7A75",liq:"#BFDBFE",note:"Sukar larut; dipakai sebagai antasida ringan."},{formula:"Al₂O₃",el:"Al",sifat:"Amfoter",ikatan:"Ionik-kovalen",ph:"7",color:"#64748B",liq:"#A7F3D0",note:"Bereaksi dengan asam (HCl) maupun basa kuat (NaOH)."},{formula:"SiO₂",el:"Si",sifat:"Asam sangat lemah",ikatan:"Kovalen raksasa",ph:"7",color:"#78716C",liq:"#D1FAE5",note:"Tidak larut dalam air; bereaksi dengan NaOH pekat panas."},{formula:"P₄O₁₀",el:"P",sifat:"Asam lemah–sedang",ikatan:"Kovalen",ph:"2",color:"#D97706",liq:"#FDE68A",note:"Dengan air membentuk H₃PO₄."},{formula:"SO₃",el:"S",sifat:"Asam kuat",ikatan:"Kovalen",ph:"1",color:"#B45309",liq:"#FCA5A5",note:"Dengan air membentuk H₂SO₄ (hujan asam)."},{formula:"Cl₂O₇",el:"Cl",sifat:"Asam sangat kuat",ikatan:"Kovalen",ph:"0,5",color:"#991B1B",liq:"#F87171",note:"Dengan air membentuk HClO₄ (asam perklorat)."}],t=[{ion:"Li⁺",el:"Litium",color:"#DC2626",glow:"#FCA5A5",label:"Merah tua"},{ion:"Na⁺",el:"Natrium",color:"#EAB308",glow:"#FEF08A",label:"Kuning"},{ion:"K⁺",el:"Kalium",color:"#9333EA",glow:"#DDD6FE",label:"Ungu (lilac)"},{ion:"Ca²⁺",el:"Kalsium",color:"#EA580C",glow:"#FDBA74",label:"Merah bata"},{ion:"Ba²⁺",el:"Barium",color:"#65A30D",glow:"#D9F99D",label:"Hijau kuning"},{ion:"Cu²⁺",el:"Tembaga",color:"#0891B2",glow:"#A5F3FC",label:"Biru hijau"}];let n="oxides",o=2;const d=document.createElement("div");d.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(d);const r=()=>{const i=e[o],l=Number(i.ph.replace(",","."))<6?"#EF4444":Number(i.ph.replace(",","."))>8?"#2563EB":"#10B981",p=n==="oxides"?`
          <div class="flex flex-wrap gap-1.5">
            ${e.map((c,m)=>`<button type="button" data-ox="${m}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${m===o?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${L(c.formula)}</button>`).join("")}
          </div>
          <div class="rounded-xl border border-hairline bg-canvas p-3 grid sm:grid-cols-[110px_1fr] gap-3 items-center">
            <svg viewBox="0 0 96 106" class="w-24 mx-auto" role="img" aria-label="Tabung uji indikator ${L(i.formula)}">
              <path d="M28,16 L28,84 Q28,96 48,96 Q68,96 68,84 L68,16" fill="#F8FAFC" stroke="#475569" stroke-width="2"/>
              <path d="M29,48 L67,48 L67,83 Q67,95 48,95 Q29,95 29,83 Z" fill="${i.liq}" opacity="0.88"/>
              <rect x="44" y="10" width="8" height="62" rx="2" fill="${l}" stroke="#1E293B" stroke-width="0.9"/>
              <text x="48" y="84" text-anchor="middle" font-size="8.5" font-weight="700" font-family="ui-monospace, monospace" fill="#0F172A">pH ~${L(i.ph)}</text>
            </svg>
            <div class="space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="font-mono text-xl font-bold text-ink">${L(i.formula)}</div>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold text-white" style="background:${i.color}">${L(i.sifat)}</span>
              </div>
              <div class="grid sm:grid-cols-2 gap-2 text-xs font-mono">
                <div class="rounded-lg border border-hairline bg-surface p-2"><span class="text-muted">Ikatan:</span> <strong>${L(i.ikatan)}</strong></div>
                <div class="rounded-lg border border-hairline bg-surface p-2"><span class="text-muted">Perkiraan pH:</span> <strong>~${L(i.ph)}</strong></div>
              </div>
              <p class="text-[11px] text-muted leading-relaxed">${L(i.note)}</p>
            </div>
          </div>`:`
          <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">
              ${t.map(c=>`
                <div class="rounded-lg border border-hairline bg-slate-900 p-2 flex flex-col items-center text-center">
                  <svg viewBox="0 0 44 58" class="w-11 h-14" role="img" aria-label="Warna nyala api ${L(c.el)} ${L(c.label)}">
                    <path d="M22,6 C34,20 38,32 32,42 C28,48 16,48 12,42 C6,32 10,20 22,6 Z" fill="${c.color}" opacity="0.92"/>
                    <path d="M22,18 C28,26 30,34 26,41 C24,44 20,44 18,41 C14,34 16,26 22,18 Z" fill="${c.glow}"/>
                    <rect x="19" y="47" width="6" height="9" rx="1" fill="#64748B"/>
                  </svg>
                  <div class="font-mono text-[11px] font-bold text-white">${L(c.ion)}</div>
                  <div class="text-[9.5px] text-slate-300 leading-tight">${L(c.label)}</div>
                </div>`).join("")}
            </div>
            <p class="text-[11px] text-muted">Setiap kation logam memancarkan warna nyala khas saat elektron tereksitasi kembali ke tingkat energi lebih rendah.</p>
          </div>`;d.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Oksida Periode 3 &amp; 6 Warna Uji Nyala Api</div>
        <div class="flex gap-1">
          <button type="button" data-tab="oxides" class="px-2 py-1 rounded-lg border text-[10.5px] cursor-pointer ${n==="oxides"?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">Oksida Periode 3</button>
          <button type="button" data-tab="flame" class="px-2 py-1 rounded-lg border text-[10.5px] cursor-pointer ${n==="flame"?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">Uji Nyala Api</button>
        </div>
      </div>
      ${p}
    `},s=i=>{const l=i.target,p=l==null?void 0:l.closest("button[data-tab]");if((p==null?void 0:p.dataset.tab)==="oxides"||(p==null?void 0:p.dataset.tab)==="flame"){n=p.dataset.tab,r();return}const c=l==null?void 0:l.closest("button[data-ox]");(c==null?void 0:c.dataset.ox)!==void 0&&(o=Number(c.dataset.ox),r())};return d.addEventListener("click",s),r(),()=>d.removeEventListener("click",s)}function ja(a){const e=[{id:"dalton",year:"1803",name:"Dalton",fullName:"John Dalton (1803)",subtitle:"Model Bola Pejal",experiment:"Pengamatan hukum kekekalan massa dan perbandingan tetap dalam reaksi kimia.",idea:"Atom adalah bola pejal sangat kecil yang homogen dan tidak dapat dibagi atau diciptakan kembali.",strength:"Mampu menjelaskan hukum dasar kimia (kekekalan massa dan perbandingan tetap) secara sistematis.",limitation:"Tidak menjelaskan sifat kelistrikan materi, struktur internal atom, maupun keberadaan partikel subatom."},{id:"thomson",year:"1897",name:"Thomson",fullName:"J.J. Thomson (1897)",subtitle:"Model Roti Kismis",experiment:"Percobaan tabung sinar katoda yang menunjukkan berkas bermuatan negatif (elektron).",idea:"Atom merupakan bola bermuatan positif merata dengan elektron bermuatan negatif tersebar di dalamnya.",strength:"Membuktikan bahwa atom bukanlah bagian terkecil tak terbagi karena mengandung elektron (e⁻).",limitation:"Tidak dapat menjelaskan hasil percobaan hamburan sinar alfa pada lempeng emas Rutherford."},{id:"rutherford",year:"1911",name:"Rutherford",fullName:"Ernest Rutherford (1911)",subtitle:"Model Inti Atom",experiment:"Penembakan lempeng emas tipis dengan partikel alfa (α / He²⁺) bermuatan positif.",idea:"Sebagian besar volume atom adalah ruang hampa; muatan positif dan hampir seluruh massa terpusat di inti kecil.",strength:"Menjelaskan mengapa mayoritas sinar α tembus lurus sementara sebagian kecil berbelok atau memantul.",limitation:"Tidak menjelaskan mengapa elektron yang mengorbit inti tidak kehilangan energi lalu jatuh ke inti."},{id:"bohr",year:"1913",name:"Bohr",fullName:"Niels Bohr (1913)",subtitle:"Model Kulit Energi",experiment:"Analisis spektrum garis emisi cahaya atom hidrogen.",idea:"Elektron mengelilingi inti pada lintasan tetap (kulit K, L, M) bertingkat energi tertentu tanpa memancarkan energi.",strength:"Berhasil menjelaskan kestabilan atom hidrogen dan asal-usul warna nyala/spektrum garis khas unsur.",limitation:"Hanya akurat untuk atom berelektron tunggal (H) dan belum menjelaskan sifat gelombang elektron."},{id:"quantum",year:"1926",name:"Kuantum",fullName:"Mekanika Kuantum (1926)",subtitle:"Model Awan Orbital",experiment:"Teori gelombang-partikel de Broglie, ketidakpastian Heisenberg, dan persamaan Schrödinger.",idea:"Posisi pasti elektron tidak dapat ditentukan; yang diketahui adalah orbital, yakni daerah kebolehjadian menemukan elektron.",strength:"Model paling akurat untuk menjelaskan sifat, ikatan, dan struktur atom berelektron banyak.",limitation:"Memerlukan matematika lanjut untuk menghitung bentuk dan energi orbital secara rinci."}];let t=0,n=!1,o=!1,d=null;const r=document.createElement("div");r.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(r);const s=p=>{if(p==="dalton")return`
        <svg viewBox="0 0 280 170" class="w-full h-auto rounded-lg border border-hairline bg-canvas" role="img" aria-label="Model atom Dalton berupa bola pejal homogen">
          <defs>
            <radialGradient id="pk-dalton-grad" cx="38%" cy="34%" r="65%">
              <stop offset="0%" stop-color="#38B2AC"/>
              <stop offset="60%" stop-color="#0F5C59"/>
              <stop offset="100%" stop-color="#083B39"/>
            </radialGradient>
          </defs>
          <g class="pk-bob">
            <circle cx="140" cy="78" r="46" fill="url(#pk-dalton-grad)" stroke="#083B39" stroke-width="1.5"/>
            <ellipse cx="124" cy="60" rx="14" ry="8" fill="#FFFFFF" opacity="0.22" transform="rotate(-24 124 60)"/>
          </g>
          <text x="140" y="144" text-anchor="middle" font-size="9.5" font-weight="700" font-family="ui-monospace, monospace" fill="#334155">Atom pejal tak terbagi</text>
          <text x="140" y="158" text-anchor="middle" font-size="8" font-family="ui-monospace, monospace" fill="#64748B">Tidak ada muatan atau inti internal</text>
        </svg>`;if(p==="thomson")return`
        <svg viewBox="0 0 280 170" class="w-full h-auto rounded-lg border border-hairline bg-canvas" role="img" aria-label="Model atom Thomson bola bermuatan positif dengan elektron tersebar">
          <circle cx="140" cy="78" r="48" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
          <text x="140" y="38" text-anchor="middle" font-size="8.5" font-weight="700" font-family="ui-monospace, monospace" fill="#B45309">Bola bermuatan positif (+)</text>
          <text x="102" y="75" font-size="11" font-weight="700" fill="#D97706" opacity="0.55">+</text>
          <text x="146" y="68" font-size="11" font-weight="700" fill="#D97706" opacity="0.55">+</text>
          <text x="122" y="114" font-size="11" font-weight="700" fill="#D97706" opacity="0.55">+</text>
          <text x="164" y="102" font-size="11" font-weight="700" fill="#D97706" opacity="0.55">+</text>
          ${[[114,58],[158,52],[134,82],[168,86],[110,96],[148,108],[126,48],[174,68]].map(([x,u],f)=>`
            <g class="pk-vibrate" style="animation-delay:${(f*.14).toFixed(2)}s">
              <circle cx="${x}" cy="${u}" r="7.5" fill="#0F5C59" stroke="#FFFFFF" stroke-width="1.2"/>
              <text x="${x}" y="${u+3}" text-anchor="middle" font-size="7.5" font-weight="700" font-family="ui-monospace, monospace" fill="#FFFFFF">e⁻</text>
            </g>`).join("")}
          <text x="140" y="146" text-anchor="middle" font-size="9" font-weight="700" font-family="ui-monospace, monospace" fill="#334155">Elektron tersebar merata ("roti kismis")</text>
          <text x="140" y="160" text-anchor="middle" font-size="8" font-family="ui-monospace, monospace" fill="#64748B">Total muatan (+) = Total muatan (−)</text>
        </svg>`;if(p==="rutherford")return`
        <svg viewBox="0 0 280 170" class="w-full h-auto rounded-lg border border-hairline bg-canvas" role="img" aria-label="Percobaan lempeng emas Rutherford dengan sinar alfa menembus, berbelok, dan memantul">
          <!-- Gold foil / atomic empty space -->
          <circle cx="144" cy="78" r="52" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="144" y="19" text-anchor="middle" font-size="8" font-weight="600" font-family="ui-monospace, monospace" fill="#475569">Ruang hampa sangat luas</text>
          <!-- Static trajectory guides -->
          <line x1="28" y1="46" x2="252" y2="46" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3"/>
          <line x1="28" y1="110" x2="252" y2="110" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3"/>
          <path d="M 28 63 L 132 63 Q 146 63 246 28" fill="none" stroke="#D97706" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>
          <path d="M 28 80 L 122 80 L 28 96" fill="none" stroke="#DC2626" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>
          <!-- Moving alpha particles -->
          <g class="pk-alpha-pass">
            <circle cx="30" cy="46" r="4.8" fill="#0F5C59" stroke="#FFFFFF" stroke-width="1"/>
            <text x="30" y="48.5" text-anchor="middle" font-size="6" font-weight="700" fill="#FFFFFF">α</text>
          </g>
          <g class="pk-alpha-pass" style="animation-delay:1.1s">
            <circle cx="30" cy="110" r="4.8" fill="#0F5C59" stroke="#FFFFFF" stroke-width="1"/>
            <text x="30" y="112.5" text-anchor="middle" font-size="6" font-weight="700" fill="#FFFFFF">α</text>
          </g>
          <g class="pk-alpha-deflect" style="animation-delay:0.4s">
            <circle cx="30" cy="63" r="4.8" fill="#D97706" stroke="#FFFFFF" stroke-width="1"/>
            <text x="30" y="65.5" text-anchor="middle" font-size="6" font-weight="700" fill="#FFFFFF">α</text>
          </g>
          <g class="pk-alpha-bounce" style="animation-delay:0.9s">
            <circle cx="30" cy="80" r="4.8" fill="#DC2626" stroke="#FFFFFF" stroke-width="1"/>
            <text x="30" y="82.5" text-anchor="middle" font-size="6" font-weight="700" fill="#FFFFFF">α</text>
          </g>
          <!-- Nucleus -->
          <g class="pk-vibrate">
            <circle cx="144" cy="78" r="10.5" fill="#DC2626" stroke="#991B1B" stroke-width="1.3"/>
            <text x="144" y="81" text-anchor="middle" font-size="8.5" font-weight="700" font-family="ui-monospace, monospace" fill="#FFFFFF">inti+</text>
          </g>
          <text x="140" y="146" text-anchor="middle" font-size="8.5" font-weight="700" font-family="ui-monospace, monospace" fill="#334155">Mayoritas α tembus · sebagian belok · 1 pantul</text>
          <text x="140" y="160" text-anchor="middle" font-size="7.8" font-family="ui-monospace, monospace" fill="#64748B">Sumber sinar α (He²⁺) di kiri → menuju atom emas</text>
        </svg>`;if(p==="bohr"){const m=o?52:34,x=o?`<g class="pk-photon">
             <path d="M 192 50 Q 200 40 208 50 T 224 50 T 240 50" fill="none" stroke="#D97706" stroke-width="2.2"/>
             <text x="216" y="37" text-anchor="middle" font-size="8" font-weight="700" font-family="ui-monospace, monospace" fill="#B45309">cahaya</text>
           </g>`:"";return`
        <svg viewBox="0 0 280 170" class="w-full h-auto rounded-lg border border-hairline bg-canvas" role="img" aria-label="Model atom Bohr dengan lintasan kulit K dan L serta perpindahan elektron">
          <!-- Shells -->
          <circle cx="140" cy="78" r="34" fill="none" stroke="#0F5C59" stroke-width="1.3" stroke-dasharray="3 2"/>
          <circle cx="140" cy="78" r="52" fill="none" stroke="#0284C7" stroke-width="1.3"/>
          <text x="140" y="40" text-anchor="middle" font-size="7.5" font-weight="700" font-family="ui-monospace, monospace" fill="#0F5C59">K (n=1)</text>
          <text x="140" y="22" text-anchor="middle" font-size="7.5" font-weight="700" font-family="ui-monospace, monospace" fill="#0369A1">L (n=2)</text>
          <!-- Orbiting electrons -->
          <g class="pk-orbit" style="transform-origin:140px 78px;animation-duration:7s">
            <circle cx="${140+m}" cy="78" r="5.5" fill="${o?"#D97706":"#0F5C59"}" stroke="#FFFFFF" stroke-width="1"/>
            <text x="${140+m}" y="80.5" text-anchor="middle" font-size="6" font-weight="700" fill="#FFFFFF">e⁻</text>
          </g>
          <g class="pk-orbit-rev" style="transform-origin:140px 78px;animation-duration:12s">
            <circle cx="140" cy="130" r="5.5" fill="#0284C7" stroke="#FFFFFF" stroke-width="1"/>
            <text x="140" y="132.5" text-anchor="middle" font-size="6" font-weight="700" fill="#FFFFFF">e⁻</text>
          </g>
          ${x}
          <!-- Nucleus -->
          <circle cx="140" cy="78" r="11" fill="#DC2626" stroke="#991B1B" stroke-width="1.2"/>
          <text x="140" y="81" text-anchor="middle" font-size="8.5" font-weight="700" font-family="ui-monospace, monospace" fill="#FFFFFF">inti+</text>
          <text x="140" y="149" text-anchor="middle" font-size="8.5" font-weight="700" font-family="ui-monospace, monospace" fill="#334155">Elektron berada pada kulit energi tertentu</text>
          <text x="140" y="162" text-anchor="middle" font-size="7.8" font-family="ui-monospace, monospace" fill="#64748B">Pindah turun kulit → memancarkan warna cahaya khas</text>
        </svg>`}const c=[];for(let m=0;m<64;m++){const x=m*2.39996,u=m<20?12+m%7*2.8:26+m*11%30,f=140+u*Math.cos(x),b=78+u*.88*Math.sin(x),h=u<24?.78:u<40?.45:.25;c.push([f,b,h,u<28?"#0F5C59":"#4F46E5"])}return`
      <svg viewBox="0 0 280 170" class="w-full h-auto rounded-lg border border-hairline bg-canvas" role="img" aria-label="Model atom mekanika kuantum berupa awan kebolehjadian elektron mengelilingi inti">
        <g class="pk-cloud-pulse">
          <ellipse cx="140" cy="78" rx="56" ry="48" fill="#4F46E5" opacity="0.08"/>
          <ellipse cx="140" cy="78" rx="38" ry="33" fill="#0F5C59" opacity="0.14"/>
          <ellipse cx="140" cy="78" rx="22" ry="19" fill="#0F5C59" opacity="0.22"/>
        </g>
        ${c.map(([m,x,u,f])=>`<circle cx="${m.toFixed(1)}" cy="${x.toFixed(1)}" r="2.1" fill="${f}" opacity="${u}"/>`).join("")}
        <circle cx="140" cy="78" r="6.5" fill="#DC2626" stroke="#991B1B" stroke-width="1"/>
        <text x="140" y="80.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#FFFFFF">+</text>
        <text x="140" y="146" text-anchor="middle" font-size="8.5" font-weight="700" font-family="ui-monospace, monospace" fill="#334155">Awan orbital (bukan garis orbit kaku)</text>
        <text x="140" y="160" text-anchor="middle" font-size="7.8" font-family="ui-monospace, monospace" fill="#64748B">Makin rapat titik = peluang menemukan e⁻ makin besar</text>
      </svg>`},i=()=>{const p=e[t];r.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Simulasi Interaktif · Evolusi 5 Model Atom</div>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">${n?"Putar Animasi":"Jeda Animasi"}</button>
      </div>
      <div class="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih era model atom">
        ${e.map((c,m)=>`
          <button type="button" data-model-idx="${m}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${m===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:text-ink"}">${L(c.name)} (${L(c.year)})</button>`).join("")}
      </div>
      <div class="grid sm:grid-cols-[270px_1fr] gap-3 items-start ${n?"pk-anim-paused":""}">
        <div class="space-y-2">
          ${s(p.id)}
          ${p.id==="bohr"?'<button type="button" data-action="excite-bohr" class="w-full px-2.5 py-1.5 rounded-lg border border-amberlab/50 bg-canvas text-amberlab text-[11px] font-semibold hover:bg-subtle cursor-pointer">Picu Perpindahan Elektron (Eksitasi &amp; Cahaya)</button>':""}
        </div>
        <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 text-[11.5px]">
          <div class="flex flex-wrap items-baseline justify-between gap-1 border-b border-hairline pb-1.5">
            <div class="font-semibold text-sm text-ink">${L(p.fullName)}</div>
            <span class="font-mono text-[10.5px] text-accent">${L(p.subtitle)}</span>
          </div>
          <div><span class="font-semibold text-ink">Dasar Eksperimen:</span> <span class="text-muted">${L(p.experiment)}</span></div>
          <div><span class="font-semibold text-ink">Gagasan Utama:</span> <span class="text-muted">${L(p.idea)}</span></div>
          <div class="rounded-lg border border-hairline bg-surface px-2.5 py-1.5"><span class="font-semibold text-accent">Keunggulan:</span> <span class="text-ink">${L(p.strength)}</span></div>
          <div class="rounded-lg border border-hairline bg-surface px-2.5 py-1.5"><span class="font-semibold text-amberlab">Kelemahan:</span> <span class="text-ink">${L(p.limitation)}</span></div>
        </div>
      </div>
      <div class="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-muted pt-0.5">
        <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#DC2626"></span>Inti Atom (+)</span>
        <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#0F5C59"></span>Elektron (e⁻) / Sinar α Lurus</span>
        <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#D97706"></span>Muatan Positif Thomson / Pembelokan</span>
        <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#4F46E5"></span>Awan Kebolehjadian Orbital</span>
      </div>
    `},l=p=>{const c=p.target;if(c!=null&&c.closest('button[data-action="toggle-anim"]')){n=!n,i();return}if(c!=null&&c.closest('button[data-action="excite-bohr"]')){o=!0,i(),d&&clearTimeout(d),d=setTimeout(()=>{o=!1,i()},1250);return}const m=c==null?void 0:c.closest("button[data-model-idx]");(m==null?void 0:m.dataset.modelIdx)!==void 0&&(t=Number(m.dataset.modelIdx),o=!1,i())};return r.addEventListener("click",l),i(),()=>{d&&clearTimeout(d),r.removeEventListener("click",l)}}function Ta(a){const e=[{id:"lavoisier",year:"1789",name:"Lavoisier",fullName:"Antoine Lavoisier (1789)",basis:"Sifat umum zat sederhana (logam, nonlogam, gas, tanah)",summary:"Mengelompokkan 33 zat sederhana ke dalam 4 kategori besar.",strength:"Langkah awal klasifikasi ilmiah unsur berdasarkan sifat.",limitation:"Masih terlalu umum dan sempat memasukkan cahaya serta kalor sebagai unsur."},{id:"dobereiner",year:"1829",name:"Dobereiner",fullName:"Triade Dobereiner (1829)",basis:"Kemiripan sifat dalam kelompok 3 unsur & kenaikan Ar",summary:"Massa atom unsur tengah (Na = 23) mendekati rata-rata unsur pertama dan ketiga: (7 + 39) / 2 = 23.",strength:"Menemukan keterkaitan numerik pertama antara massa atom dan sifat kimia.",limitation:"Tidak semua unsur yang mirip sifatnya dapat dibentuk menjadi kelompok tiga (triade)."},{id:"newlands",year:"1864",name:"Newlands",fullName:"Hukum Oktaf Newlands (1864)",basis:"Kenaikan massa atom relatif (kelipatan 7 nada)",summary:"Sifat unsur berulang setiap unsur ke-8 seperti tangga nada musik (do–re–mi–fa–sol–la–si–do').",strength:"Memperkenalkan gagasan pengulangan sifat berkala (periodisitas).",limitation:"Hanya akurat untuk unsur ringan hingga Kalsium (Ca); setelah itu pola menjadi kacau."},{id:"mendeleev",year:"1869",name:"Mendeleev",fullName:"Mendeleev & Lothar Meyer (1869)",basis:"Kenaikan massa atom relatif (Ar) & kemiripan valensi/sifat",summary:"Menyusun baris (periode) dan kolom (golongan) serta berani mengosongkan kotak bagi unsur yang belum ditemukan.",strength:"Ramalan unsur baru (Eka-boron → Sc, Eka-aluminium → Ga, Eka-silikon → Ge) terbukti tepat.",limitation:"Menyisakan anomali pasangan massa atom terbalik seperti Ar–K, Co–Ni, dan Te–I."},{id:"moseley",year:"1913",name:"Moseley",fullName:"Henry Moseley (1913)",basis:"Kenaikan nomor atom (jumlah proton Z)",summary:"Eksperimen spektrum sinar-X membuktikan sifat periodik adalah fungsi nomor atom Z, bukan massa atom Ar.",strength:"Menuntaskan seluruh anomali urutan (Ar sebelum K dan Te sebelum I) secara pasti.",limitation:"Belum menjelaskan mengapa sifat unsur berulang secara periodik; penjelasan lengkapnya baru diperoleh dari konfigurasi elektron."}];let t=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=s=>{if(s==="lavoisier")return`
        <svg viewBox="0 0 280 154" class="w-full h-auto rounded-lg border border-hairline bg-canvas" role="img" aria-label="Empat kelompok zat sederhana menurut Lavoisier 1789">
          ${[{x:10,y:18,w:122,h:52,title:"Gas",items:"O₂ · N₂ · H₂",note:"(+ cahaya, kalor)*",fill:"#EFF6FF",stroke:"#2563EB"},{x:148,y:18,w:122,h:52,title:"Nonlogam",items:"S · P · C · Cl",note:"Umumnya rapuh",fill:"#FEF3C7",stroke:"#D97706"},{x:10,y:82,w:122,h:52,title:"Logam",items:"Fe · Cu · Au · Ag",note:"Mengilap & konduktor",fill:"#ECFDF5",stroke:"#0F5C59"},{x:148,y:82,w:122,h:52,title:"Tanah (Oksida)",items:"CaO · MgO · SiO₂",note:"Sebenarnya senyawa",fill:"#F1F5F9",stroke:"#475569"}].map(l=>`
            <rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="7" fill="${l.fill}" stroke="${l.stroke}" stroke-width="1.3"/>
            <text x="${l.x+8}" y="${l.y+17}" font-size="9" font-weight="700" font-family="ui-monospace, monospace" fill="${l.stroke}">${l.title}</text>
            <text x="${l.x+8}" y="${l.y+32}" font-size="9.5" font-weight="700" fill="#0F172A">${l.items}</text>
            <text x="${l.x+8}" y="${l.y+44}" font-size="7.2" fill="#475569">${l.note}</text>`).join("")}
          <text x="140" y="147" text-anchor="middle" font-size="7.5" font-family="ui-monospace, monospace" fill="#64748B">*Cahaya &amp; kalor kelak terbukti bukan materi/unsur</text>
        </svg>`;if(s==="dobereiner")return`
        <svg viewBox="0 0 280 154" class="w-full h-auto rounded-lg border border-hairline bg-canvas" role="img" aria-label="Ilustrasi neraca rata-rata Triade Dobereiner Li, Na, K">
          <!-- Balance bar -->
          <line x1="56" y1="88" x2="224" y2="88" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <polygon points="140,88 128,112 152,112" fill="#0F5C59"/>
          <!-- Three element cards -->
          <rect x="28" y="34" width="56" height="46" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>
          <text x="56" y="55" text-anchor="middle" font-size="14" font-weight="700" font-family="ui-monospace, monospace" fill="#1D4ED8">Li</text>
          <text x="56" y="71" text-anchor="middle" font-size="8.5" font-family="ui-monospace, monospace" fill="#334155">Ar = 7</text>

          <rect x="112" y="24" width="56" height="54" rx="8" fill="#ECFDF5" stroke="#0F5C59" stroke-width="2"/>
          <text x="140" y="47" text-anchor="middle" font-size="15" font-weight="700" font-family="ui-monospace, monospace" fill="#0F5C59">Na</text>
          <text x="140" y="64" text-anchor="middle" font-size="8.5" font-weight="700" font-family="ui-monospace, monospace" fill="#0F5C59">Ar = 23</text>

          <rect x="196" y="34" width="56" height="46" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>
          <text x="224" y="55" text-anchor="middle" font-size="14" font-weight="700" font-family="ui-monospace, monospace" fill="#B45309">K</text>
          <text x="224" y="71" text-anchor="middle" font-size="8.5" font-family="ui-monospace, monospace" fill="#334155">Ar = 39</text>

          <rect x="40" y="120" width="200" height="24" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
          <text x="140" y="135.5" text-anchor="middle" font-size="9" font-weight="700" font-family="ui-monospace, monospace" fill="#0F172A">(7 + 39) / 2 = 23,0  ≈  Ar(Na)</text>
        </svg>`;if(s==="newlands"){const i=["do","re","mi","fa","sol","la","si"],l=["H","Li","Be","B","C","N","O"],p=["F","Na","Mg","Al","Si","P","S"],c=["Cl","K","Ca","Cr*","Ti*","Mn*","Fe*"],m=(x,u,f,b=!1,h=!1)=>{const g=14+x*36,k=h?"#0F5C59":b?"#FEF2F2":"#FFFFFF",y=h?"#0F5C59":b?"#DC2626":"#CBD5E1",w=h?"#FFFFFF":b?"#B91C1C":"#0F172A";return`<rect x="${g}" y="${u}" width="32" height="24" rx="4" fill="${k}" stroke="${y}" stroke-width="1"/>
                <text x="${g+16}" y="${u+15}" text-anchor="middle" font-size="8.2" font-weight="700" font-family="ui-monospace, monospace" fill="${w}">${f}</text>`};return`
        <svg viewBox="0 0 280 154" class="w-full h-auto rounded-lg border border-hairline bg-canvas" role="img" aria-label="Susunan oktaf Newlands 7 nada do sampai si">
          ${i.map((x,u)=>m(u,12,x,!1,!0)).join("")}
          ${l.map((x,u)=>m(u,42,x)).join("")}
          ${p.map((x,u)=>m(u,70,x)).join("")}
          ${c.map((x,u)=>m(u,98,x,u>=3)).join("")}
          <text x="140" y="137" text-anchor="middle" font-size="7.8" font-weight="700" font-family="ui-monospace, monospace" fill="#0F5C59">Cocok: Li–Na–K dan Be–Mg–Ca (sampai Ca)</text>
          <text x="140" y="149" text-anchor="middle" font-size="7.5" font-family="ui-monospace, monospace" fill="#B91C1C">*Kotak merah: tidak lagi mirip setelah Kalsium (Ca)</text>
        </svg>`}return s==="mendeleev"?`
        <svg viewBox="0 0 280 154" class="w-full h-auto rounded-lg border border-hairline bg-canvas" role="img" aria-label="Cuplikan kotak kosong ramalan Mendeleev untuk Sc, Ga, dan Ge">
          ${[{x:16,y:20,sym:"Ca",sub:"40",ok:!0},{x:78,y:20,sym:"?",sub:"Eka-B → Sc",ok:!1},{x:140,y:20,sym:"Ti",sub:"48",ok:!0},{x:202,y:20,sym:"V",sub:"51",ok:!0},{x:16,y:68,sym:"Zn",sub:"65",ok:!0},{x:78,y:68,sym:"?",sub:"Eka-Al → Ga",ok:!1},{x:140,y:68,sym:"?",sub:"Eka-Si → Ge",ok:!1},{x:202,y:68,sym:"As",sub:"75",ok:!0}].map(l=>`
            <rect x="${l.x}" y="${l.y}" width="56" height="40" rx="6" fill="${l.ok?"#FFFFFF":"#FEF3C7"}" stroke="${l.ok?"#94A3B8":"#D97706"}" stroke-width="${l.ok?1.1:1.8}" stroke-dasharray="${l.ok?"none":"4 2"}"/>
            <text x="${l.x+28}" y="${l.y+18}" text-anchor="middle" font-size="${l.ok?11.5:13}" font-weight="700" font-family="ui-monospace, monospace" fill="${l.ok?"#0F172A":"#B45309"}">${l.sym}</text>
            <text x="${l.x+28}" y="${l.y+32}" text-anchor="middle" font-size="6.8" font-family="ui-monospace, monospace" fill="${l.ok?"#475569":"#92400E"}">${l.sub}</text>`).join("")}
          <rect x="26" y="120" width="228" height="24" rx="6" fill="#ECFDF5" stroke="#0F5C59" stroke-width="1"/>
          <text x="140" y="135.5" text-anchor="middle" font-size="8" font-weight="700" font-family="ui-monospace, monospace" fill="#0F5C59">Kotak kosong (?) diramal akurat sebelum ditemukan!</text>
        </svg>`:`
      <svg viewBox="0 0 280 154" class="w-full h-auto rounded-lg border border-hairline bg-canvas" role="img" aria-label="Perbandingan urutan massa atom vs nomor atom Henry Moseley untuk Ar-K dan Te-I">
        <!-- Pair 1: Ar vs K -->
        <text x="140" y="16" text-anchor="middle" font-size="8" font-weight="700" font-family="ui-monospace, monospace" fill="#475569">Anomali Massa Atom (Ar) vs Keteraturan Nomor Atom (Z)</text>
        <rect x="16" y="26" width="112" height="44" rx="7" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.3"/>
        <text x="72" y="44" text-anchor="middle" font-size="11" font-weight="700" font-family="ui-monospace, monospace" fill="#1D4ED8">₁₈Ar</text>
        <text x="72" y="59" text-anchor="middle" font-size="7.8" font-family="ui-monospace, monospace" fill="#334155">Z = 18 · Ar = 39,9</text>
        <text x="140" y="51" text-anchor="middle" font-size="13" font-weight="700" fill="#0F5C59">→</text>
        <rect x="152" y="26" width="112" height="44" rx="7" fill="#ECFDF5" stroke="#0F5C59" stroke-width="1.3"/>
        <text x="208" y="44" text-anchor="middle" font-size="11" font-weight="700" font-family="ui-monospace, monospace" fill="#0F5C59">₁₉K</text>
        <text x="208" y="59" text-anchor="middle" font-size="7.8" font-family="ui-monospace, monospace" fill="#334155">Z = 19 · Ar = 39,1</text>

        <!-- Pair 2: Te vs I -->
        <rect x="16" y="78" width="112" height="44" rx="7" fill="#FEF3C7" stroke="#D97706" stroke-width="1.3"/>
        <text x="72" y="96" text-anchor="middle" font-size="11" font-weight="700" font-family="ui-monospace, monospace" fill="#B45309">₅₂Te</text>
        <text x="72" y="111" text-anchor="middle" font-size="7.8" font-family="ui-monospace, monospace" fill="#334155">Z = 52 · Ar = 127,6</text>
        <text x="140" y="103" text-anchor="middle" font-size="13" font-weight="700" fill="#0F5C59">→</text>
        <rect x="152" y="78" width="112" height="44" rx="7" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.3"/>
        <text x="208" y="96" text-anchor="middle" font-size="11" font-weight="700" font-family="ui-monospace, monospace" fill="#B91C1C">₅₃I</text>
        <text x="208" y="111" text-anchor="middle" font-size="7.8" font-family="ui-monospace, monospace" fill="#334155">Z = 53 · Ar = 126,9</text>

        <text x="140" y="142" text-anchor="middle" font-size="8" font-weight="700" font-family="ui-monospace, monospace" fill="#0F5C59">Urutan benar menurut jumlah proton Z: 18→19 dan 52→53</text>
      </svg>`},d=()=>{const s=e[t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Linimasa Interaktif · Sejarah Sistem Periodik Unsur</div>
      <div class="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih era sejarah SPU">
        ${e.map((i,l)=>`
          <button type="button" data-era-idx="${l}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${l===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:text-ink"}">${L(i.name)} (${L(i.year)})</button>`).join("")}
      </div>
      <div class="grid sm:grid-cols-[270px_1fr] gap-3 items-start">
        ${o(s.id)}
        <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 text-[11.5px]">
          <div class="font-semibold text-sm text-ink border-b border-hairline pb-1.5">${L(s.fullName)}</div>
          <div><span class="font-semibold text-ink">Dasar Pengelompokan:</span> <span class="text-muted">${L(s.basis)}</span></div>
          <div><span class="font-semibold text-ink">Gagasan Inti:</span> <span class="text-muted">${L(s.summary)}</span></div>
          <div class="rounded-lg border border-hairline bg-surface px-2.5 py-1.5"><span class="font-semibold text-accent">Keunggulan:</span> <span class="text-ink">${L(s.strength)}</span></div>
          <div class="rounded-lg border border-hairline bg-surface px-2.5 py-1.5"><span class="font-semibold text-amberlab">Keterbatasan:</span> <span class="text-ink">${L(s.limitation)}</span></div>
        </div>
      </div>
    `},r=s=>{var l;const i=(l=s.target)==null?void 0:l.closest("button[data-era-idx]");(i==null?void 0:i.dataset.eraIdx)!==void 0&&(t=Number(i.dataset.eraIdx),d())};return n.addEventListener("click",r),d(),()=>n.removeEventListener("click",r)}function za(a,e){const t=String(a.mode||"trends");return t==="atomic-models"?ja(e):t==="spu-history"?Ta(e):t==="isotopes"?La(e):t==="quantum"?Sa(e):t==="period3-oxides"?Na(e):Ha(e)}function ke(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Oa(a){let e=300,t=!1,n=!1;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Ruang Tumbukan Molekul &amp; Kurva Maxwell–Boltzmann</div>
      <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">Jeda Animasi</button>
    </div>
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
  `,a.replaceChildren(o);const d=o.querySelector('[data-role="out"]'),r=o.querySelector('[data-lbl="t"]'),s=o.querySelector('button[data-action="toggle-anim"]'),i=()=>{r.textContent=`${e} K`,s.textContent=n?"Putar Animasi":"Jeda Animasi",o.querySelectorAll("button[data-cat]").forEach(y=>{const w=y,C=w.dataset.cat==="on"===t;w.className=C?"px-2.5 py-1.5 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold cursor-pointer":"px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas text-muted text-[11px] cursor-pointer"});const c=t?152:204,m=(e-250)/250,x=68+m*52,u=36+m*22,f=Math.min(85,Math.round(8+m*34+(t?24:0))),b=(5.4-m*3.1).toFixed(2),h=t?3:m>.5?2:1,g=Array.from({length:8},(y,w)=>{const C=w%2===0,B=24+w*27%104,F=28+w*21%68;return`<g class="${w%3===0?"pk-drift-a":w%3===1?"pk-drift-b":"pk-drift-c"}" style="animation-duration:${b}s;animation-delay:${(w*.19).toFixed(2)}s">
        <circle cx="${B}" cy="${F}" r="6" fill="${C?"#0F5C59":"#B45309"}" stroke="#fff" stroke-width="0.9"/>
        <text x="${B}" y="${F+2.4}" text-anchor="middle" font-size="5.5" font-weight="700" font-family="ui-monospace, monospace" fill="#fff">${C?"A":"B"}</text>
      </g>`}).join(""),k=Array.from({length:h},(y,w)=>{const C=54+w*32,B=44+w%2*26;return`<circle cx="${C}" cy="${B}" r="8" fill="#FACC15" opacity="0.55" class="pk-hbond-pulse" style="animation-delay:${(w*.4).toFixed(1)}s"/>`}).join("");d.innerHTML=`
      <div class="grid sm:grid-cols-[164px_1fr] gap-2.5 items-center ${n?"pk-anim-paused":""}">
        <svg viewBox="0 0 156 120" class="w-full max-w-[180px] mx-auto rounded-lg border border-hairline bg-surface" role="img" aria-label="Ruang tumbukan molekul A dan B">
          <rect x="6" y="16" width="144" height="90" rx="8" fill="${t?"#ECFDF5":"#F8FAFC"}" stroke="${t?"#0F5C59":"#94A3B8"}" stroke-width="1.6"/>
          <text x="78" y="11" text-anchor="middle" font-size="8" font-weight="700" font-family="ui-monospace, monospace" fill="#475569">RUANG TUMBUKAN (${e} K)</text>
          ${k}
          ${g}
          <text x="78" y="116" text-anchor="middle" font-size="7.5" font-family="ui-monospace, monospace" fill="#0F5C59">Kilat = Tumbukan Efektif</text>
        </svg>
        <svg viewBox="0 0 300 120" class="w-full h-auto" role="img" aria-label="Kurva Maxwell-Boltzmann">
          <line x1="20" y1="100" x2="288" y2="100" stroke="#94A3B8" stroke-width="1.2" />
          <line x1="20" y1="16" x2="20" y2="100" stroke="#94A3B8" stroke-width="1.2" />
          <path d="M20,100 Q${x-16},${u-20} ${x},${u} T280,98" fill="rgba(15,92,89,0.12)" stroke="#0F5C59" stroke-width="2" />
          <line x1="${c}" y1="16" x2="${c}" y2="100" stroke="${t?"#B45309":"#DC2626"}" stroke-width="2" stroke-dasharray="4 3" />
          <text x="${c+4}" y="26" font-size="9.5" font-weight="700" fill="${t?"#B45309":"#DC2626"}" font-family="ui-monospace, monospace">${t?"Ea katalis":"Ea awal"}</text>
          <text x="154" y="114" font-size="9.5" text-anchor="middle" fill="#64748B">Energi Kinetik Molekul →</text>
        </svg>
      </div>
      <div class="grid sm:grid-cols-2 gap-2 text-xs font-mono">
        <div class="rounded-lg border border-hairline bg-surface p-2">Fraksi tumbukan efektif (E ≥ Ea): <strong class="text-accent">${f}%</strong></div>
        <div class="rounded-lg border border-hairline bg-surface p-2">Status Ea: <strong class="${t?"text-amberlab":"text-ink"}">${t?"Turun (jalur baru)":"Tetap"}</strong></div>
      </div>
      <div class="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-muted">
        <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#0F5C59"></span>Pereaktan A</span>
        <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#B45309"></span>Pereaktan B</span>
        <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full bg-yellow-400"></span>Energi cukup (E ≥ Ea)</span>
      </div>
    `},l=c=>{const m=c.target;(m==null?void 0:m.dataset.in)==="t"&&(e=Number(m.value),i())},p=c=>{const m=c.target;if(m!=null&&m.closest('button[data-action="toggle-anim"]')){n=!n,i();return}const x=m==null?void 0:m.closest("button[data-cat]");x!=null&&x.dataset.cat&&(t=x.dataset.cat==="on",i())};return o.addEventListener("input",l),o.addEventListener("click",p),i(),()=>{o.removeEventListener("input",l),o.removeEventListener("click",p)}}function Da(a){const e=[{o:0,label:"Orde 0",eq:"v = k",half:"t₁/₂ = [A]₀ / (2k)",pts:"20,20 120,45 220,70 300,90",note:"Laju konstan; tidak dipengaruhi perubahan konsentrasi [A]."},{o:1,label:"Orde 1",eq:"v = k[A]",half:"t₁/₂ = 0,693 / k (konstan!)",pts:"20,20 75,46 130,65 185,78 240,87 300,93",note:"Waktu paruh t₁/₂ tetap berapa pun konsentrasi awal [A]₀."},{o:2,label:"Orde 2",eq:"v = k[A]²",half:"t₁/₂ = 1 / (k[A]₀)",pts:"20,20 48,54 88,73 145,84 220,91 300,94",note:"Konsentrasi awal digandakan → laju menjadi 4× lipat; t₁/₂ berbanding terbalik dengan [A]₀."}];let t=e[1];const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Profil Peluruhan Konsentrasi &amp; Waktu Paruh per Orde</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map(r=>`<button type="button" data-ord="${r.o}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${r.o===t.o?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${ke(r.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="flex flex-wrap justify-between gap-2 font-mono text-xs">
          <strong class="text-ink">${ke(t.eq)}</strong>
          <strong class="text-amberlab">${ke(t.half)}</strong>
        </div>
        <svg viewBox="0 0 320 112" class="w-full h-auto" role="img" aria-label="Kurva ${ke(t.label)}">
          <line x1="20" y1="96" x2="306" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <line x1="20" y1="12" x2="20" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <polyline points="${t.pts}" fill="none" stroke="#0F5C59" stroke-width="2.5" />
          <text x="163" y="109" font-size="9.5" text-anchor="middle" fill="#64748B">Waktu (t) →</text>
          <text x="26" y="18" font-size="9.5" fill="#0F5C59">[A]</text>
        </svg>
        <p class="text-[11px] text-muted">${ke(t.note)}</p>
      </div>
    `},d=r=>{var l;const s=(l=r.target)==null?void 0:l.closest("button[data-ord]");if((s==null?void 0:s.dataset.ord)===void 0)return;const i=e.find(p=>p.o===Number(s.dataset.ord));i&&(t=i,o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function Pa(a){let e="normal";const t=document.createElement("div");t.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(t);const n=()=>{const d=e==="noncomp"?56:86,r=e==="comp"?68:28,s=[];for(let p=0;p<=260;p+=20){const c=p/2,m=d*c/(r+c);s.push(`${24+p},${96-m}`)}const i=[];for(let p=0;p<=260;p+=20){const c=p/2,m=86*c/(28+c);i.push(`${24+p},${96-m}`)}const l=e==="normal"?{title:"Enzim Normal",desc:"Laju meningkat seiring [S] hingga semua sisi aktif enzim jenuh mencapai laju maksimum (Vmax)."}:e==="comp"?{title:"Inhibitor Kompetitif",desc:"Bersaing di sisi aktif enzim: reaksi melambat di [S] rendah, namun dapat diatasi jika [S] diperbanyak."}:{title:"Inhibitor Nonkompetitif",desc:"Mengikat sisi di luar sisi aktif dan mengubah bentuk enzim: laju maksimum (Vmax) turun meski [S] ditambah."};t.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Pengaruh Substrat &amp; Inhibitor pada Laju Enzim</div>
      <div class="flex flex-wrap gap-1.5">
        ${[["normal","Normal"],["comp","Inhibitor Kompetitif"],["noncomp","Inhibitor Nonkompetitif"]].map(([p,c])=>`<button type="button" data-mm="${p}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${p===e?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${c}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <svg viewBox="0 0 304 112" class="w-full h-auto" role="img" aria-label="Kurva kinetika enzim">
          <line x1="24" y1="96" x2="292" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <line x1="24" y1="8" x2="24" y2="96" stroke="#94A3B8" stroke-width="1.2" />
          <polyline points="${i.join(" ")}" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3" />
          <polyline points="${s.join(" ")}" fill="none" stroke="#0F5C59" stroke-width="2.5" />
          <text x="158" y="109" font-size="9.5" text-anchor="middle" fill="#64748B">Konsentrasi Substrat [S] →</text>
          <text x="30" y="18" font-size="9" fill="#0F5C59">v</text>
        </svg>
        <div class="text-xs font-semibold text-ink">${ke(l.title)}</div>
        <p class="text-[11px] text-muted">${ke(l.desc)}</p>
      </div>
    `},o=d=>{var s;const r=(s=d.target)==null?void 0:s.closest("button[data-mm]");r!=null&&r.dataset.mm&&(e=r.dataset.mm,n())};return t.addEventListener("click",o),n(),()=>t.removeEventListener("click",o)}function Ia(a,e){const t=String(a.mode||"collision-arrhenius");return t==="rate-law"?Da(e):t==="enzyme-mm"?Pa(e):Oa(e)}function Y(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ka(a){let e=2,t=50,n=250,o=!1;const d=document.createElement("div");d.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",d.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Pengenceran &amp; Gerak Ion Na⁺/Cl⁻ (M₁·V₁ = M₂·V₂)</div>
      <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">Jeda Animasi</button>
    </div>
    <div class="grid sm:grid-cols-3 gap-2.5 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>M₁ (awal)</span><strong data-lbl="m1" class="text-accent"></strong></div><input data-in="m1" type="range" min="0.5" max="6" step="0.5" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>V₁ (mL)</span><strong data-lbl="v1" class="text-ink"></strong></div><input data-in="v1" type="range" min="10" max="100" step="10" value="${t}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>V₂ (total mL)</span><strong data-lbl="v2" class="text-amberlab"></strong></div><input data-in="v2" type="range" min="100" max="500" step="50" value="${n}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5"></div>
  `,a.replaceChildren(d);const r=d.querySelector('[data-role="out"]'),s=d.querySelector('button[data-action="toggle-anim"]'),i=()=>{const c=Math.max(t,n),m=e*t/c,x=c-t,u=Math.min(1,Math.max(.28,c/500)),f=Math.round(92-u*66),b=92-f-16,h=Math.min(6,Math.max(2,Math.round(e*t/50))),g=[];for(let k=0;k<h;k++){const y=f+12+(k*29+7)%Math.max(12,b),w=52+(k*41+11)%210,C=f+12+(k*23+17)%Math.max(12,b),B=64+(k*53+29)%200,F=k%2===0?"pk-drift-a":"pk-drift-b",E=k%2===0?"pk-drift-b":"pk-drift-a";g.push(`<g class="${F}" style="animation-delay:${(k*.28).toFixed(2)}s"><circle cx="${w}" cy="${y}" r="8" fill="#7C3AED" stroke="#4C1D95" stroke-width="1.2"/><text x="${w}" y="${y+2.8}" font-size="6.4" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Na⁺</text></g>`),g.push(`<g class="${E}" style="animation-delay:${(k*.31).toFixed(2)}s"><circle cx="${B}" cy="${C}" r="9" fill="#15803D" stroke="#14532D" stroke-width="1.2"/><text x="${B}" y="${C+3}" font-size="6.5" font-weight="700" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, monospace">Cl⁻</text></g>`)}d.querySelector('[data-lbl="m1"]').textContent=`${e.toFixed(1).replace(".",",")} M`,d.querySelector('[data-lbl="v1"]').textContent=`${t} mL`,d.querySelector('[data-lbl="v2"]').textContent=`${c} mL`,r.innerHTML=`
      <div class="${o?"pk-anim-paused":""}">
        <svg viewBox="0 0 320 104" class="w-full h-24" role="img" aria-label="Gelas kimia animasi ion Na+ dan Cl- saat pengenceran">
          <rect x="34" y="${f}" width="252" height="${92-f}" fill="#38BDF8" opacity="0.24"/>
          <path d="M30,18 L34,90 Q34,94 40,94 L280,94 Q286,94 286,90 L290,18" fill="none" stroke="#0F5C59" stroke-width="2.2"/>
          <line x1="34" y1="${f}" x2="286" y2="${f}" stroke="#0284C7" stroke-width="1.6"/>
          ${g.join("")}
          <text x="160" y="14" font-size="8" text-anchor="middle" fill="#0369A1" font-family="ui-monospace, monospace" font-weight="700">Jumlah pasangan ion TETAP (${h} Na⁺ + ${h} Cl⁻) · Volume = ${c} mL</text>
        </svg>
        <div class="flex flex-wrap gap-x-4 gap-y-1 text-[10.5px] text-muted pt-1 border-t border-hairline">
          <span class="inline-flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#7C3AED"></span>Kation Na⁺ (bergerak bebas)</span>
          <span class="inline-flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 rounded-full" style="background:#15803D"></span>Anion Cl⁻ (bergerak bebas)</span>
          <span class="inline-flex items-center gap-1.5"><span class="inline-block w-2.5 h-2.5 rounded-full bg-sky-400/50 border border-sky-600"></span>Pelarut H₂O</span>
        </div>
      </div>
      <div class="grid sm:grid-cols-3 gap-2 text-xs font-mono">
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Mol zat terlarut</div><div class="font-bold text-ink">${(e*t/1e3).toFixed(3).replace(".",",")} mol (tetap)</div></div>
        <div class="rounded-lg border border-accent/40 bg-accent/5 p-2"><div class="text-[10px] text-muted">Konsentrasi akhir M₂</div><div class="font-bold text-accent">${m.toFixed(2).replace(".",",")} M</div></div>
        <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 p-2"><div class="text-[10px] text-muted">Volume air ditambahkan</div><div class="font-bold text-amberlab">${x} mL</div></div>
      </div>`},l=c=>{const m=c.target;m!=null&&m.dataset.in&&(m.dataset.in==="m1"&&(e=Number(m.value)),m.dataset.in==="v1"&&(t=Number(m.value)),m.dataset.in==="v2"&&(n=Number(m.value)),i())},p=c=>{var m;(m=c.target)!=null&&m.closest('button[data-action="toggle-anim"]')&&(o=!o,s.textContent=o?"Putar Animasi":"Jeda Animasi",i())};return d.addEventListener("input",l),d.addEventListener("click",p),i(),()=>{d.removeEventListener("input",l),d.removeEventListener("click",p)}}function Ra(a){let e=0;const t=4.74,n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Uji Ketahanan pH Buffer (CH₃COOH / CH₃COO⁻ · pKa = 4,74)</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Penambahan Asam/Basa kuat (mol/L)</span><strong data-lbl="add" class="text-accent"></strong></div>
      <input data-in="add" type="range" min="-0.05" max="0.05" step="0.01" value="0" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,a.replaceChildren(n);const o=n.querySelector('[data-role="out"]'),d=()=>{const s=Math.max(.01,.1+e),i=Math.max(.01,.1-e),l=t+Math.log10(i/s),p=Math.abs(e)<.001?7:e>0?-Math.log10(e):14+Math.log10(-e),c=Math.abs(e)<.001?"0,00 mol (awal)":e>0?`+${e.toFixed(2).replace(".",",")} mol H⁺`:`+${(-e).toFixed(2).replace(".",",")} mol OH⁻`;n.querySelector('[data-lbl="add"]').textContent=c,o.innerHTML=`
      <div class="grid sm:grid-cols-2 gap-2.5 text-xs">
        <div class="rounded-lg border border-accent/40 bg-accent/5 p-2.5">
          <div class="text-[10px] font-mono uppercase text-muted">pH Larutan Buffer</div>
          <div class="text-2xl font-mono font-bold text-accent">${l.toFixed(2).replace(".",",")}</div>
          <div class="text-[11px] font-mono text-muted">[HA]=${s.toFixed(2)} M · [A⁻]=${i.toFixed(2)} M</div>
        </div>
        <div class="rounded-lg border border-amberlab/40 bg-amberlab/5 p-2.5">
          <div class="text-[10px] font-mono uppercase text-muted">Pembanding: Air Murni</div>
          <div class="text-2xl font-mono font-bold text-amberlab">${p.toFixed(2).replace(".",",")}</div>
          <div class="text-[11px] text-muted">Berubah drastis tanpa pasangan asam–basa konjugasi.</div>
        </div>
      </div>`},r=s=>{const i=s.target;(i==null?void 0:i.dataset.in)==="add"&&(e=Number(i.value),d())};return n.addEventListener("input",r),d(),()=>n.removeEventListener("input",r)}function qa(a){const e=[{formula:"NaCl",jenis:"AK + BK",sifat:"Netral (pH = 7)",hyd:"Tidak terhidrolisis",note:"Ion Na⁺ dan Cl⁻ tidak bereaksi dengan air.",litmus:"#10B981",liq:"#E0F2FE",ionA:"Na⁺",ionB:"Cl⁻",result:"Lakmus tetap"},{formula:"CH₃COONa",jenis:"AL + BK",sifat:"Basa (pH > 7)",hyd:"Hidrolisis parsial anion",note:"CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (melepas OH⁻).",litmus:"#2563EB",liq:"#DBEAFE",ionA:"OH⁻",ionB:"Na⁺",result:"Lakmus biru"},{formula:"NH₄Cl",jenis:"AK + BL",sifat:"Asam (pH < 7)",hyd:"Hidrolisis parsial kation",note:"NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ (melepas H₃O⁺).",litmus:"#DC2626",liq:"#FEE2E2",ionA:"H₃O⁺",ionB:"Cl⁻",result:"Lakmus merah"},{formula:"CH₃COONH₄",jenis:"AL + BL",sifat:"Tergantung Ka vs Kb",hyd:"Hidrolisis total",note:"Ka ≈ Kb (1,8×10⁻⁵) → pH ≈ 7; bila Ka > Kb bersifat asam.",litmus:"#10B981",liq:"#ECFDF5",ionA:"NH₄⁺",ionB:"A⁻",result:"pH ≈ 7 (Ka≈Kb)"}];let t=1;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{const r=e[t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Penguji Lakmus &amp; Hidrolisis 4 Jenis Garam</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-s="${i}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${i===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${Y(s.formula)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 grid sm:grid-cols-[136px_1fr] gap-3 items-center text-xs">
        <svg viewBox="0 0 120 96" class="w-32 mx-auto rounded-lg border border-hairline bg-surface" role="img" aria-label="Gelas kimia hidrolisis ${Y(r.formula)}">
          <rect x="20" y="34" width="80" height="50" rx="4" fill="${r.liq}"/>
          <path d="M18,22 L20,82 Q20,86 26,86 L94,86 Q100,86 100,82 L102,22" fill="none" stroke="#475569" stroke-width="2"/>
          <rect x="54" y="8" width="12" height="54" rx="2" fill="${r.litmus}" stroke="#1E293B" stroke-width="0.9"/>
          <g class="pk-drift-a"><circle cx="36" cy="56" r="8" fill="#7C3AED"/><text x="36" y="58.6" text-anchor="middle" font-size="5.2" font-weight="700" font-family="ui-monospace, monospace" fill="#fff">${Y(r.ionA)}</text></g>
          <g class="pk-drift-b"><circle cx="84" cy="64" r="8" fill="#0F5C59"/><text x="84" y="66.6" text-anchor="middle" font-size="5.2" font-weight="700" font-family="ui-monospace, monospace" fill="#fff">${Y(r.ionB)}</text></g>
          <text x="60" y="94" text-anchor="middle" font-size="7.2" font-weight="700" font-family="ui-monospace, monospace" fill="${r.litmus}">${Y(r.result)}</text>
        </svg>
        <div class="space-y-2">
          <div class="flex flex-wrap justify-between gap-2">
            <strong class="font-mono text-lg text-ink">${Y(r.formula)} (${Y(r.jenis)})</strong>
            <span class="px-2.5 py-0.5 rounded-full border border-accent/40 bg-accent/10 font-mono text-accent font-semibold">${Y(r.sifat)}</span>
          </div>
          <div class="font-mono text-amberlab">${Y(r.hyd)}</div>
          <p class="text-[11px] text-muted">${Y(r.note)}</p>
        </div>
      </div>`},d=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-s]");(s==null?void 0:s.dataset.s)!==void 0&&(t=Number(s.dataset.s),o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function Ja(a){let e=-5,t=-5,n=!1;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Detektor Pengendapan AgCl (Ksp = 1,8 × 10⁻¹⁰)</div>
      <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">Jeda Animasi</button>
    </div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>[Ag⁺] = 10ˣ M</span><strong data-lbl="ag" class="text-accent"></strong></div><input data-in="ag" type="range" min="-8" max="-2" step="0.5" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>[Cl⁻] = 10ʸ M</span><strong data-lbl="cl" class="text-amberlab"></strong></div><input data-in="cl" type="range" min="-8" max="-2" step="0.5" value="${t}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3"></div>
  `,a.replaceChildren(o);const d=o.querySelector('[data-role="out"]'),r=o.querySelector('button[data-action="toggle-anim"]'),s=()=>{const p=e+t,c=Math.pow(10,p),m=18e-11,x=c>m*1.01,u=c<m*.99?{lbl:"BELUM JENUH (Larut sempurna)",cls:"text-accent",desc:"Qsp < Ksp — seluruh ion Ag⁺ dan Cl⁻ tetap larut tanpa endapan."}:x?{lbl:"LEWAT JENUH (Terbentuk endapan AgCl↓)",cls:"text-amberlab",desc:"Qsp > Ksp — ion bergabung mengendap membentuk padatan putih AgCl."}:{lbl:"TEPAT JENUH (Setimbang)",cls:"text-ink",desc:"Qsp = Ksp — batas tepat mulai mengendap."};r.textContent=n?"Putar Animasi":"Jeda Animasi",o.querySelector('[data-lbl="ag"]').textContent=`10^${e} M`,o.querySelector('[data-lbl="cl"]').textContent=`10^${t} M`;const f=x?`<rect x="20" y="70" width="96" height="14" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1"/>
         <circle cx="48" cy="54" r="4.5" fill="#FFFFFF" stroke="#64748B" class="pk-settle"/>
         <circle cx="80" cy="50" r="4.5" fill="#FFFFFF" stroke="#64748B" class="pk-settle" style="animation-delay:0.8s"/>
         <text x="68" y="80" text-anchor="middle" font-size="6.8" font-weight="700" font-family="ui-monospace, monospace" fill="#334155">Endapan AgCl(s)</text>`:"";d.innerHTML=`
      <div class="grid sm:grid-cols-[148px_1fr] gap-3 items-center ${n?"pk-anim-paused":""}">
        <svg viewBox="0 0 136 96" class="w-36 mx-auto rounded-lg border border-hairline bg-surface" role="img" aria-label="Gelas kimia uji pengendapan AgCl">
          <rect x="18" y="24" width="100" height="62" rx="4" fill="#BAE6FD" opacity="0.45"/>
          <path d="M16,12 L18,82 Q18,86 24,86 L112,86 Q118,86 118,82 L120,12" fill="none" stroke="#475569" stroke-width="2"/>
          <g class="pk-drift-a"><circle cx="42" cy="40" r="7.5" fill="#64748B"/><text x="42" y="42.6" text-anchor="middle" font-size="5.4" font-weight="700" font-family="ui-monospace, monospace" fill="#fff">Ag⁺</text></g>
          <g class="pk-drift-b"><circle cx="94" cy="44" r="7.5" fill="#15803D"/><text x="94" y="46.6" text-anchor="middle" font-size="5.4" font-weight="700" font-family="ui-monospace, monospace" fill="#fff">Cl⁻</text></g>
          ${f}
        </svg>
        <div class="space-y-1.5 text-xs">
          <div class="font-mono">Qsp = [Ag⁺][Cl⁻] = <strong>${c.toExponential(1)}</strong> · Ksp = <strong>1,8×10⁻¹⁰</strong></div>
          <div class="font-bold ${u.cls}">${Y(u.lbl)}</div>
          <p class="text-[11px] text-muted">${Y(u.desc)}</p>
        </div>
      </div>`},i=p=>{const c=p.target;c!=null&&c.dataset.in&&(c.dataset.in==="ag"&&(e=Number(c.value)),c.dataset.in==="cl"&&(t=Number(c.value)),s())},l=p=>{var c;(c=p.target)!=null&&c.closest('button[data-action="toggle-anim"]')&&(n=!n,s())};return o.addEventListener("input",i),o.addEventListener("click",l),s(),()=>{o.removeEventListener("input",i),o.removeEventListener("click",l)}}function Qa(a){const e=[{id:"larutan",label:"Larutan Sejati",size:"< 1 nm",tyndall:"Negatif (sinar tak tampak)",sep:"Tak dapat disaring",ex:"Air garam, larutan gula"},{id:"koloid",label:"Koloid",size:"1–100 nm",tyndall:"Positif (berkas sinar terang!)",sep:"Hanya penyaring ultra",ex:"Susu, santan, kabut, asap"},{id:"suspensi",label:"Suspensi",size:"> 100 nm",tyndall:"Keruh / mengendap",sep:"Dapat disaring kertas saring",ex:"Air kopi, pasir + air"}];let t=1,n=!1;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(o);const d=()=>{const s=e[t],i=l=>l===0?'<g class="pk-drift-a"><circle cx="96" cy="40" r="2.2" fill="#38BDF8"/><circle cx="118" cy="52" r="2.2" fill="#38BDF8"/><circle cx="136" cy="34" r="2.2" fill="#38BDF8"/></g>':l===1?`<g class="pk-drift-a"><circle cx="188" cy="38" r="4.6" fill="#FDE68A" stroke="#D97706"/></g>
                <g class="pk-drift-b"><circle cx="212" cy="50" r="5" fill="#FDE68A" stroke="#D97706"/></g>
                <g class="pk-drift-c"><circle cx="228" cy="34" r="4.2" fill="#FDE68A" stroke="#D97706"/></g>
                <g class="pk-drift-b" style="animation-delay:0.4s"><circle cx="204" cy="60" r="4.4" fill="#FDE68A" stroke="#D97706"/></g>`:`<g class="pk-settle"><circle cx="288" cy="38" r="6.5" fill="#92400E" stroke="#FDE68A" stroke-width="0.7"/><circle cx="312" cy="44" r="7" fill="#78350F" stroke="#FDE68A" stroke-width="0.7"/></g>
              <rect x="272" y="64" width="60" height="8" rx="2" fill="#78350F"/>`;o.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Efek Tyndall &amp; Gerak Brown (3 Gelas Sekaligus)</div>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">${n?"Putar Animasi":"Jeda Animasi"}</button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((l,p)=>`<button type="button" data-c="${p}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${p===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${Y(l.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5 ${n?"pk-anim-paused":""}">
        <svg viewBox="0 0 368 96" class="w-full h-auto rounded-lg bg-slate-900" role="img" aria-label="Perbandingan 3 gelas Efek Tyndall: larutan, koloid, suspensi">
          <!-- Laser source -->
          <rect x="8" y="38" width="34" height="14" rx="3" fill="#475569" stroke="#CBD5E1" stroke-width="0.8"/>
          <circle cx="42" cy="45" r="3" fill="#FACC15"/>
          <!-- Beam segments -->
          <line x1="42" y1="45" x2="82" y2="45" stroke="#FDE047" stroke-width="4" opacity="0.9"/>
          <!-- Beaker 1: Larutan -->
          <rect x="82" y="18" width="64" height="56" rx="4" fill="rgba(56,189,248,0.16)" stroke="${t===0?"#2DD4BF":"#94A3B8"}" stroke-width="${t===0?2:1}"/>
          <line x1="82" y1="45" x2="146" y2="45" stroke="#FDE047" stroke-width="3" opacity="0.1"/>
          ${i(0)}
          <text x="114" y="86" text-anchor="middle" font-size="8" font-family="ui-monospace, monospace" fill="${t===0?"#2DD4BF":"#CBD5E1"}" font-weight="700">Larutan (&lt;1 nm)</text>

          <line x1="146" y1="45" x2="176" y2="45" stroke="#FDE047" stroke-width="4" opacity="0.88"/>
          <!-- Beaker 2: Koloid -->
          <rect x="176" y="18" width="64" height="56" rx="4" fill="rgba(253,224,71,0.14)" stroke="${t===1?"#2DD4BF":"#94A3B8"}" stroke-width="${t===1?2:1}"/>
          <line x1="176" y1="45" x2="240" y2="45" stroke="#FEF08A" stroke-width="11" opacity="0.8" class="pk-hbond-pulse"/>
          ${i(1)}
          <text x="208" y="86" text-anchor="middle" font-size="8" font-family="ui-monospace, monospace" fill="${t===1?"#FDE047":"#CBD5E1"}" font-weight="700">Koloid (1–100 nm)</text>

          <line x1="240" y1="45" x2="270" y2="45" stroke="#FDE047" stroke-width="4" opacity="0.72"/>
          <!-- Beaker 3: Suspensi -->
          <rect x="270" y="18" width="64" height="56" rx="4" fill="rgba(180,83,9,0.28)" stroke="${t===2?"#2DD4BF":"#94A3B8"}" stroke-width="${t===2?2:1}"/>
          <line x1="270" y1="45" x2="310" y2="45" stroke="#FBBF24" stroke-width="5" opacity="0.3"/>
          ${i(2)}
          <text x="302" y="86" text-anchor="middle" font-size="8" font-family="ui-monospace, monospace" fill="${t===2?"#FDBA74":"#CBD5E1"}" font-weight="700">Suspensi (&gt;100 nm)</text>
        </svg>
        <div class="grid sm:grid-cols-3 gap-2 text-[11px]">
          <div class="rounded-lg border border-hairline bg-surface p-2"><strong>Ukuran:</strong> ${Y(s.size)}</div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><strong>Uji Tyndall:</strong> ${Y(s.tyndall)}</div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><strong>Contoh:</strong> ${Y(s.ex)}</div>
        </div>
      </div>`},r=s=>{const i=s.target;if(i!=null&&i.closest('button[data-action="toggle-anim"]')){n=!n,d();return}const l=i==null?void 0:i.closest("button[data-c]");(l==null?void 0:l.dataset.c)!==void 0&&(t=Number(l.dataset.c),d())};return o.addEventListener("click",r),d(),()=>o.removeEventListener("click",r)}function Ua(a,e){const t=String(a.mode||"buffer");return t==="dilution-electrolyte"?Ka(e):t==="hydrolysis"?qa(e):t==="ksp"?Ja(e):t==="colloid"?Qa(e):Ra(e)}function ne(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ga(a){const e=[{label:"Cl₂ (Cl–Cl)",en1:3.16,en2:3.16,jenis:"Kovalen Nonpolar",note:"ΔEN = 0; pasangan elektron ikatan tertarik sama kuat di tengah kedua atom Cl.",legend:[{color:"#15803D",text:"Atom Klorin (Cl)"},{color:"#F59E0B",text:"Pasangan elektron ikatan (2 e⁻)"}],svg:`<svg viewBox="0 0 320 96" class="w-full h-24" role="img" aria-label="Ikatan kovalen nonpolar Cl2">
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
      </svg>`}];let t=3,n=!1;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(o);const d=()=>{const s=e[t],i=Math.abs(s.en2-s.en1),l=Math.min(96,Math.round(i/3*100)),p=s.legend.map(c=>`<span class="inline-flex items-center gap-1.5 text-[10.5px] text-muted"><span class="inline-block w-2.5 h-2.5 rounded-full shrink-0" style="background:${c.color};border:1px solid rgba(0,0,0,0.2)"></span>${ne(c.text)}</span>`).join("");o.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Animasi Ikatan &amp; Skala Keelektronegatifan (ΔEN)</div>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">${n?"Putar Animasi":"Jeda Animasi"}</button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((c,m)=>`<button type="button" data-p="${m}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${m===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${ne(c.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5 ${n?"pk-anim-paused":""}">
        ${s.svg}
        <div class="flex flex-wrap gap-x-3 gap-y-1 pb-2 border-b border-hairline">${p}</div>
        <div class="relative h-4 rounded-full bg-gradient-to-r from-slate-300 via-teal-400 to-amber-500">
          <div class="absolute -top-1 w-3 h-6 rounded bg-ink border border-white" style="left:calc(${l}% - 6px)"></div>
        </div>
        <div class="flex justify-between font-mono text-[10px] text-muted"><span>0 · Nonpolar</span><span>0,5 · Polar</span><span>1,7 · Ionik</span><span>3,0</span></div>
        <div class="text-xs"><strong class="font-mono text-accent">ΔEN = ${i.toFixed(2).replace(".",",")}</strong> → <strong>${ne(s.jenis)}</strong></div>
        <p class="text-[11px] text-muted">${ne(s.note)}</p>
      </div>`},r=s=>{const i=s.target;if(i!=null&&i.closest('button[data-action="toggle-anim"]')){n=!n,d();return}const l=i==null?void 0:i.closest("button[data-p]");(l==null?void 0:l.dataset.p)!==void 0&&(t=Number(l.dataset.p),d())};return o.addEventListener("click",r),d(),()=>o.removeEventListener("click",r)}function _a(a){const e=[{id:"h2o",formula:"H₂O",rule:"Oktet Terpenuhi",struct:"H — O — H  (2 PEI, 2 PEB)",note:"O mencapai 8 elektron valensi; setiap H mencapai duplet (2).",svg:`<svg viewBox="0 0 220 90" class="w-full h-24" role="img" aria-label="Struktur Lewis H2O">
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
      </svg>`}];let t=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{const r=e[t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Pemeriksa Struktur Lewis &amp; Pengecualian Oktet</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-m="${i}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${i===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${ne(s.formula)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-lg font-bold text-ink">${ne(r.formula)}</span>
          <span class="px-2 py-0.5 rounded-full border border-accent/40 bg-accent/10 text-[11px] font-mono text-accent font-semibold">${ne(r.rule)}</span>
        </div>
        <div class="rounded-lg border border-hairline bg-surface py-2 px-3">${r.svg}</div>
        <div class="flex flex-wrap gap-x-3 gap-y-1 text-[10.5px] text-muted">
          <span class="inline-flex items-center gap-1"><span class="inline-block w-3 h-0.5 bg-slate-700"></span>Garis = pasangan elektron ikatan (PEI)</span>
          <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-full bg-amber-500"></span>Titik kuning = pasangan elektron bebas (PEB)</span>
        </div>
        <p class="text-[11px] text-muted">${ne(r.note)}</p>
      </div>`},d=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-m]");(s==null?void 0:s.dataset.m)!==void 0&&(t=Number(s.dataset.m),o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function Va(a){const e=[{id:"sp3",label:"sp³ (CH₄)",angle:"109,5°",geom:"Tetrahedral",sigma:4,pi:0,note:"Ikatan tunggal C–H seluruhnya tersusun atas 4 ikatan sigma (σ)."},{id:"sp2",label:"sp² (C₂H₄)",angle:"120°",geom:"Trigonal Planar",sigma:5,pi:1,note:"Ikatan rangkap dua C=C terdiri dari 1 σ + 1 π; total molekul 5 σ dan 1 π."},{id:"sp",label:"sp (C₂H₂)",angle:"180°",geom:"Linear",sigma:3,pi:2,note:"Ikatan rangkap tiga C≡C terdiri dari 1 σ + 2 π; total molekul 3 σ dan 2 π."}];let t=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{const r=e[t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Hibridisasi Karbon: Ikatan Sigma (σ) &amp; Pi (π)</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-h="${i}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer ${i===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${ne(s.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 text-xs">
        <div class="grid grid-cols-3 gap-2 font-mono text-center">
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Geometri</div><div class="font-bold text-ink">${ne(r.geom)}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Sudut</div><div class="font-bold text-accent">${ne(r.angle)}</div></div>
          <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">σ / π</div><div class="font-bold text-amberlab">${r.sigma} σ · ${r.pi} π</div></div>
        </div>
        <p class="text-[11px] text-muted">${ne(r.note)}</p>
      </div>`},d=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-h]");(s==null?void 0:s.dataset.h)!==void 0&&(t=Number(s.dataset.h),o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function Za(a){const e=[{f:"H₂O",bp:100,imf:"Ikatan Hidrogen (kuat)"},{f:"H₂S",bp:-60,imf:"Dipol–dipol"},{f:"H₂Se",bp:-41,imf:"Dipol–dipol + London"},{f:"H₂Te",bp:-2,imf:"London dominan (Mr besar)"}],t=document.createElement("div");t.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-2.5";const n=e.map(o=>{const d=Math.round((o.bp+80)/200*100),r=o.f==="H₂O";return`
      <div class="flex flex-col items-center gap-1 flex-1">
        <span class="font-mono text-[10px] font-bold ${r?"text-accent":"text-ink"}">${o.bp}°C</span>
        <div class="w-full h-24 rounded-t-lg bg-subtle flex items-end overflow-hidden">
          <div class="w-full rounded-t-lg ${r?"bg-accent":"bg-amberlab/70"}" style="height:${d}%"></div>
        </div>
        <span class="font-mono text-xs font-bold text-ink">${ne(o.f)}</span>
        <span class="text-[9.5px] text-center text-muted leading-tight">${ne(o.imf)}</span>
      </div>`}).join("");return t.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Anomali Titik Didih Hidrida Golongan VIA</div>
    <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
      <div class="flex items-end gap-2">${n}</div>
      <p class="text-[11px] text-muted">Meski Mr H₂O paling kecil, titik didihnya melonjak ke 100 °C akibat <strong>ikatan hidrogen antarmolekul</strong> yang sangat kuat.</p>
    </div>`,a.replaceChildren(t),()=>{}}function Wa(a,e){const t=String(a.mode||"bond-type");return t==="lewis-octet"?_a(e):t==="hybridization"?Va(e):t==="imf-boiling"?Za(e):Ga(e)}function _(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ya(a){let e=4,t="alkana";const n=["","met","et","prop","but","pent","heks","hept","okt"],o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",o.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Generator Struktur Rantai &amp; Deret Homolog Hidrokarbon</div>
    <div class="flex flex-wrap gap-1.5">
      ${["alkana","alkena","alkuna"].map(p=>`<button type="button" data-sr="${p}" class="px-2.5 py-1 rounded-lg border text-[11px] capitalize cursor-pointer">${p}</button>`).join("")}
    </div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Jumlah atom karbon (n)</span><strong data-lbl="n" class="text-accent"></strong></div>
      <input data-in="n" type="range" min="1" max="8" value="4" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5"></div>
  `,a.replaceChildren(o);const d=o.querySelector('[data-role="out"]'),r=(p,c)=>{const m=p>6?38:44,x=Math.round(180-(p-1)*m/2),u=48,f=[];for(let h=0;h<p-1;h++){const g=x+h*m,k=g+m,y=h===0&&(c==="alkena"||c==="alkuna");y&&c==="alkuna"?(f.push(`<line x1="${g}" y1="${u-4}" x2="${k}" y2="${u-4}" stroke="#B45309" stroke-width="2"/>`),f.push(`<line x1="${g}" y1="${u}" x2="${k}" y2="${u}" stroke="#B45309" stroke-width="2"/>`),f.push(`<line x1="${g}" y1="${u+4}" x2="${k}" y2="${u+4}" stroke="#B45309" stroke-width="2"/>`)):y&&c==="alkena"?(f.push(`<line x1="${g}" y1="${u-2.6}" x2="${k}" y2="${u-2.6}" stroke="#0284C7" stroke-width="2.2"/>`),f.push(`<line x1="${g}" y1="${u+2.6}" x2="${k}" y2="${u+2.6}" stroke="#0284C7" stroke-width="2.2"/>`)):f.push(`<line x1="${g}" y1="${u}" x2="${k}" y2="${u}" stroke="#334155" stroke-width="2.4"/>`)}const b=[];for(let h=0;h<p;h++){const g=x+h*m,k=h>0?h===1&&c==="alkuna"?3:h===1&&c==="alkena"?2:1:0,y=h<p-1?h===0&&c==="alkuna"?3:h===0&&c==="alkena"?2:1:0,w=Math.max(0,4-k-y);w>=1&&(f.push(`<line x1="${g}" y1="${u}" x2="${g}" y2="${u-26}" stroke="#94A3B8" stroke-width="1.3"/>`),b.push(`<circle cx="${g}" cy="${u-26}" r="7" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/><text x="${g}" y="${u-23.2}" text-anchor="middle" font-size="7" font-weight="700" font-family="ui-monospace, monospace" fill="#0F172A">H</text>`)),w>=2&&(f.push(`<line x1="${g}" y1="${u}" x2="${g}" y2="${u+26}" stroke="#94A3B8" stroke-width="1.3"/>`),b.push(`<circle cx="${g}" cy="${u+26}" r="7" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/><text x="${g}" y="${u+28.8}" text-anchor="middle" font-size="7" font-weight="700" font-family="ui-monospace, monospace" fill="#0F172A">H</text>`)),w>=3&&h===0&&(f.push(`<line x1="${g}" y1="${u}" x2="${g-24}" y2="${u}" stroke="#94A3B8" stroke-width="1.3"/>`),b.push(`<circle cx="${g-24}" cy="${u}" r="7" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/><text x="${g-24}" y="${u+2.8}" text-anchor="middle" font-size="7" font-weight="700" font-family="ui-monospace, monospace" fill="#0F172A">H</text>`)),w>=3&&h===p-1&&(f.push(`<line x1="${g}" y1="${u}" x2="${g+24}" y2="${u}" stroke="#94A3B8" stroke-width="1.3"/>`),b.push(`<circle cx="${g+24}" cy="${u}" r="7" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/><text x="${g+24}" y="${u+2.8}" text-anchor="middle" font-size="7" font-weight="700" font-family="ui-monospace, monospace" fill="#0F172A">H</text>`)),w===4&&p===1&&(f.push(`<line x1="${g}" y1="${u}" x2="${g+24}" y2="${u}" stroke="#94A3B8" stroke-width="1.3"/>`),b.push(`<circle cx="${g+24}" cy="${u}" r="7" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/><text x="${g+24}" y="${u+2.8}" text-anchor="middle" font-size="7" font-weight="700" font-family="ui-monospace, monospace" fill="#0F172A">H</text>`)),b.push(`<circle cx="${g}" cy="${u}" r="10.5" fill="#1E293B" stroke="#0F5C59" stroke-width="1.6"/><text x="${g}" y="${u+3.2}" text-anchor="middle" font-size="9" font-weight="700" font-family="ui-monospace, monospace" fill="#FFFFFF">C</text>`)}return`<svg viewBox="0 0 360 96" class="w-full h-auto rounded-lg border border-hairline bg-surface" role="img" aria-label="Struktur rantai karbon ${_(n[p])}">${f.join("")}${b.join("")}</svg>`},s=()=>{const p=t==="alkana"?1:2;e<p&&(e=p);const c=t==="alkana"?2*e+2:t==="alkena"?2*e:2*e-2,m=t==="alkana"?"ana":t==="alkena"?"ena":"una",x=t==="alkana"?"CₙH₂ₙ₊₂":t==="alkena"?"CₙH₂ₙ":"CₙH₂ₙ₋₂",u=t==="alkana"?"Tunggal C–C (jenuh)":t==="alkena"?"Rangkap 2 C=C (tak jenuh)":"Rangkap 3 C≡C (tak jenuh)";o.querySelector('[data-lbl="n"]').textContent=`C = ${e}`,o.querySelectorAll("button[data-sr]").forEach(b=>{const h=b;h.className=h.dataset.sr===t?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold capitalize cursor-pointer":"px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-muted text-[11px] capitalize cursor-pointer"});const f=(t==="alkena"||t==="alkuna")&&e>=4?"1-":"";d.innerHTML=`
      ${r(e,t)}
      <div class="grid sm:grid-cols-3 gap-2 text-xs">
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] font-mono text-muted">Rumus Molekul</div><div class="font-mono font-bold text-lg text-ink">C${e===1?"":e}H${c}</div></div>
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] font-mono text-muted">Nama Dasar</div><div class="font-bold text-accent">${_(f+n[e]+m)}</div></div>
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] font-mono text-muted">Rumus Umum</div><div class="font-mono font-bold text-amberlab">${_(x)}</div></div>
      </div>
      <div class="text-[11px] text-muted">Jenis ikatan: <strong>${_(u)}</strong> · Setiap atom C selalu membentuk 4 ikatan kovalen (tetravalensi).</div>`},i=p=>{const c=p.target;(c==null?void 0:c.dataset.in)==="n"&&(e=Number(c.value),s())},l=p=>{var m;const c=(m=p.target)==null?void 0:m.closest("button[data-sr]");c!=null&&c.dataset.sr&&(t=c.dataset.sr,s())};return o.addEventListener("input",i),o.addEventListener("click",l),s(),()=>{o.removeEventListener("input",i),o.removeEventListener("click",l)}}function Xa(a){const e=[{name:"Aldehida (R–CHO)",fg:"–C(=O)H",tPos:!0,fPos:!0,naPos:!1,tLabel:"Cermin perak (+)",fLabel:"Endapan Cu₂O (+)",naLabel:"Negatif (−)",note:"Aldehida mudah dioksidasi menjadi asam karboksilat."},{name:"Keton (R–CO–R′)",fg:"–C(=O)–",tPos:!1,fPos:!1,naPos:!1,tLabel:"Negatif (−)",fLabel:"Negatif (−)",naLabel:"Negatif (−)",note:"Tidak memiliki atom H pada karbon karbonil sehingga tahan oksidasi ringan."},{name:"Alkohol (R–OH)",fg:"–OH",tPos:!1,fPos:!1,naPos:!0,tLabel:"Negatif (−)",fLabel:"Negatif (−)",naLabel:"Gas H₂ (+)",note:"Memiliki gugus –OH yang bereaksi dengan logam Na melepas gelembung H₂."},{name:"Eter (R–O–R′)",fg:"–O–",tPos:!1,fPos:!1,naPos:!1,tLabel:"Negatif (−)",fLabel:"Negatif (−)",naLabel:"Negatif (−)",note:"Kurang reaktif dibanding alkohol; isomer gugus fungsi alkohol."},{name:"Asam Karboksilat (R–COOH)",fg:"–C(=O)OH",tPos:!1,fPos:!1,naPos:!0,tLabel:"Negatif (−)",fLabel:"Negatif (−)",naLabel:"Gas H₂ (+)",note:"Bersifat asam lemah (memerahkan lakmus biru); dengan alkohol membentuk ester."}];let t=0,n=!1;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(o);const d=(i,l,p,c,m)=>`
    <div class="rounded-lg border border-hairline bg-surface p-2 flex flex-col items-center text-center">
      <div class="text-[10px] font-mono text-muted mb-1">${_(i)}</div>
      <svg viewBox="0 0 60 76" class="w-14 h-[72px]" role="img" aria-label="${_(i)}: ${_(m)}">
        <path d="M18,8 L18,56 Q18,68 30,68 Q42,68 42,56 L42,8" fill="#F8FAFC" stroke="#475569" stroke-width="1.8"/>
        <path d="M19,32 L41,32 L41,56 Q41,67 30,67 Q19,67 19,56 Z" fill="${l}"/>
        ${c}
        <rect x="14" y="6" width="32" height="4" rx="2" fill="${p}"/>
      </svg>
      <div class="text-[10px] font-mono font-bold mt-1 ${m.includes("+")?"text-accent":"text-muted"}">${_(m)}</div>
    </div>`,r=()=>{const i=e[t],l=i.tPos?'<path d="M20,38 L20,56 Q20,66 30,66 Q40,66 40,56 L40,38" fill="none" stroke="#94A3B8" stroke-width="3.2" class="pk-hbond-pulse"/>':"",p=i.fPos?'<ellipse cx="30" cy="63" rx="9" ry="4" fill="#B91C1C" class="pk-settle"/>':"",c=i.naPos?`<rect x="26" y="54" width="8" height="8" rx="1.5" fill="#475569"/>
         <circle cx="26" cy="44" r="2.2" fill="#FFFFFF" stroke="#0284C7" class="pk-vapor"/>
         <circle cx="33" cy="39" r="2.6" fill="#FFFFFF" stroke="#0284C7" class="pk-vapor" style="animation-delay:0.4s"/>
         <circle cx="29" cy="34" r="1.9" fill="#FFFFFF" stroke="#0284C7" class="pk-vapor" style="animation-delay:0.8s"/>`:'<rect x="26" y="54" width="8" height="8" rx="1.5" fill="#475569"/>';o.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Simulator Tabung Uji Gugus Fungsi</div>
        <button type="button" data-action="toggle-anim" class="px-2 py-0.5 rounded-lg border border-hairline bg-canvas text-[10px] font-mono text-ink cursor-pointer">${n?"Putar":"Jeda"}</button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((m,x)=>`<button type="button" data-g="${x}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${x===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${_(m.name.split(" ")[0])}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5 ${n?"pk-anim-paused":""}">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-sm font-bold text-ink">${_(i.name)}</div>
          <span class="px-2 py-0.5 rounded-md bg-accent/10 border border-accent/30 font-mono text-[11px] font-bold text-accent">${_(i.fg)}</span>
        </div>
        <div class="grid grid-cols-3 gap-2">
          ${d("Uji Tollens",i.tPos?"#E2E8F0":"#F1F5F9","#64748B",l,i.tLabel)}
          ${d("Uji Fehling",i.fPos?"#DC2626":"#3B82F6","#1D4ED8",p,i.fLabel)}
          ${d("Logam Na",i.naPos?"#BAE6FD":"#E2E8F0","#0F5C59",c,i.naLabel)}
        </div>
        <p class="text-[11px] text-muted">${_(i.note)}</p>
      </div>`},s=i=>{const l=i.target;if(l!=null&&l.closest('button[data-action="toggle-anim"]')){n=!n,r();return}const p=l==null?void 0:l.closest("button[data-g]");(p==null?void 0:p.dataset.g)!==void 0&&(t=Number(p.dataset.g),r())};return o.addEventListener("click",s),r(),()=>o.removeEventListener("click",s)}function en(a){const e=[{lbl:"Adisi Markovnikov",eq:"CH₃–CH=CH₂ + HBr → CH₃–CH(Br)–CH₃",rule:"H⁺ masuk ke atom C rangkap yang memiliki atom H lebih banyak (produk mayor).",leftTag:"Alkena (C=C)",rightTag:"Haloalkana (C–C)",leftColor:"#0284C7",rightColor:"#0F5C59",reagent:"+ H–Br"},{lbl:"Eliminasi",eq:"CH₃–CH(Br)–CH₂–CH₃ → CH₃–CH=CH–CH₃ + HBr",rule:"Pelepasan H–X dalam basa alkohol panas membentuk alkena mayor yang ikatan rangkapnya di tengah rantai (lebih stabil).",leftTag:"Haloalkana (C–C)",rightTag:"Alkena (C=C)",leftColor:"#B45309",rightColor:"#0284C7",reagent:"KOH alc, Δ"},{lbl:"Esterifikasi",eq:"R–COOH + R′–OH ⇌ R–COO–R′ + H₂O",rule:"Reaksi kondensasi berkatalis H₂SO₄ pekat menghasilkan ester beraroma buah dan air.",leftTag:"Asam + Alkohol",rightTag:"Ester + H₂O",leftColor:"#DC2626",rightColor:"#7C3AED",reagent:"H₂SO₄, Δ"},{lbl:"Saponifikasi",eq:"Trigliserida + 3 NaOH → Gliserol + 3 Sabun",rule:"Hidrolisis basa lemak/minyak menghasilkan gliserol dan garam asam lemak (sabun).",leftTag:"Lemak + Basa",rightTag:"Gliserol + Sabun",leftColor:"#D97706",rightColor:"#0F5C59",reagent:"+ NaOH, Δ"}];let t=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{const r=e[t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Peta Reaksi Utama Senyawa Karbon</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-r="${i}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${i===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${_(s.lbl)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5">
        <svg viewBox="0 0 360 72" class="w-full h-auto rounded-lg border border-hairline bg-surface" role="img" aria-label="Skema reaksi ${_(r.lbl)}">
          <rect x="14" y="16" width="118" height="40" rx="10" fill="${r.leftColor}" opacity="0.14" stroke="${r.leftColor}" stroke-width="1.8"/>
          <text x="73" y="40" text-anchor="middle" font-size="10.5" font-weight="700" font-family="ui-monospace, monospace" fill="${r.leftColor}">${_(r.leftTag)}</text>
          <line x1="140" y1="36" x2="212" y2="36" stroke="#0F5C59" stroke-width="2.4" class="pk-hbond-pulse"/>
          <polygon points="212,30 222,36 212,42" fill="#0F5C59"/>
          <text x="178" y="25" text-anchor="middle" font-size="9" font-weight="700" font-family="ui-monospace, monospace" fill="#475569">${_(r.reagent)}</text>
          <rect x="228" y="16" width="118" height="40" rx="10" fill="${r.rightColor}" opacity="0.16" stroke="${r.rightColor}" stroke-width="1.8"/>
          <text x="287" y="40" text-anchor="middle" font-size="10.5" font-weight="700" font-family="ui-monospace, monospace" fill="${r.rightColor}">${_(r.rightTag)}</text>
        </svg>
        <div class="font-mono text-xs sm:text-sm font-bold text-ink text-center bg-surface border border-hairline rounded-lg py-2.5 px-2">${_(r.eq)}</div>
        <p class="text-[11px] text-muted">${_(r.rule)}</p>
      </div>`},d=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-r]");(s==null?void 0:s.dataset.r)!==void 0&&(t=Number(s.dataset.r),o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function tn(a){const e=[{lbl:"Polimer",head:"Polimerisasi Adisi vs Kondensasi",detail:"Adisi (polietilena, PVC) menggabungkan monomer tak jenuh tanpa produk samping. Kondensasi (nilon, PET, protein) melepaskan molekul kecil seperti H₂O.",svg:`<svg viewBox="0 0 320 62" class="w-full h-auto rounded-lg border border-hairline bg-surface">
        ${[0,1,2,3,4].map(r=>`<rect x="${20+r*56}" y="18" width="40" height="26" rx="8" fill="${r%2===0?"#0F5C59":"#0284C7"}" opacity="0.85"/><text x="${40+r*56}" y="35" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff" font-family="ui-monospace, monospace">${r%2===0?"M₁":"M₂"}</text>${r<4?`<line x1="${60+r*56}" y1="31" x2="${76+r*56}" y2="31" stroke="#334155" stroke-width="2.5"/>`:""}`).join("")}
        <text x="160" y="56" text-anchor="middle" font-size="8.5" font-family="ui-monospace, monospace" fill="#475569">Rantai Makromolekul: –[Monomer]ₙ–</text>
      </svg>`},{lbl:"Karbohidrat",head:"Uji Iodin & Fehling/Benedict",detail:"Amilum + I₂ → biru kehitaman. Gula pereduksi (glukosa, fruktosa, maltosa, laktosa) positif Fehling (merah bata); sukrosa negatif!",svg:`<svg viewBox="0 0 320 62" class="w-full h-auto rounded-lg border border-hairline bg-surface">
        <polygon points="78,14 98,22 98,42 78,50 58,42 58,22" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8"/>
        <text x="78" y="35" text-anchor="middle" font-size="8" font-weight="700" font-family="ui-monospace, monospace" fill="#92400E">C₆</text>
        <rect x="136" y="16" width="76" height="30" rx="6" fill="#1E3A8A"/>
        <text x="174" y="35" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff" font-family="ui-monospace, monospace">Iodin: Biru</text>
        <rect x="226" y="16" width="80" height="30" rx="6" fill="#B91C1C"/>
        <text x="266" y="35" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff" font-family="ui-monospace, monospace">Fehling: Merah</text>
      </svg>`},{lbl:"Protein",head:"Zwitterion & Uji Biuret",detail:"Asam amino bersifat amfoter dan pada pH netral membentuk zwitterion (⁺H₃N–CHR–COO⁻). Ikatan peptida positif uji Biuret (warna ungu).",svg:`<svg viewBox="0 0 320 62" class="w-full h-auto rounded-lg border border-hairline bg-surface">
        <rect x="18" y="18" width="60" height="26" rx="13" fill="#2563EB" opacity="0.16" stroke="#2563EB" stroke-width="1.5"/>
        <text x="48" y="34" text-anchor="middle" font-size="9" font-weight="700" font-family="ui-monospace, monospace" fill="#1D4ED8">⁺H₃N–</text>
        <rect x="86" y="18" width="54" height="26" rx="6" fill="#E2E8F0" stroke="#475569" stroke-width="1.5"/>
        <text x="113" y="34" text-anchor="middle" font-size="9" font-weight="700" font-family="ui-monospace, monospace" fill="#0F172A">CHR</text>
        <rect x="148" y="18" width="60" height="26" rx="13" fill="#DC2626" opacity="0.16" stroke="#DC2626" stroke-width="1.5"/>
        <text x="178" y="34" text-anchor="middle" font-size="9" font-weight="700" font-family="ui-monospace, monospace" fill="#B91C1C">–COO⁻</text>
        <rect x="224" y="16" width="80" height="30" rx="6" fill="#7C3AED"/>
        <text x="264" y="34" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff" font-family="ui-monospace, monospace">Biuret: Ungu</text>
      </svg>`},{lbl:"DNA / RNA",head:"Pasangan Basa Watson–Crick",detail:"DNA untai ganda: A berpasangan dengan T (2 ikatan H), G dengan C (3 ikatan H). RNA memakai urasil (U) menggantikan timin (T).",svg:`<svg viewBox="0 0 320 62" class="w-full h-auto rounded-lg border border-hairline bg-surface">
        <rect x="28" y="10" width="46" height="18" rx="4" fill="#0F5C59"/><text x="51" y="22.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff" font-family="ui-monospace, monospace">A</text>
        <line x1="74" y1="16" x2="114" y2="16" stroke="#D97706" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="74" y1="22" x2="114" y2="22" stroke="#D97706" stroke-width="1.8" stroke-dasharray="3 2"/>
        <rect x="114" y="10" width="46" height="18" rx="4" fill="#B45309"/><text x="137" y="22.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff" font-family="ui-monospace, monospace">T</text>
        <rect x="28" y="34" width="46" height="18" rx="4" fill="#0284C7"/><text x="51" y="46.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff" font-family="ui-monospace, monospace">G</text>
        <line x1="74" y1="39" x2="114" y2="39" stroke="#7C3AED" stroke-width="1.6" stroke-dasharray="3 2"/><line x1="74" y1="43" x2="114" y2="43" stroke="#7C3AED" stroke-width="1.6" stroke-dasharray="3 2"/><line x1="74" y1="47" x2="114" y2="47" stroke="#7C3AED" stroke-width="1.6" stroke-dasharray="3 2"/>
        <rect x="114" y="34" width="46" height="18" rx="4" fill="#7C3AED"/><text x="137" y="46.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff" font-family="ui-monospace, monospace">C</text>
        <text x="236" y="23" text-anchor="middle" font-size="8.5" font-family="ui-monospace, monospace" fill="#B45309">2 ikatan hidrogen</text>
        <text x="236" y="47" text-anchor="middle" font-size="8.5" font-family="ui-monospace, monospace" fill="#7C3AED">3 ikatan hidrogen</text>
      </svg>`}];let t=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{const r=e[t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Ringkasan Interaktif Makromolekul &amp; Biokimia</div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-i="${i}" class="px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${i===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted"}">${_(s.lbl)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
        <div class="text-sm font-bold text-ink">${_(r.head)}</div>
        ${r.svg}
        <p class="text-xs text-muted leading-relaxed">${_(r.detail)}</p>
      </div>`},d=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-i]");(s==null?void 0:s.dataset.i)!==void 0&&(t=Number(s.dataset.i),o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function an(a,e){const t=String(a.mode||"hydrocarbon-isomer");return t==="functional-groups"?Xa(e):t==="reactions"?en(e):t==="macromolecules"?tn(e):Ya(e)}function nn(a){let e=120,t=200;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",n.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Visual Ekonomi Atom (Kimia Hijau)</div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Σ Mr Produk Utama</span><strong data-lbl="p" class="text-accent"></strong></div><input data-in="p" type="range" min="20" max="200" step="10" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Σ Mr Seluruh Reaktan</span><strong data-lbl="t" class="text-amberlab"></strong></div><input data-in="t" type="range" min="40" max="300" step="10" value="${t}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5"></div>
  `,a.replaceChildren(n);const o=n.querySelector('[data-role="out"]'),d=()=>{const s=Math.max(e,t),i=e/s*100,l=100-i,p=10,c=Math.round(i/100*p);n.querySelector('[data-lbl="p"]').textContent=`${e}`,n.querySelector('[data-lbl="t"]').textContent=`${s}`,o.innerHTML=`
      <svg viewBox="0 0 320 52" class="w-full h-auto rounded-lg border border-hairline bg-surface" role="img" aria-label="Proporsi atom menjadi produk utama dibanding limbah">
        ${Array.from({length:p},(m,x)=>{const u=x<c,f=24+x*30;return`<circle cx="${f}" cy="22" r="10" fill="${u?"#0F5C59":"#D97706"}" opacity="${u?.92:.72}"/>
                  <text x="${f}" y="25" text-anchor="middle" font-size="7" font-weight="700" font-family="ui-monospace, monospace" fill="#fff">${u?"P":"L"}</text>`}).join("")}
        <text x="160" y="45" text-anchor="middle" font-size="8" font-family="ui-monospace, monospace" fill="#475569">P = Produk Utama (${c}/10) · L = Atom Limbah (${p-c}/10)</text>
      </svg>
      <div class="flex justify-between font-mono text-xs">
        <span class="text-accent font-bold">Ekonomi Atom = ${i.toFixed(1).replace(".",",")}%</span>
        <span class="text-amberlab">Limbah atom = ${l.toFixed(1).replace(".",",")}%</span>
      </div>
      <div class="h-3 rounded-full bg-subtle overflow-hidden flex">
        <div class="h-full bg-accent transition-all" style="width:${Math.round(i)}%"></div>
        <div class="h-full bg-amberlab/70 transition-all" style="width:${Math.round(l)}%"></div>
      </div>
      <p class="text-[11px] text-muted">Semakin mendekati 100%, semakin sedikit atom terbuang sebagai produk samping limbah.</p>`},r=s=>{const i=s.target;i!=null&&i.dataset.in&&(i.dataset.in==="p"&&(e=Number(i.value)),i.dataset.in==="t"&&(t=Number(i.value)),d())};return n.addEventListener("input",r),d(),()=>n.removeEventListener("input",r)}function rn(a){let e=2,t=30,n=2,o=63.5,d="Cu",r=!1;const s=document.createElement("div");s.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",s.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Sel Penyepuhan Hukum Faraday I (w = e · i · t / 96.500)</div>
      <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[10.5px] font-mono text-ink hover:border-accent cursor-pointer">Jeda Animasi</button>
    </div>
    <div class="flex flex-wrap gap-1.5">
      <button type="button" data-met="63.5,2,Cu" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">Cu²⁺ (Ar 63,5)</button>
      <button type="button" data-met="108,1,Ag" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">Ag⁺ (Ar 108)</button>
      <button type="button" data-met="27,3,Al" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas font-mono text-[11px] cursor-pointer">Al³⁺ (Ar 27)</button>
    </div>
    <div class="grid sm:grid-cols-2 gap-3 text-[11px]">
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Arus (i)</span><strong data-lbl="i" class="text-accent"></strong></div><input data-in="i" type="range" min="0.5" max="10" step="0.5" value="${e}" class="w-full accent-accent" /></label>
      <label class="space-y-1"><div class="flex justify-between font-mono"><span>Waktu (t)</span><strong data-lbl="t" class="text-amberlab"></strong></div><input data-in="t" type="range" min="5" max="120" step="5" value="${t}" class="w-full accent-accent" /></label>
    </div>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2.5"></div>
  `,a.replaceChildren(s);const i=s.querySelector('[data-role="out"]'),l=s.querySelector('button[data-action="toggle-anim"]'),p=()=>{const x=t*60,u=e*x/96500,f=o/n*u,b=Math.min(18,Math.max(3,Math.round(f*1.1))),h=d==="Cu"?"#0284C7":d==="Ag"?"#64748B":"#7C3AED";l.textContent=r?"Putar Animasi":"Jeda Animasi",s.querySelector('[data-lbl="i"]').textContent=`${e.toFixed(1).replace(".",",")} A`,s.querySelector('[data-lbl="t"]').textContent=`${t} menit (${x} s)`,i.innerHTML=`
      <div class="${r?"pk-anim-paused":""}">
        <svg viewBox="0 0 320 96" class="w-full h-auto rounded-lg border border-hairline bg-surface" role="img" aria-label="Animasi penyepuhan elektrolisis ${d}">
          <path d="M90,26 L90,12 L230,12 L230,26" fill="none" stroke="#0F5C59" stroke-width="2"/>
          <rect x="142" y="4" width="36" height="16" rx="4" fill="#FFFFFF" stroke="#0F5C59" stroke-width="1.5"/>
          <text x="160" y="15" text-anchor="middle" font-size="7.5" font-weight="700" font-family="ui-monospace, monospace" fill="#0F5C59">DC ${e}A</text>
          <rect x="52" y="34" width="216" height="54" rx="5" fill="#E0F2FE" opacity="0.5"/>
          <path d="M50,24 L52,86 Q52,90 58,90 L262,90 Q268,90 268,86 L270,24" fill="none" stroke="#475569" stroke-width="1.8"/>
          <rect x="82" y="26" width="16" height="54" rx="2" fill="#475569"/>
          <text x="90" y="55" text-anchor="middle" font-size="7" font-weight="700" font-family="ui-monospace, monospace" fill="#fff">An+</text>
          <!-- Plated Cathode -->
          <rect x="222" y="26" width="16" height="54" rx="2" fill="#94A3B8"/>
          <rect x="${222-Math.round(b/2)}" y="34" width="${16+b}" height="46" rx="2" fill="#D97706" opacity="0.72"/>
          <text x="230" y="55" text-anchor="middle" font-size="7" font-weight="700" font-family="ui-monospace, monospace" fill="#fff">Kat−</text>
          <g class="pk-e-transfer" style="animation-duration:2.6s">
            <circle cx="102" cy="56" r="8" fill="${h}" stroke="#fff" stroke-width="0.9"/>
            <text x="102" y="58.6" text-anchor="middle" font-size="5.6" font-weight="700" font-family="ui-monospace, monospace" fill="#fff">${d}${n>1?n:""}⁺</text>
          </g>
        </svg>
      </div>
      <div class="grid sm:grid-cols-3 gap-2 text-xs font-mono">
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Mol elektron (F)</div><div class="font-bold text-ink">${u.toFixed(3).replace(".",",")} F</div></div>
        <div class="rounded-lg border border-hairline bg-surface p-2"><div class="text-[10px] text-muted">Massa ekuivalen (e)</div><div class="font-bold text-amberlab">${(o/n).toFixed(2).replace(".",",")} g/mol</div></div>
        <div class="rounded-lg border border-accent/40 bg-accent/5 p-2"><div class="text-[10px] text-muted">Endapan ${d} (w)</div><div class="font-bold text-accent text-base">${f.toFixed(2).replace(".",",")} g</div></div>
      </div>`},c=x=>{const u=x.target;u!=null&&u.dataset.in&&(u.dataset.in==="i"&&(e=Number(u.value)),u.dataset.in==="t"&&(t=Number(u.value)),p())},m=x=>{const u=x.target;if(u!=null&&u.closest('button[data-action="toggle-anim"]')){r=!r,p();return}const f=u==null?void 0:u.closest("button[data-met]");if(!(f!=null&&f.dataset.met))return;const[b,h,g]=f.dataset.met.split(",");o=Number(b),n=Number(h),d=g,p()};return s.addEventListener("input",c),s.addEventListener("click",m),p(),()=>{s.removeEventListener("input",c),s.removeEventListener("click",m)}}function sn(a){let e=2;const t=document.createElement("div");t.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Peluruhan Radioaktif &amp; Grid 16 Inti (N = N₀ · (½)^(t / t₁/₂))</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Jumlah waktu paruh (n = t / t₁/₂)</span><strong data-lbl="n" class="text-accent"></strong></div>
      <input data-in="n" type="range" min="0" max="4" step="1" value="${e}" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2"></div>
  `,a.replaceChildren(t);const n=t.querySelector('[data-role="out"]'),o=()=>{const r=100*Math.pow(.5,e),s=Math.max(1,Math.round(16*Math.pow(.5,e))),i=[0,1,2,3,4].map(m=>`${22+m*44},${88-70*Math.pow(.5,m)}`).join(" "),l=22+e*44,p=88-70*Math.pow(.5,e),c=Array.from({length:16},(m,x)=>{const u=x<s,f=16+x%4*26,b=18+Math.floor(x/4)*22;return`<circle cx="${f}" cy="${b}" r="8" fill="${u?"#0F5C59":"#CBD5E1"}" opacity="${u?1:.6}"/>
              <text x="${f}" y="${b+2.5}" text-anchor="middle" font-size="6" font-weight="700" font-family="ui-monospace, monospace" fill="${u?"#fff":"#475569"}">${u?"N":"·"}</text>`}).join("");t.querySelector('[data-lbl="n"]').textContent=`${e} × t₁/₂`,n.innerHTML=`
      <div class="grid sm:grid-cols-[120px_1fr] gap-2.5 items-center">
        <svg viewBox="0 0 112 104" class="w-28 mx-auto rounded-lg border border-hairline bg-surface" role="img" aria-label="Grid 16 inti atom peluruhan">
          ${c}
          <text x="56" y="100" text-anchor="middle" font-size="7" font-family="ui-monospace, monospace" fill="#475569">Sisa: ${s}/16 inti</text>
        </svg>
        <svg viewBox="0 0 218 104" class="w-full h-auto" role="img" aria-label="Kurva peluruhan">
          <line x1="22" y1="88" x2="208" y2="88" stroke="#94A3B8" stroke-width="1.2" />
          <line x1="22" y1="12" x2="22" y2="88" stroke="#94A3B8" stroke-width="1.2" />
          <polyline points="${i}" fill="none" stroke="#0F5C59" stroke-width="2.5" />
          <circle cx="${l}" cy="${p}" r="5" fill="#B45309" stroke="#FFFFFF" stroke-width="1.5" />
          <text x="115" y="101" font-size="8.5" text-anchor="middle" fill="#64748B">Jumlah Waktu Paruh (t / t₁/₂) →</text>
        </svg>
      </div>
      <div class="text-xs font-mono">Zat tersisa: <strong class="text-accent">${r.toFixed(2).replace(".",",")}%</strong> · Meluruh: <strong class="text-amberlab">${(100-r).toFixed(2).replace(".",",")}%</strong></div>`},d=r=>{const s=r.target;(s==null?void 0:s.dataset.in)==="n"&&(e=Number(s.value),o())};return t.addEventListener("input",d),o(),()=>t.removeEventListener("input",d)}function on(a){let e=.21;const t=document.createElement("div");t.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Reaksi Inti &amp; Defek Massa (E = Δm × 931,5 MeV)</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Defek massa (Δm)</span><strong data-lbl="dm" class="text-accent"></strong></div>
      <input data-in="dm" type="range" min="0.01" max="0.5" step="0.01" value="${e}" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 text-xs font-mono"></div>
  `,a.replaceChildren(t);const n=t.querySelector('[data-role="out"]'),o=()=>{const r=e*931.5;t.querySelector('[data-lbl="dm"]').textContent=`${e.toFixed(2).replace(".",",")} sma`,n.innerHTML=`
      <svg viewBox="0 0 340 68" class="w-full h-auto rounded-lg border border-hairline bg-surface" role="img" aria-label="Skema fisi Uranium-235">
        <circle cx="30" cy="34" r="6" fill="#64748B" class="pk-e-share" style="animation-duration:2.2s"/>
        <text x="30" y="54" text-anchor="middle" font-size="7.5" fill="#475569">n⁰</text>
        <circle cx="88" cy="34" r="20" fill="#B45309" opacity="0.88"/>
        <text x="88" y="37" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">²³⁵U</text>
        <text x="148" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="#0F5C59">→</text>
        <circle cx="204" cy="22" r="13" fill="#0F5C59"/><text x="204" y="25" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">Ba</text>
        <circle cx="204" cy="50" r="11" fill="#0284C7"/><text x="204" y="53" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">Kr</text>
        <circle cx="242" cy="18" r="4.5" fill="#64748B"/><circle cx="248" cy="34" r="4.5" fill="#64748B"/><circle cx="242" cy="50" r="4.5" fill="#64748B"/>
        <text x="296" y="30" text-anchor="middle" font-size="8" font-weight="700" fill="#DC2626">+ Energi</text>
        <text x="296" y="44" text-anchor="middle" font-size="8.5" font-weight="700" fill="#B45309">${r.toFixed(1)} MeV</text>
      </svg>
      <div>Energi ikat / reaksi: <strong class="text-accent text-base">${r.toFixed(1).replace(".",",")} MeV</strong> <span class="text-muted">(${(r*1602e-16).toExponential(2)} J/inti)</span></div>`},d=r=>{const s=r.target;(s==null?void 0:s.dataset.in)==="dm"&&(e=Number(s.value),o())};return t.addEventListener("input",d),o(),()=>t.removeEventListener("input",d)}function ln(a){let e=.04;const t=document.createElement("div");t.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",t.innerHTML=`
    <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Spektrofotometer &amp; Hukum Lambert–Beer (A = ε · b · c)</div>
    <label class="block space-y-1 text-[11px]">
      <div class="flex justify-between font-mono"><span>Konsentrasi larutan (c)</span><strong data-lbl="c" class="text-accent"></strong></div>
      <input data-in="c" type="range" min="0.00" max="0.08" step="0.01" value="${e}" class="w-full accent-accent" />
    </label>
    <div data-role="out" class="rounded-xl border border-hairline bg-canvas p-3 space-y-2"></div>
  `,a.replaceChildren(t);const n=t.querySelector('[data-role="out"]'),o=()=>{const r=20*e,s=Math.pow(10,-r)*100,i=Math.min(.95,.08+e/.08*.85),l=Math.max(.08,s/100);t.querySelector('[data-lbl="c"]').textContent=`${e.toFixed(2).replace(".",",")} mM`,n.innerHTML=`
      <svg viewBox="0 0 340 72" class="w-full h-auto rounded-lg bg-slate-900" role="img" aria-label="Kuvet spektrofotometer UV-Vis">
        <rect x="14" y="24" width="38" height="24" rx="4" fill="#475569" stroke="#CBD5E1"/>
        <text x="33" y="39" text-anchor="middle" font-size="8" font-weight="700" font-family="ui-monospace, monospace" fill="#FEF08A">I₀</text>
        <line x1="52" y1="36" x2="136" y2="36" stroke="#FDE047" stroke-width="6" opacity="0.95"/>
        <!-- Cuvette -->
        <rect x="136" y="14" width="60" height="44" rx="4" fill="rgba(20,184,166,${i.toFixed(2)})" stroke="#E2E8F0" stroke-width="2"/>
        <text x="166" y="39" text-anchor="middle" font-size="8" font-weight="700" font-family="ui-monospace, monospace" fill="#FFFFFF">c=${e.toFixed(2)}</text>
        <!-- Transmitted beam -->
        <line x1="196" y1="36" x2="278" y2="36" stroke="#FDE047" stroke-width="6" opacity="${l.toFixed(2)}"/>
        <rect x="278" y="22" width="48" height="28" rx="4" fill="#0F172A" stroke="#2DD4BF" stroke-width="1.5"/>
        <text x="302" y="35" text-anchor="middle" font-size="7.5" font-family="ui-monospace, monospace" fill="#94A3B8">DETEKTOR</text>
        <text x="302" y="45" text-anchor="middle" font-size="8" font-weight="700" font-family="ui-monospace, monospace" fill="#2DD4BF">${s.toFixed(0)}%T</text>
      </svg>
      <div class="grid sm:grid-cols-2 gap-2 text-xs font-mono">
        <div class="rounded-lg border border-hairline bg-surface p-2">Absorbansi (A) = <strong class="text-accent">${r.toFixed(2).replace(".",",")}</strong></div>
        <div class="rounded-lg border border-hairline bg-surface p-2">Transmitansi (%T) = <strong class="text-amberlab">${s.toFixed(1).replace(".",",")}%</strong></div>
      </div>
      <div class="text-[10.5px] text-muted">Semakin pekat konsentrasi c, makin banyak cahaya terserap di kuvet → A naik linear, %T turun logaritmik.</div>`},d=r=>{const s=r.target;(s==null?void 0:s.dataset.in)==="c"&&(e=Number(s.value),o())};return t.addEventListener("input",d),o(),()=>t.removeEventListener("input",d)}function dn(a,e){const t=String(a.mode||"faraday-redox");return t==="lab-green-chem"?nn(e):t==="decay-half-life"?sn(e):t==="fission-fusion"?on(e):t==="beer-lambert"?ln(e):rn(e)}function A(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function z(a,e,t,n,o,d,r="#FFFFFF",s=8.5){return`<g>
    <circle cx="${a}" cy="${e}" r="${t}" fill="${n}" stroke="${o}" stroke-width="1.3" />
    <circle cx="${a-t*.28}" cy="${e-t*.3}" r="${Math.max(1.5,t*.22)}" fill="#FFFFFF" opacity="0.32" />
    <text x="${a}" y="${e+s*.36}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${r}" font-family="ui-monospace, monospace">${A(d)}</text>
  </g>`}function U(a,e,t="rgba(0,0,0,0.18)"){return`<span class="inline-flex items-center gap-1.5 text-[11px] text-muted">
    <span class="inline-block w-3 h-3 rounded-full shrink-0" style="background:${a};border:1px solid ${t}"></span>
    <span>${A(e)}</span>
  </span>`}function K(a,e,t,n=0){return`<g class="${t}" style="animation-delay:${n}s">
    <line x1="${a}" y1="${e}" x2="${a-10}" y2="${e+9}" stroke="#94A3B8" stroke-width="2" />
    <line x1="${a}" y1="${e}" x2="${a+10}" y2="${e+9}" stroke="#94A3B8" stroke-width="2" />
    ${z(a,e,8.5,"#DC2626","#991B1B","O","#FFFFFF",8)}
    ${z(a-11,e+10,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
    ${z(a+11,e+10,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
  </g>`}function cn(a){const e=[{id:"boil",tab:"Air Mendidih (H₂O)",makroTitle:"Pengamatan Langsung",makroDesc:"Cairan bening mendidih pada 100 °C, muncul gelembung uap panas yang naik ke udara.",makroSvg:`<svg viewBox="0 0 120 90" class="w-full h-24" role="img" aria-label="Gelas air mendidih">
        <rect x="28" y="28" width="64" height="52" rx="4" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/>
        <rect x="30" y="42" width="60" height="36" rx="2" fill="#38BDF8" opacity="0.45"/>
        <path d="M44,24 Q40,16 45,9 M60,22 Q64,13 58,6 M76,24 Q72,16 77,9" fill="none" stroke="#64748B" stroke-width="2" stroke-linecap="round" class="pk-vapor"/>
        <circle cx="48" cy="64" r="3" fill="#FFFFFF" opacity="0.85" class="pk-vapor"/>
        <circle cx="66" cy="58" r="2.5" fill="#FFFFFF" opacity="0.85" class="pk-vapor" style="animation-delay:0.5s"/>
        <line x1="22" y1="81" x2="98" y2="81" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
      </svg>`,subTitle:"Model Partikel Bergerak (Molekul H₂O)",subLegend:[U("#DC2626","Atom Oksigen (O)"),U("#F8FAFC","Atom Hidrogen (H)","#475569")],subSvg:()=>`<svg viewBox="0 0 260 128" class="w-full h-auto" role="img" aria-label="Animasi molekul H2O menguap">
        <rect x="8" y="6" width="244" height="116" rx="10" fill="rgba(14,165,233,0.06)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <text x="18" y="22" font-size="8.5" fill="#0F5C59" font-family="ui-monospace, monospace" font-weight="700">FASE GAS (uap, jarak jauh, gerak cepat)</text>
        ${K(68,42,"pk-drift-c",0)}
        ${K(190,38,"pk-drift-c",.9)}
        <line x1="16" y1="68" x2="244" y2="68" stroke="#0284C7" stroke-width="1.2" stroke-dasharray="5 3" opacity="0.65"/>
        <text x="18" y="116" font-size="8.5" fill="#0369A1" font-family="ui-monospace, monospace" font-weight="700">FASE CAIR (rapat, meluncur)</text>
        ${K(56,86,"pk-drift-a",0)}
        ${K(128,90,"pk-drift-b",.4)}
        ${K(200,86,"pk-drift-a",1.1)}
      </svg>`,simbolik:"H₂O(l) → H₂O(g)",simNote:"Rumus molekul tetap H₂O (tidak ada zat baru) — menandakan perubahan fisika."},{id:"nacl",tab:"Garam Melarut (NaCl)",makroTitle:"Pengamatan Langsung",makroDesc:"Kristal garam dapur putih menghilang saat diaduk dalam air; larutan menjadi bening dan berasa asin.",makroSvg:`<svg viewBox="0 0 120 90" class="w-full h-24" role="img" aria-label="Garam melarut dalam air">
        <path d="M30,22 L34,76 Q34,82 40,82 L80,82 Q86,82 86,76 L90,22" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/>
        <rect x="34" y="42" width="52" height="38" rx="2" fill="#7DD3FC" opacity="0.45"/>
        <rect x="44" y="68" width="7" height="7" fill="#FFFFFF" stroke="#64748B" stroke-width="1"/>
        <rect x="53" y="70" width="6" height="6" fill="#FFFFFF" stroke="#64748B" stroke-width="1"/>
        <line x1="68" y1="12" x2="54" y2="66" stroke="#B45309" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,subTitle:"Ion Na⁺ & Cl⁻ Terhidrasi Molekul Air",subLegend:[U("#7C3AED","Kation Natrium (Na⁺)"),U("#15803D","Anion Klorida (Cl⁻)"),U("#DC2626","Oksigen pada H₂O"),U("#F8FAFC","Hidrogen pada H₂O","#475569")],subSvg:()=>`<svg viewBox="0 0 260 128" class="w-full h-auto" role="img" aria-label="Animasi ion Na+ dan Cl- terpisah dalam air">
        <rect x="8" y="6" width="244" height="116" rx="10" fill="rgba(14,165,233,0.06)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <text x="18" y="21" font-size="8.2" fill="#5B21B6" font-family="ui-monospace, monospace" font-weight="700">Ion terpisah &amp; dikelilingi H₂O (bergerak bebas)</text>
        <g class="pk-drift-a">${z(74,62,11.5,"#7C3AED","#4C1D95","Na⁺","#FFFFFF",8)}</g>
        <g class="pk-drift-b" style="animation-delay:0.4s">${z(182,64,13.5,"#15803D","#14532D","Cl⁻","#FFFFFF",8.5)}</g>
        ${K(38,44,"pk-drift-b",.2)}
        ${K(124,42,"pk-drift-a",.8)}
        ${K(126,94,"pk-drift-b",1.3)}
        ${K(222,46,"pk-drift-a",.5)}
        ${K(60,98,"pk-drift-a",1)}
        ${K(218,96,"pk-drift-b",1.5)}
      </svg>`,simbolik:"NaCl(s) —(H₂O)→ Na⁺(aq) + Cl⁻(aq)",simNote:"Kisi kristal ion terurai menjadi ion Na⁺ dan Cl⁻ yang bergerak bebas (tetap bisa dikristalkan lagi)."},{id:"burn",tab:"Pembakaran CH₄",makroTitle:"Pengamatan Langsung",makroDesc:"Gas kompor terbakar dengan nyala biru panas; muncul embun air pada dasar panci dingin.",makroSvg:`<svg viewBox="0 0 120 90" class="w-full h-24" role="img" aria-label="Nyala api biru pembakaran gas">
        <rect x="26" y="68" width="68" height="12" rx="3" fill="#475569"/>
        <path d="M60,16 Q76,40 72,66 Q60,72 48,66 Q44,40 60,16 Z" fill="#0284C7" opacity="0.88" class="pk-bob"/>
        <path d="M60,30 Q68,46 66,64 Q60,68 54,64 Q52,46 60,30 Z" fill="#E0F2FE" opacity="0.9"/>
      </svg>`,subTitle:"Penataan Ulang Atom (Zat Baru Terbentuk)",subLegend:[U("#334155","Karbon (C)"),U("#F8FAFC","Hidrogen (H)","#475569"),U("#DC2626","Oksigen (O)")],subSvg:()=>`<svg viewBox="0 0 260 128" class="w-full h-auto" role="img" aria-label="Animasi reaksi pembakaran CH4 dan O2 menjadi CO2 dan H2O">
        <rect x="8" y="6" width="244" height="116" rx="10" fill="rgba(245,158,11,0.06)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <text x="58" y="21" font-size="8.2" text-anchor="middle" fill="#475569" font-family="ui-monospace, monospace" font-weight="700">REAKTAN</text>
        <g class="pk-drift-a">
          <line x1="56" y1="54" x2="40" y2="42" stroke="#94A3B8" stroke-width="1.8"/>
          <line x1="56" y1="54" x2="72" y2="42" stroke="#94A3B8" stroke-width="1.8"/>
          <line x1="56" y1="54" x2="40" y2="66" stroke="#94A3B8" stroke-width="1.8"/>
          <line x1="56" y1="54" x2="72" y2="66" stroke="#94A3B8" stroke-width="1.8"/>
          ${z(56,54,9,"#334155","#0F172A","C","#FFFFFF",8)}
          ${z(40,42,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
          ${z(72,42,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
          ${z(40,66,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
          ${z(72,66,5.5,"#F8FAFC","#475569","H","#0F172A",6.5)}
        </g>
        <g class="pk-drift-b" style="animation-delay:0.4s">
          <line x1="46" y1="96" x2="66" y2="96" stroke="#991B1B" stroke-width="3"/>
          ${z(44,96,8,"#DC2626","#991B1B","O","#FFFFFF",7.5)}
          ${z(68,96,8,"#DC2626","#991B1B","O","#FFFFFF",7.5)}
        </g>
        <text x="128" y="68" font-size="18" font-weight="700" text-anchor="middle" fill="#B45309">→</text>
        <text x="196" y="21" font-size="8.2" text-anchor="middle" fill="#0F5C59" font-family="ui-monospace, monospace" font-weight="700">PRODUK BARU</text>
        <g class="pk-drift-b" style="animation-delay:0.2s">
          <line x1="176" y1="50" x2="216" y2="50" stroke="#475569" stroke-width="3"/>
          ${z(174,50,8,"#DC2626","#991B1B","O","#FFFFFF",7.5)}
          ${z(196,50,9,"#334155","#0F172A","C","#FFFFFF",8)}
          ${z(218,50,8,"#DC2626","#991B1B","O","#FFFFFF",7.5)}
        </g>
        ${K(196,88,"pk-drift-a",.6)}
        <text x="196" y="114" font-size="7.5" text-anchor="middle" fill="#64748B" font-family="ui-monospace, monospace">CO₂ + 2 H₂O (zat baru)</text>
      </svg>`,simbolik:"CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g)",simNote:"Ikatan lama putus dan ikatan baru terbentuk — menandakan perubahan kimia (reaksi)."}];let t=0,n=!1;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(o);const d=()=>{const s=e[t];o.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Segitiga Representasi Johnstone (Animasi Partikel)</div>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[11px] font-mono text-ink hover:border-accent cursor-pointer">${n?"Putar Animasi":"Jeda Animasi"}</button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,l)=>`<button type="button" data-tab="${l}" class="px-2.5 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer ${l===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:border-accent"}">${A(i.tab)}</button>`).join("")}
      </div>
      <div class="grid md:grid-cols-3 gap-3 ${n?"pk-anim-paused":""}">
        <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 flex flex-col">
          <div class="text-[10px] font-mono uppercase font-bold text-accent">1. Makroskopik</div>
          <div class="flex-1 flex items-center justify-center rounded-lg bg-surface border border-hairline p-2">${s.makroSvg}</div>
          <p class="text-[11px] text-muted leading-relaxed">${A(s.makroDesc)}</p>
        </div>
        <div class="rounded-xl border border-accent/40 bg-canvas p-3 space-y-2">
          <div class="text-[10px] font-mono uppercase font-bold text-accent">2. Submikroskopik</div>
          <div>${s.subSvg()}</div>
          <div class="flex flex-wrap gap-x-3 gap-y-1 pt-1 border-t border-hairline">${s.subLegend.join("")}</div>
        </div>
        <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 flex flex-col justify-between">
          <div class="space-y-2">
            <div class="text-[10px] font-mono uppercase font-bold text-amberlab">3. Simbolik</div>
            <div class="rounded-lg border border-hairline bg-surface p-3 text-center font-mono text-sm font-bold text-ink leading-relaxed">${A(s.simbolik)}</div>
          </div>
          <p class="text-[11px] text-muted leading-relaxed">${A(s.simNote)}</p>
        </div>
      </div>
    `},r=s=>{const i=s.target;if(i!=null&&i.closest('button[data-action="toggle-anim"]')){n=!n,d();return}const l=i==null?void 0:i.closest("button[data-tab]");(l==null?void 0:l.dataset.tab)!==void 0&&(t=Number(l.dataset.tab),d())};return o.addEventListener("click",r),d(),()=>o.removeEventListener("click",r)}function mn(a){const e=[{num:1,title:"Observasi",desc:"Mengamati gejala nyata dengan pancaindra atau alat ukur secara cermat.",example:"Tablet vitamin C effervescent tampak lebih cepat habis bergelembung saat dimasukkan ke air hangat daripada air dingin.",badge:"Fakta Awal",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><circle cx="52" cy="38" r="20" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><line x1="66" y1="52" x2="82" y2="66" stroke="#B45309" stroke-width="4" stroke-linecap="round"/><text x="52" y="42" font-size="9" text-anchor="middle" fill="#0F5C59" font-family="ui-monospace, monospace" font-weight="700">CEK</text><rect x="100" y="20" width="24" height="44" rx="3" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/><rect x="136" y="20" width="24" height="44" rx="3" fill="#FED7AA" stroke="#B45309" stroke-width="1.5"/><text x="112" y="72" font-size="7.5" text-anchor="middle" fill="#0369A1" font-family="ui-monospace, monospace">15 °C</text><text x="148" y="72" font-size="7.5" text-anchor="middle" fill="#B45309" font-family="ui-monospace, monospace">60 °C</text></svg>'},{num:2,title:"Rumusan Masalah",desc:"Menyusun pertanyaan ilmiah spesifik berbentuk hubungan sebab–akibat (bukan opini).",example:'"Apakah kenaikan suhu air memengaruhi kecepatan larut tablet vitamin C effervescent?"',badge:"Kalimat Tanya",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><rect x="18" y="14" width="144" height="48" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8"/><text x="90" y="44" font-size="22" font-weight="700" text-anchor="middle" fill="#B45309" font-family="Georgia, serif">?</text><text x="90" y="56" font-size="7.5" text-anchor="middle" fill="#92400E" font-family="ui-monospace, monospace">SEBAB → AKIBAT</text></svg>'},{num:3,title:"Hipotesis",desc:"Merumuskan dugaan sementara yang logis dan dapat diuji melalui percobaan.",example:'"Semakin tinggi suhu air, semakin singkat waktu yang dibutuhkan tablet vitamin C untuk larut sempurna."',badge:"Dugaan Teruji",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><rect x="18" y="20" width="60" height="36" rx="8" fill="#CCFBF1" stroke="#0F5C59" stroke-width="1.8"/><text x="48" y="41" font-size="9" text-anchor="middle" fill="#0F5C59" font-weight="700">Suhu ↑</text><line x1="80" y1="38" x2="100" y2="38" stroke="#0F5C59" stroke-width="2.2"/><polygon points="98,33 106,38 98,43" fill="#0F5C59"/><rect x="108" y="20" width="56" height="36" rx="8" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8"/><text x="136" y="41" font-size="9" text-anchor="middle" fill="#B45309" font-weight="700">Waktu ↓</text></svg>'},{num:4,title:"Eksperimen & Variabel",desc:"Merancang uji adil (fair test): ubah 1 variabel bebas, ukur variabel terikat, samakan variabel kontrol.",example:"Bebas: suhu air (15, 30, 60 °C). Terikat: waktu larut (detik). Kontrol: volume air 200 mL, 1 tablet jenis sama, tanpa diaduk.",badge:"Uji Terkontrol",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><rect x="10" y="16" width="50" height="44" rx="6" fill="#0F5C59"/><text x="35" y="34" font-size="7.5" text-anchor="middle" fill="#FFFFFF" font-weight="700">BEBAS</text><text x="35" y="48" font-size="7" text-anchor="middle" fill="#CCFBF1">Suhu Air</text><rect x="65" y="16" width="50" height="44" rx="6" fill="#B45309"/><text x="90" y="34" font-size="7.5" text-anchor="middle" fill="#FFFFFF" font-weight="700">TERIKAT</text><text x="90" y="48" font-size="7" text-anchor="middle" fill="#FEF3C7">Waktu Larut</text><rect x="120" y="16" width="50" height="44" rx="6" fill="#475569"/><text x="145" y="34" font-size="7.5" text-anchor="middle" fill="#FFFFFF" font-weight="700">KONTROL</text><text x="145" y="48" font-size="7" text-anchor="middle" fill="#E2E8F0">200 mL</text></svg>'},{num:5,title:"Analisis Data",desc:"Menyusun tabel pengamatan jujur (diulang minimal 3 kali/triplo) dan membaca pola kecenderungannya.",example:"Data tercatat: pada 15 °C larut dalam 85 detik, 30 °C dalam 52 detik, dan 60 °C dalam 24 detik — terlihat pola waktu semakin singkat.",badge:"Bukti Empiris",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><line x1="26" y1="62" x2="160" y2="62" stroke="#64748B" stroke-width="1.5"/><line x1="26" y1="12" x2="26" y2="62" stroke="#64748B" stroke-width="1.5"/><rect x="42" y="18" width="22" height="44" rx="2" fill="#0284C7"/><rect x="82" y="34" width="22" height="28" rx="2" fill="#0F5C59"/><rect x="122" y="49" width="22" height="13" rx="2" fill="#B45309"/><text x="53" y="72" font-size="7" text-anchor="middle" fill="#475569">15°C</text><text x="93" y="72" font-size="7" text-anchor="middle" fill="#475569">30°C</text><text x="133" y="72" font-size="7" text-anchor="middle" fill="#475569">60°C</text></svg>'},{num:6,title:"Kesimpulan",desc:"Menyatakan hipotesis diterima atau ditolak sesuai bukti data tanpa merekayasa hasil.",example:'"Hipotesis diterima: kenaikan suhu air mempercepat pelarutan tablet vitamin C. Hasil dapat diuji ulang kelompok lain."',badge:"Objektif & Jujur",svg:'<svg viewBox="0 0 180 76" class="w-full h-16"><circle cx="90" cy="36" r="22" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><path d="M80,36 L87,44 L102,28" fill="none" stroke="#15803D" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><text x="90" y="69" font-size="7.5" text-anchor="middle" fill="#15803D" font-family="ui-monospace, monospace" font-weight="700">LAPORAN TRANSPARAN</text></svg>'}];let t=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{const r=e[t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Alur Interaktif 6 Langkah Metode Ilmiah</div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
        ${e.map((s,i)=>`<button type="button" data-step="${i}" class="px-2 py-2 rounded-lg border text-[11px] text-left cursor-pointer transition-colors ${i===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:border-accent"}"><span class="font-mono text-[10px] opacity-80 block">0${s.num}</span><span class="leading-tight block">${A(s.title)}</span></button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3.5 grid sm:grid-cols-[180px_1fr] gap-3 items-center">
        <div class="rounded-lg border border-hairline bg-surface p-2">${r.svg}</div>
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs font-bold text-ink">Langkah ${r.num}: ${A(r.title)}</span>
            <span class="px-2 py-0.5 rounded-full bg-accent/10 border border-accent/30 text-[10px] font-mono text-accent font-semibold">${A(r.badge)}</span>
          </div>
          <p class="text-xs text-ink leading-relaxed">${A(r.desc)}</p>
          <p class="text-[11px] text-muted bg-surface border border-hairline rounded-lg px-2.5 py-2 leading-relaxed"><strong>Contoh kasus:</strong> ${A(r.example)}</p>
        </div>
      </div>
    `},d=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-step]");(s==null?void 0:s.dataset.step)!==void 0&&(t=Number(s.dataset.step),o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function pn(a){const e=[{name:"Jas Lab Katun",role:"Pelindung Badan & Lengan",fungsi:"Melindungi kulit dan pakaian dari percikan asam, basa, maupun api ringan.",hindari:"Membiarkan kancing terbuka atau menggulung lengan di atas siku.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M26,16 L33,12 L40,22 L47,12 L54,16 L66,28 L59,36 L55,31 L55,68 L25,68 L25,31 L21,36 L14,28 Z" fill="#F8FAFC" stroke="#0F5C59" stroke-width="2.2" stroke-linejoin="round"/><line x1="40" y1="22" x2="40" y2="68" stroke="#0F5C59" stroke-width="1.6"/><circle cx="43" cy="34" r="1.6" fill="#0F5C59"/><circle cx="43" cy="44" r="1.6" fill="#0F5C59"/><circle cx="43" cy="54" r="1.6" fill="#0F5C59"/><rect x="44" y="47" width="8" height="8" rx="1" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.2"/></svg>'},{name:"Safety Goggles",role:"Pelindung Mata Tertutup",fungsi:"Menutup mata depan sekaligus samping dari percikan korosif, uap iritan, dan serpihan kaca.",hindari:"Menggantinya dengan kacamata minus biasa yang celah sampingnya terbuka.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M12,32 Q12,24 22,24 L58,24 Q68,24 68,32 L68,46 Q68,54 58,54 L46,54 Q40,46 34,54 L22,54 Q12,54 12,46 Z" fill="#BAE6FD" stroke="#0F5C59" stroke-width="2.5"/><path d="M16,32 Q26,28 36,34" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.8"/><path d="M44,32 Q54,28 64,34" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.8"/><line x1="8" y1="36" x2="12" y2="36" stroke="#334155" stroke-width="3"/><line x1="68" y1="36" x2="72" y2="36" stroke="#334155" stroke-width="3"/></svg>'},{name:"Sarung Tangan Nitril",role:"Pelindung Tangan",fungsi:"Mencegah penyerapan bahan kimia berbahaya, asam/basa, dan pelarut organik ke kulit tangan.",hindari:"Menyentuh wajah, ponsel, atau gagang pintu saat sarung tangan masih kotor.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M27,66 L27,46 L18,38 Q15,34 19,31 Q22,29 26,34 L28,36 L28,19 Q28,14 32,14 Q36,14 36,19 L36,32 L38,15 Q38,10 42,10 Q46,10 46,15 L46,32 L48,18 Q48,13 52,13 Q56,13 56,18 L56,34 L58,25 Q59,20 63,22 Q66,24 64,30 L57,50 L54,66 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="2" stroke-linejoin="round"/><line x1="27" y1="58" x2="55" y2="58" stroke="#0369A1" stroke-width="1.5" stroke-dasharray="3 2"/></svg>'},{name:"Masker / Respirator",role:"Pelindung Saluran Napas",fungsi:"Menyaring debu halus, serbuk zat padat, dan uap berbau menyengat agar tidak terhirup.",hindari:"Mengira masker kain biasa mampu menahan gas beracun pekat tanpa lemari asam.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M18,36 Q40,22 62,36 L58,58 Q40,68 22,58 Z" fill="#F1F5F9" stroke="#0F5C59" stroke-width="2.2"/><circle cx="28" cy="48" r="6" fill="#94A3B8" stroke="#334155" stroke-width="1.6"/><circle cx="52" cy="48" r="6" fill="#94A3B8" stroke="#334155" stroke-width="1.6"/><path d="M18,38 L10,32 M62,38 L70,32 M21,54 L10,56 M59,54 L70,56" stroke="#475569" stroke-width="2" stroke-linecap="round"/></svg>'},{name:"Sepatu Tertutup",role:"Pelindung Kaki",fungsi:"Melindungi punggung kaki dan jari kaki dari tumpahan zat korosif serta pecahan gelas.",hindari:"Memakai sandal jepit, sepatu selop, atau sepatu berjaring terbuka di laboratorium.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M14,56 L14,34 L30,30 L38,44 L64,49 Q70,51 68,58 L14,58 Z" fill="#334155" stroke="#0F172A" stroke-width="2" stroke-linejoin="round"/><rect x="14" y="57" width="54" height="5" rx="2" fill="#B45309"/><path d="M40,42 L48,40 M43,45 L51,43" stroke="#F8FAFC" stroke-width="1.6" stroke-linecap="round"/></svg>'},{name:"Lemari Asam",role:"Pelindung Uap Berbahaya",fungsi:"Menyedot gas/uap beracun (HCl, HNO₃, NH₃ pekat) keluar ruangan agar tidak mencemari udara lab.",hindari:"Menutup kaca penahan (sash) tidak benar atau memasukkan kepala ke dalam lemari.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><rect x="14" y="12" width="52" height="56" rx="3" fill="#F1F5F9" stroke="#334155" stroke-width="2.2"/><rect x="20" y="24" width="40" height="28" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.6"/><line x1="20" y1="36" x2="60" y2="36" stroke="#0F5C59" stroke-width="2"/><path d="M32,20 L32,14 M40,20 L40,14 M48,20 L48,14" stroke="#0284C7" stroke-width="2" class="pk-vapor"/><rect x="20" y="56" width="40" height="8" fill="#CBD5E1"/></svg>'}];let t=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{const r=e[t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Galeri Visual Alat Pelindung Diri (APD) &amp; Fasilitas K3</div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        ${e.map((s,i)=>`<button type="button" data-apd="${i}" class="p-2.5 rounded-xl border text-center cursor-pointer transition-colors flex flex-col items-center gap-1 ${i===t?"border-accent bg-accent/10 ring-1 ring-accent":"border-hairline bg-canvas hover:border-accent"}">${s.svg}<span class="text-[11px] font-semibold text-ink leading-tight">${A(s.name)}</span></button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3.5 grid sm:grid-cols-[84px_1fr] gap-3 items-center">
        <div class="flex items-center justify-center rounded-lg bg-surface border border-hairline p-2">${r.svg}</div>
        <div class="space-y-1 text-xs">
          <div class="flex flex-wrap items-center gap-2"><strong class="text-sm text-ink">${A(r.name)}</strong><span class="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-mono text-[10px] font-semibold">${A(r.role)}</span></div>
          <p class="text-ink leading-relaxed"><strong>Fungsi utama:</strong> ${A(r.fungsi)}</p>
          <p class="text-[11px] text-amberlab leading-relaxed"><strong>Hindari:</strong> ${A(r.hindari)}</p>
        </div>
      </div>
    `},d=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-apd]");(s==null?void 0:s.dataset.apd)!==void 0&&(t=Number(s.dataset.apd),o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function me(a,e){return`<svg viewBox="0 0 80 80" class="w-16 h-16 shrink-0" role="img" aria-label="Piktogram GHS ${A(e)}">
    <polygon points="40,5 75,40 40,75 5,40" fill="#FFFFFF" stroke="#DC2626" stroke-width="5.2" stroke-linejoin="miter"/>
    <g fill="#111827" stroke="#111827" stroke-linejoin="round" stroke-linecap="round">${a}</g>
  </svg>`}function un(a){const e=[{name:"Korosif",en:"Corrosive",contoh:"H₂SO₄ pekat, HCl pekat, NaOH pekat",risiko:"Merusak permanen jaringan kulit/mata dan mengikis permukaan logam.",aman:"Wajib goggles + sarung tangan tahan kimia; encerkan asam ke air di lemari asam.",svg:me(`<rect x="24" y="25" width="12" height="5" transform="rotate(-35 28 28)" fill="#FFFFFF" stroke-width="1.6"/>
         <rect x="44" y="25" width="12" height="5" transform="rotate(35 52 28)" fill="#FFFFFF" stroke-width="1.6"/>
         <line x1="33" y1="32" x2="33" y2="41" stroke-width="1.8"/><line x1="47" y1="32" x2="47" y2="41" stroke-width="1.8"/>
         <rect x="21" y="45" width="16" height="5" rx="1"/>
         <path d="M41,49 L56,49 L59,46 L55,44 L45,44 Z"/>`,"Korosif")},{name:"Mudah Menyala",en:"Flammable",contoh:"Etanol, aseton, heksana, gas LPG",risiko:"Sangat mudah terbakar oleh percikan api, panas berlebih, atau gesekan statis.",aman:"Jauhkan dari pembakar bunsen, stopkontak listrik, dan zat pengoksidasi.",svg:me(`<path d="M40,21 C45,30 53,34 51,46 C49,54 45,57 40,57 C34,57 29,52 29,45 C29,39 33,35 35,32 C35,37 38,39 39,38 C38,32 39,26 40,21 Z" stroke="none"/>
         <path d="M40,36 C43,41 46,44 45,50 C44,53 42,55 40,55 C38,55 36,53 36,49 C36,45 39,42 40,36 Z" fill="#FFFFFF" stroke="none"/>
         <line x1="28" y1="58" x2="52" y2="58" stroke-width="2.4"/>`,"Mudah Menyala")},{name:"Pengoksidasi",en:"Oxidizer",contoh:"KMnO₄, H₂O₂ pekat, HNO₃, KClO₃",risiko:"Melepaskan oksigen yang dapat memicu atau memperhebat kebakaran bahan lain.",aman:"Simpan terpisah dari pelarut organik, kayu, kertas, dan zat reduktor.",svg:me(`<circle cx="40" cy="49" r="8.5" fill="none" stroke-width="2.8"/>
         <path d="M40,20 C44,27 49,30 47,38 C46,40 43,41 40,41 C37,41 34,39 34,36 C34,32 37,29 40,20 Z" stroke="none"/>`,"Pengoksidasi")},{name:"Toksik Akut",en:"Acute Toxicity",contoh:"Kalium sianida, metanol, garam raksa",risiko:"Dapat menyebabkan keracunan berat hingga kematian walau dalam dosis kecil.",aman:"Tangani tertutup di lemari asam; jangan terhirup, tertelan, atau kena kulit.",svg:me(`<line x1="27" y1="50" x2="53" y2="39" stroke-width="2.6"/><line x1="27" y1="39" x2="53" y2="50" stroke-width="2.6"/>
         <circle cx="40" cy="34" r="9" stroke="none"/><rect x="35" y="40" width="10" height="7" rx="2" stroke="none"/>
         <circle cx="37" cy="34" r="2" fill="#FFFFFF" stroke="none"/><circle cx="43" cy="34" r="2" fill="#FFFFFF" stroke="none"/>
         <polygon points="40,36 38.5,39.5 41.5,39.5" fill="#FFFFFF" stroke="none"/>`,"Toksik Akut")},{name:"Iritan / Bahaya",en:"Exclamation Mark",contoh:"Amonia encer, Na₂CO₃, detergen pekat",risiko:"Dapat mengiritasi kulit, mata, atau saluran pernapasan dan memicu alergi ringan.",aman:"Gunakan goggles & sarung tangan; hindari kontak langsung dan uap berlebih.",svg:me(`<path d="M36.5,24 L43.5,24 L42,46 L38,46 Z" stroke="none"/>
         <circle cx="40" cy="54" r="3.8" stroke="none"/>`,"Iritan")},{name:"Bahaya Lingkungan",en:"Environmental",contoh:"Limbah CuSO₄, Pb(NO₃)₂, pelarut organik",risiko:"Beracun bagi ikan, alga, dan ekosistem perairan bila dibuang sembarangan.",aman:"Kumpulkan di jeriken limbah B3 khusus; DILARANG dibuang ke wastafel.",svg:me(`<line x1="30" y1="52" x2="30" y2="27" stroke-width="2.4"/>
         <line x1="30" y1="38" x2="23" y2="31" stroke-width="2"/><line x1="30" y1="35" x2="37" y2="28" stroke-width="2"/>
         <path d="M39,47 Q47,42 54,47 Q47,52 39,47 Z" fill="#FFFFFF" stroke-width="1.8"/>
         <polygon points="54,47 59,43 59,51" fill="#FFFFFF" stroke-width="1.4"/>
         <line x1="21" y1="55" x2="59" y2="55" stroke-width="2.2"/>`,"Bahaya Lingkungan")},{name:"Mudah Meledak",en:"Explosive",contoh:"Amonium nitrat kering, peroksida organik",risiko:"Dapat meledak akibat benturan keras, gesekan, percikan api, atau pemanasan.",aman:"Hindari guncangan, pemanasan langsung, dan simpan pada ruang khusus sejuk.",svg:me(`<circle cx="35" cy="46" r="8.5" stroke="none"/>
         <path d="M41,38 L47,30 M44,41 L55,36 M45,46 L57,46 M43,51 L54,56 M36,36 L38,24 M28,37 L22,28" stroke-width="2"/>`,"Mudah Meledak")},{name:"Gas Bertekanan",en:"Gas Under Pressure",contoh:"Tabung gas O₂, N₂, H₂, CO₂ bertekanan",risiko:"Tabung bisa meledak seperti proyektil bila dipanaskan atau jatuh terguling.",aman:"Ikat tabung tegak dengan rantai pengaman dan jauhkan dari sumber panas.",svg:me(`<g transform="rotate(-35 40 42)">
           <rect x="27" y="34" width="26" height="14" rx="6" stroke="none"/>
           <rect x="52" y="38.5" width="7" height="5" rx="1" stroke="none"/>
         </g>`,"Gas Bertekanan")},{name:"Bahaya Kesehatan",en:"Health Hazard",contoh:"Benzena, formaldehida, logam berat kronis",risiko:"Risiko jangka panjang seperti gangguan napas, kerusakan organ, atau karsinogen.",aman:"Wajib bekerja di lemari asam dan patuhi batas paparan pada SDS.",svg:me(`<circle cx="40" cy="28" r="6" stroke="none"/>
         <path d="M27,56 L29,40 Q40,34 51,40 L53,56 Z" stroke="none"/>
         <polygon points="40,38 42.5,44 49,43.5 43.5,47.5 46,53.5 40,49.5 34,53.5 36.5,47.5 31,43.5 37.5,44" fill="#FFFFFF" stroke="none"/>`,"Bahaya Kesehatan")}];let t=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{const r=e[t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">9 Piktogram Bahaya Standar GHS (Klik untuk Detail)</div>
      <div class="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
        ${e.map((s,i)=>`<button type="button" data-ghs="${i}" class="p-1.5 rounded-xl border text-center cursor-pointer flex flex-col items-center gap-1 transition-colors ${i===t?"border-red-500 bg-red-500/10 ring-1 ring-red-500":"border-hairline bg-canvas hover:border-red-400"}">${s.svg}<span class="text-[9.5px] font-semibold text-ink leading-tight">${A(s.name)}</span></button>`).join("")}
      </div>
      <div class="rounded-xl border border-red-500/30 bg-canvas p-3.5 grid sm:grid-cols-[84px_1fr] gap-3 items-center">
        <div class="flex items-center justify-center">${r.svg}</div>
        <div class="space-y-1 text-xs">
          <div class="flex flex-wrap items-center gap-2"><strong class="text-sm text-ink">${A(r.name)}</strong><span class="px-2 py-0.5 rounded-full bg-red-500/10 text-red-700 dark:text-red-300 font-mono text-[10px] font-semibold">${A(r.en)}</span></div>
          <p class="text-muted"><strong>Contoh bahan:</strong> ${A(r.contoh)}</p>
          <p class="text-ink leading-relaxed"><strong>Risiko:</strong> ${A(r.risiko)}</p>
          <p class="text-accent font-medium leading-relaxed"><strong>Pengamanan wajib:</strong> ${A(r.aman)}</p>
        </div>
      </div>
    `},d=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-ghs]");(s==null?void 0:s.dataset.ghs)!==void 0&&(t=Number(s.dataset.ghs),o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function xn(a){const e=[{name:"Labu Ukur",acc:"Presisi Tinggi",accCls:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",fungsi:"Membuat dan mengencerkan larutan hingga satu volume tepat (satu tanda batas leher).",tips:"Jangan dipakai untuk memanaskan larutan agar kalibrasi volume tidak berubah.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><rect x="35" y="10" width="10" height="28" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><line x1="33" y1="22" x2="47" y2="22" stroke="#DC2626" stroke-width="1.8"/><path d="M35,38 L19,66 Q18,70 24,70 L56,70 Q62,70 61,66 L45,38 Z" fill="#BAE6FD" stroke="#0F5C59" stroke-width="2"/></svg>'},{name:"Pipet Volumetrik",acc:"Presisi Tinggi",accCls:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",fungsi:"Memindahkan satu volume tetap larutan secara sangat akurat (misal tepat 10 mL atau 25 mL).",tips:"Wajib memakai bulb/filler karet — DILARANG menyedot dengan mulut!",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><line x1="40" y1="8" x2="40" y2="27" stroke="#0F5C59" stroke-width="4"/><line x1="35" y1="16" x2="45" y2="16" stroke="#DC2626" stroke-width="1.6"/><ellipse cx="40" cy="40" rx="8" ry="13" fill="#BAE6FD" stroke="#0F5C59" stroke-width="2"/><line x1="40" y1="53" x2="40" y2="72" stroke="#0F5C59" stroke-width="3.2"/><polygon points="38,70 42,70 40,75" fill="#0F5C59"/></svg>'},{name:"Buret & Statif",acc:"Presisi Tinggi",accCls:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",fungsi:"Mengeluarkan volume larutan titran tetes demi tetes saat titrasi (skala 0,1 mL).",tips:"Bilas terlebih dahulu dengan titran dan pastikan tidak ada gelembung udara di ujung keran.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><line x1="20" y1="10" x2="20" y2="70" stroke="#475569" stroke-width="3"/><rect x="12" y="68" width="24" height="5" fill="#334155"/><line x1="20" y1="30" x2="46" y2="30" stroke="#475569" stroke-width="2.2"/><rect x="46" y="10" width="9" height="48" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.8"/><line x1="46" y1="20" x2="52" y2="20" stroke="#334155" stroke-width="1"/><line x1="46" y1="30" x2="52" y2="30" stroke="#334155" stroke-width="1"/><line x1="46" y1="40" x2="52" y2="40" stroke="#334155" stroke-width="1"/><line x1="46" y1="50" x2="52" y2="50" stroke="#334155" stroke-width="1"/><rect x="43" y="57" width="15" height="4" rx="1" fill="#B45309"/><polygon points="48.5,61 52.5,61 50.5,69" fill="#0F5C59"/></svg>'},{name:"Gelas Ukur",acc:"Sedang",accCls:"bg-amber-500/15 text-amber-700 dark:text-amber-300",fungsi:"Mengukur volume cairan untuk persiapan umum dengan ketelitian sedang (0,5–1 mL).",tips:"Baca dasar meniskus cekung tepat sejajar mata agar bebas galat paralaks.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><rect x="30" y="12" width="20" height="54" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><rect x="31" y="34" width="18" height="31" fill="#38BDF8" opacity="0.45"/><line x1="30" y1="22" x2="38" y2="22" stroke="#334155" stroke-width="1.2"/><line x1="30" y1="32" x2="40" y2="32" stroke="#334155" stroke-width="1.2"/><line x1="30" y1="42" x2="38" y2="42" stroke="#334155" stroke-width="1.2"/><line x1="30" y1="52" x2="40" y2="52" stroke="#334155" stroke-width="1.2"/><rect x="21" y="66" width="38" height="5" rx="2" fill="#0F5C59"/></svg>'},{name:"Gelas Kimia (Beaker)",acc:"Wadah Kasar",accCls:"bg-slate-500/15 text-slate-700 dark:text-slate-300",fungsi:"Wadah melarutkan zat, mengaduk, dan memanaskan cairan (bukan alat ukur akurat).",tips:"Skala pada dinding hanya perkiraan kasar (±5%); jangan menggantikan labu ukur.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><path d="M19,18 L22,64 Q22,68 27,68 L53,68 Q58,68 58,64 L61,18" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2.2"/><path d="M22,38 L58,38 L57,64 Q57,66 53,66 L27,66 Q23,66 23,64 Z" fill="#38BDF8" opacity="0.45"/><line x1="25" y1="34" x2="34" y2="34" stroke="#334155" stroke-width="1.2"/><line x1="25" y1="46" x2="34" y2="46" stroke="#334155" stroke-width="1.2"/><line x1="25" y1="58" x2="34" y2="58" stroke="#334155" stroke-width="1.2"/></svg>'},{name:"Labu Erlenmeyer",acc:"Wadah Kasar",accCls:"bg-slate-500/15 text-slate-700 dark:text-slate-300",fungsi:"Wadah titrasi dan reaksi agar larutan mudah digoyang memutar tanpa mudah tumpah.",tips:"Lehernya yang menyempit mengurangi percikan serta penguapan saat dikocok.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><path d="M32,12 L32,29 L17,64 Q16,69 22,69 L58,69 Q64,69 63,64 L48,29 L48,12" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2.2"/><path d="M24,49 L56,49 L62,64 Q62,67 57,67 L23,67 Q18,67 18,64 Z" fill="#34D399" opacity="0.45"/><line x1="29" y1="12" x2="51" y2="12" stroke="#0F5C59" stroke-width="2.2"/></svg>'},{name:"Tabung Reaksi & Penjepit",acc:"Wadah Uji",accCls:"bg-slate-500/15 text-slate-700 dark:text-slate-300",fungsi:"Mereaksikan zat dalam jumlah kecil dan menguji perubahan warna/endapan/gas.",tips:"Saat dipanaskan, jepit dengan penjepit kayu dan arahkan mulut tabung menjauhi wajah.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><g transform="rotate(24 40 40)"><rect x="33" y="14" width="14" height="48" rx="7" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><rect x="34" y="40" width="12" height="21" rx="5" fill="#FDE68A" opacity="0.8"/><line x1="31" y1="14" x2="49" y2="14" stroke="#0F5C59" stroke-width="2.2"/></g><rect x="8" y="25" width="28" height="7" rx="2" fill="#B45309" stroke="#78350F" stroke-width="1.4"/></svg>'},{name:"Corong Pisah",acc:"Alat Pemisah",accCls:"bg-blue-500/15 text-blue-700 dark:text-blue-300",fungsi:"Memisahkan dua cairan yang tidak saling bercampur (misal air dan minyak) berdasarkan massa jenis.",tips:"Buka tutup atas terlebih dahulu sebelum membuka keran bawah agar aliran lancar.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><path d="M32,14 L48,14 L48,20 L58,34 Q54,48 40,56 Q26,48 22,34 L32,20 Z" fill="#FDE68A" stroke="#0F5C59" stroke-width="2"/><path d="M26,42 Q40,42 54,42 Q48,51 40,56 Q32,51 26,42 Z" fill="#38BDF8" opacity="0.8"/><rect x="37" y="55" width="6" height="16" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.8"/><rect x="32" y="60" width="16" height="3.5" rx="1" fill="#B45309"/></svg>'},{name:"Pembakar Bunsen",acc:"Sumber Panas",accCls:"bg-orange-500/15 text-orange-700 dark:text-orange-300",fungsi:"Memanaskan larutan atau uji nyala dengan mengatur bukaan kerah udara.",tips:"Api biru (udara cukup) jauh lebih panas dan bersih daripada api kuning berasap.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><path d="M40,12 Q50,26 47,36 Q40,39 33,36 Q30,26 40,12 Z" fill="#0284C7" class="pk-bob"/><path d="M40,21 Q45,29 44,35 Q40,37 36,35 Q35,29 40,21 Z" fill="#E0F2FE"/><rect x="35" y="37" width="10" height="24" fill="#94A3B8" stroke="#334155" stroke-width="1.8"/><path d="M24,68 L30,60 L50,60 L56,68 Z" fill="#475569" stroke="#1E293B" stroke-width="1.8"/></svg>'},{name:"Neraca Analitik",acc:"Presisi Tinggi",accCls:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",fungsi:"Menimbang massa padatan kimia dengan ketelitian sangat tinggi (hingga 0,0001 g).",tips:"Gunakan kaca arloji/kertas timbang dan tekan TARE; jangan taruh zat langsung di piringan.",svg:'<svg viewBox="0 0 80 80" class="w-14 h-14"><rect x="18" y="16" width="44" height="32" rx="2" fill="#F8FAFC" stroke="#475569" stroke-width="1.8"/><rect x="26" y="40" width="28" height="3.5" rx="1" fill="#94A3B8"/><rect x="14" y="48" width="52" height="20" rx="4" fill="#E2E8F0" stroke="#334155" stroke-width="2"/><rect x="22" y="54" width="28" height="9" rx="2" fill="#0F172A"/><text x="36" y="61" font-size="7" text-anchor="middle" fill="#4ADE80" font-family="ui-monospace, monospace">2,500 g</text><circle cx="57" cy="58" r="3" fill="#0F5C59"/></svg>'}],t=[{id:"high",btn:"Mata Terlalu Tinggi",eyeY:22,lineEndY:66,reading:"24,4 mL",status:"SALAH (Paralaks — terlalu rendah)",ok:!1,note:"Melihat dari atas membuat garis pandang memotong skala di bawah dasar meniskus sehingga angka terbaca lebih kecil dari sebenarnya."},{id:"level",btn:"Sejajar Dasar Meniskus",eyeY:50,lineEndY:50,reading:"25,0 mL",status:"BENAR (Akurat & Bebas Paralaks)",ok:!0,note:"Garis pandang mendatar tepat menyinggung titik terbawah cekungan meniskus air."},{id:"low",btn:"Mata Terlalu Rendah",eyeY:78,lineEndY:34,reading:"25,6 mL",status:"SALAH (Paralaks — terlalu tinggi)",ok:!1,note:"Melihat dari bawah membuat garis pandang memotong skala di atas dasar meniskus sehingga angka terbaca lebih besar."}];let n=0,o=1;const d=document.createElement("div");d.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-4",a.replaceChildren(d);const r=()=>{const i=e[n],l=t[o];d.innerHTML=`
      <div class="space-y-2.5">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Katalog Visual 10 Alat Laboratorium (Klik Alat)</div>
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
          ${e.map((p,c)=>`<button type="button" data-tool="${c}" class="p-2 rounded-xl border text-center cursor-pointer flex flex-col items-center gap-1 transition-colors ${c===n?"border-accent bg-accent/10 ring-1 ring-accent":"border-hairline bg-canvas hover:border-accent"}">${p.svg}<span class="text-[10.5px] font-semibold text-ink leading-tight">${A(p.name)}</span></button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-canvas p-3 grid sm:grid-cols-[72px_1fr] gap-3 items-center text-xs">
          <div class="flex items-center justify-center rounded-lg bg-surface border border-hairline p-1.5">${i.svg}</div>
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2"><strong class="text-sm text-ink">${A(i.name)}</strong><span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${i.accCls}">${A(i.acc)}</span></div>
            <p class="text-ink leading-relaxed"><strong>Fungsi:</strong> ${A(i.fungsi)}</p>
            <p class="text-[11px] text-muted leading-relaxed"><strong>Tips aman:</strong> ${A(i.tips)}</p>
          </div>
        </div>
      </div>

      <div class="pt-3 border-t border-hairline space-y-2.5">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Simulator Pembacaan Meniskus &amp; Galat Paralaks</div>
        <div class="flex flex-wrap gap-1.5">
          ${t.map((p,c)=>`<button type="button" data-eye="${c}" class="px-2.5 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer ${c===o?p.ok?"border-emerald-600 bg-emerald-600 text-white font-semibold":"border-red-600 bg-red-600 text-white font-semibold":"border-hairline bg-canvas text-muted"}">${A(p.btn)}</button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-canvas p-3 grid sm:grid-cols-[240px_1fr] gap-3 items-center">
          <svg viewBox="0 0 240 100" class="w-full h-24" role="img" aria-label="Simulator sudut pandang membaca meniskus air">
            <g transform="translate(28, ${l.eyeY})">
              <path d="M-14,0 Q0,-10 14,0 Q0,10 -14,0 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.8"/>
              <circle cx="4" cy="0" r="4" fill="#0F5C59"/>
              <circle cx="5" cy="-1.2" r="1.2" fill="#FFFFFF"/>
            </g>
            <line x1="42" y1="${l.eyeY}" x2="176" y2="${l.lineEndY}" stroke="${l.ok?"#15803D":"#DC2626"}" stroke-width="1.8" stroke-dasharray="5 3"/>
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
            <div class="font-mono font-bold ${l.ok?"text-emerald-700 dark:text-emerald-400":"text-red-600 dark:text-red-400"}">${A(l.status)}</div>
            <div class="font-mono text-ink">Volume terbaca: <strong class="text-base">${A(l.reading)}</strong> (sebenarnya: 25,0 mL)</div>
            <p class="text-[11px] text-muted leading-relaxed">${A(l.note)}</p>
          </div>
        </div>
      </div>
    `},s=i=>{const l=i.target,p=l==null?void 0:l.closest("button[data-tool]");if((p==null?void 0:p.dataset.tool)!==void 0){n=Number(p.dataset.tool),r();return}const c=l==null?void 0:l.closest("button[data-eye]");(c==null?void 0:c.dataset.eye)!==void 0&&(o=Number(c.dataset.eye),r())};return d.addEventListener("click",s),r(),()=>d.removeEventListener("click",s)}function fn(a){const e=[{label:"Unsur Monoatomik (He)",badge:"Zat Murni · Gas",desc:"Tersusun dari satu jenis atom tunggal (He) yang tidak berikatan dan bergerak bebas berjauhan.",legend:[U("#0284C7","Atom Helium (He)")],svg:`<svg viewBox="0 0 320 132" class="w-full h-auto" role="img" aria-label="Partikel gas helium">
        <rect x="8" y="6" width="304" height="120" rx="10" fill="rgba(2,132,199,0.05)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <g class="pk-drift-c">${z(54,40,10,"#0284C7","#0369A1","He","#FFFFFF",8)}</g>
        <g class="pk-drift-c" style="animation-delay:0.6s">${z(148,86,10,"#0284C7","#0369A1","He","#FFFFFF",8)}</g>
        <g class="pk-drift-c" style="animation-delay:1.2s">${z(228,38,10,"#0284C7","#0369A1","He","#FFFFFF",8)}</g>
        <g class="pk-drift-c" style="animation-delay:1.8s">${z(270,92,10,"#0284C7","#0369A1","He","#FFFFFF",8)}</g>
        <g class="pk-drift-c" style="animation-delay:0.3s">${z(94,68,10,"#0284C7","#0369A1","He","#FFFFFF",8)}</g>
      </svg>`},{label:"Unsur Diatomik (O₂)",badge:"Zat Murni · Gas",desc:"Setiap molekul terdiri dari dua atom oksigen (O) identik yang terikat kovalen rangkap dua.",legend:[U("#DC2626","Atom Oksigen (O)")],svg:`<svg viewBox="0 0 320 132" class="w-full h-auto" role="img" aria-label="Molekul gas oksigen O2">
        <rect x="8" y="6" width="304" height="120" rx="10" fill="rgba(220,38,38,0.05)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        ${[[66,44,0],[190,40,.7],[126,90,1.3],[256,86,.4]].map(([s,i,l])=>`<g class="pk-drift-c" style="animation-delay:${l}s">
              <line x1="${s}" y1="${i}" x2="${s+22}" y2="${i}" stroke="#991B1B" stroke-width="3.2"/>
              ${z(s,i,9,"#DC2626","#991B1B","O","#FFFFFF",8)}
              ${z(s+22,i,9,"#DC2626","#991B1B","O","#FFFFFF",8)}
            </g>`).join("")}
      </svg>`},{label:"Senyawa Murni (H₂O)",badge:"Zat Murni · Cair",desc:"Seluruh partikel berupa molekul identik (2 H + 1 O) dengan perbandingan tetap.",legend:[U("#DC2626","Atom Oksigen (O)"),U("#F8FAFC","Atom Hidrogen (H)","#475569")],svg:`<svg viewBox="0 0 320 132" class="w-full h-auto" role="img" aria-label="Senyawa murni air H2O">
        <rect x="8" y="6" width="304" height="120" rx="10" fill="rgba(14,165,233,0.06)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        ${K(66,48,"pk-drift-a",0)}
        ${K(138,42,"pk-drift-b",.4)}
        ${K(216,48,"pk-drift-a",.9)}
        ${K(102,92,"pk-drift-b",.2)}
        ${K(182,94,"pk-drift-a",.7)}
        ${K(262,86,"pk-drift-b",1.1)}
      </svg>`},{label:"Campuran Homogen (NaCl + H₂O)",badge:"Larutan · Seragam",desc:"Ion Na⁺ dan Cl⁻ tersebar merata di sela molekul air H₂O tanpa bidang batas fase.",legend:[U("#7C3AED","Kation Na⁺"),U("#15803D","Anion Cl⁻"),U("#DC2626","Oksigen (H₂O)"),U("#F8FAFC","Hidrogen (H₂O)","#475569")],svg:`<svg viewBox="0 0 320 132" class="w-full h-auto" role="img" aria-label="Larutan homogen garam dalam air">
        <rect x="8" y="6" width="304" height="120" rx="10" fill="rgba(14,165,233,0.07)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        ${K(56,46,"pk-drift-a",0)}
        ${K(160,42,"pk-drift-b",.5)}
        ${K(260,48,"pk-drift-a",1)}
        ${K(110,94,"pk-drift-b",.3)}
        ${K(216,94,"pk-drift-a",.8)}
        <g class="pk-drift-b">${z(108,48,10.5,"#7C3AED","#4C1D95","Na⁺","#FFFFFF",7.5)}</g>
        <g class="pk-drift-a" style="animation-delay:0.4s">${z(212,46,12,"#15803D","#14532D","Cl⁻","#FFFFFF",8)}</g>
        <g class="pk-drift-a" style="animation-delay:0.9s">${z(62,92,12,"#15803D","#14532D","Cl⁻","#FFFFFF",8)}</g>
        <g class="pk-drift-b" style="animation-delay:0.7s">${z(266,92,10.5,"#7C3AED","#4C1D95","Na⁺","#FFFFFF",7.5)}</g>
      </svg>`},{label:"Campuran Heterogen (Pasir + H₂O)",badge:"Suspensi · 2 Fase",desc:"Butiran pasir padat (SiO₂) mengendap di dasar wadah sehingga batas dengan air tampak jelas.",legend:[U("#B45309","Butiran Pasir Padat (SiO₂)"),U("#DC2626","Oksigen (H₂O)"),U("#F8FAFC","Hidrogen (H₂O)","#475569")],svg:`<svg viewBox="0 0 320 132" class="w-full h-auto" role="img" aria-label="Campuran heterogen pasir dan air">
        <rect x="8" y="6" width="304" height="120" rx="10" fill="rgba(14,165,233,0.06)" stroke="#94A3B8" stroke-dasharray="4 3"/>
        ${K(68,38,"pk-drift-a",0)}
        ${K(160,34,"pk-drift-b",.4)}
        ${K(252,40,"pk-drift-a",.8)}
        <line x1="14" y1="74" x2="306" y2="74" stroke="#B45309" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65"/>
        <text x="18" y="69" font-size="7.5" fill="#B45309" font-family="ui-monospace, monospace" font-weight="700">BATAS FASE CAIR / PADAT</text>
        ${[42,74,106,138,170,202,234,266].map((s,i)=>`<g class="pk-vibrate" style="animation-delay:${i%3*.15}s">${z(s,i%2===0?94:108,12.5,"#D97706","#92400E","SiO₂","#FFFFFF",6.8)}</g>`).join("")}
      </svg>`}];let t=3,n=!1;const o=document.createElement("div");o.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(o);const d=()=>{const s=e[t];o.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Laboratorium Model Partikel Materi (Berlabel &amp; Bergerak)</div>
        <button type="button" data-action="toggle-anim" class="px-2.5 py-1 rounded-lg border border-hairline bg-canvas text-[11px] font-mono text-ink hover:border-accent cursor-pointer">${n?"Putar Animasi":"Jeda Animasi"}</button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${e.map((i,l)=>`<button type="button" data-mp="${l}" class="px-2.5 py-1 rounded-lg border text-[11px] font-medium cursor-pointer ${l===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:border-accent"}">${A(i.label)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2 ${n?"pk-anim-paused":""}">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <strong class="text-ink">${A(s.label)}</strong>
          <span class="px-2 py-0.5 rounded-full bg-accent/10 border border-accent/30 font-mono text-[10px] text-accent font-semibold">${A(s.badge)}</span>
        </div>
        ${s.svg}
        <div class="flex flex-wrap gap-x-4 gap-y-1 pt-1 border-t border-hairline">${s.legend.join("")}</div>
        <p class="text-[11px] text-muted leading-relaxed">${A(s.desc)}</p>
      </div>
    `},r=s=>{const i=s.target;if(i!=null&&i.closest('button[data-action="toggle-anim"]')){n=!n,d();return}const l=i==null?void 0:i.closest("button[data-mp]");(l==null?void 0:l.dataset.mp)!==void 0&&(t=Number(l.dataset.mp),d())};return o.addEventListener("click",r),d(),()=>o.removeEventListener("click",r)}function gn(a){const e=[{name:"Filtrasi",basis:"Ukuran Partikel",desc:"Kertas saring menahan padatan tak larut (residu pasir) dan meloloskan cairan jernih (filtrat).",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><polygon points="18,16 62,16 44,40 36,40" fill="#FEF3C7" stroke="#0F5C59" stroke-width="2"/><rect x="37" y="40" width="6" height="10" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.6"/><circle cx="38" cy="28" r="2.2" fill="#B45309"/><circle cx="43" cy="25" r="2.2" fill="#B45309"/><circle cx="40" cy="33" r="2" fill="#B45309"/><path d="M26,48 L54,48 L58,68 L22,68 Z" fill="#BAE6FD" stroke="#0F5C59" stroke-width="1.8"/><circle cx="40" cy="54" r="1.8" fill="#0284C7" class="pk-vapor"/></svg>'},{name:"Distilasi",basis:"Perbedaan Titik Didih",desc:"Zat bertitik didih lebih rendah menguap lebih dulu, didinginkan di kondensor, lalu menetes murni.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><circle cx="22" cy="48" r="12" fill="#BAE6FD" stroke="#0F5C59" stroke-width="2"/><rect x="19" y="24" width="6" height="14" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.6"/><line x1="25" y1="28" x2="58" y2="42" stroke="#0284C7" stroke-width="7" opacity="0.45"/><line x1="25" y1="28" x2="58" y2="42" stroke="#0F5C59" stroke-width="2"/><path d="M54,48 L70,48 L72,68 L52,68 Z" fill="#CCFBF1" stroke="#0F5C59" stroke-width="1.8"/><path d="M16,64 L28,64" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/></svg>'},{name:"Kristalisasi",basis:"Penguapan Pelarut",desc:"Memanaskan larutan hingga air menguap habis meninggalkan kristal zat padat (mis. garam NaCl).",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M18,40 Q40,56 62,40 Z" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><rect x="33" y="40" width="5" height="5" fill="#FFFFFF" stroke="#475569" stroke-width="1"/><rect x="41" y="42" width="5" height="5" fill="#FFFFFF" stroke="#475569" stroke-width="1"/><path d="M32,34 Q30,26 34,20 M40,32 Q42,24 38,17 M48,34 Q46,26 50,20" fill="none" stroke="#64748B" stroke-width="1.8" class="pk-vapor"/><path d="M40,55 Q46,62 40,68 Q34,62 40,55 Z" fill="#F97316"/></svg>'},{name:"Sublimasi",basis:"Padat → Gas Langsung",desc:"Uap kapur barus/iodin naik lalu mengkristal kembali menempel pada corong terbalik dingin.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><polygon points="18,38 62,38 40,14" fill="#F1F5F9" stroke="#0F5C59" stroke-width="1.8"/><rect x="20" y="38" width="40" height="30" rx="2" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/><circle cx="34" cy="60" r="3" fill="#B45309"/><circle cx="44" cy="60" r="3" fill="#7C3AED"/><path d="M42,54 Q40,42 40,28" stroke="#7C3AED" stroke-width="2" stroke-dasharray="3 2" class="pk-vapor"/></svg>'},{name:"Ekstraksi",basis:"Beda Kelarutan",desc:"Corong pisah memisahkan dua lapisan cairan tak saling campur (lapisan bawah dialirkan keluar).",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><path d="M32,12 L48,12 L56,34 Q50,48 40,56 Q30,48 24,34 Z" fill="#FDE68A" stroke="#0F5C59" stroke-width="2"/><path d="M27,40 Q40,40 53,40 Q48,50 40,56 Q32,50 27,40 Z" fill="#38BDF8" opacity="0.8"/><rect x="37" y="56" width="6" height="14" fill="#E0F2FE" stroke="#0F5C59" stroke-width="1.6"/><rect x="32" y="60" width="16" height="3.5" rx="1" fill="#B45309"/></svg>'},{name:"Kromatografi",basis:"Kecepatan Rambat",desc:"Pelarut naik di kertas membawa noda tinta terpisah sesuai kekuatan daya serap dan kelarutannya.",svg:'<svg viewBox="0 0 80 80" class="w-16 h-16"><rect x="20" y="14" width="40" height="54" rx="3" fill="#F8FAFC" stroke="#475569" stroke-width="2"/><rect x="22" y="54" width="36" height="12" fill="#BAE6FD" opacity="0.7"/><rect x="31" y="18" width="18" height="44" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/><line x1="31" y1="24" x2="49" y2="24" stroke="#0284C7" stroke-width="1" stroke-dasharray="2 2"/><circle cx="40" cy="31" r="3.2" fill="#0284C7"/><circle cx="40" cy="44" r="3.2" fill="#EAB308"/><line x1="31" y1="53" x2="49" y2="53" stroke="#64748B" stroke-width="1"/></svg>'}];let t=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{const r=e[t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Ilustrasi Rangkaian 6 Teknik Pemisahan Campuran</div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        ${e.map((s,i)=>`<button type="button" data-sep="${i}" class="p-2 rounded-xl border text-center cursor-pointer flex flex-col items-center gap-1 ${i===t?"border-accent bg-accent/10 ring-1 ring-accent":"border-hairline bg-canvas hover:border-accent"}">${s.svg}<span class="text-[11px] font-semibold text-ink">${A(s.name)}</span></button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 grid sm:grid-cols-[80px_1fr] gap-3 items-center text-xs">
        <div class="flex items-center justify-center rounded-lg bg-surface border border-hairline p-1.5">${r.svg}</div>
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-2"><strong class="text-sm text-ink">${A(r.name)}</strong><span class="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-mono text-[10px] font-semibold">Dasar: ${A(r.basis)}</span></div>
          <p class="text-ink leading-relaxed">${A(r.desc)}</p>
        </div>
      </div>
    `},d=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-sep]");(s==null?void 0:s.dataset.sep)!==void 0&&(t=Number(s.dataset.sep),o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function bn(a){const e=[{name:"1. Koagulasi Tawas",color:"#92400E",turbidity:"Tinggi → Menggumpal",note:"Tawas Al₂(SO₄)₃ membentuk flok agar-agar Al(OH)₃ yang menangkap partikel lumpur halus."},{name:"2. Sedimentasi",color:"#B45309",turbidity:"Flok Mengendap",note:"Gumpalan berat perlahan mengendap di dasar bak penenang sehingga air atas mulai bening."},{name:"3. Filtrasi & Karbon Aktif",color:"#0284C7",turbidity:"Jernih & Tak Berbau",note:"Pasir menyaring partikel halus tersisa, sementara pori karbon aktif menyerap bau dan zat warna organik."},{name:"4. Disinfeksi",color:"#0F5C59",turbidity:"Aman Mikrobiologis",note:"Klorinasi (kaporit), ozon, atau sinar UV membunuh bakteri patogen seperti E. coli."}];let t=0;const n=document.createElement("div");n.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(n);const o=()=>{const r=e[t],s=[.65,.42,.2,.14][t];n.innerHTML=`
      <div class="text-[11px] font-semibold uppercase tracking-wide text-accent">Alur Visual 4 Tahap IPAL &amp; Penjernihan Air</div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        ${e.map((i,l)=>`<button type="button" data-wt="${l}" class="px-2.5 py-2 rounded-lg border text-[11px] text-left cursor-pointer ${l===t?"border-accent bg-accent text-white font-semibold":"border-hairline bg-canvas text-muted hover:border-accent"}">${A(i.name)}</button>`).join("")}
      </div>
      <div class="rounded-xl border border-hairline bg-canvas p-3 grid sm:grid-cols-[220px_1fr] gap-3 items-center">
        <svg viewBox="0 0 220 96" class="w-full h-24" role="img" aria-label="Bak pengolahan air tahap ${A(r.name)}">
          <rect x="16" y="16" width="188" height="66" rx="6" fill="#E0F2FE" stroke="#0F5C59" stroke-width="2"/>
          <rect x="18" y="30" width="184" height="50" rx="4" fill="${r.color}" opacity="${s}"/>
          ${t===0?'<circle cx="62" cy="46" r="4" fill="#78350F" class="pk-drift-a"/><circle cx="112" cy="52" r="5" fill="#78350F" class="pk-drift-b"/><circle cx="158" cy="44" r="4.5" fill="#78350F" class="pk-drift-a"/>':""}
          ${t===1?'<circle cx="60" cy="44" r="5" fill="#78350F" class="pk-settle"/><circle cx="112" cy="40" r="5.5" fill="#78350F" class="pk-settle" style="animation-delay:0.6s"/><circle cx="158" cy="46" r="4.8" fill="#78350F" class="pk-settle" style="animation-delay:1.2s"/><rect x="18" y="70" width="184" height="10" fill="#78350F" opacity="0.65"/>':""}
          ${t===2?'<rect x="18" y="54" width="184" height="9" fill="#FDE68A"/><rect x="18" y="63" width="184" height="9" fill="#334155"/><rect x="18" y="72" width="184" height="8" fill="#94A3B8"/>':""}
          ${t===3?'<line x1="66" y1="20" x2="66" y2="76" stroke="#8B5CF6" stroke-width="3" stroke-dasharray="4 3" class="pk-hbond-pulse"/><line x1="110" y1="20" x2="110" y2="76" stroke="#8B5CF6" stroke-width="3" stroke-dasharray="4 3" class="pk-hbond-pulse"/><line x1="154" y1="20" x2="154" y2="76" stroke="#8B5CF6" stroke-width="3" stroke-dasharray="4 3" class="pk-hbond-pulse"/>':""}
          <text x="110" y="92" font-size="8" text-anchor="middle" fill="#475569" font-family="ui-monospace, monospace">Status: ${A(r.turbidity)}</text>
        </svg>
        <div class="space-y-1 text-xs">
          <strong class="text-sm text-ink">${A(r.name)}</strong>
          <p class="text-ink leading-relaxed">${A(r.note)}</p>
        </div>
      </div>
    `},d=r=>{var i;const s=(i=r.target)==null?void 0:i.closest("button[data-wt]");(s==null?void 0:s.dataset.wt)!==void 0&&(t=Number(s.dataset.wt),o())};return n.addEventListener("click",d),o(),()=>n.removeEventListener("click",d)}function hn(a){let e="h2";const t=document.createElement("div");t.className="rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 space-y-3",a.replaceChildren(t);const n=()=>{t.innerHTML=`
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
                <g class="pk-vapor">${z(164,72,7.5,"#0284C7","#0369A1","H₂","#FFFFFF",6.8)}</g>
                <g class="pk-vapor" style="animation-delay:0.8s">${z(152,86,7.5,"#0284C7","#0369A1","H₂","#FFFFFF",6.8)}</g>
                <g class="pk-vapor" style="animation-delay:0.4s">${z(224,76,8.5,"#DC2626","#991B1B","O₂","#FFFFFF",6.8)}</g>
                <text x="196" y="116" font-size="8" text-anchor="middle" fill="#0369A1" font-family="ui-monospace, monospace" font-weight="700">2 H₂O(l) → 2 H₂(g) + O₂(g)</text>
              </svg>
              <div class="flex flex-wrap gap-x-4 gap-y-1 pt-1 border-t border-hairline">
                ${U("#0284C7","Gas Hidrogen Hijau (H₂)")}
                ${U("#DC2626","Gas Oksigen (O₂)")}
                ${U("#F59E0B","Aliran Elektron (e⁻)")}
              </div>
            </div>`:`<div class="rounded-xl border border-hairline bg-canvas p-3 space-y-2">
              <svg viewBox="0 0 320 116" class="w-full h-auto" role="img" aria-label="Perbandingan kubus besar dan kubus kecil untuk rasio SA/V">
                <rect x="34" y="24" width="60" height="60" fill="#CCFBF1" stroke="#0F5C59" stroke-width="2.2"/>
                <text x="64" y="58" font-size="10" text-anchor="middle" fill="#0F5C59" font-family="ui-monospace, monospace" font-weight="700">s = 20 nm</text>
                <text x="64" y="102" font-size="8.5" text-anchor="middle" fill="#475569" font-family="ui-monospace, monospace">SA/V = 0,3 nm⁻¹</text>
                <text x="148" y="58" font-size="18" text-anchor="middle" fill="#B45309" font-weight="700">→</text>
                ${[0,1,2].map(d=>[0,1,2].map(r=>`<rect x="${192+r*22}" y="${22+d*22}" width="18" height="18" fill="#FDE68A" stroke="#B45309" stroke-width="1.6"/>`).join("")).join("")}
                <text x="223" y="102" font-size="8.5" text-anchor="middle" fill="#B45309" font-family="ui-monospace, monospace" font-weight="700">s kecil → SA/V melonjak!</text>
              </svg>
              <p class="text-[11px] text-muted leading-relaxed">Volume total tetap sama, tetapi sisi yang terpapar di permukaan bertambah berlipat ganda sehingga katalis nano jauh lebih reaktif.</p>
            </div>`}
    `},o=d=>{var s;const r=(s=d.target)==null?void 0:s.closest("button[data-ce]");((r==null?void 0:r.dataset.ce)==="h2"||(r==null?void 0:r.dataset.ce)==="nano")&&(e=r.dataset.ce,n())};return t.addEventListener("click",o),n(),()=>t.removeEventListener("click",o)}function kn(a,e){const t=String(a.mode||"three-levels");return t==="scientific-method"?mn(e):t==="apd-gallery"?pn(e):t==="ghs-pictograms"?un(e):t==="lab-apparatus"?xn(e):t==="matter-particles"?fn(e):t==="separation-apparatus"?gn(e):t==="water-treatment"?bn(e):t==="clean-energy-nano"?hn(e):cn(e)}const yn={phenomenonFigure:Qt,particleScene:Ut,atomOrbitalDiagram:Wt,moleculeVseprView:Yt,energyProfileChart:Xt,phTitrationPlot:na,reactionEquilibriumSim:ra,electrochemCell:sa,molBridgeSim:da,acidBaseDissociationSim:ca,colligativeSim:xa,stoichWorksheetWidget:fa,basicLawsSim:ka,nomenclatureSim:Ca,reactionBalancerSim:Ea,periodicTrendsSim:za,kineticsRateSim:Ia,solutionEquilibriaSim:Ua,bondingPolaritySim:Wa,organicMechanismSim:an,nuclearSpectroSim:dn,labSafetyAndMatterSim:kn};function ht(a,e){const t=yn[a.tipe];if(!t)return e.textContent=a.caption||"Visual tidak tersedia.",()=>{};const n=document.createElement("div");n.className="space-y-2";const o=document.createElement("div"),d=document.createElement("p");return d.className="text-xs text-muted leading-relaxed",d.textContent=a.caption,n.append(o,d),e.replaceChildren(n),t(a.config||{},o)}function T(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ee(a){return T(a).replace(/==([\s\S]+?)==/g,'<mark class="pk-stabilo">$1</mark>')}function Ct(a){return String(a??"").split("||").map(t=>t.trim()).filter(Boolean).map(t=>T(t).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,'<span class="pk-frac"><span class="pk-frac-num">$1</span><span class="pk-frac-den">$2</span></span>')).map(t=>`<div class="leading-loose">${t}</div>`).join("")}function vn(a){switch(a.tipe){case"prose":return`
        <div class="space-y-2.5">
          ${a.subjudul?`<h3 class="font-serif text-lg font-bold text-ink">${T(a.subjudul)}</h3>`:""}
          ${a.paragraf.map(e=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${ee(e)}</p>`).join("")}
        </div>`;case"formulaBox":return`
        <div class="rounded-xl border-2 border-accent/40 bg-surface overflow-hidden">
          <div class="px-4 py-2 bg-accent/10 border-b border-accent/20 flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-wider font-bold text-accent">${T(a.judul)}</span>
            ${a.kapanDipakai?`<span class="text-[11px] text-muted">${T(a.kapanDipakai)}</span>`:""}
          </div>
          ${a.syarat?`<div data-role="formula-syarat" class="px-4 py-2 bg-subtle/70 border-b border-hairline text-xs text-muted text-center leading-relaxed">
                   <strong class="font-semibold text-ink">Syarat berlaku:</strong> ${ee(a.syarat)}
                 </div>`:""}
          <div class="px-4 py-5 bg-canvas/60 text-center">
            <div class="font-mono text-lg sm:text-xl font-bold tracking-tight text-ink space-y-2">${Ct(a.rumus)}</div>
          </div>
          <div class="px-4 py-3 border-t border-hairline space-y-2">
            <p class="font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">Keterangan Simbol</p>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              ${a.keterangan.map(e=>`<li class="flex items-baseline gap-1.5">
                    <span class="px-1.5 py-0.5 rounded bg-subtle font-mono font-bold text-accent shrink-0">${T(e.simbol)}</span>
                    <span class="text-ink/90">= ${T(e.arti)}${e.satuan?` <span class="font-mono text-muted">(${T(e.satuan)})</span>`:""}</span>
                  </li>`).join("")}
            </ul>
            ${a.catatan?`<p class="pt-2 mt-2 border-t border-hairline text-xs text-amberlab leading-relaxed text-justify"><strong class="font-semibold">Catatan:</strong> ${ee(a.catatan)}</p>`:""}
          </div>
        </div>`;case"comparisonTable":return`
        <div class="rounded-xl border border-hairline bg-surface overflow-hidden">
          ${a.judul?`<div class="px-4 py-2.5 bg-subtle border-b border-hairline font-serif text-base font-bold text-ink">${T(a.judul)}</div>`:""}
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-[13px]">
              <thead class="bg-canvas border-b border-hairline font-mono text-[11px] uppercase text-muted">
                <tr>${a.kolom.map(e=>`<th class="px-3.5 py-2.5 font-semibold whitespace-nowrap">${T(e)}</th>`).join("")}</tr>
              </thead>
              <tbody class="divide-y divide-hairline">
                ${a.baris.map(e=>`<tr class="hover:bg-subtle/40">
                      ${e.map((t,n)=>`<td class="px-3.5 py-2.5 align-top ${n===0?"font-semibold text-ink whitespace-nowrap":"text-ink/90"}">${ee(t)}</td>`).join("")}
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
          ${a.catatan?`<p class="px-4 py-2.5 border-t border-hairline text-xs text-muted bg-canvas/50 text-justify">${ee(a.catatan)}</p>`:""}
        </div>`;case"workedRule":return`
        <div class="rounded-xl border border-hairline bg-surface p-4 sm:p-5 space-y-3">
          <p class="font-serif text-base font-bold text-ink">${T(a.judul)}</p>
          <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed text-justify">
            ${a.langkah.map(e=>`<li>${ee(e)}</li>`).join("")}
          </ol>
          ${a.kesimpulan?`<p class="px-3.5 py-2 rounded-lg status-ok font-mono text-xs font-semibold">${ee(a.kesimpulan)}</p>`:""}
        </div>`;case"misconceptionCards":return`
        <div class="space-y-3">
          ${a.judul?`<h3 class="font-serif text-lg font-bold text-ink">${T(a.judul)}</h3>`:""}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${a.item.map(e=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline border-l-4 border-l-amberlab space-y-2">
                <p class="font-mono text-[10px] uppercase tracking-wider text-amberlab font-bold">Luruskan Miskonsepsi</p>
                <p class="text-xs text-muted line-through">${T(e.salah)}</p>
                <p class="text-sm font-semibold text-ink">${ee(e.benar)}</p>
                <p class="text-xs text-muted leading-relaxed text-justify">${ee(e.alasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"applicationCards":return`
        <div class="space-y-3">
          ${a.judul?`<h3 class="font-serif text-lg font-bold text-ink">${T(a.judul)}</h3>`:""}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${a.item.map(e=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline space-y-1.5">
                ${e.tag?`<span class="inline-block px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-accent font-semibold">${T(e.tag)}</span>`:""}
                <p class="font-serif text-base font-bold text-ink leading-snug">${T(e.konteks)}</p>
                <p class="text-xs text-muted leading-relaxed text-justify">${ee(e.penjelasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"callout":return`
        <div class="p-4 rounded-r-xl border border-hairline border-l-4 ${a.gaya==="warn"?"border-l-amberlab bg-subtle/60":a.gaya==="tip"?"border-l-accent bg-subtle/60":"border-l-hairline bg-surface"} space-y-1">
          <p class="font-mono text-[11px] uppercase tracking-wider font-bold text-ink">${T(a.judul)}</p>
          <p class="text-sm text-ink/90 leading-relaxed text-justify">${ee(a.isi)}</p>
        </div>`;case"selfCheck":return`
        <details class="rounded-xl border border-hairline bg-surface p-4 space-y-2">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Cek Pikiran: ${T(a.pertanyaan)}</summary>
          <p class="pt-2 border-t border-hairline text-xs text-muted leading-relaxed text-justify"><strong>Petunjuk:</strong> ${ee(a.petunjuk)}</p>
        </details>`}}function kt(a,e){const t=a.nodes.find(n=>n.id===e)||a.nodes[0];return`
    <div class="rounded-xl border border-hairline bg-surface p-5 space-y-4" data-role="concept-map">
      <div class="space-y-1">
        <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">Peta Konsep Interaktif</p>
        <h3 class="font-serif text-xl font-bold text-ink">${T(a.judul)}</h3>
        ${a.deskripsi?`<p class="text-xs text-muted">${T(a.deskripsi)}</p>`:""}
      </div>
      <div class="flex flex-wrap gap-2">
        ${a.nodes.map((n,o)=>{const d=(t==null?void 0:t.id)===n.id;return`<button type="button" data-map-node="${T(n.id)}" class="px-3 py-2 rounded-lg border text-xs font-semibold transition-colors text-left ${d?"border-accent bg-accent text-white":"border-hairline bg-canvas text-ink hover:border-accent"}"><span class="font-mono mr-1.5 opacity-80">0${o+1}</span>${T(n.label)}</button>`}).join("")}
      </div>
      ${t?`<div class="p-4 rounded-lg bg-canvas border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
               <div class="space-y-1">
                 <p class="font-semibold text-sm text-ink">${T(t.label)}</p>
                 <p class="text-xs text-muted leading-relaxed text-justify">${ee(t.ringkasan)}</p>
               </div>
               ${typeof t.targetStepIndex=="number"?`<button type="button" data-jump-concept="${t.targetStepIndex}" class="shrink-0 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold">Pelajari →</button>`:""}
             </div>`:""}
    </div>`}function wn(a){var o;const e=a.ringkasanRumus||[],t=a.konstanta||[],n=((o=a.petaKonsep)==null?void 0:o.nodes)||[];return`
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
                 ${e.map(d=>`<div class="p-3 rounded-lg border border-hairline bg-canvas space-y-1">
                       <p class="text-[11px] font-semibold text-accent">${T(d.label)}</p>
                       <div class="font-mono text-sm font-bold text-ink">${Ct(d.rumus)}</div>
                       <p class="text-[11px] text-muted text-justify">${T(d.keterangan)}</p>
                     </div>`).join("")}
               </section>`:""}

        ${t.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Konstanta &amp; Data Acuan</h3>
                 <div class="rounded-lg border border-hairline overflow-hidden">
                   <table class="w-full text-left text-xs">
                     <tbody class="divide-y divide-hairline">
                       ${t.map(d=>`<tr>
                             <td class="px-3 py-2 font-mono font-bold text-accent whitespace-nowrap">${T(d.simbol)}</td>
                             <td class="px-3 py-2 font-mono text-ink">${T(d.nilai)}</td>
                             <td class="px-3 py-2 text-muted text-[11px]">${T(d.catatan||"")}</td>
                           </tr>`).join("")}
                     </tbody>
                   </table>
                 </div>
               </section>`:""}

        ${n.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Navigasi Peta Konsep</h3>
                 <div class="space-y-1.5">
                   ${n.map((d,r)=>`<button type="button" data-drawer-jump="${typeof d.targetStepIndex=="number"?d.targetStepIndex:r}" class="w-full text-left p-2.5 rounded-lg border border-hairline bg-canvas hover:border-accent transition-colors space-y-0.5">
                         <p class="text-xs font-semibold text-ink"><span class="font-mono text-accent mr-1.5">0${r+1}</span>${T(d.label)}</p>
                         <p class="text-[11px] text-muted line-clamp-2">${T(d.ringkasan)}</p>
                       </button>`).join("")}
                 </div>
               </section>`:""}
        <p class="text-[11px] text-muted border-t border-hairline pt-3">Drawer ini hanya memuat rumus, konstanta, dan kerangka konsep—tidak menampilkan kunci jawaban soal.</p>
      </aside>
    </div>`}const $n="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function $(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Fn(a){return a==="teori"?"Soal Teori":a==="penerapan"?"Penerapan":"Perhitungan"}function Cn(a,e){var qe,Je,Qe,Ue,Ge,_e,Ve,Ze,We,Ye,Xe,et,tt,at,nt;const t=!!a.praktikum,n=!t&&!!a.ayatOfTheDay,o=!!((qe=a.ringkasanRumus)!=null&&qe.length||(Je=a.konstanta)!=null&&Je.length||(Ue=(Qe=a.petaKonsep)==null?void 0:Qe.nodes)!=null&&Ue.length),d=t?[{key:"fenomena",label:"Fenomena"},{key:"konsep",label:"Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"praktikum",label:"Praktikum & LKPD"},{key:"latihan",label:"Latihan Mandiri"},{key:"evaluasi",label:"Evaluasi & Kirim"}]:[{key:"fenomena",label:"Fenomena & Peta"},{key:"konsep",label:"Materi & Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"latihan",label:"Latihan Uraian"},{key:"evaluasi",label:"Evaluasi PG"},{key:"refleksi-kirim",label:"Refleksi & Kirim"}],r=v=>d.findIndex(M=>M.key===v);let s=!n,i=0,l=0,p=(Ve=(_e=(Ge=a.petaKonsep)==null?void 0:Ge.nodes)==null?void 0:_e[0])==null?void 0:Ve.id,c=null;const m=`pk_quiz_draft_${a.id}`,x=a.evaluasi.map(()=>null);let u=null;const f=n&&a.ayatOfTheDay?`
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
              Kelas ${$(a.meta.kelas)} &middot; Fase ${$(a.meta.fase)}${a.meta.semester?` &middot; Semester ${$(a.meta.semester)}`:""} &middot; ${a.meta.estimasiMenit} menit
            </p>
            <h1 class="font-serif text-3xl sm:text-5xl font-bold leading-tight text-ink">${$(a.meta.judul)}</h1>
            <p class="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">${$(a.meta.subjudul)}</p>
          </div>
          <div class="p-5 sm:p-7 rounded-2xl bg-surface border border-hairline space-y-3.5 text-center" data-role="ayat-of-the-day">
            <p class="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">Ayat of the Day &middot; Tadabbur Ilmiah</p>
            <p class="font-arabic text-2xl sm:text-[28px] text-ink leading-loose">${$(a.ayatOfTheDay.arab)}</p>
            <p class="text-sm sm:text-[15px] italic text-ink/90 max-w-2xl mx-auto leading-relaxed">${$(a.ayatOfTheDay.arti)}</p>
            <p class="font-mono text-xs text-muted">${$(a.ayatOfTheDay.sumber)}</p>
            ${a.ayatOfTheDay.tadabbur?`<p class="pt-3 border-t border-hairline text-xs sm:text-sm text-muted max-w-2xl mx-auto leading-relaxed text-justify">${$(a.ayatOfTheDay.tadabbur)}</p>`:""}
          </div>
          <div class="pt-2">
            <button type="button" data-action="start-learning" class="px-8 py-3 rounded-xl bg-accent text-white font-semibold text-sm shadow-sm hover:opacity-95 transition-opacity">
              Mulai Belajar →
            </button>
          </div>
        </div>
      </div>
    </section>`:"";e.innerHTML=`
    ${f}
    <div data-role="reader-shell" class="${s?"":"hidden "}pk-reader-enter">
      <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div class="min-w-0">
            <div class="flex items-center gap-3">
              <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Alur Belajar</a>
              ${n?'<button type="button" data-action="show-cover" class="text-xs text-muted hover:text-accent">Pembuka</button>':""}
            </div>
            <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${$(a.meta.judul)}</h1>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${o?'<button type="button" data-role="open-ref" class="px-3 py-1.5 rounded-lg border border-accent/40 bg-subtle/60 text-accent text-xs font-semibold hover:bg-accent hover:text-white transition-colors">Rumus &amp; Peta</button>':""}
            <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
          </div>
        </div>
        <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto" aria-label="Tahapan pembelajaran">
          ${d.map((v,M)=>`
            <button type="button" data-stage-btn="${M}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
              <span class="font-mono tabular-nums mr-1.5">0${M+1}</span>${$(v.label)}
            </button>`).join("")}
        </nav>
      </header>
      <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        ${d.map((v,M)=>`<section data-stage-panel="${M}" data-stage-key="${v.key}" class="${M===0?"":"hidden "}space-y-6"></section>`).join("")}
        <div class="mt-10 pt-5 border-t border-hairline flex items-center justify-between">
          <button type="button" data-nav="prev" class="px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium disabled:opacity-40">Sebelumnya</button>
          <span data-role="stage-indicator" class="font-mono tabular-nums text-xs text-muted"></span>
          <button type="button" data-nav="next" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium disabled:opacity-40">Lanjut</button>
        </div>
      </main>
    </div>
    ${o?wn(a):""}
  `;const b=v=>e.querySelector(`[data-stage-key="${v}"]`),h=b("fenomena"),k=!!!a.ayatOfTheDay&&t&&!!a.fenomena.integrasiIslam;h.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono tabular-nums text-xs uppercase tracking-wider text-accent">
          Kelas ${$(a.meta.kelas)} &middot; Fase ${$(a.meta.fase)}${a.meta.semester?` &middot; Semester ${$(a.meta.semester)}`:""} &middot; ${a.meta.estimasiMenit} menit
        </p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${$(a.fenomena.pertanyaanPemantik)}</h2>
        ${a.fenomena.narasi.map(v=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${ee(v)}</p>`).join("")}
        ${k&&a.fenomena.integrasiIslam?`<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${$(a.fenomena.integrasiIslam.arab)}</p>
                <p class="text-xs italic text-muted">${$(a.fenomena.integrasiIslam.arti)} (${$(a.fenomena.integrasiIslam.sumber)})</p>
              </blockquote>`:""}
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
    ${(Ze=a.meta.tujuanPembelajaran)!=null&&Ze.length||(We=a.meta.prasyarat)!=null&&We.length||(Ye=a.meta.kataKunci)!=null&&Ye.length?`<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
             ${(Xe=a.meta.tujuanPembelajaran)!=null&&Xe.length?`<div class="lg:col-span-7 p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
                      <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-bold">Tujuan Pembelajaran</p>
                      <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed">
                        ${a.meta.tujuanPembelajaran.map(v=>`<li>${$(v)}</li>`).join("")}
                      </ol>
                    </div>`:""}
             <div class="${(et=a.meta.tujuanPembelajaran)!=null&&et.length?"lg:col-span-5":"lg:col-span-12"} p-5 rounded-xl bg-surface border border-hairline space-y-3">
               ${(tt=a.meta.prasyarat)!=null&&tt.length?`<div class="space-y-1.5">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Prasyarat</p>
                        <ul class="list-disc pl-4 space-y-1 text-xs text-ink/90">
                          ${a.meta.prasyarat.map(v=>`<li>${$(v)}</li>`).join("")}
                        </ul>
                      </div>`:""}
               ${(at=a.meta.kataKunci)!=null&&at.length?`<div class="space-y-1.5 pt-2 border-t border-hairline">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Kata Kunci</p>
                        <div class="flex flex-wrap gap-1.5">
                          ${a.meta.kataKunci.map(v=>`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[11px] text-ink">${$(v)}</span>`).join("")}
                        </div>
                      </div>`:""}
             </div>
           </div>`:""}
    ${a.petaKonsep?`<div data-role="concept-map-slot">${kt(a.petaKonsep,p)}</div>`:""}
  `;const y=h.querySelector('[data-role="phenomenon-slot"]');ht({tipe:"phenomenonFigure",config:a.fenomena.gambar,caption:a.fenomena.gambar.caption},y);const w=b("konsep"),C=()=>{var ye;c&&(c(),c=null);const v=a.langkahKonsep[l];if(!v){w.innerHTML='<p class="text-sm text-muted">Belum ada langkah konsep untuk materi ini.</p>';return}const M=v.layout||(v.visual?"split":"wide"),G=(v.blok||[]).map(vn).join(""),I=`
      ${v.paragraf.map(ue=>`<p class="text-[15px] leading-relaxed text-ink/90 text-justify">${ee(ue)}</p>`).join("")}
      ${(ye=v.poinKunci)!=null&&ye.length?`<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${v.poinKunci.map(ue=>`<li>${$(ue)}</li>`).join("")}</ul>`:""}
      ${G}
      ${v.miskonsepsi?`<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
              <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
              <p class="text-xs text-muted line-through">${$(v.miskonsepsi.salah)}</p>
              <p class="text-sm font-semibold text-ink">${$(v.miskonsepsi.benar)}</p>
              <p class="text-xs text-muted">${$(v.miskonsepsi.alasan)}</p>
            </div>`:""}
      ${v.cekPaham?`<div class="pt-3 border-t border-hairline text-xs space-y-1">
              <p class="font-semibold text-ink">Cek Pikiran: ${$(v.cekPaham.pertanyaan)}</p>
              <p class="text-muted">${$(v.cekPaham.petunjuk)}</p>
            </div>`:""}
    `,X=`
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
        <p class="font-mono tabular-nums text-xs text-muted">Sub-materi ${l+1} / ${a.langkahKonsep.length}</p>
        <div class="flex flex-wrap gap-1.5">
          ${a.langkahKonsep.map((ue,xe)=>`<button type="button" data-concept-btn="${xe}" title="${$(ue.judul)}" class="min-w-[28px] h-7 px-2 rounded border text-xs font-mono tabular-nums ${xe===l?"bg-accent text-white border-accent font-bold":"border-hairline bg-surface text-muted hover:border-accent"}">${xe+1}</button>`).join("")}
        </div>
      </div>
    `;let le="";M==="wide"?le=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${$(v.judul)}</h2>
          ${v.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="space-y-5">${I}</div>
        </div>
      `:M==="visual-top"?le=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${$(v.judul)}</h2>
          ${v.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="max-w-4xl space-y-5">${I}</div>
        </div>
      `:le=`
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="${v.visual?"lg:col-span-6 order-2 lg:order-1":"lg:col-span-12"} space-y-4">
            <h2 class="font-serif text-2xl font-bold leading-snug">${$(v.judul)}</h2>
            ${I}
          </div>
          ${v.visual?'<div class="lg:col-span-6 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
        </div>
      `;const he=`
      <div class="pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2 text-xs">
        <button type="button" data-concept-nav="prev" ${l===0?"disabled":""} class="px-3 py-1.5 rounded-lg border border-hairline bg-surface font-medium disabled:opacity-40 hover:border-accent">← Sub-materi Sebelumnya</button>
        <button type="button" data-concept-nav="next" ${l>=a.langkahKonsep.length-1?"disabled":""} class="px-3 py-1.5 rounded-lg border border-accent/50 bg-surface text-accent font-semibold disabled:opacity-40 hover:bg-accent hover:text-white transition-colors">Sub-materi Berikutnya →</button>
      </div>
    `;w.innerHTML=`${X}${le}${he}`;const pe=w.querySelector('[data-role="concept-visual"]');pe&&v.visual&&(c=ht(v.visual,pe))};C();const B=b("contoh");B.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap (meliputi soal perhitungan, teori, dan penerapan). Buka tiap pembahasan setelah mencoba menalar sendiri.</p>
    </div>
    ${a.contohSoal.map((v,M)=>{var G;return`
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="font-mono tabular-nums text-xs text-accent font-semibold">Contoh ${M+1} &middot; ${$(v.judul)}</p>
          ${v.kategori?`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] font-semibold text-ink">${Fn(v.kategori)}</span>`:""}
        </div>
        <p class="text-[15px] leading-relaxed font-medium">${$(v.soal)}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2.5 text-sm">
            ${(G=v.diketahui)!=null&&G.length?`<p><strong class="text-ink">Diketahui:</strong> ${v.diketahui.map($).join("; ")}</p>`:""}
            <p><strong class="text-ink">Strategi:</strong> ${$(v.strategi)}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs leading-relaxed">${v.langkahPenyelesaian.map(I=>`<li>${$(I)}</li>`).join("")}</ol>
            <p class="pt-2 px-3 py-2 rounded-lg status-ok font-semibold font-mono text-xs">Jawaban Akhir: ${$(v.jawabanAkhir)}</p>
          </div>
        </details>
      </article>`}).join("")}
  `;const F=(nt=a.praktikum)!=null&&nt.labFile?$t(a.praktikum.labFile):null,E=b("praktikum");E&&a.praktikum&&(E.innerHTML=`
      <div class="space-y-1">
        <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
        <p class="text-sm text-muted">${$(a.praktikum.petunjuk)}</p>
      </div>
      ${F?`<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="font-semibold text-sm">${$(a.praktikum.judulLab||"Laboratorium Virtual Terkait")}</p>
                <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
              </div>
              <div class="flex gap-2">
                <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
                <a data-role="lab-link" href="${$(F)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
              </div>
              <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
                <iframe data-role="inline-lab-frame" title="${$(a.praktikum.judulLab||"Simulasi Laboratorium Virtual")}" sandbox="${$n}" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
              </div>
            </div>`:""}
      <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
        <table class="w-full text-left text-xs">
          <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
            <tr>${a.praktikum.tabelLkpd.kolom.map(v=>`<th class="p-3">${$(v)}</th>`).join("")}</tr>
          </thead>
          <tbody class="divide-y divide-hairline">
            ${a.praktikum.tabelLkpd.baris.map((v,M)=>`
              <tr>
                <td class="p-3 font-medium text-ink">${$(v.label)}${v.sublabel?`<div class="text-[11px] text-muted">${$(v.sublabel)}</div>`:""}</td>
                ${Array.from({length:v.jumlahInput},(G,I)=>`<td class="p-2"><input type="text" id="lkpd-obs-r${M+1}-c${I+1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="space-y-4">
        ${a.praktikum.esaiAnalisis.map(v=>`
          <div class="space-y-1.5">
            <label for="${$(v.id)}" class="block text-sm font-semibold">${$(v.pertanyaan)}</label>
            <textarea id="${$(v.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${$(v.placeholder)}"></textarea>
          </div>`).join("")}
      </div>
    `);const O=a.latihanMandiri.some(v=>v.tipe==="hitungan"),R=b("latihan");R.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">${t?"Latihan Soal Mandiri":`Latihan Soal Uraian (${a.latihanMandiri.length} Soal)`}</h2>
      <p class="text-sm text-muted">
        ${t?"Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.":O?"Untuk soal perhitungan, kamu cukup menghitung di kertas lalu menuliskan <strong>Diketahui</strong>, <strong>Rumus yang Dipakai</strong>, dan <strong>Hasil Akhir</strong> agar analisis AI tepat dan adil.":"Tuliskan penjelasan, alasan ilmiah, atau langkah analisis Anda dengan jelas. Seluruh jawaban tersimpan otomatis untuk dianalisis AI."}
      </p>
    </div>
    ${a.latihanMandiri.map((v,M)=>v.tipe==="hitungan"?`
          <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3" data-calc-group="${$(v.id)}">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-mono tabular-nums text-accent font-semibold">Uraian ${M+1} · Hitungan Terstruktur</span>
              <span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-muted">${$(v.kategori)}</span>
            </div>
            <p class="text-[15px] leading-relaxed font-medium text-ink">${$(v.soal)}</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div class="space-y-1">
                <label for="${$(v.id)}-diketahui" class="block font-mono text-[11px] font-semibold text-muted">1. Diketahui</label>
                <input id="${$(v.id)}-diketahui" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: m = 11 g, Mr = 44" />
              </div>
              <div class="space-y-1">
                <label for="${$(v.id)}-rumus" class="block font-mono text-[11px] font-semibold text-muted">2. Rumus / Konsep</label>
                <input id="${$(v.id)}-rumus" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: n = m / Mr" />
              </div>
              <div class="space-y-1">
                <label for="${$(v.id)}-hasil" class="block font-mono text-[11px] font-semibold text-muted">3. Hasil Akhir &amp; Satuan</label>
                <input id="${$(v.id)}-hasil" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: 0,25 mol" />
              </div>
            </div>
          </div>`:`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-mono tabular-nums text-accent font-semibold">${t?`Latihan ${M+1}`:`Uraian ${M+1} · Konsep`}</span>
            <span class="text-muted">${$(v.kategori)}</span>
          </div>
          <label for="${$(v.id)}" class="block text-[15px] leading-relaxed">${$(v.soal)}</label>
          <textarea id="${$(v.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan penjelasan dan alasan ilmiah Anda..."></textarea>
        </div>`).join("")}
  `;const S=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-serif text-2xl font-bold">${t?"Evaluasi &amp; Pengumpulan Final":`Evaluasi Pilihan Ganda (${a.evaluasi.length} Soal)`}</h2>
        <p class="text-sm text-muted">Pilih satu jawaban paling tepat. Kunci jawaban dan skor tidak ditampilkan saat pengerjaan.</p>
      </div>
      <span data-role="quiz-progress" class="font-mono tabular-nums text-xs px-3 py-1.5 rounded-full bg-subtle border border-hairline">Terjawab: 0 / ${a.evaluasi.length}</span>
    </div>
    <div class="space-y-4">
      ${a.evaluasi.map((v,M)=>`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <p class="text-[15px] font-medium"><span class="font-mono tabular-nums text-accent mr-2">${M+1}.</span>${$(v.q)}</p>
          <div class="grid grid-cols-1 gap-2">
            ${v.options.map((G,I)=>`
              <button type="button" data-quiz-opt="${M}-${I}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65+I)}.</span>${$(G)}
              </button>`).join("")}
          </div>
        </div>`).join("")}
    </div>
  `,H=`
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${a.refleksi.map(v=>`
        <div class="space-y-1">
          <label for="${$(v.id)}" class="block text-sm font-medium">${$(v.pertanyaan)}</label>
          <textarea id="${$(v.id)}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
        </div>`).join("")}
    </div>
  `,P=`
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
  `,Q=b("evaluasi");if(t)Q.innerHTML=`${S}${H}${P}`;else{Q.innerHTML=S;const v=b("refleksi-kirim");v.innerHTML=`${H}${P}`}const V=()=>{a.evaluasi.forEach((G,I)=>{const X=x[I];e.querySelectorAll(`[data-quiz-opt^="${I}-"]`).forEach(le=>{const he=le,pe=X!==null&&he.dataset.quizOpt===`${I}-${X}`;he.className=pe?"text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold":"text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent"})});const v=x.filter(G=>G!==null).length,M=e.querySelector('[data-role="quiz-progress"]');M&&(M.textContent=`Terjawab: ${v} / ${a.evaluasi.length}`)},j=()=>{try{localStorage.setItem(m,JSON.stringify(x))}catch{}},N=()=>{try{const v=localStorage.getItem(m);if(!v)return;const M=JSON.parse(v);if(!Array.isArray(M))return;a.evaluasi.forEach((G,I)=>{const X=M[I];typeof X=="number"&&Number.isInteger(X)&&X>=0&&X<G.options.length&&(x[I]=X)})}catch{}},W=()=>{try{localStorage.removeItem(m)}catch{}};Dt(a.id),N(),V();const ie=v=>{const M=e.querySelector('[data-role="ref-drawer"]');M&&M.classList.toggle("hidden",!v)},oe=()=>{e.querySelectorAll("[data-stage-panel]").forEach((G,I)=>{G.classList.toggle("hidden",I!==i)}),e.querySelectorAll("[data-stage-btn]").forEach((G,I)=>{G.className=I===i?"shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),e.querySelector('[data-role="stage-indicator"]').textContent=`Tahap ${i+1} / ${d.length}`;const v=e.querySelector('[data-nav="prev"]'),M=e.querySelector('[data-nav="next"]');v&&(v.disabled=i===0),M&&(M.disabled=i===d.length-1)};e.addEventListener("input",()=>Ot(a.id)),e.addEventListener("click",async v=>{var it,rt,st,ot,lt,dt;const M=v.target;if(M.closest('[data-action="start-learning"]')){s=!0,(it=e.querySelector('[data-role="opening-cover"]'))==null||it.classList.add("hidden"),(rt=e.querySelector('[data-role="reader-shell"]'))==null||rt.classList.remove("hidden"),oe(),(st=window.scrollTo)==null||st.call(window,{top:0,behavior:"smooth"});return}if(M.closest('[data-action="show-cover"]')){s=!1,(ot=e.querySelector('[data-role="opening-cover"]'))==null||ot.classList.remove("hidden"),(lt=e.querySelector('[data-role="reader-shell"]'))==null||lt.classList.add("hidden"),(dt=window.scrollTo)==null||dt.call(window,{top:0,behavior:"smooth"});return}if(M.closest('[data-action="toggle-theme"]')||M.closest("#theme-toggle")){const q=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",q?"dark":"light")}catch{}return}if(M.closest('[data-role="open-ref"]')){ie(!0);return}if(M.closest('[data-role="close-ref"]')||M.closest('[data-role="ref-backdrop"]')){ie(!1);return}const G=M.closest("[data-drawer-jump]");if((G==null?void 0:G.dataset.drawerJump)!==void 0){const q=r("konsep");q>=0&&(i=q,l=Math.max(0,Math.min(a.langkahKonsep.length-1,Number(G.dataset.drawerJump))),C(),oe()),ie(!1);return}const I=M.closest("[data-map-node]");if(I!=null&&I.dataset.mapNode&&a.petaKonsep){p=I.dataset.mapNode;const q=e.querySelector('[data-role="concept-map-slot"]');q&&(q.innerHTML=kt(a.petaKonsep,p));return}const X=M.closest("[data-jump-concept]");if((X==null?void 0:X.dataset.jumpConcept)!==void 0){const q=r("konsep");q>=0&&(i=q,l=Math.max(0,Math.min(a.langkahKonsep.length-1,Number(X.dataset.jumpConcept))),C(),oe());return}const le=M.closest("[data-stage-btn]");if(le){i=Number(le.dataset.stageBtn),oe();return}const he=M.closest("[data-concept-btn]");if(he){l=Number(he.dataset.conceptBtn),C();return}const pe=M.closest("[data-concept-nav]");if(pe){pe.dataset.conceptNav==="prev"&&l>0&&l--,pe.dataset.conceptNav==="next"&&l<a.langkahKonsep.length-1&&l++,C();return}const ye=M.closest("[data-nav]");if(ye){ye.dataset.nav==="prev"&&i>0&&i--,ye.dataset.nav==="next"&&i<d.length-1&&i++,oe();return}if(M.closest('[data-role="toggle-lab"]')&&F){const q=e.querySelector('[data-role="inline-lab-wrap"]'),te=e.querySelector('[data-role="inline-lab-frame"]'),de=q.classList.contains("hidden");q.classList.toggle("hidden",!de),de&&!te.src&&(te.src=F);return}const ue=M.closest("[data-quiz-opt]");if(ue){const[q,te]=String(ue.dataset.quizOpt).split("-").map(Number);x[q]=te,j(),V();return}const xe=M.closest("#pk-check");if(xe){if(xe.disabled)return;const q=e.querySelector("#portal-submission-status"),te=e.querySelector("#pk-class-code").value.trim(),de=e.querySelector("#pk-student-name").value.trim(),ae=e.querySelector('[data-role="verified-fields"]'),ce=e.querySelector("#btn-submit-db");if(!te||!de){u=null,ae==null||ae.classList.add("hidden"),ce.disabled=!0,q.textContent="Isi kode kelas dan nama lengkap terlebih dahulu.";return}xe.disabled=!0,q.textContent="Memeriksa kode kelas dan nama...";try{const Z=await Kt(a.id,te,de);if(!Z.success)throw new Error(String(Z.message||"Verifikasi gagal."));const ct=Z.due?new Date(String(Z.due)).getTime():NaN,Mt=Number.isFinite(ct)&&Date.now()>ct&&!Z.allowLate;if(!Z.stored&&(Z.open===!1||Mt)){u=null,ae==null||ae.classList.add("hidden"),ce.disabled=!0,q.textContent="Pengumpulan ditutup atau tenggat telah berakhir. Hubungi guru.";return}u={assignmentId:String(Z.assignmentId||""),classCode:te.toUpperCase(),studentAccessCode:String(Z.studentAccessCode||te.toUpperCase()),name:String(Z.name||de),className:String(Z.className||""),nis:String(Z.nis||""),revision:Number(Z.revision||0)},e.querySelector("#student-name").value=u.name,e.querySelector("#student-class").value=u.className,e.querySelector("#student-nis").value=u.nis,ae==null||ae.classList.remove("hidden"),ce.disabled=!!Z.stored,q.textContent=Z.stored?`Jawaban atas nama ${u.name} sudah final (${Z.submissionId}).`:`Terverifikasi: ${u.name} (${u.className}). Siap mengumpulkan.`}catch(Z){u=null,ae==null||ae.classList.add("hidden"),ce.disabled=!0,q.textContent=Z instanceof Error?Z.message:"Verifikasi gagal."}finally{xe.disabled=!1}return}const ve=M.closest("#btn-submit-db");if(ve&&u&&!ve.disabled){const q=e.querySelector("#portal-submission-status");ve.disabled=!0;try{const te=It(a.id,a.meta.judul,x,a.evaluasi,u,a.latihanMandiri),de=`${u.assignmentId}|${u.name.toLowerCase()}|${u.studentAccessCode}|${u.revision}`,ae={...te,assignmentId:u.assignmentId,classCode:u.classCode,studentName:u.name,studentAccessCode:u.studentAccessCode,assignmentRevision:u.revision,submissionId:await mt(de),receiptToken:await mt("receipt|"+de),submittedAt:new Date().toISOString()};q.textContent="Mengirim jawaban final...";const ce=await qt(ae);if(!ce.success||!ce.stored)throw new Error(ce.message||"Server menolak kiriman.");Pt(a.id),W(),q.textContent=`Tersimpan dan dikunci. Bukti: ${ce.submissionId}`}catch(te){ve.disabled=!1,q.textContent=te instanceof Error?te.message:"Pengiriman gagal."}}}),oe()}const Mn="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function se(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function yt(a,e){a.innerHTML=`
    <div class="max-w-2xl mx-auto p-10 space-y-4">
      <h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1>
      <p class="text-sm text-muted leading-relaxed">${se(e)}</p>
      <div class="flex flex-wrap gap-2">
        <button type="button" data-action="retry-material" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold">Coba Muat Ulang</button>
        <a href="./index.html" class="inline-block px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium hover:border-accent">Kembali ke Alur Belajar</a>
      </div>
    </div>
  `;const t=a.querySelector('[data-action="retry-material"]');t&&t.addEventListener("click",()=>window.location.reload())}async function vt(a,e,t){var n;try{const[o,d]=await Promise.all([At(),Et()]);if(!o.length)return;const r=(d==null?void 0:d.hidden)||{},s=Array.isArray(d==null?void 0:d.learningOrder)&&d.learningOrder.length>0?new Set(d.learningOrder):null,i=o.filter(g=>!(r[g.id]||g.mediaId&&r[g.mediaId]||s&&!s.has(g.id)&&!(g.mediaId&&s.has(g.mediaId)))),l=Lt(i,d),{current:p,prev:c,next:m}=St(l,a);if(!p)return;const x=se(p.chapter.name.split(":")[0]||p.chapter.name),u=`${se(p.gradeLabel)} · ${x} · Materi ${p.stepInChapter} dari ${p.totalInChapter}`;if(e==="json"){const g=t.querySelector("header > div");if(g){const y=document.createElement("p");y.dataset.role="curriculum-breadcrumb",y.className="font-mono tabular-nums text-[11px] text-muted truncate mt-0.5",y.textContent=u,(n=g.querySelector(".min-w-0"))==null||n.appendChild(y)}const k=t.querySelector("main");if(k){const y=document.createElement("nav");y.dataset.role="adjacent-materials",y.setAttribute("aria-label","Navigasi urutan materi"),y.className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch",y.innerHTML=`
          ${c?`<a href="${se(we(c))}" class="p-3.5 rounded-xl border border-hairline bg-surface hover:border-accent transition-colors text-left space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">← Materi Sebelumnya</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${se(c.title??"")}</span>
                 </a>`:'<div class="hidden sm:block"></div>'}
          <a href="./index.html" class="px-4 py-3 rounded-xl border border-hairline bg-subtle/60 hover:border-accent transition-colors flex items-center justify-center text-xs font-mono font-semibold text-accent">
            Lihat Alur Belajar
          </a>
          ${m?`<a href="${se(we(m))}" class="p-3.5 rounded-xl border border-accent/40 bg-surface hover:border-accent transition-colors text-left sm:text-right space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-accent">Materi Selanjutnya →</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${se(m.title??"")}</span>
                 </a>`:`<div class="p-3.5 rounded-xl border border-hairline bg-subtle/40 text-left sm:text-right flex flex-col justify-center">
                   <span class="font-mono text-[10px] uppercase tracking-wider text-muted">Akhir Jalur</span>
                   <span class="text-xs text-muted">Semua materi berurutan selesai.</span>
                 </div>`}
        `,k.appendChild(y)}return}const f=t.querySelector('[data-role="legacy-breadcrumb"]');f&&(f.textContent=u);const b=document.createElement("div");b.dataset.role="adjacent-materials",b.className="border-t border-hairline bg-surface px-4 py-2 flex items-center justify-between gap-3 text-xs",b.innerHTML=`
      ${c?`<a href="${se(we(c))}" class="text-muted hover:text-accent truncate max-w-[40%]">← ${se(c.title??"")}</a>`:'<span class="text-muted">Awal Alur</span>'}
      <a href="./index.html" class="font-mono text-accent font-semibold shrink-0">Alur Belajar</a>
      ${m?`<a href="${se(we(m))}" class="text-accent font-medium hover:underline truncate max-w-[40%]">${se(m.title??"")} →</a>`:'<span class="text-muted">Akhir Alur</span>'}
    `,t.appendChild(b);const h=t.querySelector("#legacy-frame");h&&(h.className="w-full h-[calc(100vh-84px)] border-0 bg-white")}catch{}}try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}const fe=document.getElementById("reader-app"),He=new URLSearchParams(window.location.search),Ie=He.get("id")||"",wt=He.get("media")||"",Bn=He.get("file")||"",An=He.get("title")||"";fe.innerHTML='<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>';Bt({id:Ie,mediaId:wt,file:Bn,title:An}).then(a=>{if(!a.success){yt(fe,a.message);return}if(a.format==="json"){if(document.title=`${a.content.meta.judul} · PortalKimia`,Cn(a.content,fe),a.source==="fallback"){const t=fe.querySelector("main");if(t){const n=document.createElement("div");n.dataset.role="fallback-notice",n.className="mb-6 px-4 py-2.5 rounded-xl border border-amberlab/40 bg-subtle text-xs text-ink leading-relaxed",n.textContent="Server Google sedang lambat/terputus — menampilkan salinan cadangan materi. Pengumpulan tugas ke guru tetap membutuhkan koneksi ke script.google.com.",t.insertBefore(n,t.firstChild)}}vt({id:Ie,mediaId:wt||a.content.id,title:a.content.meta.judul},"json",fe);return}document.title=`${a.title} · PortalKimia (Edisi Klasik)`,fe.innerHTML=`
      <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-3 min-w-0">
          <a href="./index.html" class="text-accent font-medium hover:underline shrink-0">← Alur Belajar</a>
          <span data-role="legacy-breadcrumb" class="font-mono text-[11px] text-muted truncate"></span>
        </div>
        <span class="font-mono text-muted shrink-0">Mode Edisi Klasik</span>
      </div>
      <iframe id="legacy-frame" sandbox="${Mn}" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
    `;const e=document.getElementById("legacy-frame");e.srcdoc=Nt(a.html),vt({id:Ie,title:a.title},"legacy",fe)}).catch(a=>{yt(fe,a instanceof Error?a.message:"Terjadi kesalahan saat memuat materi.")});
