document.addEventListener("DOMContentLoaded", function () {
  const events = window.PORTAL_EVENTS || [];
  const h = window.PORTAL_HELPERS;
  if (!h || events.length === 0) return;

  h.syncEventQuotas();

  const switcher = document.getElementById("event-switcher");
  const heroBox = document.getElementById("detail-hero");
  const descBox = document.getElementById("detail-description");
  const rundownList = document.getElementById("timeline-list");
  const performerList = document.getElementById("performer-list");
  const tierList = document.getElementById("tier-list");
  const relatedGrid = document.getElementById("related-events");
  const pageTitleEl = document.getElementById("judul-detail");
  const pageSubEl = document.getElementById("subjudul-detail");

  const params = new URLSearchParams(window.location.search);
  let activeEvent = h.getEventById(params.get("id"));

  function renderSwitcher() {
    if (!switcher) return;
    switcher.innerHTML = "";
    events.forEach(function (ev) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "switcher-btn";
      btn.setAttribute("aria-current", ev.id === activeEvent.id ? "true" : "false");
      if (ev.featured) {
        const dot = document.createElement("span");
        dot.className = "switcher-dot";
        dot.setAttribute("aria-hidden", "true");
        btn.appendChild(dot);
      }
      const shortTitle = ev.title.split(":")[0];
      btn.appendChild(document.createTextNode(shortTitle));
      btn.addEventListener("click", function () {
        activeEvent = ev;
        const url = new URL(window.location.href);
        url.searchParams.set("id", ev.id);
        window.history.replaceState({}, "", url.toString());
        renderAll();
      });
      switcher.appendChild(btn);
    });
  }

  function renderHero() {
    const ev = activeEvent;
    const qMeta = h.getQuotaMeta(ev);
    const minPrice = h.getMinPrice(ev);
    const maxPrice = h.getMaxPrice(ev);
    const priceLabel = minPrice === maxPrice
      ? h.formatRupiah(minPrice)
      : h.formatRupiah(minPrice) + " - " + h.formatRupiah(maxPrice);

    if (pageTitleEl) pageTitleEl.textContent = ev.featured ? "Sorotan Utama & Detail Acara" : "Detail Acara & Jadwal";
    if (pageSubEl) pageSubEl.textContent = ev.category + " — " + ev.dateText + " di " + ev.venue;

    heroBox.innerHTML = "";

    const figure = document.createElement("figure");
    figure.className = "detail-figure";
    const mediaWrap = h.createMediaElement(ev, "detail-media-wrap");
    const caption = document.createElement("figcaption");
    caption.textContent = ev.imageCaption || ev.venue;
    figure.appendChild(mediaWrap);
    figure.appendChild(caption);

    const info = document.createElement("div");
    info.className = "detail-hero-info";
    info.innerHTML = `
      <div class="sorotan-badges">
        ${ev.featured ? `<span class="badge-emas">Sorotan Utama</span>` : ""}
        <span class="badge-hangat">${h.escapeHtml(ev.category)}</span>
        <span class="${qMeta.badgeClass}">${h.escapeHtml(qMeta.label)}</span>
      </div>
      <h2>${h.escapeHtml(ev.title)}</h2>
      <p class="detail-summary">${h.escapeHtml(ev.summary)}</p>
      <dl class="detail-meta-grid">
        <div class="detail-meta-item">
          <dt>Tanggal</dt>
          <dd>${h.escapeHtml(ev.dateText)}</dd>
        </div>
        <div class="detail-meta-item">
          <dt>Waktu</dt>
          <dd>${h.escapeHtml(ev.timeText)}</dd>
        </div>
        <div class="detail-meta-item">
          <dt>Lokasi</dt>
          <dd>${h.escapeHtml(ev.venue)}</dd>
        </div>
        <div class="detail-meta-item">
          <dt>Penyelenggara</dt>
          <dd>${h.escapeHtml(ev.organizer)}</dd>
        </div>
        <div class="detail-meta-item">
          <dt>Harga Tiket</dt>
          <dd>${h.escapeHtml(priceLabel)}</dd>
        </div>
        <div class="detail-meta-item">
          <dt>Sisa Kuota Total</dt>
          <dd>${qMeta.total} kursi</dd>
        </div>
      </dl>
      <div class="detail-actions">
        <a class="btn-utama" href="./tiket.html?id=${encodeURIComponent(ev.id)}">Pesan Tiket Acara Ini</a>
        <a class="btn-biasa" href="./event.html">&larr; Kembali ke Daftar Event</a>
      </div>
    `;

    heroBox.appendChild(figure);
    heroBox.appendChild(info);
  }

  function renderDetails() {
    const ev = activeEvent;

    descBox.innerHTML = "";
    ev.description.forEach(function (para) {
      const p = document.createElement("p");
      p.textContent = para;
      descBox.appendChild(p);
    });

    rundownList.innerHTML = "";
    ev.rundown.forEach(function (item, idx) {
      const li = document.createElement("li");
      if (idx === 0) li.classList.add("is-active");
      li.innerHTML = `<strong>${h.escapeHtml(item.time)}</strong> &mdash; ${h.escapeHtml(item.agenda)}`;
      li.addEventListener("click", function () {
        rundownList.querySelectorAll("li").forEach(function (el) {
          el.classList.remove("is-active");
        });
        li.classList.add("is-active");
      });
      rundownList.appendChild(li);
    });

    performerList.innerHTML = "";
    ev.performers.forEach(function (name, idx) {
      const li = document.createElement("li");
      li.innerHTML = `<span class="performer-num">${idx + 1}</span><span>${h.escapeHtml(name)}</span>`;
      performerList.appendChild(li);
    });

    tierList.innerHTML = "";
    ev.tiers.forEach(function (tier) {
      const isLow = tier.quota <= 30;
      const badgeClass = isLow ? "status-sisa" : "status-aman";
      const quotaText = tier.quota === 0 ? "Habis" : (isLow ? "Sisa " + tier.quota : tier.quota + " kursi");
      const card = document.createElement("article");
      card.className = "tier-card";
      card.innerHTML = `
        <div class="tier-card-head">
          <h3>${h.escapeHtml(tier.name)}</h3>
          <span class="tier-card-price">${h.formatRupiah(tier.price)}</span>
        </div>
        <p>${h.escapeHtml(tier.note)}</p>
        <div class="tier-card-foot">
          <span class="${badgeClass}">${h.escapeHtml(quotaText)}</span>
          <a class="link-aksi" href="./tiket.html?id=${encodeURIComponent(ev.id)}&amp;tier=${encodeURIComponent(tier.code)}">Pilih paket &rarr;</a>
        </div>
      `;
      tierList.appendChild(card);
    });
  }

  function renderRelated() {
    if (!relatedGrid) return;
    const others = events
      .filter(function (ev) { return ev.id !== activeEvent.id; })
      .sort(function (a, b) {
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      })
      .slice(0, 3);

    relatedGrid.innerHTML = "";
    others.forEach(function (ev) {
      const qMeta = h.getQuotaMeta(ev);
      const card = document.createElement("article");
      card.className = "kartu";

      const top = document.createElement("div");
      top.className = "kartu-atas";
      top.innerHTML = `<span class="${ev.featured ? "badge-emas" : "badge-hangat"}">${h.escapeHtml(ev.featured ? "Sorotan Utama" : ev.category)}</span><span class="${qMeta.badgeClass}">${h.escapeHtml(qMeta.label)}</span>`;

      const media = h.createMediaElement(ev, "event-card-media");

      const title = document.createElement("h3");
      title.textContent = ev.title;

      const meta = document.createElement("div");
      meta.className = "kartu-meta";
      meta.innerHTML = `<span>${h.escapeHtml(ev.dateText)}</span><span>&middot;</span><span>${h.escapeHtml(ev.venue)}</span>`;

      const foot = document.createElement("div");
      foot.className = "event-foot-actions";
      foot.innerHTML = `<span class="price-tag">Mulai ${h.formatRupiah(h.getMinPrice(ev))}</span><a class="link-aksi" href="./detail.html?id=${encodeURIComponent(ev.id)}">Lihat detail &rarr;</a>`;

      card.appendChild(top);
      card.appendChild(media);
      card.appendChild(title);
      card.appendChild(meta);
      card.appendChild(foot);
      relatedGrid.appendChild(card);
    });
  }

  function renderAll() {
    renderSwitcher();
    renderHero();
    renderDetails();
    renderRelated();
  }

  renderAll();
});
