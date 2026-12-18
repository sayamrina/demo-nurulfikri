var e=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),t=e=>new Date(e+`T00:00:00`).toLocaleDateString(`id-ID`,{day:`numeric`,month:`short`,year:`numeric`}),n={Berita:`bg-sky-50 text-navy`,Prestasi:`bg-orange-50 text-[#8A5300]`,Kegiatan:`bg-green-50 text-green`},r=`<svg viewBox="0 0 100 100" class="size-20 text-white/25" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="20" y="20" width="60" height="60"/><rect x="20" y="20" width="60" height="60" transform="rotate(45 50 50)"/></g><circle cx="50" cy="50" r="13" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;function i(i,a,o={}){let s=i.gambar?`<img src="${a}img/${e(i.gambar)}" alt="" loading="lazy" decoding="async" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />`:`<div class="flex h-full w-full items-center justify-center bg-navy">${r}</div>`;return`<article class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
  <div class="${o.lead,`aspect-[16/10]`} overflow-hidden bg-paper">${s}</div>
  <div class="flex flex-1 flex-col gap-2 p-5">
    <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
      <span class="rounded-full px-2.5 py-1 ${n[i.kategori]??``}">${e(i.kategori)}</span>
      ${i.unit===`Semua`?``:`<span>${e(i.unit)}</span>`}
      <time datetime="${e(i.tanggal)}">${t(i.tanggal)}</time>
      ${i.baru?`<span class="tag-contoh">dari panel admin</span>`:``}
    </div>
    <h3 class="text-[1.05rem] font-bold leading-snug text-navy"><a href="${function(e,t){return e.baru?`${t}berita/baca/?id=${encodeURIComponent(e.slug)}`:`${t}berita/${e.slug}/`}(i,a)}" class="after:absolute after:inset-0 hover:underline hover:underline-offset-4">${e(i.judul)}</a></h3>
    <p class="line-clamp-3 text-sm leading-relaxed text-muted">${e(i.ringkas)}</p>
  </div>
</article>`}export{e as n,i as t};