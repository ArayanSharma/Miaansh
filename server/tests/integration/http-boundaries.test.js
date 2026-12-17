import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";

import { mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

const adminOrigin = "https://admin.example.test";
const clientOrigin = "https://www.example.test";

Object.assign(process.env, {
  NODE_ENV: "production",
  MONGODB_URI: "mongodb://127.0.0.1:27017/miaansh_test",
  CLIENT_URL: clientOrigin + "/",
  ADMIN_URL: adminOrigin + "/",
  ADMIN_NAME: "Test Admin",
  ADMIN_EMAIL: "admin@example.test",
  ADMIN_PASSWORD: "fixture-admin-password",
  JWT_ACCESS_SECRET: "local-test-access-secret-do-not-use",
  JWT_REFRESH_SECRET: "local-test-refresh-secret-do-not-use",
  UPLOAD_DIR: await mkdtemp(join(tmpdir(), "miaansh-files-")),
  PUBLIC_API_ORIGIN: "https://api.example.test",
});

const { default: app } = await import("../../src/app.js");
const { Admin } = await import("../../src/modules/auth/admin.model.js");
const { Session } = await import("../../src/modules/auth/session.model.js");
const { generateAccessToken } = await import("../../src/modules/auth/auth.utils.js");
const { Media } = await import("../../src/modules/media/media.model.js");
const { Enquiry } = await import("../../src/modules/enquiries/enquiry.model.js");
const { Contact } = await import("../../src/modules/contacts/contact.model.js");
const { Banner } = await import("../../src/modules/banners/banner.model.js");
const { Page } = await import("../../src/modules/pages/page.model.js");
const { Settings } = await import("../../src/modules/settings/settings.model.js");
const { Section } = await import("../../src/modules/sections/section.model.js");
const { initializeStorage, uploadRoot } = await import("../../src/config/storage.js");

let server;
let baseUrl;

before(async () => {
  await initializeStorage();
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  baseUrl = "http://127.0.0.1:" + server.address().port + "/api/v1";
});

after(async () => {
  if (server?.listening) {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  }
  await rm(uploadRoot, { recursive: true, force: true });
});

function request(path, { method = "GET", origin = adminOrigin, body, cookies } = {}) {
  const headers = { Origin: origin };
  if (cookies) headers.Cookie = cookies;
  if (body) headers["Content-Type"] = "application/json";

  return fetch(baseUrl + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
}

function readCookies(response) {
  return response.headers.getSetCookie().map((value) => value.split(";")[0]).join("; ");
}

test("both configured origins can read API responses and only the admin origin can mutate auth", async () => {
  for (const origin of [clientOrigin, adminOrigin]) {
    const preflight = await fetch(baseUrl + "/auth/login", {
      method: "OPTIONS",
      headers: { Origin: origin, "Access-Control-Request-Method": "POST" },
    });
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers.get("access-control-allow-origin"), origin);
    assert.equal(preflight.headers.get("access-control-allow-credentials"), "true");
  }

  const allowed = await request("/auth/login", { method: "POST", body: {} });
  assert.equal(allowed.status, 400);
  assert.equal((await allowed.json()).message, "Validation failed");

  const publicOrigin = await request("/auth/login", { method: "POST", origin: clientOrigin });
  assert.equal(publicOrigin.status, 403);
  const unlistedOrigin = await request("/auth/login", { method: "POST", origin: "https://other.example.test" });
  assert.equal(unlistedOrigin.status, 403);
  assert.equal(unlistedOrigin.headers.get("access-control-allow-origin"), null);
});

test("admin modules require authentication and health reports a disconnected database", async () => {
  const modules = ["media", "pages", "banners", "services", "gallery", "blogs", "testimonials", "faqs", "enquiries", "contacts", "settings", "newsletters"];
  for (const feature of modules) {
    const response = await request("/admin/" + feature);
    assert.equal(response.status, 401, feature);
    assert.equal(response.headers.get("cache-control"), "no-store", feature);
    assert.equal((await response.json()).message, "Authentication required", feature);
  }

  const health = await request("/health");
  assert.equal(health.status, 503);
  assert.equal((await health.json()).data.database, "disconnected");
  assert.equal((await request("/missing-route")).status, 404);
});

test("production error responses and logs exclude internal error details", async (t) => {
  const internalError = new Error("private fixture from the database");
  internalError.errors = [{ customer: "synthetic personal data" }];

  t.mock.method(Admin, "findOne", () => ({
    select: async () => { throw internalError; },
  }));
  const log = t.mock.method(console, "error", () => {});

  const response = await request("/auth/login", {
    method: "POST",
    body: { email: "admin@example.test", password: "synthetic-test-password" },
  });
  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), {
    success: false,
    statusCode: 500,
    message: "Internal server error",
    errors: [],
  });
  assert.deepEqual(log.mock.calls[0].arguments, [
    "API request failed",
    { statusCode: 500, method: "POST", route: "/login" },
  ]);
});

test("login, refresh rotation, logout and password change use the single-admin session contract", async (t) => {
  const email = "admin@example.test";
  const currentPassword = "local-test-password";
  const newPassword = "updated-test-password";
  const admin = {
    _id: new mongoose.Types.ObjectId(),
    name: "Test Admin",
    email,
    isActive: true,
    password: await bcrypt.hash(currentPassword, 4),
    save: async () => {},
    populate: async () => admin,
  };
  const sessions = new Map();

  t.mock.method(Admin, "findOne", (filter) => {
    assert.deepEqual(filter, { email, accountKey: "primary" });
    return { select: async () => admin };
  });
  t.mock.method(Admin, "findById", () => ({
    then: (resolve) => Promise.resolve(admin).then(resolve),
    select: async () => admin,
    populate: async () => admin,
  }));
  t.mock.method(Admin, "updateOne", async (filter, update) => {
    assert.equal(filter.password, admin.password);
    admin.password = update.$set.password;
    return { modifiedCount: 1 };
  });
  t.mock.method(Session, "create", async (session) => {
    sessions.set(String(session._id), session);
  });
  t.mock.method(Session, "findOne", async (filter) => sessions.get(String(filter._id)));
  t.mock.method(Session, "findOneAndUpdate", async (filter, update) => {
    const session = sessions.get(String(filter._id));
    if (session?.tokenHash !== filter.tokenHash) return null;
    Object.assign(session, update.$set);
    return session;
  });
  t.mock.method(Session, "deleteOne", async ({ tokenHash }) => {
    for (const [id, session] of sessions) {
      if (session.tokenHash === tokenHash) sessions.delete(id);
    }
  });
  t.mock.method(Session, "deleteMany", async () => sessions.clear());

  const signIn = (password) => request("/auth/login", { method: "POST", body: { email, password } });
  const login = await signIn(currentPassword);
  assert.equal(login.headers.get("cache-control"), "no-store");
  assert.equal(login.status, 200);
  assert.equal((await login.json()).data.password, undefined);
  const loginCookies = login.headers.getSetCookie();
  assert.equal(loginCookies.length, 2);
  for (const cookie of loginCookies) assert.match(cookie, /; HttpOnly; Secure; SameSite=Strict/);

  const initialCookies = readCookies(login);
  assert.equal((await request("/auth/me", { cookies: initialCookies })).status, 200);

  const refresh = await request("/auth/refresh", { method: "POST", cookies: initialCookies });
  assert.equal(refresh.status, 200);
  const rotatedCookies = readCookies(refresh);
  assert.notEqual(rotatedCookies, initialCookies);
  assert.equal((await request("/auth/refresh", { method: "POST", cookies: initialCookies })).status, 401);

  const logout = await request("/auth/logout", { method: "POST", cookies: rotatedCookies });
  assert.equal(logout.status, 200);
  assert.match(logout.headers.getSetCookie()[0], /^accessToken=;/);
  assert.equal((await request("/auth/me", { cookies: rotatedCookies })).status, 401);

  const secondCookies = readCookies(await signIn(currentPassword));
  const change = await request("/auth/change-password", {
    method: "PATCH",
    cookies: secondCookies,
    body: { currentPassword, newPassword },
  });
  assert.equal(change.status, 200);
  assert.equal((await request("/auth/me", { cookies: secondCookies })).status, 401);
  assert.equal((await signIn(currentPassword)).status, 401);
  assert.equal((await signIn(newPassword)).status, 200);
});

test("media batches validate every file before uploading and preserve the validated image type", async (t) => {
  const adminId = new mongoose.Types.ObjectId();
  const sessionId = new mongoose.Types.ObjectId();
  t.mock.method(Admin, "findById", async () => ({ _id: adminId, isActive: true }));
  t.mock.method(Session, "findOne", async () => ({ _id: sessionId }));
  t.mock.method(Media.db, "transaction", callback => callback({}));
  const insert = t.mock.method(Media, "insertMany", async records => records);
  const png = await createPng();
  const fakeImage = new Blob(["plain text supplied as an image"], { type: "image/png" });
  const cookies = "accessToken=" + generateAccessToken(adminId, sessionId);

  function upload(...images) {
    const body = new FormData();
    images.forEach((image, index) => body.append("images", image, "fixture-" + index + "." + image.type.split("/")[1]));
    return fetch(baseUrl + "/admin/media/upload-multiple", {
      method: "POST",
      headers: { Origin: adminOrigin, Cookie: cookies },
      body,
    });
  }

  const invalid = await upload(png, fakeImage);
  assert.equal(invalid.status, 415);
  assert.equal(insert.mock.callCount(), 0);
  assert.deepEqual(await readdir(join(uploadRoot, "general")), []);

  const avif = new Blob([await sharp({ create: { width: 8, height: 4, channels: 3, background: "blue" } })
    .avif().toBuffer()], { type: "image/avif" });
  const valid = await upload(png, avif);
  assert.equal(valid.status, 201);
  const records = (await valid.json()).data;
  assert.deepEqual(records.map((record) => record.mimeType), ["image/png", "image/avif"]);
  assert.deepEqual(records.map((record) => record.originalName), ["fixture-0.png", "fixture-1.avif"]);
  assert.deepEqual(await readdir(join(uploadRoot, ".staging")), []);
  assert.equal(insert.mock.callCount(), 1);
  assert.notEqual(records[0].publicId, records[1].publicId);
});

test("a transaction abort cleans up all prepared images", async t => {
  const { uploadMultipleMedia } = await import("../../src/modules/media/media.service.js");
  const png = await createPng();
  const files = [];
  for (const name of ["first.png", "second.png"]) {
    const path = join(uploadRoot, ".staging", name);
    await writeFile(path, Buffer.from(await png.arrayBuffer()));
    files.push({ path, originalname: name, mimetype: png.type });
  }
  t.mock.method(Media.db, "transaction", callback => callback({}));
  t.mock.method(Media, "insertMany", async () => { throw new Error("Transaction aborted"); });
  t.mock.method(Media, "exists", async () => null);
  await assert.rejects(uploadMultipleMedia(files, { folder: "blogs" }, new mongoose.Types.ObjectId()), /aborted/);
  assert.deepEqual(await readdir(join(uploadRoot, "blogs")), []);
  assert.deepEqual(await readdir(join(uploadRoot, ".staging")), []);
});


async function createPng() {
  const bytes = await sharp({ create: { width: 8, height: 4, channels: 3, background: "red" } }).png().toBuffer();
  return new Blob([bytes], { type: "image/png" });
}

function adminSession(t) {
  const adminId = new mongoose.Types.ObjectId();
  const sessionId = new mongoose.Types.ObjectId();
  t.mock.method(Admin, "findById", async () => ({ _id: adminId, isActive: true }));
  t.mock.method(Session, "findOne", async () => ({ _id: sessionId }));
  return "accessToken=" + generateAccessToken(adminId, sessionId);
}

function sendUpload(path, cookie, file, folder) {
  const pdf = file.type === "application/pdf";
  const body = new FormData();
  body.append(pdf ? "document" : "image", file, pdf ? "terms.pdf" : "aircraft.png");
  if (folder) body.append("folder", folder);
  return fetch(baseUrl + "/admin/media/" + path, {
    method: path.includes("replace") ? "PATCH" : "POST",
    headers: { Origin: adminOrigin, Cookie: cookie },
    body,
  });
}

test("images use public URLs, restrict mutations and survive a failed replacement", async t => {
  const cookies = adminSession(t);
  const png = await createPng();
  let saved;
  t.mock.method(Media, "create", async record => (saved = record));
  t.mock.method(Media, "findOne", async () => saved);
  t.mock.method(Media, "exists", async query => saved?.publicId === query.publicId);
  assert.equal((await sendUpload("upload", "", png)).status, 401);
  assert.equal((await sendUpload("upload", cookies, png, "../general")).status, 400);
  const created = await sendUpload("upload", cookies, png, "services");
  assert.equal(created.status, 201);
  const image = (await created.json()).data;
  assert.equal(image.url, "https://api.example.test/uploads/services/" + image.publicId);
  const url = new URL(saved.url, baseUrl);
  const response = await fetch(url);
  assert.equal(response.headers.get("cross-origin-resource-policy"), "cross-origin");
  assert.equal(response.headers.get("content-type"), "image/png");
  assert.equal((await response.arrayBuffer()).byteLength, image.size);

  const replacement = image._id + "/replace";
  const update = t.mock.method(Media, "findOneAndUpdate", async () => { throw new Error("DB failure"); });
  const failed = await sendUpload(replacement, cookies, png);
  assert.equal(failed.status, 500);
  assert.deepEqual(await readdir(join(uploadRoot, "services")), [image.publicId]);
  update.mock.mockImplementation(async (filter, changes) => (saved = { ...saved, ...changes.$set }));
  const updated = await sendUpload(replacement, cookies, png);
  assert.equal(updated.status, 200);
  assert.equal((await updated.json()).data._id, image._id);
  assert.notEqual(saved.publicId, image.publicId);
  assert.equal((await fetch(url)).status, 404);

  const target = "/admin/media/" + image._id;
  assert.equal((await request(target, { method: "DELETE" })).status, 401);
  let inUse = true;
  t.mock.method(Media.db, "model", name => ({ exists: async () => name === "Blog" && inUse }));
  t.mock.method(Media, "updateOne", async () => {
    saved = null;
    return { modifiedCount: 1 };
  });
  assert.equal((await request(target, { method: "DELETE", cookies })).status, 409);
  assert.deepEqual(await readdir(join(uploadRoot, "services")), [saved.publicId]);
  inUse = false;
  assert.equal((await request(target, { method: "DELETE", cookies })).status, 200);
  assert.deepEqual(await readdir(join(uploadRoot, "services")), []);
});

test("a failed insert and an oversized file leave no public files", async t => {
  const cookies = adminSession(t);
  t.mock.method(Media, "create", async () => { throw new Error("DB failure"); });
  t.mock.method(Media, "exists", async () => null);
  const failed = await sendUpload("upload", cookies, await createPng(), "gallery");
  assert.equal(failed.status, 500);
  const big = new Blob([new Uint8Array(5 * 1024 * 1024 + 1)], { type: "image/png" });
  assert.equal((await sendUpload("upload", cookies, big, "gallery")).status, 413);
  assert.deepEqual(await readdir(join(uploadRoot, "gallery")), []);
  assert.deepEqual(await readdir(join(uploadRoot, ".staging")), []);
});

test("documents reject active content, require authentication and never use the static route", async t => {
  const cookies = adminSession(t);
  let saved;
  t.mock.method(Media, "create", async record => (saved = record));
  t.mock.method(Media, "findOne", async () => saved);
  function pdf(action) {
    const header = "%PDF-1.4\n1 0 obj\n<< /Type /Catalog " + action + " >>\nendobj\n";
    const tail = "xref\n0 2\n0000000000 65535 f \n0000000009 00000 n \ntrailer\n<< /Size 2 /Root 1 0 R >>\nstartxref\n";
    return new Blob([header, tail, String(header.length), "\n%%EOF\n"], { type: "application/pdf" });
  }
  assert.equal((await sendUpload("documents", cookies, pdf("/J#53 (test)"))).status, 415);
  const file = pdf("");
  const uploaded = await sendUpload("documents", cookies, file);
  assert.equal(uploaded.status, 201);
  const route = "/admin/media/" + saved._id + "/file";
  assert.equal((await request(route)).status, 401);
  const download = await request(route, { cookies });
  assert.equal(download.status, 200);
  assert.match(download.headers.get("content-disposition"), /^attachment/);
  assert.equal(await download.text(), await file.text());
  for (const folder of ["documents", ".staging", ".migration", "..%2Fdocuments"]) {
    assert.equal((await fetch(new URL("/uploads/" + folder + "/" + saved.publicId, baseUrl))).status, 404);
  }
});

test("public hero banners require a published page, visible hero and active schedule", async (t) => {
  const pageId = new mongoose.Types.ObjectId();
  let pagePublished = false;
  let heroVisible = false;
  const banner = { heading: "Scheduled banner", desktopImage: { url: "https://media.example.test/banner.png" } };

  t.mock.method(Page, "findOne", (filter) => {
    assert.deepEqual(filter, { pageKey: "home", status: "published" });
    return { select: () => ({ lean: async () => pagePublished ? { _id: pageId } : null }) };
  });
  t.mock.method(Section, "exists", async (filter) => {
    assert.deepEqual(filter, { page: pageId, sectionKey: "hero", isVisible: true });
    return heroVisible;
  });
  const findBanners = t.mock.method(Banner, "find", (filter) => {
    const now = filter.$and[0].$or[1].startDate.$lte;
    assert.ok(now instanceof Date);
    assert.deepEqual(filter, {
      placement: "home-hero",
      status: "active",
      $and: [
        { $or: [{ startDate: null }, { startDate: { $lte: now } }] },
        { $or: [{ endDate: null }, { endDate: { $gt: now } }] },
      ],
    });
    return {
      select() { return this; },
      populate() { return this; },
      sort() { return this; },
      lean: async () => [banner, { heading: "Missing desktop image" }],
    };
  });

  async function readBanners() {
    const response = await request("/banners?placement=home-hero", { origin: clientOrigin });
    assert.equal(response.status, 200);
    return (await response.json()).data;
  }

  assert.deepEqual(await readBanners(), []);
  pagePublished = true;
  assert.deepEqual(await readBanners(), []);
  assert.equal(findBanners.mock.callCount(), 0);

  heroVisible = true;
  assert.deepEqual(await readBanners(), [banner]);
  assert.equal(findBanners.mock.callCount(), 1);
});

test("customers can submit requests and admins can record status and export safe CSV", async (t) => {
  const id = new mongoose.Types.ObjectId();
  const date = new Date();
  let enquiry;

  t.mock.method(Contact, "create", async (record) => ({ ...record, createdAt: date }));
  const contact = await request("/contacts", {
    method: "POST",
    origin: clientOrigin,
    body: {
      name: "Fixture Customer", email: "customer@example.test",
      subject: "Aviation enquiry", message: "This is a test message.", consentAccepted: true,
    },
  });
  assert.equal(contact.status, 201);
  assert.ok((await contact.json()).data.referenceNumber);

  t.mock.method(Enquiry, "create", async (record) => {
    enquiry = { ...record, _id: id, createdAt: date, updatedAt: date };
    return enquiry;
  });
  const response = await request("/enquiries", {
    method: "POST",
    origin: clientOrigin,
    body: {
      name: "Fixture Customer", email: "CUSTOMER@example.test", phone: "+919876543210",
      company: "=1+1", consentAccepted: true,
    },
  });
  assert.equal(response.status, 201);
  assert.deepEqual(Object.keys((await response.json()).data).sort(), ["referenceNumber", "submittedAt"]);
  assert.equal(enquiry.email, "customer@example.test");

  const adminId = new mongoose.Types.ObjectId();
  const sessionId = new mongoose.Types.ObjectId();
  const cookies = "accessToken=" + generateAccessToken(adminId, sessionId);
  t.mock.method(Admin, "findById", async () => ({ _id: adminId, isActive: true }));
  t.mock.method(Session, "findOne", async () => ({ _id: sessionId }));
  t.mock.method(Enquiry, "findById", () => ({
    populate() { return this; },
    lean: async () => enquiry,
  }));
  t.mock.method(Enquiry, "findOneAndUpdate", async (filter, update) => {
    assert.deepEqual(filter, { _id: String(id), updatedAt: date, isArchived: false });
    enquiry = {
      ...enquiry,
      ...update.$set,
      statusHistory: [...enquiry.statusHistory, update.$push.statusHistory],
    };
    return enquiry;
  });
  t.mock.method(Enquiry, "find", () => ({
    select() { return this; },
    sort() { return this; },
    limit() { return this; },
    lean: async () => [enquiry],
  }));

  const update = await request("/admin/enquiries/" + id + "/status", {
    method: "PATCH", cookies, body: { status: "in-review" },
  });
  assert.equal(update.status, 200);
  const history = (await update.json()).data.statusHistory;
  assert.equal(history.at(-1).from, "new");
  assert.equal(history.at(-1).to, "in-review");

  const csv = await request("/admin/enquiries/export", { cookies });
  assert.equal(csv.status, 200);
  assert.match(csv.headers.get("content-type"), /^text\/csv/);
  assert.equal(csv.headers.get("cache-control"), "no-store");
  const csvBody = await csv.text();
  assert.ok(csvBody.includes(enquiry.referenceNumber));
  assert.ok(csvBody.includes("\"'=1+1\""));
});

test("the website no-index setting suppresses all three sitemap feeds", async t => {
  t.mock.method(Settings, "findOne", () => ({
    select: () => ({ lean: async () => ({ seo: { noIndex: true } }) }),
  }));
  for (const path of ["/sitemap.xml", "/services/sitemap.xml", "/blogs/sitemap.xml"]) {
    const response = await request(path);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /application\/xml/);
    assert.match(await response.text(), /<urlset [^>]+><\/urlset>/);
  }
});

test("malformed JSON responses omit submitted values", async () => {
  const response = await fetch(baseUrl + "/auth/login", {
    method: "POST",
    headers: { Origin: adminOrigin, "Content-Type": "application/json" },
    body: '{"password":private-fixture}',
  });
  assert.equal(response.status, 400);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), {
    success: false, statusCode: 400, message: "Invalid request body", errors: [],
  });
});
