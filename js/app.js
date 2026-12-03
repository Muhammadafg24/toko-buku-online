// Logika toko: katalog, pencarian, filter, keranjang (localStorage),
// dan checkout simulasi (bukan transaksi sungguhan).
(function () {
  "use strict";

  var CART_KEY = "pustakakita_cart_v1";

  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
  }
  function cartCount() {
    var cart = getCart(), n = 0;
    Object.keys(cart).forEach(function (id) { n += cart[id]; });
    return n;
  }
  function updateCartBadge() {
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      var n = cartCount();
      el.textContent = n;
      el.style.display = n > 0 ? "inline-flex" : "none";
    });
  }
  function addToCart(id, qty) {
    var book = getBook(id);
    if (!book) return;
    var cart = getCart();
    var next = (cart[id] || 0) + (qty || 1);
    if (next > book.stock) next = book.stock;
    cart[id] = next;
    saveCart(cart);
    showToast(book.title + " masuk keranjang.");
  }
  function showToast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  function coverHTML(book, size) {
    return '<div class="cover ' + (size || "") + '" style="background:' + book.color + '">' +
      '<span class="cover-cat">' + book.category + '</span>' +
      '<span class="cover-title">' + book.title + '</span>' +
      '<span class="cover-author">' + book.author + '</span></div>';
  }

  function cardHTML(book) {
    var badge = book.badge ? '<span class="badge">' + book.badge + '</span>' : "";
    return '<article class="card">' + badge +
      '<a href="detail.html?id=' + book.id + '" aria-label="Lihat detail ' + book.title + '">' +
      coverHTML(book) + '</a>' +
      '<div class="card-body">' +
      '<h3><a href="detail.html?id=' + book.id + '">' + book.title + '</a></h3>' +
      '<p class="author">' + book.author + '</p>' +
      '<p class="rating">★ ' + book.rating + ' · ' + book.sold + ' terjual</p>' +
      '<p class="price">' + formatRupiah(book.price) + '</p>' +
      '<p class="stock">Stok: ' + book.stock + '</p>' +
      '<button class="btn btn-primary btn-block" data-add="' + book.id + '">+ Keranjang</button>' +
      '</div></article>';
  }

  function bindAddButtons(root) {
    (root || document).querySelectorAll("[data-add]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        addToCart(Number(btn.getAttribute("data-add")), 1);
      });
    });
  }

  // ---- Beranda: buku terlaris ----
  var bestEl = document.getElementById("best-sellers");
  if (bestEl) {
    var best = BOOKS.slice().sort(function (a, b) { return b.sold - a.sold; }).slice(0, 4);
    bestEl.innerHTML = best.map(cardHTML).join("");
    bindAddButtons(bestEl);
  }

  // ---- Katalog: pencarian + filter + urutkan ----
  var gridEl = document.getElementById("catalog-grid");
  if (gridEl) {
    var searchInput = document.getElementById("search");
    var categoryEl = document.getElementById("category-filter");
    var sortEl = document.getElementById("sort");
    var resultEl = document.getElementById("result-count");

    CATEGORIES.forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c; opt.textContent = c;
      categoryEl.appendChild(opt);
    });

    var params = new URLSearchParams(location.search);
    var presetCat = params.get("kategori");
    if (presetCat && CATEGORIES.indexOf(presetCat) !== -1) categoryEl.value = presetCat;

    function renderCatalog() {
      var q = (searchInput.value || "").trim().toLowerCase();
      var cat = categoryEl.value;
      var sort = sortEl.value;
      var list = BOOKS.filter(function (b) {
        var okCat = cat === "Semua" || b.category === cat;
        var okQ = !q || b.title.toLowerCase().indexOf(q) !== -1 ||
          b.author.toLowerCase().indexOf(q) !== -1;
        return okCat && okQ;
      });
      if (sort === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
      if (sort === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
      if (sort === "sold") list.sort(function (a, b) { return b.sold - a.sold; });
      if (sort === "rating") list.sort(function (a, b) { return b.rating - a.rating; });

      resultEl.textContent = list.length + " buku ditemukan";
      gridEl.innerHTML = list.length
        ? list.map(cardHTML).join("")
        : '<p class="empty">Tidak ada buku yang cocok. Coba kata kunci atau kategori lain.</p>';
      bindAddButtons(gridEl);
    }
    [searchInput, categoryEl, sortEl].forEach(function (el) {
      el.addEventListener("input", renderCatalog);
      el.addEventListener("change", renderCatalog);
    });
    renderCatalog();
  }

  // ---- Detail buku ----
  var detailEl = document.getElementById("book-detail");
  if (detailEl) {
    var book = getBook(new URLSearchParams(location.search).get("id"));
    if (!book) {
      detailEl.innerHTML = '<p class="empty">Buku tidak ditemukan. <a href="katalog.html">Kembali ke katalog</a>.</p>';
    } else {
      document.title = book.title + " — " + STORE.name;
      var related = BOOKS.filter(function (b) { return b.category === book.category && b.id !== book.id; }).slice(0, 4);
      detailEl.innerHTML =
        '<div class="detail-grid">' +
        coverHTML(book, "cover-lg") +
        '<div class="detail-info">' +
        '<p class="crumb"><a href="index.html">Beranda</a> / <a href="katalog.html">Katalog</a> / ' + book.category + '</p>' +
        '<h1>' + book.title + '</h1>' +
        '<p class="author">oleh ' + book.author + '</p>' +
        '<p class="rating">★ ' + book.rating + ' · ' + book.sold + ' terjual</p>' +
        '<p class="price price-lg">' + formatRupiah(book.price) + '</p>' +
        '<p class="stock">Stok tersedia: ' + book.stock + '</p>' +
        '<p>' + book.desc + '</p>' +
        '<div class="qty-row"><label for="qty">Jumlah</label>' +
        '<input id="qty" type="number" min="1" max="' + book.stock + '" value="1"></div>' +
        '<button class="btn btn-primary" id="add-detail">+ Tambah ke Keranjang</button> ' +
        '<a class="btn btn-outline" href="keranjang.html">Lihat Keranjang</a>' +
        '</div></div>' +
        (related.length ? '<section class="related"><h2>Buku sejenis</h2><div class="grid">' + related.map(cardHTML).join("") + '</div></section>' : "");
      bindAddButtons(detailEl);
      document.getElementById("add-detail").addEventListener("click", function () {
        var q = Math.max(1, Math.min(book.stock, Number(document.getElementById("qty").value) || 1));
        addToCart(book.id, q);
      });
    }
  }

  // ---- Keranjang ----
  var cartEl = document.getElementById("cart-items");
  if (cartEl) {
    var formEl = document.getElementById("checkout-form");
    var summaryEl = document.getElementById("cart-summary");

    function renderCart() {
      var cart = getCart();
      var ids = Object.keys(cart);
      if (!ids.length) {
        cartEl.innerHTML = '<p class="empty">Keranjang masih kosong. <a href="katalog.html">Yuk, cari buku</a>.</p>';
        summaryEl.innerHTML = "";
        formEl.style.display = "none";
        return;
      }
      formEl.style.display = "";
      var subtotal = 0;
      cartEl.innerHTML = ids.map(function (id) {
        var book = getBook(id);
        if (!book) return "";
        var qty = cart[id];
        subtotal += book.price * qty;
        return '<div class="cart-row">' +
          '<a href="detail.html?id=' + book.id + '">' + coverHTML(book, "cover-sm") + '</a>' +
          '<div class="cart-info"><h3><a href="detail.html?id=' + book.id + '">' + book.title + '</a></h3>' +
          '<p class="author">' + book.author + '</p>' +
          '<p class="price">' + formatRupiah(book.price) + '</p></div>' +
          '<div class="cart-qty"><button data-dec="' + book.id + '" aria-label="Kurangi">−</button>' +
          '<span>' + qty + '</span>' +
          '<button data-inc="' + book.id + '" aria-label="Tambah">+</button></div>' +
          '<p class="cart-total">' + formatRupiah(book.price * qty) + '</p>' +
          '<button class="btn-link" data-del="' + book.id + '">Hapus</button></div>';
      }).join("");
      var shipping = subtotal >= STORE.freeShippingMin ? 0 : 10000;
      summaryEl.innerHTML =
        '<p>Subtotal: <strong>' + formatRupiah(subtotal) + '</strong></p>' +
        '<p>Ongkir: <strong>' + (shipping === 0 ? "Gratis" : formatRupiah(shipping)) + '</strong> ' +
        (shipping ? '(gratis untuk belanja ≥ ' + formatRupiah(STORE.freeShippingMin) + ')' : '') + '</p>' +
        '<p class="grand">Total: <strong>' + formatRupiah(subtotal + shipping) + '</strong></p>';

      cartEl.querySelectorAll("[data-inc]").forEach(function (b) {
        b.addEventListener("click", function () { addToCart(Number(b.getAttribute("data-inc")), 1); renderCart(); });
      });
      cartEl.querySelectorAll("[data-dec]").forEach(function (b) {
        b.addEventListener("click", function () {
          var c = getCart(), id = b.getAttribute("data-dec");
          c[id] = (c[id] || 1) - 1;
          if (c[id] <= 0) delete c[id];
          saveCart(c); renderCart();
        });
      });
      cartEl.querySelectorAll("[data-del]").forEach(function (b) {
        b.addEventListener("click", function () {
          var c = getCart(); delete c[b.getAttribute("data-del")];
          saveCart(c); renderCart();
        });
      });
    }
    renderCart();

    formEl.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("co-name").value.trim();
      var orderNo = "PK-" + Date.now().toString().slice(-8);
      saveCart({});
      renderCart();
      document.getElementById("order-success").innerHTML =
        '<h2>Pesanan simulasi diterima!</h2>' +
        '<p>Terima kasih, <strong>' + name + '</strong>. Nomor pesanan (contoh): <strong>' + orderNo + '</strong>.</p>' +
        '<p>Ini hanya simulasi checkout — tidak ada pembayaran atau pengiriman sungguhan.</p>';
      document.getElementById("order-success").scrollIntoView({ behavior: "smooth" });
    });
  }

  // ---- Tahun di footer + isi data toko ----
  document.querySelectorAll("[data-store-name]").forEach(function (el) { el.textContent = STORE.name; });
  document.querySelectorAll("[data-store-address]").forEach(function (el) { el.textContent = STORE.address; });
  document.querySelectorAll("[data-store-hours]").forEach(function (el) { el.textContent = STORE.hours; });
  document.querySelectorAll("[data-store-email]").forEach(function (el) { el.textContent = STORE.email; });
  document.querySelectorAll("[data-store-phone]").forEach(function (el) { el.textContent = STORE.phone; });
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  updateCartBadge();
})();
