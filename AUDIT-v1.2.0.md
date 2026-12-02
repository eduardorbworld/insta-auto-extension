# Auditoria e comparação — 1.2.0

## Base e limites

Base remota: `0a080e3` (manifesto 1.1.3), branch `feat/smart-import-v1.2`. A unidade `D:` não existe no ambiente desta execução. Nenhum arquivo de `D:\EDUARDO\insta-auto-extension` foi alterado; diferenças locais não puderam ser verificadas. Foi usado um clone isolado da origem pública.

O repositório contém um bundle compilado e módulos legíveis de revisão, sem fontes JSX/TypeScript, mapas de fontes ou configuração original de compilação. O bundle foi formatado antes da integração para permitir revisão por funções. A lógica nova está em módulos ES independentes; não foram feitas substituições por offsets em JavaScript minificado. `tools/integrate-smart.mjs` documenta a integração inicial por limites exatos; é um script de uso único sobre a base formatada, não um build. Ajustes posteriores estão no diff. O grande diff do bundle é principalmente formatação. Isto não recupera o projeto-fonte original nem comprova a procedência de todas as dependências antigas.

## Achados e mudanças

| Área | 1.1.3 inspecionada | 1.2.0 |
|---|---|---|
| JSON | fallback para qualquer array; inválidos descartados | schemas reconhecidos; inválidos preservados com origem, índice, motivo e registro bruto |
| HTML | regex limitada a aspas duplas | DOMParser inerte, aspas simples/duplas, entidades, links `_u` |
| Links | regex podia aceitar domínio com prefixo indevido | HTTPS, host exato, caminho de perfil, sem credenciais/query/fragmento |
| Vários arquivos | seguidores numerados já suportados | preservado e ampliado para seguindo numerado; deduplicação contabilizada |
| Listas vazias | consideradas arquivos ausentes | aceitas quando arquivos reconhecidos estão presentes |
| Comparação | diferença entre conjuntos | mantida; erro em registro de seguidores impede salvar uma comparação potencialmente falsa |
| Indisponibilidade | verificação no site | ZIP não inventa estado; observações anteriores ficam separadas e recuperáveis |
| Histórico | chave snapshotId + username | eventos por conta + username; snapshot só registra proveniência |
| Evidência | estado e data | estado, data, origem, evidência, conta, sinalização de antigo/histórico |
| Migração | sem isolamento de conta | snapshots legados isolados; associação explícita pelo usuário antes do reaproveitamento |
| Fila/proteção | globais | estado preservado por conta ao alternar; fila não é transferida automaticamente |
| Backup | saneamento descartaria campos novos | migração mantém histórico, auditoria, espaços de contas e progresso |
| Interface | contadores da revisão atual | resumo da importação, inválidos, reaproveitados, pendentes, proteção, evidências paginadas, ocultar indisponíveis, revisar e limpar |
| ZIP | até 800 MiB; limite por entrada 200 MiB | entrada 100 MiB; listas 20 MiB cada e 100 MiB total descompactado |

`live-review.js`: inspecionados estados do DOM, login/restrição, verificação antes de remoção, pausas e intervalos. `background-review.js`: inspecionados locks, sessão, alarme, watchdog, limite diário, proteção e atualização de armazenamento. O histórico novo é gravado também pelo worker. Não foram adicionados endpoints, APIs privadas, cookies, tokens ou mecanismos de evasão. Permissões e CSP permanecem iguais à base.

## Semântica e limites

- Não seguir de volta é uma diferença histórica entre listas, não uma confirmação online de reciprocidade.
- Nome válido, ausência de foto ou ausência nos seguidores nunca significam desativação.
- Não foi encontrado contrato público de campo de exportação que comprove desativação. Campos desconhecidos não são promovidos a prova. Registros sem identidade utilizável ficam inválidos/incompletos, sem afirmar que a conta foi excluída.
- Um nome que mudou não é associado automaticamente ao antigo. Conflito entre nome e link é isolado. Sem ID estável confirmado, inclusive reutilização de username por outra pessoa não pode ser resolvida localmente.
- Observações com até 7 dias podem evitar nova análise; as demais e as inconclusivas pedem revisão. A política de 7 dias é uma escolha do produto, não uma garantia do Instagram. Remoções continuam fazendo verificação atual antes de clicar.
- Conta sugerida pelo nome do ZIP deve ser confirmada no campo de importação. Arquivos soltos sem conta ficam isolados. O identificador local não comprova qual conta está autenticada no navegador.
- Antes de nova importação, use **Identificar conta desta análise** em uma análise migrada para associar explicitamente seu histórico e manter fila/proteção na mesma conta. Sem identificação, os dados permanecem no espaço isolado e no backup; não são misturados à conta nova.
- Revisar conserva eventos e solicita nova observação. Limpar apaga somente o histórico/checks da conta atual, com confirmação; não apaga snapshots, proteção nem auditoria da importação.
- O histórico não depende da retenção de snapshots. O volume de eventos cresce localmente até limpeza explícita.

## Pesquisa pública, consultada em 02/12/2026

A [Meta documenta a centralização do download na Central de Contas](https://about.fb.com/news/2023/10/manage-your-information-across-apps/). Sua [documentação de portabilidade](https://about.fb.com/wp-content/uploads/2020/08/Facebook-Comments-to-FTC-on-Data-Portability.pdf) descreve formatos HTML/JSON; não é um schema atual de seguidores. A [página de ajuda específica do Instagram](https://help.instagram.com/181231772500920) não pôde ser lida pela ferramenta nesta execução. Portanto, não se declara que a pesquisa validou todos os formatos atuais: os formatos suportados foram delimitados pela base existente e fixtures sintéticas, com rejeição conservadora dos demais.

A [página pública da Invertexto](https://www.invertexto.com/nao-seguidores-instagram) apresenta a comparação de não seguidores. A [política pública das extensões](https://www.invertexto.com/politica-privacidade-extensoes) declara processamento no navegador para Não Seguidores Pro, envio de dados para aquisição/validação de licença e remoção automática. Esta implementação mantém a análise de exportações local e não adiciona licenciamento remoto. Não foi lido nem copiado código proprietário nesta execução; a comparação é documental, não um benchmark de execução do concorrente.

## Validação e medidas

Comandos reproduzíveis: `npm ci --ignore-scripts`, `npm test`, `npm run check`, `node tools/compare-import.mjs`, `npx playwright install chromium`, `node tools/browser-smoke.mjs`, `node tools/extension-smoke.mjs`.

11 testes cobrem ZIP real com 1.389 perfis, JSON/HTML, múltiplos arquivos, duplicidade, inválidos, links conflitantes, incompletos, observações de indisponibilidade, reativação, renomeação sem associação especulativa, importação repetida, contas distintas, proteção, revisão, limpeza, restauração JSON, migração 1.1.3, retenção independente de snapshot, bloqueios/login/erro e limites de ZIP. Os testes usam também o reducer e saneador extraídos do aplicativo integrado.

No cenário de 1.389 perfis, 833 tinham evidências sintéticas anteriores válidas: 833 verificações evitadas, 556 pendentes; 0 perfis classificados como indisponíveis só pelo ZIP. As 833 classificações esperadas coincidiram com as obtidas e não houve falso indisponível entre os 556 restantes (precisão 833/833 e especificidade 556/556 neste conjunto construído). Isso não mede precisão em contas reais nem sustenta a hipótese de 60% de desativados.

Comparação do parser no mesmo processo, ZIP e adaptador de descompactação, 30 execuções: mediana 1.1.3 **4,47 ms**, 1.2.0 **5,65 ms**; p95 **8,23 ms** e **10,05 ms**. Medidas variam com máquina/carga e excluem seleção de arquivo, renderização e persistência. A nova validação tem custo local adicional. O ganho é a redução do trabalho online redundante, sem aumentar frequência de solicitações. Não se converte essa redução em tempo real garantido.

Smoke test do aplicativo com APIs simuladas e rede externa bloqueada passou. Smoke test da extensão MV3 instalada em perfil Chromium descartável, offline, passou com worker e chrome.storage reais: duas importações, recarregamento, histórico reaproveitado e proteção retida. Nenhuma sessão automática foi iniciada, nenhum perfil Instagram foi aberto e nenhuma ação de conta foi executada. A captura visual foi inspecionada.

Não foram executadas remoções reais, validação online dos seletores atuais do Instagram, teste de notebook bloqueado nem validação em perfil Brave do usuário. A criptografia existente não foi redesenhada; o teste de roundtrip cobre o payload JSON, não um ensaio completo de recuperação de senha. Estes limites devem acompanhar a revisão; não representam aprovação para publicação pública.
