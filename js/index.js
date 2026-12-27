document.addEventListener("DOMContentLoaded", function () {
  const events = window.PORTAL_EVENTS || [];
  const h = window.PORTAL_HELPERS;
  if (!h || events.length === 0) return;

  h.syncEventQuotas();

  const statAgenda = document.getElementById("stat-agenda");
  const statKategori = document.getElementById("stat-kategori");
  const statKuota = document.getElementById("stat-kuota");
  const statLokasi = document.getElementById("stat-lokasi");
  const featuredGrid = document.getElementById("featured-grid");
  const allBtn = document.getElementById("btn-semua-event");

  const totalKuota = events.reduce(function (sum, ev) {
    return sum + h.getTotalQuota(ev);
  }, 0);
  const categories = new Set(events.map(function (ev) { return ev.category; }));
  const venues = new Set(events.map(function (ev) { return ev.venue; }));

  if (statAgenda) statAgenda.textContent = events.length + " Agenda";
  if (statKategori) statKategori.textContent = categories.size + " Kategori";
  if (statKuota) statKuota.textContent = totalKuota.toLocaleString("id-ID") + " Tiket";
  if (statLokasi) statLokasi.textContent = venues.size + " Lokasi";
  if (allBtn) allBtn.textContent = "Buka Semua Event (" + events.length + " Acara)";

  if (featuredGrid) {
    const featured = h.getFeaturedEvent();
    const others = events.filter(function (ev) { return ev.id !== featured.id; }).slice(0, 2);
    const list = [featured].concat(others);

    featuredGrid.innerHTML = "";
    list.forEach(function (ev) {
      const qMeta = h.getQuotaMeta(ev);
      const card = document.createElement("article");
      card.className = "kartu";

      const top = document.createElement("div");
      top.className = "kartu-atas";
      const badgeText = ev.featured ? "Sorotan Utama" : ev.category;
      const badgeClass = ev.featured ? "badge-emas" : "badge-hangat";
      top.innerHTML = `<span class="${badgeClass}">${h.escapeHtml(badgeText)}</span><span class="${qMeta.badgeClass}">${h.escapeHtml(qMeta.label)}</span>`;

      const media = h.createMediaElement(ev, "event-card-media");

      const title = document.createElement("h3");
      title.textContent = ev.title;

      const summary = document.createElement("p");
      summary.textContent = ev.summary;

      const meta = document.createElement("div");
      meta.className = "kartu-meta";
      meta.innerHTML = `<span>${h.escapeHtml(ev.dateText)}</span><span>&middot;</span><span>${h.escapeHtml(ev.venue)}</span>`;

      const foot = document.createElement("div");
      foot.className = "event-foot-actions";
      foot.innerHTML = `<span class="price-tag">Mulai ${h.formatRupiah(h.getMinPrice(ev))}</span><a class="link-aksi" href="./detail.html?id=${encodeURIComponent(ev.id)}">Lihat detail &rarr;</a>`;

      card.appendChild(top);
      card.appendChild(media);
      card.appendChild(title);
      card.appendChild(summary);
      card.appendChild(meta);
      card.appendChild(foot);
      featuredGrid.appendChild(card);
    });
  }
});
