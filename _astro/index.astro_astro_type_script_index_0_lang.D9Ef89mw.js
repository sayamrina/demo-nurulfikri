import{a as e,l as t}from"./store.CSuUlYHc.js";import{n}from"./berita-card.pPIPMiHT.js";var r=(e,t)=>new Date(e+`T00:00:00`).toLocaleDateString(`id-ID`,t);function i(e){let t=e.selesai&&e.selesai!==e.mulai?`${r(e.mulai,{day:`numeric`,month:`short`})} – ${r(e.selesai,{day:`numeric`,month:`short`,year:`numeric`})}`:r(e.mulai,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`});return`<li class="flex gap-4 py-4" data-unit="${n(e.unit)}">
  <div class="flex w-14 shrink-0 flex-col items-center rounded-xl bg-paper py-2 text-navy ring-1 ring-line">
    <span class="text-xl font-extrabold leading-none">${r(e.mulai,{day:`numeric`})}</span>
    <span class="mt-1 text-xs font-semibold text-muted">${r(e.mulai,{month:`short`})}</span>
  </div>
  <div class="min-w-0 flex-1">
    <p class="font-bold leading-snug text-ink">${n(e.judul)}</p>
    <p class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
      <span>${t}</span>
      <span class="rounded-full bg-sky-50 px-2 py-0.5 text-xs font-bold text-navy">${e.unit===`Semua`?`Semua unit`:n(e.unit)}</span>
      ${e.contoh?`<span class="tag-contoh">contoh</span>`:``}
    </p>
  </div>
  <button type="button" data-ics="${n(e.id)}" class="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-navy ring-1 ring-line hover:bg-paper" aria-label="Simpan ke kalender: ${n(e.judul)}">
    <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4M16 2v4M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8M3 10h18M16 19h6M19 16v6"/></svg>
  </button>
</li>`}function a(e){let t=e=>e.replaceAll(`-`,``),n=new Date((e.selesai??e.mulai)+`T00:00:00Z`);n.setUTCDate(n.getUTCDate()+1);let r=new Date().toISOString().replace(/[-:]/g,``).replace(/\.\d+/,``);return[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Demo SIT Nurul Fikri Aceh//ID`,`BEGIN:VEVENT`,`UID:${e.id}@demo-nurulfikri`,`DTSTAMP:${r}`,`DTSTART;VALUE=DATE:${t(e.mulai)}`,`DTEND;VALUE=DATE:${n.toISOString().slice(0,10).replaceAll(`-`,``)}`,`SUMMARY:${e.judul.replace(/[,;]/g,`\\$&`)} (SIT Nurul Fikri Aceh)`,`END:VEVENT`,`END:VCALENDAR`].join(`\r
`)}var o=document.getElementById(`kal-list`),s=document.getElementById(`kal-empty`),c=`Semua`;function l(){t()&&(o.innerHTML=e().map(i).join(``));let n=0;o.querySelectorAll(`li`).forEach(e=>{let t=c===`Semua`||e.dataset.unit===`Semua`||e.dataset.unit===c;e.hidden=!t,t&&n++}),s.classList.toggle(`hidden`,n>0)}document.querySelectorAll(`#kal-filter button`).forEach(e=>e.addEventListener(`click`,()=>{c=e.dataset.f,document.querySelectorAll(`#kal-filter button`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),l()})),o.addEventListener(`click`,t=>{let n=t.target.closest(`[data-ics]`);if(!n)return;let r=e().find(e=>e.id===n.dataset.ics);if(!r)return;let i=new Blob([a(r)],{type:`text/calendar`}),o=Object.assign(document.createElement(`a`),{href:URL.createObjectURL(i),download:`${r.id}.ics`});o.click(),URL.revokeObjectURL(o.href),window.dispatchEvent(new CustomEvent(`nf-toast`,{detail:`“${r.judul}” diunduh sebagai file kalender (.ics).`}))}),l();