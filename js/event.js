(function () {
  const events = Array.isArray(window.PORTAL_EVENTS) ? window.PORTAL_EVENTS : [];
  const searchInput = document.getElementById("filter-search");
  const categorySelect = document.getElementById("filter-category");
  const quotaSelect = document.getElementById("filter-quota");
  const sortSelect = document.getElementById("filter-sort");
  const filterForm = document.getElementById("event-filter-form");
  const statusEl = document.getElementById("results-status");
  const gridEl = document.getElementById("event-catalog-grid");
  const scheduleSelect = document.getElementById("filter-schedule");

  function isWeekendEvent(ev) {
    if (ev.sortDate) {
      const parsed = new Date(ev.sortDate + "T00:00:00");
      if (!isNaN(parsed.getTime())) {
        const day = parsed.getDay();
        return day === 0 || day === 6;
      }
    }
    const text = (ev.dateText || "").toLowerCase();
    return text.indexOf("sabtu") !== -1 || text.indexOf("minggu") !== -1;
  }

  const breakdownEl = document.createElement("span");
  breakdownEl.className = "results-breakdown";
  if (statusEl && statusEl.parentNode) {
    statusEl.parentNode.insertBefore(breakdownEl, statusEl.nextSibling);
  }

  function applyFiltersFromURL() {
    const params = new URLSearchParams(window.location.search);
    if (params.has("search")) searchInput.value = params.get("search");
    if (params.has("category")) categorySelect.value = params.get("category");
    if (params.has("quota")) quotaSelect.value = params.get("quota");
    if (params.has("sort")) sortSelect.value = params.get("sort");
    if (scheduleSelect && params.has("schedule")) {
      scheduleSelect.value = params.get("schedule");
    }
  }

  function updateURLFromFilters() {
    const params = new URLSearchParams();
    if (searchInput.value.trim()) params.set("search", searchInput.value.trim());
    if (categorySelect.value !== "semua") params.set("category", categorySelect.value);
    if (quotaSelect.value !== "semua") params.set("quota", quotaSelect.value);
    if (sortSelect.value !== "tanggal") params.set("sort", sortSelect.value);
    if (scheduleSelect && scheduleSelect.value !== "semua") {
      params.set("schedule", scheduleSelect.value);
    }
    const queryString = params.toString();
    const newUrl = window.location.pathname + (queryString ? "?" + queryString : "");
    window.history.replaceState(null, "", newUrl);
  }


  function formatRupiah(angka) {
    return "Rp " + Number(angka).toLocaleString("id-ID");
  }

  function getMinPrice(ev) {
    if (!ev.tiers || ev.tiers.length === 0) return 0;
    return Math.min.apply(null, ev.tiers.map(function (t) { return t.price; }));
  }

  function getTotalQuota(ev) {
    if (!ev.tiers || ev.tiers.length === 0) return 0;
    return ev.tiers.reduce(function (sum, t) { return sum + t.quota; }, 0);
  }
  applyFiltersFromURL();
  
  function renderEvents() {
    const keyword = (searchInput.value || "").trim().toLowerCase();
    const category = categorySelect.value;
    const quotaFilter = quotaSelect.value;
    const sortBy = sortSelect.value;
    const scheduleFilter = scheduleSelect ? scheduleSelect.value : "semua";

    const filtered = events.filter(function (ev) {
      const totalQuota = getTotalQuota(ev);
      const matchCategory = category === "semua" || ev.category === category;
      const matchQuota =
        quotaFilter === "semua" ||
        (quotaFilter === "terbatas" && totalQuota <= 150) ||
        (quotaFilter === "banyak" && totalQuota > 150);

      const searchableText = [
        ev.title,
        ev.category,
        ev.venue,
        ev.organizer,
        ev.summary
      ].join(" ").toLowerCase();
      const weekend = isWeekendEvent(ev);
      const matchSchedule =
        scheduleFilter === "semua" ||
        (scheduleFilter === "weekend" && weekend) ||
        (scheduleFilter === "weekday" && !weekend);

      const matchKeyword = keyword === "" || searchableText.indexOf(keyword) !== -1;
      return matchCategory && matchQuota && matchKeyword && matchSchedule;
    });

    filtered.sort(function (a, b) {
      if (sortBy === "harga-rendah") {
        return getMinPrice(a) - getMinPrice(b);
      }
      if (sortBy === "harga-tinggi") {
        return getMinPrice(b) - getMinPrice(a);
      }
      return a.sortDate.localeCompare(b.sortDate);
    });

    statusEl.textContent = "Menampilkan " + filtered.length + " dari " + events.length + " agenda terdaftar.";
    updateURLFromFilters();
    const totalAvailableSeats = filtered.reduce(function (acc, ev) {
      return acc + getTotalQuota(ev);
    }, 0);
    breakdownEl.textContent = " (Total " + totalAvailableSeats.toLocaleString("id-ID") + " tiket tersedia pada hasil ini)";
    updateURLFromFilters();
    const totalAvailableSeats = filtered.reduce(function (acc, ev) {
      return acc + getTotalQuota(ev);
    }, 0);
    breakdownEl.textContent = " (Total " + totalAvailableSeats.toLocaleString("id-ID") + " tiket tersedia pada hasil ini)";
    if (filtered.length === 0) {
      gridEl.innerHTML =
        '<article class="catalog-item">' +
          '<h2>Tidak Ada Acara yang Cocok</h2>' +
          '<p>Kata kunci atau kombinasi filter yang dipilih belum memiliki jadwal. Atur ulang filter untuk melihat seluruh daftar acara.</p>' +
          '<div class="action-row">' +
            '<button type="button" class="btn btn-primary" id="reset-filter-btn">Atur Ulang Filter</button>' +
          '</div>' +
        '</article>';

      const resetBtn = document.getElementById("reset-filter-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          filterForm.reset();
          renderEvents();
        });
      }
      return;
    }

    gridEl.innerHTML = filtered.map(function (ev) {
      const minPrice = getMinPrice(ev);
      const totalQuota = getTotalQuota(ev);
      const quotaClass = totalQuota <= 145 ? ' class="quota-alert"' : "";
      const quotaLabel = totalQuota <= 145 ? totalQuota + " kursi tersisa (Terbatas)" : totalQuota + " tiket tersedia";

      return (
        '<article class="catalog-item">' +
          '<h2>' + ev.title + '</h2>' +
          '<figure class="media-slot ratio-16-10">' +
            '<img src="' + ev.image + '" alt="' + ev.title + '" width="800" height="500" loading="lazy" onerror="this.parentElement.classList.add('is-missing')">' +
            '<figcaption>' + ev.image + ' (Rasio 16:10)</figcaption>' +
          '</figure>' +
          '<p>' + ev.summary + '</p>' +
          '<dl class="meta-pairs">' +
            '<dt>Kategori</dt><dd>' + ev.category + '</dd>' +
            '<dt>Jadwal</dt><dd>' + ev.dateText + ' (' + ev.timeText + ')</dd>' +
            '<dt>Lokasi</dt><dd>' + ev.venue + '</dd>' +
            '<dt>Kuota</dt><dd' + quotaClass + '>' + quotaLabel + '</dd>' +
            '<dt>Harga Mulai</dt><dd>' + formatRupiah(minPrice) + '</dd>' +
          '</dl>' +
          '<div class="action-row">' +
            '<a class="btn" href="./detail.html?id=' + encodeURIComponent(ev.id) + '">Lihat Detail</a>' +
            '<a class="btn btn-primary" href="./tiket.html?event=' + encodeURIComponent(ev.id) + '">Pesan Tiket</a>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  filterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    renderEvents();
  });

  searchInput.addEventListener("input", renderEvents);
  categorySelect.addEventListener("change", renderEvents);
  quotaSelect.addEventListener("change", renderEvents);
  sortSelect.addEventListener("change", renderEvents);  
  if (scheduleSelect) {
    scheduleSelect.addEventListener("change", renderEvents);
  }

  filterForm.addEventListener("reset", function () {
    setTimeout(renderEvents, 0);
  });

  renderEvents();
  document.addEventListener("keydown", function (e) {
    const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : "";
    const isTyping = activeTag === "input" || activeTag === "select" || activeTag === "textarea";

    if (e.key === "/" && !isTyping) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === "Escape" && document.activeElement === searchInput && searchInput.value !== "") {
      searchInput.value = "";
      renderEvents();
    }
  });

  const backToTopLink = document.querySelector(".back-to-top");
  if (backToTopLink) {
    backToTopLink.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
