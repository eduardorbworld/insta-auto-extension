import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const root = process.cwd();
const context = await chromium.launchPersistentContext("", {
  channel: "chromium",
  headless: true,
  args: [`--disable-extensions-except=${root}`, `--load-extension=${root}`],
});
try {
  await context.setOffline(true);
  const worker =
    context.serviceWorkers()[0] ??
    (await context.waitForEvent("serviceworker"));
  const id = new URL(worker.url()).host;
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`chrome-extension://${id}/index.html#/import`);
  await page
    .locator("input[type=file]")
    .first()
    .setInputFiles({
      name: "instagram-alice-2026-12-02-data.zip",
      mimeType: "application/zip",
      buffer: fs.readFileSync("test-results/synthetic-1389.zip"),
    });
  await page.getByText("Salvar análise", { exact: true }).click();
  await page
    .getByRole("heading", { name: "Importação local e histórico revisável" })
    .waitFor();
  await page.waitForTimeout(700);
  let data = await page.evaluate(
    async () => (await chrome.storage.local.get("sl:data:v1"))["sl:data:v1"],
  );
  assert.equal(data.snapshots.at(-1).ownerKey, "account:alice");
  assert.equal(data.snapshots.at(-1).following.length, 1389);
  await page.evaluate(async () => {
    const key = "sl:data:v1",
      d = (await chrome.storage.local.get(key))[key],
      s = d.snapshots.at(-1);
    d.history = [
      {
        ownerKey: s.ownerKey,
        snapshotId: s.id,
        username: "user0",
        status: "unavailable",
        checkedAt: new Date().toISOString(),
        source: "synthetic-test",
        evidence: "Fixture, sem acesso ao Instagram",
      },
    ];
    d.protectedList = [
      { username: "user1", addedAt: new Date().toISOString() },
    ];
    await chrome.storage.local.set({ [key]: d });
  });
  await page.reload();
  await page
    .getByRole("heading", { name: "Importação local e histórico revisável" })
    .waitFor();
  await page.goto(`chrome-extension://${id}/index.html#/import`);
  await page
    .locator("input[type=file]")
    .first()
    .setInputFiles({
      name: "instagram-alice-2026-12-02-repeat.zip",
      mimeType: "application/zip",
      buffer: fs.readFileSync("test-results/synthetic-1389.zip"),
    });
  await page.getByText("Salvar análise", { exact: true }).click();
  await page.waitForTimeout(700);
  data = await page.evaluate(
    async () => (await chrome.storage.local.get("sl:data:v1"))["sl:data:v1"],
  );
  assert.equal(data.history.length, 1);
  assert.equal(data.protectedList.length, 1);
  assert.equal(data.snapshots.length, 2);
  await page.getByText(/Reaproveitados: 1/).waitFor();
  await page
    .getByRole("heading", { name: "Importação local e histórico revisável" })
    .scrollIntoViewIfNeeded();
  await page.screenshot({ path: "test-results/extension.png" });
  const session = await page.evaluate(() => chrome.storage.session.get(null));
  assert.equal(session["sl:background-review:v1"], undefined);
  assert.equal(
    context.pages().some((p) => p.url().includes("instagram.com")),
    false,
  );
  assert.deepEqual(errors, []);
  fs.writeFileSync(
    "test-results/extension.json",
    JSON.stringify(
      {
        passed: true,
        checks: [
          "MV3 service worker loaded",
          "real chrome.storage",
          "ZIP import twice",
          "history reused",
          "protection retained",
          "reload",
        ],
        accountActions: 0,
        offline: true,
        errors,
      },
      null,
      2,
    ),
  );
  console.log("Installed MV3 extension smoke passed offline.");
} finally {
  await context.close();
}
