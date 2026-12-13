# Supabase setup — ATELIER

This storefront is currently a front-end demo. These files give it a secure Supabase database foundation.

## 1. Create a Supabase project
1. Go to https://supabase.com/ and sign in.
2. Choose **New project**.
3. Select an organization, enter a project name such as `atelier-store`, set a strong database password, and choose a region close to your customers.
4. Wait for the project to finish provisioning.

## 2. Create the database tables
1. Open your project dashboard.
2. In the left menu, open **SQL Editor**.
3. Choose **New query**.
4. Open `supabase/schema.sql` from this project, copy all its contents, and paste them into the SQL Editor.
5. Click **Run**.
6. Open **Table Editor**. You should see `categories`, `products`, `newsletter_subscribers`, `contact_messages`, `orders`, and `order_items`. The first three categories and eight sample products are inserted automatically.

## 3. Get your browser connection values
1. In the Supabase dashboard, open **Project Settings → API** (the exact menu label may appear as **API Keys**).
2. Copy the **Project URL**.
3. Copy the **publishable key** (or legacy `anon` key).
4. In the project folder, make a copy of `supabase-config.example.js` and name the copy `supabase-config.js`.
5. Paste your Project URL and publishable/anon key into that new file.

**Never put the `service_role` / secret key in HTML, CSS, JavaScript, GitHub, or any browser-accessible file.** The publishable/anon key is designed for browser use only because Row Level Security policies restrict what it can do.

## 4. Connect the browser client
The file `supabase-client.example.js` contains working examples to:
- read active products from the database,
- add a newsletter email,
- submit a contact message.

To load it on a page, add these scripts just before `</body>` (after the config file exists):

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="supabase-config.js"></script>
<script src="supabase-client.example.js"></script>
```

For a production project, rename `supabase-client.example.js` to `supabase-client.js` and update the form handlers in `app.js` to call `window.subscribeAtelierEmail(...)` and `window.sendAtelierMessage(...)`. The examples intentionally do not replace the current local demo handlers automatically.

## 5. Verify the database
- In **Table Editor → products**, check that eight products exist.
- In **Table Editor → categories**, check that Home, Carry, and Objects exist.
- Submit a test newsletter email after connecting the client, then check `newsletter_subscribers`.
- Submit a test contact form, then check `contact_messages`.

## 6. Important: real checkout
The current cart is stored in the browser's `localStorage`. The SQL includes `orders` and `order_items`, but deliberately does not allow anonymous browser inserts. For a real store:
1. Add Supabase Auth (customer sign-in).
2. Create a Supabase Edge Function for checkout.
3. The Edge Function must receive product IDs and quantities, re-read prices from the database, calculate totals on the server, and create the order.
4. Integrate a payment provider from the server/Edge Function; never trust prices sent by the browser.
5. Keep the service-role/secret key only in Supabase Edge Function secrets.

## 7. Deploying
For local testing, use VS Code Live Server rather than opening pages as `file://`.
For a public deployment, host the static site on a service such as Netlify, Vercel, or GitHub Pages. Keep `supabase-config.js` out of public source control if you prefer, although the publishable key is safe to expose when RLS is correctly configured. Never expose a service-role key.

## Troubleshooting
- **No rows appear:** check that the SQL Editor ran successfully and inspect the products table.
- **Permission denied / RLS error:** confirm the policies exist and that RLS is enabled; do not fix this by disabling RLS.
- **Email already exists:** the newsletter email has a unique constraint; treat duplicate subscription as success.
- **CORS / local file issues:** run the project through Live Server or another local web server.
