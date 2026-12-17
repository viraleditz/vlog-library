import { FAMILIES, STYLES } from "./styles.js";

export const SITE_URL = "https://vlog.dreytools.com";
export const REPO_URL = "https://github.com/viraleditz/vlog-library";
export const ORG_NAME = "Viral Editz";

export function findStyle(idOrSlug) {
  if (!idOrSlug) return null;
  const q = String(idOrSlug).trim().toLowerCase();
  return (
    STYLES.find((s) => s.id.toLowerCase() === q || s.slug.toLowerCase() === q) ||
    null
  );
}

export function getFamilyName(familyId) {
  const fam = FAMILIES.find((f) => f.id === familyId);
  return fam ? fam.name : familyId;
}

export function filterStyles({ family, aspect, pacing, effort, ai_level, query } = {}) {
  let list = [...STYLES];
  if (family && family !== "all") {
    list = list.filter((s) => s.family === family);
  }
  if (aspect && aspect !== "all") {
    list = list.filter((s) => s.format.aspect === aspect || s.format.aspect === "both");
  }
  if (pacing && pacing !== "all") {
    list = list.filter((s) => s.pacing === pacing);
  }
  if (effort && effort !== "all") {
    list = list.filter((s) => s.effort === effort);
  }
  if (ai_level && ai_level !== "all") {
    list = list.filter((s) => s.ai_editability.tier === ai_level);
  }
  if (query && String(query).trim()) {
    const q = String(query).trim().toLowerCase();
    list = list.filter((s) => {
      const hay = [
        s.id,
        s.slug,
        s.name,
        s.tagline,
        s.reference_feel,
        getFamilyName(s.family),
        ...s.best_for,
        ...s.ai_editability.recommended_stack
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }
  return list;
}

export function recommendStyles({
  goal = "",
  duration_seconds,
  aspect,
  gear,
  energy,
  ai_automation_priority = true
} = {}) {
  const q = String(goal || "").toLowerCase();
  const targetDur = Number(duration_seconds) > 0 ? Number(duration_seconds) : null;

  const scored = STYLES.map((s) => {
    let score = 0;
    const reasons = [];

    if (aspect && aspect !== "any") {
      if (s.format.aspect === aspect) {
        score += 30;
        reasons.push(`Exact ${aspect} aspect fit`);
      } else if (s.format.aspect === "both") {
        score += 18;
        reasons.push(`Supports ${aspect}`);
      } else {
        score -= 20;
      }
    }

    if (gear && gear !== "any") {
      if (s.effort === gear) {
        score += 22;
        reasons.push(`Built for ${gear.replace("-", " ")} capture`);
      } else if (gear === "solo-phone" && s.effort === "planned") {
        score -= 10;
      }
    }

    if (energy && energy !== "any") {
      if (s.pacing === energy) {
        score += 20;
        reasons.push(`Matches ${energy} pacing`);
      }
    }

    if (targetDur) {
      if (targetDur >= s.format.runtime_sec.min && targetDur <= s.format.runtime_sec.max) {
        score += 22;
        reasons.push(`Ideal for ~${formatDuration(targetDur)} runtime`);
      } else {
        const dist = Math.min(
          Math.abs(targetDur - s.format.runtime_sec.min),
          Math.abs(targetDur - s.format.runtime_sec.max)
        );
        score -= Math.min(20, Math.round(dist / 60));
      }
    }

    if (ai_automation_priority) {
      score += s.ai_editability.score * 1.8;
      if (s.ai_editability.score >= 9) {
        reasons.push(`${s.ai_editability.automated_pct}% AI-automatable`);
      }
    }

    if (q) {
      const hay = `${s.name} ${s.tagline} ${s.best_for.join(" ")} ${s.reference_feel}`.toLowerCase();
      const words = q.split(/\s+/).filter((w) => w.length > 2);
      let hits = 0;
      for (const w of words) {
        if (hay.includes(w)) hits++;
      }
      if (hits > 0) {
        score += Math.min(28, hits * 8);
        reasons.push("Matches your topic/goal keywords");
      }
    }

    return {
      style: s,
      score: Math.round(score),
      reasons: reasons.length ? reasons : [`Strong all-around ${getFamilyName(s.family)} format`]
    };
  });

  scored.sort((a, b) => b.score - a.score || b.style.ai_editability.score - a.style.ai_editability.score);
  return scored.slice(0, 3);
}

export function formatDuration(sec) {
  const total = Math.max(0, Math.round(Number(sec) || 0));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function buildScaledPlan(style, { topic = "My Vlog Episode", target_duration_seconds, notes = "", tool_target = "generic" } = {}) {
  const rawDur = Number(target_duration_seconds);
  const durationSec = rawDur > 0 ? Math.round(rawDur) : style.format.runtime_sec.ideal;
  const estCuts = Math.max(1, Math.round(durationSec / style.cut_rules.avg_shot_length_sec));
  const bRollSec = Math.round((durationSec * style.shot_recipe.b_roll_pct) / 100);
  const avgBRollHold = (style.shot_recipe.b_roll_hold_sec[0] + style.shot_recipe.b_roll_hold_sec[1]) / 2;
  const estBRollClips = Math.max(1, Math.round(bRollSec / Math.max(1, avgBRollHold)));

  const scaledBeats = style.beats.map((b) => {
    const startSec = Math.round((durationSec * b.pct_start) / 100);
    const endSec = Math.round((durationSec * b.pct_end) / 100);
    return {
      ...b,
      start_sec: startSec,
      end_sec: endSec,
      duration_sec: Math.max(1, endSec - startSec),
      timecode: `${formatDuration(startSec)}–${formatDuration(endSec)}`
    };
  });

  const beatMarkdown = [
    `# ${style.id} · ${style.name} — Vlog Plan`,
    `**Topic:** ${topic}`,
    `**Target Duration:** ${formatDuration(durationSec)} (${durationSec}s) | **Aspect:** ${style.format.aspect} (${style.format.resolution} @ ${style.format.fps}fps)`,
    `**Estimated Total Cuts:** ~${estCuts} cuts (${style.cut_rules.avg_shot_length_sec}s avg shot length) | **B-Roll Clips Needed:** ~${estBRollClips}+`,
    notes ? `**Notes:** ${notes}` : null,
    "",
    "## Timestamped Beat Sheet",
    ...scaledBeats.map(
      (b, idx) =>
        `### ${idx + 1}. [${b.timecode}] ${b.label} (${b.pct_end - b.pct_start}%)\n- **Goal:** ${b.goal}\n- **Camera:** ${b.camera}\n- **Cut Rule:** ${b.cut_rule}\n- **Audio Cue:** ${b.audio_cue}\n- **AI Edit Instruction:** ${b.ai_instruction}`
    ),
    "",
    "## Pre-Shoot Shot & Audio Checklist",
    ...style.preshoot_checklist.map((item) => `- [ ] ${item}`),
    "",
    "## Do Not Do (Breaks This Style)",
    ...style.avoid.map((item) => `- ${item}`)
  ]
    .filter((x) => x !== null)
    .join("\n");

  const editPrompt = renderEditTemplatePrompt(style, {
    topic,
    target_duration_seconds: durationSec,
    transcript_summary: notes,
    tool_target
  });

  const scaledSpecJson = {
    style_id: style.id,
    style_name: style.name,
    topic,
    target_duration_sec: durationSec,
    aspect: style.format.aspect,
    resolution: style.format.resolution,
    fps: style.format.fps,
    estimated_cuts: estCuts,
    estimated_broll_clips: estBRollClips,
    cut_rules: style.cut_rules,
    shot_recipe: style.shot_recipe,
    audio_rules: style.audio_rules,
    visual_rules: style.visual_rules,
    beats: scaledBeats,
    source_spec: `${SITE_URL}/styles/${style.id}.json`
  };

  return {
    style_id: style.id,
    style_name: style.name,
    topic,
    target_duration_sec: durationSec,
    target_duration_formatted: formatDuration(durationSec),
    estimated_cuts: estCuts,
    estimated_broll_clips: estBRollClips,
    beats: scaledBeats,
    preshoot_checklist: style.preshoot_checklist,
    avoid: style.avoid,
    beat_sheet_markdown: beatMarkdown,
    ai_edit_prompt: editPrompt,
    scaled_spec_json: scaledSpecJson
  };
}

export function renderEditTemplatePrompt(
  style,
  {
    topic = "[INSERT YOUR VLOG TOPIC]",
    target_duration_seconds,
    transcript_summary = "",
    tool_target = "generic"
  } = {}
) {
  const durationSec =
    Number(target_duration_seconds) > 0
      ? Math.round(Number(target_duration_seconds))
      : style.format.runtime_sec.ideal;

  const beatsLines = style.beats
    .map((b) => {
      const start = formatDuration(Math.round((durationSec * b.pct_start) / 100));
      const end = formatDuration(Math.round((durationSec * b.pct_end) / 100));
      return `- [${start}–${end}] ${b.label}: ${b.ai_instruction} (Cut rule: ${b.cut_rule}; Audio: ${b.audio_cue})`;
    })
    .join("\n");

  const stepsLines = style.ai_steps
    .map((st) => `${st.step}. [${st.owner}] ${st.title} (${st.tool}): ${st.instruction}`)
    .join("\n");

  let toolBlock = "";
  if (tool_target === "ffmpeg") {
    toolBlock = `\nTARGET TOOLING (FFMPEG / CLI):\n- Use exact pipeline hint: ${style.ai_editability.ffmpeg_hint}\n- Output container: MP4 H.264/AAC, ${style.format.resolution}, ${style.format.fps}fps, ${style.audio_rules.target_lufs} LUFS, ${style.audio_rules.true_peak_db} dBTP.`;
  } else if (tool_target === "agentic-cuts") {
    toolBlock = `\nTARGET TOOLING (AGENTIC CUTS / HYPERFRAMES):\n- Load style spec ${style.id} (${style.slug}) from ${SITE_URL}/styles/${style.id}.json.\n- Render any motion cards/titles via HyperFrames or transparent overlays matching ${style.visual_rules.caption_style}.\n- Respect exact silence threshold (${style.cut_rules.silence_trim_ms}ms) and loudness (${style.audio_rules.target_lufs} LUFS).`;
  } else if (tool_target === "descript") {
    toolBlock = `\nTARGET TOOLING (DESCRIPT / TEXT EDITOR):\n- Auto-shorten word gaps > ${style.cut_rules.silence_trim_ms}ms.\n- Filler word policy: ${style.cut_rules.filler_word_removal}.\n- Apply Studio Sound lightly if outdoors, then export master at ${style.audio_rules.target_lufs} LUFS.`;
  } else if (tool_target === "resolve-premiere") {
    toolBlock = `\nTARGET TOOLING (DAVINCI RESOLVE / PREMIERE XML):\n- Output an FCPXML / EDL with separate tracks: V1 A-Roll, V2 B-Roll (${style.shot_recipe.b_roll_pct}%), V3 Graphics/Captions, A1 Voice, A2 Room/SFX, A3 Music Bed.\n- Apply ${style.cut_rules.j_l_cut_offset_ms}ms J/L-cut overlaps between scenes.`;
  }

  return `EDIT THIS VLOG USING TEMPLATE ${style.id} (${style.name})
Source Spec: ${SITE_URL}/styles/${style.id}.json

PROJECT BRIEF
- Topic / Premise: ${topic}
- Format: ${style.format.aspect} (${style.format.resolution} @ ${style.format.fps}fps)
- Target Runtime: ${formatDuration(durationSec)} (${durationSec}s)
- Vibe: ${style.tagline}
${transcript_summary ? `- Footage / Notes: ${transcript_summary}` : "- Footage / Notes: [Paste transcript, clip list, or folder path here]"}

HARD EDITING RULES (FOLLOW TO THE LETTER)
1. PACING & CUTS
- Average Shot Length: ${style.cut_rules.avg_shot_length_sec}s (~${style.cut_rules.cuts_per_min} cuts/min)
- Max Static Shot Hold: ${style.cut_rules.max_static_shot_sec}s
- Silence Trim Threshold: ${style.cut_rules.silence_trim_ms}ms | Filler Words: ${style.cut_rules.filler_word_removal}
- J/L-Cut Overlap: ${style.cut_rules.j_l_cut_offset_ms}ms
- Primary Transition: ${style.cut_rules.primary_transition}
- Rhythm Rule: ${style.cut_rules.rhythm_note}

2. SHOT MIX & FRAMING
- Mix: ${style.shot_recipe.a_roll_pct}% A-Roll / ${style.shot_recipe.b_roll_pct}% B-Roll / ${style.shot_recipe.screen_or_graphic_pct}% Screen or Graphics
- B-Roll Hold Window: ${style.shot_recipe.b_roll_hold_sec[0]}s–${style.shot_recipe.b_roll_hold_sec[1]}s
- Framing & Movement: ${style.shot_recipe.camera_movement}. ${style.shot_recipe.framing_notes}

3. AUDIO MIX
- Master Loudness: ${style.audio_rules.target_lufs} LUFS | True Peak: ${style.audio_rules.true_peak_db} dBTP
- Music Under Voice: ${style.audio_rules.music_bed_db_under_voice} dB | Music Solo: ${style.audio_rules.music_bed_db_solo} dB
- Keep Room Tone: ${style.audio_rules.room_tone_keep ? "YES" : "NO"} | Beat Sync: ${style.audio_rules.beat_sync ? "YES" : "NO"} | SFX Density: ${style.audio_rules.sfx_density}
- Sound Rule: ${style.audio_rules.sound_notes}

4. VISUALS & CAPTIONS
- Captions Enabled: ${style.visual_rules.caption_enabled ? "YES" : "NO"}
- Caption Spec: ${style.visual_rules.caption_style} | Placement: ${style.visual_rules.caption_placement} | Max Words/Line: ${style.visual_rules.max_words_per_line}
- Chapter Cards: ${style.visual_rules.chapter_cards}

5. TIMELINE BEATS (SCALED TO ${formatDuration(durationSec)})
${beatsLines}

6. EXECUTION PIPELINE
${stepsLines}
${toolBlock}

7. DO NOT DO
${style.avoid.map((a) => `- ${a}`).join("\n")}

DELIVERABLES TO OUTPUT FIRST
1. A timestamped EDL / paper edit mapping my clips to each beat above.
2. Any missing B-roll or short voiceover pickup lines needed to hit the cut ratios.
3. Exact FFmpeg/XML/edit instructions or final rendered file matching every number above.`;
}

export function renderStyleMarkdown(style) {
  const familyName = getFamilyName(style.family);
  const lines = [
    `# ${style.id}: ${style.name}`,
    `> ${style.tagline}`,
    "",
    `- **Family:** ${familyName} (\`${style.family}\`)`,
    `- **Format:** ${style.format.aspect} · ${style.format.resolution} @ ${style.format.fps}fps`,
    `- **Ideal Runtime:** ${formatDuration(style.format.runtime_sec.ideal)} (range ${formatDuration(style.format.runtime_sec.min)}–${formatDuration(style.format.runtime_sec.max)})`,
    `- **Effort:** ${style.effort} | **Pacing:** ${style.pacing}`,
    `- **AI Editability:** ${style.ai_editability.score}/10 (${style.ai_editability.automated_pct}% automated — ${style.ai_editability.tier})`,
    `- **Platforms:** ${style.format.platforms.join(", ")}`,
    `- **Reference Feel:** ${style.reference_feel}`,
    `- **JSON Spec:** ${SITE_URL}/styles/${style.id}.json | **Copy-Paste Template:** ${SITE_URL}/templates/${style.id}.txt`,
    "",
    "## Best For",
    ...style.best_for.map((b) => `- ${b}`),
    "",
    "## Cut & Pacing Rules",
    "| Metric | Spec |",
    "|---|---|",
    `| Avg Shot Length | ${style.cut_rules.avg_shot_length_sec}s |`,
    `| Cuts Per Minute | ${style.cut_rules.cuts_per_min} |`,
    `| Max Static Hold | ${style.cut_rules.max_static_shot_sec}s |`,
    `| Silence Trim | ${style.cut_rules.silence_trim_ms}ms |`,
    `| Filler Removal | ${style.cut_rules.filler_word_removal} |`,
    `| J/L-Cut Offset | ${style.cut_rules.j_l_cut_offset_ms}ms |`,
    `| Primary Transition | ${style.cut_rules.primary_transition} |`,
    "",
    `**Rhythm Note:** ${style.cut_rules.rhythm_note}`,
    "",
    "## Shot Recipe",
    `- **Mix:** ${style.shot_recipe.a_roll_pct}% A-Roll / ${style.shot_recipe.b_roll_pct}% B-Roll / ${style.shot_recipe.screen_or_graphic_pct}% Screen or Graphics`,
    `- **B-Roll Hold:** ${style.shot_recipe.b_roll_hold_sec[0]}s–${style.shot_recipe.b_roll_hold_sec[1]}s`,
    `- **Lens Feel:** ${style.shot_recipe.lens_feel}`,
    `- **Camera Movement:** ${style.shot_recipe.camera_movement}`,
    `- **Framing:** ${style.shot_recipe.framing_notes}`,
    "",
    "## Audio & Sound Design",
    `- **Target Loudness:** ${style.audio_rules.target_lufs} LUFS (${style.audio_rules.true_peak_db} dBTP)`,
    `- **Music Ducking:** ${style.audio_rules.music_bed_db_under_voice} dB under voice / ${style.audio_rules.music_bed_db_solo} dB solo`,
    `- **SFX Density:** ${style.audio_rules.sfx_density} | **Keep Room Tone:** ${style.audio_rules.room_tone_keep} | **Beat Sync:** ${style.audio_rules.beat_sync}`,
    `- **Notes:** ${style.audio_rules.sound_notes}`,
    "",
    "## Visual Grade & Captions",
    `- **Color Grade:** ${style.visual_rules.color_grade}`,
    `- **Captions:** ${style.visual_rules.caption_enabled ? "Enabled" : "Off"} — ${style.visual_rules.caption_style} (${style.visual_rules.caption_placement}, max ${style.visual_rules.max_words_per_line} words/line)`,
    `- **Chapter Cards:** ${style.visual_rules.chapter_cards} | **Graphic Density:** ${style.visual_rules.graphic_density}`,
    "",
    "## Narrative Beats",
    ...style.beats.map(
      (b) =>
        `### ${b.label} (${b.pct_start}%–${b.pct_end}%)\n- **Goal:** ${b.goal}\n- **Camera:** ${b.camera}\n- **Cut Rule:** ${b.cut_rule}\n- **Audio Cue:** ${b.audio_cue}\n- **AI Instruction:** ${b.ai_instruction}`
    ),
    "",
    "## AI Editability & Pipeline",
    `- **AI Handles:** ${style.ai_editability.ai_handles.join("; ")}`,
    `- **Human Handles:** ${style.ai_editability.human_handles.join("; ")}`,
    `- **Recommended Stack:** ${style.ai_editability.recommended_stack.join(", ")}`,
    `- **FFmpeg Hint:** \`${style.ai_editability.ffmpeg_hint}\``,
    "",
    ...style.ai_steps.map((st) => `${st.step}. **${st.title}** [${st.owner} · ${st.tool}] — ${st.instruction}`),
    "",
    "## Pre-Shoot Checklist",
    ...style.preshoot_checklist.map((item) => `- [ ] ${item}`),
    "",
    "## What Ruins This Style",
    ...style.avoid.map((item) => `- ${item}`),
    "",
    "## Ready-to-Paste AI Edit Template",
    "```text",
    renderEditTemplatePrompt(style),
    "```"
  ];
  return lines.join("\n");
}

export function renderLlmsTxt(styles = STYLES) {
  const indexRows = styles
    .map(
      (s) =>
        `- ${s.id} (${s.slug}): ${s.name} [${s.format.aspect}, ${formatDuration(s.format.runtime_sec.ideal)}, ${s.pacing} pace, AI ${s.ai_editability.score}/10] — ${s.tagline}\n  JSON: ${SITE_URL}/styles/${s.id}.json | Markdown: ${SITE_URL}/styles/${s.id}.md | Copy-Paste Template: ${SITE_URL}/templates/${s.id}.txt`
    )
    .join("\n");

  return `# Vlog Studio (${SITE_URL}) — ${ORG_NAME}
> Public, AI-readable library of 18 deeply analyzed vlog styles, pre-shoot planners, and copy-paste AI editing templates.

## Connect via Remote MCP
- MCP Streamable HTTP Endpoint: ${SITE_URL}/mcp
- MCP Tools:
  - list_vlog_styles(family?, aspect?, pacing?, effort?, ai_level?, query?)
  - get_vlog_style(id, format?)
  - recommend_vlog_style(goal?, duration_seconds?, aspect?, gear?, energy?, ai_automation_priority?)
  - generate_vlog_plan(style_id, topic, target_duration_seconds?, notes?)
  - get_ai_edit_template(style_id, topic?, target_duration_seconds?, transcript_summary?, tool_target?)

## Direct Machine-Readable Endpoints (CORS Open)
- Full JSON Catalog: ${SITE_URL}/styles.json
- Full Markdown Reference Dump: ${SITE_URL}/llms-full.txt
- Instant Vlog Plan API: ${SITE_URL}/api/plan?style=V-04&topic=My+Topic&duration=480&format=md
- Style Recommender API: ${SITE_URL}/api/recommend?aspect=9:16&gear=solo-phone&energy=fast
- Source Repository: ${REPO_URL}

## All 18 Vlog Styles (V-01 to V-18)
${indexRows}
`;
}

export function renderLlmsFullTxt(styles = STYLES) {
  return [
    `# Vlog Studio — Complete Style Reference (${SITE_URL})`,
    `Maintained by ${ORG_NAME} | Source: ${REPO_URL} | Remote MCP: ${SITE_URL}/mcp`,
    "",
    ...styles.map((s) => renderStyleMarkdown(s))
  ].join("\n\n---\n\n");
}
