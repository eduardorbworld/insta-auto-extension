import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const root = process.cwd();
const server = http.createServer((req, res) => {
  const name = path.resolve(
    root,
    "." + decodeURIComponent(req.url.split("?")[0]),
  );
  if (!name.startsWith(root + path.sep)) {
    res.writeHead(403);
    res.end();
    return;
  }
  try {
    res.setHeader(
      "Content-Type",
      name.endsWith(".js")
        ? "text/javascript"
        : name.endsWith(".css")
          ? "text/css"
          : "text/html",
    );
    res.end(fs.readFileSync(name));
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
let browser;
try {
  browser = await chromium.launch({ headless: true, channel: "chromium" });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  await page.route("**/*", (route) =>
    route.request().url().startsWith("http://127.0.0.1:")
      ? route.continue()
      : route.abort(),
  );
  await page.addInitScript(() => {
    const listeners = [];
    const area = (name) => ({
      get: async (key) => ({
        [key]: JSON.parse(localStorage.getItem(name + key) || "null"),
      }),
      set: async (value) => {
        for (const [key, newValue] of Object.entries(value)) {
          const oldValue = JSON.parse(
            localStorage.getItem(name + key) || "null",
          );
          localStorage.setItem(name + key, JSON.stringify(newValue));
          listeners.forEach((fn) =>
            fn({ [key]: { oldValue, newValue } }, name),
          );
        }
      },
      remove: async (key) => localStorage.removeItem(name + key),
    });
    window.chrome = {
      storage: {
        local: area("local"),
        session: area("session"),
        onChanged: {
          addListener: (fn) => listeners.push(fn),
          removeListener: (fn) => {
            const i = listeners.indexOf(fn);
            if (i >= 0) listeners.splice(i, 1);
          },
        },
      },
      runtime: {
        getURL: (p) => location.origin + "/" + p,
        sendMessage: () => {
          throw Error("Account actions prohibited in tests");
        },
      },
      tabs: {
        create: () => {
          throw Error("Account actions prohibited in tests");
        },
      },
    };
  });
  await page.goto(
    `http://127.0.0.1:${server.address().port}/index.html#/import`,
  );
  await page
    .locator("input[type=file]")
    .first()
    .setInputFiles("test-results/synthetic-1389.zip");
  await page.getByText("Salvar análise", { exact: true }).waitFor();
  await page.getByText("Salvar análise", { exact: true }).click();
  await page
    .getByRole("heading", { name: "Importação local e histórico revisável" })
    .waitFor();
  await page.waitForTimeout(500);
  let saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("localsl:data:v1")),
  );
  assert.equal(saved.snapshots.at(-1).following.length, 1389);
  await page.screenshot({ path: "test-results/dashboard.png", fullPage: true });
  await page.reload();
  await page
    .getByRole("heading", { name: "Importação local e histórico revisável" })
    .waitFor();
  assert.deepEqual(errors, []);
  fs.writeFileSync(
    "test-results/browser.json",
    JSON.stringify(
      {
        passed: true,
        errors,
        accountActions: 0,
        checks: [
          "real bundle ZIP import",
          "save",
          "reload",
          "history panel",
          "dashboard screenshot",
        ],
      },
      null,
      2,
    ),
  );
  console.log("Offline browser smoke passed; no Instagram access or actions.");
} finally {
  await browser?.close();
  server.close();
}
