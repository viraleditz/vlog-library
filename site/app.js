import { FAMILIES, STYLES } from "/lib/styles.js";
import { VLOG_ERAS, CREATOR_DIRECTORY } from "/lib/history.js";
import {
  findStyle,
  getFamilyName,
  getEraLabel,
  filterStyles,
  filterCreatorsAndHistory,
  recommendStyles,
  remixStyle,
  compareStyles,
  formatDuration,
  buildScaledPlan,
  renderEditTemplatePrompt,
  renderFfmpegScript,
  renderAgentSkillMarkdown,
  renderCmxEdl
} from "/lib/formatters.js";

const SITE_ORIGIN = window.location.origin;
const FAV_KEY = "vlogstudio_favorites_v2";
const CHK_KEY = "vlogstudio_preshoot_checks_v2";
const MY_STYLES_KEY = "vlogstudio_my_styles_v1";

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore quota errors
  }
}

const state = {
  families: FAMILIES,
  styles: STYLES,
  eras: VLOG_ERAS,
  creators: CREATOR_DIRECTORY,
  myStyles: loadJson(MY_STYLES_KEY, []),
  favorites: new Set(loadJson(FAV_KEY, ["V-01", "V-20", "V-25", "V-14"])),
  checks: loadJson(CHK_KEY, {}),
  filters: {
    query: "",
    family: "all",
    era: "all",
    aspect: "all",
    pacing: "all",
    favOnly: false,
    myOnly: false
  },
  creatorFilter: { focus: "all", era: "all" },
  activeView: "library",
  compareIds: ["V-01", "V-20"],
  wall: {
    playing: true,
    speed: 1,
    elapsed: 0,
    lastCutMap: new Map(),
    visibleIds: new Set(),
    timerId: null
  },
  modalStyleId: null,
  modalBeatIdx: 0,
  modalTab: "breakdown",
  modalToolTarget: "generic",
  sim: { running: false, speed: 1, elapsedSec: 0, cutCount: 1, shotType: "A-ROLL", timerId: null, flash: false }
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

function allStylesCombined() {
  return [...state.myStyles, ...state.styles];
}

function resolveAnyStyle(id) {
  if (!id) return null;
  const q = String(id).trim().toLowerCase();
  return state.myStyles.find((s) => s.id.toLowerCase() === q) || findStyle(id);
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, 2200);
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

function buildMonitorHtml(s, prefix = "wall") {
  const scene = s.visual_scene || {
    badge_label: s.id,
    palette: ["#121826", "#22304B", "#22D3EE"],
    archetype: "desk-screen",
    motion_fx: "handheld-drift",
    demo_caption: s.name,
    demo_hud: `${s.cut_rules.avg_shot_length_sec}s ASL`,
    shots: ["A-ROLL · MAIN", "B-ROLL · INSERT", "PAYOFF · CLOSE"]
  };
  const isVert = s.format.aspect === "9:16";
  const [c1, c2, accent] = scene.palette || ["#121826", "#22304B", "#22D3EE"];
  const isSplit = scene.archetype === "split-5050";

  let capClass = "mon-cap";
  if (scene.archetype === "drey-quote-box" || (s.visual_rules.caption_style || "").includes("black box")) {
    capClass = "mon-cap-box";
  } else if (scene.archetype === "ryan-word-pop" || s.visual_rules.max_words_per_line === 1) {
    capClass = "mon-cap mon-cap-wordpop";
  } else if (scene.archetype === "van-cardboard") {
    capClass = "mon-cap mon-cap-cardboard";
  } else if (scene.archetype === "emma-zoom-roast") {
    capClass = "mon-cap mon-cap-roast";
  }

  const eqColor = s.audio_rules.music_bed_db_under_voice <= -90 ? "#94A3B8" : accent;
  const centerContent = isSplit
    ? `<div class="mon-center-split">
         <div class="mon-split-cell" style="border-color:${accent}">CODE / UI</div>
         <div class="mon-split-cell">IRL TEST</div>
       </div>`
    : `<div class="mon-center-subject" data-role="shot">${esc(scene.shots?.[0] || "A-ROLL")}</div>`;

  return `
  <div class="mon ${isVert ? "mon-9-16" : "mon-16-9"} fx-${esc(scene.motion_fx)}"
       data-mon-id="${esc(s.id)}"
       data-prefix="${prefix}"
       style="background: linear-gradient(145deg, ${c1}, ${c2});">
    <div class="mon-bg mon-bg-grid"></div>
    <div class="mon-streak" style="background: linear-gradient(90deg, transparent, ${accent}, transparent);"></div>
    <div class="mon-beam"></div>

    <div class="mon-top">
      <span class="live-rec"><i></i>${esc(scene.badge_label)}</span>
      <span class="mon-tc" data-role="tc">00:00.0</span>
    </div>

    <div class="mon-center">${centerContent}</div>

    <div class="${capClass}" data-role="cap">${esc(scene.demo_caption || "")}</div>

    <div class="mon-bottom">
      <span class="mon-eq">
        <i style="height:5px;background:${eqColor}"></i>
        <i style="height:9px;background:${eqColor}"></i>
        <i style="height:4px;background:${eqColor}"></i>
        <i style="height:8px;background:${eqColor}"></i>
      </span>
      <span class="mon-hud" data-role="hud">CUT #01 · ${s.cut_rules.avg_shot_length_sec}s</span>
    </div>
  </div>`;
}

function getFilteredLibraryList() {
  const { query, family, era, aspect, pacing, favOnly, myOnly } = state.filters;
  if (myOnly) {
    return state.myStyles.filter((s) => !query.trim() || JSON.stringify(s).toLowerCase().includes(query.trim().toLowerCase()));
  }
  const builtIn = filterStyles({ family, era, aspect, pacing, query });
  const customMatched = state.myStyles.filter((s) => {
    if (aspect !== "all" && s.format.aspect !== aspect && s.format.aspect !== "both") return false;
    if (pacing !== "all" && s.pacing !== pacing) return false;
    if (query.trim() && !JSON.stringify(s).toLowerCase().includes(query.trim().toLowerCase())) return false;
    return true;
  });
  let combined = [...customMatched, ...builtIn];
  if (favOnly) combined = combined.filter((s) => state.favorites.has(s.id));
  return combined;
}

function observeMonitors() {
  if (observeMonitors._io) observeMonitors._io.disconnect();
  state.wall.visibleIds.clear();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const id = e.target.dataset.monId;
        if (!id) continue;
        if (e.isIntersecting) state.wall.visibleIds.add(id);
        else state.wall.visibleIds.delete(id);
      }
    },
    { threshold: 0.05 }
  );
  $$("[data-prefix='wall']").forEach((el) => io.observe(el));
  observeMonitors._io = io;
}

function tickLiveMonitors() {
  if (!state.wall.playing) return;
  state.wall.elapsed += 0.14 * state.wall.speed;

  // Update visible wall cards
  if (state.activeView === "library") {
    for (const id of state.wall.visibleIds) {
      const s = resolveAnyStyle(id);
      const mon = document.querySelector(`.mon[data-prefix="wall"][data-mon-id="${id}"]`);
      if (!s || !mon) continue;
      updateSingleMonitor(mon, s, state.wall.elapsed);
    }
  }

  // Update Remix live preview monitor if open
  if (state.activeView === "remix" && renderRemixStudio._current) {
    const mon = $("#remix-live-monitor .mon");
    if (mon) updateSingleMonitor(mon, renderRemixStudio._current.style, state.wall.elapsed);
  }
}

function updateSingleMonitor(mon, s, elapsed) {
  const maxDur = Math.max(12, s.format.runtime_sec.ideal);
  const localT = elapsed % maxDur;
  const asl = Math.max(1.0, s.cut_rules.avg_shot_length_sec);
  const cutNum = Math.floor(localT / asl) + 1;
  const key = `${mon.dataset.prefix}:${s.id}`;
  const prevCut = state.wall.lastCutMap.get(key) || 0;

  const tcEl = mon.querySelector('[data-role="tc"]');
  if (tcEl) {
    tcEl.textContent = `${String(Math.floor(localT / 60)).padStart(2, "0")}:${(localT % 60).toFixed(1).padStart(4, "0")}`;
  }

  // Animate audio EQ bars
  const bars = mon.querySelectorAll(".mon-eq i");
  const hasMusic = s.audio_rules.music_bed_db_under_voice > -90;
  bars.forEach((bar, i) => {
    const wave = Math.abs(Math.sin(elapsed * (hasMusic ? 5.2 : 2.8) + i * 1.4 + s.id.length));
    bar.style.height = `${Math.round((hasMusic ? 3 : 2) + wave * (hasMusic ? 9 : 6))}px`;
  });

  if (cutNum !== prevCut) {
    state.wall.lastCutMap.set(key, cutNum);
    const hudEl = mon.querySelector('[data-role="hud"]');
    if (hudEl) hudEl.textContent = `CUT #${String(cutNum).padStart(2, "0")} · ${s.cut_rules.avg_shot_length_sec}s`;

    const shots = s.visual_scene?.shots || ["A-ROLL · MAIN", "B-ROLL · INSERT", "GFX · CALLOUT"];
    const shotEl = mon.querySelector('[data-role="shot"]');
    if (shotEl) shotEl.textContent = shots[(cutNum - 1) % shots.length];

    if (s.visual_scene?.archetype === "ryan-word-pop" || s.visual_rules?.max_words_per_line === 1) {
      const words = ["HOW", "MUCH", "DID", "THAT", "COST?", "HONEST."];
      const capEl = mon.querySelector('[data-role="cap"]');
      if (capEl) capEl.textContent = words[(cutNum - 1) % words.length];
    } else if (s.visual_scene?.archetype === "emma-zoom-roast") {
      const lines = ["*me pretending it's fine*", "(literally 4 hours late)", "why did I do this"];
      const capEl = mon.querySelector('[data-role="cap"]');
      if (capEl) capEl.textContent = lines[(cutNum - 1) % lines.length];
    }

    mon.classList.add("is-cut-hit");
    setTimeout(() => mon.classList.remove("is-cut-hit"), 190);
  }
}

function startWallLoop() {
  if (state.wall.timerId) return;
  state.wall.timerId = setInterval(tickLiveMonitors, 140);
}

function renderCardHtml(s, isCustom = false) {
  const aiCls = s.ai_editability.tier === "high" ? "badge-ai-high" : "badge-ai-assisted";
  const isCmp = state.compareIds.includes(s.id);
  const isFav = state.favorites.has(s.id);
  const creatorLabel = s.creators?.primary || (isCustom ? "My Custom Style" : "Original");

  return `
  <article class="style-card ${isCustom ? "is-custom-card" : ""}" data-id="${esc(s.id)}">
    <div class="live-bay act-inspect" data-id="${esc(s.id)}" title="Click to inspect full breakdown &amp; simulator">
      ${buildMonitorHtml(s, "wall")}
    </div>
    <div class="card-body">
      <div class="card-top">
        <div class="badge-row">
          <span class="badge badge-id">${esc(s.id)}</span>
          <span class="badge badge-creator">${esc(creatorLabel)}</span>
          <span class="badge ${aiCls}">AI ${s.ai_editability.score}/10</span>
        </div>
        <button class="fav-btn ${isFav ? "is-fav" : ""}" data-fav-id="${esc(s.id)}" type="button" aria-label="Save ${esc(s.id)}">${isFav ? "★" : "☆"}</button>
      </div>

      <div>
        <h3>${esc(s.name)}</h3>
        <p class="card-tagline">${esc(s.tagline)}</p>
      </div>

      <div class="timeline-bar">${renderTimelineStrip(s.beats, false)}</div>

      <div class="telemetry-row">
        <div class="tele-cell"><span>Runtime</span><strong>${formatDuration(s.format.runtime_sec.ideal)}</strong></div>
        <div class="tele-cell"><span>Cut Speed</span><strong>${s.cut_rules.avg_shot_length_sec}s ASL</strong></div>
        <div class="tele-cell"><span>A / B / Gfx</span><strong>${s.shot_recipe.a_roll_pct}/${s.shot_recipe.b_roll_pct}/${s.shot_recipe.screen_or_graphic_pct}%</strong></div>
      </div>

      <div class="card-actions">
        <button class="btn btn-cyan btn-sm act-copy-tpl" data-id="${esc(s.id)}" type="button">Copy As-Is</button>
        <button class="btn btn-ghost btn-sm act-make-mine" data-id="${esc(s.id)}" type="button">Make It Mine</button>
        <button class="btn btn-ghost btn-sm act-inspect" data-id="${esc(s.id)}" type="button">Inspect</button>
        ${isCustom ? `<button class="btn btn-ghost btn-sm act-del-custom" data-id="${esc(s.id)}" type="button" title="Delete custom style">Del</button>` : `<label class="compare-check"><input type="checkbox" class="act-cmp" data-id="${esc(s.id)}" ${isCmp ? "checked" : ""}><span>Cmp</span></label>`}
      </div>
    </div>
  </article>`;
}

function renderGrid() {
  const list = getFilteredLibraryList();
  $("#results-label").textContent = `Showing ${list.length} of ${state.styles.length + state.myStyles.length} styles · ${state.wall.playing ? "Playing Live" : "Paused"}`;
  $("#fav-count").textContent = String(state.favorites.size);
  $("#my-count-pill").textContent = String(state.myStyles.length);
  $("#my-styles-nav-count").textContent = String(state.myStyles.length);
  $("#nav-count").textContent = String(state.styles.length + state.myStyles.length);

  const grid = $("#styles-grid");
  if (!list.length) {
    grid.innerHTML = `<div class="card"><h3>No styles matched.</h3><p class="muted">Clear filters or create one in <strong>Make It Mine</strong>.</p></div>`;
    return;
  }
  grid.innerHTML = list.map((s) => renderCardHtml(s, String(s.id).startsWith("MY-"))).join("");
  observeMonitors();
}

function renderCreatorsAndHistory() {
  const { eras, creators } = filterCreatorsAndHistory({
    focus: state.creatorFilter.focus,
    era: state.creatorFilter.era
  });

  $("#history-timeline").innerHTML = state.eras
    .map(
      (e) => `
    <article class="era-card ${state.creatorFilter.era === e.id ? "is-active" : ""}" data-era-pick="${e.id}">
      <span class="era-years">${esc(e.years)}</span>
      <h3>${esc(e.title)}</h3>
      <p>${esc(e.vibe)}</p>
      <div class="era-meta"><strong>Tech:</strong> ${esc(e.camera_tech)}</div>
      <div class="era-meta"><strong>Pioneers:</strong> ${esc(e.pioneers.join(", "))}</div>
      <div class="badge-row">${e.mapped_style_ids.map((id) => `<span class="badge badge-id">${id}</span>`).join("")}</div>
    </article>`
    )
    .join("");

  $("#creator-count").textContent = String(creators.length);
  $("#creators-grid").innerHTML = creators
    .map(
      (c) => `
    <article class="creator-card">
      <div class="card-top">
        <div class="badge-row">
          <span class="badge badge-id">${esc(c.style_id)}</span>
          <span class="badge badge-creator">${esc(c.category)}</span>
        </div>
        <a href="${esc(c.youtube_url)}" target="_blank" rel="noopener" style="font-family:var(--mono);font-size:11px">YouTube ↗</a>
      </div>
      <h3>${esc(c.name)}</h3>
      <p>${esc(c.why_study)}</p>
      <div class="creator-dna-box">
        <div><strong>Hook:</strong> ${esc(c.signature_hook)}</div>
        <div><strong>Camera:</strong> ${esc(c.camera_dna)}</div>
        <div><strong>Editing:</strong> ${esc(c.editing_dna)}</div>
        <div><strong>Audio:</strong> ${esc(c.audio_dna)}</div>
      </div>
      <div class="btn-row">
        <button class="btn btn-cyan btn-sm act-copy-tpl" data-id="${esc(c.style_id)}" type="button">Copy Their Style</button>
        <button class="btn btn-ghost btn-sm act-make-mine" data-id="${esc(c.style_id)}" type="button">Make It Mine</button>
        <button class="btn btn-ghost btn-sm act-inspect" data-id="${esc(c.style_id)}" type="button">Inspect</button>
      </div>
    </article>`
    )
    .join("");
}

function loadRemixDefaults(baseId) {
  const base = resolveAnyStyle(baseId) || state.styles[0];
  $("#remix-base").value = base.id;
  $("#remix-blend").value = "";
  $("#remix-name").value = `${base.creators?.primary || base.name} (My Cut)`;
  $("#remix-aspect").value = "keep";
  $("#remix-asl").value = base.cut_rules.avg_shot_length_sec;
  $("#remix-sil").value = base.cut_rules.silence_trim_ms;
  $("#remix-aroll").value = base.shot_recipe.a_roll_pct;
  $("#remix-broll").value = base.shot_recipe.b_roll_pct;
  $("#remix-gfx").value = base.shot_recipe.screen_or_graphic_pct;
  $("#remix-music").value = "keep";
  $("#remix-lufs").value = base.audio_rules.target_lufs;
  $("#remix-caption").value = "keep";
  $("#remix-notes").value = base.custom_brand_notes || "";
  renderRemixStudio();
}

function renderRemixStudio() {
  const base = resolveAnyStyle($("#remix-base").value) || state.styles[0];
  const blendId = $("#remix-blend").value || undefined;
  const aspectVal = $("#remix-aspect").value;
  const asl = Number($("#remix-asl").value);
  const sil = Number($("#remix-sil").value);
  const aroll = Number($("#remix-aroll").value);
  const broll = Number($("#remix-broll").value);
  const gfx = Number($("#remix-gfx").value);
  const musicMode = $("#remix-music").value;
  const lufs = Number($("#remix-lufs").value);
  const captionMode = $("#remix-caption").value;
  const customName = $("#remix-name").value.trim();
  const brandNotes = $("#remix-notes").value.trim();

  $("#remix-asl-val").textContent = `${asl.toFixed(1)}s`;
  $("#remix-sil-val").textContent = `${sil}ms`;
  $("#remix-aroll-val").textContent = String(aroll);
  $("#remix-broll-val").textContent = String(broll);
  $("#remix-gfx-val").textContent = String(gfx);
  $("#remix-lufs-val").textContent = `${lufs.toFixed(1)}`;

  const res = remixStyle(base, {
    blend_with_id: blendId,
    custom_name: customName || undefined,
    aspect: aspectVal === "keep" ? undefined : aspectVal,
    avg_shot_length_sec: asl,
    silence_trim_ms: sil,
    a_roll_pct: aroll,
    b_roll_pct: broll,
    screen_or_graphic_pct: gfx,
    music_mode: musicMode === "keep" ? undefined : musicMode,
    target_lufs: lufs,
    caption_mode: captionMode === "keep" ? undefined : captionMode,
    brand_notes: brandNotes || undefined
  });

  renderRemixStudio._current = res;
  $("#remix-live-title").textContent = res.style.name;
  $("#remix-live-sub").textContent = `${res.style.format.aspect} · ${res.style.cut_rules.avg_shot_length_sec}s ASL · ${res.style.shot_recipe.a_roll_pct}/${res.style.shot_recipe.b_roll_pct}/${res.style.shot_recipe.screen_or_graphic_pct}% · ${res.style.audio_rules.target_lufs} LUFS`;
  $("#remix-live-badge").textContent = res.style.remixed_from.join(" + ");
  $("#remix-live-monitor").innerHTML = buildMonitorHtml(res.style, "remix");
  $("#remix-prompt-out").textContent = res.ai_edit_prompt;

  renderMyStylesShelf();
}

function renderMyStylesShelf() {
  $("#saved-shelf-count").textContent = String(state.myStyles.length);
  $("#my-styles-nav-count").textContent = String(state.myStyles.length);
  $("#my-count-pill").textContent = String(state.myStyles.length);
  const shelf = $("#my-styles-shelf");
  if (!state.myStyles.length) {
    shelf.innerHTML = `<div class="card"><p class="muted">No saved custom styles yet. Tweak any style above and hit <strong>★ Save to My Styles</strong>.</p></div>`;
    return;
  }
  shelf.innerHTML = state.myStyles.map((s) => renderCardHtml(s, true)).join("");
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
        <span class="badge badge-creator">${esc(r.style.creators?.primary || "")}</span>
      </div>
      <strong>${esc(r.style.name)}</strong>
      <p class="muted" style="font-size:12px">${esc(r.reasons.join(" · "))}</p>
      <div class="btn-row">
        <button class="btn btn-cyan btn-sm act-copy-tpl" data-id="${r.style.id}" type="button">Copy As-Is</button>
        <button class="btn btn-ghost btn-sm act-make-mine" data-id="${r.style.id}" type="button">Make It Mine</button>
        <button class="btn btn-ghost btn-sm act-inspect" data-id="${r.style.id}" type="button">Inspect</button>
      </div>
    </div>`
    )
    .join("");
}

function stopSimulator() {
  if (state.sim.timerId) { clearInterval(state.sim.timerId); state.sim.timerId = null; }
  state.sim.running = false;
  state.sim.flash = false;
  const btn = $("#sim-toggle-btn");
  if (btn) btn.textContent = "▶ Play Cut Rhythm";
}

function renderSimulatorFrame(style) {
  const isVert = style.format.aspect === "9:16";
  const pct = Math.min(99.9, (state.sim.elapsedSec / Math.max(1, style.format.runtime_sec.ideal)) * 100);
  const activeBeat = style.beats.find((b) => pct >= b.pct_start && pct < b.pct_end) || style.beats[0];
  const hasMusic = style.audio_rules.music_bed_db_under_voice > -90;
  const voiceBar = state.sim.shotType === "A-ROLL" ? 84 : 42;
  const musicBar = !hasMusic ? 0 : state.sim.shotType === "A-ROLL" ? 32 : 76;
  const simTc = `${String(Math.floor(state.sim.elapsedSec / 60)).padStart(2, "0")}:${(state.sim.elapsedSec % 60).toFixed(1).padStart(4, "0")}`;

  const [c1, c2] = style.visual_scene?.palette || ["#171D2E", "#0B0E17"];

  $("#dossier-frame-preview").innerHTML = `
    <div class="wireframe ${isVert ? "is-9-16" : "is-16-9"} ${state.sim.flash ? "is-cut-flash" : ""}" style="background:linear-gradient(155deg,${c1},${c2})">
      <div class="mon-top">
        <span class="live-rec"><i></i>CUT #${String(state.sim.cutCount).padStart(2, "0")}</span>
        <span class="mon-tc">${simTc} · ${esc(style.format.aspect)}</span>
      </div>
      <div class="mon-center">
        <div class="mon-center-subject">${esc(state.sim.shotType)}</div>
      </div>
      <div class="mon-cap">${esc(style.visual_scene?.demo_caption || style.visual_rules.caption_style)}</div>
    </div>
    <div class="sim-meters">
      <div class="sim-meter-box"><div>VOICE ${style.audio_rules.target_lufs} LUFS</div><div class="sim-bar-track"><div class="sim-bar-fill" style="width:${voiceBar}%"></div></div></div>
      <div class="sim-meter-box"><div>${hasMusic ? `MUSIC ${state.sim.shotType === "A-ROLL" ? style.audio_rules.music_bed_db_under_voice : style.audio_rules.music_bed_db_solo} dB` : "NO MUSIC (ROOM)"}</div><div class="sim-bar-track"><div class="sim-bar-fill" style="width:${musicBar}%;background:var(--violet)"></div></div></div>
    </div>
    <div class="mono-meta" style="text-align:center">Beat: ${esc(activeBeat.label)} · ${style.cut_rules.avg_shot_length_sec}s avg cut</div>
  `;
}

function toggleSimulator() {
  const s = resolveAnyStyle(state.modalStyleId);
  if (!s) return;
  if (state.sim.running) { stopSimulator(); return; }
  state.sim.running = true;
  $("#sim-toggle-btn").textContent = "❚❚ Pause";
  let lastCutIdx = Math.floor(state.sim.elapsedSec / s.cut_rules.avg_shot_length_sec);

  state.sim.timerId = setInterval(() => {
    const active = resolveAnyStyle(state.modalStyleId);
    if (!active) { stopSimulator(); return; }
    state.sim.elapsedSec += 0.1 * state.sim.speed;
    if (state.sim.elapsedSec >= active.format.runtime_sec.ideal) { state.sim.elapsedSec = 0; lastCutIdx = -1; }
    const newCutIdx = Math.floor(state.sim.elapsedSec / active.cut_rules.avg_shot_length_sec);
    if (newCutIdx !== lastCutIdx) {
      lastCutIdx = newCutIdx;
      state.sim.cutCount = newCutIdx + 1;
      const slot = ((state.sim.cutCount - 1) * 37) % 100;
      state.sim.shotType = slot < active.shot_recipe.a_roll_pct ? "A-ROLL" : slot < active.shot_recipe.a_roll_pct + active.shot_recipe.b_roll_pct ? "B-ROLL" : "SCREEN / GFX";
      state.sim.flash = true;
      setTimeout(() => { state.sim.flash = false; }, 140);
      const pct = (state.sim.elapsedSec / Math.max(1, active.format.runtime_sec.ideal)) * 100;
      const bIdx = active.beats.findIndex((b) => pct >= b.pct_start && pct < b.pct_end);
      if (bIdx >= 0 && bIdx !== state.modalBeatIdx) { state.modalBeatIdx = bIdx; updateBeatStageOnly(active); }
    }
    renderSimulatorFrame(active);
  }, 100);
}

function updateBeatStageOnly(s) {
  $("#dossier-timeline-bar").innerHTML = renderTimelineStrip(s.beats, true, state.modalBeatIdx);
  const beat = s.beats[state.modalBeatIdx] || s.beats[0];
  $("#dossier-beat-detail").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <strong>${esc(beat.label)}</strong>
      <span class="timecode">${beat.pct_start}% – ${beat.pct_end}%</span>
    </div>
    <p>${esc(beat.goal)}</p>
    <div class="beat-detail-grid">
      <div class="beat-kv"><span>Camera</span>${esc(beat.camera)}</div>
      <div class="beat-kv"><span>Cut Rule</span>${esc(beat.cut_rule)}</div>
      <div class="beat-kv"><span>Audio Cue</span>${esc(beat.audio_cue)}</div>
      <div class="beat-kv"><span>AI Instruction</span>${esc(beat.ai_instruction)}</div>
    </div>`;
}

function renderDossierModal() {
  const s = resolveAnyStyle(state.modalStyleId);
  if (!s) return;
  const aiCls = s.ai_editability.tier === "high" ? "badge-ai-high" : "badge-ai-assisted";
  $("#dossier-badges").innerHTML = `
    <span class="badge badge-id">${esc(s.id)}</span>
    <span class="badge badge-creator">${esc(s.creators?.primary || "Custom")}</span>
    <span class="badge">${esc(getEraLabel(s.era))}</span>
    <span class="badge ${aiCls}">AI ${s.ai_editability.score}/10 (${s.ai_editability.automated_pct}%)</span>
  `;
  $("#dossier-title").textContent = s.name;
  $("#dossier-tagline").textContent = s.tagline;
  $("#dossier-runtime-meta").textContent = `Ideal ${formatDuration(s.format.runtime_sec.ideal)} · ${s.cut_rules.cuts_per_min} cuts/min`;
  $("#modal-watch-yt").hidden = !s.creators?.youtube_url;

  updateBeatStageOnly(s);
  renderSimulatorFrame(s);

  $$(".dtab").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.dtab === state.modalTab));
  const body = $("#dossier-tab-body");

  if (state.modalTab === "breakdown") {
    body.innerHTML = `
      <div class="spec-grid">
        <div class="spec-box">
          <h4>Creator DNA (${esc(s.creators?.primary || "Custom")})</h4>
          <p class="muted">${esc(s.creators?.why_famous || s.reference_feel)}</p>
          <ul>${(s.creators?.signature_moves || []).map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
        </div>
        <div class="spec-box">
          <h4>Pacing &amp; Cut Rhythm</h4>
          <div class="kv-row"><span>Avg Shot Length</span><strong>${s.cut_rules.avg_shot_length_sec}s</strong></div>
          <div class="kv-row"><span>Cuts / Min</span><strong>${s.cut_rules.cuts_per_min}</strong></div>
          <div class="kv-row"><span>Silence Trim</span><strong>${s.cut_rules.silence_trim_ms}ms</strong></div>
          <div class="kv-row"><span>J/L-Cut</span><strong>${s.cut_rules.j_l_cut_offset_ms}ms</strong></div>
          <p class="muted">${esc(s.cut_rules.rhythm_note)}</p>
        </div>
        <div class="spec-box">
          <h4>Audio &amp; Music Brief</h4>
          <div class="kv-row"><span>Loudness</span><strong>${s.audio_rules.target_lufs} LUFS</strong></div>
          <div class="kv-row"><span>Music Ducking</span><strong>${s.audio_rules.music_bed_db_under_voice} dB</strong></div>
          <div class="kv-row"><span>BPM</span><strong>${esc(s.music_brief?.bpm_range || "N/A")}</strong></div>
          <p class="muted">${esc(s.audio_rules.sound_notes)}</p>
        </div>
        <div class="spec-box">
          <h4>Phone vs. Pro Gear</h4>
          <p class="muted"><strong>Phone:</strong> ${esc(s.gear_matrix?.phone_setup || "")}</p>
          <p class="muted"><strong>Pro:</strong> ${esc(s.gear_matrix?.pro_setup || "")}</p>
          <p class="muted"><strong>Mic:</strong> ${esc(s.gear_matrix?.mic_rule || "")}</p>
        </div>
      </div>
      <div class="spec-grid">
        <div class="spec-box">
          <h4>Plug-and-Play Hooks (First 5s)</h4>
          ${(s.hooks || []).map((hk, i) => `<div class="hook-item"><strong>HOOK ${i + 1} · ${esc(hk.visual)}</strong><p>"${esc(hk.spoken)}"</p></div>`).join("")}
        </div>
        <div class="spec-box">
          <h4>Packaging &amp; Avoid</h4>
          <p class="muted"><strong>Title:</strong> ${esc(s.packaging?.title_formula || "")}</p>
          <p class="muted"><strong>Thumbnail:</strong> ${esc(s.packaging?.thumbnail_formula || "")}</p>
          <ul>${s.avoid.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
      </div>`;
  } else if (state.modalTab === "ai-template") {
    const prompt = renderEditTemplatePrompt(s, { tool_target: state.modalToolTarget });
    body.innerHTML = `
      <div class="step-list">
        ${s.ai_steps.map((st) => `<div class="step-row"><span class="step-num">${st.step}</span><div><strong>${esc(st.title)}</strong><span class="owner-pill ${st.owner === "AI" ? "owner-ai" : "owner-human"}">${st.owner} · ${esc(st.tool)}</span><p class="muted">${esc(st.instruction)}</p></div></div>`).join("")}
      </div>
      <div class="spec-box">
        <div class="output-head">
          <h4>Copy-Paste AI Edit Prompt</h4>
          <div class="btn-row">
            <select id="modal-tool-select" style="background:var(--surface);border:1px solid var(--border);border-radius:6px;padding:5px 8px;font-size:12px">
              <option value="generic" ${state.modalToolTarget === "generic" ? "selected" : ""}>Generic AI Agent</option>
              <option value="agentic-cuts" ${state.modalToolTarget === "agentic-cuts" ? "selected" : ""}>Agentic Cuts / HyperFrames</option>
              <option value="ffmpeg" ${state.modalToolTarget === "ffmpeg" ? "selected" : ""}>FFmpeg CLI</option>
              <option value="descript" ${state.modalToolTarget === "descript" ? "selected" : ""}>Descript</option>
              <option value="resolve-premiere" ${state.modalToolTarget === "resolve-premiere" ? "selected" : ""}>Resolve / Premiere</option>
              <option value="agent-skill-md" ${state.modalToolTarget === "agent-skill-md" ? "selected" : ""}>Drop-in SKILL.md</option>
              <option value="cmx-edl" ${state.modalToolTarget === "cmx-edl" ? "selected" : ""}>CMX 3600 .EDL</option>
            </select>
            <button class="btn btn-cyan btn-sm" id="modal-copy-prompt-inner" type="button">Copy Prompt</button>
          </div>
        </div>
        <pre class="code-box">${esc(prompt)}</pre>
      </div>`;
  } else if (state.modalTab === "exports") {
    body.innerHTML = `
      <div class="spec-box"><div class="output-head"><h4>FFmpeg Starter (.sh)</h4><div class="btn-row"><button class="btn btn-cyan btn-sm" id="exp-copy-sh" type="button">Copy</button><button class="btn btn-ghost btn-sm" id="exp-dl-sh" type="button">Download</button></div></div><pre class="code-box code-box-sm">${esc(renderFfmpegScript(s))}</pre></div>
      <div class="spec-box"><div class="output-head"><h4>Drop-in Agent SKILL.md</h4><div class="btn-row"><button class="btn btn-cyan btn-sm" id="exp-copy-skill" type="button">Copy</button><button class="btn btn-ghost btn-sm" id="exp-dl-skill" type="button">Download</button></div></div><pre class="code-box code-box-sm">${esc(renderAgentSkillMarkdown(s))}</pre></div>
      <div class="spec-box"><div class="output-head"><h4>CMX 3600 .EDL Timeline</h4><div class="btn-row"><button class="btn btn-cyan btn-sm" id="exp-copy-edl" type="button">Copy</button><button class="btn btn-ghost btn-sm" id="exp-dl-edl" type="button">Download</button></div></div><pre class="code-box code-box-sm">${esc(renderCmxEdl(s))}</pre></div>`;
  } else if (state.modalTab === "preshoot") {
    const savedMap = state.checks[s.id] || {};
    body.innerHTML = `<ul class="checklist">${s.preshoot_checklist.map((item, idx) => `<li class="${savedMap[idx] ? "is-checked" : ""}"><input type="checkbox" class="chk-item" data-chk-style="${esc(s.id)}" data-chk-idx="${idx}" ${savedMap[idx] ? "checked" : ""}><span>${esc(item)}</span></li>`).join("")}</ul>`;
  } else {
    body.innerHTML = `
      <div class="endpoint-table">
        <div class="ep-row"><code>GET /styles/${s.id}.json</code><span>Full JSON spec</span><a href="/styles/${s.id}.json" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /styles/${s.id}.md</code><span>Markdown dossier</span><a href="/styles/${s.id}.md" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /skills/${s.id}.md</code><span>Agent SKILL.md</span><a href="/skills/${s.id}.md" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /scripts/${s.id}.sh</code><span>FFmpeg bash script</span><a href="/scripts/${s.id}.sh" target="_blank" rel="noopener">Open</a></div>
        <div class="ep-row"><code>GET /edl/${s.id}.edl</code><span>CMX 3600 EDL</span><a href="/edl/${s.id}.edl" target="_blank" rel="noopener">Open</a></div>
      </div>
      <pre class="code-box">${esc(JSON.stringify(s, null, 2))}</pre>`;
  }
}

function openModal(id) {
  const s = resolveAnyStyle(id);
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
  if (window.location.hash.startsWith("#V-") || window.location.hash.startsWith("#MY-")) {
    history.replaceState(null, "", `#${state.activeView}`);
  }
}

function renderPlanner() {
  const style = resolveAnyStyle($("#plan-style").value) || state.styles[0];
  if (!style) return;
  const plan = buildScaledPlan(style, {
    topic: $("#plan-topic").value.trim() || "My Vlog Episode",
    target_duration_seconds: Number($("#plan-duration").value) || style.format.runtime_sec.ideal,
    notes: $("#plan-notes").value.trim(),
    tool_target: $("#plan-tool").value
  });
  $("#plan-stats").innerHTML = `
    <div class="tele-cell"><span>Aspect</span><strong>${esc(style.format.aspect)}</strong></div>
    <div class="tele-cell"><span>Est. Cuts</span><strong>~${plan.estimated_cuts} cuts</strong></div>
    <div class="tele-cell"><span>B-Roll Needed</span><strong>~${plan.estimated_broll_clips}+ clips</strong></div>
    <div class="tele-cell"><span>Audio Target</span><strong>${style.audio_rules.target_lufs} LUFS</strong></div>`;
  $("#plan-prompt-out").textContent = plan.ai_edit_prompt;
  $("#plan-json-out").textContent = JSON.stringify(plan.scaled_spec_json, null, 2);
  $("#plan-edl-out").textContent = plan.cmx_edl;
  $("#plan-beats-visual").innerHTML = plan.beats
    .map((b, i) => `<div class="plan-beat-card"><div class="plan-beat-top"><strong>${i + 1}. ${esc(b.label)}</strong><span class="timecode">${b.timecode}</span></div><p>${esc(b.goal)}</p><p class="muted" style="font-size:12px"><strong>Camera:</strong> ${esc(b.camera)}</p></div>`)
    .join("");
  renderPlanner._latest = plan;
}

function renderCompare() {
  const a = resolveAnyStyle($("#compare-a").value) || state.styles[0];
  const b = resolveAnyStyle($("#compare-b").value) || state.styles[1];
  const cmp = compareStyles([a, b]);
  $("#compare-diff-banner").innerHTML = cmp.key_differences.map((d) => `<div>• ${esc(d)}</div>`).join("");
  $("#compare-grid").innerHTML = [a, b]
    .map((s) => `
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div class="card-top"><span class="badge badge-id">${esc(s.id)}</span><span class="badge badge-creator">${esc(s.creators?.primary || "Custom")}</span></div>
      <h3>${esc(s.name)}</h3>
      <div class="timeline-bar">${renderTimelineStrip(s.beats)}</div>
      <div class="spec-box">
        <div class="kv-row"><span>Aspect / Runtime</span><strong>${s.format.aspect} · ${formatDuration(s.format.runtime_sec.ideal)}</strong></div>
        <div class="kv-row"><span>ASL / Cuts/min</span><strong>${s.cut_rules.avg_shot_length_sec}s · ${s.cut_rules.cuts_per_min}</strong></div>
        <div class="kv-row"><span>Silence Trim</span><strong>${s.cut_rules.silence_trim_ms}ms</strong></div>
        <div class="kv-row"><span>Shot Mix</span><strong>${s.shot_recipe.a_roll_pct}/${s.shot_recipe.b_roll_pct}/${s.shot_recipe.screen_or_graphic_pct}%</strong></div>
        <div class="kv-row"><span>Loudness</span><strong>${s.audio_rules.target_lufs} LUFS</strong></div>
        <div class="kv-row"><span>Music Bed</span><strong>${s.audio_rules.music_bed_db_under_voice <= -90 ? "No Music" : `${s.audio_rules.music_bed_db_under_voice} dB`}</strong></div>
        <div class="kv-row"><span>AI Editability</span><strong>${s.ai_editability.score}/10 (${s.ai_editability.automated_pct}%)</strong></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-cyan btn-sm act-copy-tpl" data-id="${esc(s.id)}" type="button">Copy As-Is</button>
        <button class="btn btn-ghost btn-sm act-make-mine" data-id="${esc(s.id)}" type="button">Make It Mine</button>
      </div>
    </div>`)
    .join("");
}

const MCP_DEFAULT_ARGS = {
  list_vlog_creators_and_history: { focus: "all" },
  remix_vlog_style: { base_style_id: "V-01", blend_with_id: "V-25", custom_name: "Casey × Ryan Magin Hybrid", music_mode: "beat-synced", output_format: "prompt" },
  compare_vlog_styles: { style_ids: ["V-01", "V-20", "V-25"] },
  list_vlog_styles: { creator: "Casey" },
  get_vlog_style: { id: "V-25", format: "markdown" },
  recommend_vlog_style: { goal: "Emma style comedy vlog", aspect: "16:9" },
  generate_vlog_plan: { style_id: "V-04", topic: "Building Vlog Studio v3", target_duration_seconds: 420 },
  get_ai_edit_template: { style_id: "V-20", topic: "Chaotic Errand Day", tool_target: "generic" },
  get_executable_assets: { style_id: "V-14", asset: "ffmpeg-script" }
};

async function runLiveMcpPlayground() {
  const tool = $("#mcp-play-tool").value;
  let args;
  try { args = JSON.parse($("#mcp-play-args").value || "{}"); } catch (err) { $("#mcp-play-out").textContent = `Invalid JSON: ${err.message}`; return; }
  $("#mcp-play-status").textContent = "Calling POST /mcp...";
  try {
    const res = await fetch("/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: Date.now(), method: "tools/call", params: { name: tool, arguments: args } })
    });
    const data = await res.json();
    $("#mcp-play-status").textContent = `HTTP ${res.status} · tool: ${tool}`;
    $("#mcp-play-out").textContent = data?.result?.content?.[0]?.text || JSON.stringify(data, null, 2);
  } catch (err) {
    $("#mcp-play-status").textContent = "Error calling /mcp";
    $("#mcp-play-out").textContent = err.message;
  }
}

function populateStyleSelects() {
  const optionsHtml = allStylesCombined()
    .map((s) => `<option value="${esc(s.id)}">${esc(s.id)} · ${esc(s.name)} (${esc(s.creators?.primary || "Custom")})</option>`)
    .join("");
  const builtInHtml = state.styles
    .map((s) => `<option value="${esc(s.id)}">${esc(s.id)} · ${esc(s.name)} (${esc(s.creators?.primary || "")})</option>`)
    .join("");

  for (const id of ["#plan-style", "#compare-a", "#compare-b"]) {
    const prev = $(id).value;
    $(id).innerHTML = optionsHtml;
    if (prev && resolveAnyStyle(prev)) $(id).value = prev;
  }
  $("#remix-base").innerHTML = builtInHtml;
  $("#remix-blend").innerHTML = `<option value="">None (Keep Base Pure)</option>${builtInHtml}`;
  if (!$("#plan-style").value) $("#plan-style").value = "V-04";
  if (!$("#compare-a").value) $("#compare-a").value = state.compareIds[0];
  if (!$("#compare-b").value) $("#compare-b").value = state.compareIds[1];
}

function switchView(viewName) {
  state.activeView = viewName;
  $$(".nav-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.view === viewName));
  $$(".view").forEach((v) => { v.hidden = v.id !== `view-${viewName}`; });
  if (viewName === "library") renderGrid();
  if (viewName === "creators") renderCreatorsAndHistory();
  if (viewName === "remix") renderRemixStudio();
  if (viewName === "planner") { populateStyleSelects(); renderPlanner(); }
  if (viewName === "compare") { populateStyleSelects(); renderCompare(); }
}

function initSelectsOnce() {
  const famSel = $("#filter-family");
  for (const f of state.families) {
    const opt = document.createElement("option");
    opt.value = f.id;
    opt.textContent = f.name;
    famSel.appendChild(opt);
  }
  const eraSel = $("#filter-era");
  for (const e of state.eras) {
    const opt = document.createElement("option");
    opt.value = e.id;
    opt.textContent = `${e.years} · ${e.title}`;
    eraSel.appendChild(opt);
  }
  populateStyleSelects();
  $("#mcp-config-box").textContent = JSON.stringify({ mcpServers: { "vlog-library": { url: `${SITE_ORIGIN}/mcp` } } }, null, 2);
  $("#mcp-play-args").value = JSON.stringify(MCP_DEFAULT_ARGS.list_vlog_creators_and_history, null, 2);
  loadRemixDefaults("V-01");
}

function wireEvents() {
  $$(".nav-btn").forEach((btn) => btn.addEventListener("click", () => switchView(btn.dataset.view)));
  $("#brand-home").addEventListener("click", (e) => { e.preventDefault(); switchView("library"); });
  $("#open-remix-hero-btn").addEventListener("click", () => switchView("remix"));

  $("#wall-toggle-btn").addEventListener("click", () => {
    state.wall.playing = !state.wall.playing;
    document.body.classList.toggle("wall-paused", !state.wall.playing);
    $("#wall-toggle-btn").textContent = state.wall.playing ? "❚❚ Pause Wall" : "▶ Play All Live";
    $("#results-label").textContent = `Showing ${getFilteredLibraryList().length} of ${state.styles.length + state.myStyles.length} styles · ${state.wall.playing ? "Playing Live" : "Paused"}`;
  });
  $("#wall-speed-btn").addEventListener("click", () => {
    state.wall.speed = state.wall.speed === 1 ? 2 : 1;
    $("#wall-speed-btn").textContent = `${state.wall.speed}x`;
  });

  $("#open-finder-btn").addEventListener("click", () => {
    $("#finder-panel").hidden = !$("#finder-panel").hidden;
    if (!$("#finder-panel").hidden) renderFinder();
  });
  $("#close-finder-btn").addEventListener("click", () => { $("#finder-panel").hidden = true; });
  for (const id of ["#finder-gear", "#finder-aspect", "#finder-energy", "#finder-goal"]) {
    $(id).addEventListener("input", renderFinder);
    $(id).addEventListener("change", renderFinder);
  }

  $("#copy-mcp-url-btn").addEventListener("click", () => copyText(`${SITE_ORIGIN}/mcp`, "Copied MCP URL"));
  $("#mcp-copy-endpoint").addEventListener("click", () => copyText(`${SITE_ORIGIN}/mcp`, "Copied MCP endpoint URL"));
  $("#mcp-copy-cli").addEventListener("click", () => copyText($("#mcp-cli-cmd").textContent, "Copied Claude Code CLI command"));
  $("#mcp-copy-config").addEventListener("click", () => copyText($("#mcp-config-box").textContent, "Copied MCP config JSON"));
  $("#mcp-play-tool").addEventListener("change", (e) => {
    $("#mcp-play-args").value = JSON.stringify(MCP_DEFAULT_ARGS[e.target.value] || {}, null, 2);
  });
  $("#mcp-run-btn").addEventListener("click", runLiveMcpPlayground);

  // Filters
  $("#search-input").addEventListener("input", (e) => { state.filters.query = e.target.value; renderGrid(); });
  $("#filter-family").addEventListener("change", (e) => { state.filters.family = e.target.value; renderGrid(); });
  $("#filter-era").addEventListener("change", (e) => { state.filters.era = e.target.value; renderGrid(); });
  $("#filter-fav-btn").addEventListener("click", () => {
    state.filters.favOnly = !state.filters.favOnly;
    $("#filter-fav-btn").classList.toggle("is-active", state.filters.favOnly);
    renderGrid();
  });
  $("#filter-my-btn").addEventListener("click", () => {
    state.filters.myOnly = !state.filters.myOnly;
    $("#filter-my-btn").classList.toggle("is-active", state.filters.myOnly);
    renderGrid();
  });
  $$("[data-aspect]").forEach((btn) => btn.addEventListener("click", () => {
    $$("[data-aspect]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    state.filters.aspect = btn.dataset.aspect;
    renderGrid();
  }));
  $$("[data-pacing]").forEach((btn) => btn.addEventListener("click", () => {
    $$("[data-pacing]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    state.filters.pacing = btn.dataset.pacing;
    renderGrid();
  }));

  // Creators & History filters
  $("#era-reset-btn").addEventListener("click", () => { state.creatorFilter.era = "all"; renderCreatorsAndHistory(); });
  $$("[data-cfocus]").forEach((btn) => btn.addEventListener("click", () => {
    $$("[data-cfocus]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    state.creatorFilter.focus = btn.dataset.cfocus;
    renderCreatorsAndHistory();
  }));

  // Remix controls
  $("#remix-base").addEventListener("change", () => loadRemixDefaults($("#remix-base").value));
  for (const id of ["#remix-blend", "#remix-name", "#remix-aspect", "#remix-asl", "#remix-sil", "#remix-aroll", "#remix-broll", "#remix-gfx", "#remix-music", "#remix-lufs", "#remix-caption", "#remix-notes"]) {
    $(id).addEventListener("input", renderRemixStudio);
    $(id).addEventListener("change", renderRemixStudio);
  }
  $("#remix-reset-btn").addEventListener("click", () => loadRemixDefaults($("#remix-base").value));
  $("#remix-save-btn").addEventListener("click", () => {
    const cur = renderRemixStudio._current;
    if (!cur) return;
    const nextNum = state.myStyles.length + 1;
    const savedObj = JSON.parse(JSON.stringify(cur.style));
    savedObj.id = `MY-${String(nextNum).padStart(2, "0")}`;
    state.myStyles.unshift(savedObj);
    saveJson(MY_STYLES_KEY, state.myStyles);
    populateStyleSelects();
    renderMyStylesShelf();
    toast(`Saved ${savedObj.id} · ${savedObj.name} to My Styles`);
  });
  $("#remix-copy-prompt").addEventListener("click", () => renderRemixStudio._current && copyText(renderRemixStudio._current.ai_edit_prompt, "Copied custom AI prompt"));
  $("#remix-copy-skill").addEventListener("click", () => renderRemixStudio._current && copyText(renderRemixStudio._current.agent_skill_md, "Copied custom SKILL.md"));
  $("#remix-dl-sh").addEventListener("click", () => renderRemixStudio._current && downloadText(`${renderRemixStudio._current.style.slug}.sh`, renderRemixStudio._current.ffmpeg_script));
  $("#remix-dl-edl").addEventListener("click", () => renderRemixStudio._current && downloadText(`${renderRemixStudio._current.style.slug}.edl`, renderRemixStudio._current.cmx_edl));
  $("#remix-dl-json").addEventListener("click", () => renderRemixStudio._current && downloadText(`${renderRemixStudio._current.style.slug}.json`, JSON.stringify(renderRemixStudio._current.style, null, 2), "application/json"));

  // Simulator controls
  $("#sim-toggle-btn").addEventListener("click", toggleSimulator);
  $("#sim-speed-btn").addEventListener("click", () => { state.sim.speed = state.sim.speed === 1 ? 2 : 1; $("#sim-speed-btn").textContent = `${state.sim.speed}x`; });

  // Delegated clicks
  document.addEventListener("click", (e) => {
    const eraCard = e.target.closest("[data-era-pick]");
    if (eraCard) {
      state.creatorFilter.era = state.creatorFilter.era === eraCard.dataset.eraPick ? "all" : eraCard.dataset.eraPick;
      renderCreatorsAndHistory();
      return;
    }
    const favBtn = e.target.closest("[data-fav-id]");
    if (favBtn) {
      e.stopPropagation();
      const id = favBtn.dataset.favId;
      if (state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
      saveJson(FAV_KEY, Array.from(state.favorites));
      renderGrid();
      return;
    }
    const delCustom = e.target.closest(".act-del-custom");
    if (delCustom) {
      const id = delCustom.dataset.id;
      state.myStyles = state.myStyles.filter((s) => s.id !== id);
      saveJson(MY_STYLES_KEY, state.myStyles);
      populateStyleSelects();
      renderGrid();
      renderMyStylesShelf();
      toast(`Deleted ${id}`);
      return;
    }
    const copyTpl = e.target.closest(".act-copy-tpl");
    if (copyTpl) {
      const s = resolveAnyStyle(copyTpl.dataset.id);
      if (s) copyText(renderEditTemplatePrompt(s), `Copied ${s.id} prompt as-is`);
      return;
    }
    const makeMine = e.target.closest(".act-make-mine");
    if (makeMine) {
      const id = makeMine.dataset.id;
      const target = resolveAnyStyle(id);
      closeModal();
      switchView("remix");
      if (target) {
        const baseId = target.remixed_from?.[0] || target.id;
        loadRemixDefaults(baseId.startsWith("MY-") ? "V-01" : baseId);
        if (target.id.startsWith("MY-")) $("#remix-name").value = target.name;
      }
      return;
    }
    const inspectBtn = e.target.closest(".act-inspect");
    if (inspectBtn) { openModal(inspectBtn.dataset.id); return; }
    const beatSeg = e.target.closest("[data-beat-idx]");
    if (beatSeg) {
      state.modalBeatIdx = Number(beatSeg.dataset.beatIdx) || 0;
      const s = resolveAnyStyle(state.modalStyleId);
      if (s) updateBeatStageOnly(s);
      return;
    }
    const dtab = e.target.closest(".dtab");
    if (dtab) { state.modalTab = dtab.dataset.dtab; renderDossierModal(); return; }

    const s = resolveAnyStyle(state.modalStyleId);
    if (s) {
      if (e.target.id === "modal-copy-prompt-inner") copyText(renderEditTemplatePrompt(s, { tool_target: state.modalToolTarget }), `Copied ${s.id} prompt`);
      if (e.target.id === "exp-copy-sh") copyText(renderFfmpegScript(s), `Copied ${s.id}.sh`);
      if (e.target.id === "exp-dl-sh") downloadText(`${s.id.toLowerCase()}.sh`, renderFfmpegScript(s));
      if (e.target.id === "exp-copy-skill") copyText(renderAgentSkillMarkdown(s), `Copied ${s.id} SKILL.md`);
      if (e.target.id === "exp-dl-skill") downloadText(`${s.id.toLowerCase()}-skill.md`, renderAgentSkillMarkdown(s), "text/markdown");
      if (e.target.id === "exp-copy-edl") copyText(renderCmxEdl(s), `Copied ${s.id}.edl`);
      if (e.target.id === "exp-dl-edl") downloadText(`${s.id.toLowerCase()}.edl`, renderCmxEdl(s));
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.classList.contains("act-cmp")) {
      const id = e.target.dataset.id;
      if (e.target.checked && !state.compareIds.includes(id)) state.compareIds = [state.compareIds[1] || id, id];
      else if (!e.target.checked) state.compareIds = state.compareIds.filter((x) => x !== id);
      populateStyleSelects();
      return;
    }
    if (e.target.id === "modal-tool-select") { state.modalToolTarget = e.target.value; renderDossierModal(); return; }
    if (e.target.classList.contains("chk-item")) {
      e.target.closest("li")?.classList.toggle("is-checked", e.target.checked);
      const stId = e.target.dataset.chkStyle;
      const idx = e.target.dataset.chkIdx;
      if (stId && idx !== undefined) {
        state.checks[stId] = state.checks[stId] || {};
        state.checks[stId][idx] = e.target.checked;
        saveJson(CHK_KEY, state.checks);
      }
    }
  });

  // Modal header buttons
  $("#close-modal-btn").addEventListener("click", closeModal);
  $("#dossier-modal").addEventListener("click", (e) => { if (e.target.id === "dossier-modal") closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#dossier-modal").hidden) closeModal(); });
  $("#modal-copy-prompt").addEventListener("click", () => { const s = resolveAnyStyle(state.modalStyleId); if (s) copyText(renderEditTemplatePrompt(s), `Copied ${s.id} prompt`); });
  $("#modal-make-mine").addEventListener("click", () => {
    const id = state.modalStyleId;
    closeModal();
    switchView("remix");
    if (id && !id.startsWith("MY-")) loadRemixDefaults(id);
  });
  $("#modal-copy-skill").addEventListener("click", () => { const s = resolveAnyStyle(state.modalStyleId); if (s) copyText(renderAgentSkillMarkdown(s), `Copied ${s.id} SKILL.md`); });
  $("#modal-copy-shoot").addEventListener("click", () => {
    const s = resolveAnyStyle(state.modalStyleId);
    if (s) copyText(`# ${s.id} Shoot List\n` + s.preshoot_checklist.map((c) => `- [ ] ${c}`).join("\n"), `Copied shoot list`);
  });
  $("#modal-watch-yt").addEventListener("click", () => {
    const s = resolveAnyStyle(state.modalStyleId);
    if (s?.creators?.youtube_url) window.open(s.creators.youtube_url, "_blank", "noopener");
  });
  $("#modal-open-planner").addEventListener("click", () => {
    const s = resolveAnyStyle(state.modalStyleId);
    if (s) { populateStyleSelects(); $("#plan-style").value = s.id; $("#plan-duration").value = s.format.runtime_sec.ideal; closeModal(); switchView("planner"); }
  });

  // Planner
  $("#plan-style").addEventListener("change", () => { const s = resolveAnyStyle($("#plan-style").value); if (s) $("#plan-duration").value = s.format.runtime_sec.ideal; renderPlanner(); });
  for (const id of ["#plan-topic", "#plan-duration", "#plan-tool", "#plan-notes"]) {
    $(id).addEventListener("input", renderPlanner);
    $(id).addEventListener("change", renderPlanner);
  }
  $$("[data-dur]").forEach((btn) => btn.addEventListener("click", () => { $("#plan-duration").value = btn.dataset.dur; renderPlanner(); }));
  $("#copy-plan-prompt-btn").addEventListener("click", () => renderPlanner._latest && copyText(renderPlanner._latest.ai_edit_prompt, "Copied prompt"));
  $("#copy-plan-beats-btn").addEventListener("click", () => renderPlanner._latest && copyText(renderPlanner._latest.beat_sheet_markdown, "Copied beat sheet"));
  $("#copy-plan-json-btn").addEventListener("click", () => renderPlanner._latest && copyText(JSON.stringify(renderPlanner._latest.scaled_spec_json, null, 2), "Copied JSON"));
  $("#download-plan-json-btn").addEventListener("click", () => renderPlanner._latest && downloadText(`${renderPlanner._latest.style_id.toLowerCase()}-plan.json`, JSON.stringify(renderPlanner._latest.scaled_spec_json, null, 2), "application/json"));
  $("#copy-plan-edl-btn").addEventListener("click", () => renderPlanner._latest && copyText(renderPlanner._latest.cmx_edl, "Copied .edl"));
  $("#download-plan-edl-btn").addEventListener("click", () => renderPlanner._latest && downloadText(`${renderPlanner._latest.style_id.toLowerCase()}-plan.edl`, renderPlanner._latest.cmx_edl));
  $("#download-plan-sh-btn").addEventListener("click", () => renderPlanner._latest && downloadText(`${renderPlanner._latest.style_id.toLowerCase()}.sh`, renderPlanner._latest.ffmpeg_script));

  $("#compare-a").addEventListener("change", renderCompare);
  $("#compare-b").addEventListener("change", renderCompare);
}

function init() {
  initSelectsOnce();
  wireEvents();
  renderGrid();
  startWallLoop();

  const hash = window.location.hash.replace("#", "").trim();
  if (hash) {
    const target = resolveAnyStyle(hash);
    if (target) openModal(target.id);
    else if (["library", "creators", "remix", "planner", "compare", "mcp"].includes(hash)) switchView(hash);
  }
}

init();
