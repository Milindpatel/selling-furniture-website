/* The product catalogue. Prices are in Canadian dollars. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CATALOGUE = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const categories = [
    { id: 'bed', name: 'Beds' },
    { id: 'chair', name: 'Chairs' },
    { id: 'beanbag', name: 'Beanbags' },
    { id: 'table', name: 'Tables' },
  ];
  const item = (id, category, name, price, image) => ({ id, category, name, price, image: `images/${image}` });
  const products = [
    item(1, 'bed', 'Bed 2', 15, 'bed2.jpg'),
    item(2, 'bed', 'Bed 3', 20, 'bed3.jpg'),
    item(3, 'bed', 'Bed 4', 25, 'bed4.jpg'),
    item(4, 'chair', 'Chair 1', 10, 'chair1.jpg'),
    item(5, 'chair', 'Chair 2', 15, 'chair2.jpg'),
    item(6, 'chair', 'Chair 3', 20, 'chair3.jpg'),
    item(7, 'chair', 'Chair 4', 25, 'chair4.jpg'),
    item(8, 'beanbag', 'Beanbag 1', 10, 'binbag1.jpg'),
    item(9, 'beanbag', 'Beanbag 2', 15, 'binbag2.jpg'),
    item(10, 'beanbag', 'Beanbag 3', 20, 'binbag3.jpg'),
    item(11, 'beanbag', 'Beanbag 4', 25, 'binbag4.jpg'),
    item(12, 'table', 'Table 1', 10, 'tabel1.jpg'),
    item(13, 'table', 'Table 2', 15, 'tabel2.jpg'),
    item(14, 'table', 'Table 3', 20, 'tabel3.jpg'),
    item(15, 'table', 'Table 4', 25, 'tabel4.jpg'),
  ];
  return { categories, products };
});
