import { FAMILIES, STYLES } from "./styles.js";
import { VLOG_ERAS, CREATOR_DIRECTORY } from "./history.js";

export const SITE_URL = "https://vlog.dreytools.com";
export const REPO_URL = "https://github.com/viraleditz/vlog-library";
export const ORG_NAME = "Viral Editz";

export function findStyle(idOrSlug) {
  if (!idOrSlug) return null;
  const lookup = String(idOrSlug).trim().toLowerCase();
  return (
    STYLES.find((styleItem) => styleItem.id.toLowerCase() === lookup || styleItem.slug.toLowerCase() === lookup) ||
    null
  );
}

export function getFamilyName(familyId) {
  const family = FAMILIES.find((item) => item.id === familyId);
  return family ? family.name : familyId;
}

export function getEraLabel(eraId) {
  const era = VLOG_ERAS.find((item) => item.id === eraId);
  return era ? `${era.years} | ${era.title}` : eraId || "";
}

export function filterStyles({ family, aspect, pacing, effort, ai_level, creator, era, platform, query } = {}) {
  let matched = [...STYLES];
  if (family && family !== "all") {
    matched = matched.filter((styleItem) => styleItem.family === family);
  }
  if (aspect && aspect !== "all") {
    matched = matched.filter((styleItem) => styleItem.format.aspect === aspect || styleItem.format.aspect === "both");
  }
  if (platform && platform !== "all") {
    const platQuery = String(platform).trim().toLowerCase();
    matched = matched.filter((styleItem) =>
      (styleItem.platform_tags || []).some((tag) => tag.toLowerCase().includes(platQuery))
    );
  }
  if (pacing && pacing !== "all") {
    matched = matched.filter((styleItem) => styleItem.pacing === pacing);
  }
  if (effort && effort !== "all") {
    matched = matched.filter((styleItem) => styleItem.effort === effort);
  }
  if (ai_level && ai_level !== "all") {
    matched = matched.filter((styleItem) => styleItem.ai_editability.tier === ai_level);
  }
  if (era && era !== "all") {
    matched = matched.filter((styleItem) => styleItem.era === era);
  }
  if (creator && String(creator).trim()) {
    const creatorQuery = String(creator).trim().toLowerCase();
    matched = matched.filter((styleItem) => {
      const reelHandles = (styleItem.reel_creators || []).map((rc) => `${rc.name} ${rc.handle}`).join(" ");
      const haystack = [
        styleItem.creators?.primary || "",
        ...(styleItem.creators?.also_like || []),
        reelHandles
      ].join(" ").toLowerCase();
      return haystack.includes(creatorQuery);
    });
  }
  if (query && String(query).trim()) {
    const searchQuery = String(query).trim().toLowerCase();
    matched = matched.filter((styleItem) => {
      const reelHandles = (styleItem.reel_creators || []).map((rc) => `${rc.name} ${rc.handle}`).join(" ");
      const haystack = [
        styleItem.id,
        styleItem.slug,
        styleItem.name,
        styleItem.tagline,
        styleItem.reference_feel,
        getFamilyName(styleItem.family),
        styleItem.creators?.primary || "",
        ...(styleItem.creators?.also_like || []),
        reelHandles,
        ...(styleItem.platform_tags || []),
        getEraLabel(styleItem.era),
        ...styleItem.best_for,
        ...styleItem.ai_editability.recommended_stack,
        ...(styleItem.music_brief?.genres || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(searchQuery);
    });
  }
  return matched;
}

export function filterCreatorsAndHistory({ focus = "all", era = "all", query = "" } = {}) {
  let eras = [...VLOG_ERAS];
  let creators = [...CREATOR_DIRECTORY];
  if (era && era !== "all") {
    eras = eras.filter((eraItem) => eraItem.id === era);
    creators = creators.filter((creatorItem) => creatorItem.era === era);
  }
  if (focus && focus !== "all") {
    creators = creators.filter((creatorItem) => creatorItem.category === focus);
  }
  if (query && String(query).trim()) {
    const searchQuery = String(query).trim().toLowerCase();
    creators = creators.filter((creatorItem) =>
      [
        creatorItem.name,
        creatorItem.category,
        creatorItem.style_id,
        creatorItem.signature_hook,
        creatorItem.editing_dna,
        creatorItem.why_study,
        creatorItem.handles?.instagram || "",
        creatorItem.handles?.tiktok || "",
        creatorItem.handles?.youtube || ""
      ].join(" ").toLowerCase().includes(searchQuery)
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
  const goalQuery = String(goal || "").toLowerCase();
  const targetDur = Number(duration_seconds) > 0 ? Number(duration_seconds) : null;

  const ranked = STYLES.map((styleItem) => {
    let score = 0;
    const reasons = [];

    if (aspect && aspect !== "any") {
      if (styleItem.format.aspect === aspect) {
        score += 30;
        reasons.push(`Exact ${aspect} aspect fit`);
      } else if (styleItem.format.aspect === "both") {
        score += 18;
        reasons.push(`Supports ${aspect}`);
      } else {
        score -= 10;
      }
    }

    if (targetDur) {
      const { min, ideal, max } = styleItem.format.runtime_sec;
      if (targetDur >= min && targetDur <= max) {
        const closeness = 1 - Math.abs(targetDur - ideal) / Math.max(ideal, 1);
        score += Math.round(25 * Math.max(0.4, closeness));
        reasons.push(`Target runtime ${formatDuration(targetDur)} fits (${formatDuration(min)} to ${formatDuration(max)})`);
      } else if (targetDur < min && targetDur / min >= 0.5) {
        score += 6;
      } else if (targetDur > max && max / targetDur >= 0.5) {
        score += 6;
      } else {
        score -= 12;
      }
    }

    if (energy && energy !== "any") {
      if (styleItem.pacing === energy) {
        score += 22;
        reasons.push(`Matches ${energy} pacing`);
      } else if (
        (energy === "medium" && (styleItem.pacing === "fast" || styleItem.pacing === "slow")) ||
        (energy === "fast" && styleItem.pacing === "medium")
      ) {
        score += 6;
      }
    }

    if (gear === "phone") {
      if (styleItem.effort === "minimal") {
        score += 18;
        reasons.push("Built for low-friction phone shooting");
      } else if (styleItem.effort === "light") {
        score += 10;
        reasons.push("Clean phone-friendly workflow");
      }
    } else if (gear === "creator") {
      if (styleItem.effort === "light" || styleItem.effort === "planned") {
        score += 10;
      }
    } else if (gear === "cinema" && styleItem.effort === "planned") {
      score += 12;
      reasons.push("Uses cinema camera and planned lighting");
    }

    if (ai_automation_priority) {
      score += styleItem.ai_editability.score * 2;
      if (styleItem.ai_editability.tier === "high") {
        reasons.push(`High AI editability (${styleItem.ai_editability.score}/10)`);
      }
    }

    if (goalQuery) {
      const tokens = goalQuery.split(/[^a-z0-9]+/).filter((token) => token.length > 2);
      const haystack = [
        styleItem.name,
        styleItem.tagline,
        styleItem.family,
        styleItem.reference_feel,
        styleItem.creators?.primary || "",
        ...(styleItem.creators?.also_like || []),
        ...(styleItem.reel_creators || []).map((rc) => `${rc.name} ${rc.handle}`),
        ...(styleItem.platform_tags || []),
        ...styleItem.best_for
      ].join(" ").toLowerCase();

      const hits = tokens.filter((token) => haystack.includes(token));
      if (hits.length > 0) {
        score += Math.min(30, hits.length * 9);
        reasons.push(`Matches keywords: ${hits.slice(0, 4).join(", ")}`);
      }
    }

    return {
      style_id: styleItem.id,
      name: styleItem.name,
      family: getFamilyName(styleItem.family),
      creator_reference: styleItem.creators?.primary || "",
      thumbnail_url: styleItem.reference_video?.thumbnail_url || "",
      aspect: styleItem.format.aspect,
      pacing: styleItem.pacing,
      ideal_duration: formatDuration(styleItem.format.ideal ?? styleItem.format.runtime_sec.ideal),
      ai_score: styleItem.ai_editability.score,
      score,
      reasons: reasons.slice(0, 4),
      urls: {
        page: `${SITE_URL}/styles/${styleItem.id}`,
        studio: `${SITE_URL}/#${styleItem.id}`,
        markdown: `${SITE_URL}/styles/${styleItem.id}.md`,
        template: `${SITE_URL}/templates/${styleItem.id}.txt`,
        skill: `${SITE_URL}/skills/${styleItem.id}.md`
      }
    };
  });

  ranked.sort((first, second) => second.score - first.score);
  return ranked.slice(0, 5);
}

export function formatDuration(sec) {
  const totalSeconds = Math.max(0, Math.round(Number(sec) || 0));
  if (totalSeconds < 60) return `${totalSeconds}s`;
  const mins = Math.floor(totalSeconds / 60);
  const rem = totalSeconds % 60;
  return rem === 0 ? `${mins}m` : `${mins}:${String(rem).padStart(2, "0")}`;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function lerp(start, end, weightRatio) {
  return start + (end - start) * weightRatio;
}

export function encodeRemixParams(remixConfig) {
  const params = new URLSearchParams();
  if (remixConfig.base_id) params.set("base", remixConfig.base_id);
  if (remixConfig.blend_with_id) params.set("blend", remixConfig.blend_with_id);
  if (remixConfig.blend_weight != null) params.set("bw", String(remixConfig.blend_weight));
  if (remixConfig.name) params.set("name", remixConfig.name);
  if (remixConfig.aspect) params.set("aspect", remixConfig.aspect);
  if (remixConfig.fps) params.set("fps", String(remixConfig.fps));
  if (remixConfig.ideal_runtime) params.set("dur", String(remixConfig.ideal_runtime));
  if (remixConfig.avg_shot_length_sec != null) params.set("asl", String(remixConfig.avg_shot_length_sec));
  if (remixConfig.silence_trim_ms != null) params.set("sil", String(remixConfig.silence_trim_ms));
  if (remixConfig.target_lufs != null) params.set("lufs", String(remixConfig.target_lufs));
  if (remixConfig.a_roll_pct != null) params.set("ar", String(remixConfig.a_roll_pct));
  if (remixConfig.b_roll_pct != null) params.set("br", String(remixConfig.b_roll_pct));
  if (remixConfig.screen_or_graphic_pct != null) params.set("gr", String(remixConfig.screen_or_graphic_pct));
  if (remixConfig.music_mode) params.set("mus", remixConfig.music_mode);
  if (remixConfig.caption_mode) params.set("cap", remixConfig.caption_mode);
  if (remixConfig.color_grade) params.set("grade", remixConfig.color_grade);
  if (remixConfig.creator_note) params.set("note", remixConfig.creator_note);
  return params.toString();
}

export function decodeRemixParams(searchString) {
  const params = new URLSearchParams(String(searchString || "").replace(/^\?/, ""));
  if (!params.get("base")) return null;
  const numOrNull = (key) => {
    const raw = params.get(key);
    return raw !== null && raw !== "" && Number.isFinite(Number(raw)) ? Number(raw) : undefined;
  };
  return {
    base_id: params.get("base"),
    blend_with_id: params.get("blend") || undefined,
    blend_weight: numOrNull("bw"),
    name: params.get("name") || undefined,
    aspect: params.get("aspect") || undefined,
    fps: numOrNull("fps"),
    ideal_runtime: numOrNull("dur"),
    avg_shot_length_sec: numOrNull("asl"),
    silence_trim_ms: numOrNull("sil"),
    target_lufs: numOrNull("lufs"),
    a_roll_pct: numOrNull("ar"),
    b_roll_pct: numOrNull("br"),
    screen_or_graphic_pct: numOrNull("gr"),
    music_mode: params.get("mus") || undefined,
    caption_mode: params.get("cap") || undefined,
    color_grade: params.get("grade") || undefined,
    creator_note: params.get("note") || undefined
  };
}

export function remixStyle(baseStyle, opts = {}) {
  const cloned = JSON.parse(JSON.stringify(baseStyle));
  const blendStyle = opts.blend_style || (opts.blend_with_id ? findStyle(opts.blend_with_id) : null);
  const weightPct = opts.blend_weight != null ? clamp(Number(opts.blend_weight), 0, 100) : 50;
  const weightRatio = weightPct / 100;

  if (blendStyle) {
    cloned.cut_rules.avg_shot_length_sec = Number(
      lerp(baseStyle.cut_rules.avg_shot_length_sec, blendStyle.cut_rules.avg_shot_length_sec, weightRatio).toFixed(1)
    );
    cloned.cut_rules.silence_trim_ms = Math.round(
      lerp(baseStyle.cut_rules.silence_trim_ms, blendStyle.cut_rules.silence_trim_ms, weightRatio)
    );
    cloned.audio_rules.target_lufs = Number(
      lerp(baseStyle.audio_rules.target_lufs, blendStyle.audio_rules.target_lufs, weightRatio).toFixed(1)
    );
    cloned.shot_recipe.a_roll_pct = Math.round(
      lerp(baseStyle.shot_recipe.a_roll_pct, blendStyle.shot_recipe.a_roll_pct, weightRatio)
    );
    cloned.shot_recipe.b_roll_pct = Math.round(
      lerp(baseStyle.shot_recipe.b_roll_pct, blendStyle.shot_recipe.b_roll_pct, weightRatio)
    );
    cloned.shot_recipe.screen_or_graphic_pct = Math.max(
      0,
      100 - cloned.shot_recipe.a_roll_pct - cloned.shot_recipe.b_roll_pct
    );
    if (weightRatio >= 0.5) {
      cloned.visual_rules.caption_style = blendStyle.visual_rules.caption_style;
      cloned.visual_rules.caption_enabled = blendStyle.visual_rules.caption_enabled;
      cloned.caption_spec = JSON.parse(JSON.stringify(blendStyle.caption_spec));
    }
    cloned.remixed_from_blend = { id: blendStyle.id, name: blendStyle.name, weight_pct: weightPct };
  }

  if (opts.id) cloned.id = opts.id;
  if (opts.name && String(opts.name).trim()) {
    cloned.name = String(opts.name).trim();
    cloned.slug = cloned.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  if (opts.aspect && ["16:9", "9:16", "both"].includes(opts.aspect)) {
    cloned.format.aspect = opts.aspect;
    cloned.format.resolution = opts.aspect === "9:16" ? "1080x1920" : "3840x2160";
  }
  if (Number(opts.fps) > 0) {
    cloned.format.fps = clamp(Math.round(Number(opts.fps)), 24, 60);
  }
  if (Number(opts.ideal_runtime) > 0) {
    const newIdeal = clamp(Math.round(Number(opts.ideal_runtime)), 10, 3600);
    cloned.format.runtime_sec.ideal = newIdeal;
    cloned.format.runtime_sec.min = Math.min(cloned.format.runtime_sec.min, Math.round(newIdeal * 0.6));
    cloned.format.runtime_sec.max = Math.max(cloned.format.runtime_sec.max, Math.round(newIdeal * 1.4));
  }
  if (Number(opts.avg_shot_length_sec) > 0) {
    const asl = clamp(Number(opts.avg_shot_length_sec), 0.8, 25);
    cloned.cut_rules.avg_shot_length_sec = Number(asl.toFixed(1));
  }
  cloned.cut_rules.cuts_per_min = Math.round(60 / cloned.cut_rules.avg_shot_length_sec);
  cloned.pacing = cloned.cut_rules.avg_shot_length_sec <= 2.9 ? "fast" : cloned.cut_rules.avg_shot_length_sec <= 4.5 ? "medium" : "slow";

  if (Number(opts.silence_trim_ms) >= 0 && opts.silence_trim_ms !== "" && opts.silence_trim_ms != null) {
    cloned.cut_rules.silence_trim_ms = clamp(Math.round(Number(opts.silence_trim_ms)), 80, 2000);
  }
  if (Number.isFinite(Number(opts.target_lufs)) && opts.target_lufs !== "" && opts.target_lufs != null) {
    cloned.audio_rules.target_lufs = Number(clamp(Number(opts.target_lufs), -24, -10).toFixed(1));
  }

  if (opts.a_roll_pct != null || opts.b_roll_pct != null || opts.screen_or_graphic_pct != null) {
    const aRoll = Number(opts.a_roll_pct ?? cloned.shot_recipe.a_roll_pct);
    const bRoll = Number(opts.b_roll_pct ?? cloned.shot_recipe.b_roll_pct);
    const graphics = Number(opts.screen_or_graphic_pct ?? cloned.shot_recipe.screen_or_graphic_pct);
    const sum = Math.max(1, aRoll + bRoll + graphics);
    const normA = Math.round((aRoll / sum) * 100);
    const normB = Math.round((bRoll / sum) * 100);
    cloned.shot_recipe.a_roll_pct = normA;
    cloned.shot_recipe.b_roll_pct = normB;
    cloned.shot_recipe.screen_or_graphic_pct = Math.max(0, 100 - normA - normB);
  }

  if (opts.music_mode === "none") {
    cloned.audio_rules.music_bed_db_under_voice = -99;
    cloned.audio_rules.music_bed_db_solo = -99;
    cloned.audio_rules.beat_sync = false;
    cloned.audio_rules.sound_notes = "Zero background music. Keep natural room tone and clean dialogue.";
  } else if (opts.music_mode === "subtle") {
    cloned.audio_rules.music_bed_db_under_voice = -22;
    cloned.audio_rules.music_bed_db_solo = -10;
    cloned.audio_rules.beat_sync = false;
  } else if (opts.music_mode === "beat-driven") {
    cloned.audio_rules.music_bed_db_under_voice = -16;
    cloned.audio_rules.music_bed_db_solo = -6;
    cloned.audio_rules.beat_sync = true;
  }

  if (opts.caption_mode === "none") {
    cloned.visual_rules.caption_enabled = false;
    cloned.visual_rules.caption_style = "No burned captions (clean visual frame)";
    cloned.visual_rules.max_words_per_line = 0;
  } else if (opts.caption_mode === "locked-box") {
    cloned.visual_rules.caption_enabled = true;
    cloned.visual_rules.caption_style = "Single locked centered quote inside a solid black box";
    cloned.visual_rules.caption_placement = "Middle frame safe zone";
    cloned.visual_rules.max_words_per_line = 8;
  } else if (opts.caption_mode === "hook-only-6s") {
    cloned.visual_rules.caption_enabled = true;
    cloned.visual_rules.caption_style = "Lowercase hook caption shown 0s to 6s only, then clear";
    cloned.visual_rules.caption_placement = "Lower center above 26% safe zone";
    cloned.visual_rules.max_words_per_line = 9;
    if (cloned.caption_spec) cloned.caption_spec.hook_only_sec = 6;
  } else if (opts.caption_mode === "word-pop") {
    cloned.visual_rules.caption_enabled = true;
    cloned.visual_rules.caption_style = "Single-word punchy pop captions with accent keyword highlight";
    cloned.visual_rules.caption_placement = "Center-lower safe zone";
    cloned.visual_rules.max_words_per_line = 1;
  } else if (opts.caption_mode === "three-word") {
    cloned.visual_rules.caption_enabled = true;
    cloned.visual_rules.caption_style = "Bold 1 to 3 word safe-zone captions snapping to vocal spikes";
    cloned.visual_rules.caption_placement = "Lower third safe zone";
    cloned.visual_rules.max_words_per_line = 3;
  }

  if (opts.color_grade && String(opts.color_grade).trim()) {
    cloned.visual_rules.color_grade = String(opts.color_grade).trim();
  }

  if (opts.creator_note && String(opts.creator_note).trim()) {
    cloned.custom_creator_note = String(opts.creator_note).trim();
    cloned.tagline = `${cloned.custom_creator_note} (Custom remix of ${baseStyle.id})`;
  } else {
    cloned.tagline = `Custom remix of ${baseStyle.name} (${baseStyle.id})${blendStyle ? ` + ${100 - weightPct}/${weightPct} ${blendStyle.name}` : ""}`;
  }

  cloned.base_style_id = baseStyle.id;
  cloned.is_custom = true;
  cloned.updated_at = new Date().toISOString();
  cloned.deltas = {
    asl_delta: Number((cloned.cut_rules.avg_shot_length_sec - baseStyle.cut_rules.avg_shot_length_sec).toFixed(1)),
    cpm_delta: cloned.cut_rules.cuts_per_min - baseStyle.cut_rules.cuts_per_min,
    silence_delta: cloned.cut_rules.silence_trim_ms - baseStyle.cut_rules.silence_trim_ms,
    lufs_delta: Number((cloned.audio_rules.target_lufs - baseStyle.audio_rules.target_lufs).toFixed(1))
  };

  return cloned;
}

export function compareStyles(stylesList = []) {
  const valid = stylesList.filter(Boolean);
  return {
    count: valid.length,
    styles: valid.map((styleItem) => ({
      id: styleItem.id,
      name: styleItem.name,
      creator: styleItem.creators?.primary || "",
      family: getFamilyName(styleItem.family),
      aspect: styleItem.format.aspect,
      ideal_duration_sec: styleItem.format.runtime_sec.ideal,
      ideal_duration: formatDuration(styleItem.format.runtime_sec.ideal),
      avg_shot_length_sec: styleItem.cut_rules.avg_shot_length_sec,
      cuts_per_min: styleItem.cut_rules.cuts_per_min,
      silence_trim_ms: styleItem.cut_rules.silence_trim_ms,
      target_lufs: styleItem.audio_rules.target_lufs,
      music_db_under_voice: styleItem.audio_rules.music_bed_db_under_voice,
      a_roll_pct: styleItem.shot_recipe.a_roll_pct,
      b_roll_pct: styleItem.shot_recipe.b_roll_pct,
      screen_or_graphic_pct: styleItem.shot_recipe.screen_or_graphic_pct,
      ai_score: styleItem.ai_editability.score,
      caption_enabled: styleItem.visual_rules.caption_enabled,
      caption_style: styleItem.visual_rules.caption_style,
      color_palette: styleItem.color_palette || [],
      beats: styleItem.beats
    })),
    fastest_cut: valid.length ? [...valid].sort((first, second) => first.cut_rules.avg_shot_length_sec - second.cut_rules.avg_shot_length_sec)[0].id : null,
    slowest_cut: valid.length ? [...valid].sort((first, second) => second.cut_rules.avg_shot_length_sec - first.cut_rules.avg_shot_length_sec)[0].id : null,
    easiest_ai: valid.length ? [...valid].sort((first, second) => second.ai_editability.score - first.ai_editability.score)[0].id : null
  };
}

function escapeShellSingleQuoted(input) {
  return String(input || "").replace(/'/g, "'\\''");
}

export function renderFfmpegScript(style, { input = "raw.mp4", output, music = "bed.mp3" } = {}) {
  const safeOut = output || `${style.slug}-${style.id.toLowerCase()}.mp4`;
  const isVertical = style.format.aspect === "9:16";
  const lufs = style.audio_rules.target_lufs;
  const truePeak = style.audio_rules.true_peak_db ?? -1.0;
  const silenceSec = (style.cut_rules.silence_trim_ms / 1000).toFixed(2);
  const fps = style.format.fps || 30;
  const noMusic = style.audio_rules.music_bed_db_under_voice <= -90;
  const safeQuote = "Wait why did we actually do this";

  if (style.id === "V-14") {
    return `#!/usr/bin/env bash
# Vlog Studio (${SITE_URL}/styles/${style.id})
# ${style.id}: ${style.name} (measured ~28s candid room-sound spec)
# Usage: bash edit-${style.slug}.sh input.mp4 output.mp4 "Your locked quote"
set -euo pipefail

INPUT="\${1:-${input}}"
OUTPUT="\${2:-${safeOut}}"
QUOTE_TEXT="\${3:-${safeQuote}}"
TMP_TEXT="$(mktemp)"
trap 'rm -f "$TMP_TEXT"' EXIT
printf '%s' "$QUOTE_TEXT" > "$TMP_TEXT"

# Keep authentic room audio (-14.6 LUFS), zero background music, centered black-box quote.
ffmpeg -y -i "$INPUT" \\
  -t 28 \\
  -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,drawtext=textfile='$TMP_TEXT':fontcolor=white:fontsize=46:box=1:boxcolor=black@0.92:boxborderw=22:x=(w-text_w)/2:y=(h-text_h)/2" \\
  -af "loudnorm=I=${lufs}:TP=${truePeak}:LRA=7" \\
  -r ${fps} -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -movflags +faststart \\
  "$OUTPUT"

echo "Done: $OUTPUT (target ${lufs} LUFS, 9:16 vertical, centered quote)"
`;
  }

  const videoScale = isVertical
    ? `scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=${fps}`
    : `scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=${fps}`;

  const musicBlock = noMusic
    ? `# Zero music mode: normalize voice and natural room audio only.
ffmpeg -y -i "$TRIMMED" \\
  -vf "${videoScale}" \\
  -af "loudnorm=I=${lufs}:TP=${truePeak}:LRA=7" \\
  -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -movflags +faststart \\
  "$OUTPUT"`
    : `# Mix and duck music bed under dialogue using sidechain compression.
if [ -f "$MUSIC" ]; then
  ffmpeg -y -i "$TRIMMED" -stream_loop -1 -i "$MUSIC" \\
    -filter_complex "[0:v]${videoScale}[vout];[1:a]volume=${style.audio_rules.music_bed_db_solo}dB[bed];[bed][0:a]sidechaincompress=threshold=0.04:ratio=6:attack=40:release=350[ducked];[0:a][ducked]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=${lufs}:TP=${truePeak}:LRA=9[aout]" \\
    -map "[vout]" -map "[aout]" \\
    -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -movflags +faststart \\
    "$OUTPUT"
else
  echo "Music file $MUSIC not found. Rendering voice-normalized video."
  ffmpeg -y -i "$TRIMMED" \\
    -vf "${videoScale}" \\
    -af "loudnorm=I=${lufs}:TP=${truePeak}:LRA=7" \\
    -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -movflags +faststart \\
    "$OUTPUT"
fi`;

  return `#!/usr/bin/env bash
# Vlog Studio (${SITE_URL}/styles/${style.id})
# ${style.id}: ${style.name}
# Target ASL: ${style.cut_rules.avg_shot_length_sec}s | Silence trim: >${style.cut_rules.silence_trim_ms}ms | Loudness: ${lufs} LUFS
# Local toolkit shortcut: ${style.nle_workflow?.agentic_cuts_cli || `loudnorm raw.mp4 -o norm.mp4 --target ${lufs}`}
set -euo pipefail

INPUT="\${1:-${input}}"
OUTPUT="\${2:-${safeOut}}"
MUSIC="\${3:-${music}}"
TRIMMED="$(mktemp --suffix=.mp4)"
trap 'rm -f "$TRIMMED"' EXIT

# Pass 1: Synced video+audio silence cut (avoids A/V desync from audio-only silenceremove).
if command -v auto-editor >/dev/null 2>&1; then
  auto-editor "$INPUT" --margin ${silenceSec}sec --no-open -o "$TRIMMED"
else
  echo "Tip: install auto-editor (pip install auto-editor) for synced silence cuts."
  echo "Running silencedetect report to inspect pauses >${silenceSec}s:"
  ffmpeg -i "$INPUT" -af "silencedetect=noise=-38dB:d=${silenceSec}" -f null - 2>&1 | grep "silence_" | head -n 40 || true
  cp "$INPUT" "$TRIMMED"
fi

# Pass 2: Normalize loudness and aspect ratio.
${musicBlock}

echo "Done: $OUTPUT (target ${lufs} LUFS, ${style.format.aspect}, ${fps}fps)"
`;
}

function xmlEscape(input) {
  return String(input || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function renderFcpxml(style, { topic = "Vlog Episode", target_duration_seconds } = {}) {
  const durationSec = Number(target_duration_seconds) > 0
    ? Math.round(Number(target_duration_seconds))
    : style.format.runtime_sec.ideal;
  const fps = style.format.fps || 30;
  const isVertical = style.format.aspect === "9:16";
  const width = isVertical ? 1080 : 1920;
  const height = isVertical ? 1920 : 1080;
  const frameDenom = fps === 24 ? 24000 : fps === 60 ? 60000 : 30000;
  const frameNum = fps === 24 ? 1001 : 1000;

  const markers = style.beats.map((beat) => {
    const startSec = Math.round((beat.pct_start / 100) * durationSec);
    return `              <chapter-marker start="${startSec}s" duration="1/${fps}s" value="${xmlEscape(`${beat.label} | ${beat.goal}`)}" posterOffset="0s"/>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE fcpxml>
<fcpxml version="1.10">
  <resources>
    <format id="r1" name="FFVideoFormat${height}p${fps}" frameDuration="${frameNum}/${frameDenom}s" width="${width}" height="${height}" colorSpace="1-1-1 (Rec. 709)"/>
  </resources>
  <library>
    <event name="Vlog Studio - ${xmlEscape(style.id)}">
      <project name="${xmlEscape(`${topic} (${style.id} ${style.name})`)}">
        <sequence format="r1" duration="${durationSec}s" tcStart="0s" tcFormat="NDF">
          <spine>
            <gap name="${xmlEscape(style.name)}" offset="0s" start="0s" duration="${durationSec}s">
${markers}
            </gap>
          </spine>
        </sequence>
      </project>
    </event>
  </library>
</fcpxml>
`;
}

function hexToAssColor(hex, alphaHex = "00") {
  const clean = String(hex || "#FFFFFF").replace("#", "");
  if (clean.length !== 6) return `&H${alphaHex}FFFFFF`;
  const r = clean.slice(0, 2);
  const g = clean.slice(2, 4);
  const b = clean.slice(4, 6);
  return `&H${alphaHex}${b}${g}${r}`.toUpperCase();
}

function formatAssTime(totalSec) {
  const safe = Math.max(0, Number(totalSec) || 0);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = Math.floor(safe % 60);
  const cs = Math.round((safe - Math.floor(safe)) * 100);
  return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${String(cs % 100).padStart(2, "0")}`;
}

export function renderAssCaptions(style, { topic = "Vlog Episode", target_duration_seconds } = {}) {
  const durationSec = Number(target_duration_seconds) > 0
    ? Math.round(Number(target_duration_seconds))
    : style.format.runtime_sec.ideal;
  const isVertical = style.format.aspect === "9:16";
  const playResX = isVertical ? 1080 : 1920;
  const playResY = isVertical ? 1920 : 1080;
  const spec = style.caption_spec || {
    font_family: "Hanken Grotesk",
    weight: 700,
    text_color: "#FFFFFF",
    bg_color: "#0B0B0C",
    safe_zone_bottom_pct: isVertical ? 26 : 12
  };
  const marginV = Math.round((spec.safe_zone_bottom_pct / 100) * playResY);
  const fontSize = isVertical ? 54 : 46;
  const primary = hexToAssColor(spec.text_color, "00");
  const hasBox = spec.bg_color && spec.bg_color !== "transparent";
  const borderStyle = hasBox ? 3 : 1;
  const outlineCol = hasBox ? hexToAssColor(spec.bg_color, "14") : "&H00000000";

  const dialogues = style.beats.slice(0, spec.hook_only_sec > 0 ? 1 : style.beats.length).map((beat, idx) => {
    const startSec = idx === 0 ? 0 : Math.round((beat.pct_start / 100) * durationSec);
    const endSec = spec.hook_only_sec > 0 && idx === 0
      ? Math.min(spec.hook_only_sec, durationSec)
      : Math.min(startSec + Math.min(4, Math.max(2, Math.round((beat.pct_end - beat.pct_start) * durationSec / 100))), durationSec);
    const text = `${beat.label}: ${beat.goal}`.slice(0, 72);
    return `Dialogue: 0,${formatAssTime(startSec)},${formatAssTime(endSec)},Default,,0,0,0,,${text}`;
  }).join("\n");

  return `[Script Info]
Title: ${topic} - ${style.id} ${style.name}
ScriptType: v4.00+
PlayResX: ${playResX}
PlayResY: ${playResY}
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,${spec.font_family},${fontSize},${primary},&H000000FF,${outlineCol},&H80000000,${spec.weight >= 600 ? -1 : 0},0,0,0,100,100,0,0,${borderStyle},${hasBox ? 16 : 3},0,2,80,80,${marginV},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
${dialogues}
`;
}

export function renderCapcutPalmierGuide(style) {
  const lut = style.lut_recipe || {};
  const cap = style.caption_spec || {};
  return `# CapCut & Palmier Recipe: ${style.id} ${style.name}

## Canvas & Pacing
- Aspect / FPS: ${style.format.aspect} at ${style.format.fps}fps
- Target ASL: ${style.cut_rules.avg_shot_length_sec}s (${style.cut_rules.cuts_per_min} cuts/min)
- Silence Trim: cut dead gaps over ${style.cut_rules.silence_trim_ms}ms
- Transition: ${style.cut_rules.primary_transition}

## Captions
- Mode: ${style.visual_rules.caption_enabled ? style.visual_rules.caption_style : "Off"}
- Safe Zone Bottom Margin: ${cap.safe_zone_bottom_pct ?? 14}%
- Font: ${cap.font_family || "Hanken Grotesk"} (${cap.weight || 700})
${cap.hook_only_sec > 0 ? `- Rule: show hook caption 0s to ${cap.hook_only_sec}s only, then clear.` : "- Max words per line: " + style.visual_rules.max_words_per_line}

## Color Grade (${lut.reference_lut || "Neutral"})
- Camera profile: ${lut.camera_profile || "Rec.709"}
- Temp: ${lut.temp_shift || "0K"} | Contrast: ${lut.contrast || "+10"} | Saturation: ${lut.saturation || "0"} | Grain: ${lut.grain_pct ?? 0}%

## Local Editing Toolkit Commands
- CapCut Draft Export: \`timeline-export timeline.json --format capcut\`
- Palmier Replay Export: \`timeline-export timeline.json --format palmier\`
- Auto-Reframe + Loudnorm: \`${style.nle_workflow?.agentic_cuts_cli || `loudnorm input.mp4 -o norm.mp4 --target ${style.audio_rules.target_lufs}`}\`
`;
}

function parseTimecodeToSec(tc) {
  const normalized = String(tc || "").trim().replace(",", ".");
  const parts = normalized.split(":").map(Number);
  if (parts.some(Number.isNaN)) return null;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return null;
}

export function parseTranscriptToCutlist(style, transcriptText = "", targetDurationSec) {
  const raw = String(transcriptText || "").trim();
  const silenceLimitSec = (style.cut_rules.silence_trim_ms || 300) / 1000;
  const brollIntervalSec = Math.max(2, Math.round(style.cut_rules.avg_shot_length_sec * 1.5));

  const cues = [];
  let formatDetected = "plain-text";

  if (/-->/.test(raw)) {
    formatDetected = /^WEBVTT/i.test(raw) ? "vtt" : "srt";
    const blocks = raw.replace(/\r\n/g, "\n").split(/\n{2,}/);
    for (const block of blocks) {
      const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
      const tcLineIdx = lines.findIndex((line) => line.includes("-->"));
      if (tcLineIdx === -1) continue;
      const [startRaw, endRaw] = lines[tcLineIdx].split("-->").map((part) => part.trim().split(" ")[0]);
      const startSec = parseTimecodeToSec(startRaw);
      const endSec = parseTimecodeToSec(endRaw);
      const text = lines.slice(tcLineIdx + 1).join(" ").trim();
      if (startSec !== null && endSec !== null && endSec > startSec && text) {
        cues.push({ start_sec: Number(startSec.toFixed(2)), end_sec: Number(endSec.toFixed(2)), text });
      }
    }
  } else if (raw) {
    const lines = raw.split(/\n+/).map((line) => line.trim()).filter(Boolean);
    let cursor = 0;
    for (const line of lines) {
      const wordCount = line.split(/\s+/).filter(Boolean).length;
      const estDur = Math.max(1.8, Number((wordCount / 2.6).toFixed(2)));
      cues.push({ start_sec: Number(cursor.toFixed(2)), end_sec: Number((cursor + estDur).toFixed(2)), text: line });
      cursor += estDur + 0.15;
    }
  }

  const totalSourceSec = cues.length ? Number(cues[cues.length - 1].end_sec.toFixed(2)) : 0;
  const targetSec = Number(targetDurationSec) > 0
    ? Number(targetDurationSec)
    : totalSourceSec > 0
      ? Math.round(totalSourceSec)
      : style.format.runtime_sec.ideal;

  const cutPauses = [];
  for (let idx = 1; idx < cues.length; idx++) {
    const gap = Number((cues[idx].start_sec - cues[idx - 1].end_sec).toFixed(2));
    if (gap > silenceLimitSec) {
      cutPauses.push({
        start_sec: cues[idx - 1].end_sec,
        end_sec: cues[idx].start_sec,
        duration_sec: gap,
        reason: `Silence > ${style.cut_rules.silence_trim_ms}ms`
      });
    }
  }

  const brollMarkers = [];
  if (totalSourceSec > 0) {
    for (let sec = brollIntervalSec; sec < totalSourceSec; sec += brollIntervalSec) {
      brollMarkers.push({
        at_sec: sec,
        hold_sec: style.shot_recipe.b_roll_hold_sec?.[0] || 2,
        note: `Insert B-roll / pattern interrupt (${style.cut_rules.primary_transition})`
      });
    }
  }

  const beatAssignments = style.beats.map((beat) => {
    const beatStart = totalSourceSec > 0 ? (beat.pct_start / 100) * totalSourceSec : (beat.pct_start / 100) * targetSec;
    const beatEnd = totalSourceSec > 0 ? (beat.pct_end / 100) * totalSourceSec : (beat.pct_end / 100) * targetSec;
    const matchedCues = cues.filter((cue) => cue.start_sec >= beatStart && cue.start_sec < beatEnd);
    return {
      beat_id: beat.id,
      label: beat.label,
      start_sec: Number(beatStart.toFixed(1)),
      end_sec: Number(beatEnd.toFixed(1)),
      cue_count: matchedCues.length,
      excerpt: matchedCues.map((cue) => cue.text).join(" ").slice(0, 220)
    };
  });

  return {
    style_id: style.id,
    style_name: style.name,
    format_detected: formatDetected,
    total_source_sec: totalSourceSec,
    target_sec: targetSec,
    silence_threshold_ms: style.cut_rules.silence_trim_ms,
    keep_segments: cues,
    cut_pauses: cutPauses,
    broll_markers: brollMarkers,
    beat_assignments: beatAssignments
  };
}

export function auditEditAgainstStyle(style, metrics = {}) {
  const checks = [];
  const checkMetric = (metric, targetLabel, actual, passed, fix) => {
    checks.push({
      metric,
      target: targetLabel,
      actual,
      status: passed ? "PASS" : "FIX",
      fix: passed ? "" : fix
    });
  };

  if (metrics.asl_sec != null && Number.isFinite(Number(metrics.asl_sec))) {
    const actualAsl = Number(metrics.asl_sec);
    const targetAsl = style.cut_rules.avg_shot_length_sec;
    const tolerance = Math.max(0.8, targetAsl * 0.35);
    const passed = Math.abs(actualAsl - targetAsl) <= tolerance;
    checkMetric(
      "Average Shot Length",
      `${targetAsl}s (+/- ${tolerance.toFixed(1)}s)`,
      `${actualAsl}s`,
      passed,
      actualAsl > targetAsl
        ? `Tighten pacing: trim clips closer to ${targetAsl}s per shot.`
        : `Slow down slightly: let key moments breathe closer to ${targetAsl}s.`
    );
  }

  if (metrics.lufs != null && Number.isFinite(Number(metrics.lufs))) {
    const actualLufs = Number(metrics.lufs);
    const targetLufs = style.audio_rules.target_lufs;
    const passed = Math.abs(actualLufs - targetLufs) <= 1.2;
    checkMetric(
      "Loudness (LUFS)",
      `${targetLufs} LUFS (+/- 1.2)`,
      `${actualLufs} LUFS`,
      passed,
      `Run loudnorm targeting ${targetLufs} LUFS with true peak ceiling -1.0 dBTP.`
    );
  }

  if (metrics.duration_sec != null && Number.isFinite(Number(metrics.duration_sec))) {
    const actualDur = Number(metrics.duration_sec);
    const { min, max, ideal } = style.format.runtime_sec;
    const passed = actualDur >= min && actualDur <= max;
    checkMetric(
      "Duration",
      `${formatDuration(min)} to ${formatDuration(max)}`,
      formatDuration(actualDur),
      passed,
      `Aim near ${formatDuration(ideal)} by trimming filler setup or combining scenes.`
    );
  }

  if (metrics.aspect) {
    const passed = style.format.aspect === "both" || metrics.aspect === style.format.aspect;
    checkMetric(
      "Aspect Ratio",
      style.format.aspect,
      metrics.aspect,
      passed,
      `Reframe canvas to ${style.format.aspect} (use face-reframe for vertical conversion).`
    );
  }

  if (metrics.caption_words_per_line != null && Number.isFinite(Number(metrics.caption_words_per_line))) {
    const actualWords = Number(metrics.caption_words_per_line);
    const maxWords = style.visual_rules.max_words_per_line;
    const passed = !style.visual_rules.caption_enabled ? actualWords === 0 : actualWords <= Math.max(maxWords + 1, 1);
    checkMetric(
      "Caption Density",
      style.visual_rules.caption_enabled ? `<= ${maxWords} words/line` : "No burned captions",
      `${actualWords} words/line`,
      passed,
      style.visual_rules.caption_enabled
        ? `Break captions down to ${maxWords} words per line inside the safe zone.`
        : `Remove full-video burned captions for this style.`
    );
  }

  if (typeof metrics.has_music === "boolean") {
    const expectsNoMusic = style.audio_rules.music_bed_db_under_voice <= -90;
    const passed = expectsNoMusic ? !metrics.has_music : true;
    checkMetric(
      "Music Bed",
      expectsNoMusic ? "None (room audio)" : `${style.audio_rules.music_bed_db_under_voice} dB under voice`,
      metrics.has_music ? "Present" : "None",
      passed,
      `Remove background music to preserve authentic room sound (${style.audio_rules.target_lufs} LUFS).`
    );
  }

  const passedCount = checks.filter((item) => item.status === "PASS").length;
  const score = checks.length ? Math.round((passedCount / checks.length) * 100) : 0;

  return {
    style_id: style.id,
    style_name: style.name,
    verdict: checks.length > 0 && passedCount === checks.length ? "PASS" : "NEEDS_FIX",
    score,
    checks
  };
}

export function renderAgentSkillMarkdown(style) {
  const beatRows = style.beats
    .map((beat) => `| ${beat.label} | ${beat.pct_start}% to ${beat.pct_end}% | ${beat.cut_rule} | ${beat.ai_instruction} |`)
    .join("\n");
  const aiSteps = style.ai_steps
    .map((stepItem) => `${stepItem.step}. **${stepItem.title}** (${stepItem.owner} / ${stepItem.tool}): ${stepItem.instruction}`)
    .join("\n");
  const avoids = style.avoid.map((item) => `- ${item}`).join("\n");
  const swatches = (style.color_palette || []).map((sw) => `${sw.name} (${sw.hex})`).join(", ");

  return `---
name: vlog-${style.slug}
description: Edit and plan videos in the ${style.id} (${style.name}) style modeled after ${style.creators.primary}. ${style.tagline}
---

# ${style.id}: ${style.name}

> Creator reference: **${style.creators.primary}** | ${style.reference_video?.url || style.creators.youtube_url}
> Family: ${getFamilyName(style.family)} | Era: ${getEraLabel(style.era)} | Source: ${SITE_URL}/styles/${style.id}

## Measured Spec
- Aspect / FPS: \`${style.format.aspect}\` at \`${style.format.fps}fps\` (ideal \`${formatDuration(style.format.runtime_sec.ideal)}\`)
- Pacing: \`${style.cut_rules.avg_shot_length_sec}s\` ASL (~${style.cut_rules.cuts_per_min} cuts/min), trim silences > \`${style.cut_rules.silence_trim_ms}ms\`
- Shot mix: A-roll \`${style.shot_recipe.a_roll_pct}%\` / B-roll \`${style.shot_recipe.b_roll_pct}%\` / Screen & graphics \`${style.shot_recipe.screen_or_graphic_pct}%\`
- Audio: \`${style.audio_rules.target_lufs} LUFS\`, true peak \`${style.audio_rules.true_peak_db} dBTP\`, music under voice \`${style.audio_rules.music_bed_db_under_voice} dB\`
- Color palette: ${swatches}
- LUT / Grade: ${style.lut_recipe?.reference_lut || style.visual_rules.color_grade}
- Captions: ${style.visual_rules.caption_enabled ? style.visual_rules.caption_style : "Off"} (bottom safe zone ${style.caption_spec?.safe_zone_bottom_pct ?? 12}%)

## Beat Timeline
| Beat | Window | Cut Rule | AI Instruction |
|---|---|---|---|
${beatRows}

## Execution Steps
${aiSteps}

## Avoid
${avoids}

## Exports
- FCPXML Markers: ${SITE_URL}/fcpxml/${style.id}.fcpxml
- Styled .ASS Captions: ${SITE_URL}/captions/${style.id}.ass
- CMX 3600 EDL: ${SITE_URL}/edl/${style.id}.edl
- Synced FFmpeg Script: ${SITE_URL}/scripts/${style.id}.sh
`;
}

export function renderCmxEdl(style, { topic = "Vlog Episode", target_duration_seconds } = {}) {
  const durationSec = Number(target_duration_seconds) > 0
    ? Math.round(Number(target_duration_seconds))
    : style.format.runtime_sec.ideal;
  const fps = style.format.fps === 24 ? 24 : 30;
  const formatTc = (sec) => {
    const clamped = Math.max(0, Math.round(sec));
    const hrs = Math.floor(clamped / 3600);
    const mins = Math.floor((clamped % 3600) / 60);
    const secs = clamped % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}:00`;
  };
  const header = `TITLE: ${topic} - ${style.id} ${style.name}\nFCM: NON-DROP FRAME\n\n`;
  const rows = style.beats.map((beat, idx) => {
    const startSec = Math.round((beat.pct_start / 100) * durationSec);
    const endSec = Math.round((beat.pct_end / 100) * durationSec);
    const num = String(idx + 1).padStart(3, "0");
    return [
      `${num}  AX       V     C        ${formatTc(startSec)} ${formatTc(endSec)} ${formatTc(startSec)} ${formatTc(endSec)}`,
      `* FROM CLIP NAME: ${beat.id.toUpperCase()}_FPS${fps}`,
      `* COMMENT: ${beat.label} | ${beat.cut_rule} | ${beat.goal}`
    ].join("\n");
  });
  return header + rows.join("\n\n") + "\n";
}

export function buildScaledPlan(
  style,
  { topic = "Untitled Vlog", target_duration_seconds, notes = "", tool_target = "generic" } = {}
) {
  const targetSec = Number(target_duration_seconds) > 0
    ? Math.round(Number(target_duration_seconds))
    : style.format.runtime_sec.ideal;
  const estimatedCuts = Math.max(1, Math.round(targetSec / style.cut_rules.avg_shot_length_sec));
  const scaledBeats = style.beats.map((beat) => {
    const startSec = Math.round((beat.pct_start / 100) * targetSec);
    const endSec = Math.round((beat.pct_end / 100) * targetSec);
    return {
      ...beat,
      start_sec: startSec,
      end_sec: endSec,
      duration_sec: Math.max(1, endSec - startSec),
      timecode: `${formatDuration(startSec)} to ${formatDuration(endSec)}`
    };
  });

  const parsedCutlist = notes && String(notes).trim()
    ? parseTranscriptToCutlist(style, notes, targetSec)
    : null;

  const beatNotes = scaledBeats.map((beat) => {
    const match = parsedCutlist?.beat_assignments.find((item) => item.beat_id === beat.id);
    return {
      ...beat,
      assigned_notes: match?.excerpt || ""
    };
  });

  const shotTarget = {
    a_roll_seconds: Math.round((style.shot_recipe.a_roll_pct / 100) * targetSec),
    b_roll_seconds: Math.round((style.shot_recipe.b_roll_pct / 100) * targetSec),
    screen_or_graphic_seconds: Math.round((style.shot_recipe.screen_or_graphic_pct / 100) * targetSec)
  };

  return {
    style_id: style.id,
    style_name: style.name,
    creator_reference: style.creators?.primary || "",
    topic,
    tool_target,
    aspect: style.format.aspect,
    fps: style.format.fps,
    target_duration_sec: targetSec,
    target_duration_label: formatDuration(targetSec),
    estimated_cuts: estimatedCuts,
    avg_shot_length_sec: style.cut_rules.avg_shot_length_sec,
    shot_target: shotTarget,
    beats: beatNotes,
    cutlist_summary: parsedCutlist
      ? {
          format_detected: parsedCutlist.format_detected,
          cut_pauses_count: parsedCutlist.cut_pauses.length,
          broll_markers_count: parsedCutlist.broll_markers.length
        }
      : null,
    preshoot_checklist: style.preshoot_checklist,
    avoid: style.avoid,
    edit_template: renderEditTemplatePrompt(style, {
      topic,
      target_duration_seconds: targetSec,
      notes,
      tool_target
    })
  };
}

export function renderEditTemplatePrompt(
  style,
  { topic = "Untitled Vlog", target_duration_seconds, notes = "", tool_target = "generic" } = {}
) {
  const targetSec = Number(target_duration_seconds) > 0
    ? Math.round(Number(target_duration_seconds))
    : style.format.runtime_sec.ideal;
  const beatLines = style.beats
    .map((beat) => {
      const startSec = Math.round((beat.pct_start / 100) * targetSec);
      const endSec = Math.round((beat.pct_end / 100) * targetSec);
      return `- [${formatDuration(startSec)} to ${formatDuration(endSec)}] ${beat.label}: ${beat.goal} | Cut: ${beat.cut_rule} | AI: ${beat.ai_instruction}`;
    })
    .join("\n");

  const toolHeader = {
    generic: "ROLE: Video Editing Agent",
    capcut: "ROLE: CapCut Edit Assistant",
    palmier: "ROLE: Palmier Pro MCP Timeline Agent",
    resolve: "ROLE: DaVinci Resolve Timeline Assistant",
    "agentic-cuts": "ROLE: Agentic Cuts Pipeline (local CLI + loudnorm + caption-place)",
    ffmpeg: "ROLE: FFmpeg / auto-editor Pipeline Agent"
  }[tool_target] || "ROLE: Video Editing Agent";

  return `${toolHeader}
STYLE: ${style.id} ${style.name} (${style.creators.primary})
TOPIC: ${topic}
SOURCE SPEC: ${SITE_URL}/styles/${style.id}

FORMAT & PACING
- Aspect / FPS: ${style.format.aspect} at ${style.format.fps}fps
- Target runtime: ${formatDuration(targetSec)} (${targetSec}s)
- Avg shot length: ${style.cut_rules.avg_shot_length_sec}s (~${style.cut_rules.cuts_per_min} cuts/min)
- Silence trim: >${style.cut_rules.silence_trim_ms}ms | Fillers: ${style.cut_rules.filler_word_removal}
- Transition: ${style.cut_rules.primary_transition}
- Shot mix: A-roll ${style.shot_recipe.a_roll_pct}% / B-roll ${style.shot_recipe.b_roll_pct}% / Screen & Gfx ${style.shot_recipe.screen_or_graphic_pct}%

AUDIO & COLOR
- Loudness: ${style.audio_rules.target_lufs} LUFS (peak ${style.audio_rules.true_peak_db} dBTP)
- Music under voice: ${style.audio_rules.music_bed_db_under_voice} dB | Solo: ${style.audio_rules.music_bed_db_solo} dB
- Color grade: ${style.lut_recipe?.reference_lut || style.visual_rules.color_grade}
- Captions: ${style.visual_rules.caption_enabled ? style.visual_rules.caption_style : "Off"} (safe bottom margin ${style.caption_spec?.safe_zone_bottom_pct ?? 12}%)

BEAT TIMELINE
${beatLines}

AVOID
${style.avoid.map((item) => `- ${item}`).join("\n")}
${notes ? `\nSOURCE NOTES / TRANSCRIPT:\n${notes.trim()}\n` : ""}`;
}

export function renderStyleMarkdown(style) {
  const reelList = (style.reel_creators || []).map((rc) => `${rc.name} (${rc.handle} on ${rc.platform})`).join(", ");
  const swatches = (style.color_palette || []).map((sw) => `- ${sw.name} (${sw.role}): \`${sw.hex}\``).join("\n");
  return `# ${style.id}: ${style.name}

**Family:** ${getFamilyName(style.family)}  
**Era:** ${getEraLabel(style.era)}  
**Primary Creator:** ${style.creators.primary} (${style.reference_video?.url || style.creators.youtube_url})  
**Reel Creators:** ${reelList}  
**Thumbnail:** ${style.reference_video?.thumbnail_url || ""}  
**Pacing:** ${style.pacing} (${style.cut_rules.avg_shot_length_sec}s ASL, ${style.cut_rules.cuts_per_min} cuts/min)  
**Aspect:** ${style.format.aspect} at ${style.format.fps}fps (${formatDuration(style.format.runtime_sec.ideal)} ideal)

${style.tagline}

## Color Palette
${swatches}

## LUT & Grade
- Profile: ${style.lut_recipe?.camera_profile || "Rec.709"}
- Reference LUT: ${style.lut_recipe?.reference_lut || style.visual_rules.color_grade}
- Temp: ${style.lut_recipe?.temp_shift || "0K"} | Contrast: ${style.lut_recipe?.contrast || "0"} | Saturation: ${style.lut_recipe?.saturation || "0"} | Grain: ${style.lut_recipe?.grain_pct ?? 0}%

## NLE Shortcuts
- **CapCut:** ${style.nle_workflow?.capcut || ""}
- **Palmier:** ${style.nle_workflow?.palmier || ""}
- **Resolve:** ${style.nle_workflow?.resolve || ""}
- **Local CLI:** \`${style.nle_workflow?.agentic_cuts_cli || ""}\`

## Beat Structure
${style.beats.map((beat) => `- **${beat.label}** (${beat.pct_start}% to ${beat.pct_end}%): ${beat.goal} _Cut:_ ${beat.cut_rule}`).join("\n")}

## Exports
- Page: ${SITE_URL}/styles/${style.id}
- JSON: ${SITE_URL}/styles/${style.id}.json
- Template: ${SITE_URL}/templates/${style.id}.txt
- SKILL.md: ${SITE_URL}/skills/${style.id}.md
- FCPXML: ${SITE_URL}/fcpxml/${style.id}.fcpxml
- .ASS Captions: ${SITE_URL}/captions/${style.id}.ass
- EDL: ${SITE_URL}/edl/${style.id}.edl
- FFmpeg .sh: ${SITE_URL}/scripts/${style.id}.sh
`;
}

export function renderHistoryMarkdown() {
  const eraSections = VLOG_ERAS.map((era) => `## ${era.years}: ${era.title}
${era.vibe}
- Camera Tech: ${era.camera_tech}
- Editing Leap: ${era.editing_leap}
- Audio Signature: ${era.audio_signature}
- Mapped Styles: ${era.mapped_style_ids.join(", ")}
`).join("\n");

  const creatorRows = CREATOR_DIRECTORY.map(
    (creator) => `| ${creator.name} | ${creator.category} | ${creator.style_id} | ${creator.handles?.instagram || ""} | ${creator.featured_video?.title || ""} |`
  ).join("\n");

  return `# Vlog History & Creator Archive (2005 to 2026)

${eraSections}

## Verified Creators (${CREATOR_DIRECTORY.length})
| Creator | Category | Style | IG | Reference Video |
|---|---|---|---|---|
${creatorRows}
`;
}

export function renderLlmsTxt(styles = STYLES) {
  const styleLines = styles
    .map((styleItem) => `- [${styleItem.id} ${styleItem.name}](${SITE_URL}/styles/${styleItem.id}): ${styleItem.creators.primary} | ${styleItem.format.aspect} | ${styleItem.cut_rules.avg_shot_length_sec}s ASL | ${styleItem.audio_rules.target_lufs} LUFS`)
    .join("\n");

  return `# Vlog Studio by ${ORG_NAME}

> Public AI-readable vlog style archive, pre-shoot planner, real creator reference index, and 12-tool remote MCP server.

## Key Links
- [Studio UI](${SITE_URL}/)
- [Remote MCP Endpoint](${SITE_URL}/mcp)
- [Full Catalog JSON](${SITE_URL}/styles.json)
- [Creators & History JSON](${SITE_URL}/creators.json)
- [History Markdown](${SITE_URL}/history.md)
- [Full Text Reference](${SITE_URL}/llms-full.txt)
- [GitHub Repo](${REPO_URL})

## Endpoints
- \`/styles/:id\` SSR HTML detail page with VideoObject + HowTo JSON-LD
- \`/styles/:id.json\` and \`/styles/:id.md\` Style spec
- \`/templates/:id.txt\` Copy-paste AI edit prompt
- \`/skills/:id.md\` Agent SKILL.md
- \`/fcpxml/:id.fcpxml\` Final Cut / Resolve / Premiere beat markers
- \`/captions/:id.ass\` Styled SubStation Alpha captions with safe zones
- \`/edl/:id.edl\` CMX 3600 EDL
- \`/scripts/:id.sh\` Synced FFmpeg / auto-editor bash script
- \`POST /api/plan\`, \`POST /api/recommend\`, \`POST /api/remix\`, \`POST /api/compare\`, \`POST /api/cutlist\`, \`POST /api/audit\`

## Remote MCP Tools (12)
1. \`list_vlog_styles\`
2. \`get_vlog_style\`
3. \`recommend_vlog_style\`
4. \`get_edit_template\`
5. \`generate_vlog_plan\`
6. \`remix_vlog_style\`
7. \`compare_vlog_styles\`
8. \`list_creators_and_history\`
9. \`export_vlog_asset\`
10. \`parse_transcript_to_cutlist\`
11. \`export_nle_package\`
12. \`audit_edit_against_style\`

## All ${styles.length} Styles
${styleLines}
`;
}

export function renderLlmsFullTxt(styles = STYLES) {
  return `${renderLlmsTxt(styles)}\n\n---\n\n${renderHistoryMarkdown()}\n\n---\n\n${styles.map((styleItem) => renderStyleMarkdown(styleItem)).join("\n---\n\n")}`;
}
