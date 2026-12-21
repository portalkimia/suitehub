import{L as oe,G as me,b as De,a as Ke,f as Oe}from"./gasApi-Diybj0Xu.js";import{b as Ue,f as _e,a as se}from"./curriculum-CzmBArlg.js";const Ve=/(Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)/i;function Ie(e){const t=String(e||"").trim();if(!t||/^javascript:/i.test(t)||/^data:/i.test(t))return null;const n=t.match(Ve);if(n&&n[1])return oe+n[1];const a=t.replace(new RegExp(`^(${Ge(oe)})+`,"i"),"").replace(/^\.?\//,"");return/^https?:\/\//i.test(a)?a:/^[A-Za-z0-9_-]+\.html$/i.test(a)?oe+a:null}function Qe(e){return String(e||"").replace(/href=(["'])([^"']*(?:Lab_[A-Za-z0-9_]+_DeepDive\.html|LaboratoriumVirtual\.html)[^"']*)\1/gi,(t,n,a)=>{const l=Ie(a);return l?`href=${n}${l}${n}`:t})}function Ge(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const xe="pk_draft_fields_",Re=2e4,Ze=12e3;function Xe(){const e=new Uint8Array(24);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function _(e){const t=document.getElementById(e);return((t==null?void 0:t.value)||"").trim()}function Ae(e){const t=document.createElement("div");return t.innerHTML=String(e||""),(t.textContent||"").trim()}function Ye(e){try{const t={};document.querySelectorAll("input[id], textarea[id], select[id]").forEach(n=>{const a=n;/^(password|file|hidden|button|submit|reset|range|radio|checkbox)$/i.test(a.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(a.id)||a.value&&(t[a.id]=a.value)}),localStorage.setItem(xe+e,JSON.stringify(t))}catch{}}function We(e){try{const t=localStorage.getItem(xe+e);if(!t)return;const n=JSON.parse(t);Object.entries(n).forEach(([a,l])=>{const s=document.getElementById(a);s&&!s.value&&typeof l=="string"&&(s.value=l)})}catch{}}function et(e){try{localStorage.removeItem(xe+e)}catch{}}function tt(e,t,n,a,l){const s={nama:_("student-name")||_("pk-student-name")||(l==null?void 0:l.name)||"",kelas:_("student-class")||(l==null?void 0:l.className)||_("pk-class-code")||"",nis:_("student-nis")||_("student-no")||(l==null?void 0:l.nis)||"",tanggal:_("student-date")};if(!s.nama||!s.kelas)throw new Error("Isi nama lengkap dan kelas sebelum mengirim.");const r={kuis:[],esai:{},lks:{},refleksi:{},isianLain:{}};let m=0;a.forEach((u,c)=>{const i=n[c]??null,h=i!==null&&i===u.answer;h&&m++,r.kuis.push({nomor:c+1,pertanyaan:Ae(u.q),pilihan:i,jawaban:i===null?"":Ae(u.options[i]||""),benar:h})}),document.querySelectorAll("input[id], textarea[id], select[id]").forEach(u=>{const c=u;if(/^(password|file|hidden|button|submit|reset)$/i.test(c.type||"")||/^(student-(name|class|nis|no|date)$|pk-)/.test(c.id))return;const i=c.id.replace(/^mob-/,""),h=/^(checkbox|radio)$/.test(c.type)?c.checked?c.value:"":c.value,f=/essay|esai/i.test(i)?r.esai:/^(obs-|lks-|lkpd-)/.test(i)?r.lks:/reflec|refleksi|^ref-/.test(i)?r.refleksi:r.isianLain;(!(i in f)||h!=="")&&(f[i]=h)}),document.querySelectorAll("[data-calc-group]").forEach(u=>{const c=u.getAttribute("data-calc-group")||"";if(!c)return;const i=_(`${c}-diketahui`),h=_(`${c}-rumus`),f=_(`${c}-hasil`);i||h||f?r.esai[c]=[`Diketahui: ${i||"-"}`,`Rumus/Konsep: ${h||"-"}`,`Hasil Akhir: ${f||"-"}`].join(`
`):c in r.esai||(r.esai[c]="")});const p=a.length?Math.round(m/a.length*100):0,d=[t,`${s.nama} | ${s.kelas}`,`Nilai kuis: ${p}`,...["esai","lks","isianLain","refleksi"].map(u=>`${u.toUpperCase()}
`+Object.entries(r[u]).map(([c,i])=>`${c}: ${i}`).join(`
`))].join(`

`);return{schemaVersion:3,mediaVersion:"submission-v3-final",mediaId:e,materi:t,siswa:s,nilai:{skorKuis:p,benar:m,total:a.length},jawaban:r,laporanTeks:d}}async function He(e){const t=new TextEncoder().encode(e),n=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(n),a=>a.toString(16).padStart(2,"0")).join("").slice(0,48)}async function at(e,t,n){const a=t.trim().toUpperCase(),l=await fetch(me,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(Re),body:JSON.stringify({action:"studentAccess",mediaId:e,classCode:a,studentAccessCode:a,studentName:n})});if(!l.ok)throw new Error(`HTTP ${l.status}`);return l.json()}function nt(e,t){return new Promise((n,a)=>{const l="pkReceipt_"+Xe(),s=window,r=document.createElement("script"),m=()=>{clearTimeout(p),r.remove(),delete s[l]},p=setTimeout(()=>{m(),a(new Error("Konfirmasi server belum diterima."))},Ze);s[l]=d=>{m(),n(d)},r.onerror=()=>{m(),a(new Error("Konfirmasi server belum dapat diakses."))},r.src=`${me}?action=submissionStatus&submissionId=${encodeURIComponent(e)}&receiptToken=${encodeURIComponent(t)}&callback=${l}`,document.head.appendChild(r)})}async function rt(e){let t;try{t=await fetch(me,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:AbortSignal.timeout(Re),body:JSON.stringify(e)})}catch(n){try{const a=await nt(e.submissionId,e.receiptToken);if((a==null?void 0:a.success)===!0&&a.stored===!0&&a.submissionId===e.submissionId)return{success:!0,stored:!0,submissionId:a.submissionId}}catch{}throw n}if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}function W(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function st(e){const t=e.trim();return t&&(/^(https?:\/\/|data:image\/|\.{0,2}\/)/i.test(t)||!/^[a-z][a-z0-9+.-]*:/i.test(t))?W(t):""}function Te(e){const t=Number(e);return Number.isFinite(t)?Math.min(100,Math.max(0,t)):50}function it(e,t){const n=st(String(e.src||"")),a=String(e.alt||"Ilustrasi fenomena kimia"),l=W(a),s=e.credit?String(e.credit):"",r=Array.isArray(e.hotspots)?e.hotspots:[];t.innerHTML=`
    <div class="space-y-3">
      <div class="relative overflow-hidden rounded-xl border border-hairline bg-subtle">
        <img src="${n}" alt="${l}" class="w-full h-auto block object-cover aspect-[16/10]" />
        ${r.map((d,u)=>`
          <button type="button" data-hotspot="${W(String(d.id))}"
            style="left:${Te(d.x)}%;top:${Te(d.y)}%"
            class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-accent text-white font-mono text-xs font-bold shadow border-2 border-white hover:scale-110 transition-transform"
            aria-label="${W(String(d.label))}">${u+1}</button>`).join("")}
      </div>
      <div data-role="hotspot-panel" class="text-xs leading-relaxed p-3 rounded-lg bg-surface border border-hairline text-muted">
        ${r.length?`Klik nomor 1–${r.length} pada gambar untuk melihat penjelasan molekulernya.`:l}
      </div>
      ${s?`<p class="text-[11px] font-mono text-muted">${W(s)}</p>`:""}
    </div>
  `;const m=t.querySelector('[data-role="hotspot-panel"]'),p=d=>{const u=d.target.closest("button[data-hotspot]");if(!u)return;const c=r.find(i=>String(i.id)===u.dataset.hotspot);c&&(m.innerHTML=`<strong class="text-ink font-semibold">${W(String(c.label))}:</strong> ${W(String(c.penjelasan))}`)};return t.addEventListener("click",p),()=>t.removeEventListener("click",p)}function lt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ot(e,t){const n=String(e.labelSolvent||"Pelarut (H₂O)"),a=String(e.labelSolute||"Zat Terlarut"),l=Number(e.maxSolute??24),s=Number.isFinite(l)&&l>=0?Math.round(l):24,r=Number(e.defaultSolute??8);let m=Number.isFinite(r)?Math.min(s,Math.max(0,Math.round(r))):0;const p=()=>{const c=[];for(let f=0;f<28;f++){const x=24+f*53%352,y=24+f*37%152;c.push(`<circle cx="${x}" cy="${y}" r="5" fill="#94A3B8" opacity="0.65" />`)}for(let f=0;f<m;f++){const x=30+(f*67+19)%340,y=28+(f*43+13)%144;c.push(`<circle cx="${x}" cy="${y}" r="6.5" fill="var(--accent-primary)" />`)}const i=t.querySelector('[data-role="scene"]'),h=t.querySelector('[data-role="readout"]');i.innerHTML=c.join(""),h.textContent=`Jumlah ${a}: ${m} partikel · Rasio terhadap ${n}: ${(m/28).toFixed(2)}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="scene" viewBox="0 0 400 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center justify-between gap-3 text-xs">
        <label class="font-medium text-ink">${lt(a)}</label>
        <input type="range" min="0" max="${s}" value="${m}" class="flex-1 accent-[#0F5C59]" />
      </div>
      <p data-role="readout" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const d=t.querySelector('input[type="range"]'),u=()=>{m=Number(d.value),p()};return d.addEventListener("input",u),p(),()=>d.removeEventListener("input",u)}const ie=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"],ct=["K","L","M","N"],dt=[{z:3,sym:"Li"},{z:11,sym:"Na"},{z:15,sym:"P"},{z:17,sym:"Cl"},{z:19,sym:"K"},{z:20,sym:"Ca"}],ut={3:{color:"#DC2626",label:"Merah karmin",wavelength:"~671 nm",spectrumPct:86},5:{color:"#16A34A",label:"Hijau terang",wavelength:"~546 nm",spectrumPct:48},11:{color:"#EAB308",label:"Kuning keemasan",wavelength:"~589 nm",spectrumPct:62},19:{color:"#7C3AED",label:"Ungu pucat",wavelength:"~404 / 766 nm",spectrumPct:14},20:{color:"#EA580C",label:"Merah bata",wavelength:"~622 nm",spectrumPct:74}};function pt(e){const t=[2,8,8,2],n=[];let a=e;for(let l=0;l<t.length&&a>0;l++){const s=Math.min(a,t[l]);n.push(s),a-=s}return n}function mt(e,t){const n=Number(e.defaultZ??11);let a=Number.isFinite(n)?Math.min(20,Math.max(1,Math.round(n))):11;const l=!!e.showFlameTest,s=e.showExcitation!==!1;let r=!1,m=null;const p=()=>{const i=pt(a),h=t.querySelector('[data-role="bohr-svg"]'),f=i.length-1,x=ut[a],y=i.map((w,v)=>{const S=34+v*23,E=`<text x="140" y="${130-S+10}" text-anchor="middle" font-size="8" font-family="JetBrains Mono" fill="var(--ink-secondary)">${ct[v]}</text>`,T=v%2===0?"pk-orbit":"pk-orbit-rev",H=Array.from({length:w},(J,B)=>{const C=2*Math.PI*B/w-Math.PI/2,D=r&&v===f&&B===0,K=D?Math.min(120,S+18):S,q=140+K*Math.cos(C),P=130+K*Math.sin(C),N=D?(x==null?void 0:x.color)||"var(--accent-amber)":"var(--accent-primary)";return`<circle cx="${q}" cy="${P}" r="${D?5.5:4.5}" fill="${N}" />`}).join("");return`<circle cx="140" cy="130" r="${S}" fill="none" stroke="var(--border-hairline)" stroke-width="1.5" stroke-dasharray="${v===f?"none":"3 2"}" />${E}<g class="${T}" style="animation-duration:${14+v*7}s">${H}</g>`}).join(""),M=r?`<g class="pk-photon">
           <path d="M 162 42 Q 170 30 178 42 T 194 42 T 210 42" fill="none" stroke="${(x==null?void 0:x.color)||"#D97706"}" stroke-width="2.5" />
           <text x="190" y="24" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="${(x==null?void 0:x.color)||"#D97706"}">foton h·ν</text>
         </g>`:"";h.innerHTML=`
      ${y}
      ${M}
      <circle cx="140" cy="130" r="15" fill="var(--accent-amber)" />
      <text x="140" y="134" text-anchor="middle" fill="#fff" font-size="11.5" font-family="JetBrains Mono" font-weight="700">${ie[a]||"X"}</text>
    `,t.querySelectorAll("[data-quick-z]").forEach(w=>{const v=w;v.className=Number(v.dataset.quickZ)===a?"px-2.5 py-0.5 rounded border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-0.5 rounded border border-hairline bg-surface text-muted font-mono text-[11px] hover:text-ink"});const k=t.querySelector('[data-role="bohr-info"]');if(k.textContent=`Z = ${a} (${ie[a]||"Unsur"}) · Kulit (K,L,M,N): ${i.join(", ")} · Elektron valensi: ${i[i.length-1]}`,l){const w=t.querySelector('[data-role="flame-bar"]'),v=t.querySelector('[data-role="flame-swatch"]'),S=t.querySelector('[data-role="flame-text"]'),E=t.querySelector('[data-role="spectrum-line"]');x?(w.classList.remove("opacity-70"),v.style.backgroundColor=x.color,S.textContent=`Uji nyala ${ie[a]}: ${x.label} (${x.wavelength})`,E.style.left=`${x.spectrumPct}%`,E.style.backgroundColor=x.color,E.classList.remove("hidden")):(w.classList.add("opacity-70"),v.style.backgroundColor="var(--border-hairline)",S.textContent=`Uji nyala ${ie[a]}: Tidak memancarkan warna dominan di spektrum tampak`,E.classList.add("hidden"))}};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1" role="group" aria-label="Pilih unsur cepat">
          ${dt.map(i=>`<button type="button" data-quick-z="${i.z}">${i.sym} (${i.z})</button>`).join("")}
        </div>
        ${s?'<button type="button" data-role="excite-btn" class="px-2.5 py-1 rounded-lg border border-amberlab/50 bg-surface text-amberlab text-[11px] font-semibold hover:bg-subtle transition-colors">Berikan Energi (Eksitasi)</button>':""}
      </div>
      <svg data-role="bohr-svg" viewBox="0 0 280 260" class="w-full max-w-[310px] mx-auto block rounded-xl border border-hairline bg-surface"></svg>
      <div class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Nomor Atom (Z)</span>
        <input type="range" min="1" max="20" value="${a}" class="flex-1 pk-range" />
      </div>
      <p data-role="bohr-info" class="font-mono tabular-nums text-xs text-muted text-center"></p>
      ${l?`<div data-role="flame-bar" class="space-y-1.5 px-3 py-2.5 rounded-lg border border-hairline bg-surface text-xs">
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
  `;const d=t.querySelector('input[type="range"]'),u=()=>{a=Number(d.value),p()},c=i=>{const h=i.target,f=h.closest("[data-quick-z]");if(f!=null&&f.dataset.quickZ){a=Number(f.dataset.quickZ),d.value=String(a),p();return}h.closest('[data-role="excite-btn"]')&&(r=!0,p(),m&&clearTimeout(m),m=setTimeout(()=>{r=!1,p()},1150))};return d.addEventListener("input",u),t.addEventListener("click",c),p(),()=>{m&&clearTimeout(m),d.removeEventListener("input",u),t.removeEventListener("click",c)}}const ce={linear:{label:"Linear (AX₂)",angle:"180°",example:"CO₂",bonds:[[70,100],[210,100]]},trigonal:{label:"Trigonal Planar (AX₃)",angle:"120°",example:"BF₃",bonds:[[140,35],[80,145],[200,145]]},tetrahedral:{label:"Tetrahedral (AX₄)",angle:"109,5°",example:"CH₄",bonds:[[140,35],[75,140],[205,140],[140,165]]},bent:{label:"Bengkok / V (AX₂E₂)",angle:"104,5°",example:"H₂O",bonds:[[85,145],[195,145]]}};function xt(e,t){const n=String(e.defaultShape||"tetrahedral");t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        ${Object.entries(ce).map(([s,r])=>`<button type="button" data-shape="${s}" class="px-2.5 py-1 rounded-md border border-hairline text-xs bg-surface hover:border-accent">${r.example}</button>`).join("")}
      </div>
      <svg data-role="vsepr-svg" viewBox="0 0 280 200" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <p data-role="vsepr-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const a=s=>{const r=ce[s]||ce.tetrahedral,m=t.querySelector('[data-role="vsepr-svg"]');m.innerHTML=r.bonds.map(([p,d])=>`<line x1="140" y1="100" x2="${p}" y2="${d}" stroke="var(--ink-secondary)" stroke-width="3" /><circle cx="${p}" cy="${d}" r="12" fill="var(--accent-primary)" />`).join("")+'<circle cx="140" cy="100" r="18" fill="var(--accent-amber)" />',t.querySelector('[data-role="vsepr-info"]').textContent=`${r.label} · Sudut ikatan: ${r.angle} · Contoh: ${r.example}`},l=s=>{const r=s.target.closest("button[data-shape]");r!=null&&r.dataset.shape&&a(r.dataset.shape)};return t.addEventListener("click",l),a(n),()=>t.removeEventListener("click",l)}function ft(e,t){const n=Number(e.deltaH??-57.2),a=Number.isFinite(n)?n:-57.2,l=Number(e.ea??80),s=Number.isFinite(l)?l:80,r=Number(e.eaCatalyst??45),m=Number.isFinite(r)?r:45;let p=!1;const d=()=>{const i=a<0?96:a>0?146:122,h=a<0?152:a>0?94:122,f=Math.max(22,i-s*.72),x=Math.max(30,i-m*.72),y=p?x:f,M=a<0?"Reaksi Eksoterm":a>0?"Reaksi Endoterm":"Reaksi Isotermal (ΔH = 0)",k=t.querySelector('[data-role="energy-svg"]');k.innerHTML=`
      <!-- Axes -->
      <line x1="40" y1="18" x2="40" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <line x1="40" y1="178" x2="380" y2="178" stroke="var(--ink-secondary)" stroke-width="1.5" />
      <text x="16" y="102" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" transform="rotate(-90 16 102)" text-anchor="middle">Energi (H)</text>
      <text x="210" y="193" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)" text-anchor="middle">Koordinat Reaksi →</text>

      <!-- Baseline reference for Reactant level -->
      <line x1="120" y1="${i}" x2="335" y2="${i}" stroke="var(--border-hairline)" stroke-width="1.2" stroke-dasharray="4 3" />

      <!-- ΔH vertical double arrow (shaded region hint) -->
      ${a!==0?`<line x1="322" y1="${i}" x2="322" y2="${h}" stroke="var(--accent-amber)" stroke-width="2" />
             <text x="328" y="${(i+h)/2+4}" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">ΔH = ${a}</text>`:`<text x="328" y="${i-6}" font-size="9.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔH = 0</text>`}

      <!-- Uncatalyzed solid curve (always shown for direct comparison) -->
      <path d="M 52 ${i} L 120 ${i} Q 200 ${f} 280 ${h} L 362 ${h}" fill="none" stroke="var(--accent-primary)" stroke-width="${p?2:3}" opacity="${p?"0.45":"1"}" />

      <!-- Catalyzed dashed curve -->
      ${p?`<path d="M 120 ${i} Q 200 ${x} 280 ${h}" fill="none" stroke="var(--accent-amber)" stroke-width="3" stroke-dasharray="6 3" />`:""}

      <!-- Eₐ vertical measurement arrow -->
      <line x1="200" y1="${i}" x2="200" y2="${y+14}" stroke="${p?"var(--accent-amber)":"var(--accent-primary)"}" stroke-width="1.5" stroke-dasharray="2 2" />
      <text x="200" y="${Math.max(15,y+8)}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono" font-weight="700" fill="${p?"var(--accent-amber)":"var(--accent-primary)"}">Eₐ = ${p?m:s} kJ/mol</text>
      ${p?`<text x="200" y="${Math.max(14,f+6)}" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">tanpa katalis: ${s}</text>`:""}

      <text x="54" y="${i-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Reaktan</text>
      <text x="284" y="${h-8}" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Produk</text>
    `,t.querySelector('[data-role="energy-info"]').textContent=`${M} · ΔH = ${a} kJ/mol · Lintasan: ${p?"dengan katalis (ΔH tetap!)":"tanpa katalis"}`};t.innerHTML=`
    <div class="space-y-3">
      <svg data-role="energy-svg" viewBox="0 0 400 202" class="w-full rounded-xl border border-hairline bg-surface"></svg>
      <label class="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
        <input type="checkbox" class="pk-range" /> Tambahkan katalis (menurunkan Eₐ tanpa mengubah ΔH)
      </label>
      <p data-role="energy-info" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const u=t.querySelector('input[type="checkbox"]'),c=()=>{p=u.checked,d()};return u.addEventListener("change",c),d(),()=>u.removeEventListener("change",c)}const bt=[{id:"universal",label:"Universal"},{id:"kubis",label:"Kubis Ungu"},{id:"pp",label:"Fenolftalein"},{id:"lakmus",label:"Lakmus"}],ht=[{label:"HCl 0,1M",ph:1},{label:"CH₃COOH",ph:3},{label:"Air Murni",ph:7},{label:"NH₃",ph:10.5},{label:"NaOH 0,1M",ph:13}];function gt(e,t){return t==="pp"?e<8.3?{bg:"#F1F5F9",ink:"#1E293B",label:"Tak berwarna (< 8,3)"}:e<10?{bg:"#F472B6",ink:"#FFFFFF",label:"Merah muda transisi (8,3–10,0)"}:{bg:"#DB2777",ink:"#FFFFFF",label:"Merah keunguan (≥ 10,0)"}:t==="lakmus"?e<6.5?{bg:"#DC2626",ink:"#FFFFFF",label:"Merah (Asam)"}:e<=7.5?{bg:"#7C3AED",ink:"#FFFFFF",label:"Ungu (Netral)"}:{bg:"#2563EB",ink:"#FFFFFF",label:"Biru (Basa)"}:t==="kubis"?e<=2.5?{bg:"#BE123C",ink:"#FFFFFF",label:"Merah menyala"}:e<=4.5?{bg:"#DB2777",ink:"#FFFFFF",label:"Merah muda"}:e<=7.5?{bg:"#7E22CE",ink:"#FFFFFF",label:"Ungu antosianin"}:e<=9.5?{bg:"#0284C7",ink:"#FFFFFF",label:"Biru"}:e<=11.5?{bg:"#0D9488",ink:"#FFFFFF",label:"Hijau kebiruan"}:{bg:"#EAB308",ink:"#17191C",label:"Kuning kehijauan"}:e<=2?{bg:"#DC2626",ink:"#FFFFFF",label:"Asam kuat"}:e<=4?{bg:"#EA580C",ink:"#FFFFFF",label:"Asam sedang"}:e<=6?{bg:"#EAB308",ink:"#17191C",label:"Asam lemah"}:e<8?{bg:"#16A34A",ink:"#FFFFFF",label:"Netral"}:e<=10?{bg:"#0284C7",ink:"#FFFFFF",label:"Basa lemah"}:{bg:"#1E3A8A",ink:"#FFFFFF",label:"Basa kuat"}}function yt(e,t){const n=Number(e.defaultPh??7);let a=Number.isFinite(n)?Math.min(14,Math.max(0,n)):7,l=e.defaultIndicator||"universal";const s=()=>{const d=Math.pow(10,-a),u=Math.pow(10,-(14-a)),c=a<7?"Asam":a>7?"Basa":"Netral",i=gt(a,l),h=Math.max(4,Math.min(100,(14-a)/14*100)),f=Math.max(4,Math.min(100,a/14*100)),x=a/14*100;t.querySelectorAll("[data-ind]").forEach(k=>{const w=k;w.className=w.dataset.ind===l?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted text-[11px] hover:text-ink"});const y=t.querySelector('[data-role="ph-stage"]');y.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-3 rounded-xl border border-hairline bg-surface">
        <div class="sm:col-span-5 flex flex-col items-center">
          <svg viewBox="0 0 150 132" class="w-full max-w-[160px]">
            <rect x="28" y="44" width="94" height="70" rx="8" fill="${i.bg}" opacity="0.92" />
            <path d="M 24 24 L 24 108 Q 24 116 32 116 L 118 116 Q 126 116 126 108 L 126 24" fill="none" stroke="var(--ink-secondary)" stroke-width="2.2" />
            <line x1="18" y1="24" x2="132" y2="24" stroke="var(--ink-secondary)" stroke-width="2" />
            <text x="75" y="76" text-anchor="middle" font-size="18" font-family="JetBrains Mono" font-weight="700" fill="${i.ink}">pH ${a.toFixed(1)}</text>
            <text x="75" y="94" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="${i.ink}">${c}</text>
          </svg>
          <span class="font-mono text-[10px] text-muted text-center">${i.label}</span>
        </div>
        <div class="sm:col-span-7 space-y-2.5 text-xs">
          <div class="space-y-1">
            <div class="flex justify-between font-mono text-[11px]">
              <span class="text-ink font-semibold">[H⁺]</span>
              <span class="tabular-nums text-muted">${d.toExponential(1)} M</span>
            </div>
            <div class="h-3 rounded bg-subtle overflow-hidden">
              <div class="h-full bg-[#DC2626] transition-all" style="width:${h}%"></div>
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
            ${ht.map(k=>`<button type="button" data-ph-preset="${k.ph}" class="px-2 py-0.5 rounded border border-hairline bg-canvas text-[10px] font-mono text-ink hover:border-accent">${k.label}</button>`).join("")}
          </div>
        </div>
      </div>
    `;const M=t.querySelector('[data-role="ph-pointer"]');M.style.left=`calc(${x}% - 5px)`,t.querySelector('[data-role="ph-info"]').textContent=`[H⁺] = ${d.toExponential(2)} M · [OH⁻] = ${u.toExponential(2)} M · pOH = ${(14-a).toFixed(1)}`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Pilih indikator">
        ${bt.map(d=>`<button type="button" data-ind="${d.id}">${d.label}</button>`).join("")}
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
  `;const r=t.querySelector('input[type="range"]'),m=()=>{a=Number(r.value),s()},p=d=>{const u=d.target,c=u.closest("[data-ind]");if(c!=null&&c.dataset.ind){l=c.dataset.ind,s();return}const i=u.closest("[data-ph-preset]");(i==null?void 0:i.dataset.phPreset)!==void 0&&(a=Number(i.dataset.phPreset),r.value=String(a),s())};return r.addEventListener("input",m),t.addEventListener("click",p),s(),()=>{r.removeEventListener("input",m),t.removeEventListener("click",p)}}function vt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function kt(e,t){const n=String(e.reaction||"2 NO₂(g) ⇌ N₂O₄(g)"),a=Number(e.deltaH??-57.2),l=Number.isFinite(a)?a:-57.2;let s=300,r=1;const m=()=>{const i=l<0?(300-s)*.25:(s-300)*.25,h=(r-1)*10,f=Math.min(92,Math.max(8,Math.round(50+i+h))),x=100-f,y=44+(r-1)*12,M=Math.min(.88,Math.max(.12,x/100*.85*(.65+r*.12))),k=Math.max(1,Math.round(x/100*12)),w=Math.max(1,Math.round(f/100*6)),v=y+12,S=Math.max(36,152-v),E=Array.from({length:k},(K,q)=>{const P=34+q*37%162,N=v+q*23%Math.max(14,S-12)+6;return`<circle cx="${P}" cy="${N}" r="5.5" fill="#B45309" stroke="#fff" stroke-width="0.8" />`}).join(""),T=Array.from({length:w},(K,q)=>{const P=42+q*49%146,N=v+(q*31+10)%Math.max(14,S-14)+6;return`<g>
        <circle cx="${P-4.5}" cy="${N}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
        <circle cx="${P+4.5}" cy="${N}" r="5" fill="#0F5C59" stroke="#fff" stroke-width="0.8" />
      </g>`}).join(""),H=f>=50?1:-1,J=H>0?"M 232 95 L 270 95 L 276 62 Q 305 80 335 84 L 388 84":"M 232 95 L 270 95 L 276 122 Q 305 104 335 98 L 388 98",B=H>0?"M 232 95 L 270 95 Q 305 88 335 84 L 388 84":"M 232 95 L 270 95 Q 305 97 335 98 L 388 98",C=Math.abs(f-50)<4?"Kesetimbangan awal":f>50?"Bergeser ke kanan (N₂O₄)":"Bergeser ke kiri (NO₂)",D=t.querySelector('[data-role="eq-stage"]');D.innerHTML=`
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
        ${E}
        ${T}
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
        <path d="${J}" fill="none" stroke="#0F5C59" stroke-width="2.2" />
        <path d="${B}" fill="none" stroke="#B45309" stroke-width="2" stroke-dasharray="4 2" />
        <text x="270" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">gangguan</text>
        <text x="352" y="155" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">setimbang baru</text>
        <text x="310" y="174" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${C}</text>
      </svg>
    `,t.querySelector('[data-role="bar-r"]').style.width=`${x}%`,t.querySelector('[data-role="bar-p"]').style.width=`${f}%`,t.querySelector('[data-role="eq-info"]').textContent=`T = ${s} K · P = ${r} atm · Reaktan ${x}% : Produk ${f}%`};t.innerHTML=`
    <div class="space-y-3">
      <p class="font-mono text-xs font-semibold text-ink">${vt(n)} (ΔH = ${l} kJ/mol)</p>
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
  `;const p=t.querySelector('[data-role="temp"]'),d=t.querySelector('[data-role="press"]'),u=()=>{s=Number(p.value),m()},c=()=>{r=Number(d.value),m()};return p.addEventListener("input",u),d.addEventListener("input",c),m(),()=>{p.removeEventListener("input",u),d.removeEventListener("input",c)}}function je(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $t(e,t){const n=String(e.anode||"Zn"),a=String(e.cathode||"Cu"),l=Number(e.eCell??1.1),s=Number.isFinite(l)?l:1.1,r=je(n),m=je(a);return t.innerHTML=`
    <div class="space-y-3">
      <svg viewBox="0 0 380 180" class="w-full rounded-xl border border-hairline bg-surface">
        <rect x="30" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="240" y="65" width="110" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
        <rect x="65" y="40" width="22" height="95" rx="3" fill="var(--ink-secondary)" />
        <rect x="293" y="40" width="22" height="95" rx="3" fill="var(--accent-amber)" />
        <path d="M 76 40 L 76 20 L 304 20 L 304 40" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" />
        <path d="M 115 95 L 115 55 L 265 55 L 265 95" fill="none" stroke="#64748B" stroke-width="10" stroke-linecap="round" />
        <text x="190" y="15" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--accent-primary)">e⁻ → (${s.toFixed(2)} V)</text>
        <text x="76" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Anoda (−): ${r}</text>
        <text x="304" y="170" text-anchor="middle" font-size="11" font-family="JetBrains Mono" fill="var(--ink-primary)">Katoda (+): ${m}</text>
      </svg>
      <p class="font-mono tabular-nums text-xs text-muted text-center">Oksidasi di anoda (${r}) · Reduksi di katoda (${m}) · E°sel = +${s.toFixed(2)} V</p>
    </div>
  `,()=>{}}const le=[{id:"h2o",formula:"H₂O",name:"Air",mr:18,phase:"liquid",defaultMass:18,maxMass:72,step:4.5,atomSvg:()=>`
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
      <text x="0" y="3" text-anchor="middle" font-size="6.5" font-family="JetBrains Mono" font-weight="700" fill="#0F5C59">Glc</text>`}];function de(e){if(e===0)return"0";const t=Math.floor(Math.log10(Math.abs(e))),n=e/Math.pow(10,t),a={0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"},l=String(t).split("").map(s=>a[s]||s).join("");return`${n.toFixed(2).replace(".",",")} × 10${l}`}function wt(e,t){const n=String(e.defaultSubstance||"co2");let a=le.find(d=>d.id===n)||le[1],l=Number.isFinite(Number(e.defaultMass))?Number(e.defaultMass):a.defaultMass;const s=()=>{const d=l/a.mr,u=d*602e21,c=d*22.4,i=Math.min(12,Math.max(1,Math.round(d*3))),h=a.phase==="gas",f=h?Math.min(82,Math.max(8,c/45*82)):0,x=Array.from({length:i},(M,k)=>{const w=k%4,v=Math.floor(k/4),S=32+w*38+v%2*8,E=30+v*32;return`<g transform="translate(${S}, ${E})" class="pk-bob" style="animation-delay:${k*.14}s">${a.atomSvg()}</g>`}).join("");t.querySelectorAll("[data-sub]").forEach(M=>{const k=M,w=k.dataset.sub===a.id;k.className=w?"px-2.5 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-[11px] font-semibold":"px-2.5 py-1 rounded-lg border border-hairline bg-surface text-muted hover:text-ink font-mono text-[11px]"});const y=t.querySelector('[data-role="mol-stage"]');y.innerHTML=`
      <svg viewBox="0 0 420 225" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Analytical balance (left) -->
        <text x="72" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" fill="var(--ink-secondary)">NERACA (MASSA)</text>
        <rect x="34" y="96" width="76" height="8" rx="2" fill="var(--border-hairline)" />
        <rect x="48" y="76" width="48" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--accent-primary)" stroke-width="1.5" />
        <text x="72" y="90" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${a.formula}</text>
        <path d="M 24 112 L 120 112 L 128 148 L 16 148 Z" fill="var(--bg-subtle)" stroke="var(--border-hairline)" stroke-width="1.5" />
        <rect x="32" y="120" width="80" height="20" rx="3" fill="#0F172A" />
        <text x="72" y="134" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#4ADE80">${l.toFixed(1).replace(".",",")} g</text>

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
        <svg x="268" y="24" width="160" height="104" viewBox="0 0 180 120">${x}</svg>
        <text x="349" y="134" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">${de(u)} partikel</text>

        <!-- Arrow to Volume STP cylinder (bottom right) -->
        <path d="M 256 128 L 284 164" fill="none" stroke="var(--accent-primary)" stroke-width="2" />
        <rect x="290" y="148" width="118" height="62" rx="10" fill="var(--bg-canvas)" stroke="var(--border-hairline)" stroke-width="1.5" />
        ${h?`<rect x="304" y="160" width="22" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.2" />
               <rect x="305" y="${200-f*.44}" width="20" height="${Math.min(38,f*.44)}" rx="2" fill="var(--accent-primary)" opacity="0.55" />
               <text x="366" y="176" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${c.toFixed(1).replace(".",",")} L</text>
               <text x="366" y="191" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">Gas STP (0 °C)</text>`:`<text x="349" y="176" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="600" fill="var(--accent-amber)">Bukan gas STP</text>
               <text x="349" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">Fasa: ${a.phase==="liquid"?"cair":"padat"}</text>`}

        <!-- Bottom formula strip -->
        <text x="14" y="192" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = m / Mr = ${l.toFixed(1).replace(".",",")} / ${a.mr} = ${d.toFixed(2).replace(".",",")} mol</text>
        <text x="14" y="208" font-size="8.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">1 mol = 6,02 × 10²³ partikel · Vₘ(STP) = 22,4 L/mol (khusus gas)</text>
      </svg>
    `,t.querySelector('[data-role="mol-summary"]').textContent=h?`${a.formula}: m = ${l.toFixed(1).replace(".",",")} g · n = ${d.toFixed(2).replace(".",",")} mol · ${de(u)} molekul · V(STP) = ${c.toFixed(1).replace(".",",")} L`:`${a.formula}: m = ${l.toFixed(1).replace(".",",")} g · n = ${d.toFixed(2).replace(".",",")} mol · ${de(u)} molekul (Vₘ 22,4 L/mol hanya untuk gas)`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih zat">
        ${le.map(d=>`<button type="button" data-sub="${d.id}">${d.formula} (${d.mr})</button>`).join("")}
      </div>
      <div data-role="mol-stage"></div>
      <label class="flex items-center gap-3 text-xs">
        <span class="font-medium text-ink shrink-0">Massa zat (g)</span>
        <input data-role="mass-slider" type="range" min="${a.step}" max="${a.maxMass}" step="${a.step}" value="${l}" class="flex-1 pk-range" />
      </label>
      <p data-role="mol-summary" class="font-mono tabular-nums text-xs text-muted"></p>
    </div>
  `;const r=t.querySelector('[data-role="mass-slider"]'),m=()=>{l=Number(r.value),s()},p=d=>{const u=d.target.closest("[data-sub]");if(!(u!=null&&u.dataset.sub))return;const c=le.find(i=>i.id===u.dataset.sub);c&&(a=c,l=c.defaultMass,r.min=String(c.step),r.max=String(c.maxMass),r.step=String(c.step),r.value=String(l),s())};return r.addEventListener("input",m),t.addEventListener("click",p),s(),()=>{r.removeEventListener("input",m),t.removeEventListener("click",p)}}function Mt(e){let t=.6,n=1.2;const a=()=>{const p=Math.min(t/2,n/6),d=Math.max(0,t-2*p),u=Math.max(0,n-6*p),c=2*p,i=3*p,h=i*22.4,f=Math.abs(t/2-n/6)<.01?"Stoikiometris (habis bersamaan)":t/2<n/6?"Al (pereaksi pembatas)":"HCl (pereaksi pembatas)",x=Math.min(10,Math.round(t*5)),y=Math.min(12,Math.round(n*2)),M=Math.min(9,Math.round(i*4)),k=Math.min(6,Math.round(d*5)),w=Math.min(6,Math.round(u*2)),v=(E,T,H,J,B,C=5)=>Array.from({length:E},(D,K)=>{const q=T+K%C*20,P=H+Math.floor(K/C)*20;return`<circle cx="${q}" cy="${P}" r="7" fill="${J}" /><text x="${q}" y="${P+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${B}</text>`}).join(""),S=e.querySelector('[data-role="stoich-stage"]');S.innerHTML=`
      <svg viewBox="0 0 420 205" class="w-full rounded-xl border border-hairline bg-surface">
        <text x="210" y="20" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">2 Al(s) + 6 HCl(aq) → 2 AlCl₃(aq) + 3 H₂(g)</text>

        <!-- Reactants Beaker -->
        <rect x="20" y="36" width="140" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <text x="90" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">AWAL (REAKTAN)</text>
        ${v(x,42,72,"#64748B","Al")}
        ${v(y,42,118,"#B45309","HCl",6)}
        <text x="90" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">${t.toFixed(2)} mol Al · ${n.toFixed(2)} mol HCl</text>

        <!-- Arrow -->
        <line x1="170" y1="98" x2="218" y2="98" stroke="var(--accent-primary)" stroke-width="2.5" />
        <polygon points="214,91 226,98 214,105" fill="var(--accent-primary)" />
        <text x="196" y="88" text-anchor="middle" font-size="8.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">bereaksi</text>

        <!-- Products + Leftover Beaker -->
        <rect x="234" y="36" width="166" height="122" rx="10" fill="var(--bg-canvas)" stroke="var(--accent-primary)" stroke-width="1.8" />
        <text x="317" y="52" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">AKHIR (PRODUK + SISA)</text>
        ${Array.from({length:M},(E,T)=>{const H=258+T%5*26,J=76+Math.floor(T/5)*18;return`<g class="pk-vapor" style="animation-delay:${T*.18}s"><circle cx="${H}" cy="${J}" r="5.5" fill="none" stroke="var(--accent-primary)" stroke-width="1.5" /><text x="${H}" y="${J+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" fill="var(--accent-primary)">H₂</text></g>`}).join("")}
        ${v(k,256,126,"#94A3B8","Al",6)}
        ${v(w,256,144,"#D97706","HCl",6)}
        <text x="317" y="174" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="var(--accent-primary)">${i.toFixed(2)} mol H₂ (${h.toFixed(1)} L STP)</text>

        <!-- Limiter pill -->
        <rect x="20" y="182" width="380" height="18" rx="6" fill="var(--status-ok-bg)" />
        <text x="210" y="194" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">Pembatas: ${f} · AlCl₃ = ${c.toFixed(2)} mol · Sisa: ${d.toFixed(2)} Al, ${u.toFixed(2)} HCl</text>
      </svg>
    `,e.querySelector('[data-role="stoich-summary"]').textContent=`Rasio n/koef: Al = ${(t/2).toFixed(2)} · HCl = ${(n/6).toFixed(2)} → ${f}`};e.innerHTML=`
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
  `;const l=e.querySelector('[data-role="al-slider"]'),s=e.querySelector('[data-role="hcl-slider"]'),r=()=>{t=Number(l.value),a()},m=()=>{n=Number(s.value),a()};return l.addEventListener("input",r),s.addEventListener("input",m),a(),()=>{l.removeEventListener("input",r),s.removeEventListener("input",m)}}function St(e,t){return String(e.mode||"bridge")==="stoichiometry"?Mt(t):wt(e,t)}function Ct(e,t){let n=e.pair==="base"?"base":"acid",a=Number.isFinite(Number(e.defaultConc))?Number(e.defaultConc):.1;const l=18e-6,s=18e-6,r=()=>{const u=n==="acid",c=u?"HCl (Asam Kuat)":"NaOH (Basa Kuat)",i=u?"CH₃COOH (Asam Lemah)":"NH₃ (Basa Lemah)",h="Terionisasi 100% (α = 1)",f=u?"H₃O⁺":"Na⁺",x=u?"Cl⁻":"OH⁻",y=u?"HA":"NH₃",M=u?"H₃O⁺":"NH₄⁺",k=u?"A⁻":"OH⁻",w=u?-Math.log10(a):14+Math.log10(a),v=Math.sqrt((u?l:s)*a),S=Math.min(100,v/a*100),E=u?-Math.log10(v):14+Math.log10(v),T=(B,C)=>{if(B)return Array.from({length:10},(q,P)=>{const N=P%2===0,O=C+22+P*29%108,ne=114+Math.floor(P/2)*15;return`<circle cx="${O}" cy="${ne}" r="8" fill="${N?"#DC2626":"#0F5C59"}" />
            <text x="${O}" y="${ne+2.5}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${N?f:x}</text>`}).join("");const D=Array.from({length:8},(q,P)=>{const N=C+24+P*33%104,O=116+Math.floor(P/2)*17;return`<rect x="${N-11}" y="${O-6.5}" width="22" height="13" rx="6.5" fill="#64748B" />
          <text x="${N}" y="${O+2.5}" text-anchor="middle" font-size="5.5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${y}</text>`}).join(""),K=`
        <circle cx="${C+42}" cy="176" r="7.5" fill="#DC2626" />
        <text x="${C+42}" y="178.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${M}</text>
        <circle cx="${C+108}" cy="172" r="7.5" fill="#0F5C59" />
        <text x="${C+108}" y="174.5" text-anchor="middle" font-size="4.8" font-family="JetBrains Mono" font-weight="700" fill="#fff">${k}</text>
      `;return D+K},H=(B,C)=>`
      <line x1="${B-24}" y1="42" x2="${B-24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${B+24}" y1="42" x2="${B+24}" y2="112" stroke="#475569" stroke-width="2.5" />
      <line x1="${B-24}" y1="42" x2="${B-8}" y2="42" stroke="#475569" stroke-width="2" />
      <line x1="${B+8}" y1="42" x2="${B+24}" y2="42" stroke="#475569" stroke-width="2" />
      ${C?`<circle cx="${B}" cy="38" r="17" fill="#FDE047" opacity="0.38" />`:""}
      <circle cx="${B}" cy="38" r="10" fill="${C?"#FACC15":"#CBD5E1"}" stroke="${C?"#B45309":"#64748B"}" stroke-width="1.5" />
      <text x="${B}" y="62" text-anchor="middle" font-size="7.5" font-family="JetBrains Mono" font-weight="700" fill="${C?"var(--accent-amber)":"var(--ink-secondary)"}">${C?"NYALA TERANG":"NYALA REDUP"}</text>
    `;t.querySelectorAll("[data-pair]").forEach(B=>{const C=B;C.className=C.dataset.pair===n?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const J=t.querySelector('[data-role="dissoc-stage"]');J.innerHTML=`
      <svg viewBox="0 0 400 232" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Strong Beaker -->
        <text x="102" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${c}</text>
        ${H(102,!0)}
        <rect x="30" y="96" width="144" height="96" rx="8" fill="${u?"#FEE2E2":"#DBEAFE"}" opacity="0.55" />
        <path d="M 28 84 L 28 188 Q 28 194 34 194 L 170 194 Q 176 194 176 188 L 176 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${T(!0,28)}
        <text x="102" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">pH = ${Math.max(0,Math.min(14,w)).toFixed(2)} · ${h}</text>

        <!-- Weak Beaker -->
        <text x="298" y="16" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">${i}</text>
        ${H(298,!1)}
        <rect x="226" y="96" width="144" height="96" rx="8" fill="${u?"#FEF3C7":"#E0F2FE"}" opacity="0.55" />
        <path d="M 224 84 L 224 188 Q 224 194 230 194 L 366 194 Q 372 194 372 188 L 372 84" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${T(!1,224)}
        <text x="298" y="210" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">pH = ${Math.max(0,Math.min(14,E)).toFixed(2)} · α ≈ ${S.toFixed(1)}%</text>
      </svg>
    `,t.querySelector('[data-role="dissoc-info"]').textContent=`M = ${a.toFixed(2)} M · Kuat (pH ${Math.max(0,Math.min(14,w)).toFixed(2)}, ion bebas banyak) vs Lemah (pH ${Math.max(0,Math.min(14,E)).toFixed(2)}, sebagian besar tetap molekul ${y})`};t.innerHTML=`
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
  `;const m=t.querySelector('[data-role="conc-slider"]'),p=()=>{a=Number(m.value),r()},d=u=>{const c=u.target.closest("[data-pair]");((c==null?void 0:c.dataset.pair)==="acid"||(c==null?void 0:c.dataset.pair)==="base")&&(n=c.dataset.pair,r())};return m.addEventListener("input",p),t.addEventListener("click",d),r(),()=>{m.removeEventListener("input",p),t.removeEventListener("click",d)}}function Lt(e){let n=.08,a=!1;const l=()=>{const d=n,u=1-n,c=a?2:1,i=d*c/(d*c+u),h=i*23.8,f=23.8-h,x=Math.min(10,Math.max(1,Math.round(i*30))),y=Math.max(1,Math.round(f/23.8*5)),M=(v,S)=>Array.from({length:S},(E,T)=>{const H=v+T*22;return`<g class="pk-vapor" style="animation-delay:${T*.25}s">
          <line x1="${H}" y1="108" x2="${H}" y2="74" stroke="var(--accent-primary)" stroke-width="1.8" />
          <polygon points="${H-3.5},78 ${H},70 ${H+3.5},78" fill="var(--accent-primary)" />
        </g>`}).join(""),k=Array.from({length:x},(v,S)=>{const E=238+S%5*26,T=114+Math.floor(S/5)*22;return`<circle cx="${E}" cy="${T}" r="6.5" fill="var(--accent-amber)" />
        <text x="${E}" y="${T+2}" text-anchor="middle" font-size="5" font-family="JetBrains Mono" font-weight="700" fill="#fff">${a?"Na⁺":"S"}</text>`}).join(""),w=e.querySelector('[data-role="vp-stage"]');w.innerHTML=`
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
        ${k}
        <rect x="234" y="191" width="128" height="20" rx="5" fill="var(--status-ok-bg)" />
        <text x="298" y="204" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">P = ${f.toFixed(1).replace(".",",")} mmHg (ΔP ${h.toFixed(1).replace(".",",")})</text>
      </svg>
    `,e.querySelector('[data-role="vp-info"]').textContent=`Xt,ef = ${i.toFixed(3).replace(".",",")} · ΔP = Xt,ef × P° = ${h.toFixed(2).replace(".",",")} mmHg · Tekanan uap turun dari ${23.8} menjadi ${f.toFixed(2).replace(".",",")} mmHg`};e.innerHTML=`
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
  `;const s=e.querySelector('[data-role="xt-slider"]'),r=e.querySelector('[data-role="electrolyte-toggle"]'),m=()=>{n=Number(s.value),l()},p=()=>{a=r.checked,l()};return s.addEventListener("input",m),r.addEventListener("change",p),l(),()=>{s.removeEventListener("input",m),r.removeEventListener("change",p)}}function Et(e){const t=[{id:"urea",label:"Urea (i = 1)",i:1,iReal:1,ions:["CO(NH₂)₂"],note:"Nonelektrolit: tidak terionisasi dalam air."},{id:"nacl",label:"NaCl (i = 2)",i:2,iReal:1.87,ions:["Na⁺","Cl⁻"],note:"Elektrolit biner (i terukur ≈ 1,87 karena ion pairing)."},{id:"cacl2",label:"CaCl₂ (i = 3)",i:3,iReal:2.6,ions:["Ca²⁺","Cl⁻","Cl⁻"],note:"Elektrolit terner (i terukur ≈ 2,60 pada 0,1 m)."}];let n=t[1],a=.5;const l=()=>{const p=a*1.86*n.i,d=a*.52*n.i,u=0-p,c=100+d,i=Math.max(10,Math.min(82,50-p*7)),h=Math.min(92,Math.max(20,48+d*14)),f=n.ions.flatMap((y,M)=>[0,1].map(k=>{const w=M*2+k,v=36+w%3*44+Math.floor(w/3)%2*14,S=78+Math.floor(w/3)*32,E=y.includes("⁻")?"#0F5C59":y.includes("⁺")?"#B45309":"#64748B";return`<circle cx="${v}" cy="${S}" r="${y.length>4?14:10}" fill="${E}" />
            <text x="${v}" y="${S+3}" text-anchor="middle" font-size="${y.length>4?5.5:7}" font-family="JetBrains Mono" font-weight="700" fill="#fff">${y}</text>`})).join("");e.querySelectorAll("[data-solute]").forEach(y=>{const M=y;M.className=M.dataset.solute===n.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white font-mono text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted font-mono text-xs hover:text-ink"});const x=e.querySelector('[data-role="vh-stage"]');x.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- Beaker -->
        <text x="98" y="20" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PARTIKEL DALAM AIR (2 satuan)</text>
        <rect x="24" y="42" width="148" height="120" rx="8" fill="#E0F2FE" opacity="0.65" />
        <path d="M 22 32 L 22 158 Q 22 164 28 164 L 168 164 Q 174 164 174 158 L 174 32" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        ${f}
        <text x="98" y="184" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${n.ions.length*2} partikel aktif (i ideal = ${n.i})</text>

        <!-- Tf Thermometer -->
        <text x="248" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--status-info-ink)">TITIK BEKU (Tf)</text>
        <rect x="239" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="243" y="${138-i}" width="10" height="${i}" rx="5" fill="#0284C7" />
        <circle cx="248" cy="148" r="14" fill="#0284C7" />
        <text x="248" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#0284C7">${u.toFixed(2).replace(".",",")} °C</text>
        <text x="248" y="191" text-anchor="middle" font-size="8.2" font-family="JetBrains Mono" fill="var(--ink-secondary)">ΔTf = ${p.toFixed(2).replace(".",",")} °C</text>

        <!-- Tb Thermometer -->
        <text x="342" y="20" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">TITIK DIDIH (Tb)</text>
        <rect x="333" y="34" width="18" height="106" rx="9" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.5" />
        <rect x="337" y="${138-h}" width="10" height="${h}" rx="5" fill="#DC2626" />
        <circle cx="342" cy="148" r="14" fill="#DC2626" />
        <text x="342" y="177" text-anchor="middle" font-size="11" font-family="JetBrains Mono" font-weight="700" fill="#DC2626">${c.toFixed(2).replace(".",",")} °C</text>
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
  `;const s=e.querySelector('[data-role="m-slider"]'),r=()=>{a=Number(s.value),l()},m=p=>{const d=p.target.closest("[data-solute]");if(!(d!=null&&d.dataset.solute))return;const u=t.find(c=>c.id===d.dataset.solute);u&&(n=u,l())};return s.addEventListener("input",r),e.addEventListener("click",m),l(),()=>{s.removeEventListener("input",r),e.removeEventListener("click",m)}}function Bt(e){const t=[{id:"hypo",label:"Hipotonik (Air Murni)",leftH:76,rightH:48,arrowDir:"in",cellRx:26,cellRy:22,cellTitle:"Sel Membengkak",cellDesc:"Air masuk → risiko pecah (hemolisis)"},{id:"iso",label:"Isotonik (NaCl 0,9%)",leftH:62,rightH:62,arrowDir:"eq",cellRx:20,cellRy:13,cellTitle:"Sel Normal (Bikonkaf)",cellDesc:"Laju air masuk = air keluar (stabil)"},{id:"hyper",label:"Hipertonik (Air Garam Pekat)",leftH:44,rightH:82,arrowDir:"out",cellRx:14,cellRy:9,cellTitle:"Sel Mengerut",cellDesc:"Air keluar → dehidrasi sel (plasmolisis)"}];let n=t[1];const a=()=>{e.querySelectorAll("[data-tonicity]").forEach(p=>{const d=p;d.className=d.dataset.tonicity===n.id?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const s=128-n.leftH,r=128-n.rightH,m=e.querySelector('[data-role="osm-stage"]');m.innerHTML=`
      <svg viewBox="0 0 400 205" class="w-full rounded-xl border border-hairline bg-surface">
        <!-- U-Tube -->
        <text x="122" y="18" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">PIPA U &amp; MEMBRAN SEMIPERMEABEL</text>
        <path d="M 52 34 L 52 128 Q 52 162 122 162 Q 192 162 192 128 L 192 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <path d="M 88 34 L 88 122 Q 88 134 122 134 Q 156 134 156 122 L 156 34" fill="none" stroke="var(--ink-secondary)" stroke-width="2" />
        <!-- Liquid Left -->
        <rect x="54" y="${s}" width="32" height="${128-s}" fill="#93C5FD" opacity="0.8" />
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
        ${t.map(s=>`<button type="button" data-tonicity="${s.id}">${s.label}</button>`).join("")}
      </div>
      <div data-role="osm-stage"></div>
    </div>
  `;const l=s=>{const r=s.target.closest("[data-tonicity]");if(!(r!=null&&r.dataset.tonicity))return;const m=t.find(p=>p.id===r.dataset.tonicity);m&&(n=m,a())};return e.addEventListener("click",l),a(),()=>e.removeEventListener("click",l)}function Ft(e,t){const n=String(e.mode||"vapor-pressure");return n==="vant-hoff"?Et(t):n==="osmosis"?Bt(t):Lt(t)}const ue=[{id:"glukosa",label:"Glukosa (C₆H₁₂O₆)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:180,re:"CH₂O",reMr:30,rm:"C₆H₁₂O₆"},{id:"etana",label:"Etana (C₂H₆)",elements:[{sym:"C",pct:80,ar:12},{sym:"H",pct:20,ar:1}],mr:30,re:"CH₃",reMr:15,rm:"C₂H₆"},{id:"asam-asetat",label:"Asam Asetat (C₂H₄O₂)",elements:[{sym:"C",pct:40,ar:12},{sym:"H",pct:6.67,ar:1},{sym:"O",pct:53.33,ar:16}],mr:60,re:"CH₂O",reMr:30,rm:"C₂H₄O₂"}];function At(e,t){let n=e.defaultTab==="empirical"?"empirical":"gas",a=1,l=0,s=1,r=ue[0];const m=.082057,p=()=>{t.querySelectorAll("[data-sw-tab]").forEach(x=>{const y=x;y.className=y.dataset.swTab===n?"px-3 py-1 rounded-lg border border-accent bg-accent text-white text-xs font-semibold":"px-3 py-1 rounded-lg border border-hairline bg-surface text-muted text-xs hover:text-ink"});const c=t.querySelector('[data-role="sw-body"]');if(n==="gas"){const x=l+273.15,y=a*m*x/s,M=Math.abs(l-0)<.5&&Math.abs(s-1)<.05?"STP (0 °C, 1 atm → 22,4 L/mol)":Math.abs(l-25)<.5&&Math.abs(s-1)<.05?"RTP (25 °C, 1 atm → 24,4 L/mol)":Math.abs(l-0)<.5&&Math.abs(s-.987)<.02?"IUPAC Modern (0 °C, 1 bar → 22,7 L/mol)":"Kondisi Umum (PV = nRT)",k=Math.min(94,Math.max(8,y/60*94));c.innerHTML=`
        <div class="space-y-3">
          <div class="flex flex-wrap gap-1.5">
            <button type="button" data-gas-preset="stp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">STP (0 °C, 1 atm)</button>
            <button type="button" data-gas-preset="rtp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">RTP (25 °C, 1 atm)</button>
            <button type="button" data-gas-preset="highp" class="px-2.5 py-1 rounded border border-hairline bg-surface text-[11px] font-mono hover:border-accent">Tekanan 2 atm</button>
          </div>
          <svg viewBox="0 0 380 155" class="w-full rounded-xl border border-hairline bg-surface">
            <rect x="28" y="24" width="66" height="108" rx="6" fill="var(--bg-canvas)" stroke="var(--ink-secondary)" stroke-width="1.8" />
            <rect x="30" y="${130-k}" width="62" height="${k}" rx="4" fill="var(--accent-primary)" opacity="0.35" />
            <rect x="26" y="${126-k}" width="70" height="7" rx="2" fill="#334155" />
            <text x="61" y="146" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${y.toFixed(1).replace(".",",")} L</text>

            <text x="122" y="34" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-primary)">${M}</text>
            <text x="122" y="60" font-size="12" font-family="JetBrains Mono" font-weight="700" fill="var(--ink-primary)">V = (n × R × T) / P</text>
            <text x="122" y="82" font-size="10.5" font-family="JetBrains Mono" fill="var(--ink-secondary)">n = ${a.toFixed(1).replace(".",",")} mol · T = ${x.toFixed(1).replace(".",",")} K · P = ${s.toFixed(1).replace(".",",")} atm</text>
            <text x="122" y="106" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--accent-amber)">V = ${y.toFixed(2).replace(".",",")} Liter</text>
            <text x="122" y="126" font-size="9" font-family="JetBrains Mono" fill="var(--ink-secondary)">Vₘ aktual = ${(y/a).toFixed(2).replace(".",",")} L/mol</text>
          </svg>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <label class="space-y-1"><span class="text-muted">Mol (n): ${a.toFixed(1)}</span><input data-sw-n type="range" min="0.5" max="2.5" step="0.5" value="${a}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Suhu (°C): ${l}</span><input data-sw-t type="range" min="0" max="100" step="5" value="${l}" class="w-full pk-range" /></label>
            <label class="space-y-1"><span class="text-muted">Tekanan (atm): ${s.toFixed(1)}</span><input data-sw-p type="range" min="0.5" max="3.0" step="0.5" value="${s}" class="w-full pk-range" /></label>
          </div>
        </div>`;return}const i=r.elements.map(x=>({...x,mol:x.pct/x.ar})),h=Math.min(...i.map(x=>x.mol)),f=Math.round(r.mr/r.reMr);c.innerHTML=`
      <div class="space-y-3">
        <div class="flex flex-wrap gap-1.5">
          ${ue.map(x=>`<button type="button" data-emp="${x.id}" class="px-2.5 py-1 rounded-lg border text-[11px] font-mono ${x.id===r.id?"border-accent bg-accent text-white font-semibold":"border-hairline bg-surface text-muted hover:text-ink"}">${x.label}</button>`).join("")}
        </div>
        <div class="rounded-xl border border-hairline bg-surface overflow-x-auto">
          <table class="w-full text-left text-xs font-mono">
            <thead class="bg-canvas border-b border-hairline text-muted">
              <tr><th class="p-2.5">Unsur</th><th class="p-2.5">% (g/100 g)</th><th class="p-2.5">Ar</th><th class="p-2.5">Mol (m/Ar)</th><th class="p-2.5">Rasio Bulat</th></tr>
            </thead>
            <tbody class="divide-y divide-hairline">
              ${i.map(x=>`<tr>
                    <td class="p-2.5 font-bold text-accent">${x.sym}</td>
                    <td class="p-2.5">${x.pct.toFixed(2).replace(".",",")}%</td>
                    <td class="p-2.5">${x.ar}</td>
                    <td class="p-2.5">${x.mol.toFixed(2).replace(".",",")}</td>
                    <td class="p-2.5 font-bold text-ink">${Math.round(x.mol/h)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="p-3 rounded-lg status-ok font-mono text-xs space-y-0.5">
          <p><strong>Rumus Empiris (RE):</strong> ${r.re} (Mr = ${r.reMr} g/mol)</p>
          <p><strong>Kelipatan k = Mr / Mr(RE):</strong> ${r.mr} / ${r.reMr} = ${f} → <strong>Rumus Molekul: ${r.rm}</strong></p>
        </div>
      </div>`};t.innerHTML=`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-1.5">
        <button type="button" data-sw-tab="gas">Gas Ideal &amp; STP/RTP</button>
        <button type="button" data-sw-tab="empirical">Rumus Empiris &amp; Molekul</button>
      </div>
      <div data-role="sw-body"></div>
    </div>
  `;const d=c=>{const i=c.target,h=i.closest("[data-sw-tab]");if((h==null?void 0:h.dataset.swTab)==="gas"||(h==null?void 0:h.dataset.swTab)==="empirical"){n=h.dataset.swTab,p();return}const f=i.closest("[data-gas-preset]");if(f!=null&&f.dataset.gasPreset){f.dataset.gasPreset==="stp"?(a=1,l=0,s=1):f.dataset.gasPreset==="rtp"?(a=1,l=25,s=1):(a=1,l=0,s=2),p();return}const x=i.closest("[data-emp]");if(x!=null&&x.dataset.emp){const y=ue.find(M=>M.id===x.dataset.emp);y&&(r=y,p())}},u=c=>{const i=c.target;i.matches("[data-sw-n]")?(a=Number(i.value),p()):i.matches("[data-sw-t]")?(l=Number(i.value),p()):i.matches("[data-sw-p]")&&(s=Number(i.value),p())};return t.addEventListener("click",d),t.addEventListener("input",u),p(),()=>{t.removeEventListener("click",d),t.removeEventListener("input",u)}}const Ht={phenomenonFigure:it,particleScene:ot,atomOrbitalDiagram:mt,moleculeVseprView:xt,energyProfileChart:ft,phTitrationPlot:yt,reactionEquilibriumSim:kt,electrochemCell:$t,molBridgeSim:St,acidBaseDissociationSim:Ct,colligativeSim:Ft,stoichWorksheetWidget:At};function Pe(e,t){const n=Ht[e.tipe];if(!n)return t.textContent=e.caption||"Visual tidak tersedia.",()=>{};const a=document.createElement("div");a.className="space-y-2";const l=document.createElement("div"),s=document.createElement("p");return s.className="text-xs text-muted leading-relaxed",s.textContent=e.caption,a.append(l,s),t.replaceChildren(a),n(e.config||{},l)}function $(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Tt(e){switch(e.tipe){case"prose":return`
        <div class="space-y-2.5">
          ${e.subjudul?`<h3 class="font-serif text-lg font-bold text-ink">${$(e.subjudul)}</h3>`:""}
          ${e.paragraf.map(t=>`<p class="text-[15px] leading-relaxed text-ink/90">${$(t)}</p>`).join("")}
        </div>`;case"formulaBox":return`
        <div class="rounded-xl border-2 border-accent/40 bg-surface overflow-hidden">
          <div class="px-4 py-2 bg-accent/10 border-b border-accent/20 flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-wider font-bold text-accent">${$(e.judul)}</span>
            ${e.kapanDipakai?`<span class="text-[11px] text-muted">${$(e.kapanDipakai)}</span>`:""}
          </div>
          <div class="px-4 py-4 bg-canvas/60 text-center">
            <p class="font-mono text-lg sm:text-xl font-bold tracking-tight text-ink">${$(e.rumus)}</p>
          </div>
          <div class="px-4 py-3 border-t border-hairline space-y-1.5">
            <p class="font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">Keterangan Simbol</p>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs">
              ${e.keterangan.map(t=>`<li class="flex items-baseline gap-1.5">
                    <span class="font-mono font-bold text-accent shrink-0">${$(t.simbol)}</span>
                    <span class="text-ink/90">= ${$(t.arti)}${t.satuan?` <span class="font-mono text-muted">(${$(t.satuan)})</span>`:""}</span>
                  </li>`).join("")}
            </ul>
            ${e.catatan?`<p class="pt-2 mt-2 border-t border-hairline text-xs text-amberlab leading-relaxed"><strong class="font-semibold">Catatan:</strong> ${$(e.catatan)}</p>`:""}
          </div>
        </div>`;case"comparisonTable":return`
        <div class="rounded-xl border border-hairline bg-surface overflow-hidden">
          ${e.judul?`<div class="px-4 py-2.5 bg-subtle border-b border-hairline font-serif text-base font-bold text-ink">${$(e.judul)}</div>`:""}
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-[13px]">
              <thead class="bg-canvas border-b border-hairline font-mono text-[11px] uppercase text-muted">
                <tr>${e.kolom.map(t=>`<th class="px-3.5 py-2.5 font-semibold whitespace-nowrap">${$(t)}</th>`).join("")}</tr>
              </thead>
              <tbody class="divide-y divide-hairline">
                ${e.baris.map(t=>`<tr class="hover:bg-subtle/40">
                      ${t.map((n,a)=>`<td class="px-3.5 py-2.5 align-top ${a===0?"font-semibold text-ink whitespace-nowrap":"text-ink/90"}">${$(n)}</td>`).join("")}
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
          ${e.catatan?`<p class="px-4 py-2.5 border-t border-hairline text-xs text-muted bg-canvas/50">${$(e.catatan)}</p>`:""}
        </div>`;case"workedRule":return`
        <div class="rounded-xl border border-hairline bg-surface p-4 sm:p-5 space-y-3">
          <p class="font-serif text-base font-bold text-ink">${$(e.judul)}</p>
          <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed">
            ${e.langkah.map(t=>`<li>${$(t)}</li>`).join("")}
          </ol>
          ${e.kesimpulan?`<p class="px-3.5 py-2 rounded-lg status-ok font-mono text-xs font-semibold">${$(e.kesimpulan)}</p>`:""}
        </div>`;case"misconceptionCards":return`
        <div class="space-y-3">
          ${e.judul?`<h3 class="font-serif text-lg font-bold text-ink">${$(e.judul)}</h3>`:""}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${e.item.map(t=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline border-l-4 border-l-amberlab space-y-2">
                <p class="font-mono text-[10px] uppercase tracking-wider text-amberlab font-bold">Luruskan Miskonsepsi</p>
                <p class="text-xs text-muted line-through">${$(t.salah)}</p>
                <p class="text-sm font-semibold text-ink">${$(t.benar)}</p>
                <p class="text-xs text-muted leading-relaxed">${$(t.alasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"applicationCards":return`
        <div class="space-y-3">
          ${e.judul?`<h3 class="font-serif text-lg font-bold text-ink">${$(e.judul)}</h3>`:""}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${e.item.map(t=>`
              <div class="p-4 rounded-xl bg-surface border border-hairline space-y-1.5">
                ${t.tag?`<span class="inline-block px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-accent font-semibold">${$(t.tag)}</span>`:""}
                <p class="font-serif text-base font-bold text-ink leading-snug">${$(t.konteks)}</p>
                <p class="text-xs text-muted leading-relaxed">${$(t.penjelasan)}</p>
              </div>`).join("")}
          </div>
        </div>`;case"callout":return`
        <div class="p-4 rounded-r-xl border border-hairline border-l-4 ${e.gaya==="warn"?"border-l-amberlab bg-subtle/60":e.gaya==="tip"?"border-l-accent bg-subtle/60":"border-l-hairline bg-surface"} space-y-1">
          <p class="font-mono text-[11px] uppercase tracking-wider font-bold text-ink">${$(e.judul)}</p>
          <p class="text-sm text-ink/90 leading-relaxed">${$(e.isi)}</p>
        </div>`;case"selfCheck":return`
        <details class="rounded-xl border border-hairline bg-surface p-4 space-y-2">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Cek Pikiran: ${$(e.pertanyaan)}</summary>
          <p class="pt-2 border-t border-hairline text-xs text-muted leading-relaxed"><strong>Petunjuk:</strong> ${$(e.petunjuk)}</p>
        </details>`}}function Ne(e,t){const n=e.nodes.find(a=>a.id===t)||e.nodes[0];return`
    <div class="rounded-xl border border-hairline bg-surface p-5 space-y-4" data-role="concept-map">
      <div class="space-y-1">
        <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">Peta Konsep Interaktif</p>
        <h3 class="font-serif text-xl font-bold text-ink">${$(e.judul)}</h3>
        ${e.deskripsi?`<p class="text-xs text-muted">${$(e.deskripsi)}</p>`:""}
      </div>
      <div class="flex flex-wrap gap-2">
        ${e.nodes.map((a,l)=>{const s=(n==null?void 0:n.id)===a.id;return`<button type="button" data-map-node="${$(a.id)}" class="px-3 py-2 rounded-lg border text-xs font-semibold transition-colors text-left ${s?"border-accent bg-accent text-white":"border-hairline bg-canvas text-ink hover:border-accent"}"><span class="font-mono mr-1.5 opacity-80">0${l+1}</span>${$(a.label)}</button>`}).join("")}
      </div>
      ${n?`<div class="p-4 rounded-lg bg-canvas border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
               <div class="space-y-1">
                 <p class="font-semibold text-sm text-ink">${$(n.label)}</p>
                 <p class="text-xs text-muted leading-relaxed">${$(n.ringkasan)}</p>
               </div>
               ${typeof n.targetStepIndex=="number"?`<button type="button" data-jump-concept="${n.targetStepIndex}" class="shrink-0 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold">Pelajari →</button>`:""}
             </div>`:""}
    </div>`}function jt(e){var l;const t=e.ringkasanRumus||[],n=e.konstanta||[],a=((l=e.petaKonsep)==null?void 0:l.nodes)||[];return`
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
                       <p class="text-[11px] font-semibold text-accent">${$(s.label)}</p>
                       <p class="font-mono text-sm font-bold text-ink">${$(s.rumus)}</p>
                       <p class="text-[11px] text-muted">${$(s.keterangan)}</p>
                     </div>`).join("")}
               </section>`:""}

        ${n.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Konstanta &amp; Data Acuan</h3>
                 <div class="rounded-lg border border-hairline overflow-hidden">
                   <table class="w-full text-left text-xs">
                     <tbody class="divide-y divide-hairline">
                       ${n.map(s=>`<tr>
                             <td class="px-3 py-2 font-mono font-bold text-accent whitespace-nowrap">${$(s.simbol)}</td>
                             <td class="px-3 py-2 font-mono text-ink">${$(s.nilai)}</td>
                             <td class="px-3 py-2 text-muted text-[11px]">${$(s.catatan||"")}</td>
                           </tr>`).join("")}
                     </tbody>
                   </table>
                 </div>
               </section>`:""}

        ${a.length?`<section class="space-y-2.5">
                 <h3 class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Navigasi Peta Konsep</h3>
                 <div class="space-y-1.5">
                   ${a.map((s,r)=>`<button type="button" data-drawer-jump="${typeof s.targetStepIndex=="number"?s.targetStepIndex:r}" class="w-full text-left p-2.5 rounded-lg border border-hairline bg-canvas hover:border-accent transition-colors space-y-0.5">
                         <p class="text-xs font-semibold text-ink"><span class="font-mono text-accent mr-1.5">0${r+1}</span>${$(s.label)}</p>
                         <p class="text-[11px] text-muted line-clamp-2">${$(s.ringkasan)}</p>
                       </button>`).join("")}
                 </div>
               </section>`:""}
        <p class="text-[11px] text-muted border-t border-hairline pt-3">Drawer ini hanya memuat rumus, konstanta, dan kerangka konsep—tidak menampilkan kunci jawaban soal.</p>
      </aside>
    </div>`}const Pt="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function b(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Nt(e){return e==="teori"?"Soal Teori":e==="penerapan"?"Penerapan":"Perhitungan"}function zt(e,t){var ne,be,he,ge,ye,ve,ke,$e,we,Me,Se,Ce,Le,Ee,Be;const n=!!e.praktikum,a=!!((ne=e.ringkasanRumus)!=null&&ne.length||(be=e.konstanta)!=null&&be.length||(ge=(he=e.petaKonsep)==null?void 0:he.nodes)!=null&&ge.length),l=n?[{key:"fenomena",label:"Fenomena"},{key:"konsep",label:"Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"praktikum",label:"Praktikum & LKPD"},{key:"latihan",label:"Latihan Mandiri"},{key:"evaluasi",label:"Evaluasi & Kirim"}]:[{key:"fenomena",label:"Fenomena & Peta"},{key:"konsep",label:"Materi & Konsep"},{key:"contoh",label:"Contoh Soal"},{key:"latihan",label:"Latihan Uraian"},{key:"evaluasi",label:"Evaluasi PG"},{key:"ayat-kirim",label:"Ayat, Refleksi & Kirim"}],s=o=>l.findIndex(g=>g.key===o);let r=0,m=0,p=(ke=(ve=(ye=e.petaKonsep)==null?void 0:ye.nodes)==null?void 0:ve[0])==null?void 0:ke.id,d=null;const u=`pk_quiz_draft_${e.id}`,c=e.evaluasi.map(()=>null);let i=null;t.innerHTML=`
    <header class="sticky top-0 z-30 border-b border-hairline bg-surface/95 backdrop-blur">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div class="min-w-0">
          <a href="./index.html" class="text-xs font-medium text-accent hover:underline">Kembali ke Alur Belajar</a>
          <h1 class="font-serif text-lg sm:text-xl font-bold truncate">${b(e.meta.judul)}</h1>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          ${a?'<button type="button" data-role="open-ref" class="px-3 py-1.5 rounded-lg border border-accent/40 bg-subtle/60 text-accent text-xs font-semibold hover:bg-accent hover:text-white transition-colors">Rumus &amp; Peta</button>':""}
          <button id="theme-toggle" type="button" class="px-3 py-1.5 rounded-lg border border-hairline text-xs text-muted hover:text-ink">Tema</button>
        </div>
      </div>
      <nav class="max-w-6xl mx-auto px-4 sm:px-6 pb-2.5 flex gap-2 overflow-x-auto" aria-label="Tahapan pembelajaran">
        ${l.map((o,g)=>`
          <button type="button" data-stage-btn="${g}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors">
            <span class="font-mono tabular-nums mr-1.5">0${g+1}</span>${b(o.label)}
          </button>`).join("")}
      </nav>
    </header>
    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      ${l.map((o,g)=>`<section data-stage-panel="${g}" data-stage-key="${o.key}" class="${g===0?"":"hidden "}space-y-6"></section>`).join("")}
      <div class="mt-10 pt-5 border-t border-hairline flex items-center justify-between">
        <button type="button" data-nav="prev" class="px-4 py-2 rounded-lg border border-hairline bg-surface text-sm font-medium disabled:opacity-40">Sebelumnya</button>
        <span data-role="stage-indicator" class="font-mono tabular-nums text-xs text-muted"></span>
        <button type="button" data-nav="next" class="px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium disabled:opacity-40">Lanjut</button>
      </div>
    </main>
    ${a?jt(e):""}
  `;const h=o=>t.querySelector(`[data-stage-key="${o}"]`),f=h("fenomena"),y=!!!e.ayatOfTheDay&&n&&!!e.fenomena.integrasiIslam;f.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 space-y-4">
        <p class="font-mono tabular-nums text-xs uppercase tracking-wider text-accent">
          Kelas ${b(e.meta.kelas)} &middot; Fase ${b(e.meta.fase)}${e.meta.semester?` &middot; Semester ${b(e.meta.semester)}`:""} &middot; ${e.meta.estimasiMenit} menit
        </p>
        <h2 class="font-serif text-3xl font-bold leading-tight">${b(e.fenomena.pertanyaanPemantik)}</h2>
        ${e.fenomena.narasi.map(o=>`<p class="text-[15px] leading-relaxed text-ink/90">${b(o)}</p>`).join("")}
        ${y&&e.fenomena.integrasiIslam?`<blockquote class="pt-4 border-t border-hairline space-y-2">
                <p class="font-arabic text-xl text-ink">${b(e.fenomena.integrasiIslam.arab)}</p>
                <p class="text-xs italic text-muted">${b(e.fenomena.integrasiIslam.arti)} (${b(e.fenomena.integrasiIslam.sumber)})</p>
              </blockquote>`:""}
      </div>
      <div class="lg:col-span-7" data-role="phenomenon-slot"></div>
    </div>
    ${($e=e.meta.tujuanPembelajaran)!=null&&$e.length||(we=e.meta.prasyarat)!=null&&we.length||(Me=e.meta.kataKunci)!=null&&Me.length?`<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
             ${(Se=e.meta.tujuanPembelajaran)!=null&&Se.length?`<div class="lg:col-span-7 p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
                      <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-bold">Tujuan Pembelajaran</p>
                      <ol class="list-decimal pl-5 space-y-1.5 text-sm text-ink/90 leading-relaxed">
                        ${e.meta.tujuanPembelajaran.map(o=>`<li>${b(o)}</li>`).join("")}
                      </ol>
                    </div>`:""}
             <div class="${(Ce=e.meta.tujuanPembelajaran)!=null&&Ce.length?"lg:col-span-5":"lg:col-span-12"} p-5 rounded-xl bg-surface border border-hairline space-y-3">
               ${(Le=e.meta.prasyarat)!=null&&Le.length?`<div class="space-y-1.5">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Prasyarat</p>
                        <ul class="list-disc pl-4 space-y-1 text-xs text-ink/90">
                          ${e.meta.prasyarat.map(o=>`<li>${b(o)}</li>`).join("")}
                        </ul>
                      </div>`:""}
               ${(Ee=e.meta.kataKunci)!=null&&Ee.length?`<div class="space-y-1.5 pt-2 border-t border-hairline">
                        <p class="font-mono text-[11px] uppercase tracking-wider text-muted font-bold">Kata Kunci</p>
                        <div class="flex flex-wrap gap-1.5">
                          ${e.meta.kataKunci.map(o=>`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[11px] text-ink">${b(o)}</span>`).join("")}
                        </div>
                      </div>`:""}
             </div>
           </div>`:""}
    ${e.petaKonsep?`<div data-role="concept-map-slot">${Ne(e.petaKonsep,p)}</div>`:""}
  `;const M=f.querySelector('[data-role="phenomenon-slot"]');Pe({tipe:"phenomenonFigure",config:e.fenomena.gambar,caption:e.fenomena.gambar.caption},M);const k=h("konsep"),w=()=>{var ae;d&&(d(),d=null);const o=e.langkahKonsep[m];if(!o){k.innerHTML='<p class="text-sm text-muted">Belum ada langkah konsep untuk materi ini.</p>';return}const g=o.layout||(o.visual?"split":"wide"),A=(o.blok||[]).map(Tt).join(""),L=`
      ${o.paragraf.map(X=>`<p class="text-[15px] leading-relaxed text-ink/90">${b(X)}</p>`).join("")}
      ${(ae=o.poinKunci)!=null&&ae.length?`<ul class="list-disc pl-5 text-sm space-y-1 text-ink/85">${o.poinKunci.map(X=>`<li>${b(X)}</li>`).join("")}</ul>`:""}
      ${A}
      ${o.miskonsepsi?`<div class="border-l-2 border-amberlab pl-4 py-1 space-y-1">
              <p class="font-mono text-[11px] uppercase tracking-wider text-amberlab font-semibold">Luruskan Miskonsepsi</p>
              <p class="text-xs text-muted line-through">${b(o.miskonsepsi.salah)}</p>
              <p class="text-sm font-semibold text-ink">${b(o.miskonsepsi.benar)}</p>
              <p class="text-xs text-muted">${b(o.miskonsepsi.alasan)}</p>
            </div>`:""}
      ${o.cekPaham?`<div class="pt-3 border-t border-hairline text-xs space-y-1">
              <p class="font-semibold text-ink">Cek Pikiran: ${b(o.cekPaham.pertanyaan)}</p>
              <p class="text-muted">${b(o.cekPaham.petunjuk)}</p>
            </div>`:""}
    `,z=`
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
        <p class="font-mono tabular-nums text-xs text-muted">Sub-materi ${m+1} / ${e.langkahKonsep.length}</p>
        <div class="flex flex-wrap gap-1.5">
          ${e.langkahKonsep.map((X,Y)=>`<button type="button" data-concept-btn="${Y}" title="${b(X.judul)}" class="min-w-[28px] h-7 px-2 rounded border text-xs font-mono tabular-nums ${Y===m?"bg-accent text-white border-accent font-bold":"border-hairline bg-surface text-muted hover:border-accent"}">${Y+1}</button>`).join("")}
        </div>
      </div>
    `;let V="";g==="wide"?V=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${b(o.judul)}</h2>
          ${o.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="space-y-5">${L}</div>
        </div>
      `:g==="visual-top"?V=`
        <div class="space-y-5">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold leading-snug">${b(o.judul)}</h2>
          ${o.visual?'<div class="p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
          <div class="max-w-4xl space-y-5">${L}</div>
        </div>
      `:V=`
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="${o.visual?"lg:col-span-6 order-2 lg:order-1":"lg:col-span-12"} space-y-4">
            <h2 class="font-serif text-2xl font-bold leading-snug">${b(o.judul)}</h2>
            ${L}
          </div>
          ${o.visual?'<div class="lg:col-span-6 lg:sticky lg:top-28 order-1 lg:order-2 p-4 rounded-xl bg-surface border border-hairline" data-role="concept-visual"></div>':""}
        </div>
      `;const ee=`
      <div class="pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2 text-xs">
        <button type="button" data-concept-nav="prev" ${m===0?"disabled":""} class="px-3 py-1.5 rounded-lg border border-hairline bg-surface font-medium disabled:opacity-40 hover:border-accent">← Sub-materi Sebelumnya</button>
        <button type="button" data-concept-nav="next" ${m>=e.langkahKonsep.length-1?"disabled":""} class="px-3 py-1.5 rounded-lg border border-accent/50 bg-surface text-accent font-semibold disabled:opacity-40 hover:bg-accent hover:text-white transition-colors">Sub-materi Berikutnya →</button>
      </div>
    `;k.innerHTML=`${z}${V}${ee}`;const Z=k.querySelector('[data-role="concept-visual"]');Z&&o.visual&&(d=Pe(o.visual,Z))};w();const v=h("contoh");v.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">Contoh Soal Terbimbing</h2>
      <p class="text-sm text-muted">Satu-satunya bagian dengan langkah penyelesaian lengkap (meliputi soal perhitungan, teori, dan penerapan). Buka tiap pembahasan setelah mencoba menalar sendiri.</p>
    </div>
    ${e.contohSoal.map((o,g)=>{var A;return`
      <article class="p-6 rounded-xl bg-surface border border-hairline space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="font-mono tabular-nums text-xs text-accent font-semibold">Contoh ${g+1} &middot; ${b(o.judul)}</p>
          ${o.kategori?`<span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] font-semibold text-ink">${Nt(o.kategori)}</span>`:""}
        </div>
        <p class="text-[15px] leading-relaxed font-medium">${b(o.soal)}</p>
        <details class="border-t border-hairline pt-3">
          <summary class="cursor-pointer text-sm font-semibold text-accent">Buka Langkah Penyelesaian</summary>
          <div class="mt-3 space-y-2.5 text-sm">
            ${(A=o.diketahui)!=null&&A.length?`<p><strong class="text-ink">Diketahui:</strong> ${o.diketahui.map(b).join("; ")}</p>`:""}
            <p><strong class="text-ink">Strategi:</strong> ${b(o.strategi)}</p>
            <ol class="list-decimal pl-5 space-y-1 font-mono text-xs leading-relaxed">${o.langkahPenyelesaian.map(L=>`<li>${b(L)}</li>`).join("")}</ol>
            <p class="pt-2 px-3 py-2 rounded-lg status-ok font-semibold font-mono text-xs">Jawaban Akhir: ${b(o.jawabanAkhir)}</p>
          </div>
        </details>
      </article>`}).join("")}
  `;const S=(Be=e.praktikum)!=null&&Be.labFile?Ie(e.praktikum.labFile):null,E=h("praktikum");E&&e.praktikum&&(E.innerHTML=`
      <div class="space-y-1">
        <h2 class="font-serif text-2xl font-bold">Praktikum Virtual &amp; LKPD</h2>
        <p class="text-sm text-muted">${b(e.praktikum.petunjuk)}</p>
      </div>
      ${S?`<div class="p-4 rounded-xl bg-surface border border-hairline flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="font-semibold text-sm">${b(e.praktikum.judulLab||"Laboratorium Virtual Terkait")}</p>
                <p class="text-xs text-muted">Buka simulasi untuk mengambil data pengamatan asli Anda.</p>
              </div>
              <div class="flex gap-2">
                <button type="button" data-role="toggle-lab" class="px-3.5 py-2 rounded-lg border border-hairline text-xs font-semibold hover:border-accent">Buka di Halaman Ini</button>
                <a data-role="lab-link" href="${b(S)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold">Buka Tab Baru</a>
              </div>
              <div data-role="inline-lab-wrap" class="hidden w-full pt-3">
                <iframe data-role="inline-lab-frame" title="${b(e.praktikum.judulLab||"Simulasi Laboratorium Virtual")}" sandbox="${Pt}" class="w-full h-[520px] rounded-lg border border-hairline" allow="fullscreen"></iframe>
              </div>
            </div>`:""}
      <div class="overflow-x-auto rounded-xl border border-hairline bg-surface">
        <table class="w-full text-left text-xs">
          <thead class="bg-subtle border-b border-hairline text-muted uppercase font-mono">
            <tr>${e.praktikum.tabelLkpd.kolom.map(o=>`<th class="p-3">${b(o)}</th>`).join("")}</tr>
          </thead>
          <tbody class="divide-y divide-hairline">
            ${e.praktikum.tabelLkpd.baris.map((o,g)=>`
              <tr>
                <td class="p-3 font-medium text-ink">${b(o.label)}${o.sublabel?`<div class="text-[11px] text-muted">${b(o.sublabel)}</div>`:""}</td>
                ${Array.from({length:o.jumlahInput},(A,L)=>`<td class="p-2"><input type="text" id="lkpd-obs-r${g+1}-c${L+1}" class="w-full px-2.5 py-1.5 rounded border border-hairline bg-canvas text-xs font-mono" placeholder="Catat data..." /></td>`).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="space-y-4">
        ${e.praktikum.esaiAnalisis.map(o=>`
          <div class="space-y-1.5">
            <label for="${b(o.id)}" class="block text-sm font-semibold">${b(o.pertanyaan)}</label>
            <textarea id="${b(o.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm" placeholder="${b(o.placeholder)}"></textarea>
          </div>`).join("")}
      </div>
    `);const T=h("latihan");T.innerHTML=`
    <div class="space-y-1">
      <h2 class="font-serif text-2xl font-bold">${n?"Latihan Soal Mandiri":`Latihan Soal Uraian (${e.latihanMandiri.length} Soal)`}</h2>
      <p class="text-sm text-muted">
        ${n?"Seluruh jawaban latihan mandiri disimpan otomatis dan akan dianalisis oleh AI setelah dikumpulkan ke database guru.":"Untuk soal perhitungan, kamu cukup menghitung di kertas lalu menuliskan <strong>Diketahui</strong>, <strong>Rumus yang Dipakai</strong>, dan <strong>Hasil Akhir</strong> agar analisis AI tepat dan adil."}
      </p>
    </div>
    ${e.latihanMandiri.map((o,g)=>o.tipe==="hitungan"?`
          <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3" data-calc-group="${b(o.id)}">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-mono tabular-nums text-accent font-semibold">Uraian ${g+1} · Hitungan Terstruktur</span>
              <span class="px-2 py-0.5 rounded bg-subtle font-mono text-[10px] text-muted">${b(o.kategori)}</span>
            </div>
            <p class="text-[15px] leading-relaxed font-medium text-ink">${b(o.soal)}</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div class="space-y-1">
                <label for="${b(o.id)}-diketahui" class="block font-mono text-[11px] font-semibold text-muted">1. Diketahui</label>
                <input id="${b(o.id)}-diketahui" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: m = 11 g, Mr = 44" />
              </div>
              <div class="space-y-1">
                <label for="${b(o.id)}-rumus" class="block font-mono text-[11px] font-semibold text-muted">2. Rumus / Konsep</label>
                <input id="${b(o.id)}-rumus" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: n = m / Mr" />
              </div>
              <div class="space-y-1">
                <label for="${b(o.id)}-hasil" class="block font-mono text-[11px] font-semibold text-muted">3. Hasil Akhir &amp; Satuan</label>
                <input id="${b(o.id)}-hasil" type="text" class="w-full px-3 py-2 rounded-lg border border-hairline bg-canvas text-xs font-mono" placeholder="Contoh: 0,25 mol" />
              </div>
            </div>
          </div>`:`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-mono tabular-nums text-accent font-semibold">${n?`Latihan ${g+1}`:`Uraian ${g+1} · Konsep`}</span>
            <span class="text-muted">${b(o.kategori)}</span>
          </div>
          <label for="${b(o.id)}" class="block text-[15px] leading-relaxed">${b(o.soal)}</label>
          <textarea id="${b(o.id)}" rows="3" class="w-full p-3 rounded-lg border border-hairline bg-canvas text-sm" placeholder="Tuliskan penjelasan dan alasan ilmiah Anda..."></textarea>
        </div>`).join("")}
  `;const H=`
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-serif text-2xl font-bold">${n?"Evaluasi &amp; Pengumpulan Final":`Evaluasi Pilihan Ganda (${e.evaluasi.length} Soal)`}</h2>
        <p class="text-sm text-muted">Pilih satu jawaban paling tepat. Kunci jawaban dan skor tidak ditampilkan saat pengerjaan.</p>
      </div>
      <span data-role="quiz-progress" class="font-mono tabular-nums text-xs px-3 py-1.5 rounded-full bg-subtle border border-hairline">Terjawab: 0 / ${e.evaluasi.length}</span>
    </div>
    <div class="space-y-4">
      ${e.evaluasi.map((o,g)=>`
        <div class="p-5 rounded-xl bg-surface border border-hairline space-y-3">
          <p class="text-[15px] font-medium"><span class="font-mono tabular-nums text-accent mr-2">${g+1}.</span>${b(o.q)}</p>
          <div class="grid grid-cols-1 gap-2">
            ${o.options.map((A,L)=>`
              <button type="button" data-quiz-opt="${g}-${L}" class="text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent transition-colors">
                <span class="font-mono mr-2 text-muted">${String.fromCharCode(65+L)}.</span>${b(A)}
              </button>`).join("")}
          </div>
        </div>`).join("")}
    </div>
  `,J=`
    <div class="pt-4 border-t border-hairline space-y-4">
      <h3 class="font-serif text-xl font-bold">Refleksi Belajar</h3>
      ${e.refleksi.map(o=>`
        <div class="space-y-1">
          <label for="${b(o.id)}" class="block text-sm font-medium">${b(o.pertanyaan)}</label>
          <textarea id="${b(o.id)}" rows="2" class="w-full p-3 rounded-lg border border-hairline bg-surface text-sm"></textarea>
        </div>`).join("")}
    </div>
  `,B=`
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
  `,C=h("evaluasi");if(n)C.innerHTML=`${H}${J}${B}`;else{C.innerHTML=H;const o=h("ayat-kirim"),g=e.ayatOfTheDay||(e.fenomena.integrasiIslam?{...e.fenomena.integrasiIslam,tadabbur:void 0}:void 0);o.innerHTML=`
      ${g?`<section class="p-6 sm:p-8 rounded-xl bg-surface border border-hairline space-y-4 text-center" data-role="ayat-of-the-day">
               <p class="font-mono text-[11px] uppercase tracking-wider text-accent font-bold">Ayat of the Day · Tadabbur Ilmiah</p>
               <p class="font-arabic text-2xl sm:text-3xl text-ink leading-loose">${b(g.arab)}</p>
               <p class="text-sm sm:text-[15px] italic text-ink/90 max-w-2xl mx-auto leading-relaxed">${b(g.arti)}</p>
               <p class="font-mono text-xs text-muted">${b(g.sumber)}</p>
               ${g.tadabbur?`<p class="pt-3 border-t border-hairline text-sm text-muted max-w-2xl mx-auto leading-relaxed">${b(g.tadabbur)}</p>`:""}
             </section>`:""}
      ${J}
      ${B}
    `}const D=()=>{e.evaluasi.forEach((A,L)=>{const z=c[L];t.querySelectorAll(`[data-quiz-opt^="${L}-"]`).forEach(V=>{const ee=V,Z=z!==null&&ee.dataset.quizOpt===`${L}-${z}`;ee.className=Z?"text-left p-3 rounded-lg border-2 border-accent bg-subtle text-sm font-semibold":"text-left p-3 rounded-lg border border-hairline bg-canvas text-sm hover:border-accent"})});const o=c.filter(A=>A!==null).length,g=t.querySelector('[data-role="quiz-progress"]');g&&(g.textContent=`Terjawab: ${o} / ${e.evaluasi.length}`)},K=()=>{try{localStorage.setItem(u,JSON.stringify(c))}catch{}},q=()=>{try{const o=localStorage.getItem(u);if(!o)return;const g=JSON.parse(o);if(!Array.isArray(g))return;e.evaluasi.forEach((A,L)=>{const z=g[L];typeof z=="number"&&Number.isInteger(z)&&z>=0&&z<A.options.length&&(c[L]=z)})}catch{}},P=()=>{try{localStorage.removeItem(u)}catch{}};We(e.id),q(),D();const N=o=>{const g=t.querySelector('[data-role="ref-drawer"]');g&&g.classList.toggle("hidden",!o)},O=()=>{t.querySelectorAll("[data-stage-panel]").forEach((A,L)=>{A.classList.toggle("hidden",L!==r)}),t.querySelectorAll("[data-stage-btn]").forEach((A,L)=>{A.className=L===r?"shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border border-accent bg-accent text-white":"shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border border-hairline bg-surface text-muted hover:text-ink"}),t.querySelector('[data-role="stage-indicator"]').textContent=`Tahap ${r+1} / ${l.length}`;const o=t.querySelector('[data-nav="prev"]'),g=t.querySelector('[data-nav="next"]');o&&(o.disabled=r===0),g&&(g.disabled=r===l.length-1)};t.addEventListener("input",()=>Ye(e.id)),t.addEventListener("click",async o=>{const g=o.target;if(g.closest('[data-role="open-ref"]')){N(!0);return}if(g.closest('[data-role="close-ref"]')||g.closest('[data-role="ref-backdrop"]')){N(!1);return}const A=g.closest("[data-drawer-jump]");if((A==null?void 0:A.dataset.drawerJump)!==void 0){const F=s("konsep");F>=0&&(r=F,m=Math.max(0,Math.min(e.langkahKonsep.length-1,Number(A.dataset.drawerJump))),w(),O()),N(!1);return}const L=g.closest("[data-map-node]");if(L!=null&&L.dataset.mapNode&&e.petaKonsep){p=L.dataset.mapNode;const F=t.querySelector('[data-role="concept-map-slot"]');F&&(F.innerHTML=Ne(e.petaKonsep,p));return}const z=g.closest("[data-jump-concept]");if((z==null?void 0:z.dataset.jumpConcept)!==void 0){const F=s("konsep");F>=0&&(r=F,m=Math.max(0,Math.min(e.langkahKonsep.length-1,Number(z.dataset.jumpConcept))),w(),O());return}const V=g.closest("[data-stage-btn]");if(V){r=Number(V.dataset.stageBtn),O();return}const ee=g.closest("[data-concept-btn]");if(ee){m=Number(ee.dataset.conceptBtn),w();return}const Z=g.closest("[data-concept-nav]");if(Z){Z.dataset.conceptNav==="prev"&&m>0&&m--,Z.dataset.conceptNav==="next"&&m<e.langkahKonsep.length-1&&m++,w();return}const ae=g.closest("[data-nav]");if(ae){ae.dataset.nav==="prev"&&r>0&&r--,ae.dataset.nav==="next"&&r<l.length-1&&r++,O();return}if(g.closest('[data-role="toggle-lab"]')&&S){const F=t.querySelector('[data-role="inline-lab-wrap"]'),I=t.querySelector('[data-role="inline-lab-frame"]'),Q=F.classList.contains("hidden");F.classList.toggle("hidden",!Q),Q&&!I.src&&(I.src=S);return}const X=g.closest("[data-quiz-opt]");if(X){const[F,I]=String(X.dataset.quizOpt).split("-").map(Number);c[F]=I,K(),D();return}if(g.closest("#theme-toggle")){const F=document.documentElement.classList.toggle("dark");try{localStorage.setItem("chemportal_theme",F?"dark":"light")}catch{}return}const Y=g.closest("#pk-check");if(Y){if(Y.disabled)return;const F=t.querySelector("#portal-submission-status"),I=t.querySelector("#pk-class-code").value.trim(),Q=t.querySelector("#pk-student-name").value.trim(),R=t.querySelector('[data-role="verified-fields"]'),G=t.querySelector("#btn-submit-db");if(!I||!Q){i=null,R==null||R.classList.add("hidden"),G.disabled=!0,F.textContent="Isi kode kelas dan nama lengkap terlebih dahulu.";return}Y.disabled=!0,F.textContent="Memeriksa kode kelas dan nama...";try{const j=await at(e.id,I,Q);if(!j.success)throw new Error(String(j.message||"Verifikasi gagal."));const Fe=j.due?new Date(String(j.due)).getTime():NaN,Je=Number.isFinite(Fe)&&Date.now()>Fe&&!j.allowLate;if(!j.stored&&(j.open===!1||Je)){i=null,R==null||R.classList.add("hidden"),G.disabled=!0,F.textContent="Pengumpulan ditutup atau tenggat telah berakhir. Hubungi guru.";return}i={assignmentId:String(j.assignmentId||""),classCode:I.toUpperCase(),studentAccessCode:String(j.studentAccessCode||I.toUpperCase()),name:String(j.name||Q),className:String(j.className||""),nis:String(j.nis||""),revision:Number(j.revision||0)},t.querySelector("#student-name").value=i.name,t.querySelector("#student-class").value=i.className,t.querySelector("#student-nis").value=i.nis,R==null||R.classList.remove("hidden"),G.disabled=!!j.stored,F.textContent=j.stored?`Jawaban atas nama ${i.name} sudah final (${j.submissionId}).`:`Terverifikasi: ${i.name} (${i.className}). Siap mengumpulkan.`}catch(j){i=null,R==null||R.classList.add("hidden"),G.disabled=!0,F.textContent=j instanceof Error?j.message:"Verifikasi gagal."}finally{Y.disabled=!1}return}const re=g.closest("#btn-submit-db");if(re&&i&&!re.disabled){const F=t.querySelector("#portal-submission-status");re.disabled=!0;try{const I=tt(e.id,e.meta.judul,c,e.evaluasi,i),Q=`${i.assignmentId}|${i.name.toLowerCase()}|${i.studentAccessCode}|${i.revision}`,R={...I,assignmentId:i.assignmentId,classCode:i.classCode,studentName:i.name,studentAccessCode:i.studentAccessCode,assignmentRevision:i.revision,submissionId:await He(Q),receiptToken:await He("receipt|"+Q),submittedAt:new Date().toISOString()};F.textContent="Mengirim jawaban final...";const G=await rt(R);if(!G.success||!G.stored)throw new Error(G.message||"Server menolak kiriman.");et(e.id),P(),F.textContent=`Tersimpan dan dikunci. Bukti: ${G.submissionId}`}catch(I){re.disabled=!1,F.textContent=I instanceof Error?I.message:"Pengiriman gagal."}}}),O()}const qt="allow-scripts allow-forms allow-popups allow-same-origin allow-modals";function U(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ze(e,t){e.innerHTML=`
    <div class="max-w-2xl mx-auto p-10 space-y-3">
      <h1 class="font-serif text-2xl font-bold">Materi Belum Dapat Dibuka</h1>
      <p class="text-sm text-muted">${U(t)}</p>
      <a href="./index.html" class="inline-block px-4 py-2 rounded-lg bg-accent text-white text-sm">Kembali ke Alur Belajar</a>
    </div>
  `}async function qe(e,t,n){var a;try{const[l,s]=await Promise.all([Ke(),Oe()]);if(!l.length)return;const r=(s==null?void 0:s.hidden)||{},m=Array.isArray(s==null?void 0:s.learningOrder)&&s.learningOrder.length>0?new Set(s.learningOrder):null,p=l.filter(k=>!(r[k.id]||k.mediaId&&r[k.mediaId]||m&&!m.has(k.id)&&!(k.mediaId&&m.has(k.mediaId)))),d=Ue(p,s),{current:u,prev:c,next:i}=_e(d,e);if(!u)return;const h=U(u.chapter.name.split(":")[0]||u.chapter.name),f=`${U(u.gradeLabel)} · ${h} · Materi ${u.stepInChapter} dari ${u.totalInChapter}`;if(t==="json"){const k=n.querySelector("header > div");if(k){const v=document.createElement("p");v.dataset.role="curriculum-breadcrumb",v.className="font-mono tabular-nums text-[11px] text-muted truncate mt-0.5",v.textContent=f,(a=k.querySelector(".min-w-0"))==null||a.appendChild(v)}const w=n.querySelector("main");if(w){const v=document.createElement("nav");v.dataset.role="adjacent-materials",v.setAttribute("aria-label","Navigasi urutan materi"),v.className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch",v.innerHTML=`
          ${c?`<a href="${U(se(c))}" class="p-3.5 rounded-xl border border-hairline bg-surface hover:border-accent transition-colors text-left space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-muted">← Materi Sebelumnya</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${U(c.title??"")}</span>
                 </a>`:'<div class="hidden sm:block"></div>'}
          <a href="./index.html" class="px-4 py-3 rounded-xl border border-hairline bg-subtle/60 hover:border-accent transition-colors flex items-center justify-center text-xs font-mono font-semibold text-accent">
            Lihat Alur Belajar
          </a>
          ${i?`<a href="${U(se(i))}" class="p-3.5 rounded-xl border border-accent/40 bg-surface hover:border-accent transition-colors text-left sm:text-right space-y-0.5">
                   <span class="block font-mono text-[10px] uppercase tracking-wider text-accent">Materi Selanjutnya →</span>
                   <span class="block text-sm font-semibold text-ink line-clamp-2">${U(i.title??"")}</span>
                 </a>`:`<div class="p-3.5 rounded-xl border border-hairline bg-subtle/40 text-left sm:text-right flex flex-col justify-center">
                   <span class="font-mono text-[10px] uppercase tracking-wider text-muted">Akhir Jalur</span>
                   <span class="text-xs text-muted">Semua materi berurutan selesai.</span>
                 </div>`}
        `,w.appendChild(v)}return}const x=n.querySelector('[data-role="legacy-breadcrumb"]');x&&(x.textContent=f);const y=document.createElement("div");y.dataset.role="adjacent-materials",y.className="border-t border-hairline bg-surface px-4 py-2 flex items-center justify-between gap-3 text-xs",y.innerHTML=`
      ${c?`<a href="${U(se(c))}" class="text-muted hover:text-accent truncate max-w-[40%]">← ${U(c.title??"")}</a>`:'<span class="text-muted">Awal Alur</span>'}
      <a href="./index.html" class="font-mono text-accent font-semibold shrink-0">Alur Belajar</a>
      ${i?`<a href="${U(se(i))}" class="text-accent font-medium hover:underline truncate max-w-[40%]">${U(i.title??"")} →</a>`:'<span class="text-muted">Akhir Alur</span>'}
    `,n.appendChild(y);const M=n.querySelector("#legacy-frame");M&&(M.className="w-full h-[calc(100vh-84px)] border-0 bg-white")}catch{}}try{localStorage.getItem("chemportal_theme")==="dark"&&document.documentElement.classList.add("dark")}catch{}const te=document.getElementById("reader-app"),fe=new URLSearchParams(window.location.search),pe=fe.get("id")||"",It=fe.get("file")||"",Rt=fe.get("title")||"";te.innerHTML='<div class="max-w-3xl mx-auto p-10 text-sm text-muted">Memuat materi pembelajaran...</div>';De({id:pe,file:It,title:Rt}).then(e=>{if(!e.success){ze(te,e.message);return}if(e.format==="json"){document.title=`${e.content.meta.judul} · PortalKimia`,zt(e.content,te),qe({id:pe,mediaId:e.content.id,title:e.content.meta.judul},"json",te);return}document.title=`${e.title} · PortalKimia (Edisi Klasik)`,te.innerHTML=`
      <div class="border-b border-hairline bg-surface px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
        <div class="flex items-center gap-3 min-w-0">
          <a href="./index.html" class="text-accent font-medium hover:underline shrink-0">← Alur Belajar</a>
          <span data-role="legacy-breadcrumb" class="font-mono text-[11px] text-muted truncate"></span>
        </div>
        <span class="font-mono text-muted shrink-0">Mode Edisi Klasik</span>
      </div>
      <iframe id="legacy-frame" sandbox="${qt}" class="w-full h-[calc(100vh-45px)] border-0 bg-white" allow="fullscreen; clipboard-write"></iframe>
    `;const t=document.getElementById("legacy-frame");t.srcdoc=Qe(e.html),qe({id:pe,title:e.title},"legacy",te)}).catch(e=>{ze(te,e instanceof Error?e.message:"Terjadi kesalahan saat memuat materi.")});
