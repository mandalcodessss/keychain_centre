// =========================================================================
// DYNAMIC STOREFRONT ENGINE (Tabs + Sections + Items synced from 1 Sheet!)
// =========================================================================
const CFG = window.STORE_CONFIG;
let catalog = [...window.DEFAULT_CATALOG];
let activeTabName = null;
let cart = [];
let activeProduct = null;
let selectedMode = "Surprise Box";
let selectedAccessories = [];
let promoApplied = false;

document.addEventListener("DOMContentLoaded", () => {
  initHeaderAndMarquee();
  wireSocialLinks();
  buildTickerBg();
  renderCatalog();
  loadCatalogFromSheet(true);

  setTimeout(() => {
    const loader = document.getElementById("loader-overlay");
    if (loader) loader.classList.add("hidden");
  }, 1400);
});

function initHeaderAndMarquee() {
  const hdrStatus = document.getElementById("hdr-status");
  if (hdrStatus) hdrStatus.textContent = CFG.HEADER_STATUS || "Orders Open";
  const track = document.getElementById("marquee-track");
  if (track && Array.isArray(CFG.MARQUEE_ITEMS)) {
    const doubled = [...CFG.MARQUEE_ITEMS, ...CFG.MARQUEE_ITEMS];
    track.innerHTML = doubled.map(t => `<span>${escapeHTML(t)}</span>`).join("");
  }
}

function wireSocialLinks() {
  ["hdr-insta", "soc-insta", "ftr-insta"].forEach(id => { const el = document.getElementById(id); if (el) el.href = CFG.INSTAGRAM_URL; });
  ["hdr-fb", "soc-fb", "ftr-fb"].forEach(id => { const el = document.getElementById(id); if (el) el.href = CFG.FACEBOOK_URL; });
  ["hdr-wa-comm", "soc-wa-comm", "ftr-wa"].forEach(id => { const el = document.getElementById(id); if (el) el.href = CFG.WHATSAPP_COMMUNITY_URL; });
}

function buildTickerBg() {
  const items = ["RESIN KEYCHAIN · ₹149", "BUY 2 GET 1 · ₹300", "SPECIAL HAMPER · ₹499", "REFER20 · -₹20", "CHARACTER DROP · LIVE", "FREE SHIP · ₹499+"];
  const bg = document.getElementById("ticker-bg");
  if (!bg) return;
  for (let r = 0; r < 10; r++) {
    const row = document.createElement("div");
    row.className = "ticker-row " + (r % 2 === 0 ? "left" : "right");
    let html = "";
    for (let k = 0; k < 2; k++) {
      items.forEach((txt, i) => {
        html += `<span class="ticker-pill ${(i + r) % 2 === 0 ? "gold" : "pearl"}">${txt}</span>`;
      });
    }
    row.innerHTML = html;
    bg.appendChild(row);
  }
}

function escapeHTML(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function renderCatalog() {
  const tabBar = document.getElementById("dynamic-tab-bar");
  const panelsEl = document.getElementById("dynamic-panels");

  // Group items by Tab_Name -> Section_Group (preserving sheet row order)
  const tabsMap = new Map();
  catalog.forEach(item => {
    const tName = item.tab || "Keychains";
    const sName = item.section || "All Items";
    if (!tabsMap.has(tName)) tabsMap.set(tName, new Map());
    const secMap = tabsMap.get(tName);
    if (!secMap.has(sName)) secMap.set(sName, []);
    secMap.get(sName).push(item);
  });

  const tabNames = Array.from(tabsMap.keys());
  if (!tabNames.length) {
    tabBar.innerHTML = "";
    panelsEl.innerHTML = `<div class="empty-state">No active products found. Add rows to your Google Sheet with <strong>Active = YES</strong> and click <strong>↻ Sync Live Sheet</strong>.</div>`;
    return;
  }

  if (!activeTabName || !tabsMap.has(activeTabName)) {
    activeTabName = tabNames[0];
  }

  tabBar.innerHTML = tabNames.map(name => {
    const isAct = name === activeTabName ? "active" : "";
    return `<button class="tab-btn ${isAct}" onclick="switchTab('${escapeHTML(name).replace(/'/g, "\\'")}')">${escapeHTML(name)}</button>`;
  }).join("");

  panelsEl.innerHTML = tabNames.map(tName => {
    const isAct = tName === activeTabName ? "active" : "";
    const secMap = tabsMap.get(tName);
    let sectionsHTML = "";
    secMap.forEach((items, sName) => {
      sectionsHTML += `
        <h3 class="sub-heading heading">${escapeHTML(sName)}</h3>
        <div class="grid">${items.map(cardHTML).join("")}</div>
      `;
    });
    return `<section class="panel ${isAct}" data-panel="${escapeHTML(tName)}">${sectionsHTML}</section>`;
  }).join("");
}

function switchTab(tName) {
  activeTabName = tName;
  renderCatalog();
}

function badgeClassFor(item) {
  const s = String(item.status || "").toUpperCase();
  if (s.includes("SOLD")) return "badge-rose";
  if (s.includes("LOW")) return "badge-gold";
  const b = String(item.badge || "").toUpperCase();
  if (b.includes("BUY") || b.includes("OFFER") || b.includes("BEST")) return "badge-emerald";
  if (b.includes("LIMIT") || b.includes("CHRISTMAS")) return "badge-rose";
  return "badge-gold";
}

function cardHTML(p) {
  const isSoldOut = String(p.status).toUpperCase().includes("SOLD");
  const isPreviewOnly = Number(p.price) === 0;
  const badgeText = isSoldOut ? "SOLD OUT" : (p.badge || p.status || "IN STOCK");
  const safeJson = JSON.stringify(p).replace(/'/g, "&#39;");

  return `
    <div class="card ${isSoldOut ? "sold-out" : ""}">
      <div class="card-media">
        <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <div class="media-fallback" style="display:none;"><span class="emoji">🔑</span><span>Upload <code>${escapeHTML(p.image)}</code></span></div>
        <span class="badge-top ${badgeClassFor(p)}">${escapeHTML(badgeText)}</span>
        ${isSoldOut ? `<div class="sold-out-strip">SOLD OUT</div>` : ""}
      </div>
      <div class="card-body">
        <div class="card-sku mono">${escapeHTML(p.sku)}</div>
        <div class="card-title">${escapeHTML(p.name)}</div>
        <div class="card-desc">${escapeHTML(p.desc)}</div>
        <div class="card-foot">
          ${isPreviewOnly
            ? `<span style="font-size:12px;color:var(--gold-light);font-weight:600;">Available in Hampers</span>`
            : `<div class="price mono">₹${p.price}${p.mrp > p.price ? `<small>₹${p.mrp}</small>` : ""}</div>
               <button class="btn btn-primary" ${isSoldOut ? "disabled" : ""} onclick='openQV(${safeJson})'>
                 ${isSoldOut ? "Sold Out" : "Select"}
               </button>`}
        </div>
      </div>
    </div>
  `;
}

// RFC-4180 CSV parser (handles quoted commas & line breaks)
function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') { cell += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else cell += ch;
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ',') { row.push(cell.trim()); cell = ""; }
      else if (ch === '\r' && next === '\n') { row.push(cell.trim()); rows.push(row); row = []; cell = ""; i++; }
      else if (ch === '\n' || ch === '\r') { row.push(cell.trim()); rows.push(row); row = []; cell = ""; }
      else cell += ch;
    }
  }
  if (cell.length || row.length) { row.push(cell.trim()); rows.push(row); }
  return rows;
}

// Live Google Sheet sync — updates TABS, SECTIONS, DESCRIPTIONS, PRICES, STOCK & DELETIONS
async function loadCatalogFromSheet(silent = false) {
  const statusEl = document.getElementById("sheet-status");
  if (!CFG.CATALOG_SHEET_CSV_URL) {
    if (!silent) statusEl.textContent = "Paste your published Google Sheet CSV URL in js/config.js -> CATALOG_SHEET_CSV_URL.";
    return;
  }
  try {
    statusEl.textContent = "Syncing live catalog from Google Sheet...";
    const sep = CFG.CATALOG_SHEET_CSV_URL.includes("?") ? "&" : "?";
    const res = await fetch(CFG.CATALOG_SHEET_CSV_URL + sep + "cb=" + Date.now(), { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const text = await res.text();
    const rows = parseCSV(text);

    const parsed = [];
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      if (!r || r.every(c => !c)) continue;
      const [tab, section, sku, name, price, mrp, badge, status, image, desc, isHamper, active] = r;
      if (!name) continue;
      if (String(active || "YES").trim().toUpperCase() === "NO") continue; // Hide rows marked NO
      parsed.push({
        tab: tab || "Keychains",
        section: section || "Items",
        sku: sku || "ITEM-" + i,
        name,
        price: Number(String(price || "0").replace(/[^\d.]/g, "")) || 0,
        mrp: Number(String(mrp || "0").replace(/[^\d.]/g, "")) || 0,
        badge: badge || "",
        status: (status || "IN STOCK").toUpperCase(),
        image: image || "images/resin-photo.png",
        desc: desc || "",
        isHamper: String(isHamper || "NO").trim().toUpperCase() === "YES"
      });
    }

    catalog = parsed;
    renderCatalog();
    const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    statusEl.textContent = `Live Sheet synced at ${t} (${parsed.length} items). Deleted rows clear within ~1–5 min of Google's CSV cache.`;
  } catch (err) {
    statusEl.textContent = "Could not load Google Sheet CSV. Check Publish to web settings in Google Sheets.";
  }
}

// QUICK VIEW & HAMPER CUSTOMISER
function getAccessoryOptions() {
  return catalog.filter(p => Number(p.price) === 0);
}

function openQV(product) {
  activeProduct = product;
  selectedMode = "Surprise Box";
  selectedAccessories = [];
  document.getElementById("qv-title").textContent = product.name;
  const img = document.getElementById("qv-img");
  img.style.display = "block";
  img.src = product.image || "";
  document.getElementById("qv-sku").textContent = product.sku;
  document.getElementById("qv-price").textContent = "₹" + product.price;
  document.getElementById("qv-desc").textContent = product.desc || "";
  document.getElementById("qv-note").value = "";

  const hWrap = document.getElementById("qv-hamper-options");
  if (product.isHamper) {
    hWrap.style.display = "block";
    document.getElementById("opt-surprise").classList.add("selected");
    document.getElementById("opt-custom").classList.remove("selected");
    document.getElementById("qv-acc-picker-wrap").style.display = "none";
    const accList = getAccessoryOptions();
    document.getElementById("qv-acc-picker").innerHTML = accList.length
      ? accList.map(a => `
          <div class="acc-chip" onclick="toggleAcc(this, '${escapeHTML(a.name).replace(/'/g, "")}')">
            <img src="${escapeHTML(a.image)}" alt="" onerror="this.style.visibility='hidden'" />
            <span>${escapeHTML(a.name)}</span>
          </div>
        `).join("")
      : `<div style="font-size:12px;color:var(--muted);">Type your preferred accessories in the note box below.</div>`;
  } else {
    hWrap.style.display = "none";
  }
  document.getElementById("qv-backdrop").classList.add("open");
}

function closeQV() { document.getElementById("qv-backdrop").classList.remove("open"); }

function selectMode(mode) {
  selectedMode = mode;
  document.getElementById("opt-surprise").classList.toggle("selected", mode === "Surprise Box");
  document.getElementById("opt-custom").classList.toggle("selected", mode === "Customise It");
  document.getElementById("qv-acc-picker-wrap").style.display = mode === "Customise It" ? "block" : "none";
  const extra = mode === "Customise It" ? CFG.CUSTOMISE_FEE : 0;
  document.getElementById("qv-price").textContent = "₹" + (activeProduct.price + extra);
}

function toggleAcc(el, name) {
  el.classList.toggle("selected");
  selectedAccessories = selectedAccessories.includes(name)
    ? selectedAccessories.filter(x => x !== name)
    : [...selectedAccessories, name];
}

function addFromQV() {
  if (!activeProduct) return;
  const isCustom = activeProduct.isHamper && selectedMode === "Customise It";
  const unitPrice = activeProduct.price + (isCustom ? CFG.CUSTOMISE_FEE : 0);
  const note = document.getElementById("qv-note").value.trim();
  const details = [
    activeProduct.isHamper ? selectedMode : "",
    selectedAccessories.length ? "Picks: " + selectedAccessories.join(", ") : "",
    note ? "Note: " + note : ""
  ].filter(Boolean).join(" | ");

  cart.push({ uid: Date.now() + Math.random(), name: activeProduct.name, sku: activeProduct.sku, price: unitPrice, qty: 1, details });
  updateCartCount();
  closeQV();
  openCart();
}

// CART & WHATSAPP CHECKOUT
function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.reduce((s, i) => s + i.qty, 0);
}
function openCart() { renderCart(); document.getElementById("cart-backdrop").classList.add("open"); }
function closeCart() { document.getElementById("cart-backdrop").classList.remove("open"); }
function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartCount();
  renderCart();
}
function applyPromo() {
  const val = document.getElementById("promo-input").value.trim().toUpperCase();
  const msg = document.getElementById("promo-msg");
  if (val === CFG.REFERRAL_CODE) {
    promoApplied = true; msg.style.color = "var(--emerald)";
    msg.textContent = `✓ ${CFG.REFERRAL_CODE} applied — ₹${CFG.REFERRAL_DISCOUNT} OFF!`;
  } else {
    promoApplied = false; msg.style.color = "var(--rose)";
    msg.textContent = `Invalid code. Try ${CFG.REFERRAL_CODE}.`;
  }
  renderCart();
}
function renderCart() {
  const c = document.getElementById("cart-items");
  if (!cart.length) {
    c.innerHTML = `<div style="text-align:center;color:var(--muted);padding:20px 0;">Your cart is empty.</div>`;
    document.getElementById("cart-summary").innerHTML = "";
    return;
  }
  c.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <div style="flex:1;">
        <div style="font-size:13px;font-weight:700;">${escapeHTML(item.name)}</div>
        ${item.details ? `<div style="font-size:11px;color:var(--muted);margin-top:2px;">${escapeHTML(item.details)}</div>` : ""}
        <div class="mono" style="font-size:12px;color:var(--gold-light);margin-top:3px;">₹${item.price * item.qty}</div>
      </div>
      <div class="qty-ctrl">
        <button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
        <span class="mono" style="font-size:13px;">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
      </div>
    </div>
  `).join("");
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = promoApplied ? CFG.REFERRAL_DISCOUNT : 0;
  const shipping = subtotal >= CFG.FREE_SHIPPING_THRESHOLD ? 0 : CFG.SHIPPING_FEE;
  const total = Math.max(0, subtotal - discount + shipping);
  document.getElementById("cart-summary").innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span class="mono">₹${subtotal}</span></div>
    ${discount ? `<div class="summary-row" style="color:var(--emerald);"><span>Referral (${CFG.REFERRAL_CODE})</span><span class="mono">-₹${discount}</span></div>` : ""}
    <div class="summary-row"><span>Shipping ${shipping === 0 ? "(Free ₹499+)" : ""}</span><span class="mono">${shipping === 0 ? "FREE" : "₹" + shipping}</span></div>
    <div class="summary-row total"><span>Total</span><span class="mono" style="color:var(--gold-light);">₹${total}</span></div>
  `;
}
function checkoutWhatsApp() {
  if (!cart.length) return alert("Please add an item first.");
  const name = document.getElementById("cust-name").value.trim() || "Customer";
  const city = document.getElementById("cust-city").value.trim() || "Not provided";
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = promoApplied ? CFG.REFERRAL_DISCOUNT : 0;
  const shipping = subtotal >= CFG.FREE_SHIPPING_THRESHOLD ? 0 : CFG.SHIPPING_FEE;
  const total = Math.max(0, subtotal - discount + shipping);
  let msg = `Hi *the.keychaincentre*! I want to place an order:\n\n`;
  cart.forEach((item, i) => {
    msg += `${i + 1}. *${item.name}* (x${item.qty}) — ₹${item.price * item.qty}\n`;
    if (item.details) msg += `   _${item.details}_\n`;
  });
  if (discount) msg += `\nReferral (${CFG.REFERRAL_CODE}): -₹${discount}`;
  msg += `\nShipping: ${shipping === 0 ? "FREE" : "₹" + shipping}\n*Total: ₹${total}*\n\nName: ${name}\nCity/Pincode: ${city}`;
  window.open(`https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}
function orderBulkWhatsApp() {
  const msg = "Hi *the.keychaincentre*! I'd like to inquire about *Bulk Orders*.";
  window.open(`https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}
