import { STORE_CONFIG } from './config.js';
const STORAGE_KEY = 'mily_verduleria_sullana_cart_v1';

export function formatCurrency(amount) {
  return `${STORE_CONFIG.monedaSimbolo}${Number(amount || 0).toFixed(STORE_CONFIG.decimales)}`;
}

export class CartStore {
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

export function buildWhatsAppOrderText({ items, customerName, zone, address, paymentMethod, notes, subtotal }) {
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

export function buildWhatsAppUrl(text) {
  return `https://wa.me/${STORE_CONFIG.whatsappNumero}?text=${encodeURIComponent(text)}`;
}
