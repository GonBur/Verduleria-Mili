/* Bundled App Script - Enhanced Animations */
(function () {
'use strict';

const STORE_CONFIG = {
  nombreComercial: 'Verdulería Jiménez',
  eslogan: 'Verduras, tubérculos y hierbas frescas por mayor y menor en Sullana',
  monedaSimbolo: 'S/ ',
  monedaCodigo: 'PEN',
  decimales: 2,
  whatsappNumero: '51954238962',
  telefonoVisible: '+51 954 238 962',
  emailContacto: 'pedidos@verduleria-jimenez.pe',
  direccion: '4829+RH4, Av. Sánchez Cerro N° 100, Mz. A2 Sub Lt. A - Aa.Hh. Santa Teresita, Buenos Aires 250, Sullana 20102',
  horarioAtencion: 'Lunes a Domingo · Atención continua en Sullana',
  zonasReparto: [
    { id: 'retiro', nombre: 'Retiro en puesto Verdulería Jiménez (Santa Teresita, Sullana)', costo: 0 },
    { id: 'sullana-cercana', nombre: 'Reparto cercano en Sullana (Buenos Aires / Santa Teresita)', costo: 3.00 },
    { id: 'sullana-amplia', nombre: 'Reparto en otros sectores de Sullana', costo: 5.00 }
  ],
  metodosPago: [
    'Efectivo contra entrega / en puesto',
    'Yape / Plin',
    'Transferencia bancaria'
  ]
};

const CATEGORIES = [
  { id: 'todos', label: 'Todos los productos' },
  { id: 'mayor', label: 'Por Mayor y Sacos' },
  { id: 'tuberculos', label: 'Papas, Camotes y Yuca' },
  { id: 'verduras', label: 'Verduras y Hortalizas' },
  { id: 'zapallos', label: 'Zapallos y Choclos' },
  { id: 'hierbas', label: 'Hierbas y Atados' }
];

const PRODUCTS = [
  {
    id: 'papa', nombre: 'Papa (Kilos, Arroba y Sacos)', categoria: 'tuberculos', categoriaNombre: 'Papas, Camotes y Yuca',
    descripcion: 'Papa fresca por menor (S/ 4.00 el kilo), por arroba (S/ 40.00) y por mayor en saco completo (S/ 160.00) para hogares, restaurantes y negocios.',
    imagen: 'assets/img/productos/papa.jpg', alt: 'Papa fresca por kilo, arroba y saco en Verdulería Jiménez Sullana',
    etiqueta: 'S/ 4.00 / kg · Arroba S/ 40 · Saco S/ 160', etiquetaTipo: 'temporada', destacado: 1,
    opciones: [
      { id: '1kg', etiqueta: '1 kg (Menor) - S/ 4.00', precio: 4.00 },
      { id: '5kg', etiqueta: '5 kg - S/ 20.00', precio: 20.00 },
      { id: 'arroba', etiqueta: '1 Arroba - S/ 40.00', precio: 40.00 },
      { id: 'saco', etiqueta: '1 Saco (Mayor) - S/ 160.00', precio: 160.00 }
    ]
  },
  {
    id: 'tomate', nombre: 'Tomate (Kilos y Caja)', categoria: 'verduras', categoriaNombre: 'Verduras y Hortalizas',
    descripcion: 'Tomate fresco por kilo (S/ 3.00/kg) y venta al por mayor por caja completa (S/ 55.00) para cocinas, restaurantes y comercios.',
    imagen: 'assets/img/productos/tomate.jpg', alt: 'Tomate fresco por kilo y por caja en Verdulería Jiménez',
    etiqueta: 'S/ 3.00 / kg · Caja S/ 55', etiquetaTipo: 'temporada', destacado: 2,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 3.00', precio: 3.00 },
      { id: '500g', etiqueta: '500 g - S/ 1.50', precio: 1.50 },
      { id: 'caja', etiqueta: '1 Caja (Mayor) - S/ 55.00', precio: 55.00 }
    ]
  },
  {
    id: 'camote-blanco', nombre: 'Camote Blanco (Kilos y Arroba)', categoria: 'tuberculos', categoriaNombre: 'Papas, Camotes y Yuca',
    descripcion: 'Camote blanco fresco a S/ 2.50/kg, promoción desde 3 kg a S/ 6.00 (S/ 2.00/kg) y por mayor la arroba a S/ 24.00.',
    imagen: 'assets/img/productos/camote-blanco.jpg', alt: 'Camote blanco fresco por kilo, promoción 3 kg y arroba',
    etiqueta: '3 kg S/ 6 · Arroba S/ 24', etiquetaTipo: 'oferta', destacado: 3,
    opciones: [
      { id: '1kg', etiqueta: '1 kg (Menor) - S/ 2.50', precio: 2.50 },
      { id: '3kg-promo', etiqueta: '3 kg (Promo desde 3 kg) - S/ 6.00', precio: 6.00 },
      { id: 'arroba', etiqueta: '1 Arroba (Mayor) - S/ 24.00', precio: 24.00 }
    ]
  },
  {
    id: 'camote-morado', nombre: 'Camote Morado (Kilos y Arroba)', categoria: 'tuberculos', categoriaNombre: 'Papas, Camotes y Yuca',
    descripcion: 'Camote morado fresco a S/ 2.50 el kilo y venta por mayor la arroba a S/ 28.00.',
    imagen: 'assets/img/productos/camote-morado.jpg', alt: 'Camote morado fresco por kilo y arroba',
    etiqueta: 'S/ 2.50 / kg · Arroba S/ 28', etiquetaTipo: 'temporada', destacado: 4,
    opciones: [
      { id: '1kg', etiqueta: '1 kg (Menor) - S/ 2.50', precio: 2.50 },
      { id: '5kg', etiqueta: '5 kg - S/ 12.50', precio: 12.50 },
      { id: 'arroba', etiqueta: '1 Arroba (Mayor) - S/ 28.00', precio: 28.00 }
    ]
  },
  {
    id: 'camote-amarillo', nombre: 'Camote Amarillo (Kilos y Arroba)', categoria: 'tuberculos', categoriaNombre: 'Papas, Camotes y Yuca',
    descripcion: 'Camote amarillo dulce a S/ 2.00 el kilo y venta por mayor la arroba a S/ 24.00 para cevicherías y negocios.',
    imagen: 'assets/img/productos/camote-amarillo.jpg', alt: 'Camote amarillo fresco por kilo y arroba',
    etiqueta: 'S/ 2.00 / kg · Arroba S/ 24', etiquetaTipo: 'temporada', destacado: 5,
    opciones: [
      { id: '1kg', etiqueta: '1 kg (Menor) - S/ 2.00', precio: 2.00 },
      { id: '5kg', etiqueta: '5 kg - S/ 10.00', precio: 10.00 },
      { id: 'arroba', etiqueta: '1 Arroba (Mayor) - S/ 24.00', precio: 24.00 }
    ]
  },
  {
    id: 'sacos-mayor-mix', nombre: 'Por Mayor: Sacos, Arrobas, Cajas y Docenas', categoria: 'mayor', categoriaNombre: 'Por Mayor y Sacos',
    descripcion: 'Abastecimiento al por mayor: saco de papa (S/ 160.00), arroba de papa (S/ 40.00), caja de tomate (S/ 55.00), arroba de camote blanco/amarillo (S/ 24.00), camote morado (S/ 28.00) y docenas de pimiento y pepinillo.',
    imagen: 'assets/img/productos/sacos-mayor.jpg', alt: 'Sacos, arrobas, cajas y docenas al por mayor en Verdulería Jiménez',
    etiqueta: 'Venta por Mayor', etiquetaTipo: 'canasta', destacado: 6,
    opciones: [
      { id: 'saco-papa', etiqueta: 'Saco de Papa (Mayor) - S/ 160.00', precio: 160.00 },
      { id: 'arroba-papa', etiqueta: 'Arroba de Papa - S/ 40.00', precio: 40.00 },
      { id: 'caja-tomate', etiqueta: 'Caja de Tomate - S/ 55.00', precio: 55.00 },
      { id: 'arroba-camote-blanco', etiqueta: 'Arroba Camote Blanco - S/ 24.00', precio: 24.00 },
      { id: 'arroba-camote-morado', etiqueta: 'Arroba Camote Morado - S/ 28.00', precio: 28.00 },
      { id: 'arroba-camote-amarillo', etiqueta: 'Arroba Camote Amarillo - S/ 24.00', precio: 24.00 },
      { id: 'docena-pimiento', etiqueta: 'Docena Pimiento (Mayor) - S/ 6.00', precio: 6.00 },
      { id: 'docena-pepinillo', etiqueta: 'Docena Pepinillo (Mayor) - S/ 12.00', precio: 12.00 }
    ]
  },
  {
    id: 'cebolla', nombre: 'Cebolla (según tamaño)', categoria: 'verduras', categoriaNombre: 'Verduras y Hortalizas',
    descripcion: 'Cebolla fresca por kilo y por mayor. El precio varía según tamaño: Grande S/ 4.00, Mediana S/ 3.00 y Chica S/ 2.00.',
    imagen: 'assets/img/productos/cebolla.jpg', alt: 'Cebolla fresca en tamaños grande, mediana y chica',
    etiqueta: 'Varía tamaño', etiquetaTipo: 'canasta', destacado: 7,
    opciones: [
      { id: 'grande-1kg', etiqueta: 'Grande (1 kg) - S/ 4.00', precio: 4.00 },
      { id: 'mediana-1kg', etiqueta: 'Mediana (1 kg) - S/ 3.00', precio: 3.00 },
      { id: 'chica-1kg', etiqueta: 'Chica (1 kg) - S/ 2.00', precio: 2.00 }
    ]
  },
  {
    id: 'pepinillo', nombre: 'Pepinillo (Kilos y Docena Mayor)', categoria: 'verduras', categoriaNombre: 'Verduras y Hortalizas',
    descripcion: 'Pepinillo fresco y crocante a S/ 1.00 el kilo por menor, y precio mayorista por docena.',
    imagen: 'assets/img/productos/pepinillo.jpg', alt: 'Pepinillo fresco por kilo y docena por mayor',
    etiqueta: 'S/ 1.00 / kg · Docena Mayor', etiquetaTipo: 'oferta', destacado: 8,
    opciones: [
      { id: '1kg', etiqueta: '1 kg (Menor) - S/ 1.00', precio: 1.00 },
      { id: '5kg', etiqueta: '5 kg - S/ 5.00', precio: 5.00 },
      { id: '12un-mayor', etiqueta: '1 Docena (Precio Mayorista) - S/ 12.00', precio: 12.00 }
    ]
  },
  {
    id: 'pimiento', nombre: 'Pimiento (Unidad y Docena Mayor)', categoria: 'verduras', categoriaNombre: 'Verduras y Hortalizas',
    descripcion: 'Pimiento fresco para saltados y guisos. Venta por menor a S/ 0.50 la unidad y precio mayorista por docena.',
    imagen: 'assets/img/productos/pimiento.jpg', alt: 'Pimiento fresco por unidad y docena por mayor',
    etiqueta: 'S/ 0.50 / un. · Docena Mayor', etiquetaTipo: 'oferta', destacado: 9,
    opciones: [
      { id: '1un', etiqueta: '1 unidad (S/ 0.50)', precio: 0.50 },
      { id: '4un', etiqueta: '4 unidades (S/ 2.00)', precio: 2.00 },
      { id: '12un-mayor', etiqueta: '1 Docena (Precio Mayorista) - S/ 6.00', precio: 6.00 }
    ]
  },
  {
    id: 'choclo', nombre: 'Choclo (Cuartilla y Unidad)', categoria: 'zapallos', categoriaNombre: 'Zapallos y Choclos',
    descripcion: 'Choclo tierno seleccionado. Venta al por mayor por cuartilla (25 unidades) a S/ 50.00 y por menor por unidad a S/ 2.00.',
    imagen: 'assets/img/productos/choclo.jpg', alt: 'Choclo fresco por cuartilla de 25 unidades y por unidad',
    etiqueta: 'Cuartilla (25 un.) S/ 50 · Un. S/ 2', etiquetaTipo: 'temporada', destacado: 10,
    opciones: [
      { id: 'cuartilla', etiqueta: '1 Cuartilla (25 unidades) - S/ 50.00', precio: 50.00 },
      { id: '1un', etiqueta: '1 unidad (Menor) - S/ 2.00', precio: 2.00 },
      { id: '12un', etiqueta: 'Docena (12 unidades) - S/ 24.00', precio: 24.00 }
    ]
  },
  {
    id: 'maiz-morado', nombre: 'Maíz Morado', categoria: 'zapallos', categoriaNombre: 'Zapallos y Choclos',
    descripcion: 'Maíz morado por kilo a S/ 8.00 para chicha morada y mazamorra.',
    imagen: 'assets/img/productos/maiz-morado.jpg', alt: 'Maíz morado por kilo',
    etiqueta: 'S/ 8.00 / kg', etiquetaTipo: 'temporada', destacado: 11,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 8.00', precio: 8.00 },
      { id: '500g', etiqueta: '500 g - S/ 4.00', precio: 4.00 }
    ]
  },
  {
    id: 'ajos', nombre: 'Ajos', categoria: 'verduras', categoriaNombre: 'Verduras y Hortalizas',
    descripcion: 'Ajos frescos por kilo a S/ 10.00, firmes y aromáticos.',
    imagen: 'assets/img/productos/ajos.jpg', alt: 'Ajos frescos por kilo',
    etiqueta: 'S/ 10.00 / kg', etiquetaTipo: 'temporada', destacado: 12,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 10.00', precio: 10.00 },
      { id: '500g', etiqueta: '500 g - S/ 5.00', precio: 5.00 },
      { id: '250g', etiqueta: '250 g (1/4 kg) - S/ 2.50', precio: 2.50 }
    ]
  },
  {
    id: 'zapallo', nombre: 'Zapallo', categoria: 'zapallos', categoriaNombre: 'Zapallos y Choclos',
    descripcion: 'Zapallo fresco por kilo a S/ 4.00, ideal para locros y sopas.',
    imagen: 'assets/img/productos/zapallo.jpg', alt: 'Zapallo fresco por kilo',
    etiqueta: 'S/ 4.00 / kg', etiquetaTipo: 'temporada', destacado: 13,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 4.00', precio: 4.00 },
      { id: '500g', etiqueta: '500 g - S/ 2.00', precio: 2.00 }
    ]
  },
  {
    id: 'macre', nombre: 'Macre', categoria: 'zapallos', categoriaNombre: 'Zapallos y Choclos',
    descripcion: 'Macre fresco por kilo a S/ 3.50, rendidor y sabroso para caldos y guisos.',
    imagen: 'assets/img/productos/macre.jpg', alt: 'Macre fresco por kilo',
    etiqueta: 'S/ 3.50 / kg', etiquetaTipo: 'temporada', destacado: 14,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 3.50', precio: 3.50 },
      { id: '500g', etiqueta: '500 g - S/ 1.75', precio: 1.75 }
    ]
  },
  {
    id: 'yuca', nombre: 'Yuca', categoria: 'tuberculos', categoriaNombre: 'Papas, Camotes y Yuca',
    descripcion: 'Yuca fresca por kilo a S/ 3.00, suave para sancochar o freír.',
    imagen: 'assets/img/productos/yuca.jpg', alt: 'Yuca fresca por kilo',
    etiqueta: 'S/ 3.00 / kg', etiquetaTipo: 'temporada', destacado: 15,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 3.00', precio: 3.00 },
      { id: '500g', etiqueta: '500 g - S/ 1.50', precio: 1.50 },
      { id: '5kg', etiqueta: '5 kg - S/ 15.00', precio: 15.00 }
    ]
  },
  {
    id: 'apio-poro', nombre: 'Apio y Poro', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Apio y poro frescos seleccionados para sopas, caldos y fondos.',
    imagen: 'assets/img/productos/apio-poro.jpg', alt: 'Apio y poro frescos',
    etiqueta: 'Hierbas frescas', etiquetaTipo: 'temporada', destacado: 16,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 2.00 },
      { id: '1kg', etiqueta: '1 kg', precio: 3.50 }
    ]
  },
  {
    id: 'culantro', nombre: 'Culantro', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Culantro fresco y aromático para seco, aguadito y aderezos.',
    imagen: 'assets/img/productos/culantro.jpg', alt: 'Culantro fresco',
    etiqueta: 'Hierba fresca', etiquetaTipo: 'temporada', destacado: 17,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 1.00 },
      { id: '1kg', etiqueta: '1 kg', precio: 5.00 }
    ]
  },
  {
    id: 'cebolla-china', nombre: 'Cebolla China', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Cebolla china fresca para saltados, chaufa y sopas.',
    imagen: 'assets/img/productos/cebolla-china.jpg', alt: 'Cebolla china fresca',
    etiqueta: 'Hierba fresca', etiquetaTipo: 'temporada', destacado: 18,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 1.00 },
      { id: '1kg', etiqueta: '1 kg', precio: 4.50 }
    ]
  },
  {
    id: 'hierba-buena', nombre: 'Hierba Buena', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Hierba buena fresca para infusiones, caldos y cocina tradicional.',
    imagen: 'assets/img/productos/hierba-buena.jpg', alt: 'Hierba buena fresca',
    etiqueta: 'Hierba fresca', etiquetaTipo: 'temporada', destacado: 19,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 1.00 },
      { id: '1kg', etiqueta: '1 kg', precio: 5.00 }
    ]
  },
  {
    id: 'espinaca', nombre: 'Espinaca', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Espinaca fresca de hoja verde para guisos, tortillas y ensaladas.',
    imagen: 'assets/img/productos/espinaca.jpg', alt: 'Espinaca fresca',
    etiqueta: 'Hoja verde', etiquetaTipo: 'temporada', destacado: 20,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 2.00 },
      { id: '1kg', etiqueta: '1 kg', precio: 4.50 }
    ]
  },
  {
    id: 'albahaca', nombre: 'Albahaca', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Albahaca fresca aromática para salsas, pastas y preparaciones caseras.',
    imagen: 'assets/img/productos/albahaca.jpg', alt: 'Albahaca fresca',
    etiqueta: 'Hierba fresca', etiquetaTipo: 'temporada', destacado: 21,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 1.50 },
      { id: '1kg', etiqueta: '1 kg', precio: 6.00 }
    ]
  },
  {
    id: 'huacatay', nombre: 'Huacatay', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Huacatay fresco tradicional para ocopa, aderezos y platos típicos.',
    imagen: 'assets/img/productos/huacatay.jpg', alt: 'Huacatay fresco',
    etiqueta: 'Hierba fresca', etiquetaTipo: 'temporada', destacado: 22,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 1.50 },
      { id: '1kg', etiqueta: '1 kg', precio: 6.00 }
    ]
  }
];

const STORAGE_KEY = 'mily_verduleria_sullana_cart_v1';

function formatCurrency(amount) {
  return `${STORE_CONFIG.monedaSimbolo}${Number(amount || 0).toFixed(STORE_CONFIG.decimales)}`;
}

class CartStore {
  constructor() {
    this.items = this.load();
    this.listeners = [];
  }
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return Array.isArray(JSON.parse(raw)) ? JSON.parse(raw) : [];
    } catch { return []; }
  }
  save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items)); } catch {}
    this.listeners.forEach((fn) => fn(this.items));
  }
  subscribe(fn) {
    this.listeners.push(fn);
    fn(this.items);
  }
  addItem(product, option) {
    const key = `${product.id}__${option.id}`;
    const existing = this.items.find((i) => i.key === key);
    if (existing) existing.qty += 1;
    else {
      this.items.push({
        key, productId: product.id, nombre: product.nombre,
        opcionEtiqueta: option.etiqueta, precio: Number(option.precio),
        imagen: product.imagen, qty: 1
      });
    }
    this.save();
  }
  updateQty(key, delta) {
    const idx = this.items.findIndex((i) => i.key === key);
    if (idx === -1) return;
    this.items[idx].qty += delta;
    if (this.items[idx].qty <= 0) this.items.splice(idx, 1);
    this.save();
  }
  removeItem(key) {
    this.items = this.items.filter((i) => i.key !== key);
    this.save();
  }
  clear() {
    this.items = [];
    this.save();
  }
  getTotalUnits() { return this.items.reduce((acc, i) => acc + i.qty, 0); }
  getSubtotal() { return this.items.reduce((acc, i) => acc + i.precio * i.qty, 0); }
}

function buildWhatsAppOrderText({ items, customerName, zone, address, paymentMethod, notes, subtotal }) {
  const shippingCost = Number(zone?.costo || 0);
  const total = subtotal + shippingCost;
  const lines = [
    `Hola *${STORE_CONFIG.nombreComercial}*, quiero realizar el siguiente pedido (por mayor/menor):`,
    ``,
    `*Cliente:* ${customerName}`,
    `*Modalidad:* ${zone?.nombre || 'Retiro en puesto'}`
  ];
  if (zone && zone.id !== 'retiro' && address) lines.push(`*Dirección en Sullana:* ${address}`);
  lines.push(`*Pago:* ${paymentMethod}`, ``, `*Detalle:*`);
  items.forEach((item) => {
    lines.push(`• ${item.qty} x ${item.nombre} (${item.opcionEtiqueta}) — ${formatCurrency(item.precio * item.qty)}`);
  });
  lines.push(
    ``,
    `*Subtotal:* ${formatCurrency(subtotal)}`,
    `*Envío:* ${shippingCost === 0 ? 'Sin costo' : formatCurrency(shippingCost)}`,
    `*Total estimado:* ${formatCurrency(total)}`
  );
  if (notes && notes.trim()) lines.push(``, `*Notas:* ${notes.trim()}`);
  return lines.join('\n');
}

function buildWhatsAppUrl(text) {
  return `https://wa.me/${STORE_CONFIG.whatsappNumero}?text=${encodeURIComponent(text)}`;
}


function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = String(str ?? '');
  return div.innerHTML;
}

function showToast(message) {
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

function renderCategoryPills(container, categories, activeCategory, onSelect) {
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

function renderProductsGrid(container, products, onAddToCart) {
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

function renderCartItems(container, emptyStateEl, checkoutBoxEl, items, handlers) {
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

})();
