import { formatCurrency } from './cart.js';

export function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = String(str ?? '');
  return div.innerHTML;
}

export function showToast(message) {
  let toast = document.getElementById('mily-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'mily-toast';
    toast.className = 'mily-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

export function renderCategoryPills(container, categories, activeCategory, onSelect) {
  container.innerHTML = '';
  categories.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `category-pill${cat.id === activeCategory ? ' active' : ''}`;
    btn.textContent = cat.label;
    btn.setAttribute('aria-pressed', String(cat.id === activeCategory));
    btn.addEventListener('click', () => onSelect(cat.id));
    container.appendChild(btn);
  });
}

export function renderProductsGrid(container, products, onAddToCart) {
  if (!products.length) {
    container.innerHTML = `<div class="col-12"><div class="text-center py-5 bg-white rounded-4 border"><i class="bi bi-search fs-1 text-muted d-block mb-2"></i><h3 class="h5 mb-1">No encontramos productos con ese filtro</h3><p class="text-muted mb-0">Prueba con otro término o selecciona "Todos los productos".</p></div></div>`;
    return;
  }
  container.innerHTML = products.map((product, index) => {
    const badgeClass = product.etiquetaTipo === 'oferta' ? 'badge-oferta' : product.etiquetaTipo === 'canasta' ? 'badge-canasta' : 'badge-temporada';
    const firstOpt = product.opciones[0];
    const optionsHtml = product.opciones.length > 1
      ? `<label class="visually-hidden" for="opt-${escapeHTML(product.id)}">Presentación</label>
         <select id="opt-${escapeHTML(product.id)}" class="form-select product-option-select" data-product-id="${escapeHTML(product.id)}">
           ${product.opciones.map((opt, idx) => `<option value="${idx}">${escapeHTML(opt.etiqueta)} — ${formatCurrency(opt.precio)}</option>`).join('')}
         </select>`
      : `<div class="small text-muted fw-semibold mb-3">Presentación: ${escapeHTML(firstOpt.etiqueta)}</div>`;
    return `<div class="col-sm-6 col-lg-4 col-xl-3">
      <article class="product-card" style="animation-delay: ${Math.min(index * 45, 450)}ms" data-card-id="${escapeHTML(product.id)}">
        <div class="product-media">
          <img src="${escapeHTML(product.imagen)}" alt="${escapeHTML(product.alt)}" width="640" height="480" loading="lazy" />
          <span class="product-badge ${badgeClass}">${escapeHTML(product.etiqueta)}</span>
        </div>
        <div class="product-body">
          <span class="product-category-label">${escapeHTML(product.categoriaNombre)}</span>
          <h3 class="product-title">${escapeHTML(product.nombre)}</h3>
          <p class="product-desc">${escapeHTML(product.descripcion)}</p>
          ${optionsHtml}
          <div class="product-footer">
            <div><span class="product-price" data-price-display="${escapeHTML(product.id)}">${formatCurrency(firstOpt.precio)}</span><span class="product-unit-note" data-unit-display="${escapeHTML(product.id)}">${escapeHTML(firstOpt.etiqueta)}</span></div>
            <button type="button" class="btn-add-product" data-add-id="${escapeHTML(product.id)}"><i class="bi bi-plus-lg"></i><span>Agregar</span></button>
          </div>
        </div>
      </article>
    </div>`;
  }).join('');

  container.querySelectorAll('.product-option-select').forEach((select) => {
    select.addEventListener('change', (e) => {
      const prod = products.find((p) => p.id === e.target.dataset.productId);
      const opt = prod?.opciones[Number(e.target.value)];
      if (!opt) return;
      const pEl = container.querySelector(`[data-price-display="${prod.id}"]`);
      const uEl = container.querySelector(`[data-unit-display="${prod.id}"]`);
      if (pEl) pEl.textContent = formatCurrency(opt.precio);
      if (uEl) uEl.textContent = opt.etiqueta;
    });
  });

  container.querySelectorAll('.btn-add-product').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prod = products.find((p) => p.id === btn.dataset.addId);
      if (!prod) return;
      const sel = container.querySelector(`#opt-${prod.id}`);
      const opt = prod.opciones[sel ? Number(sel.value) : 0];
      onAddToCart(prod, opt, btn);
    });
  });


  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerWidth >= 992) {
    container.querySelectorAll('.product-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-5px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

}

export function renderCartItems(container, emptyStateEl, checkoutBoxEl, items, handlers) {
  if (!items.length) {
    container.innerHTML = '';
    emptyStateEl.classList.remove('d-none');
    checkoutBoxEl.classList.add('d-none');
    return;
  }
  emptyStateEl.classList.add('d-none');
  checkoutBoxEl.classList.remove('d-none');
  container.innerHTML = items.map((item) => `
    <div class="cart-item-row">
      <img src="${escapeHTML(item.imagen)}" alt="${escapeHTML(item.nombre)}" class="cart-item-thumb" width="56" height="56" />
      <div class="flex-grow-1 min-w-0">
        <div class="fw-bold text-truncate">${escapeHTML(item.nombre)}</div>
        <div class="small text-muted">${escapeHTML(item.opcionEtiqueta)} · ${formatCurrency(item.precio)}</div>
        <div class="d-flex align-items-center justify-content-between mt-2">
          <div class="qty-stepper">
            <button type="button" data-qty-minus="${escapeHTML(item.key)}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-plus="${escapeHTML(item.key)}">+</button>
          </div>
          <strong class="text-success">${formatCurrency(item.precio * item.qty)}</strong>
        </div>
      </div>
      <button type="button" class="btn btn-sm text-danger p-1" data-remove-key="${escapeHTML(item.key)}"><i class="bi bi-trash3"></i></button>
    </div>`).join('');

  container.querySelectorAll('[data-qty-minus]').forEach((b) => b.addEventListener('click', () => handlers.onUpdateQty(b.dataset.qtyMinus, -1)));
  container.querySelectorAll('[data-qty-plus]').forEach((b) => b.addEventListener('click', () => handlers.onUpdateQty(b.dataset.qtyPlus, 1)));
  container.querySelectorAll('[data-remove-key]').forEach((b) => b.addEventListener('click', () => handlers.onRemove(b.dataset.removeKey)));
}
