# 03. Technology Stack

This document defines the **approved technology stack**, **architectural patterns**, and **strictly prohibited technologies** across all three applications in the Miaansh Aviation repository.

---

## 1. Core Language & Module System

| Aspect | Standard |
| :--- | :--- |
| **Language** | JavaScript (ES2022+) |
| **Module System** | ES Modules (`"type": "module"` in `package.json`, `import`/`export`) |

---

## 2. Frontend Stack (`admin/` and `client/`)

| Category | Approved Technology | Purpose |
| :--- | :--- | :--- |
| **Framework & Build Tool** | React.js (`^19.x`) + Vite | Fast HMR development and production bundling |
| **Styling** | Tailwind CSS | Utility-first styling and responsive design |
| **UI Component Primitives** | `shadcn/ui` | Accessible, composable UI primitives in `src/components/ui/` |
| **Icons** | `lucide-react` | Consistent vector iconography |
| **Routing** | `react-router-dom` | Declarative client-side routing and route guards |
| **State Management** | React Hooks + Context API | Local component state, custom feature hooks, and global contexts (`AuthContext`, `SettingsContext`) |
| **HTTP Client** | `axios` | Centralized `axiosInstance.js` with interceptors and cookie credentials |
| **Forms** | `react-hook-form` | Performant controlled/uncontrolled form state |
| **Validation** | `zod` | Client-side schema validation aligned with backend Zod schemas |
| **Animation** | CSS transitions and keyframes | Respect reduced motion settings |
| **Article editing** | Tiptap | Rich text and structured editorial blocks |
| **Architecture Pattern** | Feature-Based Architecture | Self-contained feature folders (`api/`, `components/`, `hooks/`, `pages/`, `schemas/`) |

---

## 3. Backend Stack (`server/`)

| Category | Approved Technology | Purpose |
| :--- | :--- | :--- |
| **Runtime** | Node.js (LTS) | Server-side JavaScript execution |
| **Web Framework** | Express.js | Routing, middleware pipeline, REST API handlers |
| **Database & ODM** | MongoDB + Mongoose | Document persistence, schema modeling, indexing |
| **Authentication** | JWT + HTTP-only cookies | Session-backed access & refresh authentication |
| **Authorization** | Single-admin middleware | Verify the administrator and active session |
| **Password Hashing** | `bcrypt` | Salted cryptographic password hashing |
| **Media** | Multer and Sharp | Local files referenced by MongoDB Media IDs |
| **File Uploads** | `multer` | Multipart form-data parsing for image/media uploads |
| **Validation** | `zod` | Request `body`, `params`, and `query` schema validation |
| **Security Middleware** | `helmet`, `cors`, `express-rate-limit` | HTTP security headers, origin whitelisting, and abuse throttling |
| **Architecture Pattern** | Controller–Service–Model | Clear separation between HTTP transport, business logic, and data access |

---

## 4. Strictly Prohibited Technologies

> [!CAUTION]
> The following technologies are **strictly not allowed** anywhere in `server/`, `admin/`, or `client/`. AI agents and developers must never install, import, or configure them.

| Prohibited Technology | Approved Replacement |
| :--- | :--- |
| **TypeScript** (`.ts`, `.tsx`, `tsconfig.json`) | JavaScript (ES Modules, `.js`, `.jsx`, `jsconfig.json`) |
| **TanStack Query** (`@tanstack/react-query`) | Custom feature hooks (`usePages`, `useServices`, etc.) + Axios + React Hooks / Context |
| **Nodemailer** | None (do not add email sending without explicit stakeholder approval) |
| **Sonner** | `shadcn/ui` Alert/Dialog/Toast primitives or inline feedback components |
| **React Icons** (`react-icons`) | `lucide-react` |

---

## 5. Policy on Additional Dependencies

- Do **not** introduce additional third-party libraries (e.g., Redux, Zustand, Yup, Joi, Express-Validator, Quill/TipTap, or AWS SDK) without:
  1. Explaining why the approved stack cannot satisfy the requirement.
  2. Receiving explicit user approval before installation.
- Keep `package.json` minimal, auditable, and synchronized across environments.
