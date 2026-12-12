# 04. System Architecture

This document describes the high-level system topology, communication flows between `client/`, `admin/`, and `server/`, and internal layered architectures.

---

## 1. High-Level Topology

Miaansh Aviation is structured as three decoupled applications inside a single monorepo-style workspace:

```mermaid
flowchart TB
    subgraph Browser["Client Browsers"]
        ClientApp["Public Client Website (React + Vite) :5173"]
        AdminApp["Admin Dashboard & CMS (React + Vite) :5174"]
    end

    subgraph Backend["Backend Server :5000"]
        Express["Express.js REST API (/api/v1)"]
        AuthLayer["JWT and HTTP-only cookie middleware"]
        Multer["Multer Upload Pipeline"]
    end

    subgraph Persistence["Data & Assets"]
        Mongo[("MongoDB (Mongoose)")]
        Storage[("Cloudinary media storage")]
    end

    ClientApp -->|"HTTPS/HTTP JSON (/api/v1/*)"| Express
    AdminApp -->|"HTTPS/HTTP JSON + Cookies (/api/v1/auth/*, /api/v1/admin/*)"| Express
    Express --> AuthLayer
    AuthLayer --> Mongo
    Express --> Multer
    Multer --> Storage
```

### Runtime Ports (Development)

| Application | Port | Base URL (Dev) |
| :--- | :--- | :--- |
| `client` (Public Website) | `5173` | `http://localhost:5173` |
| `admin` (Admin Dashboard) | `5174` | `http://localhost:5174` |
| `server` (Backend REST API) | `5000` | `http://localhost:5000/api/v1` |

---

## 2. Backend Layered Architecture (`server/`)

The backend follows a strict **Routes → Middleware → Controller → Service → Model** pipeline:

```mermaid
flowchart LR
    Req["HTTP Request"] --> R["Routes (*.routes.js)"]
    R --> M["Middleware (Auth, CSRF, Validate, RateLimit, Upload)"]
    M --> C["Controller (*.controller.js)"]
    C --> S["Service (*.service.js)"]
    S --> Mod["Model (*.model.js / Mongoose)"]
    Mod --> DB[("MongoDB")]
    C --> Res["ApiResponse / Error Middleware"]
```

### Layer Responsibilities

1. **Routes (`src/routes/` & `src/modules/*/*.routes.js`)**
   - Separate public routes (`/api/v1/*`), auth routes (`/api/v1/auth/*`), and admin routes (`/api/v1/admin/*`).
   - Attach route-level middlewares (authentication, origin checks, validation, upload handling).
2. **Middlewares (`src/common/middlewares/`)**
   - Cross-cutting concerns: JWT and active session verification, Zod request validation, CSRF protection, rate limiting, Multer file upload handling, 404 handling, and global error formatting.
3. **Controllers (`*.controller.js`)**
   - Wrapped in `asyncHandler`.
   - Extract validated inputs (`req.body`, `req.params`, `req.query`, `req.admin`, `req.file`).
   - Delegate business operations to the Service layer and return standardized `ApiResponse` JSON payloads.
   - Must **not** contain direct Mongoose queries or complex business logic.
4. **Services (`*.service.js`)**
   - Encapsulate business rules, slug generation, content sanitization, publication rules, pagination, and Mongoose queries.
   - Throw `ApiError` for domain errors (400, 401, 403, 404, 409).
5. **Models (`*.model.js`)**
   - Define Mongoose schemas, field constraints, relationships (`ObjectId` refs), timestamps, and indexes.

---

## 3. Frontend Architecture (`admin/` and `client/`)

Both `admin/` and `client/` use **Feature-Based Architecture** built with React Hooks, Context API, Axios, React Hook Form, Zod, Tailwind CSS, and `shadcn/ui`.

```mermaid
flowchart TD
    Route["AppRoutes / Route Guards"] --> Page["Feature Page (*Page.jsx)"]
    Page --> Hook["Feature Hook (use*.js) / Context"]
    Hook --> API["Feature API (*Api.js)"]
    API --> Axios["src/api/axiosInstance.js"]
    Page --> Comp["Feature Components & Shared UI"]
    Axios -->|"HTTP + Credentials"| Server["server (/api/v1)"]
```

### Key Architectural Mechanisms

- **Centralized Axios Client (`src/api/axiosInstance.js`)**: Configured with `baseURL` from Vite env (`VITE_API_URL`), `withCredentials: true` for HTTP-only cookies, and response interceptors for unified error normalization and 401 refresh handling (in `admin/`).
- **Dynamic Section Rendering (`client/src/features/cms/`)**: `usePageContent` fetches structured page and section JSON; `SectionRenderer.jsx` maps each section's `type` against `sectionRegistry.js` to render the matching React component in backend-defined display order.
- **Dynamic Section Editing (`admin/src/features/sections/`)**: `editorRegistry.js` maps each section `type` to its dedicated form editor (`HeroEditor`, `AboutEditor`, `FeaturesEditor`, `FounderEditor`, `VisionMissionEditor`, `CTAEditor`, etc.).

---

## 4. Communication & Data Flow Patterns

### 4.1 Public Content Delivery (`client` ↔ `server`)
1. Visitor opens a route (e.g., `/`, `/about`, `/services/:slug`).
2. `client` requests `/api/v1/pages/:slug` (and resource endpoints such as `/api/v1/services`, `/api/v1/banners`, `/api/v1/settings`).
3. `server` filters strictly for published/visible records (`isPublished: true`, `isVisible: true`) and sorts by `order`.
4. `client` renders sections via `SectionRenderer` and `sectionRegistry`.

### 4.2 Authenticated Admin Mutation (`admin` ↔ `server`)
1. Admin authenticates via `POST /api/v1/auth/login`; `server` sets HTTP-only JWT cookies and records the `Session`.
2. Admin mutates a resource (e.g., `PATCH /api/v1/admin/sections/:id`).
3. `server` verifies JWT, checks session validity, enforces admin-origin checks for mutations, validates payload with Zod, sanitizes text/HTML where required, persists to MongoDB, and returns `ApiResponse`.

---

## 5. Pending Architectural Decisions (TBD)

| Decision | Options Under Consideration | Status |
| :--- | :--- | :--- |
| **Media Storage Backend** | Cloudinary CDN vs. persistent local `server/uploads/` disk | **TBD** |
| **Deployment Topology** | Separate static hosting (`client`, `admin`) + Node host (`server`) vs. single VPS behind reverse proxy | **TBD** |
| **Caching Strategy** | HTTP cache headers on public GET endpoints vs. no server cache in v1 | **TBD** |
