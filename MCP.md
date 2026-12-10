# DOT Number Check — FMCSA MCP Server Guide (`MCP.md`)

Connect live U.S. **FMCSA USDOT, MC operating authority, Motus/L&I insurance policies, 30-day pending cancellations, and shared-record lookups** directly inside **ChatGPT**, **Claude**, **Claude Code**, **Cursor**, **VS Code**, or custom AI agents over **Streamable HTTP**.

- **Live Streamable HTTP Endpoint**: `https://api.dotnumbercheck.com/mcp`
- **Discovery Metadata**: `GET https://api.dotnumbercheck.com/mcp`
- **Protocol**: Model Context Protocol (JSON-RPC 2.0, `protocolVersion: "2025-03-26"`)
- **Full Interactive Setup Guide**: https://dotnumbercheck.com/fmcsa-mcp-server
- **REST API & OpenAPI 3.1 Docs**: https://dotnumbercheck.com/api-docs
- **Transparent Free & Paid Limits**: https://dotnumbercheck.com/pricing
- **Coverage**: 4.54M+ U.S. FMCSA motor carriers and freight brokers synced daily from official U.S. DOT Open Data (`az4n-8mr2`, `c5y8-a4uz`, `3uet-3z4i`, `wb4f-neki`, `6eyk-hxee`, `qh9u-swkp`). Public federal filings carry a 1–3 business day reporting delay; always verify a live COI directly with the insurance producer prior to dispatch.

---

## Daily Quotas (Reset at 00:00 UTC)

| Tier | Cost | MCP Daily Limit | REST Daily Limit | Auth Header |
| --- | --- | --- | --- | --- |
| **Keyless Trial** | `$0` (no account) | **20 calls/day** per IP | **100 calls/day** per IP | None required |
| **Free API Key** | `$0` (work email) | **300 calls/day** (shared) | **300 calls/day** (shared) | `X-API-Key` or `Authorization: Bearer <key>` |
| **Broker Pro** | `$29/mo` (`$249/yr`) | **5,000 calls/day** | **5,000 calls/day** + 25 daily watchlist carriers | `X-API-Key` or `Authorization: Bearer <key>` |

---

## Quick Client Setup

### 1. ChatGPT (Apps & Connectors)
1. Open **Settings → Apps & Connectors → Create**.
2. Set **Name** to `DOT Number Check (FMCSA)` and **Server URL** to `https://api.dotnumbercheck.com/mcp`.
3. Select **Authentication: None** (for 20 keyless calls/day) or add header `X-API-Key` (for 300/day free key).

### 2. Claude (Web, Desktop & Mobile)
1. Open **Settings → Connectors → Add custom connector**.
2. Enter **Name**: `DOT Number Check` and **Remote MCP Server URL**: `https://api.dotnumbercheck.com/mcp`.

### 3. Claude Code (CLI)
```bash
claude mcp add --transport http dotnumbercheck https://api.dotnumbercheck.com/mcp
```

### 4. Cursor (`.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "dotnumbercheck": {
      "url": "https://api.dotnumbercheck.com/mcp"
    }
  }
}
```

### 5. VS Code / Windsurf (`.vscode/mcp.json`)
```json
{
  "servers": {
    "dotnumbercheck": {
      "type": "http",
      "url": "https://api.dotnumbercheck.com/mcp"
    }
  }
}
```

---

## Available MCP Tools

| Tool Name | Required Args | Optional Args | Description |
| --- | --- | --- | --- |
| `lookup_carrier` | `query` (USDOT or `MC-` docket) | — | Full FMCSA dossier: authority status, BIPD/Cargo/BMC-84 insurance filings, 30-day pending cancellations, safety percentiles, and shared-record cross-references. |
| `search_carriers` | `query` | `type` (`auto`, `name`, `phone`, `email`) | Search U.S. motor carriers and freight brokers by legal/DBA name, 10-digit phone number, or business email. |
| `check_related_entities` | `dot_number` | — | List other FMCSA entities sharing the exact physical street address, phone number, or email in Company Census records. |
| `register_free_api_key` | `email` | `label` | Self-service register a free 300/day API key (up to 3 active keys per work email) directly from your agent. |

---

## Companion Free Web Tools

- **Single Carrier Lookup**: https://dotnumbercheck.com/
- **Bulk CSV / Pasted Carrier Screening**: https://dotnumbercheck.com/bulk-carrier-check
- **30-Day FMCSA Insurance Cancellations List**: https://dotnumbercheck.com/insurance-cancellations
- **Reverse Phone & Email Carrier Lookup**: https://dotnumbercheck.com/phone-email-lookup
- **MCS-150 Biennial Update Due Date Checker**: https://dotnumbercheck.com/mcs-150-due-date
- **Carrier411 Alternative Comparison**: https://dotnumbercheck.com/carrier411-alternative
