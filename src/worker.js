import { FAMILIES, STYLES } from "../data/styles.js";
import { VLOG_ERAS, CREATOR_DIRECTORY } from "../data/history.js";
import {
  SITE_URL,
  REPO_URL,
  ORG_NAME,
  findStyle,
  getFamilyName,
  getEraLabel,
  filterStyles,
  filterCreatorsAndHistory,
  recommendStyles,
  remixStyle,
  compareStyles,
  formatDuration,
  buildScaledPlan,
  renderEditTemplatePrompt,
  renderFfmpegScript,
  renderFcpxml,
  renderAssCaptions,
  renderCapcutPalmierGuide,
  renderAgentSkillMarkdown,
  renderCmxEdl,
  parseTranscriptToCutlist,
  auditEditAgainstStyle,
  renderStyleMarkdown,
  renderHistoryMarkdown,
  renderLlmsTxt,
  renderLlmsFullTxt
} from "../data/formatters.js";

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains"
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS, DELETE",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Last-Event-ID, MCP-Protocol-Version",
  "Access-Control-Expose-Headers": "Mcp-Session-Id"
};

const READONLY_ANNOTATIONS = {
  readOnlyHint: true,
  idempotentHint: true,
  openWorldHint: false
};

const CACHE_PUBLIC = "public, max-age=300, stale-while-revalidate=3600";

function withHeaders(extra = {}, cacheable = false) {
  return {
    ...SECURITY_HEADERS,
    ...CORS_HEADERS,
    ...(cacheable ? { "Cache-Control": CACHE_PUBLIC } : {}),
    ...extra
  };
}

function jsonResponse(payload, status = 200, cacheable = false) {
  return new Response(JSON.stringify(payload, null, 2), {
    status,
    headers: withHeaders({ "Content-Type": "application/json; charset=utf-8" }, cacheable)
  });
}

function textResponse(body, contentType = "text/plain; charset=utf-8", status = 200, cacheable = false) {
  return new Response(body, {
    status,
    headers: withHeaders({ "Content-Type": contentType }, cacheable)
  });
}

function htmlEscape(input) {
  return String(input || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderStyleHtmlPage(style) {
  const thumb = style.reference_video?.thumbnail_url || "";
  const refUrl = style.reference_video?.url || style.creators.youtube_url;
  const swatches = (style.color_palette || [])
    .map((sw) => `<div style="display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid #26262c;border-radius:8px;background:#141416"><span style="width:20px;height:20px;border-radius:4px;background:${htmlEscape(sw.hex)};border:1px solid rgba(255,255,255,0.2)"></span><span>${htmlEscape(sw.name)} <code>${htmlEscape(sw.hex)}</code></span></div>`)
    .join("");
  const beatsHtml = style.beats
    .map((beat) => `<li><strong>${htmlEscape(beat.label)}</strong> (${beat.pct_start}% to ${beat.pct_end}%): ${htmlEscape(beat.goal)} <em>Cut:</em> ${htmlEscape(beat.cut_rule)}</li>`)
    .join("");
  const reelsHtml = (style.reel_creators || [])
    .map((rc) => `<li>${htmlEscape(rc.name)} (${htmlEscape(rc.handle)} on ${htmlEscape(rc.platform)})</li>`)
    .join("");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        "name": `How to edit a ${style.name} vlog (${style.id})`,
        "description": style.tagline,
        "step": style.ai_steps.map((item) => ({
          "@type": "HowToStep",
          "position": item.step,
          "name": item.title,
          "text": item.instruction
        }))
      },
      {
        "@type": "VideoObject",
        "name": style.reference_video?.title || `${style.creators.primary} reference`,
        "description": style.reference_video?.study_note || style.tagline,
        "thumbnailUrl": thumb,
        "uploadDate": "2024-01-01",
        "contentUrl": refUrl,
        "embedUrl": style.reference_video?.youtube_id
          ? `https://www.youtube-nocookie.com/embed/${style.reference_video.youtube_id}`
          : undefined
      }
    ]
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${htmlEscape(style.id)}: ${htmlEscape(style.name)} | Vlog Studio by ${ORG_NAME}</title>
  <meta name="description" content="${htmlEscape(style.tagline)}" />
  <link rel="canonical" href="${SITE_URL}/styles/${htmlEscape(style.id)}" />
  <meta property="og:title" content="${htmlEscape(style.id)}: ${htmlEscape(style.name)}" />
  <meta property="og:description" content="${htmlEscape(style.tagline)}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${SITE_URL}/styles/${htmlEscape(style.id)}" />
  ${thumb ? `<meta property="og:image" content="${htmlEscape(thumb)}" />` : ""}
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>
    body{margin:0;background:#0b0b0c;color:#f3f3f1;font-family:system-ui,-apple-system,sans-serif;line-height:1.55}
    main{max-width:960px;margin:0 auto;padding:32px 24px 64px}
    a{color:#c8f169;text-decoration:none}
    a:hover{text-decoration:underline}
    .meta{color:#9a9aa3;font-size:14px;display:flex;gap:16px;flex-wrap:wrap;margin:12px 0 24px}
    img.hero{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;border:1px solid #26262c;display:block}
    .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:24px 0}
    .card{padding:16px;border:1px solid #26262c;border-radius:12px;background:#141416}
    .btn{display:inline-block;padding:12px 20px;border-radius:999px;background:#c8f169;color:#0b0b0c;font-weight:700;margin-right:12px}
    code{font-family:ui-monospace,monospace;font-size:13px;color:#c8f169}
    h1{font-size:clamp(28px,5vw,44px);margin:8px 0;line-height:1.1}
    h2{margin-top:32px;font-size:22px}
    li{margin:8px 0}
  </style>
</head>
<body>
  <main>
    <p><a href="/">&larr; Back to Vlog Studio</a></p>
    <p style="color:#c8f169;font-family:ui-monospace,monospace;font-size:14px">${htmlEscape(style.id)} | ${htmlEscape(getFamilyName(style.family))}</p>
    <h1>${htmlEscape(style.name)}</h1>
    <p style="font-size:18px;color:#d4d4d8">${htmlEscape(style.tagline)}</p>
    <div class="meta">
      <span>Creator: <strong>${htmlEscape(style.creators.primary)}</strong></span>
      <span>Aspect: ${htmlEscape(style.format.aspect)} at ${style.format.fps}fps</span>
      <span>ASL: ${style.cut_rules.avg_shot_length_sec}s (${style.cut_rules.cuts_per_min} cuts/min)</span>
      <span>Loudness: ${style.audio_rules.target_lufs} LUFS</span>
      <span>AI Score: ${style.ai_editability.score}/10</span>
    </div>
    ${thumb ? `<a href="${htmlEscape(refUrl)}" target="_blank" rel="noopener"><img class="hero" src="${htmlEscape(thumb)}" alt="${htmlEscape(style.creators.primary)} ${htmlEscape(style.reference_video?.title || "")}" /></a>` : ""}
    <p style="margin:24px 0">
      <a class="btn" href="/#${htmlEscape(style.id)}">Open in Interactive Studio</a>
      <a href="${htmlEscape(refUrl)}" target="_blank" rel="noopener">Watch Reference Video &rarr;</a>
    </p>
    <h2>Color Palette</h2>
    <div style="display:flex;gap:12px;flex-wrap:wrap">${swatches}</div>
    <p style="color:#9a9aa3;margin-top:12px">LUT: ${htmlEscape(style.lut_recipe?.reference_lut || "")} | Temp ${htmlEscape(style.lut_recipe?.temp_shift || "0K")} | Contrast ${htmlEscape(style.lut_recipe?.contrast || "0")} | Grain ${style.lut_recipe?.grain_pct ?? 0}%</p>
    <h2>Beat Timeline</h2>
    <ol>${beatsHtml}</ol>
    <h2>Reel & Short-Form Creators</h2>
    <ul>${reelsHtml}</ul>
    <h2>Downloads & AI Agent Exports</h2>
    <div class="grid">
      <a class="card" href="/styles/${htmlEscape(style.id)}.json">Style JSON</a>
      <a class="card" href="/styles/${htmlEscape(style.id)}.md">Style Markdown</a>
      <a class="card" href="/templates/${htmlEscape(style.id)}.txt">AI Edit Prompt</a>
      <a class="card" href="/skills/${htmlEscape(style.id)}.md">Agent SKILL.md</a>
      <a class="card" href="/fcpxml/${htmlEscape(style.id)}.fcpxml">FCPXML Markers</a>
      <a class="card" href="/captions/${htmlEscape(style.id)}.ass">.ASS Captions</a>
      <a class="card" href="/edl/${htmlEscape(style.id)}.edl">CMX 3600 EDL</a>
      <a class="card" href="/scripts/${htmlEscape(style.id)}.sh">FFmpeg Script (.sh)</a>
    </div>
  </main>
</body>
</html>`;
}

const MCP_TOOLS = [
  {
    name: "list_vlog_styles",
    description: "List and filter all 28 vlog styles by family, aspect ratio, platform (YouTube, Reels, TikTok), pacing, effort, AI level, creator, era, or keyword.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      properties: {
        family: { type: "string", enum: ["all", ...FAMILIES.map((item) => item.id)] },
        aspect: { type: "string", enum: ["all", "16:9", "9:16", "both"] },
        platform: { type: "string", description: "Filter by YouTube, Reels, TikTok, or Shorts" },
        pacing: { type: "string", enum: ["all", "fast", "medium", "slow"] },
        effort: { type: "string", enum: ["all", "minimal", "light", "planned"] },
        ai_level: { type: "string", enum: ["all", "high", "assisted", "human-led"] },
        creator: { type: "string", description: "Creator name or handle (e.g. Casey, Devin Jatho, Alix Earle, Ryan Magin)" },
        era: { type: "string", enum: ["all", ...VLOG_ERAS.map((item) => item.id)] },
        query: { type: "string" }
      }
    }
  },
  {
    name: "get_vlog_style",
    description: "Get the complete spec for a single vlog style including verified reference video URL/thumbnail, Reel creators, color palette hexes, LUT recipe, caption spec, beat sheet, and NLE workflows.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      required: ["id"],
      properties: {
        id: { type: "string", description: "Style ID (V-01 to V-28) or slug" }
      }
    }
  },
  {
    name: "recommend_vlog_style",
    description: "Recommend the top 5 matching vlog styles based on goal, duration, aspect ratio, gear, energy, and AI automation priority.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      properties: {
        goal: { type: "string" },
        duration_seconds: { type: "number" },
        aspect: { type: "string", enum: ["any", "16:9", "9:16", "both"] },
        gear: { type: "string", enum: ["phone", "creator", "cinema"] },
        energy: { type: "string", enum: ["any", "fast", "medium", "slow"] },
        ai_automation_priority: { type: "boolean", default: true }
      }
    }
  },
  {
    name: "get_edit_template",
    description: "Return a copy-paste AI editing prompt formatted for CapCut, Palmier, Resolve, Agentic Cuts, FFmpeg, or generic agents.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      required: ["style_id"],
      properties: {
        style_id: { type: "string" },
        topic: { type: "string" },
        target_duration_seconds: { type: "number" },
        notes: { type: "string" },
        tool_target: { type: "string", enum: ["generic", "capcut", "palmier", "resolve", "agentic-cuts", "ffmpeg"] }
      }
    }
  },
  {
    name: "generate_vlog_plan",
    description: "Scale any style's beat timeline, shot mix, shoot checklist, and edit template to a target duration, topic, tool target, and optional transcript notes.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      required: ["style_id", "topic"],
      properties: {
        style_id: { type: "string" },
        topic: { type: "string" },
        target_duration_seconds: { type: "number" },
        notes: { type: "string" },
        tool_target: { type: "string", enum: ["generic", "capcut", "palmier", "resolve", "agentic-cuts", "ffmpeg"] }
      }
    }
  },
  {
    name: "remix_vlog_style",
    description: "Blend two styles with custom weight (0 to 100%) and override ASL, silence trim, FPS, runtime, LUFS, shot mix, music mode, caption mode, or color grade.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      required: ["base_id"],
      properties: {
        base_id: { type: "string" },
        blend_with_id: { type: "string" },
        blend_weight: { type: "number", minimum: 0, maximum: 100 },
        name: { type: "string" },
        aspect: { type: "string", enum: ["16:9", "9:16", "both"] },
        fps: { type: "number" },
        ideal_runtime: { type: "number" },
        avg_shot_length_sec: { type: "number" },
        silence_trim_ms: { type: "number" },
        target_lufs: { type: "number" },
        a_roll_pct: { type: "number" },
        b_roll_pct: { type: "number" },
        screen_or_graphic_pct: { type: "number" },
        music_mode: { type: "string", enum: ["default", "none", "subtle", "beat-driven"] },
        caption_mode: { type: "string", enum: ["default", "none", "locked-box", "hook-only-6s", "word-pop", "three-word"] },
        color_grade: { type: "string" },
        creator_note: { type: "string" }
      }
    }
  },
  {
    name: "compare_vlog_styles",
    description: "Compare 2 to 5 vlog styles side by side across pacing, loudness, shot mix, captions, color palette, and AI editability.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      required: ["ids"],
      properties: {
        ids: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 5 }
      }
    }
  },
  {
    name: "list_creators_and_history",
    description: "Browse the 6 vlog eras (2005 to 2026) and 28 verified YouTube, Reels/TikTok, and filmmaker creators with video thumbnails and handles.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      properties: {
        focus: { type: "string", enum: ["all", "youtube", "reels", "filmmaker"] },
        era: { type: "string", enum: ["all", ...VLOG_ERAS.map((item) => item.id)] },
        query: { type: "string" }
      }
    }
  },
  {
    name: "export_vlog_asset",
    description: "Export a style as markdown, skill-md, ffmpeg-sh, cmx-edl, fcpxml, ass-captions, capcut-guide, or template.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      required: ["style_id", "format"],
      properties: {
        style_id: { type: "string" },
        format: {
          type: "string",
          enum: ["markdown", "skill-md", "ffmpeg-sh", "cmx-edl", "fcpxml", "ass-captions", "capcut-guide", "template"]
        },
        topic: { type: "string" },
        target_duration_seconds: { type: "number" }
      }
    }
  },
  {
    name: "parse_transcript_to_cutlist",
    description: "Parse an SRT, VTT, or plain-text transcript into beat-mapped segments, silence cuts, and B-roll insert timestamps for a style.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      required: ["style_id", "transcript"],
      properties: {
        style_id: { type: "string" },
        transcript: { type: "string", description: "Raw SRT, VTT, or line-separated transcript text" },
        target_duration_seconds: { type: "number" }
      }
    }
  },
  {
    name: "export_nle_package",
    description: "Generate a ready-to-import NLE deliverable (fcpxml, ass-captions, cmx-edl, ffmpeg-sh, or capcut-guide) with color palette and LUT sliders.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      required: ["style_id", "format"],
      properties: {
        style_id: { type: "string" },
        format: { type: "string", enum: ["fcpxml", "ass-captions", "cmx-edl", "ffmpeg-sh", "capcut-guide"] },
        topic: { type: "string" },
        target_duration_seconds: { type: "number" }
      }
    }
  },
  {
    name: "audit_edit_against_style",
    description: "QC-grade an edit's measured metrics (ASL, LUFS, duration, aspect, caption density, music presence) against a target vlog style spec.",
    annotations: READONLY_ANNOTATIONS,
    inputSchema: {
      type: "object",
      required: ["style_id"],
      properties: {
        style_id: { type: "string" },
        asl_sec: { type: "number" },
        lufs: { type: "number" },
        duration_sec: { type: "number" },
        aspect: { type: "string" },
        caption_words_per_line: { type: "number" },
        has_music: { type: "boolean" }
      }
    }
  }
];

const MCP_PROMPTS = [
  {
    name: "plan_vlog_shoot",
    description: "Generate a pre-shoot plan and shot checklist for a chosen vlog style.",
    arguments: [
      { name: "style_id", description: "Style ID (e.g. V-01, V-14, V-25)", required: true },
      { name: "topic", description: "Episode topic", required: true }
    ]
  },
  {
    name: "edit_my_footage",
    description: "Produce an executable editing instruction brief for an AI video editor.",
    arguments: [
      { name: "style_id", description: "Style ID", required: true },
      { name: "duration_seconds", description: "Target runtime in seconds", required: false }
    ]
  },
  {
    name: "build_reels_cut",
    description: "Draft a 9:16 vertical Reels/TikTok plan with safe-zone captions and hook timing.",
    arguments: [
      { name: "style_id", description: "Short-form style ID (V-13, V-14, V-15, V-24, V-25)", required: true },
      { name: "topic", description: "Reel topic", required: true }
    ]
  }
];

const RESOURCE_TEMPLATES = [
  { uriTemplate: "vlog://style/{id}", name: "Vlog Style JSON", mimeType: "application/json" },
  { uriTemplate: "vlog://skill/{id}", name: "Agent SKILL.md", mimeType: "text/markdown" },
  { uriTemplate: "vlog://fcpxml/{id}", name: "FCPXML Beat Markers", mimeType: "application/xml" },
  { uriTemplate: "vlog://captions/{id}", name: "Styled .ASS Captions", mimeType: "text/plain" },
  { uriTemplate: "vlog://edl/{id}", name: "CMX 3600 EDL", mimeType: "text/plain" },
  { uriTemplate: "vlog://script/{id}", name: "Synced FFmpeg Script", mimeType: "text/x-shellscript" }
];

function toolResult(textOrObj, isError = false) {
  const text = typeof textOrObj === "string" ? textOrObj : JSON.stringify(textOrObj, null, 2);
  return {
    content: [{ type: "text", text }],
    ...(isError ? { isError: true } : {})
  };
}

function handleToolCall(name, args = {}) {
  switch (name) {
    case "list_vlog_styles": {
      const matched = filterStyles(args);
      return toolResult({
        count: matched.length,
        styles: matched.map((styleItem) => ({
          id: styleItem.id,
          name: styleItem.name,
          family: getFamilyName(styleItem.family),
          creator: styleItem.creators.primary,
          platforms: styleItem.platform_tags,
          reel_creators: styleItem.reel_creators,
          thumbnail_url: styleItem.reference_video?.thumbnail_url,
          reference_url: styleItem.reference_video?.url,
          aspect: styleItem.format.aspect,
          ideal_duration: formatDuration(styleItem.format.runtime_sec.ideal),
          avg_shot_length_sec: styleItem.cut_rules.avg_shot_length_sec,
          target_lufs: styleItem.audio_rules.target_lufs,
          ai_score: styleItem.ai_editability.score
        }))
      });
    }
    case "get_vlog_style": {
      const style = findStyle(args.id);
      if (!style) return toolResult({ error: `Unknown style id: ${args.id}` }, true);
      return toolResult(style);
    }
    case "recommend_vlog_style": {
      return toolResult({ recommendations: recommendStyles(args) });
    }
    case "get_edit_template": {
      const style = findStyle(args.style_id);
      if (!style) return toolResult({ error: `Unknown style id: ${args.style_id}` }, true);
      return toolResult(renderEditTemplatePrompt(style, args));
    }
    case "generate_vlog_plan": {
      const style = findStyle(args.style_id);
      if (!style) return toolResult({ error: `Unknown style id: ${args.style_id}` }, true);
      return toolResult(buildScaledPlan(style, args));
    }
    case "remix_vlog_style": {
      const baseStyle = findStyle(args.base_id);
      if (!baseStyle) return toolResult({ error: `Unknown base_id: ${args.base_id}` }, true);
      if (args.blend_with_id && !findStyle(args.blend_with_id)) {
        return toolResult({ error: `Unknown blend_with_id: ${args.blend_with_id}` }, true);
      }
      return toolResult(remixStyle(baseStyle, args));
    }
    case "compare_vlog_styles": {
      const ids = Array.isArray(args.ids) ? args.ids : [];
      const found = ids.map((itemId) => findStyle(itemId)).filter(Boolean);
      if (found.length < 2) {
        return toolResult({ error: "Provide at least 2 valid style IDs to compare." }, true);
      }
      return toolResult(compareStyles(found));
    }
    case "list_creators_and_history": {
      return toolResult(filterCreatorsAndHistory(args));
    }
    case "export_vlog_asset":
    case "export_nle_package": {
      const style = findStyle(args.style_id);
      if (!style) return toolResult({ error: `Unknown style id: ${args.style_id}` }, true);
      switch (args.format) {
        case "markdown": return toolResult(renderStyleMarkdown(style));
        case "skill-md": return toolResult(renderAgentSkillMarkdown(style));
        case "ffmpeg-sh": return toolResult(renderFfmpegScript(style));
        case "cmx-edl": return toolResult(renderCmxEdl(style, args));
        case "fcpxml": return toolResult(renderFcpxml(style, args));
        case "ass-captions": return toolResult(renderAssCaptions(style, args));
        case "capcut-guide": return toolResult(renderCapcutPalmierGuide(style));
        case "template": return toolResult(renderEditTemplatePrompt(style, args));
        default: return toolResult({ error: `Unsupported format: ${args.format}` }, true);
      }
    }
    case "parse_transcript_to_cutlist": {
      const style = findStyle(args.style_id);
      if (!style) return toolResult({ error: `Unknown style id: ${args.style_id}` }, true);
      return toolResult(parseTranscriptToCutlist(style, args.transcript, args.target_duration_seconds));
    }
    case "audit_edit_against_style": {
      const style = findStyle(args.style_id);
      if (!style) return toolResult({ error: `Unknown style id: ${args.style_id}` }, true);
      return toolResult(auditEditAgainstStyle(style, args));
    }
    default:
      return toolResult({ error: `Unknown tool: ${name}` }, true);
  }
}

function handleJsonRpc(message) {
  const { id = null, method, params = {} } = message || {};
  const respond = (result) => ({ jsonrpc: "2.0", id, result });
  const rpcError = (code, errMsg) => ({ jsonrpc: "2.0", id, error: { code, message: errMsg } });

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return null;
  }

  switch (method) {
    case "initialize":
      return respond({
        protocolVersion: params.protocolVersion || "2025-06-18",
        capabilities: {
          tools: { listChanged: false },
          resources: { listChanged: false, subscribe: false },
          prompts: { listChanged: false }
        },
        serverInfo: {
          name: "vlog-studio-mcp",
          title: "Vlog Studio MCP by Viral Editz",
          version: "2.0.0"
        },
        instructions: "Public library of 28 vlog styles and 28 verified YouTube/Reels creators. Use list_vlog_styles, get_vlog_style, remix_vlog_style, parse_transcript_to_cutlist, export_nle_package, and audit_edit_against_style."
      });
    case "ping":
      return respond({});
    case "tools/list":
      return respond({ tools: MCP_TOOLS });
    case "tools/call":
      return respond(handleToolCall(params.name, params.arguments || {}));
    case "resources/templates/list":
      return respond({ resourceTemplates: RESOURCE_TEMPLATES });
    case "resources/list": {
      const resources = [
        { uri: "vlog://catalog/llms.txt", name: "llms.txt", mimeType: "text/plain" },
        { uri: "vlog://catalog/history.md", name: "Vlog History & Creators", mimeType: "text/markdown" },
        { uri: "vlog://catalog/styles.json", name: "Full Styles JSON", mimeType: "application/json" },
        ...STYLES.flatMap((styleItem) => [
          { uri: `vlog://style/${styleItem.id}`, name: `${styleItem.id} ${styleItem.name} (JSON)`, mimeType: "application/json" },
          { uri: `vlog://skill/${styleItem.id}`, name: `${styleItem.id} SKILL.md`, mimeType: "text/markdown" }
        ])
      ];
      return respond({ resources });
    }
    case "resources/read": {
      const uri = String(params.uri || "");
      if (uri === "vlog://catalog/llms.txt") return respond({ contents: [{ uri, mimeType: "text/plain", text: renderLlmsTxt() }] });
      if (uri === "vlog://catalog/history.md") return respond({ contents: [{ uri, mimeType: "text/markdown", text: renderHistoryMarkdown() }] });
      if (uri === "vlog://catalog/styles.json") return respond({ contents: [{ uri, mimeType: "application/json", text: JSON.stringify({ families: FAMILIES, eras: VLOG_ERAS, creators: CREATOR_DIRECTORY, styles: STYLES }) }] });

      const match = uri.match(/^vlog:\/\/(style|skill|fcpxml|captions|edl|script)\/([A-Za-z0-9-]+)$/);
      if (!match) return rpcError(-32002, `Resource not found: ${uri}`);
      const [, kind, targetId] = match;
      const style = findStyle(targetId);
      if (!style) return rpcError(-32002, `Unknown style resource: ${uri}`);
      if (kind === "style") return respond({ contents: [{ uri, mimeType: "application/json", text: JSON.stringify(style, null, 2) }] });
      if (kind === "skill") return respond({ contents: [{ uri, mimeType: "text/markdown", text: renderAgentSkillMarkdown(style) }] });
      if (kind === "fcpxml") return respond({ contents: [{ uri, mimeType: "application/xml", text: renderFcpxml(style) }] });
      if (kind === "captions") return respond({ contents: [{ uri, mimeType: "text/plain", text: renderAssCaptions(style) }] });
      if (kind === "edl") return respond({ contents: [{ uri, mimeType: "text/plain", text: renderCmxEdl(style) }] });
      if (kind === "script") return respond({ contents: [{ uri, mimeType: "text/x-shellscript", text: renderFfmpegScript(style) }] });
      return rpcError(-32002, `Resource not found: ${uri}`);
    }
    case "prompts/list":
      return respond({ prompts: MCP_PROMPTS });
    case "prompts/get": {
      const promptName = params.name;
      const promptArgs = params.arguments || {};
      const style = findStyle(promptArgs.style_id);
      if (!style) {
        return rpcError(-32602, `Invalid or missing style_id: ${promptArgs.style_id || "(empty)"}`);
      }
      if (promptName === "plan_vlog_shoot") {
        const plan = buildScaledPlan(style, { topic: promptArgs.topic || "Untitled Vlog" });
        return respond({
          description: `Pre-shoot plan for ${style.id} ${style.name}`,
          messages: [{ role: "user", content: { type: "text", text: JSON.stringify(plan, null, 2) } }]
        });
      }
      if (promptName === "edit_my_footage") {
        return respond({
          description: `Edit brief for ${style.id} ${style.name}`,
          messages: [{ role: "user", content: { type: "text", text: renderEditTemplatePrompt(style, { target_duration_seconds: Number(promptArgs.duration_seconds) || undefined }) } }]
        });
      }
      if (promptName === "build_reels_cut") {
        return respond({
          description: `9:16 Reels brief for ${style.id} ${style.name}`,
          messages: [{ role: "user", content: { type: "text", text: renderEditTemplatePrompt(style, { topic: promptArgs.topic || "Vertical Reel", tool_target: "capcut" }) } }]
        });
      }
      return rpcError(-32602, `Unknown prompt: ${promptName}`);
    }
    default:
      return rpcError(-32601, `Method not found: ${method}`);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname, searchParams } = url;

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: withHeaders() });
    }

    if (pathname === "/health") {
      return jsonResponse({
        ok: true,
        service: "vlog-library",
        version: "2.0.0",
        org: ORG_NAME,
        styles: STYLES.length,
        creators: CREATOR_DIRECTORY.length,
        mcp_tools: MCP_TOOLS.length
      });
    }

    if (pathname === "/llms.txt") {
      return textResponse(renderLlmsTxt(), "text/plain; charset=utf-8", 200, true);
    }
    if (pathname === "/llms-full.txt") {
      return textResponse(renderLlmsFullTxt(), "text/plain; charset=utf-8", 200, true);
    }
    if (pathname === "/history.md") {
      return textResponse(renderHistoryMarkdown(), "text/markdown; charset=utf-8", 200, true);
    }
    if (pathname === "/styles.json") {
      const filters = Object.fromEntries(searchParams.entries());
      const matched = Object.keys(filters).length ? filterStyles(filters) : STYLES;
      return jsonResponse({
        site: SITE_URL,
        org: ORG_NAME,
        repo: REPO_URL,
        count: matched.length,
        families: FAMILIES,
        eras: VLOG_ERAS,
        creators: CREATOR_DIRECTORY,
        styles: matched
      }, 200, true);
    }
    if (pathname === "/creators.json") {
      const focus = searchParams.get("focus") || "all";
      const era = searchParams.get("era") || "all";
      const query = searchParams.get("query") || "";
      return jsonResponse(filterCreatorsAndHistory({ focus, era, query }), 200, true);
    }

    // Legacy short redirect /v/:id -> /styles/:id
    if (pathname.startsWith("/v/")) {
      const style = findStyle(pathname.slice(3));
      if (style) {
        return new Response(null, {
          status: 302,
          headers: withHeaders({ Location: `/styles/${style.id}` })
        });
      }
      return jsonResponse({ error: "Style not found" }, 404);
    }

    // SSR Style Detail Page for SEO / AI Crawlers: /styles/V-01
    const stylePageMatch = pathname.match(/^\/styles\/([A-Za-z0-9-]+)$/);
    if (stylePageMatch) {
      const style = findStyle(stylePageMatch[1]);
      if (!style) return jsonResponse({ error: "Style not found" }, 404);
      return textResponse(renderStyleHtmlPage(style), "text/html; charset=utf-8", 200, true);
    }

    const jsonMatch = pathname.match(/^\/styles\/([A-Za-z0-9-]+)\.json$/);
    if (jsonMatch) {
      const style = findStyle(jsonMatch[1]);
      if (!style) return jsonResponse({ error: "Style not found" }, 404);
      return jsonResponse(style, 200, true);
    }

    const mdMatch = pathname.match(/^\/styles\/([A-Za-z0-9-]+)\.md$/);
    if (mdMatch) {
      const style = findStyle(mdMatch[1]);
      if (!style) return jsonResponse({ error: "Style not found" }, 404);
      return textResponse(renderStyleMarkdown(style), "text/markdown; charset=utf-8", 200, true);
    }

    const tplMatch = pathname.match(/^\/templates\/([A-Za-z0-9-]+)\.txt$/);
    if (tplMatch) {
      const style = findStyle(tplMatch[1]);
      if (!style) return jsonResponse({ error: "Style not found" }, 404);
      return textResponse(renderEditTemplatePrompt(style, {
        topic: searchParams.get("topic") || "Untitled Vlog",
        target_duration_seconds: Number(searchParams.get("duration")) || undefined,
        tool_target: searchParams.get("tool") || "generic"
      }), "text/plain; charset=utf-8", 200, true);
    }

    const skillMatch = pathname.match(/^\/skills\/([A-Za-z0-9-]+)\.md$/);
    if (skillMatch) {
      const style = findStyle(skillMatch[1]);
      if (!style) return jsonResponse({ error: "Style not found" }, 404);
      return textResponse(renderAgentSkillMarkdown(style), "text/markdown; charset=utf-8", 200, true);
    }

    const scriptMatch = pathname.match(/^\/scripts\/([A-Za-z0-9-]+)\.sh$/);
    if (scriptMatch) {
      const style = findStyle(scriptMatch[1]);
      if (!style) return jsonResponse({ error: "Style not found" }, 404);
      return textResponse(renderFfmpegScript(style), "text/x-shellscript; charset=utf-8", 200, true);
    }

    const edlMatch = pathname.match(/^\/edl\/([A-Za-z0-9-]+)\.edl$/);
    if (edlMatch) {
      const style = findStyle(edlMatch[1]);
      if (!style) return jsonResponse({ error: "Style not found" }, 404);
      return textResponse(renderCmxEdl(style, {
        topic: searchParams.get("topic") || "Vlog Episode",
        target_duration_seconds: Number(searchParams.get("duration")) || undefined
      }), "text/plain; charset=utf-8", 200, true);
    }

    const fcpxmlMatch = pathname.match(/^\/fcpxml\/([A-Za-z0-9-]+)\.fcpxml$/);
    if (fcpxmlMatch) {
      const style = findStyle(fcpxmlMatch[1]);
      if (!style) return jsonResponse({ error: "Style not found" }, 404);
      return textResponse(renderFcpxml(style, {
        topic: searchParams.get("topic") || "Vlog Episode",
        target_duration_seconds: Number(searchParams.get("duration")) || undefined
      }), "application/xml; charset=utf-8", 200, true);
    }

    const assMatch = pathname.match(/^\/captions\/([A-Za-z0-9-]+)\.ass$/);
    if (assMatch) {
      const style = findStyle(assMatch[1]);
      if (!style) return jsonResponse({ error: "Style not found" }, 404);
      return textResponse(renderAssCaptions(style, {
        topic: searchParams.get("topic") || "Vlog Episode",
        target_duration_seconds: Number(searchParams.get("duration")) || undefined
      }), "text/plain; charset=utf-8", 200, true);
    }

    if (pathname === "/api/recommend") {
      let body = {};
      if (request.method === "POST") {
        body = await request.json().catch(() => ({}));
      } else {
        body = Object.fromEntries(searchParams.entries());
      }
      return jsonResponse({ recommendations: recommendStyles(body) });
    }

    if (pathname === "/api/plan") {
      let body = {};
      if (request.method === "POST") {
        body = await request.json().catch(() => ({}));
      } else {
        body = Object.fromEntries(searchParams.entries());
      }
      const style = findStyle(body.style_id || body.id);
      if (!style) return jsonResponse({ error: "Valid style_id required" }, 400);
      return jsonResponse(buildScaledPlan(style, body));
    }

    if (pathname === "/api/remix") {
      let body = {};
      if (request.method === "POST") {
        body = await request.json().catch(() => ({}));
      } else {
        body = {
          base_id: searchParams.get("base_id"),
          blend_with_id: searchParams.get("blend_with_id") || undefined,
          blend_weight: searchParams.get("blend_weight") || undefined,
          name: searchParams.get("name") || undefined,
          aspect: searchParams.get("aspect") || undefined,
          fps: searchParams.get("fps") || undefined,
          ideal_runtime: searchParams.get("ideal_runtime") || undefined,
          avg_shot_length_sec: searchParams.get("avg_shot_length_sec") || undefined,
          silence_trim_ms: searchParams.get("silence_trim_ms") || undefined,
          target_lufs: searchParams.get("target_lufs") || undefined,
          a_roll_pct: searchParams.get("a_roll_pct") || undefined,
          b_roll_pct: searchParams.get("b_roll_pct") || undefined,
          screen_or_graphic_pct: searchParams.get("screen_or_graphic_pct") || undefined,
          music_mode: searchParams.get("music_mode") || undefined,
          caption_mode: searchParams.get("caption_mode") || undefined,
          color_grade: searchParams.get("color_grade") || undefined,
          creator_note: searchParams.get("creator_note") || undefined
        };
      }
      const baseStyle = findStyle(body.base_id);
      if (!baseStyle) return jsonResponse({ error: "Valid base_id required" }, 400);
      if (body.blend_with_id && !findStyle(body.blend_with_id)) {
        return jsonResponse({ error: `Unknown blend_with_id: ${body.blend_with_id}` }, 400);
      }
      return jsonResponse(remixStyle(baseStyle, body));
    }

    if (pathname === "/api/compare") {
      let ids = [];
      if (request.method === "POST") {
        const body = await request.json().catch(() => ({}));
        ids = Array.isArray(body.ids) ? body.ids : [];
      } else {
        ids = (searchParams.get("ids") || "").split(",").map((item) => item.trim()).filter(Boolean);
      }
      const found = ids.map((itemId) => findStyle(itemId)).filter(Boolean);
      if (found.length < 2) return jsonResponse({ error: "Provide at least 2 valid style IDs" }, 400);
      return jsonResponse(compareStyles(found));
    }

    if (pathname === "/api/cutlist" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const style = findStyle(body.style_id);
      if (!style) return jsonResponse({ error: "Valid style_id required" }, 400);
      return jsonResponse(parseTranscriptToCutlist(style, body.transcript || "", body.target_duration_seconds));
    }

    if (pathname === "/api/audit" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const style = findStyle(body.style_id);
      if (!style) return jsonResponse({ error: "Valid style_id required" }, 400);
      return jsonResponse(auditEditAgainstStyle(style, body));
    }

    if (pathname === "/mcp") {
      if (request.method === "DELETE") {
        return new Response(null, { status: 204, headers: withHeaders() });
      }
      if (request.method === "GET") {
        const accept = request.headers.get("Accept") || "";
        if (accept.includes("text/event-stream") && !accept.includes("application/json")) {
          return new Response("SSE stream not supported on stateless endpoint; POST JSON-RPC 2.0.", {
            status: 405,
            headers: withHeaders({ Allow: "POST, OPTIONS" })
          });
        }
        return jsonResponse({
          server: "vlog-studio-mcp",
          version: "2.0.0",
          transport: "streamable-http",
          endpoint: `${SITE_URL}/mcp`,
          tools: MCP_TOOLS.map((tool) => tool.name),
          prompts: MCP_PROMPTS.map((prompt) => prompt.name),
          resourceTemplates: RESOURCE_TEMPLATES.map((tpl) => tpl.uriTemplate)
        });
      }
      if (request.method === "POST") {
        let payload;
        try {
          payload = await request.json();
        } catch {
          return jsonResponse({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
        }
        if (Array.isArray(payload)) {
          const replies = payload.map(handleJsonRpc).filter(Boolean);
          return replies.length ? jsonResponse(replies) : new Response(null, { status: 202, headers: withHeaders() });
        }
        const reply = handleJsonRpc(payload);
        return reply ? jsonResponse(reply) : new Response(null, { status: 202, headers: withHeaders() });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
