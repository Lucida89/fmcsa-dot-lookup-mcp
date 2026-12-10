#!/usr/bin/env node
/**
 * Zero-dependency FMCSA USDOT / MC / Company Name CLI Lookup
 * Powered by https://api.dotnumbercheck.com (4.54M+ U.S. FMCSA carriers + live L&I insurance)
 *
 * Usage:
 *   node examples/cli-lookup.mjs 239039
 *   node examples/cli-lookup.mjs MC-165377
 *   node examples/cli-lookup.mjs "Estes Express"
 *   DOTNUMBERCHECK_API_KEY=dnc_xxx node examples/cli-lookup.mjs 86876
 */

const API_BASE = "https://api.dotnumbercheck.com";
const TIMEOUT_MS = 12_000;

function sanitizeQuery(raw) {
  return String(raw ?? "")
    .replace(/[\r\n\0]+/g, " ")
    .trim()
    .slice(0, 140);
}

async function main() {
  const query = sanitizeQuery(process.argv.slice(2).join(" "));
  if (!query) {
    console.error("Usage: node examples/cli-lookup.mjs <USDOT | MC-123456 | Company Name | Phone | Email>");
    process.exit(1);
  }

  const url = new URL(`${API_BASE}/api/v1/lookup`);
  url.searchParams.set("q", query);

  const headers = { Accept: "application/json" };
  const apiKey = sanitizeQuery(process.env.DOTNUMBERCHECK_API_KEY || "");
  if (apiKey) headers["X-API-Key"] = apiKey;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(url, { headers, signal: ctrl.signal });
    const data = await res.json();

    if (!res.ok) {
      console.error(`API HTTP ${res.status}:`, JSON.stringify(data, null, 2));
      process.exit(1);
    }

    const c = data?.dossier?.carrier;
    if (!c) {
      console.log(`No FMCSA match found for "${query}".`);
      console.log(data?.dataSourceNote || "");
      return;
    }

    const fn = data.dossier.filingNotices || {};
    console.log("============================================================");
    console.log(`${c.legalName}${c.dbaName ? ` (DBA: ${c.dbaName})` : ""}`);
    console.log(`USDOT: ${c.dotNumber}${c.mcNumber ? ` | ${c.docketPrefix || "MC"}-${c.mcNumber}` : ""} | Status: ${c.operatingStatus}`);
    console.log(`Entity: ${c.entityType} | Operation: ${c.carrierOperation} | Fleet: ${c.powerUnits} units / ${c.drivers} drivers`);
    console.log(`Address: ${[c.phyStreet, c.phyCity, c.phyState, c.phyZip].filter(Boolean).join(", ")}`);
    console.log(`Phone: ${c.phone || "—"} | Safety Rating: ${c.safetyRating}`);
    console.log(`BIPD Required: $${Number(c.bipdRequired || 0).toLocaleString("en-US")} | BIPD On File: $${Number(c.bipdOnFile || 0).toLocaleString("en-US")} | Bond: $${Number(c.bondOnFile || 0).toLocaleString("en-US")}`);
    if (Array.isArray(c.insurance) && c.insurance.length > 0) {
      console.log("Active/Pending L&I Filings:");
      for (const ins of c.insurance) {
        console.log(`  - [${ins.status}] ${ins.type}: ${ins.insurer} (Policy: ${ins.policy}${ins.cancelDate ? `, Cancel: ${ins.cancelDate}` : ""})`);
      }
    }
    console.log(`Filing Notices: ${fn.headline || "—"}`);
    console.log(`Related Entities (Shared Address/Phone/Email): ${(data.dossier.relatedEntities || []).length}`);
    console.log(`Full Dossier: https://dotnumbercheck.com/?q=${encodeURIComponent(c.dotNumber)}`);
    console.log("============================================================");
  } catch (err) {
    console.error("Lookup failed:", err instanceof Error ? err.message : String(err));
    process.exit(1);
  } finally {
    clearTimeout(timer);
  }
}

main();
