# 01. Project Overview — Miaansh Aviation

## 1. Introduction

**Miaansh Aviation** is a dynamic corporate aviation web platform composed of a public-facing website, a dedicated Admin Dashboard and Content Management System (CMS), and a modular REST API backend.

This documentation suite establishes the complete technical, architectural, security, and delivery blueprint **prior to application implementation** (Phase 0).

---

## 2. Project Objectives

1. **Dynamic Content Management Without Code Changes**
   - Empower administrators and authorized staff to update page titles, section headings, subheadings, descriptions, banners, images, CTA button labels/links, section visibility, section display order, aviation services, and contact details directly from the Admin Dashboard.
2. **Design-Fidelitous Public Website**
   - Deliver a responsive public aviation website faithful to the approved Figma design without introducing an unrestricted drag-and-drop page builder.
3. **Structured Section-Driven Rendering**
   - Render CMS-managed pages via a predictable `SectionRenderer` and `sectionRegistry` architecture on the client, backed by schema-validated section payloads on the server.
4. **Secure Role-Based Administration**
   - Protect all administrative endpoints with JWT authentication (HTTP-only cookies), active session tracking, and Role-Based Access Control (RBAC).
5. **Clean Modular Codebase**
   - Maintain three independent applications (`server/`, `admin/`, `client/`) inside a single repository using JavaScript (ES Modules), Feature-Based Architecture on the frontends, and Controller–Service–Model architecture on the backend.

---

## 3. Repository Scope

| Directory / File | Role | Runtime / Port |
| :--- | :--- | :--- |
| `client/` | Public-facing Miaansh Aviation website (React + Vite) | Port `5173` |
| `admin/` | Admin Dashboard and CMS (React + Vite) | Port `5174` |
| `server/` | REST API backend (Node.js + Express + MongoDB) | Port `5000` |
| `docs/` | Authoritative technical documentation (`01`–`18`) | Documentation |
| `AGENTS.md` | Mandatory instructions and guardrails for AI coding agents | Governance |
| `README.md` | Repository introduction, setup overview, and doc index | Entrypoint |

---

## 4. Core Functional Domains

```mermaid
flowchart LR
    U["Public Visitor"] --> C["client (Port 5173)"]
    A["Admin / Staff"] --> AD["admin (Port 5174)"]
    C -->|"GET /api/v1/*"| S["server REST API (Port 5000)"]
    AD -->|"/api/v1/auth/* & /api/v1/admin/*"| S
    S --> DB[("MongoDB")]
    S --> MS[("Media Storage (TBD)")]
```

- **Authentication & Access Control**: Login, logout, token refresh, session management, users, roles, permissions, and admin profile.
- **Dynamic CMS**: Pages, dynamic sections, banners, visibility toggles, and display ordering.
- **Aviation Services**: Service catalog, dynamic service details, and charter enquiries.
- **Media Management**: Centralized media uploads, media library, and categorized photo gallery.
- **Content & Engagement**: Categorized blogs, FAQs, testimonials, and contact form submissions.
- **Administration & Site Configuration**: Dashboard metrics, global website settings, and proposed activity logs.

---

## 5. Current Repository Baseline & Pending Decisions

At the start of Phase 0, the repository contains the scaffolded directory/file skeleton across `admin/`, `client/`, and `server/`, with starter Vite configuration in `admin/` (`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`) and `client/` (`package.json`). Application modules, database models, and API routes are **not yet implemented**.

Several key items remain **Pending / Proposed** and require stakeholder confirmation before or during implementation:

| Item | Classification | Status |
| :--- | :--- | :--- |
| Media storage provider (Cloudinary vs. persistent local storage) | Infrastructure | **TBD (Pending)** |
| Production deployment platform | Infrastructure | **TBD (Pending)** |
| Exact Figma design tokens (colors, typography, spacing) | UI / Design | **TBD (Pending verification)** |
| Granular per-action permissions matrix | Security / RBAC | **Proposed** |
| Admin activity logs (`activity-logs`) | Audit / Admin | **Proposed** |
| Per-page & per-item SEO metadata fields | CMS / SEO | **Proposed** |
| Legal pages (`PrivacyPolicyPage`, `TermsPage`) | Content / Client | **Proposed** |

---

## 6. Related Documents

- [02. Project Requirements](./02-project-requirements.md)
- [03. Technology Stack](./03-technology-stack.md)
- [04. System Architecture](./04-system-architecture.md)
- [05. Folder Structure](./05-folder-structure.md)
- [17. Development Roadmap](./17-development-roadmap.md)
- [18. Task Tracker](./18-task-tracker.md)
