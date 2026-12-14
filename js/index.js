(function () {
      const events = Array.isArray(window.PORTAL_EVENTS) ? window.PORTAL_EVENTS : [];
      const helpers = window.PORTAL_HELPERS;
      if (events.length === 0 || !helpers) return;

      function renderHome() {
        helpers.syncEventQuotas();
        const sorted = events.slice().sort(function (a, b) {
          return a.sortDate.localeCompare(b.sortDate);
        });

        const nextUpList = document.getElementById("home-next-up-list");
        nextUpList.innerHTML = sorted.slice(0, 3).map(function (ev) {
          return (
            "<li>" +
              '<a href="./detail.html?id=' + encodeURIComponent(ev.id) + '">' + ev.title + "</a>" +
              '<span class="meta-inline">' + ev.dateText + " | " + ev.venue + " | Mulai " + helpers.formatRupiah(helpers.getMinPrice(ev)) + "</span>" +
            "</li>"
          );
        }).join("");

        const featured = events.find(function (ev) { return ev.featured; }) || sorted[0];
        const bannerSrc = featured.featuredImage || featured.image;
        const quotaSummary = featured.tiers.map(function (t) {
          return t.quota + " " + t.name.split(" ")[0];
        }).join(" / ");
        const priceRange = helpers.formatRupiah(helpers.getMinPrice(featured)) + " - " + helpers.formatRupiah(helpers.getMaxPrice(featured));

        const featuredSection = document.getElementById("home-featured-section");
        featuredSection.innerHTML =
          '<h2 id="judul-sorotan-utama">Sorotan Utama Bulan Ini: ' + featured.title + "</h2>" +
          '<figure class="media-slot ratio-wide">' +
            '<img src="' + bannerSrc + '" alt="' + featured.title + '" width="1260" height="540" onerror="this.parentElement.classList.add(\'is-missing\')">' +
            "<figcaption>Jalur gambar lokal: " + bannerSrc + " (Rasio 21:9, ukuran 1260 x 540 piksel)</figcaption>" +
          "</figure>" +
          "<p>" + featured.summary + "</p>" +
          '<div class="spec-strip">' +
            '<div class="spec-cell"><strong>Waktu Pelaksanaan</strong><span>' + featured.dateText + ", " + featured.timeText + "</span></div>" +
            '<div class="spec-cell"><strong>Lokasi Gedung</strong><span>' + featured.venue + "</span></div>" +
            '<div class="spec-cell"><strong>Kuota Tersisa</strong><span>' + quotaSummary + "</span></div>" +
            '<div class="spec-cell"><strong>Harga Tiket</strong><span>' + priceRange + "</span></div>" +
          "</div>" +
          '<div class="action-row">' +
            '<a class="btn btn-primary" href="./tiket.html?event=' + encodeURIComponent(featured.id) + '">Pesan Tiket Acara Ini</a>' +
            '<a class="btn" href="./detail.html?id=' + encodeURIComponent(featured.id) + '">Baca Susunan Repertoar</a>' +
          "</div>";

        const scheduleBody = document.getElementById("home-schedule-body");
        scheduleBody.innerHTML = sorted.map(function (ev) {
          const totalQuota = helpers.getTotalQuota(ev);
          const ticketBtn = totalQuota > 0
            ? '<a class="btn btn-primary btn-small" href="./tiket.html?event=' + encodeURIComponent(ev.id) + '">Tiket</a>'
            : '<span class="quota-alert">Habis</span>';

          return (
            "<tr>" +
              "<td>" + ev.dateText + "</td>" +
              "<td><strong>" + ev.title + '</strong><br><span class="meta-inline">Sisa ' + totalQuota + " tiket</span></td>" +
              "<td>" + ev.category + "</td>" +
              "<td>" + ev.venue + "</td>" +
              "<td>" + helpers.formatRupiah(helpers.getMinPrice(ev)) + "</td>" +
              '<td class="table-actions">' +
                '<a class="btn btn-small" href="./detail.html?id=' + encodeURIComponent(ev.id) + '">Detail</a>' +
                ticketBtn +
              "</td>" +
            "</tr>"
          );
        }).join("");
      }

      window.addEventListener("storage", renderHome);
      renderHome();
    })();
