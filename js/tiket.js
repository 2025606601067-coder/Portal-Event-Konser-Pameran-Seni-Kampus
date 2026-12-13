(function () {
  const events = Array.isArray(window.PORTAL_EVENTS) ? window.PORTAL_EVENTS : [];
  if (events.length === 0) return;

  const PROMO_RATES = {
    KAMPUS10: 0.10,
    SENI15: 0.15
  };

  const eventSelect = document.getElementById("select-event");
  const tierSelect = document.getElementById("select-tier");
  const qtyInput = document.getElementById("ticket-qty");
  const qtyMinus = document.getElementById("qty-minus");
  const qtyPlus = document.getElementById("qty-plus");
  const promoInput = document.getElementById("promo-code");
  const applyPromoBtn = document.getElementById("apply-promo-btn");
  const ticketForm = document.getElementById("ticket-form");
  const feedbackEl = document.getElementById("form-feedback");

  const sumEvent = document.getElementById("sum-event");
  const sumSchedule = document.getElementById("sum-schedule");
  const sumTier = document.getElementById("sum-tier");
  const sumUnitPrice = document.getElementById("sum-unit-price");
  const sumQty = document.getElementById("sum-qty");
  const sumDiscount = document.getElementById("sum-discount");
  const sumTotal = document.getElementById("sum-total");

  let activePromoCode = "";

  function formatRupiah(angka) {
    return "Rp " + Number(angka).toLocaleString("id-ID");
  }

  function populateEventOptions() {
    eventSelect.innerHTML = events
      .map(function (ev) {
        return '<option value="' + ev.id + '">' + ev.title + " (" + ev.dateText + ")</option>";
      })
      .join("");

    const params = new URLSearchParams(window.location.search);
    const requestedEvent = params.get("event");
    if (requestedEvent && events.some(function (e) { return e.id === requestedEvent; })) {
      eventSelect.value = requestedEvent;
    }
  }

  function getSelectedEvent() {
    return events.find(function (ev) { return ev.id === eventSelect.value; }) || events[0];
  }

  function populateTierOptions() {
    const ev = getSelectedEvent();
    tierSelect.innerHTML = ev.tiers
      .map(function (tier) {
        return (
          '<option value="' + tier.code + '">' +
            tier.name + " - " + formatRupiah(tier.price) + " (Sisa " + tier.quota + ")" +
          "</option>"
        );
      })
      .join("");
  }

  function getSelectedTier() {
    const ev = getSelectedEvent();
    return ev.tiers.find(function (t) { return t.code === tierSelect.value; }) || ev.tiers[0];
  }

  function clampQty(val) {
    const parsed = parseInt(val, 10);
    if (isNaN(parsed) || parsed < 1) return 1;
    if (parsed > 5) return 5;
    return parsed;
  }

  function updateSummary() {
    const ev = getSelectedEvent();
    const tier = getSelectedTier();
    const qty = clampQty(qtyInput.value);
    qtyInput.value = qty;

    const subtotal = tier.price * qty;
    const rate = PROMO_RATES[activePromoCode] || 0;
    const discount = Math.round(subtotal * rate);
    const total = subtotal - discount;

    sumEvent.textContent = ev.title;
    sumSchedule.textContent = ev.dateText + " | " + ev.venue;
    sumTier.textContent = tier.name;
    sumUnitPrice.textContent = formatRupiah(tier.price);
    sumQty.textContent = qty + " tiket";
    sumDiscount.textContent = discount > 0 ? "- " + formatRupiah(discount) + " (" + activePromoCode + ")" : "Rp 0";
    sumTotal.textContent = formatRupiah(total);

    return {
      event: ev,
      tier: tier,
      qty: qty,
      subtotal: subtotal,
      discount: discount,
      total: total
    };
  }

  eventSelect.addEventListener("change", function () {
    populateTierOptions();
    updateSummary();
  });

  tierSelect.addEventListener("change", updateSummary);

  qtyMinus.addEventListener("click", function () {
    qtyInput.value = clampQty(parseInt(qtyInput.value, 10) - 1);
    updateSummary();
  });

  qtyPlus.addEventListener("click", function () {
    qtyInput.value = clampQty(parseInt(qtyInput.value, 10) + 1);
    updateSummary();
  });

  qtyInput.addEventListener("change", updateSummary);

  applyPromoBtn.addEventListener("click", function () {
    const code = (promoInput.value || "").trim().toUpperCase();
    if (!code) {
      activePromoCode = "";
      feedbackEl.textContent = "Kode promo dikosongkan.";
      updateSummary();
      return;
    }
    if (PROMO_RATES[code]) {
      activePromoCode = code;
      feedbackEl.textContent = "Kode promo " + code + " berhasil diterapkan.";
    } else {
      activePromoCode = "";
      feedbackEl.textContent = "Kode promo tidak dikenali. Gunakan KAMPUS10 atau SENI15.";
    }
    updateSummary();
  });

  ticketForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const buyerName = document.getElementById("buyer-name").value.trim();
    const buyerNim = document.getElementById("buyer-nim").value.trim();
    const buyerEmail = document.getElementById("buyer-email").value.trim();
    const buyerPhone = document.getElementById("buyer-phone").value.trim();

    if (!buyerName || !buyerNim || !buyerEmail || !buyerPhone) {
      feedbackEl.textContent = "Lengkapi seluruh kolom nama, NIM/identitas, email, dan nomor WhatsApp sebelum menerbitkan tiket.";
      return;
    }

    if (buyerEmail.indexOf("@") === -1) {
      feedbackEl.textContent = "Masukkan format alamat email yang valid.";
      return;
    }

    const summary = updateSummary();
    if (summary.qty > summary.tier.quota) {
      feedbackEl.textContent = "Jumlah tiket melebihi sisa kuota kategori yang tersedia.";
      return;
    }

    feedbackEl.textContent = "Data tervalidasi. Memproses penerbitan E-Tiket...";
  });

  document.getElementById("reset-form-btn").addEventListener("click", function () {
    setTimeout(function () {
      activePromoCode = "";
      feedbackEl.textContent = "";
      populateTierOptions();
      updateSummary();
    }, 0);
  });

  populateEventOptions();
  populateTierOptions();
  updateSummary();
})();
