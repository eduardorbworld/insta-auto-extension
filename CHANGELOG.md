# Histórico de versões

## 1.1.3 — Em validação

- Nova marca: Não Seguidores Free.
- Nome atualizado no manifesto, título e painel.
- Descrição atualizada. Sem alteração intencional na lógica funcional, permissões ou chaves de armazenamento.
- Download público permanece na revisão fixa 1.1.2 até validação da nova versão.


## 1.1.2

- Pacote compilado importado para o GitHub.
- Documentação de instalação, privacidade e uso gratuito.
- Melhorias de acompanhamento de progresso e controles de pausa, conforme notas originais.

Consulte [as notas originais](LEIA-ME-v1.1.2.txt) para detalhes e limitações.
# 1.2.0 — candidato para revisão (02/12/2026)

- Importação JSON/HTML conservadora, host e links validados, duplicidades contabilizadas, arquivos numerados, listas vazias e limites de ZIP.
- Registros inválidos preservados para auditoria; erros em seguidores impedem comparação insegura.
- Histórico de eventos por conta com origem/evidência, prazo de revisão de 7 dias, migração isolada e associação explícita de conta.
- Fila/proteção por conta, backups preservando os novos dados e gravação de histórico no worker.
- Painel de filtragem/histórico, contadores, filtro de indisponíveis, revisão e limpeza confirmada.
- 11 testes sintéticos e smoke tests offline do aplicativo e da extensão instalada. Consulte `AUDIT-v1.2.0.md` para métricas e limites.
- Nenhuma ampliação de permissões, mudança de intervalos, API privada ou publicação do download existente.
