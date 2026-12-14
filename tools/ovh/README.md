# OVHcloud API — setup

`./tools/ovh/ovh-api` explores the OVHcloud API schemas and makes authenticated calls
against `https://api.eu.ovhcloud.com`.

## 1. Get a token

Personal Access Token (recommended), in the OVHcloud Manager:
**Identity & Access Management → Personal access tokens → Create a token**.
Scope it to only what you need (e.g. `GET /domain/zone/*`, `GET /me`).

Then store it, outside the repo:

```bash
mkdir -p ~/.config/ovh && chmod 700 ~/.config/ovh
printf '%s' 'PASTE_TOKEN_HERE' > ~/.config/ovh/token && chmod 600 ~/.config/ovh/token
```

Or export `OVH_TOKEN` in your shell. The script reads `OVH_TOKEN` first, then the file.
Never commit the token.

Check it:

```bash
./tools/ovh/ovh-api whoami
```

## 2. Discover

The schema tree has 477 v1 sections (5 625 operations) and 244 v2 sections (1 283 operations).

```bash
./tools/ovh/ovh-api sections              # whole v1 tree: ops, state, path, name
./tools/ovh/ovh-api sections dns          # filter
./tools/ovh/ovh-api -2 sections           # v2 tree
./tools/ovh/ovh-api ops dns/public-zones/records     # operations in one section
./tools/ovh/ovh-api spec dns/domains > /tmp/domains.json   # full OpenAPI 3 document
```

Build a searchable index of every operation once (~620 spec downloads, a few minutes),
then grep it instantly:

```bash
./tools/ovh/ovh-api index        # v1
./tools/ovh/ovh-api -2 index     # v2
./tools/ovh/ovh-api find 'zone.*record'
./tools/ovh/ovh-api find wordpress
```

Caches live in `~/.cache/ovh-api/`; `-R` re-downloads.

## 3. Call

```bash
./tools/ovh/ovh-api get /me
./tools/ovh/ovh-api get /domain/zone
./tools/ovh/ovh-api get /domain/zone/example.com/record
./tools/ovh/ovh-api post /domain/zone/example.com/record \
    '{"fieldType":"TXT","subDomain":"_acme-challenge","target":"token","ttl":60}'
./tools/ovh/ovh-api post /domain/zone/example.com/refresh
./tools/ovh/ovh-api -2 get /iam/policy
```

`-2` switches to `/v2` and adds `X-Schemas-Version: 2026-06`
(override with `OVH_SCHEMAS_VERSION`).

Writes are real. Check with a `get` first; `POST /domain/zone/{zone}/refresh` is what
actually publishes DNS changes.

## Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `OVH_TOKEN` | — | bearer token (wins over the file) |
| `OVH_TOKEN_FILE` | `~/.config/ovh/token` | token on disk |
| `OVH_API_BASE` | `https://api.eu.ovhcloud.com` | use `api.ca` / `api.us` for those regions |
| `OVH_SCHEMAS_VERSION` | `2026-06` | `X-Schemas-Version` on v2 calls |
| `OVH_API_CACHE` | `~/.cache/ovh-api` | schema + index cache |

## Schema endpoints

- Navigation: `https://api.eu.ovhcloud.com/v1/__schemas/developer-hub-navigation.json` (v2 under `/v2`)
- Section spec: `.../developer-hub-navigation/{section-path}.json?format=openapi3`
  — drop `?format=openapi3` for OVH's legacy schema format.

## MCP server (alternative to this CLI)

OVHcloud also publishes an MCP server, registered at user scope in `~/.claude.json`:

```json
"mcpServers": { "ovhcloud": { "type": "http", "url": "https://mcp.eu.ovhcloud.com/mcp/v1_cloud" } }
```

It authenticates by OAuth, not by `OVH_TOKEN` — run `/mcp` in Claude Code and authorize
`ovhcloud`. Its OAuth metadata advertises a `registration_endpoint`, so dynamic client
registration works.

The URL path `v1_cloud` scopes it to Public Cloud. The CLI above stays useful for
everything else (domains, DNS zones, dedicated servers, billing) and for scripting.
