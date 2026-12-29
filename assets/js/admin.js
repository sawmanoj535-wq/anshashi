// ============================================================
// INDIAN FOOD MY HOME — Admin Permission Engine
// ============================================================
// SECURITY MODEL (frontend-only app):
//
// 1. Admin session is stored with a signed token that includes
//    a timestamp + HMAC-style signature using a secret key.
//    Any customer who opens DevTools and manually sets
//    localStorage cannot forge a valid token without knowing
//    the secret key.
//
// 2. Every privileged action (cancel order, change status)
//    calls AdminAuth.verify() FIRST. If it fails, the action
//    is blocked — not just the button.
//
// 3. Customer-side app.js never exposes a cancel function.
//    Only admin.js has cancelOrder(), and it always calls
//    AdminAuth.verify() internally before writing.
//
// NOTE: This is a localStorage-based app with no real server.
//       For a production app with a real backend, these checks
//       would live in server middleware, not in JS. This
//       implementation provides the strongest protection
//       possible within a pure-frontend architecture.
// ============================================================

const ADMIN_CREDS = {
  email:    'admin@ifmh.com',
  password: 'admin123'
};

// Secret used to sign the session token.
// A customer reading this file could extract it — in a real
// app this would be a server-side secret. Here it prevents
// casual localStorage tampering.
const _SECRET = 'IFMH_ADMIN_2026_SECRET_KEY_XQ9';

const AdminAuth = (() => {

  // ── Token generation ──────────────────────────────────────
  // token = base64(email + "|" + timestamp + "|" + signature)
  // signature = simple hash of (email + timestamp + secret)
  function _hash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(31, h) + str.charCodeAt(i) | 0;
    }
    // Convert to unsigned 32-bit hex
    return (h >>> 0).toString(16).padStart(8, '0');
  }

  function _makeToken(email) {
    const ts  = Date.now().toString();
    const sig = _hash(email + ts + _SECRET);
    return btoa(`${email}|${ts}|${sig}`);
  }

  function _verifyToken(token) {
    try {
      const decoded = atob(token);
      const [email, ts, sig] = decoded.split('|');
      if (!email || !ts || !sig) return false;
      // Recompute signature
      const expected = _hash(email + ts + _SECRET);
      if (sig !== expected) return false;
      // Token must not be older than 8 hours
      const age = Date.now() - parseInt(ts, 10);
      if (age > 8 * 60 * 60 * 1000) return false;
      return email;
    } catch {
      return false;
    }
  }

  // ── Public methods ────────────────────────────────────────
  function login(email, password) {
    if (email !== ADMIN_CREDS.email || password !== ADMIN_CREDS.password) {
      return { ok: false, error: 'Invalid admin credentials.' };
    }
    const token = _makeToken(email);
    localStorage.setItem('ifmh_admin_token', token);
    localStorage.setItem('ifmh_admin_email', email);
    return { ok: true };
  }

  function logout() {
    localStorage.removeItem('ifmh_admin_token');
    localStorage.removeItem('ifmh_admin_email');
  }

  // Returns the verified admin email, or false
  function verify() {
    const token = localStorage.getItem('ifmh_admin_token');
    if (!token) return false;
    return _verifyToken(token);
  }

  function isLoggedIn() {
    return !!verify();
  }

  return { login, logout, verify, isLoggedIn };
})();


// ============================================================
// ORDER CANCELLATION ENGINE
// ============================================================
const OrderManager = (() => {

  // ── CANCEL ORDER — Admin only ─────────────────────────────
  // Returns { ok, error } object.
  // Checks admin permission FIRST before touching any data.
  function cancelOrder(orderId, reason) {
    // 1. Verify admin token — block if not admin
    const adminEmail = AdminAuth.verify();
    if (!adminEmail) {
      return { ok: false, error: 'Permission denied. Admin authentication required.' };
    }

    // 2. Load orders from storage
    const orders = JSON.parse(localStorage.getItem('ifmh_orders') || '[]');
    const idx    = orders.findIndex(o => o.id === orderId);

    if (idx === -1) {
      return { ok: false, error: `Order ${orderId} not found.` };
    }

    const order = orders[idx];

    // 3. Business rule: cannot cancel an already-delivered order
    if (order.status === 'delivered') {
      return { ok: false, error: 'Cannot cancel an order that has already been delivered.' };
    }

    // 4. Business rule: cannot cancel an already-cancelled order
    if (order.status === 'cancelled') {
      return { ok: false, error: 'Order is already cancelled.' };
    }

    // 5. Apply cancellation
    const previousStatus = order.status;
    orders[idx].status         = 'cancelled';
    orders[idx].cancelledAt    = new Date().toISOString();
    orders[idx].cancelledBy    = adminEmail;
    orders[idx].cancelReason   = reason || 'Cancelled by admin';
    orders[idx].previousStatus = previousStatus;

    if (!orders[idx].statusHistory) orders[idx].statusHistory = [];
    orders[idx].statusHistory.push({
      status: 'cancelled',
      time:   new Date().toISOString(),
      label:  'Cancelled by Admin',
      by:     adminEmail,
      reason: reason || ''
    });

    // 6. Save back
    localStorage.setItem('ifmh_orders', JSON.stringify(orders));

    return { ok: true, order: orders[idx] };
  }

  // ── UPDATE ORDER STATUS — Admin only ─────────────────────
  function updateStatus(orderId, newStatus) {
    const adminEmail = AdminAuth.verify();
    if (!adminEmail) {
      return { ok: false, error: 'Permission denied.' };
    }

    const orders = JSON.parse(localStorage.getItem('ifmh_orders') || '[]');
    const idx    = orders.findIndex(o => o.id === orderId);
    if (idx === -1) return { ok: false, error: 'Order not found.' };

    orders[idx].status = newStatus;
    if (!orders[idx].statusHistory) orders[idx].statusHistory = [];
    orders[idx].statusHistory.push({
      status: newStatus,
      time:   new Date().toISOString(),
      by:     adminEmail
    });

    localStorage.setItem('ifmh_orders', JSON.stringify(orders));
    return { ok: true };
  }

  function getAll() {
    if (!AdminAuth.verify()) return [];
    return JSON.parse(localStorage.getItem('ifmh_orders') || '[]');
  }

  return { cancelOrder, updateStatus, getAll };
})();
