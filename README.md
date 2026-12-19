# Vlog Studio v3 (`vlog.dreytools.com`)

Public, live-playing visual vlog studio, 2005–2026 History of Vlogging & Famous Creators Directory, interactive **"Make It Mine" Style Remixer**, executable edit exports, and **9-tool / 60-resource Remote MCP Server** — built by **Viral Editz** (`viraleditz/vlog-library`).

- **Live Site:** https://vlog.dreytools.com
- **Remote MCP Server:** https://vlog.dreytools.com/mcp
- **Claude Code CLI:** `claude mcp add --transport http vlog-library https://vlog.dreytools.com/mcp`
- **Agent Index:** https://vlog.dreytools.com/llms.txt
- **Creators & History JSON:** https://vlog.dreytools.com/creators.json
- **History Markdown:** https://vlog.dreytools.com/history.md

---

## What's Inside v3

1. **Live-Playing Visual Monitor Wall (28 Styles `V-01`–`V-28`):**
   - Every card plays live simultaneously in real cut cadence with creator-specific visual scenes, ticking timecodes, shot cycling, live caption overlays, and audio meters.
   - Includes **Casey Neistat** (`V-01`), **Life of Riza** (`V-02`), **Johnny Harris** (`V-03`), **Marc Lou** (`V-04`), **Airrack** (`V-05`), **Matt D'Avella** (`V-06`), **Ryan Trahan** (`V-07`), **Beta Squad** (`V-08`), **Mark Wiens** (`V-09`), **Alex Hormozi** (`V-10`), **Nathaniel Drew** (`V-11`), **MiniDV Archival** (`V-12`), **Daily 9:16 VO** (`V-13`), **Drey Thomas Measured Candid** (`V-14`), **Fast GRWM** (`V-15`), **Fireship / Split+IRL** (`V-16`), **Cleo Abram** (`V-17`), **Weekly Recap** (`V-18`), **Sam Sulek** (`V-19`), **Emma Chamberlain** (`V-20`), **Peter McKinnon / Sam Kolder** (`V-21`), **Yes Theory** (`V-22`), **GaryVee Backstage** (`V-23`), **Viral Editz Authority** (`V-24`), **Ryan Magin** (`V-25`), **Van Neistat** (`V-26`), **Gawx / Dan Mace** (`V-27`), and **David Dobrik 4:20** (`V-28`).
2. **Creators & History (2005–2026):**
   - 6 interactive vlogging eras from Bedroom Diary webcam jump cuts to Vertical/AI-Native workflows + 18 curated vloggers & filmmakers with YouTube references and camera/editing/audio DNA.
3. **"Make It Mine" Style Remixer:**
   - Blend any 2 creator styles, tweak cut speed (ASL), silence threshold, A/B-roll mix, music mode, LUFS, caption style, and brand notes with a live-updating monitor. Save custom templates (`MY-01`...) to `localStorage` and use them in the Live Wall, Planner, and Compare views.
4. **9-Tool Remote MCP Server (`https://vlog.dreytools.com/mcp`):**
   - `list_vlog_styles` · `get_vlog_style` · `recommend_vlog_style` · `generate_vlog_plan` · `get_ai_edit_template` · `get_executable_assets` · `list_vlog_creators_and_history` · `remix_vlog_style` · `compare_vlog_styles`
   - **60 MCP Resources:** `vlog://index`, `vlog://llms.txt`, `vlog://history`, `vlog://creators`, `vlog://style/V-01..V-28`, `vlog://skill/V-01..V-28`.
   - **3 MCP Prompts:** `plan_vlog`, `edit_vlog_with_ai`, `remix_creator_style`.

---

## Development & Deployment

```bash
npm run build   # Validate 28 styles/6 eras/18 creators, emit site/styles.json & sync site/lib/
npm test        # Full HTTP, remix, compare, 9-tool MCP, 60-resource, and syntax suite
npm run types   # Regenerate worker-configuration.d.ts via Wrangler
npm run deploy  # Build, test, and deploy to vlog.dreytools.com
```
