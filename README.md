# Vlog Studio (`vlog.dreytools.com`)

Public, AI-readable vlog style library, pre-shoot planner, copy-paste AI editing templates, and remote MCP server — built by **Viral Editz** (`viraleditz/vlog-library`).

- **Live Site:** https://vlog.dreytools.com
- **Remote MCP Server:** https://vlog.dreytools.com/mcp
- **Agent Index:** https://vlog.dreytools.com/llms.txt
- **Full Catalog JSON:** https://vlog.dreytools.com/styles.json

---

## What It Includes

18 deeply analyzed vlog styles (`V-01` through `V-18`) across 6 families:

- **Cinematic & Visual Story:** `V-01` Kinetic City, `V-02` Slow Aesthetic / Silent Mood, `V-03` Mini-Doc / Visual Essay
- **Builder, Founder & Day-in-the-Life:** `V-04` Founder Build-in-Public, `V-05` 24-Hour Sprint, `V-06` Desk-to-World Hybrid Routine
- **High-Retention YouTube Story:** `V-07` Three-Act Quest, `V-08` Group Hangout / Comedy Chaos, `V-09` Travel & Food Discovery
- **Raw, Authentic & Conversational:** `V-10` Walk-and-Talk / Car Confessional, `V-11` Sit-Down Diary, `V-12` Uncut Lo-Fi / Camcorder
- **Short-Form Vertical (9:16):** `V-13` 30–60s Voiceover Micro-Vlog, `V-14` Handheld Moment + Single Caption (measured spec), `V-15` Fast "Come With Me" / GRWM
- **Hybrid & AI-Native:** `V-16` Split-Screen / Screen + IRL Build, `V-17` Chapter-Card & Motion-Annotated, `V-18` Condensed Week-in-5-Minutes Recap

Every style specifies exact average shot length (ASL), cuts/minute, silence trim threshold (ms), J/L-cut overlap, A/B-roll/graphic ratio, LUFS loudness + music ducking dB, caption placement rules, beat-by-beat timeline percentages, pre-shoot shot checklists, AI editability score, and deterministic copy-paste templates.

---

## Connect via Remote MCP

Add to Claude, Cursor, Codex, or any Streamable HTTP MCP client:

```json
{
  "mcpServers": {
    "vlog-library": {
      "url": "https://vlog.dreytools.com/mcp"
    }
  }
}
```

### Exposed MCP Tools
- `list_vlog_styles` — Filter by family, aspect (`16:9` / `9:16`), pacing, gear effort, AI tier, or keyword.
- `get_vlog_style` — Get full Markdown dossier or structured JSON for any `V-01..V-18` (or slug).
- `recommend_vlog_style` — Top 3 matches from goal, duration, aspect, gear, and energy.
- `generate_vlog_plan` — Scaled `MM:SS–MM:SS` beat sheet, cut/B-roll counts, shot list, and filled AI prompt.
- `get_ai_edit_template` — Copy-pasteable AI edit prompt tailored for `generic`, `ffmpeg`, `agentic-cuts`, `descript`, or `resolve-premiere`.

---

## Public HTTP Endpoints (Open CORS)

| Endpoint | Description |
|---|---|
| `GET /health` | Service status and style count |
| `GET /llms.txt` | Concise AI agent directory of all 18 styles |
| `GET /llms-full.txt` | Complete Markdown reference dump of every style |
| `GET /styles.json` | Full JSON catalog |
| `GET /styles/:id.json` | Single style JSON + computed edit prompt (e.g. `/styles/V-04.json`) |
| `GET /styles/:id.md` | Single style Markdown dossier (e.g. `/styles/V-14.md`) |
| `GET /templates/:id.txt` | Copy-paste AI edit prompt (`?topic=...&duration=480&tool=ffmpeg`) |
| `GET /api/plan` | Scaled vlog plan (`?style=V-04&topic=...&duration=480&format=md`) |
| `GET /api/recommend` | Recommender (`?aspect=9:16&gear=solo-phone&energy=fast`) |
| `POST /mcp` | Streamable HTTP JSON-RPC 2.0 MCP server |

---

## Development & Deployment

```bash
npm run build   # Validate all 18 styles and build site/styles.json
npm test        # Run schema, HTTP, MCP, and syntax verification
npm run types   # Regenerate worker-configuration.d.ts via Wrangler
npm run dev     # Start local Cloudflare Worker dev server
npm run deploy  # Build, test, and deploy to vlog.dreytools.com
```

### Add a New Style (`V-19+`)
1. Append the style object to `STYLES` in `data/styles.js` (ensure `a_roll_pct + b_roll_pct + screen_or_graphic_pct === 100` and contiguous `beats` from `0` to `100`).
2. Run `npm run build && npm test`.
3. Commit, push, and deploy with `npm run deploy`.
