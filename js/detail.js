(function () {
  const events = Array.isArray(window.PORTAL_EVENTS) ? window.PORTAL_EVENTS : [];
  const helpers = window.PORTAL_HELPERS;
  if (events.length === 0) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");

  const currentEvent =
    events.find(function (item) {
      return item.id === requestedId;
    }) || events[0];

  function formatRupiah(angka) {
    return helpers ? helpers.formatRupiah(angka) : "Rp " + Number(angka).toLocaleString("id-ID");
  }

  function renderDetail() {
    if (helpers) helpers.syncEventQuotas();

    document.title = currentEvent.title + " | Panggung Kampus";
    document.getElementById("detail-title").textContent = currentEvent.title;
    document.getElementById("detail-subtitle").textContent =
      currentEvent.category + " | Diselenggarakan oleh " + currentEvent.organizer;

    const figureEl = document.getElementById("detail-figure");
    const imgEl = document.getElementById("detail-image");
    figureEl.classList.remove("is-missing");
    imgEl.src = currentEvent.image;
    imgEl.alt = currentEvent.title;
    document.getElementById("detail-caption").textContent =
      currentEvent.image + " | " + currentEvent.imageCaption;

    const descContainer = document.getElementById("detail-description");
    descContainer.innerHTML = currentEvent.description
      .map(function (paragraph) {
        return "<p>" + paragraph + "</p>";
      })
      .join("");

    const rundownBody = document.getElementById("detail-rundown-body");
    rundownBody.innerHTML = currentEvent.rundown
      .map(function (row) {
        return "<tr><td><strong>" + row.time + "</strong></td><td>" + row.agenda + "</td></tr>";
      })
      .join("");

    const performersList = document.getElementById("detail-performers");
    performersList.innerHTML = currentEvent.performers
      .map(function (person) {
        return "<li>" + person + "</li>";
      })
      .join("");

    const metaEl = document.getElementById("detail-meta");
    metaEl.innerHTML =
      "<dt>Tanggal</dt><dd>" + currentEvent.dateText + "</dd>" +
      "<dt>Waktu</dt><dd>" + currentEvent.timeText + "</dd>" +
      "<dt>Lokasi</dt><dd>" + currentEvent.venue + "</dd>" +
      "<dt>Panitia</dt><dd>" + currentEvent.organizer + "</dd>";

    const tiersEl = document.getElementById("detail-tiers");
    tiersEl.innerHTML = currentEvent.tiers
      .map(function (tier) {
        return (
          "<li>" +
            "<div>" +
              '<a href="./tiket.html?event=' + encodeURIComponent(currentEvent.id) + "&tier=" + encodeURIComponent(tier.code) + '"><strong>' + tier.name + "</strong></a><br>" +
              '<span class="meta-inline">' + tier.note + " (Sisa " + tier.quota + " tiket)</span>" +
            "</div>" +
            "<strong>" + formatRupiah(tier.price) + "</strong>" +
          "</li>"
        );
      })
      .join("");

    const bookLink = document.getElementById("detail-book-link");
    bookLink.href = "./tiket.html?event=" + encodeURIComponent(currentEvent.id);

    const switcherEl = document.getElementById("detail-event-switcher");
    switcherEl.innerHTML = events
      .map(function (ev) {
        const isCurrent = ev.id === currentEvent.id;
        return (
          "<li>" +
            '<a href="./detail.html?id=' + encodeURIComponent(ev.id) + '" aria-current="' + (isCurrent ? "true" : "false") + '">' +
              ev.title +
            "</a>" +
          "</li>"
        );
      })
      .join("");
  }

  window.addEventListener("storage", renderDetail);
  renderDetail();
})();
