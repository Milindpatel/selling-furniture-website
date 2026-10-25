const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { products, categories } = require('../products');
const Cart = require('../cart');

test('every product has a known category and an existing image', () => {
  const ids = new Set(categories.map((c) => c.id));
  for (const p of products) {
    assert.ok(ids.has(p.category), p.name);
    assert.ok(fs.existsSync(path.join(__dirname, '..', p.image)), p.image);
    assert.ok(p.price > 0, p.name);
  }
  assert.equal(new Set(products.map((p) => p.id)).size, products.length, 'ids are unique');
});

test('adding the same item increases its quantity', () => {
  let cart = Cart.add({}, 15);
  cart = Cart.add(cart, 15);
  cart = Cart.add(cart, 4);
  assert.deepEqual(cart, { 15: 2, 4: 1 });
  assert.equal(Cart.count(cart), 3);
});

test('totals use numbers (Table 4 used to break the cart)', () => {
  const cart = { 15: 2, 4: 1 };
  assert.equal(Cart.total(cart, products), 25 * 2 + 10);
  assert.equal(Cart.money(Cart.total(cart, products)), '$60.00');
});

test('lowering a quantity to zero removes the item', () => {
  const cart = Cart.add({ 1: 1 }, 1, -1);
  assert.deepEqual(cart, {});
  assert.deepEqual(Cart.remove({ 1: 3, 2: 1 }, 1), { 2: 1 });
});

test('lines skip products that no longer exist', () => {
  const rows = Cart.lines({ 1: 1, 999: 2 }, products);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].product.name, 'Bed 2');
});

test('parse ignores malformed saved carts', () => {
  assert.deepEqual(Cart.parse('{"1":2,"2":-1,"3":"x","4":1.5}'), { 1: 2 });
  assert.deepEqual(Cart.parse('not json'), {});
  assert.deepEqual(Cart.parse('[1,2]'), {});
  assert.deepEqual(Cart.parse(null), {});
});
