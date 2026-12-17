import { FAMILIES, STYLES } from "/lib/styles.js";
import {
  findStyle,
  getFamilyName,
  filterStyles,
  recommendStyles,
  formatDuration,
  buildScaledPlan,
  renderEditTemplatePrompt,
  renderFfmpegScript,
  renderAgentSkillMarkdown,
  renderCmxEdl
} from "/lib/formatters.js";

const SITE_ORIGIN = window.location.origin;
const FAV_KEY = "vlogstudio_favorites_v1";
const CHK_KEY = "vlogstudio_preshoot_checks_v1";

function loadJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJsonStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore private browsing quota errors
  }
}

const state = {
  families: FAMILIES,
  styles: STYLES,
  favorites: new Set(loadJsonStorage(FAV_KEY, ["V-04", "V-14"])),
  checks: loadJsonStorage(CHK_KEY, {}),
  filters: {
    query: "",
    family: "all",
    aspect: "all",
    pacing: "all",
    ai: "all",
    favOnly: false
  },
  activeView: "library",
  compareIds: ["V-04", "V-14"],
  modalStyleId: null,
  modalBeatIdx: 0,
  modalTab: "breakdown",
  modalToolTarget: "generic",
  sim: {
    running: false,
    speed: 1,
    elapsedSec: 0,
    cutCount: 1,
    shotType: "A-ROLL",
    timerId: null,
    flash: false
  }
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

function downloadText(filename, text, mime = "text/plain") {
  const blob = new Blob([text], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function getFilteredStyles() {
  let list = filterStyles({
    family: state.filters.family,
    aspect: state.filters.aspect,
    pacing: state.filters.pacing,
    ai_level: state.filters.ai,
    query: state.filters.query
  });
  if (state.filters.favOnly) {
    list = list.filter((s) => state.favorites.has(s.id));
  }
  return list;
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
  $("#fav-count").textContent = String(state.favorites.size);
  const grid = $("#styles-grid");
  if (!list.length) {
    grid.innerHTML = `<div class="card"><h3>No styles matched those filters.</h3><p class="muted">Clear search or disable ★ Saved filter.</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map((s) => {
      const aiCls = s.ai_editability.tier === "high" ? "badge-ai-high" : "badge-ai-assisted";
      const isCmp = state.compareIds.includes(s.id);
      const isFav = state.favorites.has(s.id);
      return `
      <article class="style-card" data-id="${s.id}">
        <div class="card-top">
          <div class="badge-row">
            <span class="badge badge-id">${s.id}</span>
            <span class="badge badge-aspect">${esc(s.format.aspect)}</span>
            <span class="badge ${aiCls}">AI ${s.ai_editability.score}/10 (${s.ai_editability.automated_pct}%)</span>
          </div>
          <div class="badge-row">
            <span class="family-tag">${esc(getFamilyName(s.family))}</span>
            <button class="fav-btn ${isFav ? "is-fav" : ""}" data-fav-id="${s.id}" type="button" title="Save favorite" aria-label="Save ${s.id}">${isFav ? "★" : "☆"}</button>
          </div>
        </div>

        <div>
          <h3>${esc(s.name)}</h3>
          <p class="card-tagline">${esc(s.tagline)}</p>
        </div>

        <div class="timeline-bar" aria-label="Beat timeline">${renderTimelineStrip(s.beats, false)}</div>

        <div class="telemetry-row">
          <div class="tele-cell"><span>Ideal Length</span><strong>${formatDuration(s.format.runtime_sec.ideal)}</strong></div>
          <div class="tele-cell"><span>Cut Cadence</span><strong>${s.cut_rules.avg_shot_length_sec}s ASL</strong></div>
          <div class="tele-cell"><span>A / B / Gfx</span><strong>${s.shot_recipe.a_roll_pct}/${s.shot_recipe.b_roll_pct}/${s.shot_recipe.screen_or_graphic_pct}%</strong></div>
        </div>

        <div class="card-actions">
          <button class="btn btn-cyan btn-sm act-copy-tpl" data-id="${s.id}" type="button">Copy Template</button>
          <button class="btn btn-ghost btn-sm act-copy-skill" data-id="${s.id}" type="button">Skill</button>
          <button class="btn btn-ghost btn-sm act-inspect" data-id="${s.id}" type="button">Inspect</button>
          <button class="btn btn-ghost btn-sm act-plan" data-id="${s.id}" type="button">Plan</button>
          <label class="compare-check">
            <input type="checkbox" class="act-cmp" data-id="${s.id}" ${isCmp ? "checked" : ""}>
            <span>Cmp</span>
          </label>
        </div>
      </article>`;
    })
    .join("");
}

function renderFinder() {
  const recs = recommendStyles({
    gear: $("#finder-gear").value,
    aspect: $("#finder-aspect").value,
    energy: $("#finder-energy").value,
    goal: $("#finder-goal").value.trim()
  });

  $("#finder-results").innerHTML = recs
    .map(
      (r, idx) => `
    <div class="rec-card">
      <div class="rec-top">
        <span class="badge badge-id">#${idx + 1} · ${r.style.id}</span>
        <span class="badge">${esc(r.style.format.aspect)} · ${formatDuration(r.style.format.runtime_sec.ideal)}</span>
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

function stopSimulator() {
  if (state.sim.timerId) {
    clearInterval(state.sim.timerId);
    state.sim.timerId = null;
  }
  state.sim.running = false;
  state.sim.flash = false;
  const btn = $("#sim-toggle-btn");
  if (btn) btn.textContent = "▶ Play Cut Rhythm";
}

function computeSimShotType(style, cutNumber) {
  const a = style.shot_recipe.a_roll_pct;
  const b = style.shot_recipe.b_roll_pct;
  const slot = ((cutNumber - 1) * 37) % 100;
  if (slot < a) return "A-ROLL";
  if (slot < a + b) return "B-ROLL";
  return "SCREEN / GFX";
}

function renderSimulatorFrame(style) {
  const isVert = style.format.aspect === "9:16";
  const pct = Math.min(99.9, (state.sim.elapsedSec / Math.max(1, style.format.runtime_sec.ideal)) * 100);
  const activeBeat =
    style.beats.find((b) => pct >= b.pct_start && pct < b.pct_end) || style.beats[0];

  let capClass = "wf-caption-off";
  let capLabel = "No continuous captions";
  if (style.visual_rules.caption_enabled) {
    if (style.id === "V-14") {
      capClass = "wf-caption-box";
      capLabel = '"Wait, why did you buy that?"';
    } else {
      capClass = "wf-caption-lower";
      capLabel = `${style.visual_rules.max_words_per_line}-word safe-zone caption`;
    }
  } else if (style.id === "V-05") {
    capClass = "wf-caption-lower";
    capLabel = "HOUR 04 · 19:42 LEFT";
  }

  let shotCls = "wf-shot-aroll";
  let shotSub = "Primary eye-line";
  if (state.sim.shotType === "B-ROLL") {
    shotCls = "wf-shot-broll";
    shotSub = `${style.shot_recipe.b_roll_hold_sec[0]}–${style.shot_recipe.b_roll_hold_sec[1]}s insert`;
  } else if (state.sim.shotType === "SCREEN / GFX") {
    shotCls = "wf-shot-gfx";
    shotSub = "Proof / callout overlay";
  }

  const hasMusic = style.audio_rules.music_bed_db_under_voice > -90;
  const voiceBar = state.sim.shotType === "A-ROLL" ? 84 : 42;
  const musicBar = !hasMusic ? 0 : state.sim.shotType === "A-ROLL" ? 32 : 76;
  const simTc = `${String(Math.floor(state.sim.elapsedSec / 60)).padStart(2, "0")}:${(
    state.sim.elapsedSec % 60
  )
    .toFixed(1)
    .padStart(4, "0")}`;

  $("#dossier-frame-preview").innerHTML = `
    <div class="wireframe ${isVert ? "is-9-16" : "is-16-9"} ${state.sim.flash ? "is-cut-flash" : ""}">
      <div class="wf-meta">
        <span class="wf-cut-pill">CUT #${String(state.sim.cutCount).padStart(2, "0")}</span>
        <span>${simTc} · ${esc(style.format.aspect)}</span>
      </div>
      <div class="wf-shot-stage">
        <div class="wf-subject ${shotCls}">${esc(state.sim.shotType)}</div>
        <span style="font-size:10px;color:var(--mute);font-family:var(--mono)">${esc(shotSub)}</span>
      </div>
      <div class="wf-caption ${capClass}">${esc(capLabel)}</div>
    </div>
    <div class="sim-meters">
      <div class="sim-meter-box">
        <div>VOICE ${style.audio_rules.target_lufs} LUFS</div>
        <div class="sim-bar-track"><div class="sim-bar-fill" style="width:${voiceBar}%"></div></div>
      </div>
      <div class="sim-meter-box">
        <div>${hasMusic ? `MUSIC ${state.sim.shotType === "A-ROLL" ? style.audio_rules.music_bed_db_under_voice : style.audio_rules.music_bed_db_solo} dB` : "NO MUSIC (ROOM)"}</div>
        <div class="sim-bar-track"><div class="sim-bar-fill" style="width:${musicBar}%;background:var(--violet)"></div></div>
      </div>
    </div>
    <div class="mono-meta" style="text-align:center">Beat: ${esc(activeBeat.label)} · ${style.cut_rules.avg_shot_length_sec}s avg cut</div>
  `;
}

function toggleSimulator() {
  const s = findStyle(state.modalStyleId);
  if (!s) return;
  if (state.sim.running) {
    stopSimulator();
    return;
  }
  state.sim.running = true;
  $("#sim-toggle-btn").textContent = "❚❚ Pause";

  let lastCutIdx = Math.floor(state.sim.elapsedSec / s.cut_rules.avg_shot_length_sec);
  state.sim.timerId = setInterval(() => {
    const activeStyle = findStyle(state.modalStyleId);
    if (!activeStyle) {
      stopSimulator();
      return;
    }
    state.sim.elapsedSec += 0.1 * state.sim.speed;
    const maxSec = activeStyle.format.runtime_sec.ideal;
    if (state.sim.elapsedSec >= maxSec) {
      state.sim.elapsedSec = 0;
      lastCutIdx = -1;
    }
    const newCutIdx = Math.floor(state.sim.elapsedSec / activeStyle.cut_rules.avg_shot_length_sec);
    if (newCutIdx !== lastCutIdx) {
      lastCutIdx = newCutIdx;
      state.sim.cutCount = newCutIdx + 1;
      state.sim.shotType = computeSimShotType(activeStyle, state.sim.cutCount);
      state.sim.flash = true;
      setTimeout(() => {
        state.sim.flash = false;
      }, 140);

      const pct = (state.sim.elapsedSec / Math.max(1, maxSec)) * 100;
      const bIdx = activeStyle.beats.findIndex((b) => pct >= b.pct_start && pct < b.pct_end);
      if (bIdx >= 0 && bIdx !== state.modalBeatIdx) {
        state.modalBeatIdx = bIdx;
        updateBeatStageOnly(activeStyle);
      }
    }
    renderSimulatorFrame(activeStyle);
  }, 100);
}

function updateBeatStageOnly(s) {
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
}

function renderDossierModal() {
  const s = findStyle(state.modalStyleId);
  if (!s) return;

  const aiCls = s.ai_editability.tier === "high" ? "badge-ai-high" : "badge-ai-assisted";
  $("#dossier-badges").innerHTML = `
    <span class="badge badge-id">${s.id}</span>
    <span class="badge badge-aspect">${esc(s.format.aspect)} · ${esc(s.format.resolution)} @ ${s.format.fps}fps</span>
    <span class="badge ${aiCls}">AI ${s.ai_editability.score}/10 (${s.ai_editability.automated_pct}% automated)</span>
    <span class="badge">${esc(getFamilyName(s.family))}</span>
  `;
  $("#dossier-title").textContent = s.name;
  $("#dossier-tagline").textContent = s.tagline;
  $("#dossier-runtime-meta").textContent = `Ideal ${formatDuration(s.format.runtime_sec.ideal)} (${formatDuration(s.format.runtime_sec.min)}–${formatDuration(s.format.runtime_sec.max)}) · ${s.cut_rules.cuts_per_min} cuts/min`;

  updateBeatStageOnly(s);
  renderSimulatorFrame(s);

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
          <h4>Audio &amp; Music Brief</h4>
          <div class="kv-row"><span>Target Loudness</span><strong>${s.audio_rules.target_lufs} LUFS (${s.audio_rules.true_peak_db} dBTP)</strong></div>
          <div class="kv-row"><span>Music Ducking</span><strong>${s.audio_rules.music_bed_db_under_voice} dB / ${s.audio_rules.music_bed_db_solo} dB</strong></div>
          <div class="kv-row"><span>BPM Range</span><strong>${esc(s.music_brief?.bpm_range || "N/A")}</strong></div>
          <div class="kv-row"><span>Genres</span><strong>${esc((s.music_brief?.genres || []).join(", "))}</strong></div>
          <p class="muted" style="font-size:12px"><strong>SFX Kit:</strong> ${esc((s.music_brief?.sfx_kit || []).join(", "))}</p>
          <p class="muted" style="font-size:12px">${esc(s.audio_rules.sound_notes)}</p>
        </div>

        <div class="spec-box">
          <h4>Phone vs. Pro Gear Matrix</h4>
          <p class="muted" style="font-size:12px"><strong>Phone:</strong> ${esc(s.gear_matrix?.phone_setup || "")}</p>
          <p class="muted" style="font-size:12px"><strong>Pro Rig:</strong> ${esc(s.gear_matrix?.pro_setup || "")}</p>
          <p class="muted" style="font-size:12px"><strong>Mic:</strong> ${esc(s.gear_matrix?.mic_rule || "")}</p>
          <p class="muted" style="font-size:12px"><strong>Light &amp; Shutter:</strong> ${esc(s.gear_matrix?.lighting_rule || "")} · ${esc(s.gear_matrix?.shutter_rule || "")}</p>
        </div>
      </div>

      <div class="spec-grid">
        <div class="spec-box">
          <h4>Plug-and-Play Hooks (First 5 Seconds)</h4>
          ${(s.hooks || [])
            .map(
              (hk, idx) => `
            <div class="hook-item">
              <strong>HOOK ${idx + 1} · ${esc(hk.visual)}</strong>
              <p style="margin-top:3px">"${esc(hk.spoken)}"</p>
            </div>`
            )
            .join("")}
        </div>
        <div class="spec-box">
          <h4>Packaging &amp; Retention Alignment</h4>
          <p class="muted" style="font-size:12px"><strong>Title Formula:</strong> ${esc(s.packaging?.title_formula || "")}</p>
          <p class="muted" style="font-size:12px"><strong>Thumbnail Formula:</strong> ${esc(s.packaging?.thumbnail_formula || "")}</p>
          <p class="muted" style="font-size:12px"><strong>First 5s Match:</strong> ${esc(s.packaging?.first_5s_match || "")}</p>
          <hr style="border:0;border-top:1px solid var(--border)">
          <p class="muted" style="font-size:12px"><strong>Captions:</strong> ${s.visual_rules.caption_enabled ? "On" : "Off"} — ${esc(s.visual_rules.caption_style)}</p>
          <p class="muted" style="font-size:12px"><strong>Color Grade:</strong> ${esc(s.visual_rules.color_grade)}</p>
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
    const prompt = renderEditTemplatePrompt(s, { tool_target: state.modalToolTarget });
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
              <option value="resolve-premiere" ${state.modalToolTarget === "resolve-premiere" ? "selected" : ""}>Resolve / Premiere XML/EDL</option>
              <option value="agent-skill-md" ${state.modalToolTarget === "agent-skill-md" ? "selected" : ""}>Drop-in SKILL.md</option>
              <option value="cmx-edl" ${state.modalToolTarget === "cmx-edl" ? "selected" : ""}>CMX 3600 .EDL</option>
            </select>
            <button class="btn btn-cyan btn-sm" id="modal-copy-prompt-inner" type="button">Copy Prompt</button>
          </div>
        </div>
        <pre class="code-box">${esc(prompt)}</pre>
      </div>
    `;
  } else if (state.modalTab === "exports") {
    const sh = renderFfmpegScript(s);
    const skill = renderAgentSkillMarkdown(s);
    const edl = renderCmxEdl(s);
    body.innerHTML = `
      <div class="spec-box">
        <div class="output-head">
          <div><h4>1. Runnable FFmpeg Starter (<code>/scripts/${s.id}.sh</code>)</h4><p class="muted" style="font-size:12px">Pre-configured with ${s.format.resolution}, ${s.cut_rules.silence_trim_ms}ms silence trim, and ${s.audio_rules.target_lufs} LUFS.</p></div>
          <div class="btn-row">
            <button class="btn btn-cyan btn-sm" id="exp-copy-sh" type="button">Copy .sh</button>
            <button class="btn btn-ghost btn-sm" id="exp-dl-sh" type="button">Download</button>
          </div>
        </div>
        <pre class="code-box code-box-sm">${esc(sh)}</pre>
      </div>
      <div class="spec-box">
        <div class="output-head">
          <div><h4>2. Drop-in Agent Skill File (<code>/skills/${s.id}.md</code>)</h4><p class="muted" style="font-size:12px">Save inside any Claude / Codex / Agentic Cuts repo so your agent follows this style.</p></div>
          <div class="btn-row">
            <button class="btn btn-cyan btn-sm" id="exp-copy-skill" type="button">Copy SKILL.md</button>
            <button class="btn btn-ghost btn-sm" id="exp-dl-skill" type="button">Download</button>
          </div>
        </div>
        <pre class="code-box code-box-sm">${esc(skill)}</pre>
      </div>
      <div class="spec-box">
        <div class="output-head">
          <div><h4>3. Resolve / Premiere CMX 3600 Timeline (<code>/edl/${s.id}.edl</code>)</h4><p class="muted" style="font-size:12px">Import directly into DaVinci Resolve or Premiere Pro as a beat-marked sequence.</p></div>
          <div class="btn-row">
            <button class="btn btn-cyan btn-sm" id="exp-copy-edl" type="button">Copy .edl</button>
            <button class="btn btn-ghost btn-sm" id="exp-dl-edl" type="button">Download</button>
          </div>
        </div>
        <pre class="code-box code-box-sm">${esc(edl)}</pre>
      </div>
    `;
  } else if (state.modalTab === "preshoot") {
    const savedMap = state.checks[s.id] || {};
    body.innerHTML = `
      <p class="muted" style="font-size:13px">Check off items while shooting (saved automatically on this device):</p>
      <ul class="checklist">
        ${s.preshoot_checklist
          .map((item, idx) => {
            const isChecked = Boolean(savedMap[idx]);
            return `
          <li class="${isChecked ? "is-checked" : ""}">
            <input type="checkbox" class="chk-item" data-chk-style="${s.id}" data-chk-idx="${idx}" ${isChecked ? "checked" : ""}>
            <span>${esc(item)}</span>
          </li>`;
          })
          .join("")}
      </ul>
    `;
  } else {
    body.innerHTML = `
      <div class="endpoint-table">
        <div class="ep-row"><code>GET /v/${s.id}</code><span>Shareable short link</span><a href="/v/${s.id}" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /styles/${s.id}.json</code><span>Full JSON spec + prompt</span><a href="/styles/${s.id}.json" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /styles/${s.id}.md</code><span>Markdown dossier</span><a href="/styles/${s.id}.md" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /templates/${s.id}.txt</code><span>Plain-text copy-paste AI prompt</span><a href="/templates/${s.id}.txt" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /skills/${s.id}.md</code><span>Agent SKILL.md rule card</span><a href="/skills/${s.id}.md" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /scripts/${s.id}.sh</code><span>Runnable FFmpeg bash starter</span><a href="/scripts/${s.id}.sh" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /edl/${s.id}.edl</code><span>CMX 3600 Resolve/Premiere EDL</span><a href="/edl/${s.id}.edl" target="_blank" rel="noopener">Open</a></div>
      </div>
      <pre class="code-box">${esc(JSON.stringify(s, null, 2))}</pre>
    `;
  }
}

function openModal(id) {
  const s = findStyle(id);
  if (!s) return;
  stopSimulator();
  state.modalStyleId = s.id;
  state.modalBeatIdx = 0;
  state.modalTab = "breakdown";
  state.sim.elapsedSec = 0;
  state.sim.cutCount = 1;
  state.sim.shotType = "A-ROLL";
  $("#dossier-modal").hidden = false;
  history.replaceState(null, "", `#${s.id}`);
  renderDossierModal();
}

function closeModal() {
  stopSimulator();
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

  const plan = buildScaledPlan(style, {
    topic,
    target_duration_seconds: dur,
    notes,
    tool_target: toolTarget
  });

  $("#plan-stats").innerHTML = `
    <div class="tele-cell"><span>Aspect</span><strong>${esc(style.format.aspect)}</strong></div>
    <div class="tele-cell"><span>Est. Cuts</span><strong>~${plan.estimated_cuts} cuts</strong></div>
    <div class="tele-cell"><span>B-Roll Needed</span><strong>~${plan.estimated_broll_clips}+ clips</strong></div>
    <div class="tele-cell"><span>Audio Target</span><strong>${style.audio_rules.target_lufs} LUFS</strong></div>
  `;

  $("#plan-prompt-out").textContent = plan.ai_edit_prompt;
  $("#plan-json-out").textContent = JSON.stringify(plan.scaled_spec_json, null, 2);
  $("#plan-edl-out").textContent = plan.cmx_edl;

  $("#plan-beats-visual").innerHTML =
    plan.beats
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
        <span class="badge">${esc(s.format.aspect)} · ${esc(getFamilyName(s.family))}</span>
      </div>
      <h3>${esc(s.name)}</h3>
      <p class="muted" style="font-size:13px">${esc(s.tagline)}</p>
      <div class="timeline-bar">${renderTimelineStrip(s.beats)}</div>
      <div class="spec-box">
        <div class="kv-row"><span>Ideal Runtime</span><strong>${formatDuration(s.format.runtime_sec.ideal)}</strong></div>
        <div class="kv-row"><span>Pacing / ASL</span><strong>${s.pacing} · ${s.cut_rules.avg_shot_length_sec}s</strong></div>
        <div class="kv-row"><span>Cuts / Min</span><strong>${s.cut_rules.cuts_per_min}</strong></div>
        <div class="kv-row"><span>Silence Trim</span><strong>${s.cut_rules.silence_trim_ms}ms</strong></div>
        <div class="kv-row"><span>Shot Mix (A/B/Gfx)</span><strong>${s.shot_recipe.a_roll_pct}/${s.shot_recipe.b_roll_pct}/${s.shot_recipe.screen_or_graphic_pct}%</strong></div>
        <div class="kv-row"><span>Loudness</span><strong>${s.audio_rules.target_lufs} LUFS</strong></div>
        <div class="kv-row"><span>Music / BPM</span><strong>${s.audio_rules.music_bed_db_under_voice} dB · ${esc(s.music_brief?.bpm_range || "")}</strong></div>
        <div class="kv-row"><span>Captions</span><strong>${s.visual_rules.caption_enabled ? esc(s.visual_rules.caption_style) : "Off"}</strong></div>
        <div class="kv-row"><span>AI Editability</span><strong>${s.ai_editability.score}/10 (${s.ai_editability.automated_pct}%)</strong></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-cyan btn-sm act-copy-tpl" data-id="${s.id}" type="button">Copy Template</button>
        <button class="btn btn-ghost btn-sm act-copy-skill" data-id="${s.id}" type="button">Skill</button>
        <button class="btn btn-ghost btn-sm act-inspect" data-id="${s.id}" type="button">Inspect</button>
      </div>
    </div>`
    )
    .join("");
}

const MCP_DEFAULT_ARGS = {
  list_vlog_styles: { aspect: "9:16", ai_level: "high" },
  get_vlog_style: { id: "V-14", format: "markdown" },
  recommend_vlog_style: { goal: "launch AI tool", duration_seconds: 480, aspect: "16:9", gear: "solo-phone" },
  generate_vlog_plan: { style_id: "V-04", topic: "Building Vlog Studio", target_duration_seconds: 420 },
  get_ai_edit_template: { style_id: "V-04", topic: "Weekly Build Log", tool_target: "agentic-cuts" },
  get_executable_assets: { style_id: "V-14", asset: "ffmpeg-script" }
};

async function runLiveMcpPlayground() {
  const tool = $("#mcp-play-tool").value;
  let args;
  try {
    args = JSON.parse($("#mcp-play-args").value || "{}");
  } catch (err) {
    $("#mcp-play-out").textContent = `Invalid JSON in arguments: ${err.message}`;
    return;
  }
  $("#mcp-play-status").textContent = "Calling POST /mcp...";
  try {
    const res = await fetch("/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: Date.now(),
        method: "tools/call",
        params: { name: tool, arguments: args }
      })
    });
    const data = await res.json();
    $("#mcp-play-status").textContent = `HTTP ${res.status} · tool: ${tool}`;
    const textVal = data?.result?.content?.[0]?.text;
    $("#mcp-play-out").textContent = textVal || JSON.stringify(data, null, 2);
  } catch (err) {
    $("#mcp-play-status").textContent = "Error calling /mcp";
    $("#mcp-play-out").textContent = err.message;
  }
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

  $("#mcp-play-args").value = JSON.stringify(MCP_DEFAULT_ARGS.list_vlog_styles, null, 2);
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
  $("#mcp-copy-cli").addEventListener("click", () =>
    copyText($("#mcp-cli-cmd").textContent, "Copied Claude Code CLI command")
  );
  $("#mcp-copy-config").addEventListener("click", () =>
    copyText($("#mcp-config-box").textContent, "Copied MCP client config JSON")
  );

  $("#mcp-play-tool").addEventListener("change", (e) => {
    const def = MCP_DEFAULT_ARGS[e.target.value] || {};
    $("#mcp-play-args").value = JSON.stringify(def, null, 2);
  });
  $("#mcp-run-btn").addEventListener("click", runLiveMcpPlayground);

  $("#search-input").addEventListener("input", (e) => {
    state.filters.query = e.target.value;
    renderGrid();
  });
  $("#filter-family").addEventListener("change", (e) => {
    state.filters.family = e.target.value;
    renderGrid();
  });
  $("#filter-fav-btn").addEventListener("click", () => {
    state.filters.favOnly = !state.filters.favOnly;
    $("#filter-fav-btn").classList.toggle("is-active", state.filters.favOnly);
    $("#filter-fav-btn").setAttribute("aria-pressed", String(state.filters.favOnly));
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

  // Simulator controls
  $("#sim-toggle-btn").addEventListener("click", toggleSimulator);
  $("#sim-speed-btn").addEventListener("click", () => {
    state.sim.speed = state.sim.speed === 1 ? 2 : 1;
    $("#sim-speed-btn").textContent = `${state.sim.speed}x`;
  });

  // Delegated clicks
  document.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav-id]");
    if (favBtn) {
      const id = favBtn.dataset.favId;
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
        toast(`Removed ${id} from Saved`);
      } else {
        state.favorites.add(id);
        toast(`Saved ${id} to favorites`);
      }
      saveJsonStorage(FAV_KEY, Array.from(state.favorites));
      renderGrid();
      return;
    }

    const copyTpl = e.target.closest(".act-copy-tpl");
    if (copyTpl) {
      const s = findStyle(copyTpl.dataset.id);
      if (s) copyText(renderEditTemplatePrompt(s), `Copied ${s.id} AI edit template`);
      return;
    }

    const copySkill = e.target.closest(".act-copy-skill");
    if (copySkill) {
      const s = findStyle(copySkill.dataset.id);
      if (s) copyText(renderAgentSkillMarkdown(s), `Copied ${s.id} SKILL.md`);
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
      const s = findStyle(state.modalStyleId);
      if (s) updateBeatStageOnly(s);
      return;
    }

    const dtab = e.target.closest(".dtab");
    if (dtab) {
      state.modalTab = dtab.dataset.dtab;
      renderDossierModal();
      return;
    }

    const s = findStyle(state.modalStyleId);
    if (s) {
      if (e.target.id === "modal-copy-prompt-inner") {
        copyText(renderEditTemplatePrompt(s, { tool_target: state.modalToolTarget }), `Copied ${s.id} prompt`);
        return;
      }
      if (e.target.id === "exp-copy-sh") {
        copyText(renderFfmpegScript(s), `Copied ${s.id}.sh`);
        return;
      }
      if (e.target.id === "exp-dl-sh") {
        downloadText(`${s.id.toLowerCase()}.sh`, renderFfmpegScript(s));
        return;
      }
      if (e.target.id === "exp-copy-skill") {
        copyText(renderAgentSkillMarkdown(s), `Copied ${s.id} SKILL.md`);
        return;
      }
      if (e.target.id === "exp-dl-skill") {
        downloadText(`${s.id.toLowerCase()}-skill.md`, renderAgentSkillMarkdown(s), "text/markdown");
        return;
      }
      if (e.target.id === "exp-copy-edl") {
        copyText(renderCmxEdl(s), `Copied ${s.id}.edl`);
        return;
      }
      if (e.target.id === "exp-dl-edl") {
        downloadText(`${s.id.toLowerCase()}.edl`, renderCmxEdl(s));
        return;
      }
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
      const stId = e.target.dataset.chkStyle;
      const idx = e.target.dataset.chkIdx;
      if (stId && idx !== undefined) {
        state.checks[stId] = state.checks[stId] || {};
        state.checks[stId][idx] = e.target.checked;
        saveJsonStorage(CHK_KEY, state.checks);
      }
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
    if (s) copyText(renderEditTemplatePrompt(s, { tool_target: state.modalToolTarget }), `Copied ${s.id} AI prompt`);
  });
  $("#modal-copy-skill").addEventListener("click", () => {
    const s = findStyle(state.modalStyleId);
    if (s) copyText(renderAgentSkillMarkdown(s), `Copied ${s.id} SKILL.md`);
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
  $("#modal-copy-share").addEventListener("click", () => {
    const s = findStyle(state.modalStyleId);
    if (s) copyText(`${SITE_ORIGIN}/v/${s.id}`, `Copied share link /v/${s.id}`);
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
    if (renderPlanner._latest) copyText(renderPlanner._latest.ai_edit_prompt, "Copied filled AI edit prompt");
  });
  $("#copy-plan-beats-btn").addEventListener("click", () => {
    if (renderPlanner._latest) copyText(renderPlanner._latest.beat_sheet_markdown, "Copied Markdown beat sheet");
  });
  $("#copy-plan-json-btn").addEventListener("click", () => {
    if (renderPlanner._latest) copyText(JSON.stringify(renderPlanner._latest.scaled_spec_json, null, 2), "Copied scaled JSON spec");
  });
  $("#download-plan-json-btn").addEventListener("click", () => {
    if (renderPlanner._latest) {
      downloadText(
        `${renderPlanner._latest.style_id.toLowerCase()}-plan.json`,
        JSON.stringify(renderPlanner._latest.scaled_spec_json, null, 2),
        "application/json"
      );
    }
  });
  $("#copy-plan-edl-btn").addEventListener("click", () => {
    if (renderPlanner._latest) copyText(renderPlanner._latest.cmx_edl, "Copied CMX 3600 .edl");
  });
  $("#download-plan-edl-btn").addEventListener("click", () => {
    if (renderPlanner._latest) {
      downloadText(`${renderPlanner._latest.style_id.toLowerCase()}-plan.edl`, renderPlanner._latest.cmx_edl);
    }
  });
  $("#download-plan-sh-btn").addEventListener("click", () => {
    if (renderPlanner._latest) {
      downloadText(`${renderPlanner._latest.style_id.toLowerCase()}.sh`, renderPlanner._latest.ffmpeg_script);
    }
  });

  // Compare listeners
  $("#compare-a").addEventListener("change", renderCompare);
  $("#compare-b").addEventListener("change", renderCompare);
}

function init() {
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

init();
