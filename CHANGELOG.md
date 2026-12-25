# Changelog — MCP Description Editor

Changes to the **editor app** (`mcptoolkit-editor`) and its prebuilt
[`@cisco_open/mcptoolkit-editor-dist`](packages/mcptoolkit-editor-dist/CHANGELOG.md)
bundle (same version). The **viewer** is separate:
[`@cisco_open/mcptoolkit-viewer`](packages/mcptoolkit-viewer/CHANGELOG.md) has
its own changelog and version.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This project uses [Semantic Versioning](https://semver.org/).

<!-- Update me with: `markdown-toc -i CHANGELOG.md --maxdepth 2` -->

<!-- toc -->

- [Unreleased](#unreleased)
- [[3.1.1] — 2026-12-25](#311--2026-12-25)
- [[3.1.0] — 2026-12-25](#310--2026-12-25)
- [[3.1.0-rc.2] — 2026-12-25](#310-rc2--2026-12-25)
- [[3.1.0-rc.1] — 2026-12-16](#310-rc1--2026-12-16)
- [[3.0.2] — 2026-11-25](#302--2026-11-25)
- [[3.0.1] — 2026-11-18](#301--2026-11-18)
- [[3.0.0] — 2026-11-18](#300--2026-11-18)
- [[2.3.0] — 2026-09-10](#230--2026-09-10)
- [[2.2.2] — 2026-09-09](#222--2026-09-09)
- [[2.2.1] — 2026-09-09](#221--2026-09-09)
- [[2.2.0] — 2026-09-09](#220--2026-09-09)
- [[2.1.2] — 2026-09-09](#212--2026-09-09)
- [[2.1.1] — 2026-09-08](#211--2026-09-08)
- [[2.1.0] — 2026-09-08](#210--2026-09-08)
- [[2.0.1] — 2026-09-07](#201--2026-09-07)
- [[2.0.0] — 2026-09-07](#200--2026-09-07)
- [[2.0.0-rc.1] — 2026-09-04](#200-rc1--2026-09-04)
- [[1.1.0-rc.2] — 2026-07-08](#110-rc2--2026-07-08)
- [[1.0.1] — 2026-07-07](#101--2026-07-07)
- [[1.0.0] — 2026-07-07](#100--2026-07-07)
- [[1.0.0-rc.3] — 2026-07-07](#100-rc3--2026-07-07)
- [[1.0.0-rc.2] — 2026-07-06](#100-rc2--2026-07-06)
- [[1.0.0-rc.1] — 2026-06-27](#100-rc1--2026-06-27)

<!-- tocstop -->

## Unreleased

## [3.1.1] — 2026-12-25

### Added

- Updates examples to 0.9.1
- Offer an optional, separately reviewed migration from 0.9.0 to 0.9.1, including after a 0.8 migration.

## [3.1.0] — 2026-12-25

### Added

- Stable MCP Description 0.9.1 validation, preview, native export, and completion, including explicitly empty primitive lists.

### Changed

- Upgrade to stable MCP Description core 0.14.0 and validator 0.15.0. Documents explicitly pinned to the deprecated 0.9.1-rc.2 schema retain that snapshot.
- Show 0.9.1 rule titles from the final catalog and link rule results to the final versioned documentation. New documents and 0.8 migration continue to use 0.9.0.

## [3.1.0-rc.2] — 2026-12-25

### Changed

- Route prerelease rule links for the in-progress format to draft documentation; prereleases of released formats link to their matching versioned documentation.

## [3.1.0-rc.1] — 2026-12-16

0.9.1 preview support

- 0.9.0 remains the stable mainstream format and the editor’s default for new documents. The editor and viewer also support 0.9.1 using the 0.9.1-rc.2 selector, but there’s no automatic 0.9.0 → 0.9.1 conversion. The existing migration flow is for 0.8 → 0.9.0.
- The upgraded validator and core libraries provide the underlying 0.9.1 support; the editor and viewer expose it to users.

### Added

- MCP Description 0.9.1-rc.2 validation, preview, native export, and versioned rule documentation links using the published core and validator RC-3 libraries.
- Prepare viewer 3.2.0-rc.1 with the same 0.9.1-rc.2 support.
- Explicitly empty primitive lists are distinguished from omitted lists.
- Native list projection returns an empty array for omitted primitive lists, without asserting that the server exposes no primitives of that kind.

## [3.0.2] — 2026-11-25

### Changed

- Clarify version labels in the editor preview as “Protocol Versions”.

## [3.0.1] — 2026-11-18

### Fixed

- Publish editor-dist to npm with OIDC trusted publishing instead of a stored token.

### Changed

- Build and test on Node.js 22 and 24, and use Node.js 24 in both publishing workflows.

## [3.0.0] — 2026-11-18

### Removed

- **Breaking:** editing, validating, and rendering MCP Description 0.8 documents.
  Use [editor v2.2.2](https://github.com/cisco-open/mcptoolkit-editor/releases/tag/v2.2.2)
  for native 0.8 support.
- **Breaking:** 0.7 to 0.8 migration and the committed 0.7 validator. Documents
  declaring 0.7 or earlier point to editor v2.2.2.
- The vendored 0.8 completion schema and the unused legacy validator generator.
- Search and protocol filters from the validation panel; status filters and
  sortable protocol information remain available.

### Fixed

- Add output schemas and successful tool-result examples to every feature
  example tool that returns data.
- Add the missing output schema for the stdio chess example's player-rating tool,
  returning only the FIDE standard rating.
- Show enabled validation filter labels and counts together in white, while
  keeping filters with no results muted; remove the gap between each label and
  its count (for example, `Passed(11)`).
- Show equivalent native MCP export diagnostics only once when core repeats a
  finding with and without the selected protocol revision.
- Anchor validation markers and finding navigation to property keys instead of
  the following block value in YAML and multiline JSON documents.
- Report one focused finding for each schema-union mistake (for example a
  misspelled transport field) instead of a finding per failed alternative.
- Resolve diagnostic locations through the YAML/JSON syntax tree. A finding
  about a missing member marks the nearest enclosing declaration instead of an
  unrelated line found by text search.
- Preserve original field ordering, including nested fields, when migrating
  YAML or JSON documents instead of alphabetically sorting keys.
- Recover the card preview after correcting an invalid document once debounced parsing finishes.
- Wrap the Capabilities card to the preview width, list only enabled capability
  flags (a `false` flag such as `subscribe: false` is no longer shown), and omit
  the protocol version badge when a single capability entry is displayed.
- Align the MCP version badge with its header label and hide per-tool version rows when one protocol version is selected.
- Align transport text baselines, group transport details without dividers, and increase the capabilities text size for readability.
- Hide the Security panel when no document-level schemes or requirements are defined.
- Reduce the monospace stdio command size to better match HTTP transport URLs.

### Added

- An Output Schema example comparing the same FIDE-rating tool's object output
  in MCP `2025-11-25` with direct integer output in MCP `2026-07-28`, including
  sample tool results. The minimal (Basic) example also includes a sample rating.
- Adopt stable MCP Description `0.9.0` using
  `@mcpdesc/core@0.13.0` and `@mcpdesc/validator@0.14.0`.
- Update production dependencies to patched releases and upgrade the build and
  test tooling for compatible security fixes.
- Migration review for 0.8 documents. Loading, pasting, or importing a 0.8
  document opens a review listing 0.8 problems to fix first, blocker fixes the
  author can select, a JSON Patch, and a downloadable report. Migrated documents
  use `mcpdesc: 0.9.0` and always declare the final schema identity
  `$schema: https://mcpdesc.org/schema/mcp-description/0.9.0.json`.
- Plain-language validation messages built from the validator's structured
  diagnostic detail, naming the selected union variant and allowed members or
  values. Findings inside component references link to their definition, and
  the panel expands the raw validator message and detail on request.
- Native MCP preview and JSON export for tools, resources, resource templates,
  and prompts, scoped to a selected protocol revision and declaration.
- Rule identities, protocol context, and per-rule validation results in editor
  diagnostics. Unevaluated and inapplicable rules retain their own statuses.
- Add a standalone Multi-Version Result Type example comparing otherwise identical tool results across two MCP versions.

### Changed

- Use MCP `2026-07-28` and a direct integer FIDE-rating output in the minimal
  (Basic) example.
- Resolve document selectors from recognized `$schema` identities when the
  snapshot is available, falling back to the configured selector otherwise.
- Normalize migrated YAML with core's stable normalized presentation profile while
  preserving authored property order. Core YAML parsing now uses JSON scalar
  spellings with a string fallback; write `true`, `false`, and `null` for those
  types, while unquoted `TRUE`, `~`, and non-JSON numeric forms remain strings.
- Unify validation rules, errors, and warnings in one status-filtered, sortable
  panel with expandable rule findings and standalone parsing diagnostics. Hide
  delegated and operation-only checks while retaining genuinely unevaluated rules.
- Migrate the bundled feature and Official Servers examples to stable 0.9.0.
  A separate Migrations category retains 0.8 DevNet and Miro examples and a
  0.7 stdio example for older-version guidance.
- Order native MCP JSON using core's document-oriented presentation profile,
  without reordering arrays, embedded schemas, or metadata.
- Use the stable 0.9.0 schema for offline completion and the core validator as the
  authority for document validation markers.
- Consolidate document exports into one keyboard-accessible Export menu with a
  Native MCP submenu. Replace the Cards/Native MCP preview tabs with a permanent
  card preview and a protocol-aware native export dialog.
- Add native export icons to collection headings and individual declarations,
  using server-, kind-, entry-, and revision-specific filenames. Keep native
  capabilities export disabled until core supports it.
- Condense validation into a status-line disclosure with an explicit Selector
  label. Add multi-select status filters (Passed only by default), sortable
  rule/protocol/status columns, and versioned 0.9.0 rule documentation links.
- Separate diagnostics from the rule table: show errors first and show warnings
  only when no errors remain, with source navigation retained.
- Show only one bottom-panel body at a time. Render diagnostics as sortable
  tables and add authoritative short rule titles from the hash-verified 0.9.0
  catalog to the rule table.
- Reserve a five-row table viewport by default, with a draggable and keyboard-
  accessible resize separator and bounded decrease/reset/increase text controls.
- Make `get_position_evaluation` a single shared tool in the Multi-Version Tasks example.


## [2.3.0] — 2026-09-10

### Added

- Add `npm run demo:editor` to launch the configured editor demo directly.
- Add a two-phase release workflow: `release:prepare` performs version, lockfile,
  badge, and changelog preparation; `release:check` runs non-mutating metadata
  checks, lint, tests, editor-dist build/package smoke tests, and an affected-only
  viewer build. Keep `prerelease` as a compatibility alias for `release:check`.

## [2.2.2] — 2026-09-09

### Added

- Allow editor and prebuilt `-dist` consumers to make the toolbar title an
  HTTP(S) link, choose same-tab or new-tab navigation, and select a plain or
  standard link appearance. Include a configured editor demo page.

## [2.2.1] — 2026-09-09

### Fixed

- Allow prebuilt `@cisco_open/mcptoolkit-editor-dist` consumers to configure
  the toolbar title through the root element's `data-title` attribute.
- Scroll the editor to the top when loading an example or importing a document
  from a file or URL.

## [2.2.0] — 2026-09-09

### Changed

- Target the stable MCP Description `0.8.0` specification for validation,
  schema hints, examples, component resolution, and migration from 0.7
  documents using `@mcpdesc/core@0.11.0` and
  `@mcpdesc/validator@0.12.0`.

## [2.1.2] — 2026-09-09

### Fixed

- Keep editor source query parameters in sync when selecting examples, importing documents, or editing loaded content without retaining manually entered import URLs.
- Recover the preview after invalid content is fixed or replaced with an example, and show a neutral no-content state when the editor contains only whitespace.

## [2.1.1] — 2026-09-08

### Added

- Add an editor component `title` option while retaining `MCP Description Editor` as the default toolbar title.

## [2.1.0] — 2026-09-08

### Added

- Support loading bundled examples through stable, explicitly configured IDs using the `?example=<id>` URL parameter.
- Add a unified file and public HTTPS URL import dialog, with automatic remote
  imports through the `?url=<encoded-url>` parameter.

### Changed

- Refine protocol version displays with crisp custom radios, consistent light
  backgrounds, and more compact labels.
- Give the import dialog a consistent dark palette, AA text contrast, and
  visible keyboard focus states without the browser's light file-input chrome.

### Security

- Sanitize description Markdown before rendering imported documents as HTML.

## [2.0.1] — 2026-09-07

### Changed

- Make the `main` 2.x and `v1/main` maintenance support policy prominent in the
  README and refresh its editor screenshot for MCP Description 0.8.

### Security

- Update transitive dependencies to resolve all reported npm audit findings in
  `brace-expansion`, `browserslist`, `fast-uri`, `js-yaml`, `nanoid`, and
  `postcss`.

## [2.0.0] — 2026-09-07

### Fixed

- Show error and warning glyphs together when both severities occur on the
  same editor line, while retaining severity-specific hover details and line
  highlighting.
- Support nested relative paths in the examples menu configuration and use its
  declared default example as the initial editor document.

### Changed

- Target MCP Description `0.8.0` with `@mcpdesc/core` and
  `@mcpdesc/validator`. Pre-standard server extension maps on MCP 2025
  protocols are preserved and reported as warnings, demonstrated by the bundled
  Miro vendor example.
- Migrate legacy MCP Description 0.7 documents directly to 0.8.0 using the
  native core converter.
- Bundle the Microsoft Learn MCP server as a vendor example.

## [2.0.0-rc.1] — 2026-09-04

### Added

- Show protocol-labelled capability summaries, tool execution behavior, and client requirements in the card preview, with extensions rendered as yellow badges so protocol projections expose contract differences.
- Show compact elicitation name and mode summaries on tools, resources,
  resource templates, and prompts.
- Add single- and multi-version MRTR elicitation examples.
- Add an advanced multi-version Tasks example demonstrating the migration from core Tasks execution to the Tasks extension.
- Resolve local `$componentRef` references via
  `@mcpdesc/core@0.7.0`. The card preview and Markdown export render resolved
  schemas and examples while the editor source keeps the authored references.
  Ctrl+clicking a reference in the editor navigates to its component definition.
- Bundle the `Reusable Components` example (vendored from the specification
  repo) demonstrating root `components` registries and local `$componentRef`
  references.
- Add a Vitest setup (`npm run test`) with valid and invalid component-reference
  fixtures covering every registry, chains, shared targets, missing targets,
  namespace errors, cycles, and strict-CSP resolution. `npm run prerelease` now
  runs the suite.
- Report MCP Description 0.7 migration outcomes as success, success with
  warnings, or failure, with a downloadable deterministic conversion report.
  Missing legacy protocol versions default to `2025-11-25` through the core
  converter and are reported as warnings.
- Render a lightweight named index for tool, resource, resource template,
  prompt, interaction, and completion examples in the editor card preview;
  selecting a name navigates Monaco to its source definition.
- Include up to ten allowed values in enum validation diagnostics and place
  parser diagnostics on their reported source line in Monaco.
- Restore a STDIO transport and sample tool in the bundled Minimal example.

### Fixed

- Navigate from projected operations to the exact parsed source node when names are duplicated across protocol versions.

### Changed

- Expand elicitation summaries into optional detail views for messages,
  conditions, form schemas or URLs, outcomes, and protocol scopes.
- Render all client capability requirements as compact path badges instead of
  JSON, and show protocol-version values as compact black-outlined bubbles.
- Upgrade to `@mcpdesc/core@^0.7.0` and `@mcpdesc/validator@^0.8.0`.
- Replace the untyped `components` placeholder with typed component registries
  and inline-or-reference unions for tool schemas and declaration examples.
- Target MCP Description `0.8.0` using the CSP-safe
  `@mcpdesc/validator/standalone` and `@mcpdesc/core` packages. The editor now
  validates the full structural and semantic contract.
- Update the editor schema, bundled examples, types, Monaco diagnostics, and
  preview for root protocol versions, protocol-scoped capabilities, and named
  security schemes. Multi-version documents can be viewed as an Effective
  Protocol View.
- Show explicit root and declaration-level security requirements in the card
  preview without inferring inherited security policy.
- Refresh the README for the implemented 0.8 integration and current migration
  behavior.
- Emphasize card-view MCP Versions values and reduce the Input, Output, and
  Arguments summary labels.
- Move opt-in multi-version effective-view selection into the MCP Versions
  row, default it to All versions, and demonstrate it with protocol-scoped
  tools in the bundled multi-version example.
- Prompt before migrating MCP Description 0.7 documents instead of converting
  them automatically. Cancelled and failed migrations preserve the original
  source and show an unsupported-version preview.


## [1.1.0-rc.2] — 2026-07-08

_Supersedes `v1.1.0-rc.1`, which misfired under the earlier tag scheme and was never published (tags are immutable, so we roll forward)._

### Changed

- Build with relative asset paths (Vite `base: './'`) so the prebuilt `dist/` can
  be served from any origin, subdomain, or subpath. Monaco's web workers still
  resolve correctly (via `import.meta.url`).
- **Per-package release tags.** The primary `@cisco_open/mcptoolkit-editor-dist`
  bundle publishes on the **default bare `v<version>`** tag (globbed `v[0-9]*` so
  it never catches viewer tags); the viewer publishes on `viewer-v<version>`. See
  [`docs/maintainers/distribution.md`](docs/maintainers/distribution.md#tag--version-convention).
- **`prerelease` now enforces editor-dist/root version alignment.** Added
  `npm run verify:versions` (fails if `@cisco_open/mcptoolkit-editor-dist` drifts
  from the root app version) as the first `prerelease` step, plus
  `npm run sync:version` to align them (`scripts/align-editor-dist-version.mjs`).
  The viewer keeps its independent version line.

### Added

- New workspace package **`@cisco_open/mcptoolkit-editor-dist`** — the prebuilt,
  host-neutral editor bundle (the `swagger-editor-dist` analog). Ships the
  compiled `dist/` so hosts can serve a portable editor without building from
  source. Published via a tag-driven workflow on `editor-dist-v*` tags. See
  [`docs/maintainers/distribution.md`](docs/maintainers/distribution.md).
- [`docs/maintainers/analytics.md`](docs/maintainers/analytics.md) — options and
  considerations for install-time and runtime analytics across the three
  artifacts. Current policy: **no telemetry by default**; the `-dist` package
  README documents this explicitly.


## [1.0.1] — 2026-07-07

### Fixed

- **Self-host Monaco Editor assets and workers.** The editor no longer loads Monaco from the jsdelivr CDN at runtime. `@monaco-editor/react`'s loader is now pointed at the bundled `monaco-editor` via `loader.config({ monaco })`, and Monaco's web workers (`editor.worker`, `json.worker`) are served from the app's own origin through `self.MonacoEnvironment`. This makes the editor work offline, behind a CDN block, and under a strict Content-Security-Policy. See `src/monaco-setup.ts`.
- **Precompile the AJV schema validator (strict-CSP safe).** `McpDescValidator` previously compiled `mcpdesc-schema.json` at runtime, which uses `new Function()` and threw `EvalError` under a strict CSP (crashing the app). The validator is now generated at build time into `src/core/validator.generated.js` by `scripts/build-validator.mjs` (AJV standalone codegen, wired into `npm run build`/`npm run dev` via `npm run build:validator`), so no runtime code evaluation occurs and validation works under `script-src 'self'`. **Opinionated choice (reconsiderable):** the generated file is **committed** to the repo so `tsc`, `npm run dev`, and the viewer build work without a codegen pre-step — see the design notes in `README.md` / `AGENTS.md`. The alternative (gitignore + prebuild hook) can be adopted later if this proves noisy.

### Added

- `public/_headers` — a host-neutral default Content-Security-Policy (plus `X-Content-Type-Options` and `Referrer-Policy`) honored by static hosts such as Cloudflare Pages and Netlify. Confirms the self-hosted editor runs with `default-src 'self'` and `worker-src 'self' blob:`.


## [1.0.0] — 2026-07-07

First stable release. 


## [1.0.0-rc.3] — 2026-07-07

### Added

- ESLint flat config (`eslint.config.js`) — `npm run lint` now passes and is included in the `prerelease` gate.
- `scripts/sync-badge.mjs` — syncs the README status badge to the current `package.json` version (pre-release → orange, stable → brightgreen). Wired as `npm run sync:badge`, prepended to `prerelease`.
- `npm run build:viewer` and `npm run verify:lockfile` scripts for convenience and the gate.
- GitHub icon link in the bottom-right status bar, linking to the source repository.
- `.github/skills/release/SKILL.md` — the release skill was missing from the repo despite being referenced by the release-manager agent; added with monorepo-specific steps.

### Changed

- README: expanded Quick Start guide with sections for examples, loading documents, validating, and exporting. Added card-view component quick start (script-tag and React).
- README: promoted editor as the primary artifact; viewer demoted to a secondary paragraph. Added License, Status, and TypeScript badges.
- CI: replaced the Node.js version matrix (`20.x`/`22.x`/`24.x`) with a single LTS build (`22.x`) — this repo produces browser bundles; no Node.js runtime API is exercised.
- Default editor content on first load changed from a hardcoded `0.6.0` JSON stub to the bundled `minimal.yaml` example (`0.7.0`).
- Version display removed from the top-left toolbar brand; version shown only in the bottom-right status bar.
- Moved `demo/viewer.html` (local viewer test page) from the root-level `mcptoolkit-viewer/` folder to `demo/` to avoid confusion with the `packages/mcptoolkit-viewer/` package directory.


## [1.0.0-rc.2] — 2026-07-06

### Changed

- Renamed the editor repository/package `mcpdesc-editor` → `mcptoolkit-editor` (repo `cisco-open/mcptoolkit-editor`), aligning it with the MCP Toolkit suite. The product is named **MCP Description Editor** (shortened to *Editor*).
- Renamed the standalone viewer package `mcpdesc-ui` → `@cisco_open/mcptoolkit-viewer` (directory `packages/mcptoolkit-viewer/`). The editor now imports the card view from the renamed package.
- MCP Description schema and spec references now point to the [`cisco-open/mcptoolkit-contract`](https://github.com/cisco-open/mcptoolkit-contract) repository, the source of the MCP Description format.

### Added

- Distribution model documentation: the editor is hosted as a static site and the viewer is published to npm. See `docs/maintainers/distribution.md` and the Distribution section of the README.
- "MCP Description format" section in the README describing the format and linking to its source in `cisco-open/mcptoolkit-contract`.


## [1.0.0-rc.1] — 2026-06-27

### Added

Initial open-source release.

- **Monaco-based editor** with JSON Schema-driven autocomplete, inline validation, folding, and syntax highlighting for JSON and YAML
- **Real-time validation** — AJV schema validation against MCP Description plus semantic warnings (semver, empty capabilities, duplicate names, unassigned tags)
- **Structured Cards preview** — collapsible sections for server info, transports, security, capabilities, tools, resources, resource templates, prompts, and tags
- **Click-to-navigate** from preview bubbles to their definition in the editor
- **Markdown preview** rendered via Handlebars
- **JSON ↔ YAML** conversion with format auto-detection
- **Export** to `.mcpdesc.json`, `.mcpdesc.yaml`, or `.md`, plus file import and LocalStorage persistence
- **Bundled examples** driven by `examples/config.yaml`
- **Pure client-side** — no backend required
