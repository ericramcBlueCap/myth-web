# Deployment on Hostinger (Web or Cloud hosting)

`npm run package` builds the site and creates `myth-site.zip`, ready to upload. The server configuration travels inside it:

- `.htaccess` (from `public/.htaccess`): redirects, HTTPS, security headers, cache, compression, 404. It also sends `noindex` on Hostinger's temporary domain.
- `_astro/.htaccess`: one-year cache for hashed files.
- `api/contact.php`: contact form handler. It stays unused until `FORM_ENDPOINT` is set.

## First upload
1. hPanel: add the website `myth.solutions`. Choose an empty PHP/HTML site, not WordPress or Website Builder. PHP 8.1 or newer.
2. DNS: point `myth.solutions` and `www` to Hostinger. If the domain already has email elsewhere, keep its MX, SPF and DKIM records.
3. SSL: install the certificate for `myth.solutions` and `www.myth.solutions`.
4. Domains > Parked Domains: add `myth.it.com`, point its DNS (root and `www`) to Hostinger and check it has SSL. `.htaccess` does the 301. Do not also create a redirect in hPanel for these domains.
5. File Manager > `public_html`: remove Hostinger's default page, upload `myth-site.zip`, extract it there and delete the zip. `index.html` and `.htaccess` must sit directly in `public_html`.
6. If hPanel offers a CDN or cache, purge it after every upload.

## Turn on the contact form
1. Create the mailbox `hello@myth.solutions` and check that it sends and receives. Enable SPF, DKIM and DMARC.
2. Create `.env` with `FORM_ENDPOINT=/api/contact.php`.
3. `npm run package`, upload again, send a real message and confirm that it arrives, spam folder included.

A success message means that Hostinger accepted the email, not that it reached the inbox. Hostinger documents a limit of 100 emails per day and 10 per minute for PHP `mail()`. If messages land in spam, switch to authenticated SMTP. If the mailbox is hosted outside Hostinger, `mail()` may be rejected by SPF: use SMTP or a form service.

If `FORM_ENDPOINT` is ever an external URL, add its origin to `connect-src` and `form-action` in `public/.htaccess`.

## Updates
Run `npm run package`, replace the contents of `public_html` and purge the cache.

## Before going live
- [ ] The form delivers to `hello@myth.solutions`.
- [ ] Privacy notice completed and legally reviewed. It must mention Hostinger as provider, and that the form keeps a hash of the visitor's IP address to limit abuse. Then remove `noindex` and add the page to `PAGES`.
- [ ] These redirect to `https://www.myth.solutions/faq/`: `http://myth.solutions/faq/`, `https://myth.it.com/faq/`, `https://www.myth.it.com/faq/`.
- [ ] `https://www.myth.solutions/` does not send `X-Robots-Tag: noindex`.
- [ ] Rich Results Test, OG debuggers, real iPhone and Android.
- [ ] Sitemap submitted to Google Search Console and Bing Webmaster Tools.
