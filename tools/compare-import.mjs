import { execFileSync } from "node:child_process";
import fs from "node:fs";
import vm from "node:vm";
import { unzipSync } from "fflate";
import { importFiles } from "../assets/smart-import.js";
const baseline = execFileSync(
  "git",
  ["show", "0a080e3:assets/app-BNli0GFK.js"],
  { encoding: "utf8", maxBuffer: 5e6 },
);
const start = baseline.indexOf("const fv="),
  end = baseline.indexOf("async function g2", start);
if (start < 0 || end < 0) throw Error("Base importer boundaries changed");
const context = vm.createContext({
  TextDecoder,
  n2: unzipSync,
  Ul: (v) =>
    typeof v === "string" &&
    /^[a-z0-9._]{1,30}$/i.test(v.trim().replace(/^@/, ""))
      ? v.trim().replace(/^@/, "").toLowerCase()
      : null,
  k0: (v) =>
    typeof v === "string"
      ? (v
          .match(
            /instagram\.com\/(?:_u\/)?([A-Za-z0-9._]{1,30})\/?(?:[?#].*)?$/i,
          )?.[1]
          ?.toLowerCase() ?? null)
      : null,
});
vm.runInContext(baseline.slice(start, end) + ";globalThis.parse=v2;", context);
const files = [
  {
    name: "fixture.zip",
    bytes: new Uint8Array(fs.readFileSync("test-results/synthetic-1389.zip")),
  },
];
const measure = (fn) => {
  const runs = [];
  for (let i = 0; i < 30; i++) {
    const t = performance.now();
    const r = fn(files);
    if (!r.ok || r.following.length !== 1389) throw Error("Incorrect output");
    runs.push(performance.now() - t);
  }
  runs.sort((a, b) => a - b);
  return { medianMs: runs[15], p95Ms: runs[28], runs: 30 };
};
const report = {
  base: "0a080e3",
  v113: measure(context.parse),
  v120: measure((x) => importFiles(x, unzipSync)),
  note: "Same ZIP and unzip adapter; parser benchmark, excludes browser file selection/render/storage. Main improvement is avoided online work, not faster parsing.",
};
fs.writeFileSync(
  "test-results/comparison.json",
  JSON.stringify(report, null, 2),
);
console.log(report);
