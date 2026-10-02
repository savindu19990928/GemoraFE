# Zevora Custom - Complete SEO & Domain Configuration Guide

## 1. Domains: `www.zevoracustom.lk` and `zevoracustom.lk`

### Canonical Strategy
When operating both `www.zevoracustom.lk` and `zevoracustom.lk`:
- Search engines (especially Google) penalize duplicate content and split PageRank signals if both domains return identical content without canonicalization.
- **Apex domain (`https://zevoracustom.lk`)** is configured as the **Canonical Domain**.
- Every page dynamically outputs a `<link rel="canonical" href="https://zevoracustom.lk/..." />` tag.
- `robots.txt` registers both sitemaps for discovery across both domains.

### Dual Domain Strategy (Serving Both `www` & Root Directly)
When operating both `www.zevoracustom.lk` and `zevoracustom.lk` without redirects:
- Both domains are bound directly to the application server and serve traffic identically.
- Visitors can freely access and browse on either `https://www.zevoracustom.lk` or `https://zevoracustom.lk` without being redirected.
- **Duplicate Content Protection via Canonical URLs**:
  - Every page includes a `<link rel="canonical" href="https://zevoracustom.lk/..." />` tag.
  - This allows search engines (Google, Bing) to index the site under a single canonical identity, avoiding duplicate content penalties or split rank signals while allowing both domains to remain active for end users.
- `public/robots.txt` registers sitemaps for both domains:
  ```txt
  Sitemap: https://zevoracustom.lk/sitemap.xml
  Sitemap: https://www.zevoracustom.lk/sitemap.xml
  ```

#### Nginx Configuration (Serving Both Domains)
```nginx
server {
    listen 80;
    listen 443 ssl http2;
    server_name zevoracustom.lk www.zevoracustom.lk;

    ssl_certificate /path/to/fullchain.pem;
    ssl_certificate_key /path/to/privkey.pem;

    # SPA static files and fallback
    root /var/www/gemorafe/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## 2. Favicon for Google Search

Google Search displays favicons next to search results according to strict criteria:
1. **Square & Multiple of 48px**:
   - `public/favicon-48x48.png` (48x48 px - Google's primary crawl size)
   - `public/favicon-96x96.png` (96x96 px - Google Retina/High-DPI)
   - `public/favicon-144x144.png` (144x144 px)
   - `public/favicon-192x192.png` (192x192 px - Android / PWA)
   - `public/favicon-512x512.png` (512x512 px - PWA Splash)
   - `public/apple-touch-icon.png` (180x180 px - iOS Home Screen)
   - `public/favicon-32x32.png` & `public/favicon-16x16.png` (Desktop browser tabs)
2. **Multi-resolution Windows ICO**:
   - `public/favicon.ico` and `/favicon.ico` containing `16x16`, `32x32`, and `48x48` layers.
   - Google directly checks `/favicon.ico` on site root.
3. **Solid Black Background (#000000)**:
   - Built with a solid black canvas (`#000000`) for maximum visual contrast on Google Search result pages (both white light-mode and dark-mode themes).
   - Monogram is scaled to 70% with optical center balancing so it is guaranteed to fit inside Google's circular mask without clipping the corners or swashes of the logo.
4. **Google Search Central Guidelines**:
   - Both the home page and favicon files are fully permitted in `robots.txt`.
   - Tags are declared in `index.html`:
     ```html
     <link rel="icon" href="/favicon.ico" sizes="any" />
     <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
     <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
     <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
     <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
     <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
     <link rel="icon" type="image/png" sizes="144x144" href="/favicon-144x144.png" />
     <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png" />
     <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
     ```

---

## 3. Robots.txt & Sitemap

- **Location**: `https://zevoracustom.lk/robots.txt`
- **Sitemap**: `https://zevoracustom.lk/sitemap.xml`
- Fully crawlable by all user agents (`User-agent: *`, `Googlebot`, `Googlebot-Image`, `bingbot`).
- Disallows `/api/` endpoints.
- Contains all key landing pages, priorities, last-modified dates, and Google Image tags for high image search ranking.

---

## 4. Google Search Console Setup Steps

To ensure Google indexes the new favicon and home page immediately:
1. Visit [Google Search Console](https://search.google.com/search-console).
2. Add Property: Choose **Domain Property** `zevoracustom.lk` (covers both `www` and root).
3. Verify ownership via DNS TXT record at your `.lk` domain registrar.
4. Submit Sitemap: Go to **Sitemaps** > Enter `sitemap.xml` > Click **Submit**.
5. Request Indexing: In the top search bar, enter `https://zevoracustom.lk/` and click **Request Indexing**.
   - Note: Google typically takes 1–7 days to refresh the favicon cache in search results.
