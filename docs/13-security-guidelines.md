# 13. Security Guidelines

This document defines mandatory security controls across API transport, authentication, authorization, input validation, file uploads, and environment management.

---

## 1. HTTP & Transport Security (`server/`)

- **Helmet (`helmet`):** Enable secure HTTP response headers across all Express routes (`app.js`).
- **CORS.** `app.js` allows the normalized HTTP(S) origins from `CLIENT_URL` and `ADMIN_URL` and enables credentials.
- **Rate Limiting (`rateLimit.middleware.js`):**
  - Login and password changes have dedicated rate limiters. Refresh is covered by the general API rate limiter.
  - Anti-spam rate limiting on public submission endpoints (`POST /api/v1/enquiries`, `POST /api/v1/contacts`, `POST /api/v1/newsletters/subscribe`).
  - General API rate limiting across `/api/v1/*`.

---

## 2. Authentication, Cookies & CSRF

- **HTTP-Only Cookies:** Store JWT `accessToken` and `refreshToken` in `HttpOnly`, `SameSite` cookies (`Secure: true` in production over HTTPS) so client-side JavaScript cannot read tokens.
- **CSRF protection.** `csrf.middleware.js` checks the normalized admin origin on state-changing auth and protected admin requests.
- **Session Revocation:** Every refresh token maps to a `Session` record storing a hashed token (`tokenHash`). Logout or password change revokes sessions immediately.

---

## 3. Single-admin authorization

Protected routes verify the JWT, active session, and administrator account in `auth.middleware.js`. The admin app's route guards manage navigation. Enforcement happens in Express.

---

## 4. Input Validation, Sanitization & Injection Prevention

- **Zod Schema Validation (`validate.middleware.js`):** Validate `req.body`, `req.query`, and `req.params` on every endpoint. Reject unknown fields where strict schemas apply.
- **NoSQL Injection Hygiene:** Validate ObjectIds (`common.validator.js`), enforce typed Zod primitives (strings/numbers/booleans), and never pass raw `req.body` directly into Mongoose `.find()` or `.updateOne()`.
- **Content Sanitization (`sanitizeContent.js`):** Sanitize rich/CMS text fields (e.g., blog body, descriptions) before persistence and never use `dangerouslySetInnerHTML` in React without sanitized output.

---

## 5. File Upload Security (`upload.middleware.js`)

Multer stages uploads in a private directory. Each file is limited to 5 MiB, with up to five images per batch. Verify file signatures, decode images and restrict PDF delivery to authenticated downloads. See [storage controls](local-media.md). Archive unused images only after reference checks. Keep administrator CSV exports and subscriber addresses out of source control and logs.

---

## 6. Secrets & Environment Management

- **Never commit `.env` files** containing database URIs, JWT secrets, or storage credentials.
- Maintain `.env.example` in `server/`, `admin/`, and `client/` with placeholder keys only.
- Validate required server environment variables at boot in `server/src/config/env.js` and fail fast if critical secrets are missing.
- Auth and admin responses send `Cache-Control: no-store`. Malformed request bodies receive a generic error so input fragments stay out of the response.
- Production `5xx` responses omit error details. Request failure logs contain the status, method, and matched route pattern.
