# iPhoneMall Real Ecommerce v2

A two-page iPhone store inspired by the marketplace screenshots supplied by the user.

## Flow
- Home page shows real product photography and prices.
- Tapping a product opens `product.html?id=...` with a full shopping detail page.
- Add to Cart stores items in localStorage.
- Checkout displays the order total and M-Pesa number 0725358095.

## GitHub Pages
Upload all files in this folder to the root of your repository. Enable GitHub Pages from Settings → Pages → Deploy from branch → main → root.

## Product photos
The site references official Apple-hosted product image URLs so the phones appear as real product photography rather than cartoon/CSS drawings. If you want the site to work completely offline, replace those URLs in `products.js` with local image files in an `assets/` folder.
