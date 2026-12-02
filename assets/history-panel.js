import { results, ownerOf } from "./verification-history.js";
export function createHistoryPanel(React, useApp) {
  const e = React.createElement;
  return function HistoryPanel() {
    const { data, current, dispatch } = useApp();
    const [hide, setHide] = React.useState(false),
      [page, setPage] = React.useState(0);
    if (!current) return null;
    const s = current.snapshot,
      users = current.analysis.notFollowingBack,
      hist = results(data, s.id),
      names = new Set(users.map((u) => u.username));
    const rows = [...hist.values()].filter((h) => names.has(h.username));
    const visible = rows.filter((h) => !hide || h.status !== "unavailable");
    const reused = rows.filter((h) => h.historical && h.reusable).length;
    const unverified = users.filter(
      (u) => !hist.get(u.username)?.reusable,
    ).length;
    const button = (text, type) =>
      e(
        "button",
        {
          className: "btn",
          onClick: () => {
            if (window.confirm(text + " para esta conta?")) dispatch({ type });
          },
        },
        text,
      );
    return e(
      "section",
      { className: "card card-pad mb-5 space-y-3" },
      e(
        "h2",
        { className: "text-lg font-semibold" },
        "Importação local e histórico revisável",
      ),
      e(
        "p",
        null,
        `Conta: ${ownerOf(s)} • Não seguidores na exportação: ${users.length} • Inválidos isolados: ${s.audit?.length ?? 0} • Indisponíveis (última observação): ${rows.filter((h) => h.status === "unavailable").length} • Reaproveitados: ${reused} • Ainda não verificados / requerem revisão: ${unverified} • Protegidos: ${users.filter((u) => data.protectedList.some((p) => p.username === u.username)).length}`,
      ),
      e(
        "p",
        { className: "text-sm text-muted" },
        "Resultados de outras importações são históricos. Após 7 dias exigem revisão. Indisponibilidade não significa exclusão. Renomeações não são inferidas. Confirmar a conta não confirma a sessão aberta no Instagram.",
      ),
      ownerOf(s).startsWith("isolated:") &&
        e(
          "button",
          {
            className: "btn",
            onClick: () => {
              const username = window.prompt(
                "Confirme o @usuário proprietário desta análise. O histórico, a proteção e a fila atuais serão associados a ele.",
              );
              if (username) dispatch({ type: "SL_ASSIGN_OWNER", username });
            },
          },
          "Identificar conta desta análise",
        ),
      e(
        "p",
        null,
        `Filtragem: ${s.importSummary?.duplicates ?? 0} duplicidades; ${s.importSummary?.incomplete ?? 0} incompletos.`,
      ),
      e(
        "label",
        null,
        e("input", {
          type: "checkbox",
          checked: hide,
          onChange: (x) => {
            setHide(x.target.checked);
            setPage(0);
          },
        }),
        " Ocultar indisponíveis neste histórico",
      ),
      button("Revisar classificações antigas", "SL_REVIEW_HISTORY"),
      button("Limpar histórico de verificações", "SL_CLEAR_HISTORY"),
      e(
        "details",
        null,
        e("summary", null, `Evidências (${visible.length})`),
        e(
          "ul",
          null,
          ...visible
            .slice(page * 50, page * 50 + 50)
            .map((h, index) =>
              e(
                "li",
                { key: index },
                `@${h.username}: ${h.status} — ${h.historical ? "histórico" : "observado nesta análise"}${h.stale ? " / antigo" : ""}${h.reviewRequested ? " / revisão solicitada" : ""} — ${h.checkedAt} — ${h.source}: ${h.evidence}`,
              ),
            ),
        ),
        e(
          "button",
          { disabled: page === 0, onClick: () => setPage(page - 1) },
          "Anterior",
        ),
        e(
          "button",
          {
            disabled: (page + 1) * 50 >= visible.length,
            onClick: () => setPage(page + 1),
          },
          "Próxima",
        ),
      ),
      e(
        "details",
        null,
        e(
          "summary",
          null,
          "Auditoria dos registros inválidos (preservados no backup)",
        ),
        e("pre", null, JSON.stringify(s.audit ?? [], null, 2)),
      ),
    );
  };
}
