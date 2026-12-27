document.addEventListener("DOMContentLoaded", function () {
  const events = window.PORTAL_EVENTS || [];
  const h = window.PORTAL_HELPERS;
  if (!h || events.length === 0) return;

  h.syncEventQuotas();

  const sorotanBox = document.getElementById("sorotan-event-box");
  const grid = document.getElementById("grid-event");
  const cari = document.getElementById("cari-event");
  const kat = document.getElementById("filter-kategori");
  const kuota = document.getElementById("filter-kuota");
  const reset = document.getElementById("btn-reset");
  const info = document.getElementById("info-hasil");
  const kosong = document.getElementById("kosong-event");

  function renderSorotan() {
    if (!sorotanBox) return;
    const ev = h.getFeaturedEvent();
    const qMeta = h.getQuotaMeta(ev);
    const minPrice = h.getMinPrice(ev);

    sorotanBox.innerHTML = "";
    const card = document.createElement("article");
    card.className = "sorotan-banner-card";

    const media = h.createMediaElement(ev, "sorotan-media-frame");

    const body = document.createElement("div");
    body.className = "sorotan-banner-body";
    body.innerHTML = `
      <div class="sorotan-badges">
        <span class="badge-emas">Sorotan Utama</span>
        <span class="badge-hangat">${h.escapeHtml(ev.category)}</span>
        <span class="${qMeta.badgeClass}">${h.escapeHtml(qMeta.label)}</span>
      </div>
      <h2>${h.escapeHtml(ev.title)}</h2>
      <p>${h.escapeHtml(ev.summary)}</p>
      <div class="sorotan-meta-list">
        <span>${h.escapeHtml(ev.dateText)}</span>
        <span>&middot;</span>
        <span>${h.escapeHtml(ev.timeText)}</span>
        <span>&middot;</span>
        <span>${h.escapeHtml(ev.venue)}</span>
      </div>
      <div class="sorotan-price-row">
        <span class="price-tag">Mulai ${h.formatRupiah(minPrice)}</span>
        <div class="sorotan-actions">
          <a class="btn-utama" href="./detail.html?id=${encodeURIComponent(ev.id)}">Lihat Detail &amp; Jadwal</a>
          <a class="btn-biasa" href="./tiket.html?id=${encodeURIComponent(ev.id)}">Pesan Tiket</a>
        </div>
      </div>
    `;

    card.appendChild(media);
    card.appendChild(body);
    sorotanBox.appendChild(card);
  }

  function renderGrid() {
    const q = cari.value.trim().toLowerCase();
    const k = kat.value;
    const s = kuota.value;

    const list = events.filter(function (ev) {
      const qMeta = h.getQuotaMeta(ev);
      const matchKat = k === "semua" || h.getCategoryKey(ev.category) === k;
      const matchKuota = s === "semua" || qMeta.filterKey === s;
      const haystack = (ev.title + " " + ev.venue + " " + ev.organizer + " " + ev.summary).toLowerCase();
      const matchQ = !q || haystack.includes(q);
      return matchKat && matchKuota && matchQ;
    });

    grid.innerHTML = "";
    info.textContent = "Menampilkan " + list.length + " dari " + events.length + " agenda terdaftar.";
    kosong.hidden = list.length > 0;

    list.forEach(function (ev) {
      const qMeta = h.getQuotaMeta(ev);
      const minPrice = h.getMinPrice(ev);
      const card = document.createElement("article");
      card.className = ev.featured ? "event-card is-featured" : "event-card";

      const top = document.createElement("div");
      top.className = "event-card-top";

      const media = h.createMediaElement(ev, "event-card-media");

      const badges = document.createElement("div");
      badges.className = "sorotan-badges";
      badges.innerHTML = (ev.featured ? `<span class="badge-emas">Sorotan Utama</span>` : "") + `<span class="event-tag">${h.escapeHtml(ev.category)}</span>`;

      const body = document.createElement("div");
      body.className = "event-card-body";
      body.innerHTML = `
        <h2>${h.escapeHtml(ev.title)}</h2>
        <p class="event-card-summary">${h.escapeHtml(ev.summary)}</p>
        <div class="event-meta-stack">
          <span>${h.escapeHtml(ev.dateText)} &middot; ${h.escapeHtml(ev.timeText)}</span>
          <span>${h.escapeHtml(ev.venue)}</span>
          <span>${h.escapeHtml(ev.organizer)}</span>
        </div>
      `;

      top.appendChild(media);
      top.appendChild(badges);
      top.appendChild(body);

      const bottom = document.createElement("div");
      bottom.innerHTML = `
        <div class="event-price-quota">
          <span class="price-tag">Mulai ${h.formatRupiah(minPrice)}</span>
          <span class="${qMeta.badgeClass}">${h.escapeHtml(qMeta.label)}</span>
        </div>
        <div class="event-foot-actions">
          <a href="./detail.html?id=${encodeURIComponent(ev.id)}">Lihat detail &rarr;</a>
          <a class="link-tiket-mini" href="./tiket.html?id=${encodeURIComponent(ev.id)}">Tiket</a>
        </div>
      `;

      card.appendChild(top);
      card.appendChild(bottom);
      grid.appendChild(card);
    });
  }

  cari.addEventListener("input", renderGrid);
  kat.addEventListener("change", renderGrid);
  kuota.addEventListener("change", renderGrid);
  reset.addEventListener("click", function () {
    cari.value = "";
    kat.value = "semua";
    kuota.value = "semua";
    renderGrid();
  });

  renderSorotan();
  renderGrid();
});
