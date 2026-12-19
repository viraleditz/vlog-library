import { FAMILIES, STYLES } from "../data/styles.js";
import { VLOG_ERAS, CREATOR_DIRECTORY } from "../data/history.js";
import {
  SITE_URL,
  REPO_URL,
  ORG_NAME,
  findStyle,
  filterStyles,
  filterCreatorsAndHistory,
  recommendStyles,
  remixStyle,
  compareStyles,
  buildScaledPlan,
  renderEditTemplatePrompt,
  renderFfmpegScript,
  renderAgentSkillMarkdown,
  renderCmxEdl,
  renderStyleMarkdown,
  renderHistoryMarkdown,
  renderLlmsTxt,
  renderLlmsFullTxt,
  getFamilyName,
  formatDuration
} from "../data/formatters.js";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version"
};

const SUPPORTED_MCP_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];

const MCP_TOOLS = [
  {
    name: "list_vlog_styles",
    description:
      "List or filter all 28 creator-backed vlog styles (V-01..V-28) by family, aspect ratio, pacing, gear effort, AI tier, creator name, vlogging era, or keyword.",
    inputSchema: {
      type: "object",
      properties: {
        family: { type: "string", enum: ["all", ...FAMILIES.map((f) => f.id)] },
        aspect: { type: "string", enum: ["all", "16:9", "9:16"] },
        pacing: { type: "string", enum: ["all", "slow", "medium", "fast"] },
        effort: { type: "string", enum: ["all", "solo-phone", "handheld", "planned"] },
        ai_level: { type: "string", enum: ["all", "high", "assisted", "human-led"] },
        era: { type: "string", enum: ["all", ...VLOG_ERAS.map((e) => e.id)] },
        creator: { type: "string", description: "Filter by creator name (e.g. Casey, Emma, Ryan Magin, Van)" },
        query: { type: "string", description: "Free-text search across names, creators, genres, and tools" }
      }
    }
  },
  {
    name: "get_vlog_style",
    description:
      "Get the complete analyzed specification for one vlog style by ID (V-01..V-28) or slug (e.g., founder-build-in-public, ryan-magin-street-interview).",
    inputSchema: {
      type: "object",
      required: ["id"],
      properties: {
        id: { type: "string", description: "Style ID (V-01..V-28) or slug" },
        format: { type: "string", enum: ["json", "markdown"], default: "markdown" }
      }
    }
  },
  {
    name: "recommend_vlog_style",
    description:
      "Recommend the top 3 matching vlog styles given a goal/topic/creator reference, duration, aspect ratio, gear level, energy, and AI automation priority.",
    inputSchema: {
      type: "object",
      properties: {
        goal: { type: "string" },
        duration_seconds: { type: "number" },
        aspect: { type: "string", enum: ["any", "16:9", "9:16"] },
        gear: { type: "string", enum: ["any", "solo-phone", "handheld", "planned"] },
        energy: { type: "string", enum: ["any", "slow", "medium", "fast"] },
        ai_automation_priority: { type: "boolean", default: true }
      }
    }
  },
  {
    name: "generate_vlog_plan",
    description:
      "Generate a timestamped beat sheet, hook formulas, cut/B-roll counts, pre-shoot checklist, scaled JSON spec, and filled AI editing prompt.",
    inputSchema: {
      type: "object",
      required: ["style_id", "topic"],
      properties: {
        style_id: { type: "string" },
        topic: { type: "string" },
        target_duration_seconds: { type: "number" },
        notes: { type: "string" }
      }
    }
  },
  {
    name: "get_ai_edit_template",
    description:
      "Return a deterministic, copy-pasteable AI editing prompt locked to exact cut cadence, silence ms, LUFS, ducking dB, beats, and target editing tool.",
    inputSchema: {
      type: "object",
      required: ["style_id"],
      properties: {
        style_id: { type: "string" },
        topic: { type: "string" },
        target_duration_seconds: { type: "number" },
        transcript_summary: { type: "string" },
        tool_target: {
          type: "string",
          enum: ["generic", "ffmpeg", "agentic-cuts", "descript", "resolve-premiere", "agent-skill-md", "cmx-edl"],
          default: "generic"
        }
      }
    }
  },
  {
    name: "get_executable_assets",
    description:
      "Return a ready-to-run executable artifact for a vlog style: FFmpeg bash script, Agent SKILL.md, CMX 3600 .edl, or hooks & packaging JSON.",
    inputSchema: {
      type: "object",
      required: ["style_id", "asset"],
      properties: {
        style_id: { type: "string" },
        asset: { type: "string", enum: ["ffmpeg-script", "agent-skill-md", "cmx-edl", "hooks-and-packaging"] },
        topic: { type: "string" },
        target_duration_seconds: { type: "number" }
      }
    }
  },
  {
    name: "list_vlog_creators_and_history",
    description:
      "Explore the History of Vlogging (2005–2026) and the famous Vloggers & Filmmakers Directory (Casey Neistat, Emma Chamberlain, Ryan Magin, Van Neistat, Peter McKinnon, Sam Sulek, Ryan Trahan, Gawx, Dan Mace, Johnny Harris, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        focus: { type: "string", enum: ["all", "vlogger", "filmmaker", "short-form"], default: "all" },
        era: { type: "string", enum: ["all", ...VLOG_ERAS.map((e) => e.id)] },
        query: { type: "string" }
      }
    }
  },
  {
    name: "remix_vlog_style",
    description:
      "Make a creator style yours! Optionally blend 2 styles (e.g. Casey Neistat V-01 + Ryan Magin V-25) and customize pacing, silence trim, A/B-roll mix, music mode, LUFS, captions, and brand notes.",
    inputSchema: {
      type: "object",
      required: ["base_style_id"],
      properties: {
        base_style_id: { type: "string" },
        blend_with_id: { type: "string" },
        custom_name: { type: "string" },
        aspect: { type: "string", enum: ["16:9", "9:16"] },
        avg_shot_length_sec: { type: "number" },
        silence_trim_ms: { type: "number" },
        a_roll_pct: { type: "number" },
        b_roll_pct: { type: "number" },
        screen_or_graphic_pct: { type: "number" },
        music_mode: { type: "string", enum: ["keep", "none", "subtle", "beat-synced"] },
        target_lufs: { type: "number" },
        caption_mode: {
          type: "string",
          enum: ["keep", "none", "centered-box", "single-word-pop", "3-word-reels", "roast-notes", "diary-serif"]
        },
        brand_notes: { type: "string" },
        output_format: {
          type: "string",
          enum: ["all", "prompt", "skill", "ffmpeg", "edl", "json"],
          default: "all"
        }
      }
    }
  },
  {
    name: "compare_vlog_styles",
    description:
      "Compare 2 to 5 vlog styles side-by-side across pacing, shot mix, LUFS, music bed, captions, creator DNA, and AI automation.",
    inputSchema: {
      type: "object",
      required: ["style_ids"],
      properties: {
        style_ids: {
          type: "array",
          items: { type: "string" },
          description: "Array of 2–5 style IDs (e.g., ['V-01', 'V-20', 'V-25'])"
        }
      }
    }
  }
];

const MCP_PROMPTS = [
  {
    name: "plan_vlog",
    description: "Build a timestamped pre-shoot beat sheet and shot list for a vlog idea.",
    arguments: [
      { name: "style_id", description: "Style ID (V-01..V-28)", required: true },
      { name: "topic", description: "Vlog topic or premise", required: true },
      { name: "target_duration_seconds", description: "Target duration in seconds", required: false }
    ]
  },
  {
    name: "edit_vlog_with_ai",
    description: "Generate an execution-ready AI editing template locked to exact cut, audio, and beat rules.",
    arguments: [
      { name: "style_id", description: "Style ID (V-01..V-28)", required: true },
      { name: "topic", description: "Vlog topic or premise", required: false },
      { name: "tool_target", description: "generic | ffmpeg | agentic-cuts | descript | resolve-premiere | agent-skill-md | cmx-edl", required: false }
    ]
  },
  {
    name: "remix_creator_style",
    description: "Blend or customize famous creator styles into a personal reusable vlog template.",
    arguments: [
      { name: "base_style_id", description: "Base Style ID (e.g., V-01)", required: true },
      { name: "blend_with_id", description: "Optional secondary Style ID (e.g., V-25)", required: false },
      { name: "custom_name", description: "Your custom template name", required: false },
      { name: "brand_notes", description: "Your signature twist or rules", required: false }
    ]
  }
];

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
      ...extraHeaders
    }
  });
}

function textResponse(body, contentType = "text/plain; charset=utf-8", status = 200) {
  return new Response(body, {
    status,
    headers: { "Content-Type": contentType, ...CORS_HEADERS }
  });
}

function logEvent(level, event, fields = {}) {
  console.log(
    JSON.stringify({ ts: new Date().toISOString(), level, service: "vlog-library", org: "viraleditz", event, ...fields })
  );
}

function mcpResult(id, result) {
  return { jsonrpc: "2.0", id, result };
}

function mcpError(id, code, message, data) {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: data !== undefined ? { code, message, data } : { code, message }
  };
}

function callMcpTool(name, args = {}) {
  if (name === "list_vlog_styles") {
    const matched = filterStyles(args);
    const summary = matched.map((s) => ({
      id: s.id,
      slug: s.slug,
      name: s.name,
      creator: s.creators?.primary || "Original",
      era: s.era,
      family: s.family,
      aspect: s.format.aspect,
      ideal_runtime: formatDuration(s.format.runtime_sec.ideal),
      pacing: s.pacing,
      avg_shot_length_sec: s.cut_rules.avg_shot_length_sec,
      ai_score: s.ai_editability.score,
      tagline: s.tagline,
      urls: {
        json: `${SITE_URL}/styles/${s.id}.json`,
        markdown: `${SITE_URL}/styles/${s.id}.md`,
        template: `${SITE_URL}/templates/${s.id}.txt`,
        skill: `${SITE_URL}/skills/${s.id}.md`,
        ffmpeg: `${SITE_URL}/scripts/${s.id}.sh`,
        edl: `${SITE_URL}/edl/${s.id}.edl`
      }
    }));
    return { content: [{ type: "text", text: JSON.stringify({ count: summary.length, styles: summary }, null, 2) }] };
  }

  if (name === "get_vlog_style") {
    const style = findStyle(args.id);
    if (!style) {
      return { isError: true, content: [{ type: "text", text: `Unknown vlog style "${args.id}". Valid IDs: V-01..V-28.` }] };
    }
    const text =
      (args.format || "markdown") === "json"
        ? JSON.stringify({ ...style, family_name: getFamilyName(style.family), edit_template_prompt: renderEditTemplatePrompt(style) }, null, 2)
        : renderStyleMarkdown(style);
    return { content: [{ type: "text", text }] };
  }

  if (name === "recommend_vlog_style") {
    const recs = recommendStyles(args);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              recommendations: recs.map((r, idx) => ({
                rank: idx + 1,
                id: r.style.id,
                name: r.style.name,
                creator: r.style.creators?.primary || "Original",
                score: r.score,
                reasons: r.reasons,
                aspect: r.style.format.aspect,
                ideal_runtime: formatDuration(r.style.format.runtime_sec.ideal),
                ai_score: r.style.ai_editability.score
              }))
            },
            null,
            2
          )
        }
      ]
    };
  }

  if (name === "generate_vlog_plan") {
    const style = findStyle(args.style_id);
    if (!style) return { isError: true, content: [{ type: "text", text: `Unknown style "${args.style_id}".` }] };
    if (!args.topic || !String(args.topic).trim()) {
      return { isError: true, content: [{ type: "text", text: "Missing required argument: topic" }] };
    }
    const plan = buildScaledPlan(style, {
      topic: String(args.topic).trim(),
      target_duration_seconds: args.target_duration_seconds,
      notes: args.notes || ""
    });
    return {
      content: [{ type: "text", text: `${plan.beat_sheet_markdown}\n\n---\n\n## Filled AI Editing Prompt\n\`\`\`text\n${plan.ai_edit_prompt}\n\`\`\`` }]
    };
  }

  if (name === "get_ai_edit_template") {
    const style = findStyle(args.style_id);
    if (!style) return { isError: true, content: [{ type: "text", text: `Unknown style "${args.style_id}".` }] };
    return {
      content: [
        {
          type: "text",
          text: renderEditTemplatePrompt(style, {
            topic: args.topic || "[INSERT YOUR VLOG TOPIC]",
            target_duration_seconds: args.target_duration_seconds,
            transcript_summary: args.transcript_summary || "",
            tool_target: args.tool_target || "generic"
          })
        }
      ]
    };
  }

  if (name === "get_executable_assets") {
    const style = findStyle(args.style_id);
    if (!style) return { isError: true, content: [{ type: "text", text: `Unknown style "${args.style_id}".` }] };
    if (args.asset === "ffmpeg-script") return { content: [{ type: "text", text: renderFfmpegScript(style) }] };
    if (args.asset === "agent-skill-md") return { content: [{ type: "text", text: renderAgentSkillMarkdown(style) }] };
    if (args.asset === "cmx-edl") {
      return { content: [{ type: "text", text: renderCmxEdl(style, { topic: args.topic || "Vlog Episode", target_duration_seconds: args.target_duration_seconds }) }] };
    }
    if (args.asset === "hooks-and-packaging") {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ id: style.id, name: style.name, creators: style.creators, hooks: style.hooks, packaging: style.packaging, music_brief: style.music_brief, gear_matrix: style.gear_matrix }, null, 2)
          }
        ]
      };
    }
    return { isError: true, content: [{ type: "text", text: `Unknown asset "${args.asset}".` }] };
  }

  if (name === "list_vlog_creators_and_history") {
    const result = filterCreatorsAndHistory(args);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }

  if (name === "remix_vlog_style") {
    const base = findStyle(args.base_style_id);
    if (!base) return { isError: true, content: [{ type: "text", text: `Unknown base_style_id "${args.base_style_id}".` }] };
    const out = remixStyle(base, args);
    const fmt = args.output_format || "all";
    if (fmt === "prompt") return { content: [{ type: "text", text: out.ai_edit_prompt }] };
    if (fmt === "skill") return { content: [{ type: "text", text: out.agent_skill_md }] };
    if (fmt === "ffmpeg") return { content: [{ type: "text", text: out.ffmpeg_script }] };
    if (fmt === "edl") return { content: [{ type: "text", text: out.cmx_edl }] };
    if (fmt === "json") return { content: [{ type: "text", text: JSON.stringify(out.style, null, 2) }] };
    return { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] };
  }

  if (name === "compare_vlog_styles") {
    const ids = Array.isArray(args.style_ids) ? args.style_ids.slice(0, 5) : [];
    const found = ids.map((id) => findStyle(id)).filter(Boolean);
    if (found.length < 2) {
      return { isError: true, content: [{ type: "text", text: "Provide at least 2 valid style IDs in style_ids." }] };
    }
    return { content: [{ type: "text", text: JSON.stringify(compareStyles(found), null, 2) }] };
  }

  return null;
}

function handleSingleRpc(msg) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return mcpError(msg?.id ?? null, -32600, "Invalid JSON-RPC 2.0 request");
  }
  const isNotification = msg.id === undefined || msg.id === null;
  if (msg.method === "notifications/initialized" || (isNotification && msg.method.startsWith("notifications/"))) {
    return null;
  }
  if (msg.method === "ping") return mcpResult(msg.id, {});

  if (msg.method === "initialize") {
    const requestedVersion = msg.params?.protocolVersion;
    const protocolVersion = SUPPORTED_MCP_VERSIONS.includes(requestedVersion) ? requestedVersion : "2025-03-26";
    return mcpResult(msg.id, {
      protocolVersion,
      capabilities: {
        tools: { listChanged: false },
        resources: { subscribe: false, listChanged: false },
        prompts: { listChanged: false }
      },
      serverInfo: {
        name: "vlog-library",
        title: "Vlog Studio v3 (Viral Editz)",
        version: "3.0.0"
      },
      instructions:
        "Vlog Studio v3 by Viral Editz (vlog.dreytools.com) provides 28 creator-backed vlog styles (V-01..V-28), the 2005–2026 History of Vlogging, Famous Vloggers & Filmmakers Directory, interactive Style Remixer ('Make It Mine'), FFmpeg scripts, Agent SKILL.md cards, and CMX 3600 EDLs."
    });
  }

  if (msg.method === "tools/list") return mcpResult(msg.id, { tools: MCP_TOOLS });

  if (msg.method === "tools/call") {
    const toolName = msg.params?.name;
    if (!toolName) return mcpError(msg.id, -32602, "Missing tool name");
    const result = callMcpTool(toolName, msg.params?.arguments || {});
    if (!result) return mcpError(msg.id, -32601, `Unknown tool: ${toolName}`);
    return mcpResult(msg.id, result);
  }

  if (msg.method === "resources/list") {
    const resources = [
      { uri: "vlog://index", name: "Vlog Studio Catalog JSON", description: `All ${STYLES.length} styles & ${FAMILIES.length} families`, mimeType: "application/json" },
      { uri: "vlog://llms.txt", name: "Vlog Studio llms.txt", description: "Concise AI agent index", mimeType: "text/plain" },
      { uri: "vlog://history", name: "History of Vlogging (2005–2026)", description: "Full chronological eras & creator DNA", mimeType: "text/markdown" },
      { uri: "vlog://creators", name: "Famous Vloggers & Filmmakers JSON", description: `${CREATOR_DIRECTORY.length} creators directory`, mimeType: "application/json" },
      ...STYLES.map((s) => ({ uri: `vlog://style/${s.id}`, name: `${s.id} · ${s.name}`, description: s.tagline, mimeType: "text/markdown" })),
      ...STYLES.map((s) => ({ uri: `vlog://skill/${s.id}`, name: `${s.id} · Agent Skill Card`, description: `Drop-in SKILL.md for ${s.name}`, mimeType: "text/markdown" }))
    ];
    return mcpResult(msg.id, { resources });
  }

  if (msg.method === "resources/read") {
    const uri = msg.params?.uri;
    if (!uri) return mcpError(msg.id, -32602, "Missing resource uri");
    if (uri === "vlog://index") {
      return mcpResult(msg.id, { contents: [{ uri, mimeType: "application/json", text: JSON.stringify({ families: FAMILIES, styles: STYLES }, null, 2) }] });
    }
    if (uri === "vlog://llms.txt") {
      return mcpResult(msg.id, { contents: [{ uri, mimeType: "text/plain", text: renderLlmsTxt(STYLES) }] });
    }
    if (uri === "vlog://history") {
      return mcpResult(msg.id, { contents: [{ uri, mimeType: "text/markdown", text: renderHistoryMarkdown() }] });
    }
    if (uri === "vlog://creators") {
      return mcpResult(msg.id, { contents: [{ uri, mimeType: "application/json", text: JSON.stringify({ eras: VLOG_ERAS, creators: CREATOR_DIRECTORY }, null, 2) }] });
    }
    if (uri.startsWith("vlog://style/")) {
      const style = findStyle(uri.slice("vlog://style/".length));
      if (!style) return mcpError(msg.id, -32602, `Unknown style resource: ${uri}`);
      return mcpResult(msg.id, { contents: [{ uri, mimeType: "text/markdown", text: renderStyleMarkdown(style) }] });
    }
    if (uri.startsWith("vlog://skill/")) {
      const style = findStyle(uri.slice("vlog://skill/".length));
      if (!style) return mcpError(msg.id, -32602, `Unknown skill resource: ${uri}`);
      return mcpResult(msg.id, { contents: [{ uri, mimeType: "text/markdown", text: renderAgentSkillMarkdown(style) }] });
    }
    return mcpError(msg.id, -32602, `Resource not found: ${uri}`);
  }

  if (msg.method === "prompts/list") return mcpResult(msg.id, { prompts: MCP_PROMPTS });

  if (msg.method === "prompts/get") {
    const name = msg.params?.name;
    const args = msg.params?.arguments || {};
    if (name === "plan_vlog") {
      const style = findStyle(args.style_id) || STYLES[0];
      const plan = buildScaledPlan(style, { topic: args.topic || "My Vlog Episode", target_duration_seconds: args.target_duration_seconds });
      return mcpResult(msg.id, { description: `Vlog plan for ${style.id}`, messages: [{ role: "user", content: { type: "text", text: plan.beat_sheet_markdown } }] });
    }
    if (name === "edit_vlog_with_ai") {
      const style = findStyle(args.style_id) || STYLES[0];
      return mcpResult(msg.id, {
        description: `AI editing template for ${style.id}`,
        messages: [{ role: "user", content: { type: "text", text: renderEditTemplatePrompt(style, { topic: args.topic || "[INSERT YOUR VLOG TOPIC]", tool_target: args.tool_target || "generic" }) } }]
      });
    }
    if (name === "remix_creator_style") {
      const base = findStyle(args.base_style_id) || STYLES[0];
      const remixed = remixStyle(base, args);
      return mcpResult(msg.id, {
        description: `Custom remix prompt for ${remixed.style.name}`,
        messages: [{ role: "user", content: { type: "text", text: remixed.ai_edit_prompt } }]
      });
    }
    return mcpError(msg.id, -32601, `Unknown prompt: ${name}`);
  }

  return mcpError(msg.id, -32601, `Method not found: ${msg.method}`);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method.toUpperCase();

    if (method === "OPTIONS") return new Response(null, { status: 204, headers: CORS_HEADERS });

    if (path === "/health" && method === "GET") {
      return jsonResponse({
        ok: true,
        service: "vlog-library",
        org: "viraleditz",
        version: "3.0.0",
        styles: STYLES.length,
        families: FAMILIES.length,
        creators: CREATOR_DIRECTORY.length,
        eras: VLOG_ERAS.length,
        tools: MCP_TOOLS.length,
        mcp: `${SITE_URL}/mcp`,
        repo: REPO_URL
      });
    }

    if (path === "/llms.txt" && method === "GET") return textResponse(renderLlmsTxt(STYLES));
    if (path === "/llms-full.txt" && method === "GET") return textResponse(renderLlmsFullTxt(STYLES));
    if (path === "/history.md" && method === "GET") return textResponse(renderHistoryMarkdown(), "text/markdown; charset=utf-8");

    if (path === "/creators.json" && method === "GET") {
      return jsonResponse({ site: SITE_URL, org: ORG_NAME, eras: VLOG_ERAS, creators: CREATOR_DIRECTORY });
    }

    if (path === "/styles.json" && method === "GET") {
      return jsonResponse({
        site: SITE_URL,
        org: ORG_NAME,
        repo: REPO_URL,
        mcp_endpoint: `${SITE_URL}/mcp`,
        llms_txt: `${SITE_URL}/llms.txt`,
        count: STYLES.length,
        families: FAMILIES,
        eras: VLOG_ERAS,
        creators: CREATOR_DIRECTORY,
        styles: STYLES
      });
    }

    if (path === "/api/remix" && (method === "GET" || method === "POST")) {
      let opts = {};
      if (method === "POST") {
        try { opts = await request.json(); } catch { return jsonResponse({ error: "Invalid JSON body" }, 400); }
      } else {
        opts = {
          base_style_id: url.searchParams.get("base") || url.searchParams.get("base_style_id") || "V-01",
          blend_with_id: url.searchParams.get("blend") || url.searchParams.get("blend_with_id") || undefined,
          custom_name: url.searchParams.get("name") || url.searchParams.get("custom_name") || undefined,
          aspect: url.searchParams.get("aspect") || undefined,
          avg_shot_length_sec: url.searchParams.get("asl") ? Number(url.searchParams.get("asl")) : undefined,
          silence_trim_ms: url.searchParams.get("silence") ? Number(url.searchParams.get("silence")) : undefined,
          music_mode: url.searchParams.get("music") || undefined,
          caption_mode: url.searchParams.get("captions") || undefined,
          brand_notes: url.searchParams.get("notes") || undefined
        };
      }
      const base = findStyle(opts.base_style_id || opts.base);
      if (!base) return jsonResponse({ error: "Base style not found" }, 404);
      return jsonResponse(remixStyle(base, opts));
    }

    if (path === "/api/compare" && method === "GET") {
      const raw = url.searchParams.get("ids") || "V-01,V-20,V-25";
      const ids = raw.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 5);
      const found = ids.map((id) => findStyle(id)).filter(Boolean);
      if (found.length < 2) return jsonResponse({ error: "Provide at least 2 valid comma-separated IDs" }, 400);
      return jsonResponse(compareStyles(found));
    }

    const shortMatch = path.match(/^\/v\/([^/]+)$/i);
    if (shortMatch && method === "GET") {
      const style = findStyle(shortMatch[1]);
      if (!style) return jsonResponse({ error: "Style not found", requested: shortMatch[1] }, 404);
      return Response.redirect(`${SITE_URL}/#${style.id}`, 302);
    }

    const styleMatch = path.match(/^\/styles\/([^/]+)\.(json|md)$/i);
    if (styleMatch && method === "GET") {
      const [, rawId, ext] = styleMatch;
      const style = findStyle(rawId);
      if (!style) return jsonResponse({ error: "Style not found", requested: rawId }, 404);
      if (ext.toLowerCase() === "md") return textResponse(renderStyleMarkdown(style), "text/markdown; charset=utf-8");
      return jsonResponse({ site: SITE_URL, org: ORG_NAME, ...style, family_name: getFamilyName(style.family), edit_template_prompt: renderEditTemplatePrompt(style) });
    }

    const skillMatch = path.match(/^\/skills\/([^/]+)\.md$/i);
    if (skillMatch && method === "GET") {
      const style = findStyle(skillMatch[1]);
      if (!style) return textResponse(`Style not found: ${skillMatch[1]}`, "text/plain; charset=utf-8", 404);
      return textResponse(renderAgentSkillMarkdown(style), "text/markdown; charset=utf-8");
    }

    const scriptMatch = path.match(/^\/scripts\/([^/]+)\.sh$/i);
    if (scriptMatch && method === "GET") {
      const style = findStyle(scriptMatch[1]);
      if (!style) return textResponse(`Style not found: ${scriptMatch[1]}`, "text/plain; charset=utf-8", 404);
      return textResponse(renderFfmpegScript(style), "text/plain; charset=utf-8");
    }

    const edlMatch = path.match(/^\/edl\/([^/]+)\.edl$/i);
    if (edlMatch && method === "GET") {
      const style = findStyle(edlMatch[1]);
      if (!style) return textResponse(`Style not found: ${edlMatch[1]}`, "text/plain; charset=utf-8", 404);
      const duration = url.searchParams.get("duration");
      return textResponse(renderCmxEdl(style, { topic: url.searchParams.get("topic") || "Vlog Episode", target_duration_seconds: duration ? Number(duration) : undefined }));
    }

    const tplMatch = path.match(/^\/templates\/([^/]+)\.txt$/i);
    if (tplMatch && method === "GET") {
      const style = findStyle(tplMatch[1]);
      if (!style) return textResponse(`Style not found: ${tplMatch[1]}`, "text/plain; charset=utf-8", 404);
      const duration = url.searchParams.get("duration");
      return textResponse(
        renderEditTemplatePrompt(style, {
          topic: url.searchParams.get("topic") || "[INSERT YOUR VLOG TOPIC]",
          target_duration_seconds: duration ? Number(duration) : undefined,
          transcript_summary: url.searchParams.get("notes") || "",
          tool_target: url.searchParams.get("tool") || "generic"
        })
      );
    }

    if (path === "/api/plan" && method === "GET") {
      const style = findStyle(url.searchParams.get("style") || "V-04");
      if (!style) return jsonResponse({ error: "Style not found" }, 404);
      const duration = url.searchParams.get("duration");
      const plan = buildScaledPlan(style, {
        topic: url.searchParams.get("topic") || "My Vlog Episode",
        target_duration_seconds: duration ? Number(duration) : undefined,
        notes: url.searchParams.get("notes") || "",
        tool_target: url.searchParams.get("tool") || "generic"
      });
      if ((url.searchParams.get("format") || "json").toLowerCase().startsWith("md")) {
        return textResponse(`${plan.beat_sheet_markdown}\n\n---\n\n## Filled AI Edit Prompt\n\`\`\`text\n${plan.ai_edit_prompt}\n\`\`\`\n`, "text/markdown; charset=utf-8");
      }
      return jsonResponse(plan);
    }

    if (path === "/api/recommend" && method === "GET") {
      const recs = recommendStyles({
        goal: url.searchParams.get("goal") || "",
        duration_seconds: url.searchParams.get("duration"),
        aspect: url.searchParams.get("aspect") || "any",
        gear: url.searchParams.get("gear") || "any",
        energy: url.searchParams.get("energy") || "any",
        ai_automation_priority: url.searchParams.get("ai_priority") !== "false"
      });
      return jsonResponse({
        recommendations: recs.map((r, i) => ({
          rank: i + 1,
          id: r.style.id,
          name: r.style.name,
          creator: r.style.creators?.primary || "Original",
          score: r.score,
          reasons: r.reasons,
          aspect: r.style.format.aspect,
          ideal_runtime_sec: r.style.format.runtime_sec.ideal,
          ai_score: r.style.ai_editability.score
        }))
      });
    }

    if (path === "/mcp") {
      if (method === "GET") {
        return jsonResponse({
          name: "vlog-library",
          title: "Vlog Studio v3 Remote MCP (Viral Editz)",
          org: "viraleditz",
          version: "3.0.0",
          transport: "streamable-http",
          endpoint: `${SITE_URL}/mcp`,
          protocol_versions: SUPPORTED_MCP_VERSIONS,
          claude_cli: `claude mcp add --transport http vlog-library ${SITE_URL}/mcp`,
          tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
          llms_txt: `${SITE_URL}/llms.txt`,
          repo: REPO_URL,
          client_config: { mcpServers: { "vlog-library": { url: `${SITE_URL}/mcp` } } }
        });
      }
      if (method === "DELETE") return new Response(null, { status: 204, headers: CORS_HEADERS });
      if (method === "POST") {
        let payload;
        try { payload = await request.json(); } catch { return jsonResponse(mcpError(null, -32700, "Parse error"), 400); }
        if (Array.isArray(payload)) {
          if (!payload.length) return jsonResponse(mcpError(null, -32600, "Empty batch"), 400);
          const responses = payload.map((item) => handleSingleRpc(item)).filter((r) => r !== null);
          return responses.length ? jsonResponse(responses) : new Response(null, { status: 202, headers: CORS_HEADERS });
        }
        logEvent("info", "mcp_rpc", { method: payload?.method, tool: payload?.params?.name });
        const response = handleSingleRpc(payload);
        return response === null ? new Response(null, { status: 202, headers: CORS_HEADERS }) : jsonResponse(response);
      }
      return jsonResponse({ error: "Method not allowed on /mcp" }, 405);
    }

    if (env?.ASSETS) return env.ASSETS.fetch(request);
    return new Response("Not Found", { status: 404 });
  }
};
