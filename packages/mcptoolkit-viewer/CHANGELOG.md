# Changelog — mcptoolkit-viewer

All notable changes to `@cisco_open/mcptoolkit-viewer` — the MCP Description Viewer — are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This project uses [Semantic Versioning](https://semver.org/).

<!-- toc -->

- [Unreleased](#unreleased)
- [[3.2.0] — 2026-12-26](#320--2026-12-26)
- [[3.2.0-rc.1] — 2026-12-21](#320-rc1--2026-12-21)
- [[3.1.0] — 2026-11-25](#310--2026-11-25)
- [[3.0.1] — 2026-11-18](#301--2026-11-18)
- [[3.0.0] — 2026-11-18](#300--2026-11-18)
- [[2.2.0] — 2026-09-09](#220--2026-09-09)
- [[2.1.1] — 2026-09-08](#211--2026-09-08)
- [[2.1.0] — 2026-09-08](#210--2026-09-08)
- [[2.0.1] — 2026-09-07](#201--2026-09-07)
- [[2.0.0] — 2026-09-07](#200--2026-09-07)
- [[2.0.0-rc.1] — 2026-09-04](#200-rc1--2026-09-04)
- [[1.0.0] — 2026-07-07](#100--2026-07-07)
- [[1.0.0-rc.3] — 2026-07-07](#100-rc3--2026-07-07)
- [[1.0.0-rc.2] — 2026-07-06](#100-rc2--2026-07-06)
- [[1.0.0-rc.1] — 2026-06-27](#100-rc1--2026-06-27)

<!-- tocstop -->

## Unreleased

## [3.2.0] — 2026-12-26

### Added

- Stable MCP Description 0.9.1 validation and rendering, including explicitly empty primitive lists.

### Changed

- Use the final core and validator libraries; documents pinned to the deprecated 0.9.1-rc.2 schema retain that snapshot.

## [3.2.0-rc.1] — 2026-12-21

### Added

- 0.9.1-rc.2 validation and rendering using the published RC-3 libraries, including explicit empty primitive lists.

## [3.1.0] — 2026-11-25

### Added

- Optional `publicUrl` actions to download the original remote document and open it in the editor.
- Log validation issues to the browser console while continuing to render the document.

### Changed

- Rename “MCP Versions” labels to “Protocol Versions” for clarity.

## [3.0.1] — 2026-11-18

### Fixed

- Publish the viewer with npm OIDC trusted publishing on Node.js 24.
- Align the MCP version badge with its header label and hide per-tool version rows when one protocol version is selected.
- Align transport text baselines, group transport details without dividers, and increase the capabilities text size for readability.
- Hide the Security panel when no document-level schemes or requirements are defined.
- Reduce the monospace stdio command size to better match HTTP transport URLs.

## [3.0.0] — 2026-11-18

### Added

- Stable MCP Description 0.9.0 validation through the shared browser-safe
  validator adapter, including rule identities, protocol-scoped diagnostics, and
  plain-language messages built from structured diagnostic detail.
- Optional `renderAction` callback for host-provided collection and declaration
  actions in the React card view, with exported `CardActionTarget` and
  `CardActionRenderer` types. No actions appear unless supplied by the host.

### Changed

- **Breaking:** render and validate only `mcpdesc: 0.9.0` documents, following
  the validator's stable default selector. Other versions show an
  unsupported-version message instead of cards. Use viewer 2.2.0 for 0.8.

### Removed

- **Breaking:** the bundled 0.8 schema and its internal loader.

### Fixed

- Wrap the Capabilities card to the available width, list only enabled
  capability and client-requirement flags (`false` flags are no longer shown),
  and show protocol version badges only when several capability entries are
  displayed.

## [2.2.0] — 2026-09-09

### Changed

- Target the stable MCP Description `0.8.0` specification for card rendering,
  effective protocol views, and reusable component references.

## [2.1.1] — 2026-09-08

### Added

- Export the viewer's bundled YAML parser for browser integrations.

### Fixed

- Build the standalone demo's grouped examples menu from `examples/config.yaml`
  and load its configured default instead of stale hard-coded file paths.

## [2.1.0] — 2026-09-08

### Changed

- Refine protocol version displays with crisp custom radios, consistent light
  backgrounds, and more compact labels.

### Security

- Sanitize description Markdown before inserting it into the card view DOM.

## [2.0.1] — 2026-09-07

### Security

- Rebuild the viewer after updating transitive dependencies to patched versions
  with no reported npm audit findings.

## [2.0.0] — 2026-09-07

### Changed

- Target the MCP Description `0.8.0` schema and support reusable
  component references in the stable 2.x card-view release.

## [2.0.0-rc.1] — 2026-09-04

### Added

- Show compact, protocol-labelled capability summaries and per-tool execution and client requirements in card views, with extensions rendered as yellow badges.
- Show compact elicitation name and mode summaries on tools, resources,
  resource templates, and prompts.

### Changed

- Expand elicitation summaries into optional detail views for messages,
  conditions, form schemas or URLs, outcomes, and protocol scopes.
- Render all client capability requirements as compact path badges instead of
  JSON, and show protocol-version values as compact black-outlined bubbles.
- Provide an optional displayed-item index to custom badge renderers so hosts can identify duplicate protocol-scoped declarations.
- Accept reusable component references in tool `inputSchema` / `outputSchema`
  and declaration examples. Resolved references render identically to inline
  content; unresolved `$componentRef` values render as a compact reference
  indicator instead of raw JSON.
- Render MCP Description 0.8 root protocol versions and named
  `securitySchemes` in the shared card view.
- Render explicitly declared security requirements for the root, transports,
  tools, resources, resource templates, and prompts without inheritance.
- Align resource and prompt example sections with tool Input/Output sections and
  render prompt arguments as a collapsed table.
- Support opt-in, host-controlled protocol-version selection in the MCP
  Version(s) row for effective-view projections; the mode defaults to disabled.
- Add configurable named-example rendering: hidden by default, compact names,
  or expandable JSON details for embedding hosts, with optional selection
  callbacks for host-controlled navigation.


## [1.0.0] — 2026-07-07

First stable release. See [1.0.0-rc.1], [1.0.0-rc.2], and [1.0.0-rc.3] for the full change history.


## [1.0.0-rc.3] — 2026-07-07

Version bump for suite alignment with `mcptoolkit-editor`. No changes to the viewer library source.


## [1.0.0-rc.2] — 2026-07-06

### Changed

- **Renamed the package** `mcpdesc-ui` → `@cisco_open/mcptoolkit-viewer`.
  - Global (UMD) API `McpDescUI()` → `McpToolkitViewer()`.
  - Build artifacts `mcpdesc-ui.js`/`.mjs`/`.css` → `mcptoolkit-viewer.js`/`.mjs`/`.css`.
  - CSS scoping class `.mcpdesc-ui-root` → `.mcptoolkit-viewer-root`.
  - Public option/instance types `McpDescUIOptions`/`McpDescUIInstance` → `McpToolkitViewerOptions`/`McpToolkitViewerInstance`.
  - React entry point is now `@cisco_open/mcptoolkit-viewer/react`.


## [1.0.0-rc.1] — 2026-06-27

### Added

Initial open-source release.

- Interactive card-view rendering of MCP Description documents
- Drop-in `<script>` tag usage via `McpToolkitViewer()` and React component export via `@cisco_open/mcptoolkit-viewer/react`
- `renderBadge` prop for pluggable badge rendering (e.g. click-to-navigate in the editor)
- Accepts `spec` (pre-parsed object) or `url` (fetch + auto-parse) inputs
- Light and dark themes
- Tag filter bar and validation panel
- Tailwind CSS scoped via the `.mcptoolkit-viewer-root` container selector
