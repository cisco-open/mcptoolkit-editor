# @cisco_open/mcptoolkit-viewer

Interactive card view for [MCP Description](https://github.com/anthropics/model-context-protocol) documents — analogous to what [Swagger UI](https://github.com/swagger-api/swagger-ui) is to the Swagger Editor.

![alt text](screenshot.png)

Renders and validates stable `mcpdesc: 0.9.0` and `mcpdesc: 0.9.1`
documents using the `0.9.1-rc.2` selector, the validator default for that
format version. See the [0.9.1-rc.2 rules and documentation](https://mcpdesc.org/docs/rules/0.9.1-rc.2/). Other
versions show an unsupported-version message; migrate 0.8 documents with the
editor, or use viewer 2.2.0 to render them.

## Quick Start — Script Tag

```html
<link rel="stylesheet" href="dist/mcptoolkit-viewer.css">
<div id="mcpdesc"></div>
<script src="dist/mcptoolkit-viewer.js"></script>
<script>
  McpToolkitViewer({
    dom_id: '#mcpdesc',
    url: '/api/mcpdesc.yaml'
  });
</script>
```

## Quick Start — React Component

```tsx
import { McpDescCardView } from '@cisco_open/mcptoolkit-viewer/react';
import '@cisco_open/mcptoolkit-viewer/dist/mcptoolkit-viewer.css';

function MyPage({ doc, validation }) {
  return (
    <div className="mcptoolkit-viewer-root">
      <McpDescCardView doc={doc} validation={validation} />
    </div>
  );
}
```

Protocol-version projection controls are disabled by default. Hosts that own
the projection state can opt in with `protocolVersionProjectionMode="enabled"`,
and provide the source versions, current selection, and selection callback:

```tsx
<McpDescCardView
  doc={effectiveDoc}
  protocolVersionProjectionMode="enabled"
  protocolVersionOptions={sourceDoc.protocolVersions}
  selectedProtocolVersion={selectedProtocolVersion}
  onProtocolVersionSelect={setSelectedProtocolVersion}
/>
```

## API

### React card actions

`McpDescCardView` accepts an optional `renderAction(target)` callback for
host-provided controls beside collection headings and individual declarations.
`target.section` is `tools`, `resources`, `resourceTemplates`, or `prompts`.
Individual targets also include `identifier` (name, URI, or URI template) and
`index` in the displayed document. Collection targets omit those fields.
The host owns the action behavior; buttons inside a summary should prevent
default and stop propagation so they do not toggle the enclosing section.
`CardActionTarget` and `CardActionRenderer` are exported from the React entry
point. Omitting the callback preserves the default card view.

### `McpToolkitViewer(options)`

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `dom_id` | `string` | — | **Required.** CSS selector for the container element. |
| `spec` | `McpDescDocument` | — | Pre-parsed MCP Description document object. |
| `url` | `string` | — | URL to fetch a YAML or JSON mcpdesc file from. |
| `publicUrl` | `string` | — | Public HTTPS URL for the source document; enables Download and Edit actions beside the title. Must allow browser CORS requests. |
| `theme` | `'light' \| 'dark'` | `'light'` | Color theme. |
| `defaultOpen` | `boolean` | `true` | Whether `<details>` sections start expanded. |
| `showValidation` | `boolean` | `true` | Show validation panel at the bottom. |
| `exampleDisplay` | `'hidden' \| 'names' \| 'details'` | `'hidden'` | Hide examples, show their names, or show expandable JSON details. |
| `onExampleSelect` | `(selection) => void` | — | Called with an example's name, kind, and exact JSON pointer when selected in `names` mode. |

Set `publicUrl` to the same source document URL to show Download and Edit
actions. The viewer fetches the source directly for download without changing
its contents; Edit opens `https://editor.mcpdesc.org/?url=...`. The source must
be publicly accessible over HTTPS and allow browser CORS requests. The viewer
does not host or proxy the document.

Returns a `McpToolkitViewerInstance` with:
- `updateSpec(spec)` — Update the displayed document
- `reload()` — Re-fetch from the configured URL
- `destroy()` — Unmount and clean up

## Build

```bash
npm run build
```

## License

See root repository LICENSE.
