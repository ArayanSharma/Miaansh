# 08. Single-admin authentication

The server authenticates the primary `Admin` account with `accountKey: "primary"`. The admin application uses this account for all CMS workflows. Bootstrap it in a new development database with `npm run seed:admin` from `server/`.

## Session lifecycle

1. `POST /api/v1/auth/login` validates the credentials, compares the bcrypt hash, creates a session, and issues access and refresh cookies. Both cookies use `HttpOnly` and `SameSite=Strict`, with `Secure` enabled in production.
2. The access JWT expires after 15 minutes. `authenticate` verifies it and checks both the active administrator and unexpired session before forwarding the request.
3. The refresh JWT expires after seven days. `POST /api/v1/auth/refresh` verifies the cookie and atomically replaces the stored hash, extending the session. Reuse of an earlier token is rejected.
4. `POST /api/v1/auth/logout` removes the session matching the refresh cookie and clears both cookies. Changing the password clears both cookies and removes every session for the primary account.

`Session` stores the administrator reference, SHA-256 refresh-token hash, expiration, and timestamps. A TTL index cleans up expired sessions. The bcrypt password field is excluded from Mongoose queries by default and the profile response explicitly selects public profile fields.

## Request boundaries

- `server/src/config/env.js` derives the browser origins from `CLIENT_URL` and `ADMIN_URL`. CORS allows those origins. The CSRF middleware requires the `ADMIN_URL` origin for state-changing authentication and protected admin requests.
- `admin/src/api/axiosInstance.js` sends cookies and shares one refresh request among concurrent `401` responses. An eligible failed request is replayed once after refresh succeeds.
- `ProtectedRoute.jsx` and `PublicRoute.jsx` handle navigation in the admin app. The Express middleware enforces access to data and mutations.

For cookie and deployment requirements, see the [deployment guide](./16-deployment-guide.md). For paths and response bodies, see the [API reference](./07-api-documentation.md).
