const SAREES = [
  {
    id: 'vst-01',
    name: 'Kashi Crimson Katan Banarasi',
    category: 'Banarasi',
    origin: 'Varanasi, Uttar Pradesh',
    fabric: 'Pure Katan Mulberry Silk',
    badge: 'Heirloom Edit',
    price: 18500,
    originalPrice: 22000,
    rating: 4.9,
    color: 'Crimson & Antique Gold',
    image: 'assets/hero-saree.jpg',
    blouse: '0.8m matching crimson silk with zari border',
    dimensions: '5.5m Saree + 0.8m Unstitched Blouse',
    care: 'Dry Clean Only. Store wrapped in unbleached muslin.',
    description:
      'Handwoven over 140 hours using the traditional kadhua technique, featuring intricate floral jaal and antique gold zari borders.'
  },
  {
    id: 'vst-02',
    name: 'Marakata Emerald Kanjeevaram',
    category: 'Kanjeevaram',
    origin: 'Kanchipuram, Tamil Nadu',
    fabric: '3-Ply Pure Mulberry Silk',
    badge: 'Silk Mark',
    price: 24900,
    originalPrice: 28500,
    rating: 5.0,
    color: 'Emerald Green & Temple Gold',
    image: 'assets/kanjeevaram-emerald.jpg',
    blouse: '0.8m emerald brocade silk blouse piece',
    dimensions: '5.5m Saree + 0.8m Unstitched Blouse',
    care: 'Dry Clean Only. Refold along opposite creases every 3 months.',
    description:
      'Woven on a three-shuttle korvai loom with rich temple-gold zari pallu and classic rudraksha motifs along the border.'
  },
  {
    id: 'vst-03',
    name: 'Noor Ivory & Blush Organza',
    category: 'Organza',
    origin: 'Jaipur, Rajasthan',
    fabric: 'Pure Silk Organza',
    badge: 'Featherlight',
    price: 9800,
    originalPrice: 11500,
    rating: 4.8,
    color: 'Ivory & Blush Rose',
    image: 'assets/organza-blush.jpg',
    blouse: '0.8m raw silk blush blouse piece',
    dimensions: '5.5m Saree + 0.8m Unstitched Blouse',
    care: 'Dry Clean Only. Steam gently on low heat.',
    description:
      'Airy, translucent pure silk organza adorned with delicate hand-embroidered resham florals and a scalloped zari edge.'
  },
  {
    id: 'vst-04',
    name: 'Neelambari Midnight Banarasi',
    category: 'Banarasi',
    origin: 'Varanasi, Uttar Pradesh',
    fabric: 'Pure Katan Silk',
    badge: 'Bestseller',
    price: 16400,
    originalPrice: null,
    rating: 4.9,
    color: 'Midnight Indigo & Silver Zari',
    image: 'assets/banarasi-indigo.jpg',
    blouse: '0.8m midnight indigo silk with bootis',
    dimensions: '5.5m Saree + 0.8m Unstitched Blouse',
    care: 'Dry Clean Only.',
    description:
      'Deep midnight indigo katan silk illuminated by fine silver and pale gold kadhua bootis for effortless evening elegance.'
  },
  {
    id: 'vst-05',
    name: 'Sona Terracotta Handloom Tussar',
    category: 'Tussar & Linen',
    origin: 'Bhagalpur, Bihar',
    fabric: '100% Ghicha Tussar Silk',
    badge: 'Artisan Loom',
    price: 7600,
    originalPrice: 8900,
    rating: 4.7,
    color: 'Terracotta Rust & Mustard',
    image: 'assets/tussar-terracotta.jpg',
    blouse: '0.8m natural tussar contrast blouse piece',
    dimensions: '5.5m Saree + 0.8m Unstitched Blouse',
    care: 'Gentle Dry Clean or Cold Hand Wash.',
    description:
      'Earthy, breathable handspun tussar silk featuring geometric temple borders and a rich natural slub texture.'
  },
  {
    id: 'vst-06',
    name: 'Aabhaa Rose-Gold Bridal Tissue',
    category: 'Bridal',
    origin: 'Varanasi, Uttar Pradesh',
    fabric: 'Pure Zari Tissue Silk',
    badge: 'Bridal Edit',
    price: 32500,
    originalPrice: 36000,
    rating: 5.0,
    color: 'Champagne Rose-Gold',
    image: 'assets/bridal-rosegold.jpg',
    blouse: '0.9m heavy zari brocade bridal blouse',
    dimensions: '5.5m Saree + 0.9m Unstitched Blouse',
    care: 'Professional Dry Clean Only.',
    description:
      'Luminous champagne rose-gold tissue silk woven with real tested zari, crafted for wedding pheras and reception evenings.'
  },
  {
    id: 'vst-07',
    name: 'Vrinda Temple-Border Kanjeevaram',
    category: 'Bridal',
    origin: 'Kanchipuram, Tamil Nadu',
    fabric: 'Heavyweight Mulberry Silk',
    badge: 'Limited Loom',
    price: 27800,
    originalPrice: 31000,
    rating: 4.9,
    color: 'Royal Emerald & Gold',
    image: 'assets/kanjeevaram-emerald.jpg',
    blouse: '0.8m contrast zari border blouse piece',
    dimensions: '5.5m Saree + 0.8m Unstitched Blouse',
    care: 'Dry Clean Only.',
    description:
      'Rich bridal Kanjeevaram woven with peacock chakras and grand pallu motifs inspired by Chola temple architecture.'
  },
  {
    id: 'vst-08',
    name: 'Champa Blush Scalloped Organza',
    category: 'Tussar & Linen',
    origin: 'Chanderi, Madhya Pradesh',
    fabric: 'Chanderi Silk-Cotton',
    badge: 'Daywear Edit',
    price: 6800,
    originalPrice: null,
    rating: 4.8,
    color: 'Pastel Blush & Ivory',
    image: 'assets/organza-blush.jpg',
    blouse: '0.8m woven chanderi blouse piece',
    dimensions: '5.5m Saree + 0.8m Unstitched Blouse',
    care: 'Dry Clean Recommended.',
    description:
      'Crisp, airy Chanderi silk-cotton blend designed for sunlit daytime festivities and effortless all-day draping.'
  }
];

const FREE_SHIPPING_THRESHOLD = 4999;

const state = {
  category: 'All',
  sort: 'featured',
  search: '',
  cart: JSON.parse(localStorage.getItem('vastra_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('vastra_wishlist') || '[]'),
  promoApplied: false
};

// DOM Elements
const productGrid = document.getElementById('product-grid');
const emptyState = document.getElementById('empty-state');
const resultsCount = document.getElementById('results-count');
const clearFiltersBtn = document.getElementById('clear-filters-btn');
const filterPills = document.querySelectorAll('#filter-pills .pill');
const sortSelect = document.getElementById('sort-select');
const headerSearch = document.getElementById('header-search');

const cartBtn = document.getElementById('cart-btn');
const wishlistBtn = document.getElementById('wishlist-btn');
const cartCountEl = document.getElementById('cart-count');
const wishlistCountEl = document.getElementById('wishlist-count');

const backdrop = document.getElementById('backdrop');
const cartDrawer = document.getElementById('cart-drawer');
const wishlistDrawer = document.getElementById('wishlist-drawer');
const productModal = document.getElementById('product-modal');
const checkoutModal = document.getElementById('checkout-modal');
const toastEl = document.getElementById('toast');

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2600);
}

function saveState() {
  localStorage.setItem('vastra_cart', JSON.stringify(state.cart));
  localStorage.setItem('vastra_wishlist', JSON.stringify(state.wishlist));
}

function getFilteredSarees() {
  let list = [...SAREES];

  if (state.category !== 'All') {
    list = list.filter((s) => s.category === state.category);
  }

  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    list = list.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.origin.toLowerCase().includes(q) ||
        s.color.toLowerCase().includes(q) ||
        s.fabric.toLowerCase().includes(q)
    );
  }

  if (state.sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (state.sort === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderProducts() {
  const list = getFilteredSarees();
  resultsCount.textContent = `Showing ${list.length} ${list.length === 1 ? 'saree' : 'sarees'}`;

  const hasFilters = state.category !== 'All' || state.search.trim() !== '';
  clearFiltersBtn.classList.toggle('hidden', !hasFilters);

  if (list.length === 0) {
    productGrid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  productGrid.innerHTML = list
    .map((saree) => {
      const isSaved = state.wishlist.includes(saree.id);
      return `
        <article class="product-card">
          <div class="product-media" data-quick-view="${saree.id}">
            <img src="${saree.image}" alt="${saree.name}" loading="lazy" />
            <span class="product-badge">${saree.badge}</span>
            <button class="wishlist-toggle ${isSaved ? 'active' : ''}" data-wishlist="${saree.id}" aria-label="Save ${saree.name} to wishlist">
              ${isSaved ? '♥' : '♡'}
            </button>
            <button class="quick-view-bar" data-quick-view="${saree.id}">Quick View</button>
          </div>
          <div class="product-info">
            <span class="product-origin">${saree.origin}</span>
            <h3 class="product-title" data-quick-view="${saree.id}">${saree.name}</h3>
            <div class="product-price-row">
              <span class="price-current">${formatINR(saree.price)}</span>
              ${saree.originalPrice ? `<span class="price-original">${formatINR(saree.originalPrice)}</span>` : ''}
            </div>
            <button class="add-bag-btn" data-add-cart="${saree.id}">Add to Bag</button>
          </div>
        </article>
      `;
    })
    .join('');
}

function setCategory(cat) {
  state.category = cat;
  filterPills.forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.category === cat);
  });
  renderProducts();
}

function addToCart(id) {
  const existing = state.cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id, qty: 1 });
  }
  saveState();
  updateBadges();
  renderCart();
  const saree = SAREES.find((s) => s.id === id);
  showToast(`Added "${saree.name}" to your bag`);
}

function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  const saree = SAREES.find((s) => s.id === id);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed from wishlist`);
  } else {
    state.wishlist.push(id);
    showToast(`Saved "${saree.name}" to wishlist`);
  }
  saveState();
  updateBadges();
  renderProducts();
  renderWishlist();
}

function updateBadges() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;
  wishlistCountEl.textContent = state.wishlist.length;
}

function getCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = SAREES.find((s) => s.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 250;
  const total = afterDiscount + shipping;
  return { subtotal, discount, shipping, total };
}

function renderCart() {
  const cartItemsEl = document.getElementById('cart-items');
  const cartFooterEl = document.getElementById('cart-footer');
  const shippingText = document.getElementById('shipping-text');
  const shippingBar = document.getElementById('shipping-bar');

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="drawer-empty">
        <p>Your shopping bag is empty.</p>
        <p style="font-size:0.84rem; margin-top:0.4rem;">Explore our handloom sarees to begin.</p>
      </div>
    `;
    cartFooterEl.classList.add('hidden');
    shippingText.textContent = `Add ${formatINR(FREE_SHIPPING_THRESHOLD)} more for complimentary shipping`;
    shippingBar.style.width = '0%';
    return;
  }

  cartFooterEl.classList.remove('hidden');
  cartItemsEl.innerHTML = state.cart
    .map((item) => {
      const product = SAREES.find((s) => s.id === item.id);
      if (!product) return '';
      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}" />
          <div class="cart-item-details">
            <span class="cart-item-title">${product.name}</span>
            <span class="cart-item-meta">${product.color} · ${formatINR(product.price)}</span>
            <div class="cart-item-actions">
              <div class="qty-control">
                <button data-qty-dec="${product.id}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button data-qty-inc="${product.id}" aria-label="Increase quantity">+</button>
              </div>
              <button class="remove-item-btn" data-remove-cart="${product.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const { subtotal, discount, shipping, total } = getCartTotals();

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discount));
  const pct = Math.min(100, ((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100);
  shippingBar.style.width = `${pct}%`;
  shippingText.textContent =
    remaining === 0
      ? 'You’ve unlocked complimentary Pan-India shipping!'
      : `Add ${formatINR(remaining)} more for complimentary shipping`;

  document.getElementById('cart-subtotal').textContent = formatINR(subtotal);
  document.getElementById('discount-line').classList.toggle('hidden', !state.promoApplied);
  document.getElementById('cart-discount').textContent = `-${formatINR(discount)}`;
  document.getElementById('cart-shipping').textContent = shipping === 0 ? 'FREE' : formatINR(shipping);
  document.getElementById('cart-total').textContent = formatINR(total);
}

function renderWishlist() {
  const wishlistItemsEl = document.getElementById('wishlist-items');
  if (state.wishlist.length === 0) {
    wishlistItemsEl.innerHTML = `
      <div class="drawer-empty">
        <p>No saved sarees yet.</p>
        <p style="font-size:0.84rem; margin-top:0.4rem;">Tap the heart on any drape to save it here.</p>
      </div>
    `;
    return;
  }

  wishlistItemsEl.innerHTML = state.wishlist
    .map((id) => {
      const product = SAREES.find((s) => s.id === id);
      if (!product) return '';
      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}" />
          <div class="cart-item-details">
            <span class="cart-item-title">${product.name}</span>
            <span class="cart-item-meta">${product.origin} · ${formatINR(product.price)}</span>
            <div class="cart-item-actions">
              <button class="btn btn-primary btn-sm" data-move-bag="${product.id}">Move to Bag</button>
              <button class="remove-item-btn" data-wishlist="${product.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

function openProductModal(id) {
  const saree = SAREES.find((s) => s.id === id);
  if (!saree) return;
  const isSaved = state.wishlist.includes(saree.id);

  document.getElementById('product-modal-content').innerHTML = `
    <div class="product-modal-media">
      <img src="${saree.image}" alt="${saree.name}" />
    </div>
    <div class="product-modal-info">
      <p class="eyebrow">${saree.category} · ${saree.origin}</p>
      <h3 id="modal-title">${saree.name}</h3>
      <div class="product-price-row">
        <span class="price-current" style="font-size:1.3rem;">${formatINR(saree.price)}</span>
        ${saree.originalPrice ? `<span class="price-original">${formatINR(saree.originalPrice)}</span>` : ''}
      </div>
      <p style="color:var(--ink-muted); font-size:0.92rem;">${saree.description}</p>
      <ul class="specs-list">
        <li><strong>Fabric:</strong> ${saree.fabric}</li>
        <li><strong>Color:</strong> ${saree.color}</li>
        <li><strong>Dimensions:</strong> ${saree.dimensions}</li>
        <li><strong>Blouse Piece:</strong> ${saree.blouse}</li>
        <li><strong>Care:</strong> ${saree.care}</li>
      </ul>
      <div class="modal-actions">
        <button class="btn btn-primary" style="flex:1;" data-modal-add="${saree.id}">Add to Bag</button>
        <button class="btn btn-secondary" data-wishlist="${saree.id}">${isSaved ? 'Saved ♥' : 'Save ♡'}</button>
      </div>
    </div>
  `;

  closeAllOverlays();
  backdrop.classList.remove('hidden');
  productModal.classList.remove('hidden');
}

function closeAllOverlays() {
  backdrop.classList.add('hidden');
  cartDrawer.classList.add('hidden');
  wishlistDrawer.classList.add('hidden');
  productModal.classList.add('hidden');
  checkoutModal.classList.add('hidden');
}

// Event Listeners
filterPills.forEach((pill) => {
  pill.addEventListener('click', () => setCategory(pill.dataset.category));
});

document.querySelectorAll('[data-filter-link]').forEach((el) => {
  el.addEventListener('click', () => {
    setCategory(el.dataset.filterLink);
    document.getElementById('main-nav').classList.remove('open');
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
  });
});

sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderProducts();
});

headerSearch.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderProducts();
});

function resetFilters() {
  state.category = 'All';
  state.search = '';
  headerSearch.value = '';
  setCategory('All');
}

clearFiltersBtn.addEventListener('click', resetFilters);
document.getElementById('empty-reset-btn').addEventListener('click', resetFilters);

// Delegated clicks for product grid & modals
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-cart]');
  if (addBtn) {
    addToCart(addBtn.dataset.addCart);
    return;
  }

  const modalAdd = e.target.closest('[data-modal-add]');
  if (modalAdd) {
    addToCart(modalAdd.dataset.modalAdd);
    closeAllOverlays();
    backdrop.classList.remove('hidden');
    cartDrawer.classList.remove('hidden');
    return;
  }

  const wishBtn = e.target.closest('[data-wishlist]');
  if (wishBtn) {
    toggleWishlist(wishBtn.dataset.wishlist);
    if (!productModal.classList.contains('hidden')) {
      openProductModal(wishBtn.dataset.wishlist);
    }
    return;
  }

  const quickView = e.target.closest('[data-quick-view]');
  if (quickView) {
    openProductModal(quickView.dataset.quickView);
    return;
  }

  const decBtn = e.target.closest('[data-qty-dec]');
  if (decBtn) {
    const item = state.cart.find((c) => c.id === decBtn.dataset.qtyDec);
    if (item) {
      item.qty -= 1;
      if (item.qty <= 0) {
        state.cart = state.cart.filter((c) => c.id !== item.id);
      }
      saveState();
      updateBadges();
      renderCart();
    }
    return;
  }

  const incBtn = e.target.closest('[data-qty-inc]');
  if (incBtn) {
    const item = state.cart.find((c) => c.id === incBtn.dataset.qtyInc);
    if (item) {
      item.qty += 1;
      saveState();
      updateBadges();
      renderCart();
    }
    return;
  }

  const removeBtn = e.target.closest('[data-remove-cart]');
  if (removeBtn) {
    state.cart = state.cart.filter((c) => c.id !== removeBtn.dataset.removeCart);
    saveState();
    updateBadges();
    renderCart();
    return;
  }

  const moveBagBtn = e.target.closest('[data-move-bag]');
  if (moveBagBtn) {
    const id = moveBagBtn.dataset.moveBag;
    addToCart(id);
    state.wishlist = state.wishlist.filter((w) => w !== id);
    saveState();
    updateBadges();
    renderProducts();
    renderWishlist();
  }
});

// Drawer & Modal Toggles
cartBtn.addEventListener('click', () => {
  renderCart();
  closeAllOverlays();
  backdrop.classList.remove('hidden');
  cartDrawer.classList.remove('hidden');
});

wishlistBtn.addEventListener('click', () => {
  renderWishlist();
  closeAllOverlays();
  backdrop.classList.remove('hidden');
  wishlistDrawer.classList.remove('hidden');
});

backdrop.addEventListener('click', closeAllOverlays);
document.getElementById('close-cart-btn').addEventListener('click', closeAllOverlays);
document.getElementById('close-wishlist-btn').addEventListener('click', closeAllOverlays);
document.getElementById('close-product-modal').addEventListener('click', closeAllOverlays);
document.getElementById('close-checkout-modal').addEventListener('click', closeAllOverlays);

// Mobile Menu
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
  document.getElementById('main-nav').classList.toggle('open');
});

// Promo Code
document.getElementById('apply-promo-btn').addEventListener('click', () => {
  const code = document.getElementById('promo-input').value.trim().toUpperCase();
  if (code === 'HERITAGE10') {
    state.promoApplied = true;
    renderCart();
    showToast('Promo code HERITAGE10 applied (10% off)');
  } else {
    showToast('Invalid promo code. Try HERITAGE10');
  }
});

// Checkout Flow
document.getElementById('checkout-btn').addEventListener('click', () => {
  const { total } = getCartTotals();
  document.getElementById('checkout-total-display').textContent = formatINR(total);
  document.getElementById('checkout-form-view').classList.remove('hidden');
  document.getElementById('checkout-success-view').classList.add('hidden');
  closeAllOverlays();
  backdrop.classList.remove('hidden');
  checkoutModal.classList.remove('hidden');
});

document.getElementById('checkout-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const orderNum = Math.floor(1000 + Math.random() * 9000);
  document.getElementById('order-id-display').textContent = `#VST-2026-${orderNum}`;
  document.getElementById('checkout-form-view').classList.add('hidden');
  document.getElementById('checkout-success-view').classList.remove('hidden');
  state.cart = [];
  state.promoApplied = false;
  saveState();
  updateBadges();
  renderCart();
});

document.getElementById('continue-shopping-btn').addEventListener('click', closeAllOverlays);

// Newsletter
document.getElementById('newsletter-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const emailInput = document.getElementById('newsletter-email');
  showToast(`Welcome to Vastra Journal, ${emailInput.value}`);
  emailInput.value = '';
});

// Initial render
updateBadges();
renderProducts();
