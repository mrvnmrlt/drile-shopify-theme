# Drile-style Full Starter Shopify Theme

This is a more complete starter theme scaffold aiming to reproduce the Drile demo features:
- Homepage hero slider
- Product grid with quick view & add-to-cart
- Product page with gallery & add-to-cart
- AJAX add-to-cart (basic)
- Cart drawer
- Collection templates and pagination

## Usage

1. Install Shopify CLI: https://shopify.dev/cli
2. Login: `shopify login --store your-store.myshopify.com`
3. Develop: `shopify theme dev` (runs local preview with hot reload)
4. Push a copy: `shopify theme push --unpublished`

## Files of interest
- `layout/theme.liquid` - base layout and asset includes
- `sections/hero.liquid`, `sections/product-grid.liquid`, `sections/main-product.liquid`
- `snippets/product-card.liquid`, `snippets/product-quickview.liquid`, `snippets/cart-drawer.liquid`
- `assets/theme.css`, `assets/theme.js`, `assets/vendor/slider.min.js`

## Next steps to reach parity with demo
- Replace placeholder CSS with pixel-accurate styles and typography.
- Add production slider (e.g., Glide.js / Splide) and tune transitions.
- Implement server-side rendered product quick view sections with variants.
- Enhance accessibility, localization, currency switching, and app integrations (quick-buy, wishlist).

## Notes
- This starter avoids large external dependencies and focuses on Shopify Online Store 2.0 structure.
- For production, run `shopify theme check` and follow Shopify theme requirements.
