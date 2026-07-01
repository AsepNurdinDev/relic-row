/* ===========================================================
   RELIC & ROW — Reusable component builders
   =========================================================== */

/* Dipanggil otomatis lewat onerror="" saat file foto belum ada.
   Begitu kamu taruh file asli dengan nama yang sama di folder
   assets/images/..., foto akan tampil normal (fallback ini
   tidak akan pernah terpanggil lagi). */
function imgFallback(imgEl, label) {
  const parent = imgEl.parentElement;
  if (!parent) return;
  parent.innerHTML = `
    <div class="img-slot">
      <span class="slot-icon">&#9638;</span>
      <span class="slot-label">Slot Foto</span>
      <span class="slot-file">${label}</span>
    </div>
  `;
}

function imgTag(src, alt, extraClass = "") {
  return `<img src="${src}" alt="${alt}" loading="lazy" class="${extraClass}" onerror="imgFallback(this,'${src}')">`;
}

function productCardHTML(p) {
  const tagHTML = p.tag
    ? `<span class="tag-corner ${p.tag === "Sale" ? "sale" : ""}">${p.tag}</span>`
    : "";
  const priceHTML = p.oldPrice
    ? `<span class="old">${formatRupiah(p.oldPrice)}</span>${formatRupiah(p.price)}`
    : formatRupiah(p.price);

  return `
    <div class="card">
      <a href="product-detail.html?slug=${p.slug}" class="card-media">
        ${tagHTML}
        ${imgTag(productImg(p.cover), p.name)}
        <span class="quick-wa" onclick="event.preventDefault(); window.open('${waLink(p.name)}','_blank');">Tanya via WA</span>
      </a>
      <a href="product-detail.html?slug=${p.slug}">
        <h3>${p.name}</h3>
      </a>
      <span class="price">${priceHTML}</span>
    </div>
  `;
}

function initAccordions(root = document) {
  root.querySelectorAll(".acc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".acc-item");
      const wasOpen = item.classList.contains("open");
      item.parentElement.querySelectorAll(".acc-item").forEach((i) => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });
}
