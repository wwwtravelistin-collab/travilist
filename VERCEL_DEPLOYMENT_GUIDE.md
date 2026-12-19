# Vercel Dual Deployment Guide: Customer Website & Private Admin Panel

This repository is configured to deploy two completely separate applications to Vercel from the same GitHub repository:

1. **Customer Website** (Public catalog, bookings, WhatsApp inquiries, stories, no admin links)
2. **Private Admin Panel** (Secure CMS, expedition editor, inquiry management, banner manager)

Both projects share the same Firebase configuration and Firestore database (`trips`, `destinations`, `categories`, `banners`, `siteSettings`, `inquiries`).

---

## Project 1: Customer Website Deployment

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard) and click **"Add New..."** > **"Project"**.
2. Select your existing GitHub repository.
3. Configure the Project Settings:
   - **Project Name**: `the-travelist-web` (or your preferred domain)
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./` (leave default)
   - **Build & Output Settings**:
     - **Build Command**: `npm run build:customer` (or leave default `npm run build`)
     - **Output Directory**: `dist`
4. **Environment Variables**:
   - `VITE_APP_TYPE` = `customer`
   *(All Firebase credentials in `firebase-applet-config.json` are already bundled into the client build).*
5. Click **Deploy**.

---

## Project 2: Private Admin Panel Deployment

1. In your [Vercel Dashboard](https://vercel.com/dashboard), click **"Add New..."** > **"Project"** again.
2. Select the **same** GitHub repository.
3. Configure the Project Settings:
   - **Project Name**: `the-travelist-admin` (e.g. `admin.thetravelist.com`)
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./` (leave default)
   - **Build & Output Settings**:
     - Toggle **Build Command** override: `npm run build:admin`
     - Toggle **Output Directory** override: `dist-admin`
4. **Environment Variables**:
   - `VITE_APP_TYPE` = `admin`
   - *(Optional)* `VITE_CUSTOMER_SITE_URL` = URL of your deployed Customer Website (e.g., `https://thetravelist.com`)
5. Click **Deploy**.

---

## Firebase Authentication Setup for Vercel Domains

To ensure Google Sign-In works on your Vercel deployment:
1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Select your project: **`silken-site-fv4kj`**.
3. Navigate to **Authentication** > **Settings** > **Authorized domains**.
4. Add your deployed Vercel domain(s):
   - `the-travelist-web.vercel.app`
   - `the-travelist-admin.vercel.app`
   - Any custom domains you attach to either project.

---

## Local Development & Testing

- `npm run dev`: Runs local dev server on port 3000.
  - Access Customer Website: `http://localhost:3000/`
  - Access Admin Panel in dev: `http://localhost:3000/admin`
- `npm run build:customer`: Builds the customer app to `dist`.
- `npm run build:admin`: Builds the admin CMS to `dist-admin`.
- `npm run build:all`: Builds both apps sequentially to verify production readiness.
