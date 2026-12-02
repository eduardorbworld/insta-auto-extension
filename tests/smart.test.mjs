import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { zipSync, unzipSync, strToU8 } from "fflate";
import { JSDOM } from "jsdom";
import {
  importFiles,
  validateRecord,
  profileLink,
} from "../assets/smart-import.js";
import {
  migrate,
  recordCheck,
  results,
  reduceSmart,
} from "../assets/verification-history.js";
import {
  summarize,
  eligible,
  cleanChecks,
  cleanProgress,
  profileDom,
  nextSlot,
  MINUTE,
  REST,
} from "../assets/live-review.js";
const Parser = new JSDOM("").window.DOMParser;
const row = (n) => ({
  string_list_data: [
    {
      value: n,
      href: `https://www.instagram.com/${n}/`,
      timestamp: 1700000000,
    },
  ],
});
const file = (name, rows) => ({ name, bytes: strToU8(JSON.stringify(rows)) });
const snapshot = (id = "s1", ownerKey = "account:alice") => ({
  id,
  ownerKey,
  createdAt: new Date().toISOString(),
  followers: [],
  following: [{ username: "target" }],
});
const data = () => ({
  snapshots: [snapshot()],
  checks: [],
  history: [],
  queue: [],
  protectedList: [],
  settings: { maxSnapshots: 60 },
});
const check = (status = "unavailable", sid = "s1") => ({
  snapshotId: sid,
  username: "target",
  status,
  checkedAt: new Date().toISOString(),
});
test("1389 JSON records in real ZIP; multiple follower files and duplicates", () => {
  const zip = zipSync({
    "connections/followers_and_following/followers_1.json": strToU8(
      JSON.stringify([row("mutual")]),
    ),
    "connections/followers_and_following/followers_2.json": strToU8(
      JSON.stringify([row("mutual")]),
    ),
    "connections/followers_and_following/following.json": strToU8(
      JSON.stringify({
        relationships_following: Array.from({ length: 1389 }, (_, i) =>
          row("user" + i),
        ),
      }),
    ),
  });
  fs.mkdirSync("test-results", { recursive: true });
  fs.writeFileSync("test-results/synthetic-1389.zip", zip);
  const times = [];
  let result;
  for (let i = 0; i < 20; i++) {
    const start = performance.now();
    result = importFiles(
      [{ name: "instagram-alice-2026-12-02-data.zip", bytes: zip }],
      unzipSync,
      Parser,
    );
    times.push(performance.now() - start);
  }
  assert.equal(result.ok, true);
  assert.equal(result.following.length, 1389);
  assert.equal(result.duplicates, 1);
  let d = {
    ...data(),
    snapshots: [{ ...snapshot(), following: result.following }],
  };
  const when = new Date().toISOString();
  d.history = result.following
    .slice(0, 833)
    .map((u) => ({
      ...check(),
      username: u.username,
      ownerKey: "account:alice",
      source: "visible-profile",
      evidence: "Mensagem visível",
      checkedAt: when,
    }));
  d.snapshots.push({ ...snapshot("s2"), following: result.following });
  const status = summarize(result.following, [], "s2", d);
  assert.equal(status.out.unavailable, 833);
  assert.equal(status.out.unchecked, 556);
  const report = {
    records: 1389,
    iterations: 20,
    medianMs: times.sort((a, b) => a - b)[10],
    maxMs: Math.max(...times),
    redundantChecksAvoided: 833,
    requiresReview: 556,
    precisionSynthetic: 1,
    unavailableFromZipAlone: 0,
    note: "833 evidências sintéticas preexistentes, não estimativa de contas reais.",
  };
  fs.writeFileSync(
    "test-results/benchmark.json",
    JSON.stringify(report, null, 2),
  );
});
test("invalid links, missing fields, conflicts and plausible renamed users", () => {
  for (const href of [
    "https://instagram.com.evil/a",
    "https://evilinstagram.com/a",
    "javascript:alert(1)",
    "http://instagram.com/a",
    "https://instagram.com/p/123",
    "https://instagram.com/a/?x=1",
  ])
    assert.equal(profileLink(href), null);
  for (const raw of [
    null,
    {},
    row("bad name"),
    {
      string_list_data: [{ value: "old", href: "https://instagram.com/new/" }],
    },
  ])
    assert.equal(validateRecord(raw).valid, false);
  assert.equal(validateRecord(row("deleted_user")).valid, true);
  assert.equal(validateRecord({ title: "valid" }).incomplete, true);
  const r = importFiles(
    [
      file("followers_1.json", []),
      file("following.json", [row("ok"), {}, row("ok")]),
    ],
    unzipSync,
    Parser,
  );
  assert.equal(r.ok, true);
  assert.equal(r.audit.length, 1);
  assert.equal(r.following.length, 1);
  const unsafe = importFiles(
    [file("followers_1.json", [{}]), file("following.json", [row("ok")])],
    unzipSync,
    Parser,
  );
  assert.equal(unsafe.ok, false);
});
test("HTML single/double quotes, entities, _u links; JSON BOM; unknown schema", () => {
  const r = importFiles(
    [
      { name: "followers_1.html", bytes: strToU8("<html></html>") },
      {
        name: "following.html",
        bytes: strToU8(
          `<a href='https://www.instagram.com/_u/Name/'>Name</a><a href="https://instagram.com/other/">other</a>`,
        ),
      },
    ],
    unzipSync,
    Parser,
  );
  assert.equal(r.ok, true);
  assert.deepEqual(
    r.following.map((x) => x.username),
    ["name", "other"],
  );
  assert.equal(
    importFiles(
      [
        file("followers_1.json", { unexpected: [] }),
        file("following.json", []),
      ],
      unzipSync,
      Parser,
    ).ok,
    false,
  );
});
test("history reused across snapshots, isolated across owners, reactivation and rename", () => {
  let d = recordCheck(data(), check());
  d.snapshots.push(snapshot("s2"));
  assert.equal(results(d, "s2").get("target").reusable, true);
  d.snapshots.push(snapshot("s3", "account:bob"));
  assert.equal(results(d, "s3").size, 0);
  d = recordCheck(d, {
    ...check("active", "s2"),
    checkedAt: new Date(Date.now() + 1).toISOString(),
  });
  assert.equal(results(d, "s2", Date.now() + 2).get("target").status, "active");
  assert.equal(results(d, "s2").has("renamed"), false);
  d.snapshots.push(snapshot("anonymous", undefined));
  d.snapshots.at(-1).ownerKey = undefined;
  assert.equal(results(d, "anonymous").size, 0);
});
test("old, inconclusive, login/network observations do not become unavailable", () => {
  let d = recordCheck(data(), check("unknown"));
  assert.equal(results(d, "s1").get("target").reusable, false);
  assert.equal(summarize([{ username: "target" }], [], "s1", d).out.unknown, 1);
  d = recordCheck(data(), { ...check(), checkedAt: "2020-01-01T00:00:00Z" });
  assert.equal(
    summarize([{ username: "target" }], [], "s1", d).out.unchecked,
    1,
  );
});
test("migration 1.1.3, backup roundtrip and recoverable review/clear", () => {
  const base = {
    ...data(),
    snapshots: [{ ...snapshot(), ownerKey: undefined }],
    checks: [check()],
    protectedList: [{ username: "target" }],
    queue: [{ username: "target", status: "pending" }],
  };
  const d = migrate(base, base);
  assert.equal(d.history.length, 1);
  assert.equal(d.history[0].ownerKey, "isolated:s1");
  assert.equal(d.protectedList.length, 1);
  const restored = migrate(
    JSON.parse(JSON.stringify(d)),
    JSON.parse(JSON.stringify(d)),
  );
  assert.equal(restored.history.length, 1);
  const reviewed = reduceSmart(restored, { type: "SL_REVIEW_HISTORY" }, () => {
    throw Error("legacy called");
  });
  assert.equal(results(reviewed, "s1").get("target").reusable, false);
  assert.equal(reviewed.history.length, 1);
  const cleared = reduceSmart(restored, { type: "SL_CLEAR_HISTORY" }, () => {});
  assert.equal(migrate(cleared, cleared).history.length, 0);
  assert.equal(cleared.protectedList.length, 1);
});
test("account queue/protection isolation and return to previous account", () => {
  const d = {
    ...data(),
    protectedList: [{ username: "target" }],
    queue: [{ username: "target", status: "pending" }],
  };
  const legacy = (d, a) => ({
    ...d,
    snapshots: [
      ...d.snapshots,
      { ...a.snapshot, createdAt: new Date(Date.now() + 1000).toISOString() },
    ],
  });
  const bob = reduceSmart(
    d,
    { type: "ADD_SNAPSHOT", snapshot: snapshot("b", "account:bob") },
    legacy,
  );
  assert.equal(bob.queue.length, 0);
  assert.equal(bob.protectedList.length, 0);
  const alice = reduceSmart(
    bob,
    { type: "ADD_SNAPSHOT", snapshot: snapshot("a2") },
    legacy,
  );
  assert.equal(alice.protectedList.length, 1);
  assert.equal(alice.queue.length, 1);
  assert.deepEqual(
    eligible(
      [{ username: "target" }],
      alice.queue,
      new Set(["target"]),
      new Map(),
    ),
    [],
  );
});
test("mixed accounts rejected, missing files and zip expansion limits", () => {
  const z = zipSync({
    "followers_1.json": strToU8("[]"),
    "following.json": strToU8("[]"),
  });
  assert.equal(
    importFiles(
      ["alice", "bob"].map((n) => ({
        name: `instagram-${n}-2026-12-02-data.zip`,
        bytes: z,
      })),
      unzipSync,
      Parser,
    ).ok,
    false,
  );
  assert.equal(
    importFiles([file("following.json", [])], unzipSync, Parser).ok,
    false,
  );
  const limited = importFiles(
    [{ name: "a.zip", bytes: z }],
    (bytes, opts) => {
      opts.filter({ name: "following.json", originalSize: 30000000 });
      return {};
    },
    Parser,
  );
  assert.equal(limited.ok, false);
});
test("actual recovered reducer and cleaner preserve smart fields through settings and restore", () => {
  const source = fs.readFileSync("assets/app-BNli0GFK.js", "utf8");
  const domain = source.slice(
    source.indexOf("const Wy ="),
    source.indexOf("function F0("),
  );
  const context = vm.createContext({
    crypto: globalThis.crypto,
    cleanChecks,
    cleanProgress,
    migrate,
    reduceSmart,
    Date,
    localStorage: {},
  });
  vm.runInContext(
    domain + "\nglobalThis.clean=Ac;globalThis.reduce=J0;",
    context,
  );
  let d = recordCheck(data(), check());
  d.snapshots[0].audit = [{ reason: "invalid", raw: {} }];
  d = context.clean(d);
  assert.equal(d.history.length, 1);
  assert.equal(d.snapshots[0].audit.length, 1);
  d = context.reduce(d, { type: "SET_SETTINGS", settings: { dailyLimit: 20 } });
  assert.equal(d.history.length, 1);
  assert.equal(d.settings.dailyLimit, 20);
  d = context.reduce(d, {
    type: "REPLACE_ALL",
    data: JSON.parse(JSON.stringify(d)),
  });
  assert.equal(d.history.length, 1);
});
test("visible login, restriction and network errors are blocked; unavailability is recoverable", () => {
  const original = {
    document: globalThis.document,
    location: globalThis.location,
  };
  try {
    for (const text of [
      "Try again later",
      "Something went wrong",
      "Confirme que voce e humano",
    ]) {
      globalThis.location = {
        hostname: "www.instagram.com",
        pathname: "/target/",
      };
      globalThis.document = { body: { innerText: text } };
      assert.equal(profileDom("target"), "blocked");
    }
    globalThis.location.pathname = "/accounts/login/";
    assert.equal(profileDom("target"), "blocked");
    globalThis.location.pathname = "/target/";
    globalThis.document = {
      body: { innerText: "Sorry, this page isn't available" },
      querySelectorAll: () => [],
    };
    assert.equal(profileDom("target"), "unavailable");
    globalThis.document.body.innerText = "";
    assert.equal(profileDom("target"), "unknown");
  } finally {
    Object.assign(globalThis, original);
  }
  assert.equal(nextSlot(0, 0).nextAt, MINUTE);
  assert.equal(nextSlot(49, 0).nextAt, REST);
});
test("explicit owner assignment preserves migration protection; history survives snapshot deletion", () => {
  let d = data();
  d.snapshots[0].ownerKey = undefined;
  d = recordCheck(d, check());
  d.protectedList = [{ username: "target" }];
  d = reduceSmart(d, { type: "SL_ASSIGN_OWNER", username: "ALICE" }, () => {});
  assert.equal(d.history[0].ownerKey, "account:alice");
  assert.equal(d.protectedList.length, 1);
  d.snapshots.push(snapshot("s2"));
  d.snapshots = d.snapshots.filter((x) => x.id !== "s1");
  assert.equal(results(d, "s2").get("target").status, "unavailable");
});
