# TAPOLV Website — Custom NFC Card Studio

This package is based on the supplied TAPOLV V14 website. It preserves the existing pages, products, cart/order-request flow, assets and branding, and adds a mobile-friendly two-sided 3D custom NFC business-card preview.

## Preview
Open `index.html` in a modern browser with internet access (the 3D viewer library is loaded from unpkg). The new studio is under the products section. `card-studio.html` is a standalone viewer page.

## 3D model
`assets/tapolv-custom-card.glb` is a rounded card concept with a white front and back finish. The front follows the supplied reference: mascot + TAPOLV wordmark, business/name/number/link fields, NFC mark, and diagonal curved corner accents. The back is the mascot only. Both sides use the same white base colour.

## Deployment
Upload the extracted website files to the same static hosting target currently serving the website. If the existing deployment uses a Cloudflare Worker that serves bundled files, update its asset bundle using your existing deployment method; this ZIP is a static site bundle and does not replace a Worker configuration.

Sample customer details are placeholders. This is a visual concept model, not a manufacturing-ready CAD file.
