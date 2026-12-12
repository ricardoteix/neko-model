# 🐱 Neko Model — Conceptual, Logical & SQL DDL Database Modeling

[🇧🇷 Português](./README.md) · 🇺🇸 **English**

A declarative compiler, SVG renderer, and bidirectional visual editor for end-to-end **Database Modeling** — from **Conceptual ER Diagrams (Peter Chen's Notation)** to **Logical Relational Diagrams (Tables, PK/FK, Crow's Foot & `(min,max)`)** all the way to executable **SQL DDL (`CREATE TABLE`)** scripts.

```
  🔷 Conceptual (chenER)  ──[ ⚡ Generate Logical ]──▶  🗃️ Logical (logicalER / modeloLogico)  ──[ 🧾 Export SQL ]──▶  SQL DDL
  Entities, Diamonds,                                   Tables, Typed Columns, PK/FK,                                 PostgreSQL, MySQL,
  Ellipses & Specializations                            Crow's Foot + (min,max) & Notes                               SQLite (CREATE TABLE)
```

## 🌐 Online Playground & Visual Beginner's Guide

- **Online Playground** (no installation required): **[https://ricardoteix.github.io/neko-model/](https://ricardoteix.github.io/neko-model/)**
- **📖 Visual Beginner's Handbook (Carlos Alberto Heuser school — PT-BR)**: **[docs/guia-modelagem-heuser.md](./docs/guia-modelagem-heuser.md)** — illustrated step-by-step guide from zero to Logical ER & SQL `CREATE TABLE`
- **⚡ 1-Page Heuser Cheat Sheet (PT-BR)**: **[docs/cola-rapida-heuser.md](./docs/cola-rapida-heuser.md)**

---

## 📑 Table of Contents

- [🚀 Key Features](#-key-features)
- [🛠️ How to Run the Project](#️-how-to-run-the-project)
- [🔷 Conceptual DSL (`chenER`)](#-conceptual-dsl-chener)
- [🗃️ Logical ER DSL (`logicalER` / `modeloLogico`)](#️-logical-er-dsl-logicaler--modelologico)
- [📝 Sticky Notes & Annotations (`note` / `nota`)](#-sticky-notes--annotations-note--nota)
- [⚡ Conceptual → Logical Automated Conversion](#-conceptual--logical-automated-conversion)
- [🧾 SQL DDL Export (`CREATE TABLE`)](#-sql-ddl-export-create-table)
- [🎨 Playground, Themes, Shortcuts & Exports](#-playground-themes-shortcuts--exports)
- [📦 Programmatic Library API](#-programmatic-library-api)
- [🏷️ Automated Versioning & Contributing](#️-automated-versioning--contributing)
- [📜 License](#-license)

---

## 🚀 Key Features

### Modeling Engines
- **Conceptual Model (`chenER`)**: Bilingual declarative DSL (EN & PT-BR) for strong/weak entities, regular/identifying relationships, attributes (primary key, partial key, multivalued, derived, composite with visual editing and per-child manual positioning), specializations/generalizations (`disjoint`/`overlapping`, `partial`/`total`), and native support for Unicode identifiers (accents) and quoted names with spaces.
- **Two Faithful Conceptual Schools (Heuser vs. Peter Chen) + Semantic Linter**:
  - **`notation heuser`** *(Playground & Guide default; accepts `minmax` and `brmodelo` aliases)*: **Carlos Alberto Heuser (brModelo)** school with lollipop/circle attributes (`○` regular, `●` primary key, `◐` partial key, `(1,n)` multivalued, dashed stem for derived), single-border weak entities and identifying relationships with identifying edge marker, single-line (`--`) look-across `(min, max)` cardinalities, and locale-aware specialization triangle `(t, d)`/`(p, o)` (EN) or `(t, e)`/`(p, c)` (PT-BR).
  - **`notation chen`**: **Peter Chen (Elmasri & Navathe)** school with ellipse attributes, double-border weak entities & identifying relationships, `1`/`N`/`M` with `--`/`==` participation lines, and specialization circle (`d`/`o`) with total superclass double line and `⊂` subset arcs.
  - **Anti-hybrid protection**: live semantic linter with top-right canvas badge & one-click quick-fixes, contextual connection inspector separating Cardinality from Role, and confirmation modal summarizing changes when switching schools.
- **Logical Relational Model (`logicalER` / `modeloLogico`)**: Tables with typed columns, visual constraint badges (`PK`, `FK`, `NN`, `UQ`), inline SQL dialect directive (`dialect postgresql | mysql | sqlite`) with DBMS-specific type suggestions, identifying (solid) and non-identifying (dashed) relationships, supporting **Crow's Foot**, **Numeric `(1,1)` / `(0,n)`**, or **Both** notations simultaneously (default).
- **Automatic Foreign Key Creation**: Dragging a connection port from Table A to Table B on the logical canvas creates the relationship and automatically appends the corresponding `FK` column derived from Table A's `PK`.
- **Views (`view` / `visao`)**: Dashed cards for `CREATE VIEW` and `CREATE MATERIALIZED VIEW`, with `..>` dependency arrows, column import from sources, and an editable or auto-generated `SELECT`.
- **Sticky Notes & Annotations (`note` / `nota`)**: Folded-corner visual notes with a default light-yellow background (`#fef9c3`), customizable pastel swatches, multiline text, and **dotted annotation links** to any element in both modes.

### Conversion & Code Generation
- **Automated Conceptual → Logical Converter**: Applies classical ER-to-Relational mapping rules (Elmasri & Navathe / Heuser) with full support for both `(min, max)` and classic Chen cardinalities, heuristic SQL data type inference, and 3 selectable specialization strategies — featuring a live preview modal and instant `Ctrl+Z` undo.
- **Multi-Dialect SQL DDL Export**: Generates topologically ordered `CREATE TABLE` scripts (parent tables before child tables), composite PK/FK constraints, automatic reserved-word quoting, and support for **PostgreSQL**, **MySQL (InnoDB)**, and **SQLite** (automatically inherited from the diagram's `dialect` directive).

### Playground Workspace & Automation
- **Bidirectional Visual Editor + CodeMirror 6**: Collapsible code panel with bilingual syntax highlighting kept in real-time sync with the interactive SVG canvas — including visual creation and editing of composite attributes on Entities, Relationships, and Attributes.
- **Canvas Properties & Smooth Navigation**: Click the empty canvas to view diagram counts and adjust theme, viewport mode (**Free 1:1** or **Auto-fit**), grid (default **Subtle**), conceptual/logical notation, and SQL dialect. Includes **cursor-anchored zoom** and 1:1 SVG matrix-tracked cursor dragging.
- **Clean UI & Persistent Preferences**: Hamburger menu, *Preferences* submenu persisted in `localStorage`, Welcome Onboarding Modal, interactive Guide & Examples drawer (13 conceptual examples in `(min, max)` + logical examples), and About modal with dynamic build version badge.
- **Multiple Formats & LLM Automation**: Open/save `.nkm`, export **SVG**, **PNG (2x)**, and **SQL DDL (`.sql`)**, plus Base64 URL conversion route (**`#/convert`**), **`llms.txt`**, and standalone ESM bundle (**`lib/neko-model.mjs`**).

---

## 🛠️ How to Run the Project

### Prerequisites
- Node.js **18+**
- npm

### Commands
```bash
# Install dependencies
npm install

# Run the playground dev server (Vite hot reload)
npm run dev

# Run the unit test suite (Vitest)
npm test

# Build the core library (dist/) and playground (dist-playground/)
npm run build
```

---

## 🔷 Conceptual DSL (`chenER`)

Conceptual diagrams start with the `chenER` header and accept line comments using `//` or `%%`, along with keywords in **English** or **Portuguese (PT-BR)**.

### Bilingual Keywords

| Concept | English (EN) | Portuguese (PT-BR) |
| :--- | :--- | :--- |
| Model title / name | `title "..."` / `name "..."` | `titulo "..."` / `nome "..."` |
| Theme config | `theme` | `tema` |
| Conceptual school / notation | `notation` (`heuser` \| `chen`; aliases: `minmax`, `brmodelo`) | `notacao` (`heuser` \| `chen`; aliases: `minmax`, `brmodelo`) |
| Attribute layout | `attribute_layout` | `layout_atributos` |
| Strong / weak entity | `entity` / `weak_entity` | `entidade` / `entidade_fraca` |
| Regular / identifying relationship | `relationship` / `identifying_relationship` | `relacionamento` / `relacionamento_identificador` |
| Specialization | `specialization` (`type`, `participation`, `superclass`, `subclasses`) | `especializacao` (`tipo`, `participacao`, `superclasse`, `subclasses`) |
| Attribute modifiers | `key`, `weak_key`, `multivalued`, `derived`, `composite(...)` | `chave`, `chave_parcial`, `multivalorado`, `derivado`, `composto(...)` |
| Sticky Note | `note` | `nota` |

### Complete Example (`chenER`)

```chenER
// Conceptual Order Model (Carlos Alberto Heuser / brModelo School)
chenER
theme default                 // Options: default, dark, forest, neutral
notation heuser               // Options: heuser (default; aliases minmax/brmodelo) or chen
attribute_layout manual       // Options: manual (default), default, zigzag, classic

entity Customer [pos: 180, 220] {
  id key
  name
  phones multivalued
  address composite(street [offset: -90, -40], city, zip)
}

weak_entity Order [pos: 620, 220] {
  order_no weak_key
  "Order Date"
  total_amount derived
}

identifying_relationship Places [pos: 400, 220] {
  sales_channel
}

Customer -- Places : (0, N)
Places -- Order : (1, 1)

specialization CustomerType [pos: 180, 440] {
  type: disjoint              // disjoint (d) or overlapping (o)
  participation: total        // partial (--) or total (==)
  superclass: Customer
  subclasses: Individual, Company
}

entity Individual [pos: 80, 560] {
  ssn
}

entity Company [pos: 280, 560] {
  tax_id
}
```

> **`heuser` vs `chen` school:** Under `heuser` (Carlos Alberto Heuser / brModelo — aliases `minmax` and `brmodelo`), attributes render as circles (`●`/`○`/`◐`), weak entities use single borders with an identifying marker, specializations use triangles `(t, d)`/`(p, o)` (or `(t, e)`/`(p, c)` in PT-BR), and all relationship links use single lines (`--`) with `(min, max)` pairs. Under `chen` (Peter Chen / Elmasri & Navathe), attributes render as ellipses, weak entities use double borders, specializations use `d`/`o` circles with `⊂` subset arcs, and connections use `1`/`N`/`M` with `--`/`==`. The Playground includes a live **Semantic Linter** popover (with one-click quick-fixes) and a **confirmation modal** when switching schools to prevent hybrid diagrams.

### Identifiers, Positioning & Styling in Conceptual Mode
- **Unicode & quoted identifiers**: accented letters work directly unquoted (`número`, `endereço`, `Código`); multi-word names with spaces can be double-quoted (`"Order Date"`).
- **Absolute coordinates (`pos`)**: `[pos: X, Y]` pins a node's center on the canvas (updated live as you drag elements).
- **Relative direction (`dir`)**: on connections (`--` or `==`), `[dir: left|right|up|down]` guides automatic layout propagation.
- **Attribute & sub-attribute offset (`offset`)**: `[offset: dx, dy]` positions both root attributes and individual sub-attributes inside `composite(...)` relative to their parent (with smooth cascade dragging and expanded automatic fan spacing for 4+ sub-attributes).
- **Custom colors**: `[fill: #e3f2fd, stroke: #1e88e5, text: #0d47a1, strokeWidth: 2]` (supports quoted or unquoted `#hex` colors).

---

## 🗃️ Logical ER DSL (`logicalER` / `modeloLogico`)

Logical diagrams start with the `logicalER` (or `modeloLogico` / `logicoER`) header and are detected automatically whenever you open a `.nkm` file.

### Configuration, SQL Dialect & Cardinality Notation

Adjust settings via **Canvas Properties**, **Preferences → Logical Notation**, or directly in DSL:
- **`notation` / `notacao`**:
  - `both` *(default)*: renders **Crow's Foot symbols + `(min,max)` numeric labels** together.
  - `crowsfoot`: renders **Crow's Foot** symbols only.
  - `numeric`: renders **`(1,1)` / `(0,1)` / `(1,n)` / `(0,n)`** labels only.
- **`dialect` / `dialeto`**: `postgresql` *(default)*, `mysql`, or `sqlite` — persisted in the DSL, drives DBMS-specific column type dropdown suggestions in the inspector, and pre-selects the target dialect for SQL export and `#/convert?output=SQL`.

| Cardinality | Crow's Foot DSL Token | Numeric DSL Syntax | Visual Label |
| :--- | :---: | :---: | :---: |
| Exactly one | `\|\|` | `(1,1)` or `(1)` | `(1,1)` |
| Zero or one | `\|o` / `o\|` | `(0,1)` or `(0..1)` | `(0,1)` |
| One or many | `\|{` / `}\|` | `(1,n)` or `(1..N)` | `(1,n)` |
| Zero or many | `o{` / `}o` | `(0,n)` or `(0..N)` | `(0,n)` |

**Line Style:**
- `--` : **Identifying** relationship (solid line — FK is part of the PK).
- `..` : **Non-identifying** relationship (dashed line — standard FK).

### Column Constraints (`[...]`)
- `pk` / `primary key` — Primary Key (combinable as `[pk, fk]` for associative/weak tables)
- `fk` / `fk -> Table.column` — Foreign Key (optional explicit target reference)
- `nn` / `not null` — Not Null
- `uq` / `unique` — Unique

### Complete Example (`logicalER`)

```logicalER
logicalER
theme default
notation both
dialect postgresql

table Customer [pos: 180, 220] {
  customer_id: int [pk, not null]
  name: varchar(100) [not null]
  email: varchar(150) [unique]
}

table Order [pos: 540, 220] {
  order_id: int [pk, not null]
  customer_id: int [fk -> Customer.customer_id, not null]
  order_date: date [not null]
  total_amount: decimal(10,2)
}

table OrderItem [pos: 900, 220] {
  order_id: int [pk, fk -> Order.order_id, not null]
  product_id: int [pk, fk -> Product.product_id, not null]
  quantity: int [not null]
}

table Product [pos: 900, 460] {
  product_id: int [pk, not null]
  name: varchar(120) [not null]
}

Customer ||..o{ Order : "places"
Order ||--|{ OrderItem : "contains"
Product (1,1) -- (0,n) OrderItem : "referenced by"
```

### Views (`view` / `visao`)

A view is a named query: it shows columns (name and type) but has no PK, FK, or other constraints.

```logicalER
view vw_orders [pos: 580, 280] {
  name: varchar(100)
  total_amount: numeric(10,2)
}

materialized_view vw_customer_total {
  name: varchar(100)
  total_spent: numeric(10,2)
  as: "SELECT name, SUM(total_amount) AS total_spent FROM vw_orders GROUP BY name"
}

Customer ..> vw_orders
Order ..> vw_orders
vw_orders ..> vw_customer_total
```

- **`Source ..> View`**: states which tables or views it reads from. Creates no FK. On the canvas, drag between a table and a view in either direction. The canvas refuses links that would form a cycle.
- **`as: "SELECT ..."`** *(optional)*: query used in the exported SQL. Use `\n` for line breaks and `\"` for quotes. Without it, the SELECT is generated from the columns and linked sources, joined through the diagram's FKs. If the sources have no FK between them, the script uses `CROSS JOIN` and adds a comment asking for review.
- **Materialized view**: `materialized_view` / `visao_materializada` or `[materialized]`. PostgreSQL only; exported as a regular view, with a comment, in MySQL and SQLite.
- **Import columns**: pick columns from linked sources in the view inspector. Repeated names get the source name appended (e.g. `id_Order`).

---

## 📝 Sticky Notes & Annotations (`note` / `nota`)

Available in both **Conceptual** and **Logical** modes via the **`📝 Note`** tool in the left toolbox.

- **Default color**: light yellow (`#fef9c3`), customizable via color picker or 5 quick pastel swatches in the Properties Inspector.
- **Multiline text**: encoded with `\n` in DSL and edited live via `<textarea>` in the inspector.
- **Dotted annotation links**: drag from any note's connection port to an entity, relationship, attribute, or table (or vice versa).
- **Clean integration**: notes and their dotted links are **automatically preserved** during Conceptual → Logical conversion and cleanly **ignored** during SQL DDL export.

**Syntax (Conceptual):**
```chenER
chenER
entity Customer [pos: 180, 220] {
  id key
}
note CustomerRule "Validate unique email\non registration" [pos: 440, 140, fill: #fef9c3]
CustomerRule -- Customer
```

**Syntax (Logical):**
```logicalER
logicalER
table Customer [pos: 180, 220] {
  customer_id: int [pk, not null]
}
note IndexHint "Add unique index\nfor fast email lookup" [pos: 480, 140] [fill: #dbeafe]
IndexHint .. Customer
```

---

## ⚡ Conceptual → Logical Automated Conversion

While in **Conceptual** mode, click **`⚡ Generate Logical`** in the top header to open the live-preview conversion modal. Mapping follows classical **Elmasri & Navathe / Heuser** ER-to-Relational rules:

| Conceptual Construct (Chen) | Logical Relational Mapping |
| :--- | :--- |
| **Strong Entity** | Table with `PK` (synthesizes `<entity>_id` if no explicit key is present) |
| **Weak Entity + Identifying Rel.** | Table with composite `PK + FK` from owner + partial key and solid line (`--`) |
| **Composite Attribute** | Flattened prefixed columns (`address_street`, `address_city`, `address_zip`) |
| **Multivalued Attribute** | Auxiliary table (`<Entity>_<Attribute>`) with composite `PK + FK` and `1..1 — 0..N` link |
| **Derived Attribute** | Omitted by default (optional toggle in modal) |
| **`1:N` Relationship** | `FK` and relationship attributes migrate to the `N`-side table |
| **`1:1` Relationship** | `UNIQUE` `FK` migrates to the total-participation side (or target table) |
| **`N:M` or N-ary Relationship** | New **associative table** with composite `PK + FK` + relationship attributes |
| **Recursive Relationship** | Self-referencing `FK` (`1:N`) or associative table (`N:M`) with disambiguated names |
| **Specialization / Generalization** | 3 selectable strategies: **Superclass + Subclasses** *(default)*, **Single Table**, or **Table per Subclass** |

- **Heuristic SQL Type Inference**: automatically infers realistic types such as `int` (keys/counts), `varchar(150)` (`email`), `varchar(20)` (`phone`), `date` (`*_date`), `timestamp`, `decimal(10,2)` (`price`/`amount`/`total`), `boolean` (`active`/`is_*`), `text` (`description`), and `varchar(100)` as default.
- **Reversible**: your original Conceptual diagram stays in the undo stack — press **`Ctrl+Z`** anytime to go back.

---

## 🧾 SQL DDL Export (`CREATE TABLE`)

While in **Logical** mode, click **`🧾 Export SQL`** (in the header or Hamburger Menu) to preview, copy, or download the `.sql` schema script.

- **Supported dialects**: **PostgreSQL** *(default)*, **MySQL (`InnoDB` / `utf8mb4`)**, and **SQLite (`PRAGMA foreign_keys = ON`)**.
- **Topological dependency ordering**: parent tables are emitted before dependent child tables (and `DROP TABLE IF EXISTS` in reverse dependency order when enabled).
- **Views**: created after tables, in `..>` order, and dropped before them. If your query reads from another view, link them with `..>` to guarantee the order.
- **Composite keys & safe quoting**: handles composite `PRIMARY KEY` and `FOREIGN KEY` constraints, infers FK targets from diagram relations when inline references are omitted, and quotes SQL reserved words automatically (e.g., `"Order"` / `` `Order` ``).
- **Configurable options**: `IF NOT EXISTS`, `DROP TABLE IF EXISTS`, and `ON DELETE` action (`NO ACTION`, `RESTRICT`, `CASCADE`, `SET NULL`).

**Sample Output (PostgreSQL):**
```sql
-- Generated by Neko Model (PostgreSQL)

CREATE TABLE IF NOT EXISTS Customer (
  customer_id INTEGER NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  CONSTRAINT pk_customer PRIMARY KEY (customer_id)
);

CREATE TABLE IF NOT EXISTS "Order" (
  order_id INTEGER NOT NULL,
  customer_id INTEGER NOT NULL,
  order_date DATE NOT NULL,
  total_amount NUMERIC(10,2),
  CONSTRAINT pk_order PRIMARY KEY (order_id),
  CONSTRAINT fk_order_customer FOREIGN KEY (customer_id) REFERENCES Customer (customer_id)
);
```

---

## 🎨 Playground, Themes, Shortcuts & Exports

### Themes, Canvas Properties & Preferences (persisted in `localStorage`)
- **Canvas Properties**: clicking any empty area of the canvas opens a diagram summary with quick controls for **Theme**, **Viewport Mode**, **Grid**, **Conceptual Notation (`minmax` / `chen`)**, **Attribute Spacing**, **Logical Notation**, and **SQL Dialect**.
- **Visual Composite Attributes**: add sub-attributes directly in the **Entity**, **Relationship**, or **Attribute** inspector (checking *Composite (⑂)*), or click any existing attribute with the `⚬ Attribute` canvas tool; each sub-attribute can be dragged individually for manual positioning.
- **Themes**: `default` (light), `dark`, `forest`, and `neutral` (high-contrast B&W).
- **Viewport Mode & Zoom**: **Free 1:1** (default — 1 SVG unit = 1 screen pixel) or **Auto-fit** (clamped to `1.0x` max scale), with **cursor-anchored mouse-wheel zoom**.
- **Grid**: toggle snap-to-grid (`10px`, `20px`, `40px`) and customize grid color with presets (*Subtle* as default, *Default*, *Contrast*) or a free color picker.
- **Language**: instant toggle between **Português (PT-BR)** and **English (EN)**.

### Keyboard Shortcuts
| Shortcut | Action |
| :--- | :--- |
| `V` or `Esc` | Select tool / close active modals & menus |
| `H` or hold `Space` | Pan tool (move canvas) |
| `Ctrl + Z` / `Ctrl + Y` | Undo / Redo |
| `Delete` / `Backspace` | Delete selected nodes or connections |
| `Ctrl + Click` / Background drag | Multi-selection (Marquee) for group drag or H/V alignment |
| `Mouse Wheel` | Cursor-anchored zoom in / zoom out |

### Export Formats & Automation (`#/convert` & `llms.txt`)
- **`.nkm`**: save & reopen DSL source files (auto-detects Conceptual vs Logical).
- **`.svg`**: clean, standalone vector graphics (no interactive handles).
- **`.png`**: crisp high-resolution (`2x` Retina) raster image.
- **`.sql`**: executable SQL DDL script (in Logical mode).
- **URL Converter (`#/convert`)**: convert any Base64/Base64URL-encoded diagram directly to `PNG`, `SVG`, or `SQL` via link:
  ```
  https://ricardoteix.github.io/neko-model/#/convert?in=<BASE64_UTF8_DSL>&output=PNG
  ```
- **LLM & Script Automation**: see **[`llms.txt`](https://ricardoteix.github.io/neko-model/llms.txt)** for the full headless/agent integration contract (including browserless rendering via the published standalone ESM bundle at `https://ricardoteix.github.io/neko-model/lib/neko-model.mjs`).

---

## 📦 Programmatic Library API

You can import and use Neko Model's core engine directly in TypeScript/JavaScript projects:

```ts
import {
  render,
  detectDiagramKind,
  parseDSL,
  convertConceptualToLogical,
  generateSQL
} from "neko-model";

const conceptualCode = `
chenER
notation heuser
entity Customer {
  id key
  name
}
entity Order {
  id key
  order_date
}
relationship Places
Customer -- Places : (0, N)
Places -- Order : (1, 1)
`;

// 1. Render SVG (automatically detects chenER vs logicalER/modeloLogico)
const kind = detectDiagramKind(conceptualCode); // "conceptual"
const conceptualSvg = render(conceptualCode, { theme: "default" });

// 2. Convert Conceptual -> Logical
const { ast: logicalAst } = convertConceptualToLogical(parseDSL(conceptualCode), {
  specializationStrategy: "super-and-sub",
  lang: "en"
});

// 3. Generate SQL DDL (PostgreSQL, MySQL, or SQLite)
const sql = generateSQL(logicalAst, { dialect: "postgresql" });
```

---

## 🏷️ Automated Versioning & Contributing

This repository follows **Conventional Commits 1.0.0** wired into GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml) + [scripts/bump-version.mjs](scripts/bump-version.mjs)):

| Commit Prefix | SemVer Bump on `main` | Included in `CHANGELOG.md`? |
| :--- | :--- | :---: |
| `feat!:` or `BREAKING CHANGE:` | **MAJOR** (`X+1.0.0`) | Yes |
| `feat:` / `feat(scope):` | **MINOR** (`X.Y+1.0`) | Yes |
| `fix:` / `perf:` / `revert:` | **PATCH** (`X.Y.Z+1`) | Yes |
| `docs:` / `chore:` / `refactor:` / `ci:` / `test:` | No bump | No |

On every push to `main`, the CI workflow runs unit tests, computes and applies the new version to `package.json`, `package-lock.json`, and `CHANGELOG.md`, tags and publishes a GitHub Release, and deploys the updated Playground to GitHub Pages with the live version badge at the base of the toolbox.

---

## 📜 License

This project is licensed under the **MIT License** — see the license file for details.
