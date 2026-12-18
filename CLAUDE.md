# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun run dev             # development with hot-reload (static server, no SSH)
bun run start           # production
bun run build:graph     # rebuild public/graph.js (src/graph-client.ts) and public/graph3d.js (src/graph-3d.ts)
bun run build:site      # export the whole site to dist/ (what CI publishes to Pages)
bun run generate:static # regenerate static/ from beelink (the only thing that talks to live data)
bun test                # run tests
bun run typecheck       # TypeScript check
~/.pyenv/versions/3.11.7/bin/python3 -m pytest scripts/test_platforms.py -q  # browser regressions (Chromium/WebKit/Firefox) against dist/ — build:graph + build:site first; if a browser is missing: ~/.pyenv/versions/3.11.7/bin/python3 -m playwright install chromium-headless-shell webkit firefox (this Playwright wants its own headless-shell build, not another install's)
```

No build step for the dev server — Bun JIT-compiles TypeScript directly. `public/graph.js` needs an explicit rebuild; the published static site needs both `build:graph` and `build:site` (CI does both, see Deploy below).

## Repo layout

- `src/`: the running app — `render.ts` (shared HTML templates), `index.ts` (dev server), browser graph client. No SSH/DuckDB dependency.
- `scripts/`: offline generation + static export. `generate-static-entities.ts` (the top-N-per-type static precompute, talks to beelink), `build-site.ts` (packages `dist/` for Pages, does NOT talk to beelink), `benchmark.ts`; `lib/` holds the SSH/DuckDB query layer (`duckdb-ssh.ts`, `parquet-store.ts`, `cnpj-index.ts`) used only by the generator, never imported by `src/`.
- `data/schemas.json`: table catalog (dataset.table → columns), read by `scripts/lib/parquet-store.ts`.
- `static/`: output of `generate-static-entities.ts` — `entities/<id>.json` (one `{nodes,links}` network per entity) + `entities-index.json` (manifest). This is what both `src/index.ts` and `scripts/build-site.ts` serve/package — the single source of truth for entity data.
- `tests/`: `bun test` suite.
- `public/`: `graph.js` (built browser bundle) and `favicon.svg`.
- `dist/`: gitignored output of `bun run build:site` — CI builds this fresh on every deploy, never committed.

## Architecture

**The app is a fully static site**, servable two ways from the same `render.ts` templates:
1. **Dev server** (`src/index.ts`, `Bun.serve`) — renders pages on request from `static/`, using absolute (`/foo`) links.
2. **Static export** (`scripts/build-site.ts` → `dist/`, published by rodado under `rodado.xyz/plataformas/datative/`) — pre-renders every page to a file at build time, using relative (`foo`) links, because the site is served from a subpath, not domain root.

Neither ever queries live data — every route/file either serves a hardcoded HTML shell or reads a file under `static/`. All live querying happens offline, in `scripts/generate-static-entities.ts`, run manually against beelink.

**`src/render.ts`** is the shared piece: `renderGraphLanding(entitiesIndex, links)` and `renderGraphPage(id, entitiesById, links)`, both parameterized by a `LinkScheme` (`home`, `favicon`, `graphJs`, `entityHref`). `src/index.ts` calls these with absolute dev links; `scripts/build-site.ts` calls them with relative static links (`entityHref: id => \`e-${id}.html\``) and writes one HTML file per entity instead of routing on a query param.

**Request flow (dev server):** `GET /` → render landing page from `static/entities-index.json` → click an entity → `GET /?cnpj=<id>` renders the graph shell → browser fetches `GET /entities/<id>.json` (relative path — same one the static build serves as a real file) → server does `readFileSync(static/entities/<id>.json)` and returns it verbatim. No route exists for an arbitrary/uncomputed id — 404s if the file isn't there.

**Request flow (static site):** landing is `dist/index.html` (pre-rendered), each entity is its own `dist/e-<id>.html` with `window.__ENTITY_ID__` baked in (no query param to read), and `dist/entities/<id>.json` is a literal file `graph-client.ts` fetches by the same relative path. `graph-client.ts`'s `fetchGraph()` always does `fetch(\`entities/${id}.json\`)` — relative, no leading slash — so it resolves correctly under both "/" (dev) and "/datative/" (Pages project page) without any dev-vs-static branching in the client.

**Key files:**
- `src/render.ts`: shared HTML templates (see above).
- `src/index.ts`: `Bun.serve` — landing page, graph page shell, `/entities/:id.json` (reads `static/`), favicon, `graph.js` static serving. That's the entire route table.
- `scripts/build-site.ts`: same templates, pre-rendered to `dist/` — `index.html`, one `e-<id>.html` per entity, plus copies of `graph.js`, `favicon.svg`, `static/entities/`, and a `.nojekyll` (GitHub Pages otherwise runs the output through Jekyll, which ignores `_`-prefixed paths and can mangle others).
- `src/graph-client.ts` + `src/node-shape-programs.ts`: browser bundle (Sigma 4 + graphology) that renders whatever `{nodes,links}` JSON it's given. Rebuild with `bun run build:graph`.
- `src/cnpj-datasets.ts`: dataset configs (id, label, color, table, CNPJ/CPF columns, node type, `relatedLookups`) — 126 CNPJ/CPF-joinable entries (plus the `RELATED_DATASETS` reached by a second key). `relatedLookups` is config only — nothing in the generator or client reads it since the live `/api/lookup` routes were removed. Shared by the client (node coloring/panel metadata via `window.__DATASET_COLORS`/`window.__DATASET_META`, both injected by `render.ts`'s `renderGraphPage`) and by the generator (which tables to scan/join). No SSH dependency itself — pure config.

**Lookup sections slide open/closed** (`setSectionOpen`, Web Animations API on height): the duration follows the distance, 160 ms for a one-row table up to 500 ms from ~600 px, so every size moves at the same apparent speed; `prefers-reduced-motion` keeps the instant toggle.

**Lookup panel is rebuilt from the precomputed JSON, not a live endpoint.** The old `/api/lookup/*` routes (per-dataset row tables + "+ Grafo" add-on-demand) are gone along with the SSH backend; `graph-client.ts`'s `init()` now groups `data.nodes` by `datasetId` and builds the panel's `LookupResult[]` directly from each node's stored `row` (the raw SQL row the generator selected), using `window.__DATASET_META` to also list zero-hit datasets. Clicking a dataset's hub node in the graph calls `focusLookupSection(datasetId)` to expand/scroll to that section. `expandNode`/`expandRelatedDatasets`/`fetchLookupDataset`/the "+ Grafo" button were deleted (dead code once there was no live endpoint left to call).

**Lookup panel (row table) and graph nodes are decoupled.** The generator fetches up to `--panel-limit` (default 500) rows per dataset for a given entity, but only the first `--per-dataset-limit` (default 15) are drawn as visual graph nodes — the rest carry `inGraph: false` in the JSON. The panel table (built from `data.nodes` in full, in `graph-client.ts`) always shows every fetched row regardless of `inGraph`; the graph-building loops (`init()`'s per-dataset-hub grouping) skip any node with `inGraph === false` entirely — never call `graph.addNode`, never link it to a hub. This exists because a dataset with e.g. 95 hits for a bank would otherwise render as an unreadable starburst if every hit became a node.

**Panel/details panels are swapped from Sigma's usual default:** the lookup panel (per-dataset row tables) docks **left**, the node-details panel (raw attributes of the selected node) docks **right** — both in `injectPanelStyles()` in `graph-client.ts` (fixed `left`/`right`, `translateX` slide direction, and `makeResizable(panel, edge)`'s edge argument all have to agree, since the resize handle must sit on the panel's inner edge facing the graph).

**Layout rail, timeline, 3D.** The old layout `<select>` is gone: `buildLayoutRail()` draws icon buttons over the graph's top-left corner (`?layout=<name>` opens a page in that layout and is kept in the URL). `buildGraphDock()` adds a bottom bar with a per-year stacked histogram with an "up to year" range and a replay button. Dates come from `lookup-sort.ts`'s `rowDateKey`, per dataset over every row, client-side — no generator change; years outside 1901..next year count as undated (1900 is a placeholder in several sources), and undated nodes (sócios, undated datasets) always stay visible. `src/graph-filters.ts` (`hiddenNodes`, pure, tested) is the single "is this node shown?" answer for the Sigma reducers and the 3D view. The 3D layout lives in `src/graph-3d.ts` → `public/graph3d.js`, a separate minified IIFE bundle (three.js + 3d-force-graph, ~1.5 MB) loaded only when picked, via `window.__GRAPH3D_URL__` (content-hashed by `build-site.ts`). It draws fixed positions — radial x/y, height = date; the root, hubs and undated records sit on a "sem data" floor below the first year (never at a year height, or they read as survivors of the time filter) — with no force simulation, and Sigma is killed while it's up (one WebGL context at a time, for iOS). Sigma mounts into its own `#graph-2d` div because `Sigma.kill()` empties its container.

**Load performance.** `graph.js` and `graph3d.js` are minified and built with `--drop=console` (no console output in production; failures surface in the UI via `setStatus`/`showLoadFailure`) — Sigma 4 alone is ~380 KB of `graph.js`; the graph page preloads `entities/<id>.json` (`<link rel="preload" as="fetch" crossorigin>`) so the data downloads alongside the bundle; Google Fonts CSS no longer blocks first paint (`media="print"` + `onload`); `updateGraphLayout`'s Sigma resize/redraw is coalesced to one per frame.

**Stack:** TypeScript (strict) · Bun runtime · Sigma 4 · server-rendered HTML shell + static JSON · Portuguese UI.

## Deploy — rodado.xyz/plataformas/datative

The site lives at `https://rodado.xyz/plataformas/datative/`: the `rafapolo/rodado` Pages workflow checks this repo out, runs `bun install`, `build:graph` and `build:site` and copies `dist/` there on every rodado deploy. It does **not** run `generate:static` — a GitHub-hosted runner has no SSH key for beelink — so `static/entities/*.json` must already be committed. `.github/workflows/publica-rodado.yml` sends rodado a `datative-updated` repository_dispatch on each push here, so a push redeploys without waiting for an unrelated rodado change; it needs the `RODADO_DEPLOY_TOKEN` secret (same token as rios-do-brasil/tse-bens) and just logs and exits while it's unset. To publish fresh data: run `bun run generate:static` locally, commit `static/`, push.

Nothing on the site points back to GitHub: the footer links to rodado.xyz, and links written elsewhere (rodado analyses, `static/collections.json`) use the rodado address. `rafapolo.github.io/datative/` is only a redirect: `.github/workflows/pages.yml` publishes `redirect/` (`index.html` for the root, the same file as `404.html` for every other path), which sends the visitor to the same page and `?c=` on rodado.xyz. Relative links (see Architecture) are what let the same `dist/` work under any subpath.
## Static top-N generator — `scripts/generate-static-entities.ts`

`bun run generate:static` (flags: `--top=50`, `--per-dataset-limit=15` (graph-node cap per dataset), `--panel-limit=500` (row-table fetch cap per dataset), `--concurrency=6`, `--query-timeout-ms=60000`, `--max-distinct=1000000`, `--force`, `--ids=<cnpj_basico>,...` (rebuild only those empresa files, no ranking pass, index untouched — for timing/spot-checking a dataset change)) is the **only** thing in this repo that talks to beelink. Two passes:

1. **Rank** — for every CNPJ/CPF column in every `CNPJ_DATASETS` entry, run `SELECT DISTINCT <entity-key>` against beelink and accumulate, per entity, the set of distinct tables it appears in at least once. Rank by that **count of distinct datasets** (breadth), not raw row/edge count — a mega-corp dominating one dataset (e.g. huge PGFN dívida ativa volume) ranks below an entity spread across several different datasets, which makes a more varied, more interesting graph even with fewer total edges. This was a deliberate correction mid-project away from raw-degree ranking. Empresas and pessoas are ranked **separately** and `--top` is taken from each — a single mixed ranking is always ~100% companies (a person rarely accumulates the same dataset breadth as a bank), so pessoa entities would never surface otherwise.
2. **Build** — batched: every table is scanned **once for all target entities** (`WHERE <entityKeyExpr> IN (<all roots and CPFs>)`, capped at `--panel-limit` rows per entity with `row_number() OVER (PARTITION BY __key)`), and rows are dealt out per entity in JS. The old per-entity loop meant targets × datasets ≈ 18k full scans (~2,5 h, with timeouts on `estabelecimentos` under load); batched it's ~120 scans, dominated by `sih_servicos` (~14 min). Flags: `--batch-concurrency=1` (default since 2026-12-18: with 2, `bcb_agencia` and `sih_servicos` together got the remote duckdb killed — ssh exit 255 — four times in a row; the whole regeneration takes ~30 min to ~2 h serially), `--batch-timeout-ms=1800000`. beelink is shared and fails intermittently under memory pressure (`Out of buffer`, `ZSTD Decompression failure` on a parquet that reads fine, `free(): invalid size`), so batch queries retry those up to 4×. An aggregate over `br_me_cnpj.empresas` (`any_value` + `GROUP BY`) hit `Out of buffer` consistently, so razão social is deduped in JS instead. For each top entity (empresa-centered or pessoa-centered), fetch its base edges (empresa+sócios, or sócio→companies for a person) plus every cross-dataset hit — each cross-dataset node stores the full SQL row in `row`, not just id/label, so the client can render a rich per-dataset table without a second fetch — and write `static/entities/<id>.json` in the same `{nodes,links}` shape the old `/api/graph/:cnpj` endpoint used to return, plus a summary row in `static/entities-index.json`. For a pessoa entity whose CPF is masked in `br_me_cnpj.socios` (routine — the table masks most CPFs), the display label falls back to the first cross-dataset row's own name field rather than showing raw CPF digits.

**Two cardinality traps hit and fixed while building this** (both apply to any future change to the ranking pass):
- **Exclude `br_me_cnpj.empresas`/`socios`/`estabelecimentos`/`simples` from the ranking scan.** These are Receita's own full-history, undeduped base tables — every company appears in them trivially (no ranking signal), and each holds tens of millions of distinct values. They're still queried per-entity (cheap, targeted `WHERE cnpj_basico = X`) when building each top pick's actual network — just never full-scanned for ranking.
- **A `COUNT(DISTINCT ...)` pre-check gates the full `SELECT DISTINCT` fetch** (skip above `--max-distinct`, default 1,000,000). Found live: `br_pgfn_dividaativa.divida` (tens of millions of CPF/CNPJ debtors) hung the process for minutes even with a query timeout in place — **a timeout can't help here**, because the SSH child had already closed and returned its full payload; the hang was a single synchronous `JSON.parse` call blocking the whole (single-threaded) event loop, which a `setTimeout` can never preempt. The only fix is to not fetch the giant payload in the first place.

Entities in `--per-dataset-limit`-bounded cross-dataset lookups have no such cardinality problem (targeted point lookups, not full-table scans), so those still run against the big tables when building an individual entity's network.

## SSH DuckDB (offline generator only — `scripts/lib/`)

Queries run by piping SQL over SSH into the remote `duckdb` CLI (`scripts/lib/duckdb-ssh.ts`):

```
ssh -o ControlMaster=auto -o ControlPath=... -o ControlPersist=10m polo@beelink \
  '~/.local/bin/duckdb -readonly -json ~/rodado/basedosdados.duckdb'
```

This is the same DuckDB catalog the sibling `../rodado` project mirrors and extends (233 datasets / 1029 tables as of 2026-09; 1.396 tables by 2026-10) — `../rodado/docs/context/bridges.yaml` is the canonical source for which tables share a CNPJ/CPF join key (`bridges.yaml`'s `identity` category) and how dirty each one's column is (punctuation, missing leading zeros).

The default path used to point at `~/baseldosdados-data/basedosdados.duckdb`, a leftover from an old S3-era layout that no longer exists on beelink at all — every query was failing until this was repointed at `~/rodado/basedosdados.duckdb` (2026-09-05), the same file `../rodado` mirrors and queries.

SQL is written to the process's stdin (avoids shell-escaping the query) and the JSON array on stdout is parsed as the row set. `ControlMaster`/`ControlPersist` reuse one multiplexed SSH connection across all queries so only the remote `duckdb` process spawn is paid per query, not a fresh handshake.

**`-readonly` is required**: without it, each `duckdb <file>` invocation takes an exclusive lock on the database, so any two concurrent queries fail with a lock-conflict error.

Env overrides: `DUCKDB_SSH_USER`, `DUCKDB_SSH_HOST`, `DUCKDB_REMOTE_PATH`, `DUCKDB_REMOTE_BIN`, `DUCKDB_SSH_CONTROL_PATH`. Requires SSH key-based (`BatchMode`) access to the host — see `~/.ssh/config` for the `beelink` alias.

**br_me_cnpj join key:** `cnpj_basico` (8-digit root) links all tables:

| Table | Key columns |
|-------|------------|
| `empresas` | `cnpj_basico`, `razao_social`, `capital_social`, `porte`, `ano`, `mes` |
| `estabelecimentos` | `cnpj_basico`, `cnpj` (full 14-digit), `municipio`, `cnae_fiscal_principal`, `ano`, `mes` |
| `socios` | `cnpj_basico`, `nome`, `documento`, `ano`, `mes` |
| `simples` | `cnpj_basico`, `opcao_simples`, `opcao_mei` |

**Full CNPJ** = `cnpj_basico` (8) + `cnpj_ordem` (4) + `cnpj_dv` (2). For cross-dataset joins on `cpf_cnpj_*` columns, filter/branch by string length to distinguish CPFs (11 digits) from CNPJs (14 digits).

## Dirty CNPJ/CPF columns — `CnpjColumn.normalize`

Not every mirrored table stores CNPJ as a clean 14-digit string. `../rodado/docs/context/bridges.yaml` documents each source's format under its `identity` bridges; several need cleanup before a prefix match against `cnpjRoot` is correct:
- **Punctuated**: `"12.345.678/0001-90"` (PGFN dívida ativa, TCU inidôneos, CVM fundos)
- **Numeric, drops leading zeros**: `br_brasilio_holdings.holdings.cnpj`/`cnpj_socia` are `BIGINT`
- **Missing leading zeros in an otherwise-clean string**: some `br_mjsp_ckan.procon.NumeroCNPJ` rows

Set `normalize: true` on the `CnpjColumn` entry in `src/cnpj-datasets.ts` for these. `buildCnpjRawWhere` in `scripts/lib/cnpj-index.ts` then applies `regexp_replace(CAST(col AS VARCHAR), '[^0-9]', '', 'g')` before matching, and for `type: "full"` columns also `lpad(..., 14, '0')` — guarded by a `<> ''` check, since `lpad('', 14, '0')` is 14 zeros and would otherwise spuriously match CNPJ roots like Banco do Brasil's `"00000000"` against blank source values. The generator (`scripts/generate-static-entities.ts`, which has its own copy of this matching) guards with `ltrim(digits, '0') <> ''` instead: an all-zero value (INEP's `"0.0"`) pads to the same 14 zeros. It also strips a trailing `.0` first, since some columns arrive float-shaped (`"4834065000193.0"` in INEP, any DOUBLE cast to VARCHAR). Don't use a length check here: BB's own CNPJ shows up as `"191"` once its zeros are lost, and that's a real match.

**`CnpjColumn.where`** is an extra SQL predicate ANDed onto that column's match (ranking and per-entity), for columns whose meaning depends on another one. CNES `cpf_cnpj` holds a CPF right-aligned in 14 digits unless `tipo_pessoa = '3'`, which would otherwise read as a fake CNPJ root.

**`br_brasilio_holdings.holdings`** (company-owns-company edges, not a company-to-record join like the rest) is wired as two dataset entries reading the same table from opposite columns: `brasilio_participacoes` (searched company's `cnpj` column → shows who owns it) and `brasilio_subsidiarias` (searched company's `cnpj_socia` column → shows what it owns). Both use `nodeType: "empresa"` so ownership chains render with the same styling as the primary company node — note the resulting node id is the raw (possibly zero-stripped) numeric CNPJ, so it won't always dedupe against a same-company node reached elsewhere in the graph via a properly zero-padded id.

**2026-10 expansion — what was wired and what was deliberately left out.** The table list came from `bridges.yaml`'s identity bridges plus a scan of every mirrored table for CNPJ/CPF-named columns. One table per family: `_original`/`_historico`/`divida_trimestres`/per-period `cfem_*_YYYY_YYYY` duplicates and CVM's `dfp_*`/`itr_*` statement-line tables are out, since the breadth ranking counts distinct tables and a listed company would gain ~100 points from CVM alone. CPF-only tables are wired only where the person is in a public-accountability role (sanctions, IBAMA enforcement, TCU, TSE candidacy, CVM administrators, public suppliers/grantees). Welfare beneficiaries (Bolsa Família, BPC, auxílios, Gás do Povo's `cpf_beneficiario`), civil-service payroll (`br_cgu_servidores_*`, terceirizados' `cpf`), CAPES/SISU students, party membership (`br_tse_filiacao_partidaria`) and `politicos.contato` are left out on purpose: that's private data on a public site. Unusable columns are skipped: `br_tce_es.obras_publicas.EmpresaCNPJ` is in scientific notation (`1,77761E+13`, digits lost), and BNDES `operacoes_indiretas_automaticas.cnpj_cliente`, SICAF/MGI `cpf` and CGU cartão `cpf_portador` are masked.

**2026-12 additions.** `bndes_pre_embarque` (joins by the bank's `cnpj_instituicao_financeira_credenciada`, written `60.746.948.0001-12`; the client CNPJ is masked like the indiretas), BNDESPar's `bndes_participacoes`/`bndes_debentures`/`bndes_renda_variavel_desembolso` (`br_bndes_renda_variavel`), and `exportadoras_importadoras` (`br_me_exportadoras_importadoras.estabelecimentos`, 1997–2021, `cnpj` without leading zeros; `id_exportacao_importacao` 0 exportou · 1 importou · 2 ambos). Left out: the fundos garantidores (FGI/PEAC/FG Sebrae: client CNPJ masked, agent by name only) and `operacoes_administracao_publica` (no CNPJ). **Cross-dataset node ids aren't unique per row.** A node id is `${ds.id}:${row[nodeIdField ?? first CNPJ column]}`, and many tables have no unique column (or none set), so several rows share an id. The generator drops a row only when it's identical (after sanitizing) to one already kept for that dataset; a different row with a taken id gets `:<row index>` appended. Deduping by id alone, as before 2026-12-18, kept one row per CNPJ and dropped the rest from the graph **and** the panel (BB's 7,500 `bcb_agencia` rows showed as 1, `rais_estabelecimentos` 28,787 → 76). Graph nodes are the first `--per-dataset-limit` *kept* rows.

**Privacy: `sanitizeAnyValue`.** A fully punctuated CPF (`ddd.ddd.ddd-dd`) is masked in *any* row column and in node ids/labels, not just document columns. CVM `fca_escriturador.Escriturador`, a name field, holds raw CPFs on some rows. Bare 11-digit values are still masked only in document columns, so numeric ids aren't touched.

**Every dataset row carries a date where the source has one.** `extraDateColumns()` in the generator adds the table's best date column(s) (from `data/schemas.json`) when a dataset's `displayFields` has none: an event date first (`data_*`, `dt_*`, CamelCase `Dat…`), then `ano`(+`mes`)/`year`, then `created_at`-style registration, then the generic snapshot `data`. Birth dates and file bookkeeping (`data_extracao`, `data_atualizacao`, ANEEL's `DatGeracaoConjuntoDados`) never count; the client's `lookup-sort.ts` applies the same exclusions. Sócio/empresa nodes carry `date` = `data_entrada_sociedade`. Up to six event-date columns are added (the client takes the first filled one per row). Sources with no date column get one derived through `CnpjDatasetEntry.eventDateSQL`, a correlated SQL expression selected as `data_evento` (2026-12-15, 83% → 99.6% of graph nodes dated): SALIC donors (own dates → first receipt in `captacoes`, CPF matched on its 6 middle digits + name → legacy record), SALIC 2000–2016 incentives with no recibo (the PRONAC's first two digits are the project's year, `153723` → 2015), holdings (owner's `data_entrada_sociedade` in Receita's socios, else the owned establishment's opening), SICAF/MGI suppliers (first sale to government, establishment then CNPJ root, over 7 procurement tables), ANA captações (`br_ana_outorgas.outorgas`, a table added for this from SNIRH's open layers by `../rodado/scripts/scrap/ana_outorgas.py`), ANM processes (year in the process number, `826209/2005`; the client accepts a bare year), CMED (ANVISA registration), Farmácia Popular (first month in CNES), Senado empresas (first contract), SICOR institutions (first operation), CVM portfolio responsáveis (registration), ANEEL GD (`DthAtualizaCadastralEmpreend`, the only date ANEEL publishes). Keep these as equality joins: a non-equi correlated predicate (an `IN (...)` on outer columns) made DuckDB nested-loop over all of socios and never finish. Still undated: sócio/empresa links with no `data_entrada_sociedade`, SALIC donors with no project, incentive, recibo or registration date, and rows whose own date fields are all empty. `--published-only --force` rebuilds exactly the entities in `entities-index.json` (ranking pass included, to map pessoa hashes back to CPFs), keeping their index labels.

**Publishing specific entities on request.** `--ids=<cnpj_basico>,... --add-to-index` builds those empresas and upserts them into the index without a ranking pass. Pessoas go through `--cpfs-file=<path>` instead: one `<cpf>` or `<cpf>\t<label>` per line, read from a local file (keep it outside the repo — raw CPFs never get committed), published under `hashCpf(cpf)`. The label overrides the derived one: a person who is no company's sócio otherwise gets whatever name-like field the first cross-dataset row has (a TSE receita description, once).

**Collections — `static/collections.json`.** `[{ id, title, description, href?, ids }]`, a curated set of already-published entities (e.g. everything a write-up cites). The landing shows each as a chip; `?c=<id>` narrows both panels to the set and shows the title, description and a link to `href`. Hand-edited; ids must exist in `entities-index.json`.

**Navigation between entities.** A sócio node with a full CPF has id `hashCpf(cpf)` and an empresa node its `cnpj_basico` — the same public ids pages are published under — so the node-details panel links any node that has its own page ("abrir a rede desta entidade", new tab). The graph root is the node whose id is the page's own id; on a pessoa page the person's companies hang off an "Empresas" hub, mirroring "Sócios" on an empresa page. `build-site.ts` puts a content hash on the `graph.js` URL (`graph.js?v=…`), since pages reference a fixed path and browsers kept running the previous bundle after a deploy.

**Regeneration keeps published entities.** `main()` reads the previous `entities-index.json` and also rebuilds every entity already listed there, even when it falls out of the new top-N, so wiring datasets doesn't make pages disappear. Pessoa ids are matched back through `hashCpf` of each ranked CPF. A previously published entity the ranking doesn't reach at all keeps its old file and index row.

**Deferred:** `global_icij_offshoreleaks.entities` (ICIJ Offshore Leaks) is in `bridges.yaml`'s identity bridges but joins by fuzzy name match against `razao_social`, not a CNPJ column — it doesn't fit the `CnpjColumn`/prefix-match model and needs its own matching path. Not wired in yet.

When adding a table found only in `../rodado` (not yet in `data/schemas.json`), fetch its schema directly rather than trusting `information_schema.columns` (a query across all 233 datasets there currently throws `Invalid Input Error: Invalid unicode` on some unrelated table's metadata) — use `DESCRIBE SELECT * FROM dataset.table LIMIT 0;` per table instead, then append a matching entry to `data/schemas.json`'s `tables` map (`tableExists()`/`getTableColumns()` in `scripts/lib/parquet-store.ts` gate every query on that file).
