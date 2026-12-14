# CPA Manager

A single-file Web UI (React + TypeScript) for operating and troubleshooting the **CLI Proxy API** via its **Management API** (config, credentials, and logs).

[中文文档](README.md)

**Main Project**: https://github.com/router-for-me/CLIProxyAPI<br>
**Original WebUI Repository**: https://github.com/router-for-me/Cli-Proxy-API-Management-Center<br>
**Upstream Feature Sync (excluding ads and promotions)**: [v1.29.7](https://github.com/router-for-me/Cli-Proxy-API-Management-Center/releases/tag/v1.29.7)<br>
**Supported Version**: CLIProxyAPI 8.0.0 or later

After the service starts, access the Web UI via `/management.html` on the API port.

## What this is (and isn’t)

- This repository is the Web UI only. It talks to the CLI Proxy API **Management API** (`/v8/management`) to read/update config, upload credentials, and view logs.
- It is **not** a proxy and does not forward traffic.

Back up the backend `config.yaml` and upgrade the backend to **8.0.0 or later** first. The v8 backend can read and normalize older config files; successful writes persist the v8 format. This UI no longer uses the legacy management API for operations.

## Quick start

### Option A: Use the Web UI bundled in CLI Proxy API (recommended)

1. Start your CLI Proxy API service.
2. Open: `http://<host>:<api_port>/management.html`
3. Enter your **management key** and connect.

The address is auto-detected from the current page URL; manual override is supported.

### Option B: Run the dev server

```bash
bun install --frozen-lockfile
bun run dev
```

Open `http://localhost:5173`, then connect to your CLI Proxy API backend instance.

### Option C: Build a single HTML file

```bash
bun install --frozen-lockfile
bun run build
```

- Output: `dist/index.html` (all assets are inlined).
- For CLI Proxy API bundling, the release workflow renames it to `management.html`.
- To preview locally: `bun run preview`

Tip: opening `dist/index.html` via `file://` may be blocked by browser CORS; serving it (preview/static server) is more reliable.

## Connecting to the server

### API address

You can enter any of the following; the UI will normalize it:

- `localhost:8317`
- `http://192.168.1.10:8317`
- `https://example.com:8317`
- `http://example.com:8317/v8/management` (also accepted; the suffix is removed internally)

### Management key (not the same as API keys)

The management key is sent with every request as:

- `Authorization: Bearer <MANAGEMENT_KEY>` (default)

This is different from the proxy `access.api-keys` managed in the Config Panel (those are for client requests to the proxy endpoints).

### Remote management

If you connect from a non-localhost browser, the server must allow remote management (e.g. `management.allow-remote: true`).
Check the CLI Proxy API server documentation/config comments for the full authentication rules, server-side limits, and edge cases.

## What you can manage (mapped to the UI pages)

- **Dashboard**: connection status, server version/build date, quick counts, model availability snapshot.
- **Config Panel**: visual editor for common `config.yaml` fields, trusted proxies, service discovery and OAuth behavior; manage proxy `access.api-keys` and browser-local names; source editing with YAML highlighting/search plus a save diff preview.
- **AI Providers**:
  - Gemini/Codex/Claude/Vertex key entries (base URL, headers, proxy, model aliases, excluded models, prefix).
  - OpenAI-compatible providers (multiple API keys, custom headers, model alias import via `/v1/models`, backend connectivity tests with explicit proxy support).
  - Per-credential retry, cooldown and error policies; provider-specific request options; model context, modalities and thinking budgets.
- **Auth Files**: upload/download/delete JSON credentials, filter/search errors/pagination, runtime-only indicators, individual or bulk credential refresh with results; per-credential retry, model aliases and error policies; view supported models (when the server supports it), manage OAuth excluded models (supports `*` wildcards) and model alias mappings.
- **OAuth**: start OAuth/device flows for Codex, Anthropic/Claude, Antigravity, Kimi, and xAI/Grok; poll status; submit callback URLs or xAI/Grok displayed codes; import Vertex JSON credentials.
- **Quota Management**: inspect quotas and usage for Claude, Antigravity, Codex, Kimi, xAI/Grok, and other providers, including Codex credit balances, Kimi monthly limits and international accounts, and xAI subscriptions and prepaid balances.
- **Logs**: cursor-based incremental polling, auto-refresh, search and structured filters, hide management traffic, line wrapping and fullscreen, clear logs; download request error log files.
- **System**: quick links, update check, local login data cleanup, and fetch `/v1/models` (grouped view). Requires at least one proxy API key to query models.

New in the v1.28.3 sync:

- **Model rules workspace**: aliases and disabled models move to a dedicated workspace with graph and list views, a provider rail, draft validation and unsaved-change guards.
- **Payload text replacement**: new `payload.replace` rule editor (role/position/JSON-path targeting, literal and RE2 regex replacements).
- **Sensitive text replacement**: literal and regex replacements for Antigravity, Devin and API-key providers, applied before requests leave the proxy.
- **Codex credit overage**: set "use credits after the usage limit" per account, with shared-credential notices and recovery for unresolved writes.
- **Claude reset grants**: pick a specific grant in a confirmation dialog, with Fable / weekly / 5-hour / full kinds.
- **Card layouts**: even rows, stacked and compact layouts across auth files, quota and the plugin store.
- **Explanations in InfoTips**: field descriptions move into a tooltip after the label (hover/focus/tap), while safety and destructive warnings stay on the page.
- **Plugin page consolidation**: the store becomes a view of the plugins page, with installed/store views and localized store entries.
- **Login proxy**: built-in and plugin OAuth logins accept an http/https/socks5 proxy for the current session only.
- **Model catalog sync**: refresh the backend's shared model catalog from the auth files page or system page.

New in the v1.29.7 sync:

- **Config panel**: TLS handshake timeout, inbound request body limit, session rebind policy and model exceptions, SSE keepalive before first token, model catalogs (models.catalog / codex-catalog / devin-catalog), deployment ID, Google(SIWC) OAuth client settings and OAuth request-scoped error rules (Copilot/Vertex, etc.).
- **Providers**: GitHub Copilot (device-code OAuth and quota) and Google(SIWC) providers; Vertex request-scoped errors, model OpenAPI overrides, native connection pools and Claude native tool search.
- **Quota**: Copilot and Google(SIWC) quota cards; Antigravity verification links; distinct 403/404 error handling; independent quota-pool timeline labels; Codex reset-credit redemption with explicit selection.
- **Auth Files**: session-bound credential recovery and verification, batch delete and upload receipt validation, SIWC credential status, connection-revision guarded writes.
- **Logs**: bounded, cancellable log previews (2 MiB streaming cap), filter and selector cache optimizations.
- **Routing**: session rebind policy, native key identity and ETag-checked saves, draft protection during board refresh.
- **Dashboard / System**: traffic buckets aligned by sample time, OpenAI-compatible key counting; System page model search/copy, version check, and request-log toggle via 7 taps on the version.
- **Config document**: source saves bound to YAML ETag (If-Match), multi-document stream suffixes and original line endings preserved.
- **Safety & storage**: connection/ETag guarded writes for config, providers and auth files; session notifications and prompts cleared on logout; manual login still works when browser storage is denied.

This sync also excludes upstream sponsor cards, referral links and campaign advertising (including promotional fennoAI/qiniuCloud/aiCodeMirror/kimi providers and quick-connect).

Saved login credentials from the old storage format are cleared on upgrade, following upstream behavior. Sign in again with the management key. The new format no longer depends on the browser version and remains reversible obfuscation.

## Tech Stack

- React 19 + TypeScript 7.0
- Vite 8 (single-file build)
- Zustand (state management)
- Axios (HTTP client)
- react-router v8 (HashRouter)
- Motion (animations)
- CodeMirror 6 (YAML editor)
- SCSS Modules (styling)
- i18next (internationalization)

## Internationalization

Currently supports seven languages:

- English (en)
- Simplified Chinese (zh-CN)
- Traditional Chinese (zh-TW)
- Russian (ru)
- Vietnamese (vi)
- Korean (ko)
- Turkish (tr)

The UI language is automatically detected from browser settings and can be manually switched from the login page or header language menu.

## Browser Compatibility

- Build target: `ES2020`
- Supports modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive layout for mobile and tablet access

## Build & release notes

- Vite produces a **single HTML** output (`dist/index.html`) with all assets inlined (via `vite-plugin-singlefile`).
- Tagging `vX.Y.Z` triggers `.github/workflows/release.yml` to publish `dist/management.html`.
- The UI version shown on the System page is injected at build time (env `VERSION`, git tag, or `package.json` fallback).

## Security notes

- When remember password is enabled, the management key is stored in browser `localStorage` using reversible obfuscation, not encryption; treat it as sensitive.
- Client API key names are stored only in this browser, scoped to the instance and associated with SHA-256 fingerprints; name storage does not contain the original keys.
- Use a dedicated browser profile/device for management. Be cautious when enabling remote management and evaluate its exposure surface.

## Troubleshooting

- **Can’t connect / 401**: confirm the API address and management key; remote access may require enabling remote management in the server config.
- **Repeated auth failures**: the server may temporarily block remote IPs.
- **Logs page missing**: enable “Logging to file” in Basic Settings; the navigation item is shown only when file logging is enabled.
- **A feature fails to load**: confirm its endpoint is reachable and check the reverse proxy and server logs (common for auth-file model lists, excluded models, and logs).
- **OpenAI provider test fails**: connectivity tests run through the backend; check the provider address, key, selected proxy and server network.

## Development

```bash
bun run dev        # Vite dev server
bun run build      # tsc + Vite build
bun run preview    # serve dist locally
bun run test       # Bun test suite
bun run lint       # oxlint (errors fail the run)
bun run verify     # test + lint + build
bun run format     # Prettier
bun run type-check # tsc --noEmit
```

### On linting and TypeScript 7

The project runs TypeScript 7 as its only TypeScript (type-checking ~1.2s, down
from ~11.5s on TS 6). TS 7 dropped the compiler's JS API, while
`typescript-eslint` still requires TS 6 (`peerDependencies.typescript: >=4.8.4 <6.1.0`,
with no TS 7-compatible release published), so a second TS 6 copy used to be necessary
just to run lint. To let TS 7 stand alone, linting now uses [oxlint](https://oxlint.rs)
(Rust, ships its own parser, needs no TypeScript):

- Verified rule by rule: of the 70 rules the previous ESLint config enabled, 69
  have an oxlint equivalent. Only `no-octal` has none, and `tsc` already covers
  it (octal literals and escapes both fail with TS1121/TS1487).
- `.oxlintrc.json` keeps the previous `no-explicit-any`, `no-unused-vars`
  (`argsIgnorePattern: ^_`) and `react-refresh/only-export-components`
  (`allowConstantExport`) settings, with matching severities.
- The `lint` script passes `--report-unused-disable-directives-severity=error`,
  so a stale disable comment still fails the run exactly as
  `eslint --report-unused-disable-directives` did.
- The React Compiler checks (`set-state-in-effect`, `exhaustive-deps`, …) ship
  with the react plugin, but the previous ESLint config never installed
  `eslint-plugin-react-hooks`, so they had never run. They are off for a
  behaviour-neutral switch — though they do flag real issues and are worth
  enabling in a follow-up.

Lint drops from ~8s to ~0.3s.

## Contributing

Issues and PRs are welcome. Please include:

- Reproduction steps (server version + UI version)
- Screenshots for UI changes
- Verification notes (`bun run verify`, plus `bun run type-check` when run separately)

## License

MIT
