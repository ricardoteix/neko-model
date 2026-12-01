/**
 * Reproducible documentation asset generator for Neko Model (`/docs/assets/*.png`).
 *
 * Uses the built Playground (`dist-playground/`) `#/convert?output=PNG&scale=2&download=false`
 * route via headless Chrome/Edge CDP (the exact same `svgToPngResult` engine behind the
 * Playground's "Download PNG" button) to render crisp 2x Retina PNG diagrams.
 *
 * Usage:
 *   npm run build
 *   node scripts/generate-docs-assets.mjs
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  parseDSL,
  stringifyAST,
  convertConceptualNotation,
  validateConceptualDiagram,
  convertConceptualToLogical,
  stringifyLogicalAST,
  generateSQL
} from "../dist/chen-er.es.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist-playground");
const assetsDir = path.join(rootDir, "docs", "assets");

if (!fs.existsSync(path.join(distDir, "index.html"))) {
  console.error("Missing dist-playground/index.html. Run `npm run build` first.");
  process.exit(1);
}

fs.mkdirSync(assetsDir, { recursive: true });

function encodeBase64Url(str) {
  return Buffer.from(str, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

// =============================================================================
// Curated Progressive Mini-World: "Empresa Neko" (Carlos Alberto Heuser school)
// =============================================================================

const DIAGRAM_01 = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Funcionario [pos: 300, 210] {
  matricula chave [offset: -115, -55]
  nome [offset: 115, -55]
  email [offset: 115, 55]
  data_admissao [offset: -115, 55]
}
`;

const DIAGRAM_02 = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Funcionario [pos: 340, 170] {
  matricula chave [offset: -135, -55]
  telefones multivalorado [offset: 135, -55]
  idade derivado [offset: 145, 45]
  endereco composto(rua [offset: -135, 50], numero [offset: -55, 90], cidade [offset: 55, 90], cep [offset: 135, 50]) [offset: -15, 95]
}
`;

const DIAGRAM_03 = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Departamento [pos: 180, 200] {
  cod_depto chave [offset: -20, -85]
  nome_depto [offset: -20, 85]
}

relacionamento Alocado [pos: 430, 200]

entidade Funcionario [pos: 680, 200] {
  matricula chave [offset: 20, -85]
  nome [offset: 20, 85]
}

Departamento -- Alocado : (1,1)
Alocado -- Funcionario : (0,N)
`;

const DIAGRAM_04 = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Cracha [pos: 160, 150] {
  num_cracha chave [offset: 0, -80]
}

relacionamento Utiliza [pos: 380, 150]

entidade Funcionario [pos: 600, 150] {
  matricula chave [offset: 20, -80]
  nome [offset: 130, 0]
}

relacionamento TrabalhaEm [pos: 600, 340] {
  horas_semana [offset: 110, 0]
}

entidade Projeto [pos: 320, 340] {
  cod_projeto chave [offset: -115, -45]
  titulo [offset: -115, 45]
}

Cracha -- Utiliza : (1,1)
Utiliza -- Funcionario : (1,1)
Funcionario -- TrabalhaEm : (0,N)
TrabalhaEm -- Projeto : (1,N)
`;

const DIAGRAM_05 = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Funcionario [pos: 220, 210] {
  matricula chave [offset: -110, -55]
  nome [offset: -110, 55]
}

relacionamento Supervisiona [pos: 530, 210]

Funcionario -- Supervisiona : (0,1) "supervisor" [offset: 0, 10]
Supervisiona -- Funcionario : (0,N) "supervisionado" [offset: 0, -10]
`;

const DIAGRAM_06 = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Funcionario [pos: 190, 210] {
  matricula chave [offset: -110, -55]
  nome [offset: -110, 55]
}

relacionamento_identificador Possui [pos: 440, 210]

entidade_fraca Dependente [pos: 700, 210] {
  sequencial chave_parcial [offset: 110, -60]
  nome_dependente [offset: 110, 0]
  parentesco [offset: 110, 60]
}

Funcionario -- Possui : (1,1)
Possui -- Dependente : (0,N)
`;

const DIAGRAM_07 = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Funcionario [pos: 380, 120] {
  matricula chave [offset: -125, -30]
  nome [offset: 125, -30]
}

especializacao TipoContrato [pos: 380, 260] {
  tipo: disjunta
  participacao: total
  superclasse: Funcionario
  subclasses: Efetivo, Estagiario
}

entidade Efetivo [pos: 200, 410] {
  salario_base [offset: -110, 45]
  plano_saude [offset: 80, 75]
}

entidade Estagiario [pos: 560, 410] {
  bolsa_auxilio [offset: 110, 45]
  semestre [offset: -80, 75]
}
`;

const DIAGRAM_08 = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Pessoa [pos: 380, 120] {
  cpf_cnpj chave [offset: -125, -30]
  nome [offset: 125, -30]
}

especializacao PapelComercial [pos: 380, 260] {
  tipo: sobreposta
  participacao: parcial
  superclasse: Pessoa
  subclasses: Cliente, Fornecedor
}

entidade Cliente [pos: 200, 410] {
  limite_credito [offset: -110, 50]
}

entidade Fornecedor [pos: 560, 410] {
  prazo_entrega [offset: 110, 50]
}
`;

const DIAGRAM_09 = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Projeto [pos: 220, 220] {
  cod_projeto chave [offset: -110, -45]
  orcamento [offset: -110, 45]
}

relacionamento_identificador Possui [pos: 460, 220]

entidade_fraca Entrega [pos: 700, 220] {
  numero_fase chave_parcial [offset: 115, -45]
  data_prevista [offset: 115, 45]
}

Projeto -- Possui : (1,1)
Possui -- Entrega : (1,N)

nota RegraOrcamento "Regra de negócio:\\nOrçamento deve ser > 0\\ne aprovado pela diretoria" [pos: 220, 80, fill: #fef9c3]
nota RegraEntrega "Toda entrega pertence a\\num único projeto ativo" [pos: 700, 80, fill: #dbeafe]

RegraOrcamento -- Projeto
RegraEntrega -- Entrega
`;

const DIAGRAM_10_HEUSER = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Funcionario [pos: 240, 160] {
  matricula chave [offset: -120, -45]
  nome [offset: -120, 45]
  telefones multivalorado [offset: 0, -90]
}

relacionamento_identificador Possui [pos: 490, 160]

entidade_fraca Dependente [pos: 740, 160] {
  sequencial chave_parcial [offset: 110, -45]
  nome_dependente [offset: 110, 45]
}

Funcionario -- Possui : (1,1)
Possui -- Dependente : (0,N)

especializacao TipoContrato [pos: 240, 310] {
  tipo: disjunta
  participacao: total
  superclasse: Funcionario
  subclasses: Efetivo, Estagiario
}

entidade Efetivo [pos: 130, 440] {
  salario_base [offset: -95, 55]
}

entidade Estagiario [pos: 350, 440] {
  bolsa_auxilio [offset: 95, 55]
}
`;

// Exact same model converted automatically to Peter Chen (Elmasri & Navathe)
const ast10Chen = convertConceptualNotation(parseDSL(DIAGRAM_10_HEUSER), "chen");
const DIAGRAM_10_CHEN = stringifyAST(ast10Chen);

// Full integrated "Empresa Neko" conceptual model
const DIAGRAM_11_FULL = `chenER
tema default
notacao heuser
layout_atributos manual

entidade Departamento [pos: 170, 260] {
  cod_depto chave [offset: -105, -55]
  nome_depto [offset: -105, 55]
}

relacionamento Alocado [pos: 390, 260]

entidade Funcionario [pos: 630, 260] {
  matricula chave [offset: -105, -95]
  nome [offset: 15, -105]
  telefones multivalorado [offset: 120, -95]
  endereco composto(rua [offset: -85, -45], cidade [offset: 85, -45]) [offset: -15, -175]
}

relacionamento TrabalhaEm [pos: 630, 460] {
  horas_semana [offset: 110, 0]
}

entidade Projeto [pos: 350, 460] {
  cod_projeto chave [offset: -115, -45]
  titulo [offset: -115, 45]
}

relacionamento_identificador Possui [pos: 890, 260]

entidade_fraca Dependente [pos: 1150, 260] {
  sequencial chave_parcial [offset: 110, -55]
  nome_dependente [offset: 110, 0]
  parentesco [offset: 110, 55]
}

especializacao TipoContrato [pos: 960, 450] {
  tipo: disjunta
  participacao: total
  superclasse: Funcionario
  subclasses: Efetivo, Estagiario
}

entidade Efetivo [pos: 820, 590] {
  salario_base [offset: -95, 55]
}

entidade Estagiario [pos: 1100, 590] {
  bolsa_auxilio [offset: 95, 55]
}

Departamento -- Alocado : (1,1)
Alocado -- Funcionario : (0,N)
Funcionario -- TrabalhaEm : (0,N)
TrabalhaEm -- Projeto : (1,N)
Funcionario -- Possui : (1,1)
Possui -- Dependente : (0,N)

nota RegraEmpresa "Mini-mundo Empresa Neko:\\nPronto para gerar Lógico e SQL!" [pos: 1150, 110, fill: #fef9c3]
RegraEmpresa -- Dependente
`;

// Real Logical ER generated directly by Neko Model's convertConceptualToLogical()
const logicalConv = convertConceptualToLogical(parseDSL(DIAGRAM_11_FULL), {
  specializationStrategy: "super-and-sub",
  includeDerived: false,
  notation: "both",
  lang: "pt-br"
});
logicalConv.ast.config.dialect = "postgresql";
// Arrange generated tables cleanly so zero connector lines pass behind table boxes
const logicalPos = {
  Departamento: { x: 120, y: 310 },
  Funcionario: { x: 600, y: 310 },
  Dependente: { x: 1120, y: 120 },
  Efetivo: { x: 1120, y: 320 },
  Estagiario: { x: 1120, y: 490 },
  Funcionario_Telefones: { x: 600, y: 60 },
  Projeto: { x: 120, y: 580 },
  TrabalhaEm: { x: 600, y: 580 }
};
for (const tbl of logicalConv.ast.tables) {
  if (logicalPos[tbl.id]) tbl.pos = logicalPos[tbl.id];
}
if (logicalConv.ast.notes?.[0]) {
  logicalConv.ast.notes[0].pos = { x: 1430, y: 120 };
}
const DIAGRAM_12_LOGICAL = stringifyLogicalAST(logicalConv.ast);
const GENERATED_SQL_PG = generateSQL(logicalConv.ast, {
  dialect: "postgresql",
  includeIfNotExists: true
});

const ITEMS = [
  { id: "01-entidade-atributos-basicos", dsl: DIAGRAM_01, kind: "conceptual" },
  { id: "02-atributos-avancados", dsl: DIAGRAM_02, kind: "conceptual" },
  { id: "03-relacionamento-1n", dsl: DIAGRAM_03, kind: "conceptual" },
  { id: "04-relacionamento-11-nm", dsl: DIAGRAM_04, kind: "conceptual" },
  { id: "05-autorrelacionamento-papeis", dsl: DIAGRAM_05, kind: "conceptual" },
  { id: "06-entidade-fraca-dependente", dsl: DIAGRAM_06, kind: "conceptual" },
  { id: "07-especializacao-te-heuser", dsl: DIAGRAM_07, kind: "conceptual" },
  { id: "08-especializacao-pc-heuser", dsl: DIAGRAM_08, kind: "conceptual" },
  { id: "09-notas-regras-negocio", dsl: DIAGRAM_09, kind: "conceptual" },
  { id: "10a-comparativo-heuser", dsl: DIAGRAM_10_HEUSER, kind: "conceptual" },
  { id: "10b-comparativo-chen", dsl: DIAGRAM_10_CHEN, kind: "conceptual" },
  { id: "11-mini-mundo-completo-heuser", dsl: DIAGRAM_11_FULL, kind: "conceptual" },
  { id: "12-mini-mundo-logico-relacional", dsl: DIAGRAM_12_LOGICAL, kind: "logical" }
];

// Validate zero conceptual linter issues on every single conceptual diagram!
for (const item of ITEMS) {
  if (item.kind === "conceptual") {
    const ast = parseDSL(item.dsl);
    const diags = validateConceptualDiagram(ast);
    if (diags.length > 0) {
      console.error(`Linter diagnostics found in ${item.id}:`, diags);
      process.exit(1);
    }
  }
}

// Serve dist-playground locally and render each diagram via #/convert?output=PNG&scale=2
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain"
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let filePath = path.join(distDir, urlPath === "/" ? "index.html" : urlPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, "index.html");
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

const chromeExe = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser"
].find((p) => fs.existsSync(p));

if (!chromeExe) {
  server.close();
  console.error("Chrome/Edge/Chromium executable not found.");
  process.exit(1);
}

const userDataDir = path.join(
  process.platform === "win32" ? "C:\\Windows\\Temp" : "/tmp",
  `neko-docs-cdp-${Date.now()}`
);
const cdpPort = 9300 + Math.floor(Math.random() * 400);
const proc = spawn(
  chromeExe,
  [
    `--remote-debugging-port=${cdpPort}`,
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--window-size=1600,1000",
    `--user-data-dir=${userDataDir}`,
    `http://127.0.0.1:${port}/`
  ],
  { stdio: "ignore" }
);

async function waitForWs() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${cdpPort}/json`);
      const targets = await r.json();
      const page = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error("Timed out waiting for Chrome CDP target");
}

const ws = new WebSocket(await waitForWs());
await new Promise((r, j) => {
  ws.onopen = r;
  ws.onerror = j;
});

let msgId = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const data = JSON.parse(ev.data);
  if (data.id && pending.has(data.id)) {
    const { resolve, reject } = pending.get(data.id);
    pending.delete(data.id);
    if (data.error) reject(new Error(data.error.message));
    else resolve(data.result);
  }
};

function cdp(method, params = {}) {
  const id = ++msgId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function evalJs(expression) {
  const res = await cdp("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true
  });
  if (res.exceptionDetails) {
    throw new Error(res.exceptionDetails.text + ": " + JSON.stringify(res.exceptionDetails.exception));
  }
  return res.result.value;
}

const manifest = {
  items: {},
  logicalDsl: DIAGRAM_12_LOGICAL,
  sqlPostgresql: GENERATED_SQL_PG
};

try {
  await cdp("Page.enable");
  await cdp("Runtime.enable");
  await new Promise((r) => setTimeout(r, 1000));

  for (const item of ITEMS) {
    const b64 = encodeBase64Url(item.dsl);
    const hash = `#/convert?in=${b64}&output=PNG&scale=2&download=false&filename=${item.id}`;
    const url = `http://127.0.0.1:${port}/${hash}`;

    await evalJs(`(() => { window.__NEKO_CONVERT_RESULT__ = undefined; })()`);
    await cdp("Page.navigate", { url });

    // Poll for #/convert ready state
    let result = null;
    for (let attempt = 0; attempt < 60; attempt++) {
      await new Promise((r) => setTimeout(r, 150));
      result = await evalJs(`(() => window.__NEKO_CONVERT_RESULT__ || null)()`);
      if (result && (result.status === "ready" || result.status === "error")) break;
    }

    if (!result || result.status !== "ready" || !result.base64) {
      throw new Error(`Failed rendering ${item.id}: ${JSON.stringify(result)}`);
    }

    const outPath = path.join(assetsDir, `${item.id}.png`);
    const buf = Buffer.from(result.base64, "base64");
    fs.writeFileSync(outPath, buf);

    const publicLink = `https://ricardoteix.github.io/neko-model/#/convert?in=${b64}&output=SVG&download=false&filename=${item.id}`;
    manifest.items[item.id] = {
      file: `assets/${item.id}.png`,
      width: result.width,
      height: result.height,
      bytes: buf.length,
      playgroundUrl: publicLink,
      dsl: item.dsl
    };
    console.log(`Generated docs/assets/${item.id}.png (${result.width}x${result.height}, ${(buf.length / 1024).toFixed(1)} KB)`);
  }

  const manifestOut = path.join(
    process.platform === "win32" ? "C:\\Windows\\Temp" : "/tmp",
    "neko-docs-manifest.json"
  );
  fs.writeFileSync(manifestOut, JSON.stringify(manifest, null, 2), "utf8");
  console.log(`\nAll ${ITEMS.length} PNG 2x assets generated cleanly! Manifest: ${manifestOut}`);
} finally {
  ws.close();
  proc.kill();
  server.close();
  try {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  } catch {}
}
