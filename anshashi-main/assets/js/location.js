// ============================================================
// INDIAN FOOD MY HOME — Live Location Tracking System
// Uses Leaflet.js (free, no API key needed)
// OpenStreetMap tiles (completely free)
// ============================================================

const LocationTracker = (() => {

  // ── State ──────────────────────────────────────────────────
  let customerMap        = null;   // Leaflet map instance (order tracking)
  let customerMarker     = null;   // Customer marker on map
  let deliveryMarker     = null;   // Delivery boy marker
  let routeLine          = null;   // Route polyline
  let deliveryWatchId    = null;   // navigator.geolocation watchPosition ID
  let addressMap         = null;   // Map inside address modal
  let addressMapMarker   = null;   // Marker on address map
  let addressMapReady    = false;

  const ICONS = {
    customer: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <circle cx="18" cy="18" r="16" fill="#FF6B35" stroke="#fff" stroke-width="3"/>
      <text x="18" y="23" text-anchor="middle" font-size="16" fill="#fff">🏠</text>
    </svg>`,
    delivery: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <circle cx="18" cy="18" r="16" fill="#2D6A4F" stroke="#fff" stroke-width="3"/>
      <text x="18" y="23" text-anchor="middle" font-size="16" fill="#fff">🛵</text>
    </svg>`
  };

  // ── Leaflet icon helper ────────────────────────────────────
  function makeIcon(svgStr) {
    if (typeof L === 'undefined') return null;
    return L.divIcon({
      html: svgStr,
      className: '',
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -36]
    });
  }

  // ── Load Leaflet dynamically ───────────────────────────────
  function loadLeaflet(cb) {
    if (typeof L !== 'undefined') { cb(); return; }

    // CSS
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id   = 'leaflet-css';
      link.rel  = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // JS
    if (!document.getElementById('leaflet-js')) {
      const script = document.createElement('script');
      script.id  = 'leaflet-js';
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = cb;
      document.head.appendChild(script);
    }
  }

  // ── Initialize map inside a container ─────────────────────
  function initMap(containerId, lat, lng, zoom) {
    if (typeof L === 'undefined') return null;
    const el = document.getElementById(containerId);
    if (!el) return null;

    const map = L.map(containerId, { zoomControl: true, scrollWheelZoom: true })
      .setView([lat, lng], zoom || 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19
    }).addTo(map);

    return map;
  }

  // ══════════════════════════════════════════════════════════
  // 1. CUSTOMER LOCATION DETECTION (Address Modal)
  // ══════════════════════════════════════════════════════════
  function detectCustomerLocation() {
    const btn     = document.getElementById('detect-location-btn');
    const status  = document.getElementById('location-detect-status');
    const mapWrap = document.getElementById('address-map-wrap');

    if (!navigator.geolocation) {
      setStatus(status, 'error', '❌ Your browser does not support GPS location.');
      return;
    }

    setStatus(status, 'loading', '📡 Getting your location…');
    if (btn) { btn.disabled = true; btn.textContent = '📡 Detecting…'; }

    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setStatus(status, 'success', `✅ Location detected! (${lat.toFixed(5)}, ${lng.toFixed(5)})`);
        if (btn) { btn.disabled = false; btn.textContent = '📍 Re-detect Location'; }

        // Reverse geocode using Nominatim (free)
        reverseGeocode(lat, lng, address => {
          fillAddressFields(address);
          showAddressMap(lat, lng);
        });
      },
      err => {
        if (btn) { btn.disabled = false; btn.textContent = '📍 Detect My Location'; }
        const msgs = {
          1: '❌ Location permission denied. Please allow location access.',
          2: '❌ Location unavailable. Check GPS/network.',
          3: '❌ Location request timed out. Try again.'
        };
        setStatus(status, 'error', msgs[err.code] || '❌ Could not get location.');
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  }

  function reverseGeocode(lat, lng, cb) {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`;
    fetch(url, { headers: { 'Accept-Language': 'en' } })
      .then(r => r.json())
      .then(data => {
        const a = data.address || {};
        cb({
          line1: [a.house_number, a.road, a.neighbourhood, a.suburb].filter(Boolean).join(', '),
          city:  a.city || a.town || a.village || a.county || '',
          pin:   a.postcode || '',
          full:  data.display_name || ''
        });
      })
      .catch(() => cb({ line1: '', city: '', pin: '', full: '' }));
  }

  function fillAddressFields(addr) {
    const set = (id, val) => { const el = document.getElementById(id); if (el && val) el.value = val; };
    set('addr-line1', addr.line1 || addr.full.split(',').slice(0,3).join(', '));
    set('addr-city',  addr.city);
    set('addr-pin',   addr.pin);
  }

  function showAddressMap(lat, lng) {
    const wrap = document.getElementById('address-map-wrap');
    if (!wrap) return;
    wrap.style.display = 'block';

    loadLeaflet(() => {
      if (!addressMap) {
        addressMap = initMap('address-map', lat, lng, 16);
        if (!addressMap) return;

        addressMapMarker = L.marker([lat, lng], { icon: makeIcon(ICONS.customer), draggable: true })
          .addTo(addressMap)
          .bindPopup('📍 Your delivery location<br><small>Drag to adjust</small>')
          .openPopup();

        // On drag — update address
        addressMapMarker.on('dragend', e => {
          const p = e.target.getLatLng();
          reverseGeocode(p.lat, p.lng, fillAddressFields);
        });

        // On map click — move marker
        addressMap.on('click', e => {
          addressMapMarker.setLatLng(e.latlng);
          reverseGeocode(e.latlng.lat, e.latlng.lng, fillAddressFields);
        });

        addressMapReady = true;
      } else {
        addressMap.setView([lat, lng], 16);
        addressMapMarker.setLatLng([lat, lng]).openPopup();
        addressMap.invalidateSize();
      }
    });
  }

  // ══════════════════════════════════════════════════════════
  // 2. ORDER TRACKING MAP (Customer sees delivery boy)
  // ══════════════════════════════════════════════════════════
  function initOrderTrackingMap(orderId, customerLat, customerLng) {
    const wrap = document.getElementById('order-track-map-wrap');
    if (!wrap) return;
    wrap.style.display = 'block';

    loadLeaflet(() => {
      if (customerMap) {
        customerMap.remove();
        customerMap = null;
        customerMarker = null;
        deliveryMarker = null;
      }

      const lat = customerLat || 28.6139;  // Default: Delhi
      const lng = customerLng || 77.2090;

      customerMap = initMap('order-track-map', lat, lng, 14);
      if (!customerMap) return;

      // Customer marker
      customerMarker = L.marker([lat, lng], { icon: makeIcon(ICONS.customer) })
        .addTo(customerMap)
        .bindPopup('🏠 Your location')
        .openPopup();

      // Try to get delivery boy location from localStorage
      pollDeliveryLocation(orderId);
    });
  }

  function pollDeliveryLocation(orderId) {
    updateDeliveryMarkerFromStorage(orderId);
    // Poll every 5 seconds
    setInterval(() => updateDeliveryMarkerFromStorage(orderId), 5000);
  }

  function updateDeliveryMarkerFromStorage(orderId) {
    if (!customerMap) return;

    const boys = JSON.parse(localStorage.getItem('ifmh_delivery_boys') || '[]');
    const orders = JSON.parse(localStorage.getItem('ifmh_orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    if (!order || !order.deliveryBoy) return;

    const boy = boys.find(b => b.id === order.deliveryBoy.id);
    if (!boy || !boy.location) return;

    const { lat, lng } = boy.location;
    const statusEl = document.getElementById('delivery-boy-status');

    if (!deliveryMarker) {
      deliveryMarker = L.marker([lat, lng], { icon: makeIcon(ICONS.delivery) })
        .addTo(customerMap)
        .bindPopup(`🛵 ${boy.name} is on the way!`);

      // Fit bounds to show both
      if (customerMarker) {
        const bounds = L.latLngBounds([
          customerMarker.getLatLng(),
          deliveryMarker.getLatLng()
        ]);
        customerMap.fitBounds(bounds.pad(0.2));
      }
    } else {
      deliveryMarker.setLatLng([lat, lng]);
    }

    if (statusEl) {
      statusEl.innerHTML = `🛵 <strong>${boy.name}</strong> is on the way! Last updated: ${new Date(boy.location.timestamp).toLocaleTimeString()}`;
    }
  }

  // ══════════════════════════════════════════════════════════
  // 3. DELIVERY BOY — Share live location
  // ══════════════════════════════════════════════════════════
  function startDeliveryBoyTracking(boyId, orderId) {
    if (!navigator.geolocation) {
      alert('GPS not supported on this device.');
      return;
    }

    const btn = document.getElementById('db-share-location-btn');
    if (btn) { btn.textContent = '📡 Sharing Location…'; btn.style.background = '#52B788'; }

    deliveryWatchId = navigator.geolocation.watchPosition(
      pos => {
        const loc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
          timestamp: Date.now()
        };

        // Save to localStorage so customer can read it
        const boys = JSON.parse(localStorage.getItem('ifmh_delivery_boys') || '[]');
        const idx = boys.findIndex(b => b.id === boyId);
        if (idx !== -1) {
          boys[idx].location = loc;
          boys[idx].currentOrder = orderId;
          localStorage.setItem('ifmh_delivery_boys', JSON.stringify(boys));
        }

        // Update delivery session
        const session = JSON.parse(localStorage.getItem('ifmh_delivery_session') || '{}');
        session.location = loc;
        localStorage.setItem('ifmh_delivery_session', JSON.stringify(session));

        // Update delivery boy's own map
        updateDeliveryBoyOwnMap(loc);

        const statusEl = document.getElementById('db-location-status');
        if (statusEl) {
          statusEl.innerHTML = `✅ Live: <strong>${loc.lat.toFixed(5)}, ${loc.lng.toFixed(5)}</strong> (±${Math.round(loc.accuracy)}m)`;
        }
      },
      err => {
        const statusEl = document.getElementById('db-location-status');
        if (statusEl) statusEl.textContent = '❌ GPS error: ' + err.message;
      },
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 }
    );
  }

  function stopDeliveryBoyTracking(boyId) {
    if (deliveryWatchId !== null) {
      navigator.geolocation.clearWatch(deliveryWatchId);
      deliveryWatchId = null;
    }

    const boys = JSON.parse(localStorage.getItem('ifmh_delivery_boys') || '[]');
    const idx = boys.findIndex(b => b.id === boyId);
    if (idx !== -1) { boys[idx].location = null; boys[idx].currentOrder = null; }
    localStorage.setItem('ifmh_delivery_boys', JSON.stringify(boys));

    const btn = document.getElementById('db-share-location-btn');
    if (btn) { btn.textContent = '📍 Share My Location'; btn.style.background = ''; }

    const statusEl = document.getElementById('db-location-status');
    if (statusEl) statusEl.textContent = 'Location sharing stopped.';
  }

  function updateDeliveryBoyOwnMap(loc) {
    const wrap = document.getElementById('db-map-wrap');
    if (!wrap) return;
    wrap.style.display = 'block';

    loadLeaflet(() => {
      const mapId = 'db-live-map';
      let dbMap = window._dbMap;

      if (!dbMap) {
        dbMap = initMap(mapId, loc.lat, loc.lng, 15);
        window._dbMap = dbMap;
        window._dbMarker = L.marker([loc.lat, loc.lng], { icon: makeIcon(ICONS.delivery) })
          .addTo(dbMap)
          .bindPopup('📍 Your current location')
          .openPopup();
      } else {
        dbMap.setView([loc.lat, loc.lng], 15);
        window._dbMarker.setLatLng([loc.lat, loc.lng]);
      }
    });
  }

  // ══════════════════════════════════════════════════════════
  // 4. HELPERS
  // ══════════════════════════════════════════════════════════
  function setStatus(el, type, msg) {
    if (!el) return;
    el.textContent = msg;
    el.className = 'location-status location-status-' + type;
  }

  function invalidateAllMaps() {
    setTimeout(() => {
      if (customerMap) customerMap.invalidateSize();
      if (addressMap)  addressMap.invalidateSize();
      if (window._dbMap) window._dbMap.invalidateSize();
    }, 300);
  }

  // ── Public API ─────────────────────────────────────────────
  return {
    detectCustomerLocation,
    initOrderTrackingMap,
    startDeliveryBoyTracking,
    stopDeliveryBoyTracking,
    showAddressMap,
    invalidateAllMaps,
    loadLeaflet
  };

})();
