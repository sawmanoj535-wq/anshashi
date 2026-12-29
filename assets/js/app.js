// ============================================================
// INDIAN FOOD MY HOME - Core Application Logic
// ============================================================

// ---- STATE MANAGEMENT ----
const AppState = {
  cart: JSON.parse(localStorage.getItem('ifmh_cart') || '[]'),
  user: JSON.parse(localStorage.getItem('ifmh_user') || 'null'),
  wishlist: JSON.parse(localStorage.getItem('ifmh_wishlist') || '[]'),
  orders: JSON.parse(localStorage.getItem('ifmh_orders') || '[]'),
  currentFilter: 'all',
  currentSearch: '',
  deliveryBoys: JSON.parse(localStorage.getItem('ifmh_delivery_boys') || JSON.stringify([
    { id: 'db001', name: 'Ravi Kumar', phone: '9876543210', email: 'ravi@ifmh.com', password: 'delivery123', status: 'available', currentOrder: null, location: null },
    { id: 'db002', name: 'Amit Singh', phone: '9876543211', email: 'amit@ifmh.com', password: 'delivery123', status: 'available', currentOrder: null, location: null },
    { id: 'db003', name: 'Suresh Yadav', phone: '9876543212', email: 'suresh@ifmh.com', password: 'delivery123', status: 'available', currentOrder: null, location: null }
  ])),
  adminUser: { email: 'admin@ifmh.com', password: 'admin123' },
  notifications: []
};

// ---- SAVE TO LOCALSTORAGE ----
function saveState() {
  localStorage.setItem('ifmh_cart', JSON.stringify(AppState.cart));
  localStorage.setItem('ifmh_user', JSON.stringify(AppState.user));
  localStorage.setItem('ifmh_wishlist', JSON.stringify(AppState.wishlist));
  localStorage.setItem('ifmh_orders', JSON.stringify(AppState.orders));
  localStorage.setItem('ifmh_delivery_boys', JSON.stringify(AppState.deliveryBoys));
  updateCartCount();
}

// ---- CART FUNCTIONS ----
function addToCart(itemId, qty = 1) {
  const item = ALL_FOOD_ITEMS.find(f => f.id === itemId);
  if (!item) return;
  const existing = AppState.cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty += qty;
  } else {
    AppState.cart.push({ ...item, qty });
  }
  saveState();
  showNotification(`${item.name} added to cart! 🛒`, 'success');
  updateCartPreview();
}

function removeFromCart(itemId) {
  AppState.cart = AppState.cart.filter(c => c.id !== itemId);
  saveState();
  renderCart();
}

function updateCartQty(itemId, qty) {
  const item = AppState.cart.find(c => c.id === itemId);
  if (item) {
    if (qty <= 0) {
      removeFromCart(itemId);
    } else {
      item.qty = qty;
      saveState();
      renderCart();
    }
  }
}

function getCartTotal() {
  return AppState.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function getCartCount() {
  return AppState.cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartCount() {
  const counts = document.querySelectorAll('.cart-count');
  counts.forEach(el => {
    el.textContent = getCartCount();
    el.style.display = getCartCount() > 0 ? 'flex' : 'none';
  });
}

function clearCart() {
  AppState.cart = [];
  saveState();
}

// ---- WISHLIST ----
function toggleWishlist(itemId) {
  const idx = AppState.wishlist.indexOf(itemId);
  if (idx === -1) {
    AppState.wishlist.push(itemId);
    showNotification('Added to wishlist ❤️', 'success');
  } else {
    AppState.wishlist.splice(idx, 1);
    showNotification('Removed from wishlist', 'info');
  }
  saveState();
  document.querySelectorAll(`[data-wishlist="${itemId}"]`).forEach(btn => {
    btn.classList.toggle('active', AppState.wishlist.includes(itemId));
  });
}

function isWishlisted(itemId) {
  return AppState.wishlist.includes(itemId);
}

// ---- NOTIFICATION ----
function showNotification(message, type = 'info') {
  const container = document.getElementById('notification-container');
  if (!container) return;
  const notif = document.createElement('div');
  notif.className = `notification notification-${type}`;
  notif.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()">×</button>
  `;
  container.appendChild(notif);
  setTimeout(() => notif.remove(), 3500);
}

// ---- FOOD CARD GENERATOR ----
function createFoodCard(item, showSpecialPrice = false) {
  const wishlisted = isWishlisted(item.id);
  const stars = '★'.repeat(Math.floor(item.rating)) + (item.rating % 1 >= 0.5 ? '½' : '');

  // ── Price calculation ──────────────────────────────────────
  // If this is a Today's Special card, compute specialPrice from the formula
  // rather than trusting any hardcoded value.
  let displayPrice, originalPrice;

  if (showSpecialPrice && item.discount) {
    originalPrice = item.originalPrice || item.price;
    // Always recalculate — never trust stale hardcoded specialPrice
    const saving  = parseFloat((originalPrice * item.discount / 100).toFixed(2));
    displayPrice  = parseFloat((originalPrice - saving).toFixed(2));
  } else {
    displayPrice  = item.price;
    originalPrice = null;
  }

  // The price to use when this item is added to the cart
  const cartPrice = displayPrice;

  return `
  <div class="food-card" data-id="${item.id}">
    <div class="food-card-image-wrap">
      <img src="${item.image}" alt="${item.name}" class="food-card-img" loading="lazy"
        onerror="this.src='dal chawal.jfif'; this.onerror=null;">
      <span class="food-type-badge ${item.category === 'Veg' ? 'veg' : 'non-veg'}">
        <span class="dot"></span>
      </span>
      ${item.tag ? `<span class="food-tag">${item.tag}</span>` : ''}
      <button class="wishlist-btn ${wishlisted ? 'active' : ''}" data-wishlist="${item.id}" onclick="toggleWishlist('${item.id}')">
        ${wishlisted ? '❤️' : '🤍'}
      </button>
    </div>
    <div class="food-card-body">
      <div class="food-card-meta">
        <span class="food-subcategory">${item.subcategory}</span>
        <span class="food-rating">⭐ ${item.rating} (${item.reviews})</span>
      </div>
      <h3 class="food-name">${item.name}</h3>
      <p class="food-desc">${item.description}</p>
      <div class="food-card-footer">
        <div class="food-price-block">
          <span class="food-price">₹${displayPrice}</span>
          ${originalPrice ? `<span class="food-price-original">₹${originalPrice}</span>` : ''}
          ${showSpecialPrice && item.discount ? `<span class="food-discount">-${item.discount}%</span>` : ''}
        </div>
        <div class="food-qty-add">
          <div class="qty-selector" id="qty-${item.id}">
            <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
            <span class="qty-val" id="qty-val-${item.id}">1</span>
            <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
          </div>
          <button class="btn-add-cart" onclick="addToCartFromCard('${item.id}', ${cartPrice})">
            🛒 Add
          </button>
        </div>
      </div>
      <button class="btn-buy-now" onclick="buyNow('${item.id}', ${cartPrice})">Buy Now</button>
    </div>
  </div>`;
}

// Track per-card quantities
const cardQtyMap = {};
function changeQty(itemId, delta) {
  if (!cardQtyMap[itemId]) cardQtyMap[itemId] = 1;
  cardQtyMap[itemId] = Math.max(1, cardQtyMap[itemId] + delta);
  const el = document.getElementById(`qty-val-${itemId}`);
  if (el) el.textContent = cardQtyMap[itemId];
}

// cartPrice: the actual price to charge (may be discounted specialPrice)
function addToCartFromCard(itemId, cartPrice) {
  const qty = cardQtyMap[itemId] || 1;
  addToCartWithPrice(itemId, qty, cartPrice);
  cardQtyMap[itemId] = 1;
  const el = document.getElementById(`qty-val-${itemId}`);
  if (el) el.textContent = 1;
}

// Adds item at a specific price (supports special/discounted prices)
function addToCartWithPrice(itemId, qty, overridePrice) {
  const item = ALL_FOOD_ITEMS.find(f => f.id === itemId);
  if (!item) return;
  const priceToUse = (overridePrice !== undefined && overridePrice !== null)
    ? parseFloat(overridePrice)
    : item.price;
  const existing = AppState.cart.find(c => c.id === itemId);
  if (existing) {
    // If already in cart at a different price (e.g., added normally before),
    // keep the lower price to favour the customer
    existing.qty += qty;
    if (priceToUse < existing.price) existing.price = priceToUse;
  } else {
    AppState.cart.push({ ...item, price: priceToUse, qty });
  }
  saveState();
  showNotification(`${item.name} added to cart! 🛒`, 'success');
  updateCartPreview();
}

function buyNow(itemId, cartPrice) {
  if (!AppState.user) { showLoginModal(); return; }
  addToCartWithPrice(itemId, cardQtyMap[itemId] || 1, cartPrice);
  cardQtyMap[itemId] = 1;
  navigateTo('cart');
}

// ---- RENDER FUNCTIONS ----
function renderFoodGrid(containerId, items, showSpecialPrice = false) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = items.map(item => createFoodCard(item, showSpecialPrice)).join('');
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  if (!container) return;

  if (AppState.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some delicious food to get started!</p>
        <button class="btn-primary" onclick="navigateTo('menu')">Browse Menu</button>
      </div>`;
    updateCartSummary(0, 0, 0, 0);
    return;
  }

  container.innerHTML = AppState.cart.map(item => `
    <div class="cart-item" id="cart-item-${item.id}">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img"
        onerror="this.src='https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=80&h=80&fit=crop&q=80'">
      <div class="cart-item-info">
        <span class="cart-item-type ${item.category === 'Veg' ? 'veg' : 'non-veg'}"><span class="dot"></span></span>
        <h4>${item.name}</h4>
        <p class="cart-item-sub">${item.subcategory}</p>
        <p class="cart-item-price">₹${item.price} × ${item.qty} = <strong>₹${item.price * item.qty}</strong></p>
      </div>
      <div class="cart-item-controls">
        <div class="qty-selector">
          <button class="qty-btn" onclick="updateCartQty('${item.id}', ${item.qty - 1})">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty('${item.id}', ${item.qty + 1})">+</button>
        </div>
        <button class="cart-remove-btn" onclick="removeFromCart('${item.id}')">🗑️</button>
      </div>
    </div>`).join('');

  calculateCartTotals();
}

function calculateCartTotals(couponCode = null) {
  const subtotal = getCartTotal();
  const deliveryFee = subtotal > 500 ? 0 : subtotal > 0 ? 40 : 0;
  const gst = Math.round(subtotal * 0.05);
  let discount = 0;

  if (couponCode && COUPONS[couponCode]) {
    const coupon = COUPONS[couponCode];
    if (subtotal >= coupon.minOrder) {
      if (coupon.type === 'percent') {
        discount = Math.round(subtotal * coupon.discount / 100);
      } else {
        discount = coupon.discount;
      }
    }
  }

  const total = subtotal + deliveryFee + gst - discount;
  updateCartSummary(subtotal, deliveryFee, gst, discount, total);
  return { subtotal, deliveryFee, gst, discount, total };
}

function updateCartSummary(subtotal, deliveryFee, gst, discount, total) {
  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setEl('cart-subtotal', `₹${subtotal || 0}`);
  setEl('cart-delivery', deliveryFee === 0 ? '🎉 Free' : `₹${deliveryFee}`);
  setEl('cart-gst', `₹${gst || 0}`);
  setEl('cart-discount', discount ? `-₹${discount}` : '₹0');
  setEl('cart-total', `₹${total || 0}`);
  setEl('cart-total-display', `₹${total || 0}`);
}

function applyCoupon() {
  const input = document.getElementById('coupon-input');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (!code) { showNotification('Enter a coupon code', 'error'); return; }
  if (COUPONS[code]) {
    const { subtotal, deliveryFee, gst, discount, total } = calculateCartTotals(code);
    if (subtotal < COUPONS[code].minOrder) {
      showNotification(`Minimum order ₹${COUPONS[code].minOrder} required`, 'error');
      return;
    }
    localStorage.setItem('ifmh_coupon', code);
    showNotification(`Coupon applied! Saved ₹${discount} 🎉`, 'success');
    document.getElementById('coupon-status').textContent = `✅ ${COUPONS[code].description}`;
  } else {
    showNotification('Invalid coupon code', 'error');
    document.getElementById('coupon-status').textContent = '❌ Invalid coupon';
  }
}

function updateCartPreview() {
  const preview = document.getElementById('cart-mini-preview');
  if (!preview) return;
  preview.innerHTML = AppState.cart.slice(0, 3).map(item =>
    `<div class="mini-cart-item"><span>${item.name}</span><span>₹${item.price * item.qty}</span></div>`
  ).join('');
}

// ---- ORDER FUNCTIONS ----
function placeOrder(paymentMethod) {
  if (!AppState.user) { showLoginModal(); return; }
  if (AppState.cart.length === 0) { showNotification('Add items to cart first', 'error'); return; }

  const couponCode = localStorage.getItem('ifmh_coupon');
  const { subtotal, deliveryFee, gst, discount, total } = calculateCartTotals(couponCode);

  const order = {
    id: 'ORD' + Date.now(),
    items: [...AppState.cart],
    subtotal, deliveryFee, gst, discount, total,
    paymentMethod,
    paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
    status: 'placed',
    statusHistory: [
      { status: 'placed', time: new Date().toISOString(), label: 'Order Placed' }
    ],
    customer: { ...AppState.user },
    deliveryBoy: null,
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 45 * 60000).toISOString()
  };

  AppState.orders.push(order);
  localStorage.setItem('ifmh_coupon', '');
  clearCart();
  saveState();
  showNotification(`Order #${order.id} placed successfully! 🎉`, 'success');
  return order;
}

// ---- AUTH FUNCTIONS ----
function login(email, password) {
  const users = JSON.parse(localStorage.getItem('ifmh_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    AppState.user = user;
    saveState();
    showNotification(`Welcome back, ${user.name}! 👋`, 'success');
    return user;
  }
  return null;
}

function signup(name, email, phone, password) {
  const users = JSON.parse(localStorage.getItem('ifmh_users') || '[]');
  if (users.find(u => u.email === email)) {
    showNotification('Email already registered', 'error');
    return null;
  }
  const user = {
    id: 'USR' + Date.now(), name, email, phone, password,
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=FF6B35&color=fff`,
    addresses: [], createdAt: new Date().toISOString()
  };
  users.push(user);
  localStorage.setItem('ifmh_users', JSON.stringify(users));
  AppState.user = user;
  saveState();
  showNotification(`Welcome to IFMH, ${name}! 🎉`, 'success');
  return user;
}

function logout() {
  AppState.user = null;
  saveState();
  navigateTo('home');
  showNotification('Logged out successfully', 'info');
}

// ---- NAVIGATION ----
function navigateTo(page) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.page === page);
  });
  // Render page-specific content
  if (page === 'cart') renderCart();
  if (page === 'menu') renderMenu();
  if (page === 'orders') {
    renderOrders();
    // Show live tracking map for active orders
    setTimeout(() => {
      if (typeof LocationTracker === 'undefined') return;
      const active = AppState.orders.filter(o =>
        o.customer?.id === AppState.user?.id &&
        ['out_for_delivery','confirmed','preparing','ready','picked'].includes(o.status)
      );
      if (active.length === 0) return;
      const latest = active[active.length - 1];
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          pos => LocationTracker.initOrderTrackingMap(
            latest.id, pos.coords.latitude, pos.coords.longitude),
          ()  => LocationTracker.initOrderTrackingMap(latest.id, 28.6139, 77.2090),
          { timeout: 5000 }
        );
      } else {
        LocationTracker.initOrderTrackingMap(latest.id, 28.6139, 77.2090);
      }
    }, 500);
  }
  if (page === 'profile') renderProfile();
  if (page === 'wishlist') renderWishlist();
}

function renderMenu(filter = AppState.currentFilter, search = AppState.currentSearch) {
  AppState.currentFilter = filter;
  AppState.currentSearch = search;

  let items = ALL_FOOD_ITEMS.filter(item => {
    const matchFilter = filter === 'all' || filter === 'veg'
      ? (filter === 'all' ? true : item.category === 'Veg')
      : item.category === 'Non-Veg';
    const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.subcategory.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  document.querySelectorAll('.menu-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });

  // Group by subcategory
  const groups = {};
  items.forEach(item => {
    if (!groups[item.subcategory]) groups[item.subcategory] = [];
    groups[item.subcategory].push(item);
  });

  const container = document.getElementById('menu-items-container');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = '<div class="no-results"><p>No items found. Try a different search.</p></div>';
    return;
  }

  container.innerHTML = Object.entries(groups).map(([sub, subItems]) => `
    <div class="menu-section" id="menu-section-${sub.replace(/\s/g,'-')}">
      <h2 class="menu-section-title">
        <span class="section-line"></span>
        ${sub}
        <span class="section-count">(${subItems.length} items)</span>
      </h2>
      <div class="food-grid">${subItems.map(i => createFoodCard(i)).join('')}</div>
    </div>`).join('');
}

function renderOrders() {
  const container = document.getElementById('orders-container');
  if (!container) return;
  if (!AppState.user) {
    container.innerHTML = '<div class="empty-state"><p>Please login to view your orders</p><button onclick="showLoginModal()" class="btn-primary">Login</button></div>';
    return;
  }
  const userOrders = AppState.orders.filter(o => o.customer.id === AppState.user.id).reverse();
  if (userOrders.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">📦</div><h3>No orders yet</h3><p>Your order history will appear here</p><button class="btn-primary" onclick="navigateTo(\'menu\')">Order Now</button></div>';
    return;
  }
  container.innerHTML = userOrders.map(order => {
    const statusSteps  = ['placed', 'confirmed', 'preparing', 'ready', 'picked', 'out_for_delivery', 'delivered'];
    const statusLabels = ['Placed', 'Confirmed', 'Preparing', 'Ready', 'Picked Up', 'Out for Delivery', 'Delivered'];
    const currentIdx   = statusSteps.indexOf(order.status);

    // ── Cancelled order — show separate card ──────────────
    if (order.status === 'cancelled') {
      return `
      <div class="order-card order-card-cancelled">
        <div class="order-header">
          <div>
            <span class="order-id">#${order.id}</span>
            <span class="order-date">${new Date(order.createdAt).toLocaleDateString('en-IN', {day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}</span>
          </div>
          <span class="order-status-badge status-cancelled">❌ Cancelled</span>
        </div>
        <div class="order-items-list">
          ${order.items.map(i => `<span class="order-item-chip">${i.name} ×${i.qty}</span>`).join('')}
        </div>
        <div class="cancel-info-box">
          <div>🚫 <strong>This order was cancelled by the restaurant.</strong></div>
          ${order.cancelReason ? `<div style="margin-top:5px;font-size:12px;">Reason: <em>${order.cancelReason}</em></div>` : ''}
          ${order.cancelledAt  ? `<div style="margin-top:3px;font-size:11px;color:#aaa;">Cancelled on ${new Date(order.cancelledAt).toLocaleDateString('en-IN', {day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}</div>` : ''}
        </div>
        <div class="order-footer">
          <span>Payment: <strong>${order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</strong></span>
          <span class="order-total" style="text-decoration:line-through;color:#aaa;">₹${order.total}</span>
        </div>
      </div>`;
    }

    // ── Normal order card ──────────────────────────────────
    return `
    <div class="order-card">
      <div class="order-header">
        <div>
          <span class="order-id">#${order.id}</span>
          <span class="order-date">${new Date(order.createdAt).toLocaleDateString('en-IN', {day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}</span>
        </div>
        <span class="order-status-badge status-${order.status}">${statusLabels[currentIdx] || order.status}</span>
      </div>
      <div class="order-items-list">
        ${order.items.map(i => `<span class="order-item-chip">${i.name} ×${i.qty}</span>`).join('')}
      </div>
      <div class="order-tracker">
        ${statusSteps.map((step, idx) => `
          <div class="tracker-step ${idx <= currentIdx ? 'done' : ''} ${idx === currentIdx ? 'current' : ''}">
            <div class="tracker-dot"></div>
            <span class="tracker-label">${statusLabels[idx]}</span>
          </div>`).join('<div class="tracker-line"></div>')}
      </div>
      <div class="order-footer">
        <span>Payment: <strong>${order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</strong></span>
        <span class="order-total">Total: <strong>₹${order.total}</strong></span>
      </div>
    </div>`;
  }).join('');
}

function renderProfile() {
  const container = document.getElementById('profile-container');
  if (!container) return;
  if (!AppState.user) {
    container.innerHTML = `
      <div class="auth-prompt">
        <div class="auth-icon">👤</div>
        <h3>Sign in to your account</h3>
        <p>Access your orders, wishlist & profile</p>
        <div class="auth-btns">
          <button class="btn-primary" onclick="showLoginModal()">Login</button>
          <button class="btn-secondary" onclick="showSignupModal()">Sign Up</button>
        </div>
      </div>`;
    return;
  }
  const orderCount = AppState.orders.filter(o => o.customer.id === AppState.user.id).length;
  container.innerHTML = `
    <div class="profile-card">
      <div class="profile-avatar-wrap">
        <img src="${AppState.user.avatar}" alt="${AppState.user.name}" class="profile-avatar"
          onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(AppState.user.name)}&background=FF6B35&color=fff'">
        <label class="avatar-upload-btn" title="Change photo">📷
          <input type="file" accept="image/*" style="display:none" onchange="uploadAvatar(this)">
        </label>
      </div>
      <h2>${AppState.user.name}</h2>
      <p class="profile-email">📧 ${AppState.user.email}</p>
      <p class="profile-phone">📱 ${AppState.user.phone || 'Not set'}</p>
      <div class="profile-stats">
        <div class="stat"><span class="stat-num">${orderCount}</span><span class="stat-label">Orders</span></div>
        <div class="stat"><span class="stat-num">${AppState.wishlist.length}</span><span class="stat-label">Wishlist</span></div>
        <div class="stat"><span class="stat-num">⭐</span><span class="stat-label">Member</span></div>
      </div>
    </div>
    <div class="profile-menu">
      <button class="profile-menu-btn" onclick="navigateTo('orders')">📦 My Orders</button>
      <button class="profile-menu-btn" onclick="navigateTo('wishlist')">❤️ Wishlist</button>
      <button class="profile-menu-btn" onclick="showAddressModal()">📍 Manage Address</button>
      <button class="profile-menu-btn" onclick="showEditProfile()">✏️ Edit Profile</button>
      <button class="profile-menu-btn danger" onclick="logout()">🚪 Logout</button>
    </div>`;
}

function renderWishlist() {
  const container = document.getElementById('wishlist-container');
  if (!container) return;
  const items = ALL_FOOD_ITEMS.filter(i => AppState.wishlist.includes(i.id));
  if (items.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">🤍</div><h3>Wishlist is empty</h3><p>Heart items you love to save them here</p></div>';
    return;
  }
  container.innerHTML = `<div class="food-grid">${items.map(i => createFoodCard(i)).join('')}</div>`;
}

// ---- LOGIN / SIGNUP MODALS ----
function showLoginModal() {
  document.getElementById('login-modal').classList.add('active');
}
function hideLoginModal() {
  document.getElementById('login-modal').classList.remove('active');
}
function showSignupModal() {
  hideLoginModal();
  document.getElementById('signup-modal').classList.add('active');
}
function hideSignupModal() {
  document.getElementById('signup-modal').classList.remove('active');
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const user = login(email, password);
  if (user) {
    hideLoginModal();
    renderProfile();
    updateNavUI();
  } else {
    showNotification('Invalid credentials', 'error');
  }
}

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const phone = document.getElementById('signup-phone').value;
  const password = document.getElementById('signup-password').value;
  const user = signup(name, email, phone, password);
  if (user) {
    hideSignupModal();
    renderProfile();
    updateNavUI();
  }
}

function updateNavUI() {
  const userIcon = document.getElementById('nav-user-icon');
  if (userIcon) {
    userIcon.innerHTML = AppState.user
      ? `<img src="${AppState.user.avatar}" alt="${AppState.user.name}" class="nav-avatar">`
      : '👤';
  }
}

function uploadAvatar(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    AppState.user.avatar = e.target.result;
    const users = JSON.parse(localStorage.getItem('ifmh_users') || '[]');
    const idx = users.findIndex(u => u.id === AppState.user.id);
    if (idx !== -1) users[idx].avatar = e.target.result;
    localStorage.setItem('ifmh_users', JSON.stringify(users));
    saveState();
    renderProfile();
    updateNavUI();
    showNotification('Profile photo updated', 'success');
  };
  reader.readAsDataURL(file);
}

function showAddressModal() {
  document.getElementById('address-modal').classList.add('active');
  // Invalidate map size after modal animation
  setTimeout(() => {
    if (typeof LocationTracker !== 'undefined') LocationTracker.invalidateAllMaps();
  }, 350);
}
function hideAddressModal() {
  document.getElementById('address-modal').classList.remove('active');
}

function saveAddress(e) {
  e.preventDefault();
  const addr = {
    label: document.getElementById('addr-label').value,
    line1: document.getElementById('addr-line1').value,
    city: document.getElementById('addr-city').value,
    pin: document.getElementById('addr-pin').value,
    phone: document.getElementById('addr-phone').value
  };
  if (!AppState.user.addresses) AppState.user.addresses = [];
  AppState.user.addresses.push(addr);
  const users = JSON.parse(localStorage.getItem('ifmh_users') || '[]');
  const idx = users.findIndex(u => u.id === AppState.user.id);
  if (idx !== -1) users[idx].addresses = AppState.user.addresses;
  localStorage.setItem('ifmh_users', JSON.stringify(users));
  saveState();
  hideAddressModal();
  showNotification('Address saved!', 'success');
}

function showEditProfile() {
  const modal = document.getElementById('edit-profile-modal');
  if (!modal || !AppState.user) return;
  document.getElementById('edit-name').value = AppState.user.name;
  document.getElementById('edit-phone').value = AppState.user.phone || '';
  modal.classList.add('active');
}

function saveProfile(e) {
  e.preventDefault();
  if (!AppState.user) return;
  AppState.user.name = document.getElementById('edit-name').value;
  AppState.user.phone = document.getElementById('edit-phone').value;
  AppState.user.avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(AppState.user.name)}&background=FF6B35&color=fff`;
  const users = JSON.parse(localStorage.getItem('ifmh_users') || '[]');
  const idx = users.findIndex(u => u.id === AppState.user.id);
  if (idx !== -1) { users[idx].name = AppState.user.name; users[idx].phone = AppState.user.phone; }
  localStorage.setItem('ifmh_users', JSON.stringify(users));
  saveState();
  document.getElementById('edit-profile-modal').classList.remove('active');
  renderProfile();
  updateNavUI();
  showNotification('Profile updated!', 'success');
}

// ---- SEARCH ----
function handleSearch(e) {
  const query = e.target.value;
  AppState.currentSearch = query;
  if (query.length > 0) navigateTo('menu');
  renderMenu(AppState.currentFilter, query);
}

// ---- PAYMENT ----
function initiatePayment(method) {
  const modal = document.getElementById('payment-modal');
  if (method === 'cod') {
    if (!AppState.user) { showLoginModal(); return; }
    const order = placeOrder('cod');
    if (order) {
      document.getElementById('payment-modal').classList.remove('active');
      showOrderSuccess(order);
    }
  } else {
    // Simulate online payment
    document.getElementById('payment-modal').classList.remove('active');
    document.getElementById('online-payment-modal').classList.add('active');
    simulateOnlinePayment(method);
  }
}

function simulateOnlinePayment(method) {
  const container = document.getElementById('online-pay-content');
  const icons = { upi: '📱', gpay: '🟢', phonepe: '🟣', paytm: '🔵' };
  const names = { upi: 'UPI Payment', gpay: 'Google Pay', phonepe: 'PhonePe', paytm: 'Paytm' };
  container.innerHTML = `
    <div class="payment-sim">
      <div class="pay-icon">${icons[method] || '💳'}</div>
      <h3>${names[method] || 'Online Payment'}</h3>
      <p>Scan QR or enter UPI ID</p>
      <div class="qr-placeholder">
        <div class="qr-grid"></div>
        <p style="margin-top:8px;font-size:12px;color:#888">QR Code (Test Mode)</p>
      </div>
      <div class="upi-input">
        <input type="text" placeholder="Enter UPI ID (e.g. name@upi)" id="upi-id-input">
      </div>
      <div class="pay-amount">Amount: <strong>${document.getElementById('cart-total-display')?.textContent || '₹0'}</strong></div>
      <button class="btn-primary" onclick="confirmOnlinePayment('${method}')">Pay Now</button>
      <p class="test-mode-note">🔒 Test Mode — No real payment processed</p>
    </div>`;
}

function confirmOnlinePayment(method) {
  const upiInput = document.getElementById('upi-id-input');
  if (upiInput && !upiInput.value.includes('@')) {
    showNotification('Enter valid UPI ID', 'error'); return;
  }
  const container = document.getElementById('online-pay-content');
  container.innerHTML = `<div class="payment-processing"><div class="spinner"></div><p>Processing payment...</p></div>`;
  setTimeout(() => {
    const order = placeOrder(method);
    if (order) {
      document.getElementById('online-payment-modal').classList.remove('active');
      showOrderSuccess(order);
    }
  }, 2000);
}

function showOrderSuccess(order) {
  const modal = document.getElementById('order-success-modal');
  document.getElementById('success-order-id').textContent = order.id;
  document.getElementById('success-total').textContent = `₹${order.total}`;
  document.getElementById('success-delivery-time').textContent = '30-45 minutes';
  modal.classList.add('active');
}

// ---- DELIVERY BOY LOGIN ----
function deliveryBoyLogin(email, password) {
  const boy = AppState.deliveryBoys.find(b => b.email === email && b.password === password);
  if (boy) {
    localStorage.setItem('ifmh_delivery_session', JSON.stringify(boy));
    return boy;
  }
  return null;
}

function getCurrentDeliveryBoy() {
  return JSON.parse(localStorage.getItem('ifmh_delivery_session') || 'null');
}

function deliveryBoyLogout() {
  localStorage.removeItem('ifmh_delivery_session');
  window.location.href = 'delivery.html';
}

// ---- LIVE LOCATION ----
let locationWatcher = null;

function startLocationTracking(orderId) {
  if (!navigator.geolocation) {
    showNotification('Geolocation not supported', 'error');
    return;
  }
  locationWatcher = navigator.geolocation.watchPosition(
    pos => {
      const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude, timestamp: Date.now() };
      const boy = getCurrentDeliveryBoy();
      if (boy) {
        boy.location = loc;
        boy.currentOrder = orderId;
        localStorage.setItem('ifmh_delivery_session', JSON.stringify(boy));
        const idx = AppState.deliveryBoys.findIndex(b => b.id === boy.id);
        if (idx !== -1) { AppState.deliveryBoys[idx].location = loc; }
        saveState();
        updateDeliveryMap(loc);
      }
    },
    err => showNotification('Location error: ' + err.message, 'error'),
    { enableHighAccuracy: true, maximumAge: 5000 }
  );
}

function stopLocationTracking() {
  if (locationWatcher !== null) {
    navigator.geolocation.clearWatch(locationWatcher);
    locationWatcher = null;
  }
}

function updateDeliveryMap(loc) {
  const mapFrame = document.getElementById('delivery-map-frame');
  if (mapFrame) {
    mapFrame.src = `https://www.google.com/maps?q=${loc.lat},${loc.lng}&z=15&output=embed`;
  }
}

// ---- SEARCH SUGGESTIONS ----
function showSearchSuggestions(query) {
  const box = document.getElementById('search-suggestions');
  if (!box) return;
  if (!query) { box.classList.remove('active'); return; }
  const suggestions = ALL_FOOD_ITEMS.filter(i =>
    i.name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 6);
  if (suggestions.length === 0) { box.classList.remove('active'); return; }
  box.innerHTML = suggestions.map(i => `
    <div class="suggestion-item" onclick="selectSuggestion('${i.id}', '${i.name}')">
      <img src="${i.image}" alt="${i.name}" class="suggestion-img">
      <div>
        <strong>${i.name}</strong>
        <small>${i.category} · ₹${i.price}</small>
      </div>
    </div>`).join('');
  box.classList.add('active');
}

function selectSuggestion(id, name) {
  const input = document.getElementById('main-search');
  if (input) input.value = name;
  document.getElementById('search-suggestions').classList.remove('active');
  navigateTo('menu');
  renderMenu('all', name);
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  updateNavUI();
  updateCartPreview();

  // Close modals on backdrop click
  document.querySelectorAll('.modal-backdrop').forEach(m => {
    m.addEventListener('click', e => {
      if (e.target === m) m.classList.remove('active');
    });
  });

  // Search input
  const searchInput = document.getElementById('main-search');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      handleSearch(e);
      showSearchSuggestions(e.target.value);
    });
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.getElementById('search-suggestions')?.classList.remove('active');
      }
    });
  }

  // Render homepage sections
  const popularGrid = document.getElementById('popular-items-grid');
  if (popularGrid) renderFoodGrid('popular-items-grid', BESTSELLERS.slice(0, 8));

  const specialGrid = document.getElementById('specials-grid');
  if (specialGrid) renderFoodGrid('specials-grid', TODAYS_SPECIALS, true);

  const bestsellerGrid = document.getElementById('bestseller-grid');
  if (bestsellerGrid) renderFoodGrid('bestseller-grid', BESTSELLERS.slice(0, 4));

  // Animate hero stats
  animateNumbers();
});

function animateNumbers() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let count = 0;
    const step = Math.ceil(target / 50);
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = count.toLocaleString() + (el.dataset.suffix || '');
      if (count >= target) clearInterval(timer);
    }, 30);
  });
}

// ---- RATING SYSTEM ----
function submitReview(itemId, rating, comment) {
  const reviews = JSON.parse(localStorage.getItem('ifmh_reviews') || '{}');
  if (!reviews[itemId]) reviews[itemId] = [];
  reviews[itemId].push({
    userId: AppState.user?.id,
    userName: AppState.user?.name || 'Guest',
    rating, comment, date: new Date().toISOString()
  });
  localStorage.setItem('ifmh_reviews', JSON.stringify(reviews));
  showNotification('Review submitted! Thank you ⭐', 'success');
}

function getReviews(itemId) {
  const reviews = JSON.parse(localStorage.getItem('ifmh_reviews') || '{}');
  return reviews[itemId] || [];
}
