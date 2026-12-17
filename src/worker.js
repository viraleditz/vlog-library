import { FAMILIES, STYLES } from "../data/styles.js";
import {
  SITE_URL,
  REPO_URL,
  ORG_NAME,
  findStyle,
  filterStyles,
  recommendStyles,
  buildScaledPlan,
  renderEditTemplatePrompt,
  renderFfmpegScript,
  renderAgentSkillMarkdown,
  renderCmxEdl,
  renderStyleMarkdown,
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
      "List or filter all 24 analyzed vlog styles (V-01..V-24) by family, aspect ratio, pacing, gear effort, AI editability tier, or search query.",
    inputSchema: {
      type: "object",
      properties: {
        family: {
          type: "string",
          enum: ["all", ...FAMILIES.map((f) => f.id)],
          description: "Optional style family filter"
        },
        aspect: {
          type: "string",
          enum: ["all", "16:9", "9:16"],
          description: "Optional aspect ratio filter"
        },
        pacing: {
          type: "string",
          enum: ["all", "slow", "medium", "fast"],
          description: "Optional cut pacing filter"
        },
        effort: {
          type: "string",
          enum: ["all", "solo-phone", "handheld", "planned"],
          description: "Optional capture effort filter"
        },
        ai_level: {
          type: "string",
          enum: ["all", "high", "assisted", "human-led"],
          description: "Optional AI editability tier"
        },
        query: {
          type: "string",
          description: "Free-text search across names, taglines, use cases, genres, and tools"
        }
      }
    }
  },
  {
    name: "get_vlog_style",
    description:
      "Get the complete analyzed specification for one vlog style by ID (e.g., V-04, V-14, V-24) or slug (e.g., founder-build-in-public).",
    inputSchema: {
      type: "object",
      required: ["id"],
      properties: {
        id: {
          type: "string",
          description: "Style ID (V-01..V-24) or slug"
        },
        format: {
          type: "string",
          enum: ["json", "markdown"],
          default: "markdown",
          description: "Return format: markdown dossier or structured JSON"
        }
      }
    }
  },
  {
    name: "recommend_vlog_style",
    description:
      "Recommend the top 3 matching vlog styles given a goal/topic, target duration, aspect ratio, gear level, energy, and AI automation priority.",
    inputSchema: {
      type: "object",
      properties: {
        goal: { type: "string", description: "What the vlog is about or aims to achieve" },
        duration_seconds: { type: "number", description: "Target length in seconds" },
        aspect: { type: "string", enum: ["any", "16:9", "9:16"] },
        gear: { type: "string", enum: ["any", "solo-phone", "handheld", "planned"] },
        energy: { type: "string", enum: ["any", "slow", "medium", "fast"] },
        ai_automation_priority: {
          type: "boolean",
          default: true,
          description: "Prefer styles with higher AI edit automation"
        }
      }
    }
  },
  {
    name: "generate_vlog_plan",
    description:
      "Generate a timestamped beat sheet, hook formulas, estimated cut/B-roll counts, pre-shoot phone checklist, scaled JSON spec, and filled AI editing prompt for a vlog topic.",
    inputSchema: {
      type: "object",
      required: ["style_id", "topic"],
      properties: {
        style_id: { type: "string", description: "Style ID (e.g., V-04) or slug" },
        topic: { type: "string", description: "What this vlog episode is about" },
        target_duration_seconds: {
          type: "number",
          description: "Desired runtime in seconds (defaults to the style's ideal runtime)"
        },
        notes: {
          type: "string",
          description: "Optional context, clip bullets, locations, or transcript lines"
        }
      }
    }
  },
  {
    name: "get_ai_edit_template",
    description:
      "Return a deterministic, copy-pasteable AI video editing prompt/template locked to exact cut cadence, silence ms, LUFS, ducking dB, beats, and target editing tool.",
    inputSchema: {
      type: "object",
      required: ["style_id"],
      properties: {
        style_id: { type: "string", description: "Style ID (e.g., V-14) or slug" },
        topic: { type: "string", description: "Optional vlog topic" },
        target_duration_seconds: { type: "number", description: "Optional target duration in seconds" },
        transcript_summary: { type: "string", description: "Optional footage or transcript summary" },
        tool_target: {
          type: "string",
          enum: [
            "generic",
            "ffmpeg",
            "agentic-cuts",
            "descript",
            "resolve-premiere",
            "agent-skill-md",
            "cmx-edl"
          ],
          default: "generic",
          description: "Target editing workflow or export format"
        }
      }
    }
  },
  {
    name: "get_executable_assets",
    description:
      "Return a ready-to-run executable artifact for a vlog style: runnable FFmpeg bash script, drop-in Agent SKILL.md, CMX 3600 .edl timeline for Resolve/Premiere, or structured hooks & packaging bundle.",
    inputSchema: {
      type: "object",
      required: ["style_id", "asset"],
      properties: {
        style_id: { type: "string", description: "Style ID (V-01..V-24) or slug" },
        asset: {
          type: "string",
          enum: ["ffmpeg-script", "agent-skill-md", "cmx-edl", "hooks-and-packaging"],
          description: "Which executable asset to return"
        },
        topic: { type: "string", description: "Optional episode title (used in CMX EDL header)" },
        target_duration_seconds: { type: "number", description: "Optional target duration in seconds (for CMX EDL)" }
      }
    }
  }
];

const MCP_PROMPTS = [
  {
    name: "plan_vlog",
    description: "Build a timestamped pre-shoot beat sheet and shot list for a vlog idea.",
    arguments: [
      { name: "style_id", description: "Style ID (V-01..V-24)", required: true },
      { name: "topic", description: "Vlog topic or premise", required: true },
      { name: "target_duration_seconds", description: "Target duration in seconds", required: false }
    ]
  },
  {
    name: "edit_vlog_with_ai",
    description: "Generate an execution-ready AI editing template locked to exact cut, audio, and beat rules.",
    arguments: [
      { name: "style_id", description: "Style ID (V-01..V-24)", required: true },
      { name: "topic", description: "Vlog topic or premise", required: false },
      {
        name: "tool_target",
        description: "generic | ffmpeg | agentic-cuts | descript | resolve-premiere | agent-skill-md | cmx-edl",
        required: false
      }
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
    headers: {
      "Content-Type": contentType,
      ...CORS_HEADERS
    }
  });
}

function logEvent(level, event, fields = {}) {
  console.log(
    JSON.stringify({
      ts: new Date().toISOString(),
      level,
      service: "vlog-library",
      org: "viraleditz",
      event,
      ...fields
    })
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
      family: s.family,
      aspect: s.format.aspect,
      ideal_runtime_sec: s.format.runtime_sec.ideal,
      ideal_runtime: formatDuration(s.format.runtime_sec.ideal),
      pacing: s.pacing,
      effort: s.effort,
      avg_shot_length_sec: s.cut_rules.avg_shot_length_sec,
      cuts_per_min: s.cut_rules.cuts_per_min,
      ai_score: s.ai_editability.score,
      ai_automated_pct: s.ai_editability.automated_pct,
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
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ count: summary.length, styles: summary }, null, 2)
        }
      ]
    };
  }

  if (name === "get_vlog_style") {
    const style = findStyle(args.id);
    if (!style) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Unknown vlog style "${args.id}". Valid IDs are V-01 through V-24 (or call list_vlog_styles).`
          }
        ]
      };
    }
    const fmt = args.format || "markdown";
    const text =
      fmt === "json"
        ? JSON.stringify(
            {
              ...style,
              family_name: getFamilyName(style.family),
              edit_template_prompt: renderEditTemplatePrompt(style)
            },
            null,
            2
          )
        : renderStyleMarkdown(style);
    return { content: [{ type: "text", text }] };
  }

  if (name === "recommend_vlog_style") {
    const recs = recommendStyles(args);
    const payload = recs.map((r, idx) => ({
      rank: idx + 1,
      id: r.style.id,
      slug: r.style.slug,
      name: r.style.name,
      score: r.score,
      reasons: r.reasons,
      aspect: r.style.format.aspect,
      ideal_runtime: formatDuration(r.style.format.runtime_sec.ideal),
      ai_score: r.style.ai_editability.score,
      tagline: r.style.tagline,
      template_url: `${SITE_URL}/templates/${r.style.id}.txt`,
      skill_url: `${SITE_URL}/skills/${r.style.id}.md`
    }));
    return {
      content: [{ type: "text", text: JSON.stringify({ recommendations: payload }, null, 2) }]
    };
  }

  if (name === "generate_vlog_plan") {
    const style = findStyle(args.style_id);
    if (!style) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Unknown vlog style "${args.style_id}". Valid IDs are V-01 through V-24.`
          }
        ]
      };
    }
    if (!args.topic || !String(args.topic).trim()) {
      return {
        isError: true,
        content: [{ type: "text", text: "Missing required argument: topic" }]
      };
    }
    const plan = buildScaledPlan(style, {
      topic: String(args.topic).trim(),
      target_duration_seconds: args.target_duration_seconds,
      notes: args.notes || ""
    });
    return {
      content: [
        {
          type: "text",
          text: `${plan.beat_sheet_markdown}\n\n---\n\n## Filled AI Editing Prompt\n\`\`\`text\n${plan.ai_edit_prompt}\n\`\`\``
        }
      ]
    };
  }

  if (name === "get_ai_edit_template") {
    const style = findStyle(args.style_id);
    if (!style) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Unknown vlog style "${args.style_id}". Valid IDs are V-01 through V-24.`
          }
        ]
      };
    }
    const promptText = renderEditTemplatePrompt(style, {
      topic: args.topic || "[INSERT YOUR VLOG TOPIC]",
      target_duration_seconds: args.target_duration_seconds,
      transcript_summary: args.transcript_summary || "",
      tool_target: args.tool_target || "generic"
    });
    return { content: [{ type: "text", text: promptText }] };
  }

  if (name === "get_executable_assets") {
    const style = findStyle(args.style_id);
    if (!style) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Unknown vlog style "${args.style_id}". Valid IDs are V-01 through V-24.`
          }
        ]
      };
    }
    const asset = args.asset;
    if (asset === "ffmpeg-script") {
      return { content: [{ type: "text", text: renderFfmpegScript(style) }] };
    }
    if (asset === "agent-skill-md") {
      return { content: [{ type: "text", text: renderAgentSkillMarkdown(style) }] };
    }
    if (asset === "cmx-edl") {
      return {
        content: [
          {
            type: "text",
            text: renderCmxEdl(style, {
              topic: args.topic || "Vlog Episode",
              target_duration_seconds: args.target_duration_seconds
            })
          }
        ]
      };
    }
    if (asset === "hooks-and-packaging") {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                id: style.id,
                name: style.name,
                hooks: style.hooks,
                packaging: style.packaging,
                music_brief: style.music_brief,
                gear_matrix: style.gear_matrix
              },
              null,
              2
            )
          }
        ]
      };
    }
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: `Unknown asset "${asset}". Use ffmpeg-script, agent-skill-md, cmx-edl, or hooks-and-packaging.`
        }
      ]
    };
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

  if (msg.method === "ping") {
    return mcpResult(msg.id, {});
  }

  if (msg.method === "initialize") {
    const requestedVersion = msg.params?.protocolVersion;
    const protocolVersion = SUPPORTED_MCP_VERSIONS.includes(requestedVersion)
      ? requestedVersion
      : "2025-03-26";

    return mcpResult(msg.id, {
      protocolVersion,
      capabilities: {
        tools: { listChanged: false },
        resources: { subscribe: false, listChanged: false },
        prompts: { listChanged: false }
      },
      serverInfo: {
        name: "vlog-library",
        title: "Vlog Studio (Viral Editz)",
        version: "2.0.0"
      },
      instructions:
        "Vlog Studio by Viral Editz (vlog.dreytools.com) provides 24 deeply analyzed vlog styles (V-01..V-24) with exact cut cadence, silence thresholds, LUFS targets, hook formulas, music/SFX briefs, gear matrices, pre-shoot planners, runnable FFmpeg scripts, Agent SKILL.md cards, and CMX 3600 EDLs."
    });
  }

  if (msg.method === "tools/list") {
    return mcpResult(msg.id, { tools: MCP_TOOLS });
  }

  if (msg.method === "tools/call") {
    const toolName = msg.params?.name;
    const toolArgs = msg.params?.arguments || {};
    if (!toolName) {
      return mcpError(msg.id, -32602, "Missing tool name");
    }
    const result = callMcpTool(toolName, toolArgs);
    if (!result) {
      return mcpError(msg.id, -32601, `Unknown tool: ${toolName}`);
    }
    return mcpResult(msg.id, result);
  }

  if (msg.method === "resources/list") {
    const resources = [
      {
        uri: "vlog://index",
        name: "Vlog Studio Catalog JSON",
        description: `Complete JSON index of all ${STYLES.length} vlog styles and ${FAMILIES.length} families`,
        mimeType: "application/json"
      },
      {
        uri: "vlog://llms.txt",
        name: "Vlog Studio llms.txt",
        description: "Concise AI agent index and endpoint directory",
        mimeType: "text/plain"
      },
      ...STYLES.map((s) => ({
        uri: `vlog://style/${s.id}`,
        name: `${s.id} · ${s.name}`,
        description: s.tagline,
        mimeType: "text/markdown"
      })),
      ...STYLES.map((s) => ({
        uri: `vlog://skill/${s.id}`,
        name: `${s.id} · Agent Skill Card`,
        description: `Drop-in SKILL.md rules for ${s.name}`,
        mimeType: "text/markdown"
      }))
    ];
    return mcpResult(msg.id, { resources });
  }

  if (msg.method === "resources/read") {
    const uri = msg.params?.uri;
    if (!uri) return mcpError(msg.id, -32602, "Missing resource uri");

    if (uri === "vlog://index") {
      return mcpResult(msg.id, {
        contents: [
          {
            uri,
            mimeType: "application/json",
            text: JSON.stringify({ families: FAMILIES, styles: STYLES }, null, 2)
          }
        ]
      });
    }
    if (uri === "vlog://llms.txt") {
      return mcpResult(msg.id, {
        contents: [{ uri, mimeType: "text/plain", text: renderLlmsTxt(STYLES) }]
      });
    }
    if (uri.startsWith("vlog://style/")) {
      const id = uri.slice("vlog://style/".length);
      const style = findStyle(id);
      if (!style) {
        return mcpError(msg.id, -32602, `Unknown style resource: ${uri}`);
      }
      return mcpResult(msg.id, {
        contents: [{ uri, mimeType: "text/markdown", text: renderStyleMarkdown(style) }]
      });
    }
    if (uri.startsWith("vlog://skill/")) {
      const id = uri.slice("vlog://skill/".length);
      const style = findStyle(id);
      if (!style) {
        return mcpError(msg.id, -32602, `Unknown skill resource: ${uri}`);
      }
      return mcpResult(msg.id, {
        contents: [{ uri, mimeType: "text/markdown", text: renderAgentSkillMarkdown(style) }]
      });
    }
    return mcpError(msg.id, -32602, `Resource not found: ${uri}`);
  }

  if (msg.method === "prompts/list") {
    return mcpResult(msg.id, { prompts: MCP_PROMPTS });
  }

  if (msg.method === "prompts/get") {
    const name = msg.params?.name;
    const args = msg.params?.arguments || {};
    if (name === "plan_vlog") {
      const style = findStyle(args.style_id) || STYLES[3];
      const plan = buildScaledPlan(style, {
        topic: args.topic || "My Vlog Episode",
        target_duration_seconds: args.target_duration_seconds
      });
      return mcpResult(msg.id, {
        description: `Timestamped vlog plan for ${style.id} (${style.name})`,
        messages: [
          {
            role: "user",
            content: { type: "text", text: plan.beat_sheet_markdown }
          }
        ]
      });
    }
    if (name === "edit_vlog_with_ai") {
      const style = findStyle(args.style_id) || STYLES[3];
      const text = renderEditTemplatePrompt(style, {
        topic: args.topic || "[INSERT YOUR VLOG TOPIC]",
        tool_target: args.tool_target || "generic"
      });
      return mcpResult(msg.id, {
        description: `Copy-paste AI editing template for ${style.id} (${style.name})`,
        messages: [{ role: "user", content: { type: "text", text } }]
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

    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // 1. Health check
    if (path === "/health" && method === "GET") {
      return jsonResponse({
        ok: true,
        service: "vlog-library",
        org: "viraleditz",
        version: "2.0.0",
        styles: STYLES.length,
        families: FAMILIES.length,
        tools: MCP_TOOLS.length,
        mcp: `${SITE_URL}/mcp`,
        repo: REPO_URL
      });
    }

    // 2. AI discovery text endpoints
    if (path === "/llms.txt" && method === "GET") {
      return textResponse(renderLlmsTxt(STYLES), "text/plain; charset=utf-8");
    }

    if (path === "/llms-full.txt" && method === "GET") {
      return textResponse(renderLlmsFullTxt(STYLES), "text/plain; charset=utf-8");
    }

    // 3. Full catalog JSON
    if (path === "/styles.json" && method === "GET") {
      return jsonResponse({
        site: SITE_URL,
        org: ORG_NAME,
        repo: REPO_URL,
        mcp_endpoint: `${SITE_URL}/mcp`,
        llms_txt: `${SITE_URL}/llms.txt`,
        count: STYLES.length,
        families: FAMILIES,
        styles: STYLES
      });
    }

    // 4. Shareable short link redirect (/v/V-14 -> /#V-14)
    const shortMatch = path.match(/^\/v\/([^/]+)$/i);
    if (shortMatch && method === "GET") {
      const style = findStyle(shortMatch[1]);
      if (!style) {
        return jsonResponse({ error: "Style not found", requested: shortMatch[1] }, 404);
      }
      return Response.redirect(`${SITE_URL}/#${style.id}`, 302);
    }

    // 5. Per-style JSON and Markdown (/styles/V-04.json, /styles/V-04.md)
    const styleMatch = path.match(/^\/styles\/([^/]+)\.(json|md)$/i);
    if (styleMatch && method === "GET") {
      const [, rawId, ext] = styleMatch;
      const style = findStyle(rawId);
      if (!style) {
        return jsonResponse(
          { error: "Style not found", requested: rawId, valid_range: `V-01..V-${STYLES.length}` },
          404
        );
      }
      if (ext.toLowerCase() === "md") {
        return textResponse(renderStyleMarkdown(style), "text/markdown; charset=utf-8");
      }
      return jsonResponse({
        site: SITE_URL,
        org: ORG_NAME,
        ...style,
        family_name: getFamilyName(style.family),
        edit_template_prompt: renderEditTemplatePrompt(style)
      });
    }

    // 6. Drop-in Agent Skill Markdown (/skills/V-14.md)
    const skillMatch = path.match(/^\/skills\/([^/]+)\.md$/i);
    if (skillMatch && method === "GET") {
      const style = findStyle(skillMatch[1]);
      if (!style) {
        return textResponse(`Style not found: ${skillMatch[1]}`, "text/plain; charset=utf-8", 404);
      }
      return textResponse(renderAgentSkillMarkdown(style), "text/markdown; charset=utf-8");
    }

    // 7. Runnable FFmpeg starter script (/scripts/V-14.sh)
    const scriptMatch = path.match(/^\/scripts\/([^/]+)\.sh$/i);
    if (scriptMatch && method === "GET") {
      const style = findStyle(scriptMatch[1]);
      if (!style) {
        return textResponse(`Style not found: ${scriptMatch[1]}`, "text/plain; charset=utf-8", 404);
      }
      return textResponse(renderFfmpegScript(style), "text/plain; charset=utf-8");
    }

    // 8. CMX 3600 EDL timeline starter (/edl/V-04.edl)
    const edlMatch = path.match(/^\/edl\/([^/]+)\.edl$/i);
    if (edlMatch && method === "GET") {
      const style = findStyle(edlMatch[1]);
      if (!style) {
        return textResponse(`Style not found: ${edlMatch[1]}`, "text/plain; charset=utf-8", 404);
      }
      const topic = url.searchParams.get("topic") || "Vlog Episode";
      const duration = url.searchParams.get("duration");
      return textResponse(
        renderCmxEdl(style, {
          topic,
          target_duration_seconds: duration ? Number(duration) : undefined
        }),
        "text/plain; charset=utf-8"
      );
    }

    // 9. Copy-paste template endpoint (/templates/V-04.txt)
    const tplMatch = path.match(/^\/templates\/([^/]+)\.txt$/i);
    if (tplMatch && method === "GET") {
      const [, rawId] = tplMatch;
      const style = findStyle(rawId);
      if (!style) {
        return textResponse(`Style not found: ${rawId}. Valid IDs: V-01..V-${STYLES.length}`, "text/plain; charset=utf-8", 404);
      }
      const topic = url.searchParams.get("topic") || "[INSERT YOUR VLOG TOPIC]";
      const duration = url.searchParams.get("duration");
      const tool = url.searchParams.get("tool") || "generic";
      const notes = url.searchParams.get("notes") || "";
      return textResponse(
        renderEditTemplatePrompt(style, {
          topic,
          target_duration_seconds: duration ? Number(duration) : undefined,
          transcript_summary: notes,
          tool_target: tool
        }),
        "text/plain; charset=utf-8"
      );
    }

    // 10. Instant scaled vlog planner endpoint (/api/plan)
    if (path === "/api/plan" && method === "GET") {
      const styleId = url.searchParams.get("style") || "V-04";
      const style = findStyle(styleId);
      if (!style) {
        return jsonResponse({ error: "Style not found", requested: styleId }, 404);
      }
      const topic = url.searchParams.get("topic") || "My Vlog Episode";
      const duration = url.searchParams.get("duration");
      const notes = url.searchParams.get("notes") || "";
      const tool = url.searchParams.get("tool") || "generic";
      const format = (url.searchParams.get("format") || "json").toLowerCase();

      const plan = buildScaledPlan(style, {
        topic,
        target_duration_seconds: duration ? Number(duration) : undefined,
        notes,
        tool_target: tool
      });

      if (format === "md" || format === "markdown") {
        return textResponse(
          `${plan.beat_sheet_markdown}\n\n---\n\n## Filled AI Edit Prompt\n\`\`\`text\n${plan.ai_edit_prompt}\n\`\`\`\n`,
          "text/markdown; charset=utf-8"
        );
      }
      return jsonResponse(plan);
    }

    // 11. Style recommender endpoint (/api/recommend)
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
          slug: r.style.slug,
          name: r.style.name,
          score: r.score,
          reasons: r.reasons,
          aspect: r.style.format.aspect,
          ideal_runtime_sec: r.style.format.runtime_sec.ideal,
          ai_score: r.style.ai_editability.score,
          template_url: `${SITE_URL}/templates/${r.style.id}.txt`,
          skill_url: `${SITE_URL}/skills/${r.style.id}.md`
        }))
      });
    }

    // 12. Remote MCP Server (/mcp)
    if (path === "/mcp") {
      if (method === "GET") {
        return jsonResponse({
          name: "vlog-library",
          title: "Vlog Studio Remote MCP (Viral Editz)",
          org: "viraleditz",
          version: "2.0.0",
          transport: "streamable-http",
          endpoint: `${SITE_URL}/mcp`,
          protocol_versions: SUPPORTED_MCP_VERSIONS,
          claude_cli: `claude mcp add --transport http vlog-library ${SITE_URL}/mcp`,
          tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
          llms_txt: `${SITE_URL}/llms.txt`,
          repo: REPO_URL,
          client_config: {
            mcpServers: {
              "vlog-library": {
                url: `${SITE_URL}/mcp`
              }
            }
          }
        });
      }

      if (method === "DELETE") {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }

      if (method === "POST") {
        let payload;
        try {
          payload = await request.json();
        } catch {
          return jsonResponse(mcpError(null, -32700, "Parse error: invalid JSON"), 400);
        }

        if (Array.isArray(payload)) {
          if (payload.length === 0) {
            return jsonResponse(mcpError(null, -32600, "Invalid Request: empty batch"), 400);
          }
          const responses = payload.map((item) => handleSingleRpc(item)).filter((r) => r !== null);
          logEvent("info", "mcp_batch", { count: payload.length });
          if (responses.length === 0) {
            return new Response(null, { status: 202, headers: CORS_HEADERS });
          }
          return jsonResponse(responses);
        }

        logEvent("info", "mcp_rpc", { method: payload?.method, tool: payload?.params?.name });
        const response = handleSingleRpc(payload);
        if (response === null) {
          return new Response(null, { status: 202, headers: CORS_HEADERS });
        }
        return jsonResponse(response);
      }

      return jsonResponse({ error: "Method not allowed on /mcp" }, 405);
    }

    // 13. Static site assets fallback
    if (env?.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not Found", { status: 404 });
  }
};
