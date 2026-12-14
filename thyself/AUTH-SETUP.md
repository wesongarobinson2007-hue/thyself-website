# THYSELF Login & Sign Up setup

These files add a responsive authentication page using Supabase Auth:

- `auth.html` — login and registration interface
- `auth.css` — THYSELF navy, cream and gold styling
- `auth.js` — form validation and Supabase authentication calls

## 1. Create a Supabase project

1. Create a project at https://supabase.com.
2. Open **Project Settings → API** (or **API Keys**, depending on the dashboard version).
3. Copy the Project URL and the publishable/anon public key.
4. In `auth.js`, replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_PUBLIC_KEY` with those values.
5. Never use a `service_role` or secret key in browser JavaScript.

## 2. Configure authentication URLs

In Supabase **Authentication → URL Configuration**:

- Set the Site URL to your local development origin while testing, then to your production domain after deployment.
- Add the exact `auth.html` URL to the allowed redirect URLs.
- Add the exact `reset-password.html` URL when you add the password-reset page.
- Configure email templates and SMTP for production email delivery.

## 3. Run the site

Because `auth.js` uses JavaScript modules, do not open `auth.html` using a `file://` URL. Serve the folder through VS Code Live Server or another local web server. Open `/auth.html`.

## 4. Connect the dashboard

Successful sign-up/login redirects to `index.html`. This only authenticates the user. The existing THYSELF dashboard currently stores its records in browser `localStorage`; it does not yet isolate records by account or sync them to a database. Before launching to multiple users, migrate user data to Supabase tables, add Row Level Security (RLS) policies using `auth.uid()`, and protect dashboard routes by checking the Supabase session.

## 5. Password recovery

The Forgot password action sends a Supabase recovery email whose redirect target is `reset-password.html`. That page is a separate required step and is not included in this starter. Add it before enabling password recovery in production.

## Security notes

- Client-side validation improves usability but is not a security boundary.
- Use Supabase Auth for password handling; never store raw passwords in localStorage or your own browser-side database.
- Use only the Supabase publishable/anon key in the browser, together with correct RLS policies on every user-owned table.
- Add Terms and Privacy pages and replace the sample links (`terms.html`, `privacy.html`) before public launch.
