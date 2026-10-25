# Furniture Mart

A front-end for a small furniture shop: a product grid you can filter by category (beds, chairs, beanbags, tables) and a shopping cart. Plain HTML, CSS and JavaScript, with no libraries and no build step. Open `index.html` in a browser, or publish the folder with GitHub Pages.

- Add items to the cart, change quantities or remove them; the total updates as you go.
- The cart is kept in the browser (localStorage), so it survives a page reload.
- "Place order" is a demo: it empties the cart and shows a confirmation. Nothing is sent anywhere.

## Code

| File | What it does |
| --- | --- |
| `products.js` | Categories and products (name, price, image) |
| `cart.js` | Cart rules (add, remove, totals, reading a saved cart), with no DOM code |
| `app.js` | Renders the grid, filters, cart dialog and confirmation |
| `test/` | Unit tests (`npm test`, Node 20+) |

To add a product, put its photo in `images/` and add a line to `products.js`. The tests check every product's image exists.

CI runs the tests on every push.
