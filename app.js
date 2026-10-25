/* Renders the catalogue and the cart. */
(function () {
  'use strict';

  const { categories, products } = window.CATALOGUE;
  const Cart = window.Cart;
  const STORAGE_KEY = 'furniture-mart.cart';
  const $ = (sel) => document.querySelector(sel);

  let cart = load();
  let filter = 'all';

  function load() {
    try {
      return Cart.parse(localStorage.getItem(STORAGE_KEY));
    } catch {
      return {};
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* storage blocked: the cart still works for this visit */
    }
  }

  function el(tag, props = {}, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  }

  function renderFilters() {
    const options = [{ id: 'all', name: 'All' }, ...categories];
    $('#filters').replaceChildren(
      ...options.map((c) => {
        const button = el('button', { type: 'button', textContent: c.name, className: 'filter' });
        button.setAttribute('aria-pressed', String(c.id === filter));
        button.addEventListener('click', () => {
          filter = c.id;
          renderFilters();
          renderProducts();
        });
        return button;
      }),
    );
  }

  function renderProducts() {
    const visible = products.filter((p) => filter === 'all' || p.category === filter);
    $('#products').replaceChildren(
      ...visible.map((p) => {
        const add = el('button', { type: 'button', className: 'add', textContent: 'Add to cart' });
        add.addEventListener('click', () => {
          cart = Cart.add(cart, p.id);
          save();
          renderCartCount();
          toast(`${p.name} added to your cart`);
        });
        return el(
          'article',
          { className: 'product' },
          el('img', { src: p.image, alt: p.name, loading: 'lazy', width: 400, height: 300 }),
          el('div', { className: 'product-info' }, el('h3', { textContent: p.name }), el('p', { className: 'price', textContent: Cart.money(p.price) }), add),
        );
      }),
    );
  }

  function renderCartCount() {
    const n = Cart.count(cart);
    $('#cart-count').textContent = n ? String(n) : '';
  }

  function renderCart() {
    const rows = Cart.lines(cart, products);
    $('#cart-empty').hidden = rows.length > 0;
    $('#cart-table').hidden = rows.length === 0;
    $('#order').disabled = rows.length === 0;
    $('#cart-rows').replaceChildren(
      ...rows.map(({ product, quantity, subtotal }) => {
        const qty = (delta, label) => {
          const b = el('button', { type: 'button', className: 'qty', textContent: label });
          b.setAttribute('aria-label', `${delta > 0 ? 'One more' : 'One fewer'} ${product.name}`);
          b.addEventListener('click', () => update(Cart.add(cart, product.id, delta)));
          return b;
        };
        const removeBtn = el('button', { type: 'button', className: 'link', textContent: 'Remove' });
        removeBtn.addEventListener('click', () => update(Cart.remove(cart, product.id)));
        return el(
          'tr',
          {},
          el('td', { textContent: product.name }),
          el('td', { className: 'qty-cell' }, qty(-1, '−'), el('span', { textContent: String(quantity) }), qty(1, '+')),
          el('td', { className: 'num', textContent: Cart.money(subtotal) }),
          el('td', {}, removeBtn),
        );
      }),
    );
    $('#cart-total').textContent = Cart.money(Cart.total(cart, products));
  }

  function update(next) {
    cart = next;
    save();
    renderCart();
    renderCartCount();
  }

  let toastTimer;
  function toast(message) {
    const t = $('#toast');
    t.textContent = message;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      t.hidden = true;
    }, 2500);
  }

  $('#open-cart').addEventListener('click', () => {
    renderCart();
    $('#cart').showModal();
  });
  $('#order').addEventListener('click', () => {
    $('#cart').close();
    update({});
    $('#ordered').showModal();
  });
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => b.closest('dialog').close()));

  renderFilters();
  renderProducts();
  renderCartCount();
})();
