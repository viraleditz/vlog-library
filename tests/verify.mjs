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
        return new Response(await fs.readFile(path.join(ROOT, "site", "index.html"), "utf8"), {
          status: 200,
          headers: { "Content-Type": "text/html" }
        });
      }
      return new Response("Not Found", { status: 404 });
    }
  }
};

async function req(urlPath, init = {}) {
  return worker.fetch(new Request(`https://vlog.dreytools.com${urlPath}`, init), mockEnv);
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
  const errors = validateCatalog();
  assert.equal(errors.length, 0, `Catalog errors: ${errors.join(", ")}`);

  for (const f of ["site/index.html", "site/style.css", "site/cinema.js", "site/app.js", "site/styles.json", "site/lib/styles.js", "site/lib/history.js", "site/lib/formatters.js"]) {
    await fs.access(path.join(ROOT, f));
    if (f.endsWith(".js")) execFileSync(process.execPath, ["--check", path.join(ROOT, f)]);
  }

  const health = await (await req("/health")).json();
  assert.equal(health.version, "3.0.0");
  assert.equal(health.styles, 28);
  assert.equal(health.tools, 9);
  assert.equal(health.eras, 6);
  assert.ok(health.creators >= 18);

  const llms = await (await req("/llms.txt")).text();
  assert.match(llms, /V-25/);
  assert.match(llms, /V-28/);
  assert.match(llms, /remix_vlog_style/);

  const creatorsJson = await (await req("/creators.json")).json();
  assert.equal(creatorsJson.eras.length, 6);
  assert.ok(creatorsJson.creators.some((c) => c.name === "Casey Neistat"));
  assert.ok(creatorsJson.creators.some((c) => c.name === "Emma Chamberlain"));
  assert.ok(creatorsJson.creators.some((c) => c.name === "Ryan Magin"));

  const histMd = await (await req("/history.md")).text();
  assert.match(histMd, /The Bedroom Diary Era/);
  assert.match(histMd, /Van Neistat/);

  const v25Md = await (await req("/styles/V-25.md")).text();
  assert.match(v25Md, /Ryan Magin/);
  const v26Md = await (await req("/styles/V-26.md")).text();
  assert.match(v26Md, /Van Neistat/);
  const v28Md = await (await req("/styles/V-28.md")).text();
  assert.match(v28Md, /David Dobrik/);

  // Remix API GET + POST
  const remixGet = await (await req("/api/remix?base=V-01&blend=V-25&name=My+Kinetic+Vlog&music=none&captions=centered-box")).json();
  assert.equal(remixGet.style.name, "My Kinetic Vlog");
  assert.equal(remixGet.style.audio_rules.music_bed_db_under_voice, -99);
  assert.deepEqual(remixGet.style.remixed_from, ["V-01", "V-25"]);

  const remixPost = await (await req("/api/remix", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ base_style_id: "V-20", avg_shot_length_sec: 1.9, a_roll_pct: 60, b_roll_pct: 40, screen_or_graphic_pct: 0, brand_notes: "Always cold open" })
  })).json();
  assert.equal(remixPost.style.cut_rules.avg_shot_length_sec, 1.9);
  assert.match(remixPost.ai_edit_prompt, /Always cold open/);

  // Compare API
  const cmp = await (await req("/api/compare?ids=V-01,V-20,V-25")).json();
  assert.equal(cmp.count, 3);
  assert.ok(cmp.key_differences.length >= 1);

  // MCP v3 verification (9 tools, 60 resources, 3 prompts)
  const init = await rpc("initialize", { protocolVersion: "2025-03-26" }, 1);
  assert.equal(init.body.result.serverInfo.version, "3.0.0");

  const tools = await rpc("tools/list", {}, 2);
  assert.equal(tools.body.result.tools.length, 9);

  const histCall = await rpc("tools/call", { name: "list_vlog_creators_and_history", arguments: { focus: "filmmaker" } }, 3);
  assert.ok(JSON.parse(histCall.body.result.content[0].text).creators.some((c) => c.name === "Van Neistat"));

  const remixCall = await rpc("tools/call", { name: "remix_vlog_style", arguments: { base_style_id: "V-01", blend_with_id: "V-25", custom_name: "Test Mix", output_format: "prompt" } }, 4);
  assert.match(remixCall.body.result.content[0].text, /Test Mix/);

  const cmpCall = await rpc("tools/call", { name: "compare_vlog_styles", arguments: { style_ids: ["V-01", "V-19", "V-28"] } }, 5);
  assert.equal(JSON.parse(cmpCall.body.result.content[0].text).count, 3);

  const resList = await rpc("resources/list", {}, 6);
  assert.equal(resList.body.result.resources.length, 60); // index + llms + history + creators + 28 styles + 28 skills

  const histRes = await rpc("resources/read", { uri: "vlog://history" }, 7);
  assert.match(histRes.body.result.contents[0].text, /Casey Neistat/);

  const creatorsRes = await rpc("resources/read", { uri: "vlog://creators" }, 8);
  assert.ok(JSON.parse(creatorsRes.body.result.contents[0].text).creators.length >= 18);

  const promptsList = await rpc("prompts/list", {}, 9);
  assert.equal(promptsList.body.result.prompts.length, 3);

  const remixPrompt = await rpc("prompts/get", { name: "remix_creator_style", arguments: { base_style_id: "V-20", blend_with_id: "V-14", custom_name: "Dry Candid" } }, 10);
  assert.match(remixPrompt.body.result.messages[0].content.text, /Dry Candid/);

  console.log("ALL V3 VERIFICATION CHECKS PASSED (28 styles, 6 eras, 18 creators, /api/remix, /api/compare, 9-tool MCP, 60 resources, 3 prompts)");
}

main().catch((err) => { console.error(err); process.exit(1); });
