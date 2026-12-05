# InternCircle Project 05 - Mini E-Commerce Shop

**Gather & Glow** is a responsive fictional product catalogue built with vanilla HTML, CSS and JavaScript.

## Included features

- Eight fictional products stored in a JavaScript product array with stable `id`, name, numeric price, category and visual.
- Products and category filters rendered dynamically.
- Add-to-bag, quantity increase/decrease and remove controls using product IDs (never array positions).
- Item count, subtotal, delivery fee and grand total calculated with `reduce()`.
- Indian Rupee price formatting via `Intl.NumberFormat("en-IN", { currency: "INR" })`.
- Cart saved in `localStorage`, including after a refresh.
- Empty-bag state, responsive layout and accessible native `<dialog>` checkout preview.
- Checkout is explicitly a demo: it takes no payment or card information.

## Run locally

No installation is needed. Open `index.html` in a modern browser.

For the closest result to a hosted site, open this folder in VS Code and use the **Live Server** extension, then choose **Go Live**. You can also run any local static web server from this folder.

## Publish with GitHub Pages

1. Create a new public GitHub repository, for example `InternCircle-Project-05-Mini-Shop`.
2. Upload the **contents** of this folder: `index.html`, `style.css`, `app.js` and `README.md` (not the folder around them).
3. In the repository, select **Settings** → **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait for GitHub Pages to publish the site. The live link appears in the Pages settings.

## Manual test checklist

- Add several different products; verify the bag count and amounts.
- Increase, decrease and remove items; the grand total should update.
- Refresh the page; the bag should remain saved.
- Add an item below ₹1,500 total (₹99 delivery) and at/above ₹1,500 (free delivery).
- Open **Preview checkout**; it must say it is a demo and never request card details.
- Check the layout at desktop, tablet and phone widths.
