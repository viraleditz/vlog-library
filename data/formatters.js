import { FAMILIES, STYLES } from "./styles.js";
import { VLOG_ERAS, CREATOR_DIRECTORY } from "./history.js";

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

export function getEraLabel(eraId) {
  const era = VLOG_ERAS.find((e) => e.id === eraId);
  return era ? `${era.years} · ${era.title}` : eraId || "";
}

export function filterStyles({ family, aspect, pacing, effort, ai_level, creator, era, query } = {}) {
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
  if (era && era !== "all") {
    list = list.filter((s) => s.era === era);
  }
  if (creator && String(creator).trim()) {
    const c = String(creator).trim().toLowerCase();
    list = list.filter((s) => {
      const hay = [s.creators?.primary || "", ...(s.creators?.also_like || [])].join(" ").toLowerCase();
      return hay.includes(c);
    });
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
        s.creators?.primary || "",
        ...(s.creators?.also_like || []),
        getEraLabel(s.era),
        ...s.best_for,
        ...s.ai_editability.recommended_stack,
        ...(s.music_brief?.genres || [])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }
  return list;
}

export function filterCreatorsAndHistory({ focus = "all", era = "all", query = "" } = {}) {
  let eras = [...VLOG_ERAS];
  let creators = [...CREATOR_DIRECTORY];
  if (era && era !== "all") {
    eras = eras.filter((e) => e.id === era);
    creators = creators.filter((c) => c.era === era);
  }
  if (focus && focus !== "all") {
    creators = creators.filter((c) => c.category === focus);
  }
  if (query && String(query).trim()) {
    const q = String(query).trim().toLowerCase();
    creators = creators.filter((c) =>
      [c.name, c.category, c.style_id, c.signature_hook, c.editing_dna, c.why_study].join(" ").toLowerCase().includes(q)
    );
  }
  return { eras, creators };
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
      const hay = `${s.name} ${s.tagline} ${s.creators?.primary || ""} ${s.best_for.join(" ")} ${s.reference_feel}`.toLowerCase();
      const words = q.split(/\s+/).filter((w) => w.length > 2);
      let hits = 0;
      for (const w of words) {
        if (hay.includes(w)) hits++;
      }
      if (hits > 0) {
        score += Math.min(28, hits * 8);
        reasons.push("Matches your topic/creator keywords");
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

function toSmpteTimecode(seconds, fps = 30) {
  const safeFps = fps === 24 || fps === 30 || fps === 60 ? fps : 30;
  const totalFrames = Math.max(0, Math.round(seconds * safeFps));
  const f = totalFrames % safeFps;
  const totalSec = Math.floor(totalFrames / safeFps);
  const s = totalSec % 60;
  const m = Math.floor(totalSec / 60) % 60;
  const h = Math.floor(totalSec / 3600) + 1;
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
}

export function remixStyle(baseStyle, opts = {}) {
  if (!baseStyle) throw new Error("baseStyle is required");
  const blendStyle = opts.blend_with_id ? findStyle(opts.blend_with_id) : null;

  // Deep clone to keep base catalog immutable
  const s = JSON.parse(JSON.stringify(baseStyle));
  s.id = opts.custom_id || `${baseStyle.id}-MIX`;
  s.remixed_from = blendStyle ? [baseStyle.id, blendStyle.id] : [baseStyle.id];
  s.name = opts.custom_name && String(opts.custom_name).trim()
    ? String(opts.custom_name).trim()
    : blendStyle
      ? `${baseStyle.creators?.primary || baseStyle.name} × ${blendStyle.creators?.primary || blendStyle.name}`
      : `${baseStyle.name} (My Cut)`;
  s.slug = s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  // Apply secondary blend defaults if requested
  if (blendStyle) {
    s.cut_rules.avg_shot_length_sec = Number(
      ((baseStyle.cut_rules.avg_shot_length_sec + blendStyle.cut_rules.avg_shot_length_sec) / 2).toFixed(1)
    );
    s.cut_rules.silence_trim_ms = Math.round(
      (baseStyle.cut_rules.silence_trim_ms + blendStyle.cut_rules.silence_trim_ms) / 2
    );
    s.visual_rules.caption_enabled = blendStyle.visual_rules.caption_enabled;
    s.visual_rules.caption_style = blendStyle.visual_rules.caption_style;
    s.visual_rules.caption_placement = blendStyle.visual_rules.caption_placement;
    s.visual_rules.max_words_per_line = blendStyle.visual_rules.max_words_per_line;
    s.tagline = `Custom blend of ${baseStyle.id} (${baseStyle.creators?.primary || baseStyle.name}) + ${blendStyle.id} (${blendStyle.creators?.primary || blendStyle.name}).`;
    s.creators = {
      ...baseStyle.creators,
      primary: `${baseStyle.creators?.primary || baseStyle.name} × ${blendStyle.creators?.primary || blendStyle.name}`,
      also_like: [baseStyle.creators?.primary, blendStyle.creators?.primary].filter(Boolean)
    };
  }

  // Explicit user overrides
  if (opts.aspect === "16:9" || opts.aspect === "9:16") {
    s.format.aspect = opts.aspect;
    s.format.resolution = opts.aspect === "9:16" ? "1080x1920" : "1920x1080";
  }
  if (Number(opts.avg_shot_length_sec) >= 0.8) {
    s.cut_rules.avg_shot_length_sec = Number(Number(opts.avg_shot_length_sec).toFixed(1));
  }
  s.cut_rules.cuts_per_min = Math.max(1, Math.round(60 / Math.max(0.8, s.cut_rules.avg_shot_length_sec)));
  s.pacing =
    s.cut_rules.avg_shot_length_sec <= 2.6
      ? "fast"
      : s.cut_rules.avg_shot_length_sec <= 5.5
        ? "medium"
        : "slow";

  if (Number(opts.silence_trim_ms) >= 50) {
    s.cut_rules.silence_trim_ms = Math.round(Number(opts.silence_trim_ms));
  }

  // Normalize A / B / Screen percentages strictly to 100
  const hasMixOverride =
    opts.a_roll_pct !== undefined || opts.b_roll_pct !== undefined || opts.screen_or_graphic_pct !== undefined;
  if (hasMixOverride) {
    const a = Math.max(0, Number(opts.a_roll_pct ?? s.shot_recipe.a_roll_pct));
    const b = Math.max(0, Number(opts.b_roll_pct ?? s.shot_recipe.b_roll_pct));
    const g = Math.max(0, Number(opts.screen_or_graphic_pct ?? s.shot_recipe.screen_or_graphic_pct));
    const sum = a + b + g || 100;
    const normA = Math.round((a / sum) * 100);
    const normB = Math.round((b / sum) * 100);
    const normG = Math.max(0, 100 - normA - normB);
    s.shot_recipe.a_roll_pct = normA;
    s.shot_recipe.b_roll_pct = normB;
    s.shot_recipe.screen_or_graphic_pct = normG;
  }

  if (opts.music_mode === "none") {
    s.audio_rules.music_bed_db_under_voice = -99;
    s.audio_rules.music_bed_db_solo = -99;
    s.audio_rules.beat_sync = false;
    s.audio_rules.room_tone_keep = true;
    s.audio_rules.sound_notes = "No music bed — pure natural room/voice audio.";
    s.music_brief = { bpm_range: "0 BPM — NO MUSIC", genres: ["Pure room tone / voice"], search_keywords: ["no music"], sfx_kit: ["None"] };
  } else if (opts.music_mode === "subtle") {
    s.audio_rules.music_bed_db_under_voice = -21;
    s.audio_rules.music_bed_db_solo = -12;
    s.audio_rules.beat_sync = false;
    s.audio_rules.sound_notes = "Subtle background bed ducked cleanly to -21 dB under voice.";
  } else if (opts.music_mode === "beat-synced") {
    s.audio_rules.music_bed_db_under_voice = -18;
    s.audio_rules.music_bed_db_solo = -8;
    s.audio_rules.beat_sync = true;
    s.audio_rules.sound_notes = "Energetic beat-synced soundtrack ducked to -18 dB under voice, swelling to -8 dB solo.";
  }

  if (Number(opts.target_lufs) < 0 && Number(opts.target_lufs) >= -24) {
    s.audio_rules.target_lufs = Number(opts.target_lufs);
  }

  if (opts.caption_mode === "none") {
    s.visual_rules.caption_enabled = false;
    s.visual_rules.caption_style = "Off — no burned-in captions";
  } else if (opts.caption_mode === "centered-box") {
    s.visual_rules.caption_enabled = true;
    s.visual_rules.caption_style = "One title line in quotes inside a solid black box held full duration";
    s.visual_rules.caption_placement = "Dead center vertical/horizontal";
    s.visual_rules.max_words_per_line = 8;
  } else if (opts.caption_mode === "single-word-pop") {
    s.visual_rules.caption_enabled = true;
    s.visual_rules.caption_style = "Single-word bold sans-serif pop captions (high contrast)";
    s.visual_rules.caption_placement = "Center-lower safe zone";
    s.visual_rules.max_words_per_line = 1;
  } else if (opts.caption_mode === "3-word-reels") {
    s.visual_rules.caption_enabled = true;
    s.visual_rules.caption_style = "Bold 3-word sans-serif captions with keyword accent";
    s.visual_rules.caption_placement = "Lower-middle safe zone";
    s.visual_rules.max_words_per_line = 3;
  } else if (opts.caption_mode === "roast-notes") {
    s.visual_rules.caption_enabled = true;
    s.visual_rules.caption_style = "Sarcastic dry center editor-note overlays on awkward beats";
    s.visual_rules.caption_placement = "Center / upper-center popups";
    s.visual_rules.max_words_per_line = 5;
  } else if (opts.caption_mode === "diary-serif") {
    s.visual_rules.caption_enabled = true;
    s.visual_rules.caption_style = "Minimalist lowercase serif reflective diary subtitles";
    s.visual_rules.caption_placement = "Lower center subtle shadow";
    s.visual_rules.max_words_per_line = 9;
  }

  if (opts.color_grade && String(opts.color_grade).trim()) {
    s.visual_rules.color_grade = String(opts.color_grade).trim();
  }

  if (opts.brand_notes && String(opts.brand_notes).trim()) {
    s.custom_brand_notes = String(opts.brand_notes).trim();
    s.cut_rules.rhythm_note += ` | BRAND TWIST: ${s.custom_brand_notes}`;
  }

  return {
    style: s,
    ai_edit_prompt: renderEditTemplatePrompt(s, { transcript_summary: s.custom_brand_notes || "" }),
    agent_skill_md: renderAgentSkillMarkdown(s),
    ffmpeg_script: renderFfmpegScript(s),
    cmx_edl: renderCmxEdl(s, { topic: s.name })
  };
}

export function compareStyles(stylesList = []) {
  const rows = stylesList.map((s) => ({
    id: s.id,
    name: s.name,
    creator: s.creators?.primary || "Original Format",
    era: getEraLabel(s.era),
    aspect: s.format.aspect,
    ideal_runtime: formatDuration(s.format.runtime_sec.ideal),
    avg_shot_length_sec: s.cut_rules.avg_shot_length_sec,
    cuts_per_min: s.cut_rules.cuts_per_min,
    silence_trim_ms: s.cut_rules.silence_trim_ms,
    shot_mix: `${s.shot_recipe.a_roll_pct}/${s.shot_recipe.b_roll_pct}/${s.shot_recipe.screen_or_graphic_pct}%`,
    target_lufs: s.audio_rules.target_lufs,
    music_under_voice: s.audio_rules.music_bed_db_under_voice <= -90 ? "No Music (Room)" : `${s.audio_rules.music_bed_db_under_voice} dB`,
    captions: s.visual_rules.caption_enabled ? s.visual_rules.caption_style : "Off",
    ai_score: `${s.ai_editability.score}/10 (${s.ai_editability.automated_pct}%)`
  }));

  const key_differences = [];
  if (rows.length >= 2) {
    const fastest = [...rows].sort((a, b) => a.avg_shot_length_sec - b.avg_shot_length_sec)[0];
    const slowest = [...rows].sort((a, b) => b.avg_shot_length_sec - a.avg_shot_length_sec)[0];
    if (fastest.id !== slowest.id) {
      key_differences.push(`Fastest cut rhythm: ${fastest.id} (${fastest.avg_shot_length_sec}s ASL) vs. slowest: ${slowest.id} (${slowest.avg_shot_length_sec}s ASL).`);
    }
    const noMusic = rows.filter((r) => r.music_under_voice === "No Music (Room)").map((r) => r.id);
    if (noMusic.length) {
      key_differences.push(`Pure room audio (zero music bed): ${noMusic.join(", ")}.`);
    }
    const topAi = [...stylesList].sort((a, b) => b.ai_editability.automated_pct - a.ai_editability.automated_pct)[0];
    key_differences.push(`Highest AI automation: ${topAi.id} (${topAi.name}) at ${topAi.ai_editability.automated_pct}%.`);
  }
  return { count: rows.length, comparison: rows, key_differences };
}

export function renderFfmpegScript(style, { input = "raw.mp4", output, music = "bed.mp3" } = {}) {
  const outFile = output || `${style.id.toLowerCase()}-${style.slug}.mp4`;
  const [w, h] = style.format.resolution.split("x").map((n) => Number(n) || 1920);
  const fps = style.format.fps || 30;
  const silenceSec = (style.cut_rules.silence_trim_ms / 1000).toFixed(2);
  const hasMusic = style.audio_rules.music_bed_db_under_voice > -90;
  const scaleCrop = `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},fps=${fps}`;

  if (style.id === "V-14") {
    return `#!/usr/bin/env bash
set -euo pipefail
# ${style.id} — ${style.name} (Measured Spec)
# Source: ${SITE_URL}/styles/${style.id}.json
INPUT="\${1:-${input}}"
QUOTE="\${2:-\\"Wait why did we actually do this\\""}"
OUTPUT="\${3:-${outFile}}"

# Pure natural room sound at -14.6 LUFS (NO music, NO SFX)
ffmpeg -y -i "$INPUT" \\
  -vf "${scaleCrop},drawbox=x=(iw-w*0.86)/2:y=(ih-120)/2:w=iw*0.86:h=120:color=black@0.92:t=fill,drawtext=text='$QUOTE':fontcolor=white:fontsize=46:x=(w-text_w)/2:y=(h-text_h)/2" \\
  -af "loudnorm=I=${style.audio_rules.target_lufs}:TP=${style.audio_rules.true_peak_db}:LRA=7" \\
  -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -movflags +faststart "$OUTPUT"
`;
  }

  return `#!/usr/bin/env bash
set -euo pipefail
# ${style.id} — ${style.name} (${style.creators?.primary || "Custom"})
# Spec: ${style.format.aspect} ${w}x${h}@${fps} | ASL: ${style.cut_rules.avg_shot_length_sec}s | Silence > ${silenceSec}s | ${style.audio_rules.target_lufs} LUFS
# Source: ${SITE_URL}/styles/${style.id}.json

INPUT="\${1:-${input}}"
OUTPUT="\${2:-${outFile}}"
${hasMusic ? `MUSIC="\${3:-${music}}" # Optional background track (ducked to ${style.audio_rules.music_bed_db_under_voice} dB)` : "# Pure room/dialogue audio (no music bed)"}

ffmpeg -y -i "$INPUT" \\
  -vf "${scaleCrop}" \\
  -af "highpass=f=80,silenceremove=stop_periods=-1:stop_duration=${silenceSec}:stop_threshold=-38dB,loudnorm=I=${style.audio_rules.target_lufs}:TP=${style.audio_rules.true_peak_db}:LRA=9" \\
  -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -movflags +faststart "$OUTPUT"
${
  hasMusic
    ? `
# Optional music mix (ducked to ${style.audio_rules.music_bed_db_under_voice} dB):
# ffmpeg -y -i "$OUTPUT" -stream_loop -1 -i "$MUSIC" \\
#   -filter_complex "[1:a]volume=${style.audio_rules.music_bed_db_under_voice}dB[bed];[0:a][bed]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=${style.audio_rules.target_lufs}:TP=${style.audio_rules.true_peak_db}[aout]" \\
#   -map 0:v -map "[aout]" -c:v copy -c:a aac -b:a 192k "mixed-$OUTPUT"`
    : ""
}
`;
}

export function renderAgentSkillMarkdown(style) {
  const familyName = getFamilyName(style.family);
  return `# Style: ${style.id} — ${style.name}

> ${style.tagline}

- **Creator Inspiration:** ${style.creators?.primary || "Custom"}${style.creators?.youtube_url ? ` (${style.creators.youtube_url})` : ""}
- **Era:** ${getEraLabel(style.era)}
- **Family:** ${familyName} (\`${style.family}\`)
- **AI Editability:** ${style.ai_editability.score}/10 (${style.ai_editability.automated_pct}% automated)
${style.remixed_from ? `- **Remixed From:** ${style.remixed_from.join(" + ")}\n` : ""}
| Rule | Spec |
|---|---|
| Format | ${style.format.aspect} · ${style.format.resolution} @ ${style.format.fps}fps |
| Length | ideal ${formatDuration(style.format.runtime_sec.ideal)} (${formatDuration(style.format.runtime_sec.min)}–${formatDuration(style.format.runtime_sec.max)}) |
| Cut Cadence | ${style.cut_rules.avg_shot_length_sec}s ASL (~${style.cut_rules.cuts_per_min} cuts/min), max static ${style.cut_rules.max_static_shot_sec}s |
| Silence Trim | ${style.cut_rules.silence_trim_ms}ms · fillers: ${style.cut_rules.filler_word_removal} |
| Shot Mix | ${style.shot_recipe.a_roll_pct}% A-roll / ${style.shot_recipe.b_roll_pct}% B-roll / ${style.shot_recipe.screen_or_graphic_pct}% Screen or Gfx |
| J/L-Cut Overlap | ${style.cut_rules.j_l_cut_offset_ms}ms (${style.cut_rules.primary_transition}) |
| Captions | ${style.visual_rules.caption_enabled ? "ON" : "OFF"} — ${style.visual_rules.caption_style} (${style.visual_rules.caption_placement}) |
| Sound | ${style.audio_rules.target_lufs} LUFS (${style.audio_rules.true_peak_db} dBTP) · music under voice ${style.audio_rules.music_bed_db_under_voice} dB · room tone: ${style.audio_rules.room_tone_keep ? "keep" : "trim"} |

## Narrative Beats
${style.beats.map((b) => `- **${b.label} (${b.pct_start}%–${b.pct_end}%):** ${b.ai_instruction}`).join("\n")}

## Execution Order
${style.ai_steps.map((st) => `${st.step}. **${st.title}** (${st.owner} · ${st.tool}): ${st.instruction}`).join("\n")}

## Anti-Patterns (Reject on QC)
${style.avoid.map((a) => `- ${a}`).join("\n")}
${style.custom_brand_notes ? `\n## Brand Twist Notes\n${style.custom_brand_notes}\n` : ""}`;
}

export function renderCmxEdl(style, { topic = "Vlog Episode", target_duration_seconds } = {}) {
  const durationSec =
    Number(target_duration_seconds) > 0
      ? Math.round(Number(target_duration_seconds))
      : style.format.runtime_sec.ideal;
  const fps = style.format.fps || 30;

  const lines = [
    `TITLE: ${style.id}_${style.slug.toUpperCase()} - ${topic.slice(0, 48)}`,
    `FCM: NON-DROP FRAME`,
    ""
  ];

  let srcCursor = 0;
  style.beats.forEach((b, idx) => {
    const num = String(idx + 1).padStart(3, "0");
    const recStartSec = Math.round((durationSec * b.pct_start) / 100);
    const recEndSec = Math.round((durationSec * b.pct_end) / 100);
    const dur = Math.max(1, recEndSec - recStartSec);
    const srcIn = toSmpteTimecode(srcCursor, fps);
    const srcOut = toSmpteTimecode(srcCursor + dur, fps);
    const recIn = toSmpteTimecode(recStartSec, fps);
    const recOut = toSmpteTimecode(recEndSec, fps);
    srcCursor += dur;

    lines.push(`${num}  AX       V     C        ${srcIn} ${srcOut} ${recIn} ${recOut}`);
    lines.push(`* FROM CLIP NAME: BEAT_${String(idx + 1).padStart(2, "0")}_${b.id.toUpperCase()}`);
    lines.push(`* BEAT LABEL: ${b.label} (${b.pct_start}%-${b.pct_end}%)`);
    lines.push(`* CAMERA: ${b.camera}`);
    lines.push(`* CUT RULE: ${b.cut_rule}`);
    lines.push(`* AUDIO CUE: ${b.audio_cue}`);
    lines.push("");
  });

  return lines.join("\n");
}

function mapNotesToBeats(beats, notesText) {
  const cleaned = String(notesText || "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (cleaned.length <= 1) return null;
  const perBeat = Math.max(1, Math.ceil(cleaned.length / beats.length));
  return beats.map((b, i) => {
    const slice = cleaned.slice(i * perBeat, (i + 1) * perBeat);
    return slice.length ? `${b.label}: ${slice.join(" | ")}` : `${b.label}: (Assign matching B-roll / pickup lines)`;
  });
}

export function buildScaledPlan(
  style,
  { topic = "My Vlog Episode", target_duration_seconds, notes = "", tool_target = "generic" } = {}
) {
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

  const mappedNotes = mapNotesToBeats(scaledBeats, notes);

  const beatMarkdown = [
    `# ${style.id} · ${style.name} — Vlog Plan`,
    `**Creator Reference:** ${style.creators?.primary || "Custom"} | **Era:** ${getEraLabel(style.era)}`,
    `**Topic:** ${topic}`,
    `**Target Duration:** ${formatDuration(durationSec)} (${durationSec}s) | **Aspect:** ${style.format.aspect} (${style.format.resolution} @ ${style.format.fps}fps)`,
    `**Estimated Total Cuts:** ~${estCuts} cuts (${style.cut_rules.avg_shot_length_sec}s avg shot length) | **B-Roll Clips Needed:** ~${estBRollClips}+`,
    notes ? `**Footage / Transcript Notes:** ${notes}` : null,
    "",
    "## Hook Options (First 5 Seconds)",
    ...(style.hooks || []).map((hk, idx) => `${idx + 1}. **Visual:** ${hk.visual} — **Spoken:** "${hk.spoken}"`),
    "",
    "## Timestamped Beat Sheet",
    ...scaledBeats.map(
      (b, idx) =>
        `### ${idx + 1}. [${b.timecode}] ${b.label} (${b.pct_end - b.pct_start}%)\n- **Goal:** ${b.goal}\n- **Camera:** ${b.camera}\n- **Cut Rule:** ${b.cut_rule}\n- **Audio Cue:** ${b.audio_cue}\n- **AI Edit Instruction:** ${b.ai_instruction}`
    ),
    ...(mappedNotes ? ["", "## Suggested Clip / Transcript Mapping", ...mappedNotes.map((m) => `- ${m}`)] : []),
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
    creator_inspiration: style.creators?.primary || "Custom",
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
    scaled_spec_json: scaledSpecJson,
    ffmpeg_script: renderFfmpegScript(style),
    agent_skill_md: renderAgentSkillMarkdown(style),
    cmx_edl: renderCmxEdl(style, { topic, target_duration_seconds: durationSec })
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

  if (tool_target === "agent-skill-md") return renderAgentSkillMarkdown(style);
  if (tool_target === "cmx-edl") return renderCmxEdl(style, { topic, target_duration_seconds: durationSec });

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

  const mappedNotes = mapNotesToBeats(style.beats, transcript_summary);

  let toolBlock = "";
  if (tool_target === "ffmpeg") {
    toolBlock = `\nTARGET TOOLING (FFMPEG / CLI):\n- Pipeline hint: ${style.ai_editability.ffmpeg_hint}\n- Output: MP4 H.264/AAC, ${style.format.resolution}, ${style.format.fps}fps, ${style.audio_rules.target_lufs} LUFS, ${style.audio_rules.true_peak_db} dBTP.\n- Script endpoint: ${SITE_URL}/scripts/${style.id}.sh`;
  } else if (tool_target === "agentic-cuts") {
    toolBlock = `\nTARGET TOOLING (AGENTIC CUTS / HYPERFRAMES):\n- Load spec from ${SITE_URL}/styles/${style.id}.json\n- Drop-in skill file: ${SITE_URL}/skills/${style.id}.md\n- Enforce silence threshold (${style.cut_rules.silence_trim_ms}ms) and loudness (${style.audio_rules.target_lufs} LUFS).`;
  } else if (tool_target === "descript") {
    toolBlock = `\nTARGET TOOLING (DESCRIPT):\n- Auto-shorten word gaps > ${style.cut_rules.silence_trim_ms}ms | Filler policy: ${style.cut_rules.filler_word_removal}.\n- Export master at ${style.audio_rules.target_lufs} LUFS.`;
  } else if (tool_target === "resolve-premiere") {
    toolBlock = `\nTARGET TOOLING (DAVINCI RESOLVE / PREMIERE):\n- Import starter EDL from ${SITE_URL}/edl/${style.id}.edl with V1 A-Roll, V2 B-Roll (${style.shot_recipe.b_roll_pct}%), V3 Graphics, A1 Voice, A2 Room/SFX, A3 Music.\n- Apply ${style.cut_rules.j_l_cut_offset_ms}ms J/L-cuts.`;
  }

  return `EDIT THIS VLOG USING TEMPLATE ${style.id} (${style.name})
Creator DNA: ${style.creators?.primary || "Custom"}${style.remixed_from ? ` [REMIX: ${style.remixed_from.join(" + ")}]` : ""}
Source Spec: ${SITE_URL}/styles/${style.id}.json

PROJECT BRIEF
- Topic / Premise: ${topic}
- Format: ${style.format.aspect} (${style.format.resolution} @ ${style.format.fps}fps)
- Target Runtime: ${formatDuration(durationSec)} (${durationSec}s)
- Vibe: ${style.tagline}
${transcript_summary ? `- Footage / Brand Notes: ${transcript_summary}` : "- Footage / Notes: [Paste transcript, clip list, or folder path here]"}
${mappedNotes ? `\nPRE-MAPPED FOOTAGE NOTES:\n${mappedNotes.map((m) => `- ${m}`).join("\n")}` : ""}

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

3. AUDIO MIX & MUSIC BRIEF
- Master Loudness: ${style.audio_rules.target_lufs} LUFS | True Peak: ${style.audio_rules.true_peak_db} dBTP
- Music Under Voice: ${style.audio_rules.music_bed_db_under_voice} dB | Music Solo: ${style.audio_rules.music_bed_db_solo} dB
- Music Spec: ${style.music_brief?.bpm_range || "N/A"} | Genres: ${(style.music_brief?.genres || []).join(", ")}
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
  return [
    `# ${style.id}: ${style.name}`,
    `> ${style.tagline}`,
    "",
    `- **Creator Inspiration:** ${style.creators?.primary || "Original"}${style.creators?.also_like?.length ? ` (also like: ${style.creators.also_like.join(", ")})` : ""}`,
    `- **YouTube Reference:** ${style.creators?.youtube_url || SITE_URL}`,
    `- **Era:** ${getEraLabel(style.era)}`,
    `- **Family:** ${familyName} (\`${style.family}\`)`,
    `- **Format:** ${style.format.aspect} · ${style.format.resolution} @ ${style.format.fps}fps`,
    `- **Ideal Runtime:** ${formatDuration(style.format.runtime_sec.ideal)} (range ${formatDuration(style.format.runtime_sec.min)}–${formatDuration(style.format.runtime_sec.max)})`,
    `- **AI Editability:** ${style.ai_editability.score}/10 (${style.ai_editability.automated_pct}% automated — ${style.ai_editability.tier})`,
    `- **Endpoints:** [JSON](${SITE_URL}/styles/${style.id}.json) | [Prompt](${SITE_URL}/templates/${style.id}.txt) | [Skill](${SITE_URL}/skills/${style.id}.md) | [FFmpeg](${SITE_URL}/scripts/${style.id}.sh) | [EDL](${SITE_URL}/edl/${style.id}.edl)`,
    "",
    "## Why This Creator Style Works",
    style.creators?.why_famous || style.reference_feel,
    ...(style.creators?.signature_moves || []).map((m) => `- ${m}`),
    "",
    "## Hook Formulas (First 5 Seconds)",
    ...(style.hooks || []).map((hk, i) => `${i + 1}. **Visual:** ${hk.visual} — **Spoken:** "${hk.spoken}"`),
    "",
    "## Packaging & Title Alignment",
    `- **Title Formula:** ${style.packaging?.title_formula || ""}`,
    `- **Thumbnail Formula:** ${style.packaging?.thumbnail_formula || ""}`,
    `- **First 5s Match:** ${style.packaging?.first_5s_match || ""}`,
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
    "## Shot Recipe & Gear Matrix",
    `- **Mix:** ${style.shot_recipe.a_roll_pct}% A-Roll / ${style.shot_recipe.b_roll_pct}% B-Roll / ${style.shot_recipe.screen_or_graphic_pct}% Screen or Graphics`,
    `- **Phone Setup:** ${style.gear_matrix?.phone_setup || ""}`,
    `- **Pro Setup:** ${style.gear_matrix?.pro_setup || ""}`,
    `- **Mic / Light / Shutter:** ${style.gear_matrix?.mic_rule || ""} | ${style.gear_matrix?.lighting_rule || ""} | ${style.gear_matrix?.shutter_rule || ""}`,
    "",
    "## Audio & Music Brief",
    `- **Target Loudness:** ${style.audio_rules.target_lufs} LUFS (${style.audio_rules.true_peak_db} dBTP)`,
    `- **Music Ducking:** ${style.audio_rules.music_bed_db_under_voice} dB under voice / ${style.audio_rules.music_bed_db_solo} dB solo`,
    `- **BPM & Genres:** ${style.music_brief?.bpm_range || ""} — ${(style.music_brief?.genres || []).join(", ")}`,
    `- **SFX Kit:** ${(style.music_brief?.sfx_kit || []).join(", ")}`,
    "",
    "## Narrative Beats",
    ...style.beats.map(
      (b) => `### ${b.label} (${b.pct_start}%–${b.pct_end}%)\n- **Goal:** ${b.goal}\n- **Camera:** ${b.camera}\n- **Cut Rule:** ${b.cut_rule}\n- **Audio Cue:** ${b.audio_cue}\n- **AI Instruction:** ${b.ai_instruction}`
    ),
    "",
    "## Pre-Shoot Checklist",
    ...style.preshoot_checklist.map((item) => `- [ ] ${item}`),
    "",
    "## Ready-to-Paste AI Edit Template",
    "```text",
    renderEditTemplatePrompt(style),
    "```"
  ].join("\n");
}

export function renderHistoryMarkdown() {
  const eraBlocks = VLOG_ERAS.map(
    (e) =>
      `## ${e.years} — ${e.title}\n> ${e.vibe}\n- **Camera Tech:** ${e.camera_tech}\n- **Editing Leap:** ${e.editing_leap}\n- **Audio Signature:** ${e.audio_signature}\n- **Pioneers:** ${e.pioneers.join(", ")}\n- **Mapped Styles:** ${e.mapped_style_ids.join(", ")}`
  ).join("\n\n");

  const creatorBlocks = CREATOR_DIRECTORY.map(
    (c) =>
      `### ${c.name} (${c.category} · ${c.style_id})\n- **YouTube:** ${c.youtube_url}\n- **Hook:** ${c.signature_hook}\n- **Camera DNA:** ${c.camera_dna}\n- **Editing DNA:** ${c.editing_dna}\n- **Audio DNA:** ${c.audio_dna}\n- **Why Study:** ${c.why_study}`
  ).join("\n\n");

  return `# History of YouTube & Short-Form Vlogging (2005–2026)
> Curated by ${ORG_NAME} · ${SITE_URL}

${eraBlocks}

---

# Famous Vloggers & Filmmakers Directory (${CREATOR_DIRECTORY.length} Creators)

${creatorBlocks}
`;
}

export function renderLlmsTxt(styles = STYLES) {
  const indexRows = styles
    .map(
      (s) =>
        `- ${s.id} (${s.slug}): ${s.name} [Creator: ${s.creators?.primary || "Original"}, ${s.format.aspect}, ${formatDuration(s.format.runtime_sec.ideal)}, AI ${s.ai_editability.score}/10]\n  JSON: ${SITE_URL}/styles/${s.id}.json | Prompt: ${SITE_URL}/templates/${s.id}.txt | Skill: ${SITE_URL}/skills/${s.id}.md | FFmpeg: ${SITE_URL}/scripts/${s.id}.sh | EDL: ${SITE_URL}/edl/${s.id}.edl`
    )
    .join("\n");

  return `# Vlog Studio (${SITE_URL}) — ${ORG_NAME}
> Public, live-visual library of ${styles.length} creator-backed vlog styles (V-01..V-${String(styles.length).padStart(2, "0")}), History of Vlogging (2005–2026), Famous Vloggers & Filmmakers Directory, interactive "Make It Mine" Style Remixer, executable exports, and 9-tool Remote MCP.

## Connect via Remote MCP
- MCP Streamable HTTP Endpoint: ${SITE_URL}/mcp
- Claude Code CLI: claude mcp add --transport http vlog-library ${SITE_URL}/mcp
- MCP Tools (9):
  - list_vlog_styles(family?, aspect?, pacing?, effort?, ai_level?, creator?, era?, query?)
  - get_vlog_style(id, format?)
  - recommend_vlog_style(goal?, duration_seconds?, aspect?, gear?, energy?, ai_automation_priority?)
  - generate_vlog_plan(style_id, topic, target_duration_seconds?, notes?)
  - get_ai_edit_template(style_id, topic?, target_duration_seconds?, transcript_summary?, tool_target?)
  - get_executable_assets(style_id, asset, topic?, target_duration_seconds?)
  - list_vlog_creators_and_history(focus?, era?, query?)
  - remix_vlog_style(base_style_id, blend_with_id?, custom_name?, aspect?, avg_shot_length_sec?, silence_trim_ms?, a_roll_pct?, b_roll_pct?, music_mode?, target_lufs?, caption_mode?, brand_notes?, output_format?)
  - compare_vlog_styles(style_ids)

## Direct Machine-Readable Endpoints (CORS Open)
- Full JSON Catalog: ${SITE_URL}/styles.json
- Creators & Vlogging History JSON: ${SITE_URL}/creators.json
- Vlogging History & Creator DNA Markdown: ${SITE_URL}/history.md
- Full Markdown Reference Dump: ${SITE_URL}/llms-full.txt
- Programmatic Style Remixer: ${SITE_URL}/api/remix?base=V-01&blend=V-25&name=My+Vlog
- Side-by-Side Comparison API: ${SITE_URL}/api/compare?ids=V-01,V-20,V-25
- Instant Vlog Plan API: ${SITE_URL}/api/plan?style=V-04&topic=My+Topic&duration=480&format=md
- Source Repository: ${REPO_URL}

## All ${styles.length} Vlog Styles
${indexRows}
`;
}

export function renderLlmsFullTxt(styles = STYLES) {
  return [
    `# Vlog Studio — Complete Style & History Reference (${SITE_URL})`,
    `Maintained by ${ORG_NAME} | Source: ${REPO_URL} | Remote MCP: ${SITE_URL}/mcp`,
    renderHistoryMarkdown(),
    ...styles.map((s) => renderStyleMarkdown(s))
  ].join("\n\n---\n\n");
}
