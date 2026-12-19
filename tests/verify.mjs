import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { FAMILIES, STYLES } from "../data/styles.js";
import { VLOG_ERAS, CREATOR_DIRECTORY } from "../data/history.js";
import {
  findStyle,
  remixStyle,
  encodeRemixParams,
  decodeRemixParams,
  renderFfmpegScript,
  renderFcpxml,
  renderAssCaptions,
  parseTranscriptToCutlist,
  auditEditAgainstStyle
} from "../data/formatters.js";
import worker from "../src/worker.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const fakeEnv = {
  ASSETS: {
    async fetch(req) {
      return new Response("STATIC_ASSET:" + new URL(req.url).pathname, { status: 200 });
    }
  }
};

async function runTests() {
  // 1. Catalog integrity
  assert.equal(FAMILIES.length, 6);
  assert.equal(STYLES.length, 40);
  assert.equal(VLOG_ERAS.length, 6);
  assert.ok(CREATOR_DIRECTORY.length >= 48, `Expected >=48 creators, got ${CREATOR_DIRECTORY.length}`);

  for (const styleItem of STYLES) {
    assert.ok(styleItem.reference_video?.youtube_id, `${styleItem.id} missing youtube_id`);
    assert.ok(styleItem.reference_video?.thumbnail_url?.startsWith("https://i.ytimg.com/vi/"), `${styleItem.id} bad thumbnail`);
    assert.equal(styleItem.color_palette.length, 4, `${styleItem.id} needs 4 hex swatches`);
    assert.ok(styleItem.reel_creators.length >= 1, `${styleItem.id} needs reel_creators`);
    assert.ok(!styleItem.creators.youtube_url.includes("results?search_query="), `${styleItem.id} has search URL`);
    assert.ok(!styleItem.creators.youtube_url.includes("vlog.dreytools.com"), `${styleItem.id} has circular URL`);
  }

  // 2. Zero em-dashes & zero banned fonts
  const checkedFiles = [
    "site/index.html",
    "site/style.css",
    "site/app.js",
    "data/styles.js",
    "data/history.js",
    "data/formatters.js",
    "src/worker.js"
  ];
  for (const relPath of checkedFiles) {
    const content = await fs.readFile(path.join(ROOT, relPath), "utf8");
    const emCount = (content.match(/\u2014/g) || []).length;
    assert.equal(emCount, 0, `${relPath} contains ${emCount} em-dashes`);
  }

  const indexHtml = await fs.readFile(path.join(ROOT, "site/index.html"), "utf8");
  const styleCss = await fs.readFile(path.join(ROOT, "site/style.css"), "utf8");
  assert.ok(!/Instrument\s+Serif/i.test(indexHtml), "Instrument Serif banned in index.html");
  assert.ok(!/family=Caveat/i.test(indexHtml), "Caveat banned in index.html");
  assert.ok(!/font-family:[^;]*Caveat/i.test(styleCss), "Caveat banned in style.css");

  // 3. FFmpeg bash syntax verification
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "vlog-bash-"));
  try {
    for (const id of ["V-01", "V-14", "V-25"]) {
      const styleItem = findStyle(id);
      const script = renderFfmpegScript(styleItem);
      const scriptPath = path.join(tmpDir, `${id}.sh`);
      await fs.writeFile(scriptPath, script, "utf8");
      execFileSync("bash", ["-n", scriptPath]);
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }

  // 4. FCPXML, ASS, SRT cutlist, Audit, Remix URL round-trip
  const v01 = findStyle("V-01");
  const v14 = findStyle("V-14");
  const fcpxml = renderFcpxml(v01, { topic: "NYC Test", target_duration_seconds: 120 });
  assert.ok(fcpxml.includes('<fcpxml version="1.10">') && fcpxml.includes("<chapter-marker"));
  const ass = renderAssCaptions(v14, { topic: "Candid Test" });
  assert.ok(ass.includes("[Script Info]") && ass.includes("[V4+ Styles]") && ass.includes("[Events]") && ass.includes("PlayResY: 1920"));

  const sampleSrt = `1\n00:00:00,000 --> 00:00:03,000\nOpening hook line.\n\n2\n00:00:04,800 --> 00:00:08,000\nNext story beat after pause.\n`;
  const cutlist = parseTranscriptToCutlist(v01, sampleSrt, 120);
  assert.equal(cutlist.format_detected, "srt");
  assert.equal(cutlist.keep_segments.length, 2);
  assert.ok(cutlist.cut_pauses.length >= 1, "Expected detected silence pause >250ms");

  const auditPass = auditEditAgainstStyle(v14, { asl_sec: 9.5, lufs: -14.6, duration_sec: 28, aspect: "9:16", has_music: false });
  assert.equal(auditPass.verdict, "PASS");
  const auditFail = auditEditAgainstStyle(v14, { asl_sec: 1.5, lufs: -9, has_music: true });
  assert.equal(auditFail.verdict, "NEEDS_FIX");

  const weighted = remixStyle(v01, { blend_with_id: "V-14", blend_weight: 25, fps: 30 });
  assert.equal(weighted.format.fps, 30);
  assert.ok(weighted.cut_rules.avg_shot_length_sec < 5 && weighted.cut_rules.avg_shot_length_sec > 2.6);
  const encoded = encodeRemixParams({ base_id: "V-01", blend_with_id: "V-14", blend_weight: 25, fps: 30 });
  const decoded = decodeRemixParams(encoded);
  assert.equal(decoded.base_id, "V-01");
  assert.equal(decoded.blend_weight, 25);

  // 5. Worker HTTP endpoints & security/cache headers
  const healthRes = await worker.fetch(new Request("https://vlog.dreytools.com/health"), fakeEnv);
  assert.equal(healthRes.status, 200);
  assert.equal(healthRes.headers.get("X-Content-Type-Options"), "nosniff");
  const healthData = await healthRes.json();
  assert.equal(healthData.mcp_tools, 12);

  const ssrRes = await worker.fetch(new Request("https://vlog.dreytools.com/styles/V-01"), fakeEnv);
  assert.equal(ssrRes.status, 200);
  assert.ok(ssrRes.headers.get("Cache-Control")?.includes("max-age=300"));
  const ssrHtml = await ssrRes.text();
  assert.ok(ssrHtml.includes("application/ld+json") && ssrHtml.includes("VideoObject"));

  const fcpxmlRes = await worker.fetch(new Request("https://vlog.dreytools.com/fcpxml/V-01.fcpxml"), fakeEnv);
  assert.equal(fcpxmlRes.status, 200);
  assert.ok(fcpxmlRes.headers.get("Content-Type")?.includes("xml"));

  const assRes = await worker.fetch(new Request("https://vlog.dreytools.com/captions/V-14.ass"), fakeEnv);
  assert.equal(assRes.status, 200);

  const cutlistRes = await worker.fetch(new Request("https://vlog.dreytools.com/api/cutlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ style_id: "V-01", transcript: sampleSrt })
  }), fakeEnv);
  assert.equal(cutlistRes.status, 200);

  const auditRes = await worker.fetch(new Request("https://vlog.dreytools.com/api/audit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ style_id: "V-14", asl_sec: 9.5, lufs: -14.6 })
  }), fakeEnv);
  assert.equal(auditRes.status, 200);

  const remixGetRes = await worker.fetch(new Request("https://vlog.dreytools.com/api/remix?base_id=V-01&blend_with_id=V-14&blend_weight=30&target_lufs=-15&a_roll_pct=50&b_roll_pct=40&screen_or_graphic_pct=10"), fakeEnv);
  assert.equal(remixGetRes.status, 200);
  const remixGetJson = await remixGetRes.json();
  assert.equal(remixGetJson.audio_rules.target_lufs, -15);

  // 6. MCP v2 tests
  const sseRes = await worker.fetch(new Request("https://vlog.dreytools.com/mcp", {
    method: "GET",
    headers: { Accept: "text/event-stream" }
  }), fakeEnv);
  assert.equal(sseRes.status, 405);

  const toolsRes = await worker.fetch(new Request("https://vlog.dreytools.com/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" })
  }), fakeEnv);
  const toolsJson = await toolsRes.json();
  assert.equal(toolsJson.result.tools.length, 12);
  assert.equal(toolsJson.result.tools[0].annotations.readOnlyHint, true);

  const tplRes = await worker.fetch(new Request("https://vlog.dreytools.com/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "resources/templates/list" })
  }), fakeEnv);
  const tplJson = await tplRes.json();
  assert.equal(tplJson.result.resourceTemplates.length, 6);

  const badBlendRes = await worker.fetch(new Request("https://vlog.dreytools.com/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "remix_vlog_style", arguments: { base_id: "V-01", blend_with_id: "V-999" } }
    })
  }), fakeEnv);
  const badBlendJson = await badBlendRes.json();
  assert.equal(badBlendJson.result.isError, true);

  const badPromptRes = await worker.fetch(new Request("https://vlog.dreytools.com/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 4,
      method: "prompts/get",
      params: { name: "plan_vlog_shoot", arguments: { style_id: "INVALID" } }
    })
  }), fakeEnv);
  const badPromptJson = await badPromptRes.json();
  assert.equal(badPromptJson.error.code, -32602);

  const readFcpxmlRes = await worker.fetch(new Request("https://vlog.dreytools.com/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 5,
      method: "resources/read",
      params: { uri: "vlog://fcpxml/V-01" }
    })
  }), fakeEnv);
  const readFcpxmlJson = await readFcpxmlRes.json();
  assert.ok(readFcpxmlJson.result.contents[0].text.includes("<fcpxml"));

  console.log(`ALL VERIFICATION CHECKS PASSED (${STYLES.length} styles, ${CREATOR_DIRECTORY.length} creators, 12 MCP tools, 0 em-dashes, bash -n clean, NLE exports + SSR verified)`);
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
