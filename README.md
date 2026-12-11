# Lavella Spa Salon

A static website for a ladies’ spa salon in Hai Al Qasr, Central District, Al Ain.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `index.html`
- `inspiration.html`
- `process.html`
- `products.html`
- `services/facials.html`
- `services/hair-masks-scalp-care.html`
- `services/henna.html`
- `services/massage.html`
- `services/nails.html`
- `services/threading-brows-lashes.html`
- `services.html`

The sitemap covers all 14 content pages. Missing routes use `404.html`.

## Vercel deployment

Import the repository using the Other framework preset. Select the repository root, leave the install and build commands empty, and use `.` as the output directory.

The production origin is https://lavella-spa-salon.vercel.app/. Before deploying to another domain, run the following command.

```sh
node scripts/set-site-url.mjs https://real-domain
```

It updates page metadata, the sitemap, robots.txt and this README. Running it twice with the same origin produces identical files.

## Mobile loading

Each photo uses responsive WebP variants with `srcset`, `sizes`, width and height. The hero and its matching image preload use high fetch priority. Images below the hero load lazily and decode asynchronously. Both above-the-fold fonts are self-hosted WOFF2 files, preloaded with anonymous CORS and displayed with `font-display: swap`. Pages load one stylesheet and defer the shared JavaScript. Give replacement images and fonts new filenames because Vercel caches these assets as immutable.

## Publication details

The WhatsApp number **056 438 7996** still needs owner confirmation. The site displays **4.6 on Google**, read live from Google Maps on 10 Dec 2026, without a review count. Photos labelled **Style inspiration** are visual references, not the client’s work.
