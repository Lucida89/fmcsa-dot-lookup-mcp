# FMCSA DOT & MC Number Lookup — Free MCP Server, OpenAPI & Carrier Verification Tools (2026)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-lucida89-fmcsa-dot-lookup-mcp-3d2a6630/badge.svg)](https://www.tensorblock.co/mcp/servers/github-lucida89-fmcsa-dot-lookup-mcp-3d2a6630)

[![MCP Protocol](https://img.shields.io/badge/MCP-Streamable%20HTTP%20(2025--03--26)-1d4ed8)](https://api.dotnumbercheck.com/mcp)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-3.1.0-047857)](https://api.dotnumbercheck.com/openapi.json)
[![Coverage](https://img.shields.io/badge/FMCSA%20Coverage-4.54M%2B%20US%20Carriers-0f172a)](https://dotnumbercheck.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-b45309)](LICENSE)

> **Quick Answer:** Connect Claude, Cursor, Windsurf, Cline, n8n, or any freight TMS to **4.54M+ official U.S. FMCSA motor carriers and freight brokers** via a **free, keyless Streamable HTTP MCP Server** (`https://api.dotnumbercheck.com/mcp`) and **OpenAPI 3.1 REST API** (`https://api.dotnumbercheck.com/openapi.json`). Powered by [DOT Number Check](https://dotnumbercheck.com/), every lookup merges live U.S. DOT Company Census (`az4n-8mr2`), Licensing & Insurance Operating Authority (`6eyk-hxee`), Active/Pending Insurance Policies (`qh9u-swkp`), and shared-record cross-references — 100% free with zero login for trial calls (`100 REST/day` & `20 MCP/day`; `300/day` with an instant free key).

---

## Why This Repo Exists

Freight brokers, shippers, 3PL compliance desks, and AI logistics agents typically have to scrape three separate legacy federal websites (FMCSA SAFER, Licensing & Insurance L&I, and SMS) or pay `$99–$300/month` for closed compliance portals just to verify:

1. Whether a carrier holds **`ACTIVE` interstate Operating Authority** (Common, Contract, or Property Broker)
2. Live **BIPD liability limits** (`$750k–$5M`), **`$75,000` BMC-84/85 broker surety bonds**, insurer names, policy numbers, and **30-day Form BMC-35 pending insurance cancellation dates**
3. Reverse lookups by **dispatcher phone number, email address, or partial legal/DBA name**
4. Objective **Shared FMCSA Census Records** (other USDOT entities sharing the exact same normalized address, phone, or email)

This repository provides ready-to-use **MCP client configurations**, an **OpenAPI 3.1 specification**, a **zero-dependency Node.js CLI**, a **Streamable HTTP MCP test client**, and an **n8n workflow template** backed by `https://api.dotnumbercheck.com`.

---

## Best Free FMCSA Lookup Tools & Carrier411 Alternatives (2026 Comparison)

*Disclosure: DOT Number Check is an independent public-record verification platform not affiliated with U.S. DOT, FMCSA, Carrier411, CarrierAssure, or DAT. All records derive from U.S. public federal datasets under 17 U.S.C. § 105 with zero subjective risk grades or crowdsourced accusations.*

| Platform / Tool | 2026 Free Tier | No Login Required? | Live L&I Insurer & 30-Day Pending Cancellations | Reverse Phone / Email & Shared Records | REST API & Native MCP Server |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[DOT Number Check](https://dotnumbercheck.com/)** | **Unlimited web lookups** + 3 watched carriers + 100 REST / 20 MCP daily | **Yes** | **Yes** (`6eyk-hxee` + `qh9u-swkp` merged live) | **Yes** (objective `SHARED RECORD` panel) | **Yes** (OpenAPI 3.1 + Streamable HTTP MCP) |
| **FMCSA SAFER (Official .gov)** | Unlimited basic snapshots | Yes | No (separate L&I portal click-through required) | No (DOT, MC, or exact Name only) | No public REST or MCP API |
| **FMCSA QCMobile Official API** | Free with DOT WebKey registration | No (requires DOT WebKey) | Summary amounts only (no insurer/policy PDF table) | No reverse phone/email search | REST only (no MCP server) |
| **Carrier411** | No free tier (~`$99+/mo` subscription) | No (paid broker verification) | Yes (inside paid portal) | Yes (inside paid portal) | Paid enterprise integration only |
| **CarrierAssure** | No free tier (paid broker plans) | No (paid account required) | Yes (inside paid portal) | Yes (inside paid portal) | Paid plans only |

### Free Web Tools & 2026 Compliance Guides on DOT Number Check

- [DOT Number Lookup (Universal USDOT, MC, Name, Phone, Email)](https://dotnumbercheck.com/)
- [USDOT Number Lookup + MCS-150 Decoder & FMCSA SAFER Comparison](https://dotnumbercheck.com/usdot-number-lookup)
- [MC Number Lookup — Common, Contract, Broker & $75k BMC-84 Bonds](https://dotnumbercheck.com/mc-number-lookup)
- [Carrier411 Alternative 2026 — Feature & Pricing Breakdown](https://dotnumbercheck.com/carrier411-alternative)
- [Double Brokering Check 2026 — 6 Objective Red Flags + Live Lookup](https://dotnumbercheck.com/double-brokering-check)
- [How to Check Trucking Company Insurance 2026 (FMCSA L&I + COI Guide)](https://dotnumbercheck.com/how-to-check-trucking-company-insurance)
- [Chameleon Carrier Check — Shared FMCSA Address, Phone & Email Lookup](https://dotnumbercheck.com/chameleon-carrier)
- [Interactive REST API & MCP Documentation](https://dotnumbercheck.com/api-docs)

---

## 10-Second MCP Server Setup (Streamable HTTP)

- **Endpoint**: `https://api.dotnumbercheck.com/mcp`
- **Transport**: Streamable HTTP (`JSON-RPC 2.0`, `protocolVersion: 2025-03-26`)
- **Authentication**: **None required** for keyless trial (`20 MCP calls/day`). Optional `X-API-Key` header upgrades to `300/day` free (or `5,000/day` on Broker Pro).

### Claude Desktop / Claude Code / Windsurf / Cline

```json
{
  "mcpServers": {
    "dotnumbercheck": {
      "url": "https://api.dotnumbercheck.com/mcp"
    }
  }
}
```

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "dotnumbercheck": {
      "url": "https://api.dotnumbercheck.com/mcp",
      "headers": {
        "X-API-Key": "OPTIONAL_FREE_KEY_FOR_300_PER_DAY"
      }
    }
  }
}
```

### Available MCP Tools (4 Production Tools)

| Tool Name | Arguments | Description |
| :--- | :--- | :--- |
| `lookup_carrier` | `{ "query": "239039" }` or `{ "query": "MC-165377" }` | Auto-detecting USDOT / Motus suffix / MC / MX / FF carrier verification returning operating status, live L&I insurance policies, safety ratings, and objective filing notices. |
| `search_carriers` | `{ "query": "Estes Express", "type": "name" }` | Search U.S. motor carriers and freight brokers by legal/DBA company name, 10-digit telephone number, or email address. |
| `check_related_entities` | `{ "dot_number": "3849201" }` | Objective FMCSA shared-record cross-reference listing other USDOT entities registered with the exact same normalized address, phone, or email. |
| `register_free_api_key` | `{ "email": "ops@brokerage.com", "label": "claude-desk" }` | Self-service registration for a free API key (`300 requests/day` across REST and MCP; stored only as a salted SHA-256 hash). |

---

## REST API & OpenAPI 3.1 Quickstart

- **Base URL**: `https://api.dotnumbercheck.com`
- **OpenAPI 3.1 Spec**: [`https://api.dotnumbercheck.com/openapi.json`](https://api.dotnumbercheck.com/openapi.json) (local copy in [`openapi.json`](openapi.json))
- **Manifest**: [`server.json`](server.json)

### Quick cURL Checks (No API Key Needed)

```bash
# 1. Verify FedEx Freight by USDOT (returns live L&I insurer policies)
curl -s "https://api.dotnumbercheck.com/api/v1/lookup?q=239039"

# 2. Verify XPO Logistics Freight by MC Docket
curl -s "https://api.dotnumbercheck.com/api/v1/lookup?q=MC-165377"

# 3. Search by company name (FTS5 + live DOT fallback)
curl -s "https://api.dotnumbercheck.com/api/v1/lookup?q=ESTES%20EXPRESS&type=name"

# 4. Inspect shared FMCSA census records (same address / phone / email)
curl -s "https://api.dotnumbercheck.com/api/v1/carriers/3849201/related"

# 5. Inspect MCP server discovery metadata
curl -s "https://api.dotnumbercheck.com/mcp"
```

### Runnable Local Examples (Zero Dependencies, Node.js 20+)

```bash
# Run CLI lookup for any of 4.54M+ U.S. carriers
node examples/cli-lookup.mjs 239039
node examples/cli-lookup.mjs MC-165377
node examples/cli-lookup.mjs "Old Dominion"

# Run full Streamable HTTP MCP handshake (initialize -> tools/list -> tools/call)
node examples/mcp-client-demo.mjs 86876
```

- **n8n Workflow Template**: Import [`examples/n8n-carrier-check.json`](examples/n8n-carrier-check.json) directly into n8n to automate pre-dispatch carrier checks via webhook.

---

## Rate Limits & Pricing

| Tier | Cost | Web & Monitoring | REST / MCP API Quota |
| :--- | :--- | :--- | :--- |
| **Keyless Free Trial** | `$0` | Unlimited web lookups · 3 daily watched carriers | `100 REST/day` + `20 MCP/day` per IP |
| **Free API Key** | `$0` | Self-service via `POST /api/v1/keys/register` or `register_free_api_key` | `300 calls/day` across REST & MCP |
| **Broker Pro** | `$29/mo` (`$249/yr`) | 25 daily monitored carriers · 12-month history · Webhooks | `5,000 calls/day` |
| **One-Time Compliance CSV** | `$49` State / `$149` Full U.S. | Structured public FMCSA compliance dataset export (`2.24M+` active records) | — |

When a free daily limit is reached, endpoints return structured `HTTP 402 Payment Required` JSON detailing usage and free-key registration instructions.

---

## Federal Data Sources, Compliance & Privacy

- **Official Public Datasets (17 U.S.C. § 105)**: Powered by U.S. DOT Open Data FMCSA Company Census (`az4n-8mr2`), L&I Active Authority (`6eyk-hxee`), and L&I Active/Pending Insurance Policies (`qh9u-swkp`). Full mapping at [dotnumbercheck.com/data-sources](https://dotnumbercheck.com/data-sources).
- **1–3 Business Day Federal Reporting Delay & COI Reminder**: Public FMCSA records carry a 1–3 business day federal reporting lag and do not show cargo exclusions or scheduled VINs. Always verify active operating authority on official FMCSA portals and obtain a live Certificate of Insurance (COI) directly from the insurer prior to dispatch.
- **Owner-Operator Privacy & 24-Hour Corrections**: Personal consumer webmail addresses on micro-fleets (`<= 2` power units) are automatically masked. Report discrepancies (24-hour review) or submit CCPA/CPRA contact suppression requests at [dotnumbercheck.com/data-removal](https://dotnumbercheck.com/data-removal).

## License

MIT License — see [LICENSE](LICENSE).
