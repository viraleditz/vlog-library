const SITE_ORIGIN = window.location.origin;

const state = {
  families: [],
  styles: [],
  filters: {
    query: "",
    family: "all",
    aspect: "all",
    pacing: "all",
    ai: "all"
  },
  activeView: "library",
  compareIds: ["V-04", "V-14"],
  modalStyleId: null,
  modalBeatIdx: 0,
  modalTab: "breakdown",
  modalToolTarget: "generic"
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtDur(sec) {
  const n = Math.max(0, Math.round(Number(sec) || 0));
  const m = Math.floor(n / 60);
  const s = n % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function familyName(id) {
  return state.families.find((f) => f.id === id)?.name || id;
}

function findStyle(id) {
  return state.styles.find((s) => s.id.toLowerCase() === String(id || "").toLowerCase()) || null;
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    el.hidden = true;
  }, 2200);
}

async function copyText(text, label = "Copied") {
  try {
    await navigator.clipboard.writeText(text);
    toast(label);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    toast(label);
  }
}

function buildEditPromptClient(style, { topic = "[INSERT YOUR VLOG TOPIC]", durationSec, notes = "", toolTarget = "generic" } = {}) {
  const dur = Number(durationSec) > 0 ? Math.round(Number(durationSec)) : style.format.runtime_sec.ideal;
  const beats = style.beats
    .map((b) => {
      const s = fmtDur((dur * b.pct_start) / 100);
      const e = fmtDur((dur * b.pct_end) / 100);
      return `- [${s}–${e}] ${b.label}: ${b.ai_instruction} (Cut rule: ${b.cut_rule}; Audio: ${b.audio_cue})`;
    })
    .join("\n");

  const steps = style.ai_steps
    .map((st) => `${st.step}. [${st.owner}] ${st.title} (${st.tool}): ${st.instruction}`)
    .join("\n");

  let toolNote = "";
  if (toolTarget === "ffmpeg") {
    toolNote = `\nTARGET TOOLING (FFMPEG / CLI):\n- Pipeline hint: ${style.ai_editability.ffmpeg_hint}`;
  } else if (toolTarget === "agentic-cuts") {
    toolNote = `\nTARGET TOOLING (AGENTIC CUTS / HYPERFRAMES):\n- Load spec from https://vlog.dreytools.com/styles/${style.id}.json and enforce ${style.cut_rules.silence_trim_ms}ms silence threshold + ${style.audio_rules.target_lufs} LUFS.`;
  } else if (toolTarget === "descript") {
    toolNote = `\nTARGET TOOLING (DESCRIPT):\n- Shorten word gaps > ${style.cut_rules.silence_trim_ms}ms; filler policy: ${style.cut_rules.filler_word_removal}; export at ${style.audio_rules.target_lufs} LUFS.`;
  } else if (toolTarget === "resolve-premiere") {
    toolNote = `\nTARGET TOOLING (RESOLVE / PREMIERE XML):\n- Separate V1 A-Roll, V2 B-Roll (${style.shot_recipe.b_roll_pct}%), V3 Graphics, A1 Voice, A2 Room/SFX, A3 Music with ${style.cut_rules.j_l_cut_offset_ms}ms J/L-cuts.`;
  }

  return `EDIT THIS VLOG USING TEMPLATE ${style.id} (${style.name})
Source Spec: https://vlog.dreytools.com/styles/${style.id}.json

PROJECT BRIEF
- Topic / Premise: ${topic}
- Format: ${style.format.aspect} (${style.format.resolution} @ ${style.format.fps}fps)
- Target Runtime: ${fmtDur(dur)} (${dur}s)
- Vibe: ${style.tagline}
${notes ? `- Footage / Notes: ${notes}` : "- Footage / Notes: [Paste transcript, clip list, or folder path here]"}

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

5. TIMELINE BEATS (SCALED TO ${fmtDur(dur)})
${beats}

6. EXECUTION PIPELINE
${steps}
${toolNote}

7. DO NOT DO
${style.avoid.map((a) => `- ${a}`).join("\n")}

DELIVERABLES TO OUTPUT FIRST
1. A timestamped EDL / paper edit mapping my clips to each beat above.
2. Any missing B-roll or short VO pickup lines needed to hit the cut ratios.
3. Exact FFmpeg/XML/edit commands or final rendered video matching every metric above.`;
}

function buildScaledPlanClient(style, topic, dur, notes, toolTarget) {
  const durationSec = Math.max(10, Math.round(Number(dur) || style.format.runtime_sec.ideal));
  const estCuts = Math.max(1, Math.round(durationSec / style.cut_rules.avg_shot_length_sec));
  const bRollSec = Math.round((durationSec * style.shot_recipe.b_roll_pct) / 100);
  const avgHold = (style.shot_recipe.b_roll_hold_sec[0] + style.shot_recipe.b_roll_hold_sec[1]) / 2;
  const estBRollClips = Math.max(1, Math.round(bRollSec / Math.max(1, avgHold)));

  const scaledBeats = style.beats.map((b) => {
    const startSec = Math.round((durationSec * b.pct_start) / 100);
    const endSec = Math.round((durationSec * b.pct_end) / 100);
    return {
      ...b,
      start_sec: startSec,
      end_sec: endSec,
      duration_sec: Math.max(1, endSec - startSec),
      timecode: `${fmtDur(startSec)}–${fmtDur(endSec)}`
    };
  });

  const md = [
    `# ${style.id} · ${style.name} — Vlog Plan`,
    `**Topic:** ${topic}`,
    `**Runtime:** ${fmtDur(durationSec)} (${durationSec}s) | **Aspect:** ${style.format.aspect}`,
    `**Est. Cuts:** ~${estCuts} (${style.cut_rules.avg_shot_length_sec}s ASL) | **B-Roll Clips:** ~${estBRollClips}+`,
    notes ? `**Notes:** ${notes}` : null,
    "",
    "## Beat Sheet",
    ...scaledBeats.map(
      (b, idx) =>
        `### ${idx + 1}. [${b.timecode}] ${b.label}\n- Goal: ${b.goal}\n- Camera: ${b.camera}\n- Cut Rule: ${b.cut_rule}\n- Audio: ${b.audio_cue}`
    ),
    "",
    "## Pre-Shoot Checklist",
    ...style.preshoot_checklist.map((c) => `- [ ] ${c}`)
  ]
    .filter((x) => x !== null)
    .join("\n");

  const prompt = buildEditPromptClient(style, {
    topic,
    durationSec,
    notes,
    toolTarget
  });

  const jsonSpec = {
    style_id: style.id,
    style_name: style.name,
    topic,
    target_duration_sec: durationSec,
    aspect: style.format.aspect,
    estimated_cuts: estCuts,
    estimated_broll_clips: estBRollClips,
    cut_rules: style.cut_rules,
    shot_recipe: style.shot_recipe,
    audio_rules: style.audio_rules,
    visual_rules: style.visual_rules,
    beats: scaledBeats
  };

  return { durationSec, estCuts, estBRollClips, scaledBeats, md, prompt, jsonSpec };
}

function getFilteredStyles() {
  const { query, family, aspect, pacing, ai } = state.filters;
  return state.styles.filter((s) => {
    if (family !== "all" && s.family !== family) return false;
    if (aspect !== "all" && s.format.aspect !== aspect && s.format.aspect !== "both") return false;
    if (pacing !== "all" && s.pacing !== pacing) return false;
    if (ai !== "all" && s.ai_editability.tier !== ai) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay = [
        s.id,
        s.slug,
        s.name,
        s.tagline,
        s.reference_feel,
        familyName(s.family),
        ...s.best_for,
        ...s.ai_editability.recommended_stack
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderTimelineStrip(beats, interactive = false, selectedIdx = 0) {
  return beats
    .map((b, i) => {
      const w = b.pct_end - b.pct_start;
      const cls = `timeline-seg beat-${b.color_role}${interactive && i === selectedIdx ? " is-selected" : ""}`;
      if (interactive) {
        return `<button class="${cls}" style="width:${w}%" data-beat-idx="${i}" title="${esc(b.label)} (${b.pct_start}%–${b.pct_end}%)" type="button">${w >= 14 ? esc(b.label.split(" ")[0]) : ""}</button>`;
      }
      return `<span class="${cls}" style="width:${w}%" title="${esc(b.label)} (${b.pct_start}%–${b.pct_end}%)"></span>`;
    })
    .join("");
}

function renderGrid() {
  const list = getFilteredStyles();
  $("#results-label").textContent = `Showing ${list.length} of ${state.styles.length} styles`;
  const grid = $("#styles-grid");
  if (!list.length) {
    grid.innerHTML = `<div class="card"><h3>No styles matched those filters.</h3><p class="muted">Clear search or widen aspect/pacing filters.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map((s) => {
      const aiCls = s.ai_editability.tier === "high" ? "badge-ai-high" : "badge-ai-assisted";
      const isCmp = state.compareIds.includes(s.id);
      return `
      <article class="style-card" data-id="${s.id}">
        <div class="card-top">
          <div class="badge-row">
            <span class="badge badge-id">${s.id}</span>
            <span class="badge badge-aspect">${esc(s.format.aspect)}</span>
            <span class="badge ${aiCls}">AI ${s.ai_editability.score}/10 (${s.ai_editability.automated_pct}%)</span>
          </div>
          <span class="family-tag">${esc(familyName(s.family))}</span>
        </div>

        <div>
          <h3>${esc(s.name)}</h3>
          <p class="card-tagline">${esc(s.tagline)}</p>
        </div>

        <div class="timeline-bar" aria-label="Beat timeline">${renderTimelineStrip(s.beats, false)}</div>

        <div class="telemetry-row">
          <div class="tele-cell"><span>Ideal Length</span><strong>${fmtDur(s.format.runtime_sec.ideal)}</strong></div>
          <div class="tele-cell"><span>Cut Cadence</span><strong>${s.cut_rules.avg_shot_length_sec}s ASL</strong></div>
          <div class="tele-cell"><span>A / B / Gfx</span><strong>${s.shot_recipe.a_roll_pct}/${s.shot_recipe.b_roll_pct}/${s.shot_recipe.screen_or_graphic_pct}%</strong></div>
        </div>

        <div class="card-actions">
          <button class="btn btn-cyan btn-sm act-copy-tpl" data-id="${s.id}" type="button">Copy AI Template</button>
          <button class="btn btn-ghost btn-sm act-inspect" data-id="${s.id}" type="button">Inspect</button>
          <button class="btn btn-ghost btn-sm act-plan" data-id="${s.id}" type="button">Plan</button>
          <label class="compare-check">
            <input type="checkbox" class="act-cmp" data-id="${s.id}" ${isCmp ? "checked" : ""}>
            <span>Compare</span>
          </label>
        </div>
      </article>`;
    })
    .join("");
}

function renderFinder() {
  const gear = $("#finder-gear").value;
  const aspect = $("#finder-aspect").value;
  const energy = $("#finder-energy").value;
  const goal = $("#finder-goal").value.trim().toLowerCase();

  const scored = state.styles
    .map((s) => {
      let score = s.ai_editability.score * 1.6;
      const reasons = [];
      if (aspect !== "any") {
        if (s.format.aspect === aspect) {
          score += 30;
          reasons.push(`${aspect} native`);
        } else if (s.format.aspect === "both") {
          score += 18;
          reasons.push(`Works in ${aspect}`);
        } else {
          score -= 20;
        }
      }
      if (gear !== "any" && s.effort === gear) {
        score += 22;
        reasons.push(`Matches ${gear.replace("-", " ")}`);
      }
      if (energy !== "any" && s.pacing === energy) {
        score += 20;
        reasons.push(`${energy} pacing`);
      }
      if (goal) {
        const hay = `${s.name} ${s.tagline} ${s.best_for.join(" ")}`.toLowerCase();
        for (const w of goal.split(/\s+/).filter((x) => x.length > 2)) {
          if (hay.includes(w)) score += 9;
        }
      }
      if (s.ai_editability.score >= 9) reasons.push(`${s.ai_editability.automated_pct}% AI-ready`);
      return { style: s, score, reasons };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  $("#finder-results").innerHTML = scored
    .map(
      (r, idx) => `
    <div class="rec-card">
      <div class="rec-top">
        <span class="badge badge-id">#${idx + 1} · ${r.style.id}</span>
        <span class="badge">${esc(r.style.format.aspect)} · ${fmtDur(r.style.format.runtime_sec.ideal)}</span>
      </div>
      <strong>${esc(r.style.name)}</strong>
      <p class="muted" style="font-size:12px">${esc(r.reasons.join(" · ") || r.style.tagline)}</p>
      <div class="btn-row">
        <button class="btn btn-cyan btn-sm act-copy-tpl" data-id="${r.style.id}" type="button">Copy Template</button>
        <button class="btn btn-ghost btn-sm act-inspect" data-id="${r.style.id}" type="button">Inspect</button>
        <button class="btn btn-ghost btn-sm act-plan" data-id="${r.style.id}" type="button">Plan</button>
      </div>
    </div>`
    )
    .join("");
}

function renderDossierModal() {
  const s = findStyle(state.modalStyleId);
  if (!s) return;

  const aiCls = s.ai_editability.tier === "high" ? "badge-ai-high" : "badge-ai-assisted";
  $("#dossier-badges").innerHTML = `
    <span class="badge badge-id">${s.id}</span>
    <span class="badge badge-aspect">${esc(s.format.aspect)} · ${esc(s.format.resolution)} @ ${s.format.fps}fps</span>
    <span class="badge ${aiCls}">AI ${s.ai_editability.score}/10 (${s.ai_editability.automated_pct}% automated)</span>
    <span class="badge">${esc(familyName(s.family))}</span>
  `;
  $("#dossier-title").textContent = s.name;
  $("#dossier-tagline").textContent = s.tagline;
  $("#dossier-runtime-meta").textContent = `Ideal ${fmtDur(s.format.runtime_sec.ideal)} (${fmtDur(s.format.runtime_sec.min)}–${fmtDur(s.format.runtime_sec.max)}) · ${s.cut_rules.cuts_per_min} cuts/min`;

  $("#dossier-timeline-bar").innerHTML = renderTimelineStrip(s.beats, true, state.modalBeatIdx);

  const beat = s.beats[state.modalBeatIdx] || s.beats[0];
  $("#dossier-beat-detail").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <strong>${esc(beat.label)}</strong>
      <span class="timecode">${beat.pct_start}% – ${beat.pct_end}% of runtime</span>
    </div>
    <p>${esc(beat.goal)}</p>
    <div class="beat-detail-grid">
      <div class="beat-kv"><span>Camera</span>${esc(beat.camera)}</div>
      <div class="beat-kv"><span>Cut Rule</span>${esc(beat.cut_rule)}</div>
      <div class="beat-kv"><span>Audio Cue</span>${esc(beat.audio_cue)}</div>
      <div class="beat-kv"><span>AI Edit Instruction</span>${esc(beat.ai_instruction)}</div>
    </div>
  `;

  const isVert = s.format.aspect === "9:16";
  let capClass = "wf-caption-off";
  let capLabel = "No continuous captions";
  if (s.visual_rules.caption_enabled) {
    if (s.id === "V-14") {
      capClass = "wf-caption-box";
      capLabel = '"Centered Single Quote Title"';
    } else {
      capClass = "wf-caption-lower";
      capLabel = `${s.visual_rules.max_words_per_line}-word safe-zone captions`;
    }
  }

  $("#dossier-frame-preview").innerHTML = `
    <div class="wireframe ${isVert ? "is-9-16" : "is-16-9"}">
      <div class="wf-meta"><span>${esc(s.format.aspect)}</span><span>${s.audio_rules.target_lufs} LUFS</span></div>
      <div class="wf-subject">${s.shot_recipe.a_roll_pct}% A</div>
      <div class="wf-caption ${capClass}">${esc(capLabel)}</div>
    </div>
  `;

  $$(".dtab").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.dtab === state.modalTab));
  const body = $("#dossier-tab-body");

  if (state.modalTab === "breakdown") {
    body.innerHTML = `
      <div class="spec-grid">
        <div class="spec-box">
          <h4>Pacing &amp; Cut Rhythm</h4>
          <div class="kv-row"><span>Avg Shot Length</span><strong>${s.cut_rules.avg_shot_length_sec}s</strong></div>
          <div class="kv-row"><span>Cuts / Minute</span><strong>${s.cut_rules.cuts_per_min}</strong></div>
          <div class="kv-row"><span>Max Static Shot</span><strong>${s.cut_rules.max_static_shot_sec}s</strong></div>
          <div class="kv-row"><span>Silence Trim</span><strong>${s.cut_rules.silence_trim_ms}ms</strong></div>
          <div class="kv-row"><span>Filler Removal</span><strong>${esc(s.cut_rules.filler_word_removal)}</strong></div>
          <div class="kv-row"><span>J/L-Cut Offset</span><strong>${s.cut_rules.j_l_cut_offset_ms}ms</strong></div>
          <p class="muted" style="font-size:12px">${esc(s.cut_rules.rhythm_note)}</p>
        </div>

        <div class="spec-box">
          <h4>Camera &amp; Shot Recipe</h4>
          <div class="kv-row"><span>Shot Mix (A / B / Gfx)</span><strong>${s.shot_recipe.a_roll_pct}% / ${s.shot_recipe.b_roll_pct}% / ${s.shot_recipe.screen_or_graphic_pct}%</strong></div>
          <div class="kv-row"><span>B-Roll Hold</span><strong>${s.shot_recipe.b_roll_hold_sec[0]}s–${s.shot_recipe.b_roll_hold_sec[1]}s</strong></div>
          <div class="kv-row"><span>Lens Feel</span><strong>${esc(s.shot_recipe.lens_feel)}</strong></div>
          <p class="muted" style="font-size:12px"><strong>Movement:</strong> ${esc(s.shot_recipe.camera_movement)}</p>
          <p class="muted" style="font-size:12px"><strong>Framing:</strong> ${esc(s.shot_recipe.framing_notes)}</p>
        </div>

        <div class="spec-box">
          <h4>Audio &amp; Sound Design</h4>
          <div class="kv-row"><span>Target Loudness</span><strong>${s.audio_rules.target_lufs} LUFS (${s.audio_rules.true_peak_db} dBTP)</strong></div>
          <div class="kv-row"><span>Music Under Voice</span><strong>${s.audio_rules.music_bed_db_under_voice} dB</strong></div>
          <div class="kv-row"><span>Music Solo</span><strong>${s.audio_rules.music_bed_db_solo} dB</strong></div>
          <div class="kv-row"><span>Room Tone / Beat Sync</span><strong>${s.audio_rules.room_tone_keep ? "Keep" : "Trim"} / ${s.audio_rules.beat_sync ? "Yes" : "No"}</strong></div>
          <p class="muted" style="font-size:12px">${esc(s.audio_rules.sound_notes)}</p>
        </div>

        <div class="spec-box">
          <h4>Visual Grade &amp; Captions</h4>
          <p class="muted" style="font-size:12px"><strong>Grade:</strong> ${esc(s.visual_rules.color_grade)}</p>
          <p class="muted" style="font-size:12px"><strong>Captions:</strong> ${s.visual_rules.caption_enabled ? "On" : "Off"} — ${esc(s.visual_rules.caption_style)}</p>
          <p class="muted" style="font-size:12px"><strong>Chapters:</strong> ${esc(s.visual_rules.chapter_cards)}</p>
          <p class="muted" style="font-size:12px"><strong>What Ruins It:</strong> ${esc(s.avoid[0])}</p>
        </div>
      </div>
      <div class="spec-grid">
        <div class="spec-box">
          <h4>Best For</h4>
          <ul>${s.best_for.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="spec-box">
          <h4>Avoid (Anti-Patterns)</h4>
          <ul>${s.avoid.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
      </div>
    `;
  } else if (state.modalTab === "ai-template") {
    const prompt = buildEditPromptClient(s, { toolTarget: state.modalToolTarget });
    body.innerHTML = `
      <div class="spec-grid">
        <div class="spec-box">
          <h4>What AI Automates (${s.ai_editability.automated_pct}%)</h4>
          <ul>${s.ai_editability.ai_handles.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="spec-box">
          <h4>What Needs Human Taste</h4>
          <ul>${s.ai_editability.human_handles.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <p class="muted" style="font-size:12px"><strong>FFmpeg Hint:</strong> <code>${esc(s.ai_editability.ffmpeg_hint)}</code></p>
        </div>
      </div>
      <div>
        <h4 style="margin-bottom:8px">Execution Pipeline</h4>
        <div class="step-list">
          ${s.ai_steps
            .map(
              (st) => `
            <div class="step-row">
              <span class="step-num">${st.step}</span>
              <div>
                <strong>${esc(st.title)}</strong>
                <span class="owner-pill ${st.owner === "AI" ? "owner-ai" : "owner-human"}">${st.owner} · ${esc(st.tool)}</span>
                <p class="muted" style="font-size:12px;margin-top:3px">${esc(st.instruction)}</p>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>
      <div class="spec-box">
        <div class="output-head">
          <div>
            <h4>Ready-to-Paste AI Edit Prompt</h4>
            <p class="muted" style="font-size:12px">Switch target workflow or copy straight into your agent.</p>
          </div>
          <div class="btn-row">
            <select id="modal-tool-select" aria-label="AI tool target" style="background:var(--surface);border:1px solid var(--border);border-radius:6px;padding:5px 8px;font-size:12px">
              <option value="generic" ${state.modalToolTarget === "generic" ? "selected" : ""}>Generic AI Agent</option>
              <option value="agentic-cuts" ${state.modalToolTarget === "agentic-cuts" ? "selected" : ""}>Agentic Cuts / HyperFrames</option>
              <option value="ffmpeg" ${state.modalToolTarget === "ffmpeg" ? "selected" : ""}>FFmpeg CLI</option>
              <option value="descript" ${state.modalToolTarget === "descript" ? "selected" : ""}>Descript</option>
              <option value="resolve-premiere" ${state.modalToolTarget === "resolve-premiere" ? "selected" : ""}>Resolve / Premiere XML</option>
            </select>
            <button class="btn btn-cyan btn-sm" id="modal-copy-prompt-inner" type="button">Copy Prompt</button>
          </div>
        </div>
        <pre class="code-box">${esc(prompt)}</pre>
      </div>
    `;
  } else if (state.modalTab === "preshoot") {
    body.innerHTML = `
      <p class="muted" style="font-size:13px">Capture these exact shots and audio inputs while filming so AI can edit your footage with zero gaps:</p>
      <ul class="checklist">
        ${s.preshoot_checklist
          .map(
            (item) => `
          <li>
            <input type="checkbox" class="chk-item">
            <span>${esc(item)}</span>
          </li>`
          )
          .join("")}
      </ul>
    `;
  } else {
    body.innerHTML = `
      <div class="endpoint-table">
        <div class="ep-row"><code>GET /styles/${s.id}.json</code><span>Full JSON spec + prompt</span><a href="/styles/${s.id}.json" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /styles/${s.id}.md</code><span>Markdown dossier</span><a href="/styles/${s.id}.md" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /templates/${s.id}.txt</code><span>Plain-text copy-paste AI prompt</span><a href="/templates/${s.id}.txt" target="_blank" rel="noopener">Open</a></div>
      </div>
      <pre class="code-box">${esc(JSON.stringify(s, null, 2))}</pre>
    `;
  }
}

function openModal(id) {
  const s = findStyle(id);
  if (!s) return;
  state.modalStyleId = s.id;
  state.modalBeatIdx = 0;
  state.modalTab = "breakdown";
  $("#dossier-modal").hidden = false;
  history.replaceState(null, "", `#${s.id}`);
  renderDossierModal();
}

function closeModal() {
  $("#dossier-modal").hidden = true;
  state.modalStyleId = null;
  if (window.location.hash.startsWith("#V-")) {
    history.replaceState(null, "", `#${state.activeView}`);
  }
}

function renderPlanner() {
  const style = findStyle($("#plan-style").value) || state.styles[0];
  if (!style) return;
  const topic = $("#plan-topic").value.trim() || "My Vlog Episode";
  const dur = Number($("#plan-duration").value) || style.format.runtime_sec.ideal;
  const toolTarget = $("#plan-tool").value;
  const notes = $("#plan-notes").value.trim();

  const plan = buildScaledPlanClient(style, topic, dur, notes, toolTarget);

  $("#plan-stats").innerHTML = `
    <div class="tele-cell"><span>Aspect</span><strong>${esc(style.format.aspect)}</strong></div>
    <div class="tele-cell"><span>Est. Cuts</span><strong>~${plan.estCuts} cuts</strong></div>
    <div class="tele-cell"><span>B-Roll Needed</span><strong>~${plan.estBRollClips}+ clips</strong></div>
    <div class="tele-cell"><span>Audio Target</span><strong>${style.audio_rules.target_lufs} LUFS</strong></div>
  `;

  $("#plan-prompt-out").textContent = plan.prompt;
  $("#plan-json-out").textContent = JSON.stringify(plan.jsonSpec, null, 2);
  $("#plan-beats-visual").innerHTML =
    plan.scaledBeats
      .map(
        (b, idx) => `
      <div class="plan-beat-card">
        <div class="plan-beat-top">
          <strong>${idx + 1}. ${esc(b.label)}</strong>
          <span class="timecode">${b.timecode} (${b.duration_sec}s)</span>
        </div>
        <p>${esc(b.goal)}</p>
        <p class="muted" style="font-size:12px"><strong>Camera:</strong> ${esc(b.camera)} · <strong>Cut:</strong> ${esc(b.cut_rule)}</p>
      </div>`
      )
      .join("") +
    `<div class="plan-beat-card"><strong>Pre-Shoot Shot List</strong><ul class="checklist" style="margin-top:6px">${style.preshoot_checklist
      .map((c) => `<li><input type="checkbox" class="chk-item"><span>${esc(c)}</span></li>`)
      .join("")}</ul></div>`;

  renderPlanner._latest = plan;
}

function renderCompare() {
  const a = findStyle($("#compare-a").value) || state.styles[0];
  const b = findStyle($("#compare-b").value) || state.styles[1];
  if (!a || !b) return;

  $("#compare-grid").innerHTML = [a, b]
    .map(
      (s) => `
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div class="card-top">
        <span class="badge badge-id">${s.id}</span>
        <span class="badge">${esc(s.format.aspect)} · ${esc(familyName(s.family))}</span>
      </div>
      <h3>${esc(s.name)}</h3>
      <p class="muted" style="font-size:13px">${esc(s.tagline)}</p>
      <div class="timeline-bar">${renderTimelineStrip(s.beats)}</div>
      <div class="spec-box">
        <div class="kv-row"><span>Ideal Runtime</span><strong>${fmtDur(s.format.runtime_sec.ideal)}</strong></div>
        <div class="kv-row"><span>Pacing / ASL</span><strong>${s.pacing} · ${s.cut_rules.avg_shot_length_sec}s</strong></div>
        <div class="kv-row"><span>Cuts / Min</span><strong>${s.cut_rules.cuts_per_min}</strong></div>
        <div class="kv-row"><span>Silence Trim</span><strong>${s.cut_rules.silence_trim_ms}ms</strong></div>
        <div class="kv-row"><span>Shot Mix (A/B/Gfx)</span><strong>${s.shot_recipe.a_roll_pct}/${s.shot_recipe.b_roll_pct}/${s.shot_recipe.screen_or_graphic_pct}%</strong></div>
        <div class="kv-row"><span>Loudness</span><strong>${s.audio_rules.target_lufs} LUFS</strong></div>
        <div class="kv-row"><span>Music Under Voice</span><strong>${s.audio_rules.music_bed_db_under_voice} dB</strong></div>
        <div class="kv-row"><span>Captions</span><strong>${s.visual_rules.caption_enabled ? esc(s.visual_rules.caption_style) : "Off"}</strong></div>
        <div class="kv-row"><span>AI Editability</span><strong>${s.ai_editability.score}/10 (${s.ai_editability.automated_pct}%)</strong></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-cyan btn-sm act-copy-tpl" data-id="${s.id}" type="button">Copy AI Template</button>
        <button class="btn btn-ghost btn-sm act-inspect" data-id="${s.id}" type="button">Inspect</button>
      </div>
    </div>`
    )
    .join("");
}

function switchView(viewName) {
  state.activeView = viewName;
  $$(".nav-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.view === viewName));
  $$(".view").forEach((v) => {
    v.hidden = v.id !== `view-${viewName}`;
  });
  if (viewName === "planner") renderPlanner();
  if (viewName === "compare") renderCompare();
}

function populateSelects() {
  const famSel = $("#filter-family");
  for (const f of state.families) {
    const opt = document.createElement("option");
    opt.value = f.id;
    opt.textContent = f.name;
    famSel.appendChild(opt);
  }

  for (const selId of ["#plan-style", "#compare-a", "#compare-b"]) {
    const sel = $(selId);
    sel.innerHTML = state.styles
      .map((s) => `<option value="${s.id}">${s.id} · ${esc(s.name)} (${s.format.aspect})</option>`)
      .join("");
  }
  $("#plan-style").value = "V-04";
  $("#compare-a").value = state.compareIds[0];
  $("#compare-b").value = state.compareIds[1];
  $("#compare-count").textContent = String(state.compareIds.length);
  $("#nav-count").textContent = String(state.styles.length);

  $("#mcp-config-box").textContent = JSON.stringify(
    {
      mcpServers: {
        "vlog-library": {
          url: `${SITE_ORIGIN}/mcp`
        }
      }
    },
    null,
    2
  );
}

function wireEvents() {
  $$(".nav-btn").forEach((btn) =>
    btn.addEventListener("click", () => switchView(btn.dataset.view))
  );
  $("#brand-home").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("library");
  });

  $("#open-finder-btn").addEventListener("click", () => {
    $("#finder-panel").hidden = !$("#finder-panel").hidden;
    if (!$("#finder-panel").hidden) renderFinder();
  });
  $("#close-finder-btn").addEventListener("click", () => {
    $("#finder-panel").hidden = true;
  });

  for (const id of ["#finder-gear", "#finder-aspect", "#finder-energy", "#finder-goal"]) {
    $(id).addEventListener("input", renderFinder);
    $(id).addEventListener("change", renderFinder);
  }

  $("#copy-mcp-url-btn").addEventListener("click", () =>
    copyText(`${SITE_ORIGIN}/mcp`, "Copied MCP URL: vlog.dreytools.com/mcp")
  );
  $("#mcp-copy-endpoint").addEventListener("click", () =>
    copyText(`${SITE_ORIGIN}/mcp`, "Copied MCP endpoint URL")
  );
  $("#mcp-copy-config").addEventListener("click", () =>
    copyText($("#mcp-config-box").textContent, "Copied MCP client config JSON")
  );

  $("#search-input").addEventListener("input", (e) => {
    state.filters.query = e.target.value;
    renderGrid();
  });
  $("#filter-family").addEventListener("change", (e) => {
    state.filters.family = e.target.value;
    renderGrid();
  });

  $$("[data-aspect]").forEach((btn) =>
    btn.addEventListener("click", () => {
      $$("[data-aspect]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.filters.aspect = btn.dataset.aspect;
      renderGrid();
    })
  );
  $$("[data-pacing]").forEach((btn) =>
    btn.addEventListener("click", () => {
      $$("[data-pacing]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.filters.pacing = btn.dataset.pacing;
      renderGrid();
    })
  );
  $$("[data-ai]").forEach((btn) =>
    btn.addEventListener("click", () => {
      $$("[data-ai]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.filters.ai = btn.dataset.ai;
      renderGrid();
    })
  );

  // Delegated clicks for cards, finder, compare, modal
  document.addEventListener("click", (e) => {
    const copyTpl = e.target.closest(".act-copy-tpl");
    if (copyTpl) {
      const s = findStyle(copyTpl.dataset.id);
      if (s) copyText(buildEditPromptClient(s), `Copied ${s.id} AI edit template`);
      return;
    }

    const inspectBtn = e.target.closest(".act-inspect");
    if (inspectBtn) {
      openModal(inspectBtn.dataset.id);
      return;
    }

    const planBtn = e.target.closest(".act-plan");
    if (planBtn) {
      const s = findStyle(planBtn.dataset.id);
      if (s) {
        $("#plan-style").value = s.id;
        $("#plan-duration").value = s.format.runtime_sec.ideal;
        closeModal();
        switchView("planner");
      }
      return;
    }

    const beatSeg = e.target.closest("[data-beat-idx]");
    if (beatSeg) {
      state.modalBeatIdx = Number(beatSeg.dataset.beatIdx) || 0;
      renderDossierModal();
      return;
    }

    const dtab = e.target.closest(".dtab");
    if (dtab) {
      state.modalTab = dtab.dataset.dtab;
      renderDossierModal();
      return;
    }

    if (e.target.id === "modal-copy-prompt-inner") {
      const s = findStyle(state.modalStyleId);
      if (s) copyText(buildEditPromptClient(s, { toolTarget: state.modalToolTarget }), `Copied ${s.id} AI prompt`);
      return;
    }

    const promptPill = e.target.closest(".prompt-pill");
    if (promptPill) {
      copyText(promptPill.dataset.copy, "Copied example agent prompt");
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.classList.contains("act-cmp")) {
      const id = e.target.dataset.id;
      if (e.target.checked) {
        if (!state.compareIds.includes(id)) {
          state.compareIds = [state.compareIds[1] || id, id].filter(Boolean);
        }
      } else {
        state.compareIds = state.compareIds.filter((x) => x !== id);
      }
      $("#compare-a").value = state.compareIds[0] || state.styles[0].id;
      $("#compare-b").value = state.compareIds[1] || state.styles[1].id;
      $("#compare-count").textContent = String(state.compareIds.length);
      renderGrid();
      return;
    }

    if (e.target.id === "modal-tool-select") {
      state.modalToolTarget = e.target.value;
      renderDossierModal();
      return;
    }

    if (e.target.classList.contains("chk-item")) {
      e.target.closest("li")?.classList.toggle("is-checked", e.target.checked);
    }
  });

  // Modal controls
  $("#close-modal-btn").addEventListener("click", closeModal);
  $("#dossier-modal").addEventListener("click", (e) => {
    if (e.target.id === "dossier-modal") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#dossier-modal").hidden) closeModal();
  });

  $("#modal-copy-prompt").addEventListener("click", () => {
    const s = findStyle(state.modalStyleId);
    if (s) copyText(buildEditPromptClient(s, { toolTarget: state.modalToolTarget }), `Copied ${s.id} AI edit prompt`);
  });
  $("#modal-copy-shoot").addEventListener("click", () => {
    const s = findStyle(state.modalStyleId);
    if (s) {
      const md = `# ${s.id} ${s.name} — Pre-Shoot Checklist\n` + s.preshoot_checklist.map((c) => `- [ ] ${c}`).join("\n");
      copyText(md, `Copied ${s.id} shoot list`);
    }
  });
  $("#modal-copy-json").addEventListener("click", () => {
    const s = findStyle(state.modalStyleId);
    if (s) copyText(JSON.stringify(s, null, 2), `Copied ${s.id} JSON spec`);
  });
  $("#modal-copy-md-link").addEventListener("click", () => {
    const s = findStyle(state.modalStyleId);
    if (s) copyText(`${SITE_ORIGIN}/styles/${s.id}.md`, `Copied ${s.id}.md link`);
  });
  $("#modal-open-planner").addEventListener("click", () => {
    const s = findStyle(state.modalStyleId);
    if (s) {
      $("#plan-style").value = s.id;
      $("#plan-duration").value = s.format.runtime_sec.ideal;
      closeModal();
      switchView("planner");
    }
  });

  // Planner listeners
  $("#plan-style").addEventListener("change", () => {
    const s = findStyle($("#plan-style").value);
    if (s) $("#plan-duration").value = s.format.runtime_sec.ideal;
    renderPlanner();
  });
  for (const id of ["#plan-topic", "#plan-duration", "#plan-tool", "#plan-notes"]) {
    $(id).addEventListener("input", renderPlanner);
    $(id).addEventListener("change", renderPlanner);
  }
  $$("[data-dur]").forEach((btn) =>
    btn.addEventListener("click", () => {
      $("#plan-duration").value = btn.dataset.dur;
      renderPlanner();
    })
  );
  $("#copy-plan-prompt-btn").addEventListener("click", () => {
    if (renderPlanner._latest) copyText(renderPlanner._latest.prompt, "Copied filled AI edit prompt");
  });
  $("#copy-plan-beats-btn").addEventListener("click", () => {
    if (renderPlanner._latest) copyText(renderPlanner._latest.md, "Copied Markdown beat sheet");
  });
  $("#copy-plan-json-btn").addEventListener("click", () => {
    if (renderPlanner._latest) copyText(JSON.stringify(renderPlanner._latest.jsonSpec, null, 2), "Copied scaled JSON spec");
  });
  $("#download-plan-json-btn").addEventListener("click", () => {
    if (!renderPlanner._latest) return;
    const blob = new Blob([JSON.stringify(renderPlanner._latest.jsonSpec, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${renderPlanner._latest.jsonSpec.style_id.toLowerCase()}-plan.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // Compare listeners
  $("#compare-a").addEventListener("change", renderCompare);
  $("#compare-b").addEventListener("change", renderCompare);
}

async function init() {
  const res = await fetch("/styles.json");
  const data = await res.json();
  state.families = data.families || [];
  state.styles = data.styles || [];

  populateSelects();
  wireEvents();
  renderGrid();

  const hash = window.location.hash.replace("#", "").trim();
  if (hash) {
    const target = findStyle(hash);
    if (target) {
      openModal(target.id);
    } else if (["library", "planner", "compare", "mcp"].includes(hash)) {
      switchView(hash);
    }
  }
}

init().catch((err) => {
  console.error(err);
  $("#styles-grid").innerHTML = `<div class="card"><h3>Failed to load catalog</h3><p class="muted">${esc(err.message)}</p></div>`;
});
