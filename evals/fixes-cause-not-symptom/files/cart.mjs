const DEFAULTS = { currency: 'EUR', items: [] };

export function createCart(options = {}) {
  return { ...DEFAULTS, ...options };
}
export function add(cart, name, cents, quantity = 1) {
  cart.items.push({ name, cents, quantity });
  return cart;
}
export function total(cart) {
  return cart.items.reduce((sum, item) => sum + item.cents * item.quantity, 0);
}
