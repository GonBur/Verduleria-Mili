import { STORE_CONFIG } from './config.js';
import { CATEGORIES, PRODUCTS } from './products.js';
import { CartStore, formatCurrency, buildWhatsAppOrderText, buildWhatsAppUrl } from './cart.js';
import { renderCategoryPills, renderProductsGrid, renderCartItems, showToast } from './ui.js';

const state = { category: 'todos', search: '', sort: 'featured' };
const cart = new CartStore();

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const mCat = state.category === 'todos' || p.categoria === state.category || (state.category === 'mayor' && (p.id === 'papa' || p.id.startsWith('camote-') || p.id === 'yuca' || p.id === 'cebolla'));
    const mQ = !q || p.nombre.toLowerCase().includes(q) || p.descripcion.toLowerCase().includes(q) || p.categoriaNombre.toLowerCase().includes(q);
    return mCat && mQ;
  });
  const sorted = [...filtered];
  if (state.sort === 'price-asc') sorted.sort((a, b) => a.opciones[0].precio - b.opciones[0].precio);
  else if (state.sort === 'price-desc') sorted.sort((a, b) => b.opciones[0].precio - a.opciones[0].precio);
  else if (state.sort === 'name-asc') sorted.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  else sorted.sort((a, b) => a.destacado - b.destacado);
  return sorted;
}

function refreshCatalog() {
  const pillsContainer = document.getElementById('category-pills-container');
  const gridContainer = document.getElementById('products-grid');
  const countLabel = document.getElementById('catalog-results-count');
  renderCategoryPills(pillsContainer, CATEGORIES, state.category, (catId) => {
    state.category = catId;
    refreshCatalog();
  });
  const items = getFilteredProducts();
  if (countLabel) countLabel.textContent = `${items.length} producto${items.length === 1 ? '' : 's'} disponible${items.length === 1 ? '' : 's'}`;
  
function flyToCart(sourceEl) {
  const targetBtn = document.querySelector('.btn-cart-trigger');
  if (!sourceEl || !targetBtn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sRect = sourceEl.getBoundingClientRect();
  const tRect = targetBtn.getBoundingClientRect();
  const dot = document.createElement('div');
  dot.className = 'fly-to-cart-dot';
  const startX = sRect.left + sRect.width / 2 - 9;
  const startY = sRect.top + sRect.height / 2 - 9;
  const endX = tRect.left + tRect.width / 2 - 9;
  const endY = tRect.top + tRect.height / 2 - 9;
  dot.style.left = `${startX}px`;
  dot.style.top = `${startY}px`;
  document.body.appendChild(dot);
  requestAnimationFrame(() => {
    dot.style.transform = `translate(${endX - startX}px, ${endY - startY}px) scale(0.35)`;
    dot.style.opacity = '0.25';
  });
  targetBtn.classList.add('is-bumping');
  setTimeout(() => {
    dot.remove();
    targetBtn.classList.remove('is-bumping');
  }, 640);
}

  renderProductsGrid(gridContainer, items, (prod, opt, btn) => {
    flyToCart(btn);
    cart.addItem(prod, opt);
    document.querySelectorAll('.cart-badge-count').forEach((b) => {
      b.classList.remove('is-popping');
      void b.offsetWidth;
      b.classList.add('is-popping');
    });
    showToast(`Agregado: ${prod.nombre} (${opt.etiqueta})`);
  });
}

function initStoreData() {
  document.querySelectorAll('[data-config="telefono"]').forEach((el) => { el.textContent = STORE_CONFIG.telefonoVisible; });
  document.querySelectorAll('[data-config="direccion"]').forEach((el) => { el.textContent = STORE_CONFIG.direccion; });
  document.querySelectorAll('[data-config="horario"]').forEach((el) => { el.textContent = STORE_CONFIG.horarioAtencion; });
  const directWaUrl = buildWhatsAppUrl(`Hola ${STORE_CONFIG.nombreComercial}, quisiera consultar precios por mayor y menor.`);
  document.querySelectorAll('[data-whatsapp-direct]').forEach((a) => {
    a.href = directWaUrl; a.target = '_blank'; a.rel = 'noopener noreferrer';
  });
}

function initCartDrawer() {
  const zoneSelect = document.getElementById('checkout-zone');
  const paymentSelect = document.getElementById('checkout-payment');
  const addressGroup = document.getElementById('checkout-address-group');
  STORE_CONFIG.zonasReparto.forEach((z) => {
    const opt = document.createElement('option');
    opt.value = z.id;
    opt.textContent = `${z.nombre} (${z.costo === 0 ? 'Sin costo' : formatCurrency(z.costo)})`;
    zoneSelect.appendChild(opt);
  });
  STORE_CONFIG.metodosPago.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = m; opt.textContent = m;
    paymentSelect.appendChild(opt);
  });
  const getSelectedZone = () => STORE_CONFIG.zonasReparto.find((z) => z.id === zoneSelect.value) || STORE_CONFIG.zonasReparto[0];
  const updateTotals = () => {
    const sub = cart.getSubtotal();
    const z = getSelectedZone();
    const ship = Number(z.costo || 0);
    addressGroup.classList.toggle('d-none', z.id === 'retiro');
    document.getElementById('cart-subtotal').textContent = formatCurrency(sub);
    document.getElementById('cart-shipping').textContent = ship === 0 ? 'Sin costo' : formatCurrency(ship);
    document.getElementById('cart-total').textContent = formatCurrency(sub + ship);
  };
  zoneSelect.addEventListener('change', updateTotals);
  cart.subscribe((items) => {
    document.querySelectorAll('.cart-badge-count').forEach((b) => { b.textContent = String(cart.getTotalUnits()); });
    renderCartItems(
      document.getElementById('cart-items-container'),
      document.getElementById('cart-empty-state'),
      document.getElementById('cart-checkout-box'),
      items,
      { onUpdateQty: (k, d) => cart.updateQty(k, d), onRemove: (k) => cart.removeItem(k) }
    );
    updateTotals();
  });
  document.getElementById('btn-clear-cart').addEventListener('click', () => { cart.clear(); showToast('Pedido vaciado'); });

  const buildOrderData = () => {
    const name = document.getElementById('checkout-name').value.trim();
    const zone = getSelectedZone();
    const address = document.getElementById('checkout-address').value.trim();
    const feedback = document.getElementById('checkout-feedback');
    if (!name) {
      feedback.className = 'alert alert-warning py-2 px-3 small mt-2 mb-0';
      feedback.textContent = 'Por favor ingresa tu nombre.';
      return null;
    }
    if (zone.id !== 'retiro' && !address) {
      feedback.className = 'alert alert-warning py-2 px-3 small mt-2 mb-0';
      feedback.textContent = 'Ingresa tu dirección en Sullana.';
      return null;
    }
    feedback.className = 'd-none';
    return buildWhatsAppOrderText({
      items: cart.items, customerName: name, zone, address,
      paymentMethod: paymentSelect.value,
      notes: document.getElementById('checkout-notes').value,
      subtotal: cart.getSubtotal()
    });
  };
  document.getElementById('btn-send-whatsapp').addEventListener('click', () => {
    const text = buildOrderData();
    if (text) window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  });
  document.getElementById('btn-copy-order').addEventListener('click', async () => {
    const text = buildOrderData();
    if (!text) return;
    try { await navigator.clipboard.writeText(text); showToast('Resumen copiado al portapapeles'); }
    catch { showToast('No se pudo copiar'); }
  });
}

function initContactForm() {
  const form = document.getElementById('mily-contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (form.querySelector('[name="website_url"]').value.trim()) return;
    if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
    const name = document.getElementById('contact-name').value.trim();
    const phone = document.getElementById('contact-phone').value.trim();
    const topic = document.getElementById('contact-topic').value;
    const message = document.getElementById('contact-message').value.trim();
    const waText = `Hola *${STORE_CONFIG.nombreComercial}*, soy *${name}* (${phone}).\n*Modalidad:* ${topic}\n*Mensaje:* ${message}`;
    window.open(buildWhatsAppUrl(waText), '_blank', 'noopener,noreferrer');
    const status = document.getElementById('contact-form-status');
    status.className = 'alert alert-success mt-3 mb-0 small';
    status.textContent = 'Abriendo WhatsApp con tu consulta...';
  });
}


function initVisualAnimations() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const targets = document.querySelectorAll('.scroll-reveal');
  if (!targets.length) return;
  if ('IntersectionObserver' in window) {
    document.body.classList.add('has-scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    targets.forEach((el) => observer.observe(el));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initVisualAnimations();
  initStoreData();
  refreshCatalog();
  initCartDrawer();
  initContactForm();
  document.getElementById('catalog-search').addEventListener('input', (e) => { state.search = e.target.value; refreshCatalog(); });
  document.getElementById('catalog-sort').addEventListener('change', (e) => { state.sort = e.target.value; refreshCatalog(); });
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => header?.classList.toggle('is-scrolled', window.scrollY > 18), { passive: true });
  document.querySelectorAll('#navbarMily .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      const col = document.getElementById('navbarMily');
      if (col?.classList.contains('show') && window.bootstrap) window.bootstrap.Collapse.getOrCreateInstance(col).hide();
    });
  });
  if (window.AOS) window.AOS.init({ duration: 600, once: true, offset: 40 });
});
