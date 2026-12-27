# VIBEINK CLOTHING website

## Before launch (all in src/data.js)
1. Add your WhatsApp number (94 then the number without the leading 0). Until then, WhatsApp asks the customer to pick a contact.
2. Add email, Instagram and social links, plus Instagram post URLs to show real posts.
3. Replace the sample products and prices. Put photos in public/products/ and list them in images, e.g. ['products/tee.jpg'].
Hero and story photos: add src="hero.jpg" to the <Photo> in src/pages.jsx (file goes in public/).

## Run on your computer
Install Node.js 20 or newer, then: npm install, then npm run dev

## Put it online
Easiest (Netlify): run npm run build, open app.netlify.com/drop and drag in the dist folder.
Vercel: push this folder to GitHub, import it at vercel.com/new, keep the Vite defaults, Deploy.
Custom domain: add it in your host's domain settings and follow the DNS steps shown.
To update: edit, then rebuild and re-upload (Netlify) or push to GitHub (Vercel).
