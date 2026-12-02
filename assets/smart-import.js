// Original local-only importer. unzip and DOMParser are supplied by the host.
export function username(value) {
  if (typeof value !== "string") return null;
  const name = value.trim().replace(/^@/, "").toLowerCase();
  return /^[a-z0-9._]{1,30}$/.test(name) && !/^\.|\.$|\.\./.test(name)
    ? name
    : null;
}
const reserved = new Set([
  "accounts",
  "explore",
  "p",
  "reel",
  "reels",
  "stories",
  "direct",
  "about",
  "developer",
]);
export function profileLink(value) {
  try {
    const u = new URL(value);
    if (
      u.protocol !== "https:" ||
      !["instagram.com", "www.instagram.com"].includes(u.hostname) ||
      u.username ||
      u.password ||
      u.port ||
      u.search ||
      u.hash
    )
      return null;
    const match = u.pathname.match(/^\/(?:_u\/)?([^/]+)\/?$/);
    const name = match && username(match[1]);
    return name && !reserved.has(name) ? name : null;
  } catch {
    return null;
  }
}
const kindOf = (path) =>
  /^followers(?:_\d+)?\.(json|html)$/i.test(path.split(/[\\/]/).pop())
    ? "followers"
    : /^following(?:_\d+)?\.(json|html)$/i.test(path.split(/[\\/]/).pop())
      ? "following"
      : null;
export function parseRecords(text, html, Parser = globalThis.DOMParser) {
  if (html) {
    const doc = new Parser().parseFromString(text, "text/html");
    return [...doc.querySelectorAll("a[href]")].map((a) => ({
      string_list_data: [
        { value: a.textContent, href: a.getAttribute("href") },
      ],
    }));
  }
  const value = JSON.parse(text.replace(/^\uFEFF/, ""));
  if (Array.isArray(value)) return value;
  const rows = value?.relationships_following ?? value?.relationships_followers;
  if (!Array.isArray(rows)) throw Error("Estrutura JSON não reconhecida.");
  return rows;
}
export function validateRecord(row) {
  const item = row?.string_list_data?.[0];
  const values = [item?.value, row?.title].filter(
    (v) => typeof v === "string" && v.trim(),
  );
  const names = values.map(username).filter(Boolean);
  const href = item?.href;
  const linked = href ? profileLink(href) : null;
  if (href && !linked)
    return {
      valid: false,
      reason: "Link de perfil inválido ou não reconhecido",
    };
  const name = linked || names[0];
  if (!name)
    return { valid: false, reason: "Nome de usuário ausente ou inválido" };
  if (names.some((n) => n !== name))
    return {
      valid: false,
      reason: "Nome e link conflitantes; possível renomeação, sem confirmação",
    };
  // No documented export field proves availability. Preserve unknown fields as evidence only.
  return {
    valid: true,
    username: name,
    followedAt:
      Number.isFinite(Number(item?.timestamp)) && Number(item?.timestamp) > 0 ? Number(item.timestamp) : undefined,
    incomplete: !linked || !values.length,
  };
}
export function importFiles(files, unzip, Parser) {
  const out = {
    ok: false,
    followers: [],
    following: [],
    used: [],
    warnings: [],
    errors: [],
    audit: [],
    duplicates: 0,
    incomplete: 0,
  };
  const maps = { followers: new Map(), following: new Map() },
    owners = new Set(),
    seen = new Set();
  let expanded = 0;
  const read = (name, bytes) => {
    const kind = kindOf(name);
    if (!kind) return;
    seen.add(kind);
    try {
      const rows = parseRecords(
        new TextDecoder("utf-8", { fatal: true }).decode(bytes),
        /\.html$/i.test(name),
        Parser,
      );
      rows.forEach((raw, index) => {
        const v = validateRecord(raw);
        if (!v.valid) {
          out.audit.push({ file: name, kind, index, reason: v.reason, raw });
          return;
        }
        if (v.incomplete) out.incomplete++;
        if (maps[kind].has(v.username)) {
          out.duplicates++;
          const old = maps[kind].get(v.username);
          if (v.followedAt && (!old.followedAt || v.followedAt < old.followedAt)) old.followedAt = v.followedAt;
          return;
        }
        maps[kind].set(v.username, {
          username: v.username,
          followedAt: v.followedAt,
        });
      });
      out.used.push({ name, kind, count: rows.length });
    } catch (e) {
      out.errors.push(`${name}: ${e.message}`);
    }
  };
  for (const file of files) {
    const hint = file.name
      .split(/[\\/]/)
      .pop()
      .match(/^instagram-([a-z0-9._]{1,30})-(\d{4}-\d{2}-\d{2})-/i);
    if (hint) {
      owners.add(hint[1].toLowerCase());
      out.exportedAt = hint[2];
    }
    if ((file.size ?? file.bytes.length) > 100 * 1024 * 1024) {
      out.errors.push(
        "Arquivo excede 100 MiB; exporte apenas seguidores e seguindo.",
      );
      continue;
    }
    if (/\.zip$/i.test(file.name)) {
      try {
        const entries = unzip(file.bytes, {
          filter: (entry) => {
            if (!kindOf(entry.name)) return false;
            expanded += entry.originalSize;
            if (
              expanded > 100 * 1024 * 1024 ||
              entry.originalSize > 20 * 1024 * 1024
            )
              throw Error("Listas descompactadas excedem o limite local.");
            return true;
          },
        });
        for (const [name, bytes] of Object.entries(entries)) read(name, bytes);
      } catch (e) {
        out.errors.push(
          `${file.name}: ZIP inválido ou limite excedido (${e.message}).`,
        );
      }
    } else read(file.name, file.bytes);
  }
  if (owners.size > 1)
    out.errors.push(
      "Arquivos de contas diferentes: importe uma conta por vez.",
    );
  out.accountHint = owners.size === 1 ? [...owners][0] : undefined;
  for (const kind of ["followers", "following"]) {
    out[kind] = [...maps[kind].values()];
    if (!seen.has(kind)) out.errors.push(`Falta o arquivo de ${kind}.`);
  }
  // Invalid follower rows can create false non-followers: require correction before saving.
  if (out.audit.some((x) => x.kind === "followers"))
    out.errors.push(
      "Há registros de seguidores inválidos. Corrija ou obtenha uma exportação completa antes de comparar.",
    );
  out.warnings.push(
    `${out.audit.length} registros inválidos isolados; ${out.duplicates} duplicidades; ${out.incomplete} registros incompletos. O ZIP não comprova disponibilidade.`,
  );
  out.ok = !out.errors.length;
  return out;
}
