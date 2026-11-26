# Your Brand — Fashion E-commerce Starter

A responsive, static fashion storefront starter. It includes product categories, search, sorting, a shopping bag saved in the browser, and WhatsApp order checkout. It does not require a server or database.

## Preview locally

Open `index.html` in a modern browser. For a local development server, you can use the VS Code Live Server extension.

## Before publishing

1. Open `app.js`.
2. Change `STORE.whatsappNumber` to your WhatsApp number in international format, digits only. Example: `201001234567`.
3. Replace the demo `products` with your real products. Each product has `id`, `name`, `category`, `price`, optional `oldPrice`, `badge`, and `image`.
4. Replace the `YOUR BRAND` text in `index.html` with your store name.
5. Replace demo image URLs with your own product photo URLs. Use clear, well-lit product photos.
6. Update the store description and contact details as needed.

## Publish with GitHub Pages

1. Create a **Public** repository on GitHub, for example `fashion-store`.
2. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish your site. The website address will appear in the Pages section.

## Notes

- This is a front-end catalogue and WhatsApp ordering flow, not a full online payment system.
- Products and prices are currently sample data. Orders are sent to WhatsApp for manual confirmation.
- The cart is stored in the visitor's browser using local storage.
