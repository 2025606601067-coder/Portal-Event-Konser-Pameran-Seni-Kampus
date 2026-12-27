document.addEventListener("DOMContentLoaded", function () {
  const events = window.PORTAL_EVENTS || [];
  const h = window.PORTAL_HELPERS;
  if (!h || events.length === 0) return;

  h.syncEventQuotas();

  const form = document.getElementById("form-tiket");
  const selectEvent = document.getElementById("pilih-event");
  const selectTier = document.getElementById("jenis-tiket");
  const qty = document.getElementById("qty-tiket");
  const nama = document.getElementById("nama-pemesan");
  const tierNote = document.getElementById("tier-info-note");
  const errBox = document.getElementById("form-error");
  const total = document.getElementById("total-biaya");
  const out = document.getElementById("output-tiket");
  const riwayatList = document.getElementById("riwayat-list");
  const clearBtn = document.getElementById("btn-hapus-riwayat");

  const params = new URLSearchParams(window.location.search);
  const initialEventId = params.get("id");
  const initialTierCode = params.get("tier");

  function populateEvents(selectedId) {
    selectEvent.innerHTML = "";
    events.forEach(function (ev) {
      const opt = document.createElement("option");
      opt.value = ev.id;
      opt.textContent = ev.title + (ev.featured ? " (Sorotan Utama)" : "");
      if (ev.id === selectedId) opt.selected = true;
      selectEvent.appendChild(opt);
    });
  }

  function getSelectedEvent() {
    return h.getEventById(selectEvent.value);
  }

  function populateTiers(ev, preferredCode) {
    selectTier.innerHTML = "";
    ev.tiers.forEach(function (tier, idx) {
      const opt = document.createElement("option");
      opt.value = tier.code;
      opt.textContent = tier.name + " — " + h.formatRupiah(tier.price) + " (sisa " + tier.quota + ")";
      opt.disabled = tier.quota <= 0;
      if (preferredCode ? tier.code === preferredCode : idx === 0) {
        opt.selected = true;
      }
      selectTier.appendChild(opt);
    });
    if (selectTier.selectedOptions[0] && selectTier.selectedOptions[0].disabled) {
      const avail = Array.from(selectTier.options).find(function (o) { return !o.disabled; });
      if (avail) avail.selected = true;
    }
  }

  function getSelectedTier(ev) {
    return ev.tiers.find(function (t) { return t.code === selectTier.value; }) || ev.tiers[0];
  }

  function hitung() {
    const ev = getSelectedEvent();
    const tier = getSelectedTier(ev);
    const maxAllowed = Math.max(1, Math.min(10, tier.quota));
    qty.max = String(maxAllowed);
    let n = parseInt(qty.value, 10) || 1;
    if (n < 1) n = 1;
    if (n > maxAllowed) n = maxAllowed;
    const harga = tier.price * n;

    total.textContent = tier.quota <= 0 ? "Kuota Habis" : h.formatRupiah(harga);
    if (tierNote) {
      tierNote.innerHTML = `<strong>${h.escapeHtml(ev.dateText)} &middot; ${h.escapeHtml(ev.venue)}</strong><br>${h.escapeHtml(tier.note)} (Sisa kuota: ${tier.quota} kursi)`;
    }
    return { ev: ev, tier: tier, n: n, harga: harga };
  }

  function renderRiwayat() {
    if (!riwayatList) return;
    const bookings = h.loadBookings();
    riwayatList.innerHTML = "";
    if (bookings.length === 0) {
      const li = document.createElement("li");
      li.textContent = "Belum ada simulasi tersimpan di browser ini.";
      riwayatList.appendChild(li);
      if (clearBtn) clearBtn.hidden = true;
      return;
    }
    if (clearBtn) clearBtn.hidden = false;
    bookings.slice().reverse().slice(0, 5).forEach(function (b) {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${h.escapeHtml(b.code)}</strong> &middot; ${h.escapeHtml(b.eventTitle)}<br>${h.escapeHtml(b.name)} &mdash; ${h.escapeHtml(b.tierName)} (${b.qty}x) &middot; ${h.formatRupiah(b.total)}`;
      riwayatList.appendChild(li);
    });
  }

  function showError(msg) {
    if (!errBox) return;
    errBox.textContent = msg;
    errBox.hidden = !msg;
  }

  selectEvent.addEventListener("change", function () {
    showError("");
    populateTiers(getSelectedEvent(), "");
    hitung();
  });

  selectTier.addEventListener("change", function () {
    showError("");
    hitung();
  });

  qty.addEventListener("input", function () {
    showError("");
    hitung();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    showError("");
    const info = hitung();
    qty.value = String(info.n);
    if (info.tier.quota <= 0) {
      showError("Maaf, kuota paket tiket ini sudah habis. Silakan pilih paket atau acara lain.");
      return;
    }
    const pemesan = nama.value.trim();
    if (!pemesan) {
      showError("Silakan isi nama lengkap terlebih dulu sebelum menyimpan simulasi.");
      nama.focus();
      return;
    }

    const code = "PK-" + String(Date.now()).slice(-6);
    const booking = {
      code: code,
      eventId: info.ev.id,
      eventTitle: info.ev.title,
      dateText: info.ev.dateText,
      venue: info.ev.venue,
      tierCode: info.tier.code,
      tierName: info.tier.name,
      qty: info.n,
      total: info.harga,
      name: pemesan
    };

    const bookings = h.loadBookings();
    bookings.push(booking);
    h.saveBookings(bookings);
    h.syncEventQuotas();

    out.innerHTML = `
      <div class="eticket-card">
        <span class="eticket-code">${h.escapeHtml(booking.code)}</span>
        <h3>${h.escapeHtml(booking.eventTitle)}</h3>
        <div class="eticket-meta">Pemesan: <strong>${h.escapeHtml(booking.name)}</strong></div>
        <div class="eticket-meta">${h.escapeHtml(booking.dateText)} &middot; ${h.escapeHtml(booking.venue)}</div>
        <div class="eticket-meta">Paket: ${h.escapeHtml(booking.tierName)} (${booking.qty}x)</div>
        <div class="eticket-total">Total Simulasi: <strong>${h.formatRupiah(booking.total)}</strong></div>
      </div>
    `;

    const currentEvId = info.ev.id;
    const currentTierCode = info.tier.code;
    populateTiers(getSelectedEvent(), currentTierCode);
    selectEvent.value = currentEvId;
    hitung();
    renderRiwayat();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      h.saveBookings([]);
      h.syncEventQuotas();
      populateTiers(getSelectedEvent(), selectTier.value);
      hitung();
      renderRiwayat();
      out.innerHTML = "Riwayat simulasi sudah dikosongkan dan kuota dikembalikan ke jumlah awal.";
    });
  }

  const startEv = h.getEventById(initialEventId);
  populateEvents(startEv.id);
  populateTiers(startEv, initialTierCode);
  hitung();
  renderRiwayat();
});
