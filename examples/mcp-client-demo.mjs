#!/usr/bin/env node
/**
 * Zero-dependency Streamable HTTP MCP (JSON-RPC 2.0) Client Demo
 * Calls initialize -> tools/list -> tools/call (lookup_carrier) on https://api.dotnumbercheck.com/mcp
 *
 * Usage:
 *   node examples/mcp-client-demo.mjs 239039
 *   node examples/mcp-client-demo.mjs MC-165377
 */

const MCP_ENDPOINT = "https://api.dotnumbercheck.com/mcp";
const TIMEOUT_MS = 12_000;

async function mcpRpc(id, method, params = {}) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  const apiKey = String(process.env.DOTNUMBERCHECK_API_KEY || "").replace(/[\r\n\0]+/g, "").trim();
  if (apiKey) headers["X-API-Key"] = apiKey;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(MCP_ENDPOINT, {
      method: "POST",
      headers,
      signal: ctrl.signal,
      body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
    });
    const body = await res.json();
    if (!res.ok) {
      throw new Error(`MCP HTTP ${res.status}: ${JSON.stringify(body)}`);
    }
    return body;
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const query = String(process.argv[2] || "239039").replace(/[\r\n\0]+/g, "").trim();

  const init = await mcpRpc(1, "initialize", {
    protocolVersion: "2025-03-26",
    capabilities: {},
    clientInfo: { name: "fmcsa-mcp-demo", version: "1.0.0" },
  });
  console.log("1. MCP initialize:", init.result?.serverInfo, "| protocol:", init.result?.protocolVersion);

  const list = await mcpRpc(2, "tools/list", {});
  const names = (list.result?.tools || []).map((t) => t.name);
  console.log("2. MCP tools/list:", names.join(", "));

  const call = await mcpRpc(3, "tools/call", {
    name: "lookup_carrier",
    arguments: { query },
  });
  const textPayload = call.result?.content?.[0]?.text || "{}";
  const parsed = JSON.parse(textPayload);
  const c = parsed?.dossier?.carrier;
  console.log("3. MCP lookup_carrier result:", {
    query,
    dotNumber: c?.dotNumber,
    mcNumber: c?.mcNumber,
    legalName: c?.legalName,
    operatingStatus: c?.operatingStatus,
    bipdOnFile: c?.bipdOnFile,
    insuranceFilings: c?.insurance?.length ?? 0,
    filingNotices: parsed?.dossier?.filingNotices?.headline,
    quotaRemaining: parsed?.quota?.remaining,
  });
}

main().catch((err) => {
  console.error("MCP demo failed:", err instanceof Error ? err.message : String(err));
  process.exit(1);
});
