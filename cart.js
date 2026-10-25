/* Shopping cart rules with no DOM code, so they can be unit tested. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Cart = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** A cart is a plain object: { [productId]: quantity }. */
  function add(cart, id, quantity = 1) {
    const next = { ...cart, [id]: (cart[id] || 0) + quantity };
    if (next[id] <= 0) delete next[id];
    return next;
  }

  function remove(cart, id) {
    const next = { ...cart };
    delete next[id];
    return next;
  }

  /** Cart rows with product details, skipping ids that are no longer in the catalogue. */
  function lines(cart, products) {
    return Object.entries(cart)
      .map(([id, quantity]) => {
        const product = products.find((p) => String(p.id) === id);
        return product && { product, quantity, subtotal: product.price * quantity };
      })
      .filter(Boolean);
  }

  const total = (cart, products) => lines(cart, products).reduce((sum, l) => sum + l.subtotal, 0);
  const count = (cart) => Object.values(cart).reduce((sum, q) => sum + q, 0);

  /** Reads a saved cart, ignoring anything malformed. */
  function parse(json) {
    try {
      const data = JSON.parse(json);
      if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
      return Object.fromEntries(
        Object.entries(data).filter(([, q]) => Number.isInteger(q) && q > 0 && q < 1000),
      );
    } catch {
      return {};
    }
  }

  const money = (n) => `$${n.toFixed(2)}`;

  return { add, remove, lines, total, count, parse, money };
});
