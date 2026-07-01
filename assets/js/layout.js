/* ===========================================================
   RELIC & ROW — Layout (header / footer / WA float)
   Setiap halaman punya:
     <div id="site-header"></div>  (di atas, setelah <body>)
     <div id="site-footer"></div>  (sebelum penutup </body>)
   dan <body data-page="home|shop|product|about|contact">
   =========================================================== */

const NAV_LINKS = [
  { page: "home", label: "Beranda", href: "index.html" },
  { page: "shop", label: "Belanja", href: "shop.html" },
  { page: "about", label: "Cerita Kami", href: "about.html" },
  { page: "contact", label: "Kontak", href: "contact.html" },
  { page: "sale", label: "Sale", href: "shop.html?kategori=sale" },
];

function renderHeader() {
  const current = document.body.dataset.page || "";
  const el = document.getElementById("site-header");
  if (!el) return;

  const links = NAV_LINKS.map(
    (l) => `<a href="${l.href}" class="${l.page === current ? "active" : ""}">${l.label}</a>`
  ).join("");

  el.innerHTML = `
    <div class="marquee-wrap">
      <div class="marquee" id="marquee">
        <span>800+ ULASAN BINTANG LIMA</span>
        <span>PENGIRIMAN KE SELURUH DUNIA</span>
        <span>GRATIS ONGKIR BELANJA DI ATAS 500K</span>
        <span>DISPATCH SETIAP HARI</span>
        <span>800+ ULASAN BINTANG LIMA</span>
        <span>PENGIRIMAN KE SELURUH DUNIA</span>
        <span>GRATIS ONGKIR BELANJA DI ATAS 500K</span>
        <span>DISPATCH SETIAP HARI</span>
      </div>
    </div>
    <header>
      <div class="nav-row">
        <a href="index.html" class="logo">Nama<span class="amp"></span>Brand</a>
        <nav class="main-links">${links}</nav>
        <div class="nav-icons">
          <button class="icon-btn" id="search-toggle" aria-label="Cari produk">
            <span class="icon-label">Cari</span>
          </button>
          <a class="icon-btn" href="${waLink()}" target="_blank" rel="noopener">
            <span class="icon-label">Chat WA</span>
          </a>
        </div>
        <button class="burger" id="burger-btn" aria-label="Buka menu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="mobile-menu" id="mobile-menu">${links}</div>
      <div id="search-panel" style="display:none; border-top:1px solid var(--line); background:var(--paper-2);">
        <div class="container" style="padding:16px 28px;">
          <form onsubmit="event.preventDefault(); const q=this.q.value.trim(); if(q) window.location.href='shop.html?cari='+encodeURIComponent(q);" style="display:flex; gap:0;">
            <input name="q" type="text" placeholder="Cari nama produk..." style="flex:1; padding:12px 14px; border:1px solid var(--ink); border-right:none; background:var(--paper); font-family:'Work Sans',sans-serif; font-size:14px;">
            <button type="submit" class="btn btn-solid" style="padding:12px 20px;">Cari</button>
          </form>
        </div>
      </div>
    </header>
  `;

  const burger = document.getElementById("burger-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  burger?.addEventListener("click", () => mobileMenu.classList.toggle("open"));

  const searchToggle = document.getElementById("search-toggle");
  const searchPanel = document.getElementById("search-panel");
  searchToggle?.addEventListener("click", () => {
    searchPanel.style.display = searchPanel.style.display === "none" ? "block" : "none";
  });
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.innerHTML = `
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-logo">RELIC &amp; ROW</div>
            <p>Vintage satu-of-a-kind yang dikurasi tangan, dicuci, dan siap pakai. Pemesanan dilayani langsung lewat WhatsApp, dikirim ke seluruh Indonesia.</p>
          </div>
          <div>
            <h4>Bantuan</h4>
            <ul>
              <li><a href="contact.html">Pengiriman &amp; Retur</a></li>
              <li><a href="contact.html">FAQ</a></li>
              <li><a href="${waLink()}" target="_blank" rel="noopener">Hubungi via WhatsApp</a></li>
              <li><a href="about.html">Ulasan Pelanggan</a></li>
            </ul>
          </div>
          <div>
            <h4>Toko</h4>
            <ul>
              <li><a href="shop.html">Semua Produk</a></li>
              <li><a href="shop.html?kategori=sale">Sale</a></li>
              <li><a href="index.html#kategori">Kategori</a></li>
              <li><a href="index.html#brand">Brand</a></li>
            </ul>
          </div>
          <div>
            <h4>Ikuti Kami</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">TikTok</a></li>
              <li><a href="#">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Relic &amp; Row. Desain terinspirasi tata letak toko vintage modern.</span>
          <span>Kebijakan Privasi · Syarat Layanan</span>
        </div>
      </div>
    </footer>
  `;
}

function renderWaFloat() {
  const wrap = document.createElement("a");
  wrap.href = waLink();
  wrap.target = "_blank";
  wrap.rel = "noopener";
  wrap.className = "wa-float";
  wrap.setAttribute("aria-label", "Chat via WhatsApp");
  wrap.innerHTML = `
    <svg viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.001 3C9.096 3 3.5 8.596 3.5 15.5c0 2.34.64 4.53 1.75 6.41L3 29l7.27-2.2a12.44 12.44 0 0 0 5.73 1.4h.01c6.9 0 12.5-5.6 12.5-12.5S22.9 3 16.001 3Zm0 22.7h-.01a10.2 10.2 0 0 1-5.19-1.42l-.37-.22-4.31 1.31 1.33-4.2-.24-.38a10.16 10.16 0 0 1-1.56-5.29c0-5.63 4.58-10.2 10.21-10.2 2.73 0 5.29 1.06 7.22 2.99a10.13 10.13 0 0 1 2.99 7.22c0 5.63-4.58 10.19-10.07 10.19Zm5.6-7.64c-.31-.15-1.82-.9-2.1-1-.28-.1-.49-.15-.69.15-.2.31-.79 1-.97 1.2-.18.21-.36.23-.66.08-.31-.15-1.3-.48-2.47-1.53-.91-.81-1.53-1.82-1.71-2.12-.18-.31-.02-.47.13-.62.14-.14.31-.36.46-.54.15-.18.2-.31.31-.51.1-.21.05-.39-.02-.54-.08-.15-.69-1.67-.95-2.28-.25-.6-.5-.52-.69-.53-.18-.01-.38-.01-.59-.01-.2 0-.54.08-.82.39-.28.31-1.08 1.05-1.08 2.57s1.1 2.98 1.26 3.19c.15.21 2.17 3.32 5.27 4.65.73.32 1.31.5 1.75.65.74.23 1.4.2 1.93.12.59-.09 1.82-.74 2.08-1.46.26-.72.26-1.33.18-1.46-.08-.13-.28-.21-.59-.36Z"/>
    </svg>
  `;
  document.body.appendChild(wrap);
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  renderWaFloat();
});
