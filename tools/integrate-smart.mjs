// One-time, exact-boundary integration of the formatted, recovered 1.1.3 application.
import fs from 'node:fs';
const path='assets/app-BNli0GFK.js';let s=fs.readFileSync(path,'utf8');
function replace(a,b){if(s.split(a).length!==2)throw Error('Ambiguous integration: '+a.slice(0,80));s=s.replace(a,b);}
s=`import {importFiles, username as smartUsername} from './smart-import.js';\nimport {migrate, reduceSmart, results} from './verification-history.js';\nimport {createHistoryPanel} from './history-panel.js';\n`+s;
replace('function Ac(c) {','function Ac(c) { return migrate(c ?? {}, legacyClean(c)); }\nfunction legacyClean(c) {');
replace('function J0(c, o) {','function J0(c, o) { return reduceSmart(c,o,legacyReduce); }\nfunction legacyReduce(c, o) {');
const begin=s.indexOf('function v2(c) {'),end=s.indexOf('async function g2(c)',begin);
s=s.slice(0,begin)+'function v2(c) { return importFiles(c,n2); }\n'+s.slice(end);
replace('    [j, m] = L.useState(""),','    [j, m] = L.useState(""),\n    [owner, setOwner] = L.useState(""),');
replace('            M(U),','            setOwner(U.accountHint || ""),\n            M(U),');
replace('            exportedAt: C.exportedAt,','            ownerKey: smartUsername(owner) ? "account:"+smartUsername(owner) : undefined,\n            audit: C.audit,\n            importSummary: {duplicates:C.duplicates,incomplete:C.incomplete,invalid:C.audit.length},\n            exportedAt: C.exportedAt,');
replace('                            children: "Salvar análise",','                            children: "Salvar análise",');
const marker='                          i.jsx(te, {\n                            variant: "primary",\n                            onClick: R,';
replace(marker,`                          i.jsxs("label", {className:"label", children:["Conta proprietária (@usuário): confirme para reaproveitar histórico; vazio isola esta importação", i.jsx("input", {className:"input", value:owner, onChange:e=>setOwner(e.target.value), maxLength:31})]}),\n${marker}`);
replace('{ map, out } = summarize(users, checks, sid),','{ map, out } = summarize(users, checks, sid, data),');
replace('summarize(raw, a.data.checks ?? [], sid).map','summarize(raw, a.data.checks ?? [], sid, a.data).map');
replace('function SLReviewPanel({ route }) {','const SmartHistoryPanel = createHistoryPanel(L, Hl);\nfunction SLReviewPanel({ route }) {');
replace('children: [i.jsx(SLReviewPanel, { route: E }), j],','children: [i.jsx(SmartHistoryPanel, {}), i.jsx(SLReviewPanel, { route: E }), j],');
// Comparison charts must not compare separate accounts.
replace('const Se = [...r.snapshots].sort((xe, Qe) =>','const Se = r.snapshots.filter(s=>s.ownerKey===Q.ownerKey).sort((xe, Qe) =>');
fs.writeFileSync(path,s);

