# PahadiKiltu

HTML, CSS, and JavaScript storefront for Himalayan produce with a Node.js API. Customers can buy a product directly or place a cart order using Cash on Delivery or UPI. UPI is handled by Razorpay; the checkout reserves stock and confirms payments through the API.

## Run locally

1. **Install dependencies**

   ```bash
   npm install
   npm install --prefix server
   ```

2. **Configure the store admin account**

   Copy `server/.env.example` to `server/.env`. The admin email is `rosey232chauhan@gmail.com`; set a unique `ADMIN_PASSWORD` of at least 12 characters and a random `AUTH_TOKEN_SECRET` of at least 32 characters. Keep `server/.env` private.

3. **Optional: enable UPI payments**

   Add [Razorpay test API keys](https://dashboard.razorpay.com/app/keys) to `server/.env` to enable UPI. Cash on Delivery works without Razorpay.

4. **Optional: enable order emails and delivery checks**

   Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (a sender verified with Resend), and `ORDER_NOTIFICATION_EMAIL` in the server environment. When configured, confirmed COD orders and successfully paid UPI orders send one customer confirmation and one business notification. An email failure is logged and does not undo a saved order. `SERVICEABLE_PINCODES` accepts a comma- or whitespace-separated list of six-digit PIN codes; when unset, checkout tells customers delivery must be confirmed and still allows orders. PINs outside a configured list show a warning but do not block checkout.

5. **Start the API** (terminal 1)

   ```bash
   npm run dev:server
   ```

6. **Start the frontend** (terminal 2)

   ```bash
   npm run dev
   ```

   Vite proxies `/api` to `http://localhost:3001`.

## Store admin dashboard

Open `/admin` on the storefront and sign in with the configured admin email and password. The dashboard can add, edit, or remove products; update food prices and stock in 500 g increments; manage clothing size, colour, material, per-variant prices and whole-item stock; edit product facts and additional image URLs; add or remove custom homepage photo stories; replace or restore storefront images; update fulfillment status and tracking references; and approve or reject verified product reviews. Products without a recorded stock quantity start at 0, so enter actual stock before accepting orders. Upload a JPEG, PNG, WebP, or GIF (up to 2 MB); removing a custom image restores the built-in image. The storefront displays current stock, refreshes it periodically, and checks availability again when an order is submitted. Each accepted order deducts stock from the catalog. On Netlify, product catalog overrides are stored in the site-wide Netlify Blobs store.

## Shopping and product details

The homepage includes the hero, collection categories, featured products, an Our Story section, and trust information. Customers can search and filter the catalog, save a local wishlist, view food product details with 500 g and 1 kg packs, choose clothing variants, and place orders by COD or configured UPI checkout. Kinnauri Rajma is shown as enquiry-only until its price and inventory are entered; no price or stock is invented. Product facts, additional photo URLs, and availability are managed under **Admin > Products & prices**.

Customers can track an order at `/account` using the order ID and checkout phone number; no customer login is required. Public tracking responses omit customer address and phone. Bulk order history lookup by phone alone is not provided. Product reviews are accepted only for an item on a confirmed order, then remain hidden until an admin approves them.

Admin credentials are provided only through server environment variables; there is no public admin registration endpoint. The only allowed admin email defaults to `rosey232chauhan@gmail.com`. The short-lived bearer token is kept in memory only, so reloading the page signs the admin out. On Netlify, set `ADMIN_EMAIL` to that address, choose a unique `ADMIN_PASSWORD` of at least 12 characters, and set a random `AUTH_TOKEN_SECRET` of at least 32 characters in **Site configuration > Environment variables**, then redeploy. Never share or commit the password or token secret. For local development, set these values in `server/.env`. Local image and catalog fallback data is stored under `DATA_DIR` (default: the system temporary directory); on Netlify, product catalog overrides are stored in Netlify Blobs.

## Our Story page

The storefront includes an **Our Story** page at `/our-story`. Store admins can edit its headings, paragraphs, and product highlights in **Admin > Website content > Our Story page**. Replace or restore its four photos in **Admin > Website photos**; uploads support JPEG, PNG, WebP, or GIF files up to 2 MB.

## Blog page

The storefront includes **The Pahadi Journal** at `/blog`. Store admins can edit all page copy and add, remove, reorder, and update story cards under **Admin > Website content > Blog page**. Each story can include an image URL and accessible image description; up to 50 story cards are supported.

## Editorial page sections and media

Under **Admin > Website content**, the Home, About, Our Story, Blog, Farm Stories, and Contact sections each have a page editor. Add, edit, remove, and reorder text sections or photo/video galleries; each gallery supports up to 50 items, and each page supports up to 30 sections. Existing page-specific fields remain available for the homepage hero and layout, About highlights, Our Story copy, Blog stories, and Farm Stories introduction. About, Our Story, and other existing storefront photos can also be changed in **Admin > Website photos**.

Gallery files can be uploaded directly: JPEG, PNG, WebP, or GIF images up to 2 MB, and MP4 or WebM videos up to 4 MB. Alternatively, enter a media URL. Uploads are staged until **Save website content** is selected; uploaded files no longer referenced by saved page content are removed. Managed video files support browser playback and seeking.

## Deploy to Netlify

Connect this repository to Netlify. The included `netlify.toml` builds the Vite site to `dist`, deploys `netlify/functions/api.mjs` as the API, routes `/api/*` requests to that function, and sends other paths to the single-page app.

Set these in **Site configuration > Environment variables** before deploying:

- `AUTH_TOKEN_SECRET`: a random secret of at least 32 characters used to sign account tokens and enable admin authentication.
- `ADMIN_EMAIL`: use `rosey232chauhan@gmail.com` for the store admin account.
- `ADMIN_PASSWORD`: a unique password of at least 12 characters; required to enable `/admin`.
- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`: required to enable UPI checkout; Cash on Delivery works without them.
- `RAZORPAY_WEBHOOK_SECRET` is not used by a webhook endpoint in this version; payment completion is verified through `/api/payments/verify`.
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `ORDER_NOTIFICATION_EMAIL`: configure Resend and the business notification recipient to enable customer and business order emails. `ORDER_NOTIFICATION_EMAIL` defaults to `ADMIN_EMAIL`.
- `SERVICEABLE_PINCODES`: optional comma- or whitespace-separated list of supported six-digit PINs. Unlisted PINs show a warning but do not prevent checkout; if unset, delivery is reported as unverified.

The API uses Netlify Blobs for accounts, orders, contact form messages, admin-managed images, and product overrides when deployed. Netlify provides the Blobs environment to deployed functions; local standalone development continues to use JSON files. `VITE_API_URL` should normally be unset so the frontend calls the same-origin `/api` routes. Do not set `CLIENT_ORIGIN` for the same-origin Netlify deployment. Configure the Resend and PIN-code environment variables in Netlify site settings for deployed checkout.

Test UPI checkout with Razorpay test keys before configuring live keys. Customers can use Buy Now on a product card or choose COD/UPI from the cart checkout.

## API overview

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/products` | Product catalog |
| POST | `/api/admin/login` | Sign in with the configured admin account |
| GET / PUT | `/api/admin/content` | Read or save editable storefront content (admin token required) |
| POST | `/api/admin/page-media` | Upload an editorial page image or video (admin token required) |
| GET | `/api/admin/images` | List storefront images (admin token required) |
| POST | `/api/admin/images?target=product:<sku>` | Upload a product or category image (admin token required) |
| DELETE | `/api/admin/images/:target` | Remove a custom image and restore the built-in image (admin token required) |
| GET | `/api/admin/products` | List editable products (admin token required) |
| POST | `/api/admin/products` | Add a product to an existing category (admin token required) |
| PUT | `/api/admin/products/:sku` | Update product facts, image URLs, price, stock, or availability (admin token required) |
| DELETE | `/api/admin/products/:sku` | Remove a product and its custom image (admin token required) |
| GET / PATCH | `/api/admin/orders` and `/api/admin/orders/:orderId` | List orders and update fulfillment status/tracking reference (admin token required) |
| GET / PATCH | `/api/admin/reviews` and `/api/admin/reviews/:id` | List pending reviews and moderate them (admin token required) |
| GET | `/api/admin/photo-stories` | List custom homepage photo stories (admin token required) |
| POST | `/api/admin/photo-stories?title=...&label=...&description=...` | Add a photo story with an image body (admin token required) |
| DELETE | `/api/admin/photo-stories/:id` | Remove a custom photo story and its image (admin token required) |
| GET | `/api/media/:imageId` | Serve an uploaded image or video; video supports byte-range playback |
| POST | `/api/orders` | Create COD or online (Razorpay) order and reserve product stock |
| GET | `/api/orders/serviceability?pincode=` | Check configured delivery coverage for a six-digit PIN code |
| POST | `/api/payments/verify` | Verify Razorpay payment signature |
| POST | `/api/payments/cancel` | Cancel a pending UPI checkout and release reserved stock |
| GET | `/api/orders/:orderId?phone=` | Privacy-minimized order status; requires the checkout phone |
| GET | `/api/reviews` | Approved product rating summaries |
| GET | `/api/reviews/:sku` | Approved product reviews and rating summary |
| POST | `/api/reviews` | Submit a verified-purchase review for moderation |
| POST | `/api/contact` | Contact form submissions |

On Netlify, accounts, orders, contact submissions, product overrides, and uploaded images persist in Netlify Blobs. The standalone local API uses JSON files in the configured `DATA_DIR` (defaults to the system temporary directory).
