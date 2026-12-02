import { username } from "./smart-import.js";
const states = new Set([
  "active",
  "unavailable",
  "notfollowing",
  "removed",
  "unknown",
]);
export const ownerOf = (s) => s?.ownerKey || `isolated:${s?.id ?? "none"}`;
const latest = (d) =>
  [...(d.snapshots ?? [])].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  )[0];
export function cleanHistory(rows) {
  return Array.isArray(rows)
    ? rows
        .filter(
          (x) =>
            x &&
            typeof x.ownerKey === "string" &&
            username(x.username) === x.username &&
            states.has(x.status) &&
            Number.isFinite(Date.parse(x.checkedAt)),
        )
        .map((x) => ({
          ...x,
          source: typeof x.source === "string" ? x.source : "legacy",
          evidence:
            typeof x.evidence === "string"
              ? x.evidence
              : "Estado migrado; evidência original não registrada.",
        }))
    : [];
}
export function migrate(raw, base) {
  const snapshots = base.snapshots.map((s) => {
    const old = raw.snapshots?.find((x) => x.id === s.id);
    return {
      ...s,
      ownerKey:
        typeof old?.ownerKey === "string" ? old.ownerKey : `isolated:${s.id}`,
      audit: Array.isArray(old?.audit) ? old.audit : [],
      importSummary: old?.importSummary,
    };
  });
  const history = cleanHistory(raw.history);
  for (const c of base.checks) {
    const s = snapshots.find((x) => x.id === c.snapshotId);
    if (
      s &&
      !history.some(
        (h) =>
          h.snapshotId === c.snapshotId &&
          h.username === c.username &&
          h.checkedAt === c.checkedAt,
      )
    )
      history.push({
        ...c,
        ownerKey: ownerOf(s),
        source: "legacy",
        evidence: "Estado 1.1.3; evidência original não registrada.",
      });
  }
  const accountStates = {};
  for (const [key, value] of Object.entries(raw.accountStates ?? {})) {
    if (!value || !["account:", "isolated:"].some((p) => key.startsWith(p)))
      continue;
    accountStates[key] = {
      queue: Array.isArray(value.queue)
        ? value.queue.filter(
            (x) =>
              x &&
              username(x.username) === x.username &&
              ["pending", "done", "kept"].includes(x.status),
          )
        : [],
      protectedList: Array.isArray(value.protectedList)
        ? value.protectedList.filter(
            (x) => x && username(x.username) === x.username,
          )
        : [],
    };
  }
  return { ...base, snapshots, history, historyVersion: 2, accountStates };
}
export function recordCheck(d, record) {
  const s = d.snapshots.find((x) => x.id === record.snapshotId);
  if (!s) return d;
  const event = {
    ...record,
    ownerKey: ownerOf(s),
    source: "visible-profile",
    evidence:
      record.evidence ||
      {
        active: "Cabeçalho e botão Seguindo visíveis",
        unavailable:
          "Mensagem de indisponibilidade visível; causa não confirmada",
        notfollowing: "Botão Seguir visível",
        removed: "Botão Seguir após confirmação",
        unknown: "Observação inconclusiva; não comprova indisponibilidade",
      }[record.status],
  };
  return { ...d, history: [...(d.history ?? []), event] };
}
export function results(d, sid, now = Date.now()) {
  const s = d.snapshots.find((x) => x.id === sid),
    map = new Map();
  for (const h of cleanHistory(d.history)
    .filter((x) => x.ownerKey === ownerOf(s))
    .sort((a, b) => Date.parse(a.checkedAt) - Date.parse(b.checkedAt))) {
    const historical = h.snapshotId !== sid || h.source === "legacy";
    const stale =
      now - Date.parse(h.checkedAt) > 7 * 86400000 ||
      Date.parse(h.checkedAt) > now;
    map.set(h.username, {
      ...h,
      historical,
      stale,
      reusable: !h.reviewRequested && !stale && h.status !== "unknown",
    });
  }
  return map;
}
export function reduceSmart(d, action, legacy) {
  if (action.type === "SL_ASSIGN_OWNER") {
    const name = username(action.username),
      s = latest(d);
    if (!name || !s || !ownerOf(s).startsWith("isolated:")) return d;
    const old = ownerOf(s),
      next = "account:" + name;
    return {
      ...d,
      snapshots: d.snapshots.map((x) =>
        x.id === s.id ? { ...x, ownerKey: next } : x,
      ),
      history: (d.history ?? []).map((h) =>
        h.ownerKey === old ? { ...h, ownerKey: next } : h,
      ),
    };
  }
  if (action.type === "SL_REVIEW_HISTORY")
    return {
      ...d,
      history: (d.history ?? []).map((h) =>
        h.ownerKey === ownerOf(latest(d)) ? { ...h, reviewRequested: true } : h,
      ),
      checks: d.checks.filter(
        (c) =>
          !d.snapshots.some(
            (s) => s.id === c.snapshotId && ownerOf(s) === ownerOf(latest(d)),
          ),
      ),
    };
  if (action.type === "SL_CLEAR_HISTORY")
    return {
      ...d,
      history: (d.history ?? []).filter(
        (h) => h.ownerKey !== ownerOf(latest(d)),
      ),
      checks: d.checks.filter(
        (c) =>
          !d.snapshots.some(
            (s) => s.id === c.snapshotId && ownerOf(s) === ownerOf(latest(d)),
          ),
      ),
    };
  if (action.type === "SL_CHECK")
    return recordCheck(legacy(d, action), action.record);
  if (action.type === "ADD_SNAPSHOT") {
    const old = ownerOf(latest(d)),
      next = ownerOf(action.snapshot);
    const accountStates = {
      ...(d.accountStates ?? {}),
      [old]: { queue: d.queue, protectedList: d.protectedList },
    };
    const saved = accountStates[next];
    // Legacy data stay in their isolated workspace; no queue or protection silently crosses owners.
    const switched =
      old !== next
        ? {
            ...d,
            queue: saved?.queue ?? [],
            protectedList: saved?.protectedList ?? [],
          }
        : d;
    return { ...legacy(switched, action), accountStates };
  }
  const updated = legacy(d, action);
  if (
    action.type === "DELETE_SNAPSHOT" &&
    ownerOf(latest(updated)) !== ownerOf(latest(d))
  ) {
    const accountStates = {
      ...(d.accountStates ?? {}),
      [ownerOf(latest(d))]: { queue: d.queue, protectedList: d.protectedList },
    };
    const saved = accountStates[ownerOf(latest(updated))];
    return {
      ...updated,
      accountStates,
      queue: saved?.queue ?? [],
      protectedList: saved?.protectedList ?? [],
    };
  }
  return updated;
}
