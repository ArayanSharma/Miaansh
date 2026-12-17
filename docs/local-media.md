# Local media operations

## Configuration

Run server commands from `server/`. Install dependencies with `npm ci` on the target OS, including native optional dependencies for Sharp. Use a MongoDB replica set for transactional multi-file uploads and migration. A single-node replica set works in development.

| Setting | Development | Production |
| --- | --- | --- |
| `UPLOAD_DIR` | Defaults to `uploads` relative to `server/` | Required absolute path on a mounted persistent volume outside the application release |
| `PUBLIC_API_ORIGIN` | Defaults to `http://localhost:<PORT>` | External HTTPS origin of the API without credentials, path or query |
| Both frontend apps' `VITE_API_BASE_URL` | `http://localhost:5000/api/v1` | The public API origin followed by `/api/v1` |

Mount the same storage on every API instance before startup. Verify the mount survives a redeploy. An absolute path alone cannot guarantee persistence. Restrict write access to the API service account using OS permissions or Windows ACLs. Disable execution and directory listing. Keep custom paths outside Git and web roots. The default directory is ignored. A clone or MongoDB dump alone does not include the files.

Forward `/uploads/` and `/api/` to Express. Never publish the whole volume through the proxy. Allow a little over 25 MiB per multipart request at the proxy and set upload timeouts. Monitor free space, filesystem errors, untracked files and backup freshness.

## Requests and data

The admin Media Library continues to use the existing image endpoints. Authentication, admin origin checks and upload rate limiting precede Multer. The API stages files in `.staging` and checks the destination against the module allowlist. Image uploads allow up to five JPEG, PNG, WebP or AVIF still images per batch, each at most 5 MiB and 40 megapixels. New images are decoded, oriented and re-encoded. The migration preserves original image bytes. Replacement generates a fresh URL, so a previously copied public link can expire.

The existing Media document keeps its ObjectId and CMS relationships. `publicId` is now the randomly generated stored filename. `folder/publicId` is the relative filesystem path. `url` is the relative delivery path. The API adds its origin when serializing responses. `originalName`, `mimeType`, `size`, timestamps, image dimensions, title, alt text and uploader retain their existing roles. The only enum extensions are `document` and `documents`.

Use the [authenticated document endpoints](07-api-documentation.md) for one private PDF up to 5 MiB. The image picker excludes documents. Downloads require a live session and use attachment disposition. Only plain PDFs with classic cross-reference tables are supported. The signature and content checks reject common active content, encrypted files and object streams. They do not provide malware scanning. Keep intake limited to trusted administrators and scan externally sourced documents before upload.

Media replacement checks the previous filename to reject conflicting updates. Deletion archives the metadata after checking CMS references including drafts. A referenced file returns 409. Old bytes are removed only after MongoDB confirms the change and no active Media record owns the filename. If database acknowledgement is ambiguous or a file stays locked, preserve the file and investigate the cleanup warning using the verification command below.

## Migration and rollback

1. Freeze editorial writes, verify the database and volume, and take the coordinated backup below. Check that the legacy originals are publicly retrievable at their versioned HTTPS image URLs. Review any legacy URLs embedded directly in content separately.
2. Run `npm run media:migrate`. It stages original bytes and private per-ID JSON manifests in the uploads volume. It checks size, SHA-256 on disk, type, dimensions and full decoding before allowing a database update. A failed check stops the switch. Inspect the reported ID, restore the correct original if necessary and rerun. Never edit the hashes to force acceptance.
3. Run `npm run media:migrate -- --apply`. A single transaction updates only the stored filename and relative URL. Changed records abort the transaction. The remote originals are retained. Repeating the command on the migrated volume leaves already-local rows unchanged.
4. Run `npm run media:migrate -- --verify`. Confirm zero remote records and review any untracked files. The check skips intentionally archived local rows and compares migrated originals with their manifest hashes. New or replaced images are checked for size, dimensions and decoding. Verify public images and authenticated downloads over HTTP before reopening writes. For production append `--production` after the npm argument separator on each command, including `npm run media:migrate -- --production` for staging.
5. For rollback before reopening writes, restore the pre-switch database and matching server version and configuration from secure backups. The private `.migration/<Media ID>.json` files also record both sets of identifiers for reconciliation. Never restore stale references over subsequently edited content. Keep rollback material protected and retire old credentials in the provider console after the rollback window.

## Backup and recovery

- Stop mutations and drain pending requests. Record the application revision and snapshot time. Take a consistent MongoDB snapshot or use `mongodump` with a protected connection configuration. Snapshot the matching uploads volume, including hidden migration manifests and private documents. Verify that staging is empty. Keep encrypted copies off-host with restricted access, retention and file checksums. Store secrets separately.
- Restore both snapshots into an isolated environment first. Use a fresh database or `mongorestore` into an empty target. Mount the matching file snapshot, restore owner and access permissions, configure the origin and verify file checksums. Run the verification command and test a sample of public pages, protected document downloads, image replacement and archival with disposable data.
- Switch traffic only after those checks pass. Keep the previous pair of snapshots available. For interrupted uploads, run verification with writes stopped. Compare any reported untracked file with the database, staging activity and manifests before manually quarantining it. Verification never deletes files.
