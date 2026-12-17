# 16. Deployment Guide

This document defines environment variables, build commands, and deployment considerations for `server/`, `admin/`, and `client/`.

> [!IMPORTANT]
> **Pending Infrastructure Decisions (TBD):**
> - **Deployment Platform:** Final hosting provider(s) for Node.js backend, MongoDB (e.g., Atlas), and static React frontends remain **TBD**.

---

## 1. Environment Variables

### 1.1 Server

Use the [server environment template](../server/.env.example) for the supported keys. Set `MONGODB_URI`, distinct JWT secrets, `PUBLIC_API_ORIGIN` and an absolute `UPLOAD_DIR` on a persistent volume. Follow the [storage migration and recovery guide](local-media.md) before switching traffic. Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` when bootstrapping a new database.

`CLIENT_URL` and `ADMIN_URL` must use HTTP or HTTPS. The API derives origins from their scheme, host, and port for CORS and CSRF, so a trailing slash does not affect either check. In production use HTTPS and deploy the admin and API on the same site so the browser sends `SameSite=Strict` cookies.

### 1.2 `admin/.env.example`
```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_APP_NAME=Miaansh Aviation Admin
```

### 1.3 `client/.env.example`
```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_APP_NAME=Miaansh Aviation
VITE_SITE_URL=http://localhost:5173
VITE_ALLOW_INDEXING=false
```

---

Enable indexing only for an approved public production build. The [client guide](11-client-website.md#search-visibility) explains the sitemap path and the independent site-wide no-index setting.

## 2. Local development

Follow the [root setup instructions](../README.md) to configure and start each app. The server README lists individual seed commands for a new development database.

---

### Homepage CMS rollout

Deploy the backend before the two frontends so the new optional fields are available on public reads and accepted by admin saves. Existing documents remain valid. In Admin, upload the approved foreground cutout, Strengths and FAQ section images, and testimonial covers. Set gallery filter icons and review any legacy text-only About highlights. Use the supplied Figma exports for the images and approved identity/review content.

The section seed inserts missing documents without replacing existing content, order, or visibility. Existing homepages retain their configured order. To match the new reference, arrange existing sections in Admin as Hero, About, Services, Strengths, Founder, Blogs, Gallery, Testimonials, Enquiry, FAQ. Confirm Home is published and publish the intended sections and collection records in Admin. Set the Header CTA link to `/#charter-enquiry` to send visitors directly to the homepage form.

### About Us CMS rollout

Deploy the backend before the admin and public clients so the page banner accepts and resolves the mobile image and buttons. In Admin, edit the About page banner and the five sections keyed `introduction`, `vision-mission`, `founder`, `strengths` and `cta`. Some existing databases also have older `company-introduction` and `founder-profile` records. The About layout uses the five canonical keys. The Founder quote renders as a separate message only when populated on a visible Founder section. Enter an approved quote and founder identity before publishing. Existing records retain their current content and visibility when seeds are rerun.

## 3. Production Build Commands

- **Admin (`admin/`):** `npm run build` → outputs static bundle to `admin/dist/`
- **Client (`client/`):** `npm run build` → outputs static bundle to `client/dist/`
- **Server (`server/`):** Node.js LTS process (`node src/server.js`) managed by process supervisor (platform-dependent, **TBD**)

---

## 4. Production Readiness Checklist

- [ ] `NODE_ENV=production` set on server
- [ ] Strong unique `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` configured
- [ ] HTTP-only cookies configured with `Secure: true` over HTTPS and correct `SameSite` policy
- [ ] CORS and CSRF verified with the configured production origins
- [ ] Public and admin hosts serve `index.html` for direct navigation to React routes
- [ ] Reverse proxy settings verified for client IP detection and rate limits
- [ ] MongoDB Atlas / managed MongoDB network access & automated backups configured
- [ ] Persistent volume and public API origin verified with an authorized upload, replacement and delivery check
- [ ] `GET /api/v1/health` (or equivalent health check) verified
