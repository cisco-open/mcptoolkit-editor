# Changelog — @cisco_open/mcptoolkit-editor-dist

Release notes for the prebuilt `@cisco_open/mcptoolkit-editor-dist` bundle. This
package ships the built **MCP Description Editor** app and **shares its version**,
so app-level changes are described in the [root `CHANGELOG.md`](../../CHANGELOG.md);
this file records the bundle's releases. The viewer has its own
[changelog](../mcptoolkit-viewer/CHANGELOG.md).

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This package uses [Semantic Versioning](https://semver.org/) and tracks the MCP Description Editor app version.

## Unreleased

## [3.1.1] — 2026-12-25

### Changed

- Ship the updated 0.9.1 examples and optional reviewed 0.9.0 to 0.9.1 migration.

## [3.1.0] — 2026-12-25

### Changed

- Ship stable MCP Description 0.9.1 validation, completion, preview, and native export with the final core and validator libraries.

## [3.1.0-rc.2] — 2026-12-25

### Changed

- Ship the editor with corrected validation rule documentation links for draft and released formats.

## [3.1.0-rc.1] — 2026-12-16

### Changed

- Ship the editor bundle with MCP Description 0.9.1-rc.2 support.

## [3.0.2] — 2026-11-25

### Changed

- Ship the editor with clearer “Protocol Versions” labels in the preview.

## [3.0.1] — 2026-11-18

### Fixed

- Publish the editor bundle with npm OIDC trusted publishing on Node.js 24.

## [3.0.0] — 2026-11-18

### Changed

- **Breaking:** ship the stable MCP Description 0.9.0-only editor and final
  schema identity in the prebuilt bundle.
- Ship patched production dependencies and updated release tooling.

## [2.3.0] — 2026-09-10

### Changed

- Verify the prebuilt package with an artifact smoke test and npm package dry
  run before release.

## [2.2.2] — 2026-09-09

### Added

- Allow hosts to configure the toolbar title as an HTTP(S) link with same-tab
  or new-tab navigation and plain or standard link appearance.

## [2.2.1] — 2026-09-09

### Fixed

- Allow hosts to configure the toolbar title through the root element's
  `data-title` attribute.
- Scroll the editor to the top when loading an example or importing a document
  from a file or URL.

## [2.2.0] — 2026-09-09

### Changed

- Ship stable MCP Description `0.8.0` validation, schema hints, examples, and
  automatic migration from 0.7 documents.

## [2.1.2] — 2026-09-09

### Fixed

- Ship the editor with reliable preview recovery after invalid or empty content
  and when replacing edited content with a bundled example.

## [2.1.1] — 2026-09-08

### Added

- Ship the editor with a configurable toolbar title while retaining `MCP
  Description Editor` as the default.

## [2.1.0] — 2026-09-08

### Added

- Ship the editor with URL-addressable examples and secure local-file or public
  HTTPS document imports.

### Security

- Limit imports to 1 MiB and sanitize rendered description Markdown.

## [2.0.1] — 2026-09-07

### Security

- Rebuild the editor bundle after updating transitive dependencies to patched
  versions with no reported npm audit findings.

## [2.0.0] — 2026-09-07

### Changed

- Ship the stable MCP Description Editor 2.0 release with MCP Description
  0.8.0 validation and automatic migration of 0.7 documents.

## [2.0.0-rc.1] — 2026-09-04

### Changed

- Ship the MCP Description Editor 2.0 release candidate with MCP Description
  0.8.0 validation, effective protocol views, and expanded card previews.

## [1.1.0-rc.2] — 2026-07-08

### Added

- Initial (release-candidate) release. Ships the prebuilt, host-neutral static
  build of the MCP Description Editor (`dist/`) so hosts can serve a portable
  editor without building from source — the swagger-editor-dist analog.
- Fully self-contained: Monaco Editor and its web workers are served from the
  bundle's own origin (no CDN), and all asset paths are relative (`base: './'`),
  so `dist/` can be served from any origin or subpath.
- **No telemetry:** no install-time analytics (no `postinstall`/Scarf beacon) and
  no runtime network calls of its own. See the README's *Privacy & analytics*
  section and [`docs/maintainers/analytics.md`](https://github.com/cisco-open/mcptoolkit-editor/blob/main/docs/maintainers/analytics.md).
