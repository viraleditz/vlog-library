# Vlog Studio (`vlog.dreytools.com`)

Public, AI-readable vlog style library, live cut-rhythm simulator, pre-shoot planner, executable edit exports, and remote MCP server — built by **Viral Editz** (`viraleditz/vlog-library`).

- **Live Site:** https://vlog.dreytools.com
- **Remote MCP Server:** https://vlog.dreytools.com/mcp
- **Claude Code CLI:** `claude mcp add --transport http vlog-library https://vlog.dreytools.com/mcp`
- **Agent Index:** https://vlog.dreytools.com/llms.txt
- **Full Catalog JSON:** https://vlog.dreytools.com/styles.json

---

## What It Includes

24 deeply analyzed vlog styles (`V-01` through `V-24`) across 6 families (4 per family):

- **Cinematic & Visual Story:** `V-01` Kinetic City, `V-02` Slow Aesthetic / Silent Mood, `V-03` Mini-Doc / Visual Essay, `V-21` B-Roll Speed-Ramp Coffee & Gear
- **Builder, Founder & Day-in-the-Life:** `V-04` Founder Build-in-Public, `V-05` 24-Hour Sprint, `V-06` Desk-to-World Hybrid Routine, `V-23` Event / Conference / Backstage Recap
- **High-Retention YouTube Story:** `V-07` Three-Act Quest, `V-08` Group Hangout / Comedy Chaos, `V-09` Travel & Food Discovery, `V-20` Self-Aware Zoom-Cut Comedy Diary, `V-22` Stranger-Driven Adventure
- **Raw, Authentic & Conversational:** `V-10` Walk-and-Talk / Car Confessional, `V-11` Sit-Down Diary, `V-12` Uncut Lo-Fi / Camcorder, `V-19` Raw Gym / Car Uncut Monologue
- **Short-Form Vertical (9:16):** `V-13` 30–60s Voiceover Micro-Vlog, `V-14` Handheld Moment + Single Caption (measured spec), `V-15` Fast "Come With Me" / GRWM, `V-24` Founder / Client Authority Micro-Vlog
- **Hybrid & AI-Native:** `V-16` Split-Screen / Screen + IRL Build, `V-17` Chapter-Card & Motion-Annotated, `V-18` Condensed Week-in-5-Minutes Recap

Every style specifies:
- Cut cadence (ASL, cuts/min, max static hold, silence trim ms, J/L-cut overlap)
- A/B-roll/graphic ratios, LUFS & music ducking dB, and music/SFX brief (BPM, genres, SFX kit)
- 3 plug-and-play hook formulas, title/thumbnail packaging alignment, and phone-vs-pro gear matrix
- Proportional narrative beats (`0%`–`100%`) + live interactive Cut & Pacing Simulator
- Executable exports: copy-paste AI prompt (`.txt`), runnable FFmpeg starter (`.sh`), drop-in Agent Skill (`.md`), and Resolve/Premiere CMX 3600 (`.edl`)

---

## Connect via Remote MCP

**Claude Code CLI:**
```bash
claude mcp add --transport http vlog-library https://vlog.dreytools.com/mcp
```

**JSON Config (Cursor / Codex / Antigravity):**
```json
{
  "mcpServers": {
    "vlog-library": {
      "url": "https://vlog.dreytools.com/mcp"
    }
  }
}
```

### Exposed MCP Tools (6)
- `list_vlog_styles` — Filter all 24 styles by family, aspect (`16:9` / `9:16`), pacing, gear effort, AI tier, or keyword.
- `get_vlog_style` — Full Markdown dossier or structured JSON for any `V-01..V-24` (or slug).
- `recommend_vlog_style` — Top 3 matches from goal, duration, aspect, gear, and energy.
- `generate_vlog_plan` — Scaled `MM:SS–MM:SS` beat sheet, hooks, cut/B-roll counts, shot list, and filled AI prompt.
- `get_ai_edit_template` — Copy-pasteable AI edit prompt for `generic`, `ffmpeg`, `agentic-cuts`, `descript`, `resolve-premiere`, `agent-skill-md`, or `cmx-edl`.
- `get_executable_assets` — Pull runnable FFmpeg `.sh`, drop-in `SKILL.md`, CMX 3600 `.edl`, or hooks & packaging JSON.

---

## Public HTTP Endpoints (Open CORS)

| Endpoint | Description |
|---|---|
| `GET /health` | Service status, version, style & tool count |
| `GET /llms.txt` | Concise AI agent directory of all 24 styles |
| `GET /llms-full.txt` | Complete Markdown reference dump of every style |
| `GET /styles.json` | Full JSON catalog |
| `GET /v/:id` | Shareable redirect to `/#V-XX` |
| `GET /styles/:id.json` | Single style JSON + computed edit prompt |
| `GET /styles/:id.md` | Single style Markdown dossier |
| `GET /templates/:id.txt` | Copy-paste AI edit prompt (`?topic=...&duration=480&tool=ffmpeg`) |
| `GET /skills/:id.md` | Drop-in Agent `SKILL.md` rule card |
| `GET /scripts/:id.sh` | Runnable FFmpeg bash starter |
| `GET /edl/:id.edl` | CMX 3600 `.edl` timeline for Resolve / Premiere |
| `GET /api/plan` | Scaled vlog plan (`?style=V-04&topic=...&duration=480&format=md`) |
| `GET /api/recommend` | Style recommender (`?aspect=9:16&gear=solo-phone&energy=fast`) |
| `POST /mcp` | Streamable HTTP JSON-RPC 2.0 MCP server (also testable live in the web UI) |

---

## Development & Deployment

```bash
npm run build   # Validate all 24 styles, emit site/styles.json, sync site/lib/
npm test        # Run schema, HTTP, executable assets, MCP (6 tools / 50 resources), and syntax tests
npm run types   # Regenerate worker-configuration.d.ts via Wrangler
npm run dev     # Start local Cloudflare Worker dev server
npm run deploy  # Build, test, and deploy to vlog.dreytools.com
```
