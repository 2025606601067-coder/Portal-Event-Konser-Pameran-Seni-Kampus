(function () {
  const events = Array.isArray(window.PORTAL_EVENTS) ? window.PORTAL_EVENTS : [];
  const helpers = window.PORTAL_HELPERS;
  if (events.length === 0) return;

  const STORAGE_KEY = helpers ? helpers.STORAGE_KEY : "panggung_kampus_bookings_v1";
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

  const ticketOutput = document.getElementById("ticket-output");
  const passCodeEl = document.getElementById("pass-code");
  const passDetailsEl = document.getElementById("pass-details");
  const copyCodeBtn = document.getElementById("copy-code-btn");
  const printPassBtn = document.getElementById("print-pass-btn");
  const historyContainer = document.getElementById("booking-history-container");

  let activePromoCode = "";

  function formatRupiah(angka) {
    return helpers ? helpers.formatRupiah(angka) : "Rp " + Number(angka).toLocaleString("id-ID");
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

  function populateTierOptions(preferredTierCode) {
    if (helpers) helpers.syncEventQuotas();
    const ev = getSelectedEvent();
    const currentCode = preferredTierCode || tierSelect.value;

    tierSelect.innerHTML = ev.tiers
      .map(function (tier) {
        return (
          '<option value="' + tier.code + '">' +
            tier.name + " - " + formatRupiah(tier.price) + " (Sisa " + tier.quota + ")" +
          "</option>"
        );
      })
      .join("");

    if (currentCode && ev.tiers.some(function (t) { return t.code === currentCode; })) {
      tierSelect.value = currentCode;
    }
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

  function generateBookingCode() {
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    const timePart = String(Date.now()).slice(-3);
    return "PK-2027-" + randomPart + timePart;
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  }

  function saveBooking(record) {
    const list = loadHistory();
    list.unshift(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
    } catch (err) {
      // Abaikan jika penyimpanan lokal dibatasi peramban
    }
  }

  function renderHistory() {
    const list = loadHistory();
    if (list.length === 0) {
      historyContainer.innerHTML = "<p>Belum ada riwayat pemesanan tiket pada peramban ini.</p>";
      return;
    }

    historyContainer.innerHTML =
      '<div class="table-wrap">' +
        "<table>" +
          "<thead>" +
            "<tr>" +
              '<th scope="col">Kode Booking</th>' +
              '<th scope="col">Acara</th>' +
              '<th scope="col">Kategori &amp; Jumlah</th>' +
              '<th scope="col">Pemesan</th>' +
              '<th scope="col">Total</th>' +
            "</tr>" +
          "</thead>" +
          "<tbody>" +
            list.map(function (item) {
              return (
                "<tr>" +
                  "<td><strong>" + item.code + "</strong></td>" +
                  '<td><a href="./detail.html?id=' + encodeURIComponent(item.eventId) + '">' + item.eventTitle + '</a><br><span class="meta-inline">' + item.dateText + "</span></td>" +
                  "<td>" + item.tierName + " (" + item.qty + " tiket)</td>" +
                  "<td>" + item.buyerName + '<br><span class="meta-inline">ID: ' + item.buyerNim + "</span></td>" +
                  "<td>" + formatRupiah(item.total) + "</td>" +
                "</tr>"
              );
            }).join("") +
          "</tbody>" +
        "</table>" +
      "</div>";
  }

  function displayDigitalPass(record) {
    passCodeEl.textContent = record.code;
    passDetailsEl.innerHTML =
      "<dt>Nama Pemesan</dt><dd>" + record.buyerName + " (" + record.buyerNim + ")</dd>" +
      "<dt>Acara</dt><dd>" + record.eventTitle + "</dd>" +
      "<dt>Jadwal &amp; Gedung</dt><dd>" + record.dateText + ", " + record.venue + "</dd>" +
      "<dt>Kategori &amp; Jumlah</dt><dd>" + record.tierName + " (" + record.qty + " tiket)</dd>" +
      "<dt>Total Lunas</dt><dd>" + formatRupiah(record.total) + "</dd>";

    ticketOutput.hidden = false;
    ticketOutput.scrollIntoView({ behavior: "smooth", block: "nearest" });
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

    const bookingRecord = {
      code: generateBookingCode(),
      eventId: summary.event.id,
      eventTitle: summary.event.title,
      dateText: summary.event.dateText,
      venue: summary.event.venue,
      tierCode: summary.tier.code,
      tierName: summary.tier.name,
      qty: summary.qty,
      total: summary.total,
      buyerName: buyerName,
      buyerNim: buyerNim,
      buyerEmail: buyerEmail,
      buyerPhone: buyerPhone
    };

    feedbackEl.textContent = "E-Tiket berhasil diterbitkan dengan kode " + bookingRecord.code + ".";
    saveBooking(bookingRecord);
    populateTierOptions(summary.tier.code);
    updateSummary();
    displayDigitalPass(bookingRecord);
    renderHistory();
  });

  document.getElementById("reset-form-btn").addEventListener("click", function () {
    setTimeout(function () {
      activePromoCode = "";
      feedbackEl.textContent = "";
      populateTierOptions();
      updateSummary();
    }, 0);
  });

  copyCodeBtn.addEventListener("click", function () {
    const codeText = passCodeEl.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(codeText).then(function () {
        copyCodeBtn.textContent = "Kode Tersalin";
        setTimeout(function () {
          copyCodeBtn.textContent = "Salin Kode Booking";
        }, 2000);
      });
    }
  });

  printPassBtn.addEventListener("click", function () {
    window.print();
  });

  const initialParams = new URLSearchParams(window.location.search);
  populateEventOptions();
  populateTierOptions(initialParams.get("tier"));
  updateSummary();
  renderHistory();
})();
