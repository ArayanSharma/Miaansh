import test from "node:test";
import assert from "node:assert/strict";
import { subscription, listQuery, optOut } from "../src/modules/newsletters/newsletter.validator.js";
import { validateSectionContent, extractMediaRefs } from "../src/modules/sections/section.utils.js";
import { DEFAULT_SECTIONS } from "../src/modules/sections/section.defaults.js";

test("newsletter requests require consent and normalize email", () => {
  const input = { email: "  Reader@Example.org ", consentAccepted: true, source: "article" };
  assert.equal(subscription.parse(input).email, "reader@example.org");
  for (const patch of [{ email: "bad" }, { consentAccepted: false }, { consentAccepted: "true" },
    { consentAccepted: undefined }, { status: "subscribed" }, { source: "admin" }]) {
    assert.equal(subscription.safeParse({ ...input, ...patch }).success, false);
  }
});

test("newsletter filters reject operators and status changes cannot undo opt-outs", () => {
  assert.equal(listQuery.safeParse({ search: { $ne: "" } }).success, false);
  assert.equal(listQuery.safeParse({ limit: 101 }).success, false);
  assert.equal(optOut.safeParse({ status: "subscribed" }).success, false);
  assert.equal(optOut.safeParse({ status: "unsubscribed" }).success, true);
});

test("newsletter section uses Media references and excludes subscriber data", () => {
  const section = DEFAULT_SECTIONS.blogs.find(item => item.sectionKey === "newsletter");
  const image = "cd".repeat(12);
  const content = validateSectionContent(section.type, { ...section.content, image });
  assert.deepEqual(extractMediaRefs(content), [image]);
  assert.throws(() => validateSectionContent(section.type, { ...content, email: "reader@example.org" }));
});

test("public sign-up throttles requests and subscriber records require authentication", async t => {
  const { default: express } = await import("express");
  const { adminNewsletter, publicNewsletter } = await import("../src/modules/newsletters/newsletter.routes.js");
  const app = express();
  app.use(express.json());
  app.use("/admin", adminNewsletter);
  app.use(publicNewsletter);
  app.use((error, req, res, _next) => res.sendStatus(error.statusCode || 500));
  const server = app.listen(0, "127.0.0.1");
  await new Promise(resolve => server.once("listening", resolve));
  t.after(() => server.close());
  const base = "http://127.0.0.1:" + server.address().port;
  for (const path of ["/admin", "/admin/export"]) {
    assert.equal((await fetch(base + path)).status, 401);
  }
  for (let i = 0; i < 6; i++) {
    const response = await fetch(base + "/subscribe", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: "{}",
    });
    assert.equal(response.status, i === 5 ? 429 : 400);
  }
});

test("subscriber search treats email punctuation as literal text", async t => {
  const { Newsletter } = await import("../src/modules/newsletters/newsletter.model.js");
  const { exportCsv } = await import("../src/modules/newsletters/newsletter.service.js");
  t.mock.method(Newsletter, "find", filter => {
    const pattern = new RegExp(filter.email.$regex);
    assert.ok(pattern.test("pilot+test@example.org"));
    assert.equal(pattern.test("pilottest@exampleXorg"), false);
    return { select: () => ({ sort: () => ({ limit: () => ({ lean: async () => [] }) }) }) };
  });
  await exportCsv({ search: "PILOT+test@example.org" });
});
