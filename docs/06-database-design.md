# 06. Database design

## 1. Relationships

One primary Admin owns sessions. Pages have ordered Sections. Galleries and blogs belong to categories. Service FAQs reference services. Media IDs connect editorial content to local images. Customer enquiries store a service snapshot where applicable. The [Mongoose modules](../server/src/modules/) define the authoritative constraints.

## 2. Authentication

### 2.1 `admins` (`admin.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `accountKey` | `String` | Required, unique, immutable value `primary` |
| `name` | `String` | Required, trimmed |
| `email` | `String` | Required, unique, lowercase |
| `password` | `String` | Required bcrypt hash, `select: false` |
| `avatar` | `ObjectId` | Ref `Media`, nullable (`default: null`) |
| `isActive` | `Boolean` | Default `true` |
| `lastLogin` | `Date` | Updated after successful login |
| `createdAt`, `updatedAt` | `Date` | Mongoose timestamps |

**Indexes:** `{ accountKey: 1 }` (unique), `{ email: 1 }` (unique).

### 2.2 `sessions` (`session.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `admin` | `ObjectId` | Ref `Admin`, required |
| `tokenHash` | `String` | SHA-256 refresh token hash, required and unique |
| `expiresAt` | `Date` | Required; TTL index automatically removes expired sessions |
| `createdAt`, `updatedAt` | `Date` | Mongoose timestamps |

**Indexes:** `{ admin: 1 }`, `{ tokenHash: 1 }` (unique), `{ expiresAt: 1 }` (TTL).

---

## 3. CMS & Media Collections

### 3.1 `pages` (`page.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `title` | `String` | Required |
| `slug` | `String` | Required, unique (`home`, `about-us`, `services`, `contact-us`, etc.) |
| `status` | `String` | Enum (`draft`, `published`), default `draft` |
| `pageKey` | `String` | Fixed page identity, independent of the navigation flag `showInNavigation` |
| `seo` | `Object` | `{ metaTitle, metaDescription, keywords, ogImage, noIndex }` |
| `updatedBy` | `ObjectId` | Ref `Admin` |

**Indexes:** `{ slug: 1 }` (unique), `{ status: 1 }`.

Page banners support an optional `mobileImage` Media reference and up to three structured `buttons`. The existing `subheading` field carries the About banner description.

### 3.2 `sections` (`section.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `page` | `ObjectId` | Ref `Page`, required |
| `type` | `String` | Enum (`hero`, `about`, `features`, `founder`, `vision-mission`, `cta`, `services`, `blogs`, `gallery`, `faq`, `testimonials`, `newsletter`, `enquiry`) |
| `heading` | `String` | Primary section heading |
| `subheading` | `String` | Optional subheading |
| `description` | `String` | Section body copy |
| `content` | `Mixed` | Schema-validated payload matching `sections/schemas/*.schema.js` |
| `order` | `Number` | Required, default `0` |
| `isVisible` | `Boolean` | Default `true`; public API filters `isVisible: true` |

**Indexes:** `{ page: 1, order: 1 }`, `{ page: 1, isVisible: 1 }`.

Homepage section content supports the following optional fields.

| Section type | Field | Persistence |
| --- | --- | --- |
| `features`, `faq` | `content.image` | Nullable Media ObjectId tracked by the existing section `mediaRefs` array |
| `faq` | `content.featuredOnly` | Boolean, default `false` |
| `about` | `content.highlights` | Up to 10 strings or objects with `title` and nullable `icon`, plus an optional `description`. Icon values come from the section icon allowlist |

### 3.3 `banners` (`banner.model.js`)

`foregroundImage` is an optional nullable Media ObjectId with an index. It is independent of the desktop and mobile background references.
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `name` | `String` | Required, admin-friendly identifier |
| `placement` | `String` | Enum: `home-hero`, `promotional` |
| `heading` | `String` | Optional, max 200 |
| `subheading` | `String` | Optional, max 300 |
| `description` | `String` | Optional, max 2000 |
| `desktopImage` | `ObjectId` | Ref `Media`, required |
| `mobileImage` | `ObjectId` | Ref `Media`, optional (`null` allowed) |
| `buttons` | `Array<Object>` | Up to 3 CTA buttons: `label`, `href`, `variant`, `target` |
| `status` | `String` | Enum: `active`, `inactive` |
| `order` | `Number` | Min `0`, max `1000`, display order |
| `startDate` | `Date` | Optional schedule start |
| `endDate` | `Date` | Optional schedule end |
| `createdBy` | `ObjectId` | Ref `Admin`, required |
| `updatedBy` | `ObjectId` | Ref `Admin`, optional |
| `createdAt`, `updatedAt` | `Date` | Mongoose timestamps |

**Indexes:** `{ placement: 1, status: 1, order: 1 }`, `{ desktopImage: 1 }`, `{ mobileImage: 1 }`, `{ createdAt: -1 }`.

### 3.4 `media` (`media.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `title` | `String` | Trimmed, maximum 200 characters |
| `altText` | `String` | Trimmed, maximum 300 characters |
| `archivedAt` | `Date` | Library archive timestamp. Active records have a missing or null value |
| `originalName` | `String` | Required uploaded original filename |
| `publicId` | `String` | Unique stored filename including extension. Combine with folder to locate the file |
| `url` | `String` | Relative delivery path. The API prefixes the configured origin |
| `resourceType` | `String` | `image` or `document` |
| `mimeType` | `String` | JPEG, PNG, WebP, AVIF or PDF MIME type |
| `format` | `String` | Stored file format |
| `size` | `Number` | File size in bytes |
| `width`, `height` | `Number` | Image dimensions |
| `folder` | `String` | General, pages, banners, services, gallery, blogs, testimonials, settings, profile or documents |
| `uploadedBy` | `ObjectId` | Ref `Admin` |
| `createdAt`, `updatedAt` | `Date` | Mongoose timestamps |

**Indexes:** `{ folder: 1, createdAt: -1 }`, `{ createdAt: -1 }`, text index across title, original name, and alt text.

---

## 4. Services

Each service has a unique slug, publication and featured flags, order, thumbnail, banner, overview, highlights, benefits, options, process, CTA, SEO, related service references and Media references. See [service details](service-details.md) for editing and visibility.

## 5. Gallery Collections

#### `gallerycategories` (`categories/category.model.js`)

`icon` is an optional nullable enum (`Helicopter`, `Plane`, `Heart`, `Flower2`, `TrendingUp`, `Map`). It does not reference Media.
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `categoryKey` | `String` | Immutable sparse unique identifier for default categories; custom categories may omit it |
| `name` | `String` | Required, trimmed, maximum 100 characters |
| `slug` | `String` | Required, unique, lowercase, reserved `all` is rejected |
| `description` | `String` | Optional, maximum 1000 characters |
| `coverImage` | `ObjectId` | Ref `Media`, optional |
| `status` | `String` | Enum `active` / `inactive`, default `active` |
| `order` | `Number` | Display order, 0–10000 |
| `createdBy`, `updatedBy` | `ObjectId` | Ref `Admin` |

Indexes: `{ categoryKey: 1 }` sparse unique, `{ status: 1, order: 1 }`, `{ coverImage: 1 }`.

#### `galleries` (`gallery.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `title` | `String` | Required, trimmed, maximum 150 characters |
| `description` | `String` | Optional, maximum 2000 characters |
| `image` | `ObjectId` | Required Ref `Media` |
| `category` | `ObjectId` | Required Ref `GalleryCategory` |
| `altText` | `String` | Optional Media override text, maximum 300 characters |
| `location` | `String` | Optional location text |
| `eventDate` | `Date` | Optional event date |
| `status` | `String` | Enum `active` / `inactive`, default `inactive` |
| `isFeatured` | `Boolean` | Featured gallery filter, default `false` |
| `order` | `Number` | Display order, 0–10000 |
| `createdBy`, `updatedBy` | `ObjectId` | Ref `Admin` |

Indexes: `{ status: 1, order: 1 }`, `{ category: 1, status: 1, order: 1 }`, `{ status: 1, isFeatured: 1, order: 1 }`, `{ image: 1 }`, unique `{ category: 1, image: 1 }`, `{ createdAt: -1 }`.

---

## 6. Blog Collections

### `blogcategories` (`blogs/categories/category.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `name` | `String` | Required, trimmed, maximum 100 characters |
| `slug` | `String` | Required, unique, lowercase; `all` is reserved |
| `description` | `String` | Optional, maximum 1000 characters |
| `coverImage` | `ObjectId` | Ref `Media`, optional |
| `status` | `String` | Enum `active` / `inactive`, default `active` |
| `order` | `Number` | Display order, 0–10000 |
| `createdBy`, `updatedBy` | `ObjectId` | Ref `Admin` |

Indexes: `{ status: 1, order: 1 }`, `{ coverImage: 1 }`.

### `blogs` (`blogs/blog.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `title`, `slug` | `String` | Title required, unique SEO slug, reserved route slugs rejected |
| `excerpt`, `content` | `String` | Excerpt/card summary and sanitized rich-text HTML |
| `featuredImage`, `thumbnail`, `contentImages` | `ObjectId` / `[ObjectId]` | Media references |
| `category` | `ObjectId` | Required Ref `BlogCategory` |
| `author` | `Embedded Object` | Name, designation, Media avatar |
| `tags` | `[String]` | Maximum 15 normalized tags |
| `readingTime` | `Number` | Backend-calculated at 200 words per minute |
| `status` | `String` | Enum `draft` / `published` |
| `isFeatured`, `order` | `Boolean`, `Number` | Featured homepage control and display order |
| `seo` | `Embedded Object` | Meta title, description, keywords, OG image, noIndex |
| `publishedAt` | `Date` | Set when published; cleared when unpublished |
| `createdBy`, `updatedBy` | `ObjectId` | Ref `Admin` |

Indexes: `{ status: 1, publishedAt: -1 }`, `{ category: 1, status: 1, publishedAt: -1 }`, `{ status: 1, isFeatured: 1, order: 1 }`, `{ tags: 1, status: 1 }`, Media reference indexes.

---

## 7. Testimonials Collection

### `testimonials` (`testimonials/testimonial.model.js`)

`coverImage` is an optional nullable Media ObjectId with an index. It is stored separately from `avatar`.
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `name` | `String` | Required, trimmed, maximum 150 characters |
| `designation` | `String` | Optional, maximum 150 characters |
| `company` | `String` | Optional, maximum 150 characters |
| `avatar` | `ObjectId` | Ref `Media`, nullable |
| `message` | `String` | Required, trimmed, maximum 3000 characters |
| `rating` | `Number` | Optional integer 1–5 |
| `status` | `String` | Enum `active` / `inactive`, default `inactive` |
| `isFeatured` | `Boolean` | Featured-filter control, default `false` |
| `order` | `Number` | Display order, 0–1000 |
| `createdBy`, `updatedBy` | `ObjectId` | Ref `Admin` |

Indexes: `{ status: 1, order: 1 }`, `{ status: 1, isFeatured: 1, order: 1 }`, `{ avatar: 1 }`, `{ createdAt: -1 }`.

---

## 8. FAQs Collection

### `faqs` (`faqs/faq.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `question` | `String` | Required, trimmed, maximum 300 characters |
| `answer` | `String` | Required plain text, maximum 5000 characters |
| `scope` | `String` | Enum `general` / `service`, default `general` |
| `service` | `ObjectId` | Ref `Service`, required for service scope, null for general scope |
| `status` | `String` | Enum `active` / `inactive`, default `inactive` |
| `isFeatured` | `Boolean` | Featured FAQ control |
| `order` | `Number` | Display order, 0–1000 |
| `createdBy`, `updatedBy` | `ObjectId` | Ref `Admin` |

Indexes: `{ status: 1, scope: 1, order: 1 }`, `{ service: 1, status: 1, order: 1 }`, `{ status: 1, scope: 1, isFeatured: 1, order: 1 }`, `{ createdAt: -1 }`.

Service deletion is blocked while a FAQ references the service. FAQs may be prepared while a service is draft, but public service FAQs become available only when the service is published.

---

## 9. Enquiries Collection

### `enquiries` (`enquiries/enquiry.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `submissionKey` | `String` | Optional SHA-256 of submission UUID and validated payload. Sparse unique index. Excluded by default |
| `referenceNumber` | `String` | Required, unique, immutable, format `MA-YYYYMMDD-RANDOM` |
| `name`, `email`, `phone` | `String` | Required public customer contact fields |
| `company` | `String` | Optional company name |
| `service`, `serviceTitle` | `ObjectId`, `String` | Optional published Service reference plus immutable display snapshot |
| `departure`, `destination`, `tripType` | `String`, `String`, `Enum` | Charter route and trip type |
| `travelDate`, `returnDate`, `passengers` | `Date`, `Date`, `Number` | Optional charter schedule fields |
| `message` | `String` | Required for Contact Us, optional for charter, maximum 5000 characters |
| `source`, `status` | `Enum`, `Enum` | Submission source and lifecycle status |
| `notes` | Embedded array | Admin-only notes with actor and timestamp |
| `statusHistory` | Embedded array | Previous/current status, actor, timestamp |
| `isRead`, `isArchived` | `Boolean` | Unread and archive workflow controls |
| `consentAccepted`, `consentAcceptedAt` | `Boolean`, `Date` | Required public consent record |
| `updatedBy` | `ObjectId` | Ref `Admin` |

Indexes: `{ isArchived: 1, status: 1, createdAt: -1 }`, `{ isArchived: 1, isRead: 1, createdAt: -1 }`, `{ service: 1 }`, `{ email: 1 }`, `{ phone: 1 }`, `{ createdAt: -1 }`, `{ travelDate: 1 }`.

---

For Contact Us, service selection is required. On existing installations verify the sparse unique index with `db.enquiries.getIndexes()`. Where automatic index creation is disabled, provision `db.enquiries.createIndex({ submissionKey: 1 }, { unique: true, sparse: true })` before relying on concurrent retry protection. Older records need no backfill.

## 10. Contacts Collection

### `contacts` (`contacts/contact.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `referenceNumber` | `String` | Required, unique, immutable, format `MAC-YYYYMMDD-RANDOM` |
| `name`, `email`, `phone` | `String` | Customer contact fields; phone optional |
| `subject`, `message` | `String` | Required subject and customer message |
| `source` | `String` | Enum `contact`, `home`, `other` |
| `status` | `String` | Enum `new`, `in-review`, `responded`, `closed` |
| `isRead`, `isArchived` | `Boolean` | Read/unread and archive workflow controls |
| `notes` | Embedded array | Admin-only note, actor, timestamp |
| `statusHistory` | Embedded array | Status transition, actor, timestamp |
| `consentAccepted`, `consentAcceptedAt` | `Boolean`, `Date` | Required public consent record |
| `updatedBy` | `ObjectId` | Ref `Admin` |

Indexes: `{ isArchived: 1, status: 1, createdAt: -1 }`, `{ isArchived: 1, isRead: 1, createdAt: -1 }`, `{ email: 1 }`, `{ createdAt: -1 }`.

---

## 11. Website Settings Collection

### `settings` (`settings/settings.model.js`)
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `key` | `String` | Required, unique, immutable singleton key `global` |
| `general` | Embedded object | Site name, tagline, description |
| `branding` | Embedded object | Logo, footer logo, favicon Media references |
| `contact` | Embedded object | Up to 5 phones/emails and WhatsApp |
| `office` | Embedded object | Address, city, state, country, postal code, hours, map URL |
| `social` | Embedded object | Facebook, Instagram, LinkedIn, YouTube, X HTTPS links |
| `header` | Embedded object | Navigation/CTA visibility and CTA content |
| `footer` | Embedded object | Description, copyright, social/contact visibility, quick links |
| `seo` | Embedded object | Global meta title/description, keywords, OG Media, noIndex |
| `legal` | Embedded object | Plain-text privacy policy/terms and last-updated timestamp |
| `configuration` | Embedded object | Maintenance mode/message and announcement bar |
| `mediaRefs` | `[ObjectId]` | Existing Media references for usage checks |
| `revision` | `Number` | Optimistic singleton update version |
| `updatedBy` | `ObjectId` | Ref `Admin` |

Indexes: `{ key: 1 }` unique, `{ mediaRefs: 1 }`.

## 12. Newsletter subscriptions

`newsletters` stores a unique normalized email, source (blogs or article), consent and timestamp, privacy text snapshot, status and subscription and opt-out dates. Subscriber records are separate from newsletter presentation in Sections. Preserve opt-outs during imports and restores.
