# 14. Coding Standards

These coding standards apply across `server/`, `admin/`, and `client/` to ensure consistency, readability, and zero duplication.

---

## 1. Language & Module Standards

- **JavaScript (ES Modules) only:** Use `import`/`export` syntax everywhere. Ensure `"type": "module"` in `package.json`.
- **No TypeScript:** Do not create `.ts`/`.tsx` files or `tsconfig.json`.
- **Linting:** Follow each frontend's `eslint.config.js` rules and resolve warnings before completing tasks.

---

## 2. Naming Conventions

| Artifact | Convention | Example |
| :--- | :--- | :--- |
| **React Components & Pages** | PascalCase `.jsx` | `HeroSection.jsx`, `ServicesPage.jsx` |
| **React Hooks** | `use` + PascalCase `.js` | `useBanners.js`, `usePermission.js` |
| **Frontend APIs & Schemas** | camelCase `.js` | `pageApi.js`, `page.schema.js` |
| **Backend Module Files** | `<domain>.<layer>.js` | `banner.controller.js`, `banner.service.js`, `banner.model.js`, `banner.validator.js` |
| **Variables & Functions** | camelCase | `fetchPageContent`, `activeSectionCount` |
| **Constants & Enums** | UPPER_SNAKE_CASE | `PAGE_KEYS.HOME`, `SECTION_TYPES` |
| **Feature & Module Folders** | kebab-case | `activity-logs/`, `blogs/` |

---

## 3. Backend Coding Standards (`server/`)

1. **Strict Separation of Concerns:**
   - **Routes:** Route paths and middleware binding only.
   - **Controllers:** Wrapped in `asyncHandler`; parse request inputs, call service, return `new ApiResponse(...)`. Zero direct Mongoose calls.
   - **Services:** Business logic, validation checks, database operations, and `throw new ApiError(...)`.
   - **Models:** Schema definition, virtuals, and indexes only.
2. **Centralized Utilities:** Always use `ApiResponse.js`, `ApiError.js`, `asyncHandler.js`, `pagination.js`, `generateSlug.js`, and `logger.js` rather than duplicating response/error boilerplate.
3. **Configuration Isolation:** Read `process.env` only inside `src/config/env.js`; import the validated `env` object everywhere else.

---

## 4. Frontend Coding Standards (`admin/` & `client/`)

1. **Feature-Based Isolation:** Place feature-specific API calls, components, hooks, pages, and Zod schemas inside `src/features/<feature>/`. Promote components to `src/shared/` only when reused across multiple features.
2. **Centralized API Access:** Never call `fetch()` or raw `axios` inside components; always use `src/api/axiosInstance.js` via `feature/api/*Api.js`.
3. **Reusable Form & UI Wrappers:** Use `admin/src/shared/forms/` (`FormInput`, `FormSelect`, `FormSwitch`, `FormTextarea`) with React Hook Form + Zod instead of duplicating form field markup.
4. **Clean Component Boundaries:** Keep JSX components focused and shallow. Extract data-fetching and state orchestration into feature hooks (`use*.js`).
5. **No Duplicate Code:** Extract shared formatters (`formatDate.js`, `getErrorMessage.js`) and UI states (`Loader`, `EmptyState`, `ErrorState`).

---

## 5. Documentation Maintenance Rule

- Whenever an API endpoint, request/response contract, Mongoose schema, or environment variable is added or modified during implementation, update the corresponding file in `docs/` (`06-database-design.md`, `07-api-documentation.md`, `16-deployment-guide.md`, `18-task-tracker.md`) in the same task.
