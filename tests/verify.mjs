import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import worker from "../src/worker.js";
import { validateCatalog } from "../scripts/build.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const mockEnv = {
  ASSETS: {
    async fetch(req) {
      const u = new URL(req.url);
      if (u.pathname === "/" || u.pathname === "/index.html") {
        const html = await fs.readFile(path.join(ROOT, "site", "index.html"), "utf8");
        return new Response(html, { status: 200, headers: { "Content-Type": "text/html" } });
      }
      return new Response("Not Found", { status: 404 });
    }
  }
};

async function req(urlPath, init = {}) {
  const r = new Request(`https://vlog.dreytools.com${urlPath}`, init);
  return worker.fetch(r, mockEnv);
}

async function rpc(method, params = {}, id = 1) {
  const res = await req("/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params })
  });
  return { res, body: await res.json() };
}

async function main() {
  // 1. Catalog schema check
  const errors = validateCatalog();
  assert.equal(errors.length, 0, `Catalog errors: ${errors.join(", ")}`);

  // 2. Static files & syntax check
  for (const f of ["site/index.html", "site/style.css", "site/app.js", "site/styles.json", "site/_headers"]) {
    await fs.access(path.join(ROOT, f));
  }
  execFileSync(process.execPath, ["--check", path.join(ROOT, "site", "app.js")]);

  // 3. HTTP endpoints
  const rootRes = await req("/");
  assert.equal(rootRes.status, 200);

  const healthRes = await req("/health");
  assert.equal(healthRes.status, 200);
  const health = await healthRes.json();
  assert.equal(health.ok, true);
  assert.equal(health.org, "viraleditz");
  assert.equal(health.styles, 18);

  const llmsRes = await req("/llms.txt");
  assert.equal(llmsRes.status, 200);
  const llmsTxt = await llmsRes.text();
  assert.match(llmsTxt, /V-01/);
  assert.match(llmsTxt, /V-18/);
  assert.match(llmsTxt, /https:\/\/vlog\.dreytools\.com\/mcp/);

  const llmsFullRes = await req("/llms-full.txt");
  assert.equal(llmsFullRes.status, 200);
  const llmsFull = await llmsFullRes.text();
  assert.match(llmsFull, /-14\.6 LUFS/);

  const catalogRes = await req("/styles.json");
  assert.equal(catalogRes.status, 200);
  assert.equal(catalogRes.headers.get("Access-Control-Allow-Origin"), "*");
  const catalog = await catalogRes.json();
  assert.equal(catalog.count, 18);

  const v04Res = await req("/styles/V-04.json");
  assert.equal(v04Res.status, 200);
  const v04 = await v04Res.json();
  assert.equal(v04.id, "V-04");
  assert.ok(v04.edit_template_prompt.includes("EDIT THIS VLOG USING TEMPLATE V-04"));

  const v14LowerRes = await req("/styles/v-14.json");
  assert.equal(v14LowerRes.status, 200);
  const v14 = await v14LowerRes.json();
  assert.equal(v14.audio_rules.target_lufs, -14.6);

  const v14MdRes = await req("/styles/V-14.md");
  assert.equal(v14MdRes.status, 200);
  const v14Md = await v14MdRes.text();
  assert.match(v14Md, /Handheld Moment \+ Single Caption/);
  assert.match(v14Md, /-14\.6 LUFS/);

  const tplRes = await req("/templates/V-04.txt?topic=Launch+Day&duration=360&tool=ffmpeg");
  assert.equal(tplRes.status, 200);
  const tplText = await tplRes.text();
  assert.match(tplText, /Launch Day/);
  assert.match(tplText, /6:00 \(360s\)/);
  assert.match(tplText, /TARGET TOOLING \(FFMPEG/);

  const planJsonRes = await req("/api/plan?style=V-04&topic=Test+Ship&duration=400");
  assert.equal(planJsonRes.status, 200);
  const plan = await planJsonRes.json();
  assert.equal(plan.target_duration_sec, 400);
  assert.equal(plan.beats[plan.beats.length - 1].end_sec, 400);

  const planMdRes = await req("/api/plan?style=V-04&topic=Test+Ship&duration=400&format=md");
  assert.equal(planMdRes.status, 200);
  assert.match(await planMdRes.text(), /Timestamped Beat Sheet/);

  const recRes = await req("/api/recommend?aspect=9:16&gear=solo-phone&energy=fast");
  assert.equal(recRes.status, 200);
  const recs = await recRes.json();
  assert.equal(recs.recommendations.length, 3);

  const missingRes = await req("/styles/V-99.json");
  assert.equal(missingRes.status, 404);

  // 4. MCP endpoints & JSON-RPC 2.0 protocol
  const optRes = await req("/mcp", { method: "OPTIONS" });
  assert.equal(optRes.status, 204);
  assert.equal(optRes.headers.get("Access-Control-Allow-Origin"), "*");

  const getMcpRes = await req("/mcp");
  assert.equal(getMcpRes.status, 200);
  const mcpInfo = await getMcpRes.json();
  assert.equal(mcpInfo.transport, "streamable-http");
  assert.equal(mcpInfo.tools.length, 5);

  const init = await rpc("initialize", { protocolVersion: "2025-03-26" }, 10);
  assert.equal(init.res.status, 200);
  assert.equal(init.body.result.protocolVersion, "2025-03-26");
  assert.equal(init.body.result.serverInfo.name, "vlog-library");

  const notifRes = await req("/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" })
  });
  assert.equal(notifRes.status, 202);

  const ping = await rpc("ping", {}, 11);
  assert.deepEqual(ping.body.result, {});

  const toolsList = await rpc("tools/list", {}, 12);
  assert.equal(toolsList.body.result.tools.length, 5);

  const callList = await rpc("tools/call", { name: "list_vlog_styles", arguments: { aspect: "9:16" } }, 13);
  const listParsed = JSON.parse(callList.body.result.content[0].text);
  assert.ok(listParsed.count >= 3);

  const callGet = await rpc("tools/call", { name: "get_vlog_style", arguments: { id: "V-14", format: "markdown" } }, 14);
  assert.match(callGet.body.result.content[0].text, /-14\.6 LUFS/);

  const callRec = await rpc("tools/call", { name: "recommend_vlog_style", arguments: { aspect: "16:9", gear: "solo-phone" } }, 15);
  assert.equal(JSON.parse(callRec.body.result.content[0].text).recommendations.length, 3);

  const callPlan = await rpc("tools/call", {
    name: "generate_vlog_plan",
    arguments: { style_id: "V-04", topic: "Building Vlog Studio", target_duration_seconds: 300 }
  }, 16);
  assert.match(callPlan.body.result.content[0].text, /Building Vlog Studio/);

  const callTpl = await rpc("tools/call", {
    name: "get_ai_edit_template",
    arguments: { style_id: "V-14", topic: "Pizza Box Debate", tool_target: "agentic-cuts" }
  }, 17);
  assert.match(callTpl.body.result.content[0].text, /Pizza Box Debate/);
  assert.match(callTpl.body.result.content[0].text, /AGENTIC CUTS/);

  const callBad = await rpc("tools/call", { name: "get_vlog_style", arguments: { id: "V-99" } }, 18);
  assert.equal(callBad.body.result.isError, true);

  const resList = await rpc("resources/list", {}, 19);
  assert.equal(resList.body.result.resources.length, 20);

  const resReadIndex = await rpc("resources/read", { uri: "vlog://index" }, 20);
  assert.ok(JSON.parse(resReadIndex.body.result.contents[0].text).styles.length === 18);

  const resReadStyle = await rpc("resources/read", { uri: "vlog://style/V-14" }, 21);
  assert.match(resReadStyle.body.result.contents[0].text, /V-14/);

  const promptsList = await rpc("prompts/list", {}, 22);
  assert.equal(promptsList.body.result.prompts.length, 2);

  const promptGet = await rpc("prompts/get", { name: "edit_vlog_with_ai", arguments: { style_id: "V-04", topic: "Demo" } }, 23);
  assert.match(promptGet.body.result.messages[0].content.text, /V-04/);

  console.log("ALL VERIFICATION CHECKS PASSED (18 styles, HTTP API, MCP JSON-RPC 2.0, syntax)");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
