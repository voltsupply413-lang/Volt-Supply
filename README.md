# Volt Supply website

A responsive brand website with a black-and-gold look inspired by your uploaded Volt Supply logo. It is a showcase/catalog only—there is no cart, checkout, or payment processing. Visitors tap **Ask about it** and choose Instagram, TikTok, or Facebook to message you.

## Publish with GitHub Pages
1. Create a GitHub repository named `volt-supply-site` (or use an existing repo).
2. Upload all files and folders in this project to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. GitHub Pages will provide your public website URL.

## Personalize social links
Open `script.js` and replace:
- `YOUR_USERNAME` in Instagram and TikTok
- `YOUR_PAGE` in Facebook
with your real profile URLs.

## Add products
Edit `products.js` and add entries like:
`{ name: "Hoodie", description: "Black and gold Volt Supply hoodie", price: "$45 — DM to order", image: "assets/hoodie.jpg" }`
Upload product photos to `assets/` and reference them there. Products are inquiry-only; customers are sent to your social DMs rather than an online checkout.

You can edit the site files in GitHub's browser editor, or locally and upload the changes.
