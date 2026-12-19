import { FAMILIES, STYLES } from "./lib/styles.js";
import { VLOG_ERAS, CREATOR_DIRECTORY } from "./lib/history.js";
import {
  SITE_URL,
  filterStyles,
  filterCreatorsAndHistory,
  getFamilyName,
  formatDuration,
  remixStyle,
  encodeRemixParams,
  decodeRemixParams,
  compareStyles,
  buildScaledPlan,
  renderEditTemplatePrompt,
  renderAgentSkillMarkdown,
  renderFfmpegScript,
  renderFcpxml,
  renderAssCaptions,
  renderCapcutPalmierGuide,
  renderCmxEdl,
  parseTranscriptToCutlist,
  auditEditAgainstStyle
} from "./lib/formatters.js";

const STORAGE_FAVS = "vlog_studio_favs_v2";
const STORAGE_MY_CUTS = "vlog_studio_custom_cuts_v2";
const FEATURED_IDS = ["V-01", "V-20", "V-29", "V-36", "V-39"];

const state = {
  view: "wall",
  family: "all",
  platform: "all",
  aspect: "all",
  pacing: "all",
  era: "all",
  creatorCat: "all",
  query: "",
  favOnly: false,
  myOnly: false,
  favs: loadJson(STORAGE_FAVS, []),
  myCuts: loadJson(STORAGE_MY_CUTS, []),
  compareIds: ["V-01", "V-20"],
  activeStyleId: null,
  activeDtab: "beats",
  useAltVideo: false,
  editingCustomId: null,
  metronomeTimer: null,
  audioCtx: null,
  toastTimer: null,
  lastFocusedBeforeModal: null
};

function loadJson(storageKey, fallback) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(storageKey, value) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsers.
  }
}

function byId(elementId) {
  return document.getElementById(elementId);
}

function escapeHtml(input) {
  return String(input ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showToast(message, triggerBtn) {
  const toastEl = byId("toast");
  toastEl.textContent = message;
  toastEl.classList.add("show");
  const modalStatus = byId("modal-status-msg");
  if (modalStatus && byId("dossier-modal").open) {
    modalStatus.textContent = message;
  }
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
    if (modalStatus) modalStatus.textContent = "";
  }, 2200);
  if (triggerBtn && triggerBtn.classList) {
    triggerBtn.classList.remove("bloom");
    void triggerBtn.offsetWidth;
    triggerBtn.classList.add("bloom");
  }
}

async function copyText(content, label, triggerBtn) {
  try {
    await navigator.clipboard.writeText(content);
    showToast(`Copied ${label}`, triggerBtn);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = content;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
    showToast(`Copied ${label}`, triggerBtn);
  }
}

function resolveAnyStyle(styleId) {
  if (!styleId) return null;
  const customHit = state.myCuts.find((cut) => cut.id === styleId);
  if (customHit) return customHit;
  return STYLES.find((styleItem) => styleItem.id === styleId) || null;
}

function nextCustomCutId() {
  let maxNum = 0;
  for (const cut of state.myCuts) {
    const match = String(cut.id || "").match(/^MY-(\d+)$/);
    if (match) maxNum = Math.max(maxNum, Number(match[1]));
  }
  return `MY-${String(maxNum + 1).padStart(2, "0")}`;
}

function stopInlineVideos() {
  const frames = document.querySelectorAll(".media-frame iframe");
  for (const frame of frames) {
    const holder = frame.closest(".media-frame");
    const vid = holder?.dataset.youtubeId;
    const thumb = holder?.dataset.thumbUrl;
    const title = holder?.dataset.videoTitle || "Creator reference";
    const startSec = Number(holder?.dataset.startSec || 0);
    if (holder && vid && thumb) {
      holder.innerHTML = renderThumbInner(vid, thumb, title, startSec);
    }
  }
  const stopBtn = byId("stop-videos-btn");
  if (stopBtn) stopBtn.hidden = true;
}

function renderThumbInner(youtubeId, thumbUrl, title, startSec = 0) {
  return `<img src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(title)}" loading="lazy" decoding="async" />
    <button type="button" class="play-trigger" data-inline-play="${escapeHtml(youtubeId)}" data-start-sec="${startSec}" aria-label="Play ${escapeHtml(title)}">
      <span class="play-circle" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19"></polygon></svg>
      </span>
    </button>`;
}

function playInsideFrame(mediaFrame, youtubeId, startSec = 0) {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    start: String(Math.max(0, Number(startSec) || 0))
  });
  mediaFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?${params.toString()}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen title="YouTube reference player"></iframe>`;
  const stopBtn = byId("stop-videos-btn");
  if (stopBtn) stopBtn.hidden = false;
}

function buildStyleCardHtml(styleItem, isLead = false) {
  const refVideo = styleItem.reference_video || {};
  const isFav = state.favs.includes(styleItem.id);
  const isCmp = state.compareIds.includes(styleItem.id);
  const numberLabel = styleItem.id.startsWith("MY-") ? styleItem.id : `No. ${styleItem.id.slice(2)}`;
  const primaryHandle = styleItem.reel_creators?.[0]?.handle || "";
  const swatchesHtml = (styleItem.color_palette || [])
    .slice(0, 4)
    .map((sw) => `<span class="swatch-dot" style="background:${escapeHtml(sw.hex)}" title="${escapeHtml(sw.name)} ${escapeHtml(sw.hex)}"></span>`)
    .join("");
  const platformLabel = (styleItem.platform_tags || []).join(" / ");
  const creatorLine = primaryHandle
    ? `${styleItem.creators?.primary || ""} (${primaryHandle})`
    : styleItem.creators?.primary || "";

  return `<article class="style-card rise ${isLead ? "lead-card" : ""}" data-style-id="${escapeHtml(styleItem.id)}">
    <div class="media-frame" data-youtube-id="${escapeHtml(refVideo.youtube_id || "")}" data-thumb-url="${escapeHtml(refVideo.thumbnail_url || "")}" data-video-title="${escapeHtml(`${styleItem.creators?.primary || ""} ${refVideo.title || styleItem.name}`)}" data-start-sec="${refVideo.highlight_start_sec || 0}">
      ${refVideo.youtube_id ? renderThumbInner(refVideo.youtube_id, refVideo.thumbnail_url, `${styleItem.creators?.primary || ""} ${refVideo.title || styleItem.name}`, refVideo.highlight_start_sec || 0) : ""}
    </div>
    <div class="card-meta">
      <div class="card-top-row">
        <span class="entry-no">${escapeHtml(numberLabel)} · ${escapeHtml(platformLabel)}</span>
        <span class="card-spec">${styleItem.cut_rules.avg_shot_length_sec}s · ${escapeHtml(styleItem.format.aspect)}</span>
      </div>
      <h3 class="card-name">${escapeHtml(styleItem.name)}</h3>
      <p class="card-creator">${escapeHtml(creatorLine)}</p>
    </div>
    <div class="card-footer">
      <div class="swatch-dots" aria-label="Color grade palette">${swatchesHtml}</div>
      <div class="card-actions">
        <button type="button" class="card-btn" data-open-dossier="${escapeHtml(styleItem.id)}">Inspect</button>
        <button type="button" class="card-btn" data-remix-style="${escapeHtml(styleItem.id)}">Remix</button>
        <label class="cmp-check" title="Add to Compare">
          <input type="checkbox" data-cmp-toggle="${escapeHtml(styleItem.id)}" ${isCmp ? "checked" : ""} />
          <span>Cmp</span>
        </label>
        <button type="button" class="fav-btn" data-fav-toggle="${escapeHtml(styleItem.id)}" aria-pressed="${isFav}" aria-label="Save ${escapeHtml(styleItem.name)}">
          ${isFav ? "&#9733;" : "&#9734;"}
        </button>
      </div>
    </div>
  </article>`;
}

function getFilteredStyles() {
  const baseMatches = state.myOnly
    ? []
    : filterStyles({
        family: state.family,
        platform: state.platform,
        aspect: state.aspect,
        pacing: state.pacing,
        era: state.era,
        query: state.query
      });

  const customMatches = state.myCuts.filter((cut) => {
    if (state.family !== "all" && cut.family !== state.family) return false;
    if (state.era !== "all" && cut.era !== state.era) return false;
    if (state.aspect !== "all" && cut.format.aspect !== state.aspect && cut.format.aspect !== "both") return false;
    if (state.pacing !== "all" && cut.pacing !== state.pacing) return false;
    if (state.query.trim()) {
      const hay = `${cut.id} ${cut.name} ${cut.tagline} ${cut.creators?.primary || ""}`.toLowerCase();
      if (!hay.includes(state.query.trim().toLowerCase())) return false;
    }
    return true;
  });

  let combined = state.myOnly ? customMatches : [...customMatches, ...baseMatches];
  if (state.favOnly) {
    combined = combined.filter((styleItem) => state.favs.includes(styleItem.id));
  }
  return combined;
}

function renderFilterSidebar() {
  const famContainer = byId("family-filter-list");
  const allCount = STYLES.length;
  const famRows = [
    `<span class="panel-label">Style family</span>`,
    `<button type="button" class="filter-row" data-family-filter="all" aria-current="${state.family === "all" && !state.myOnly && !state.favOnly}"><span>All styles</span><span class="filter-row-n">${allCount}</span></button>`,
    ...FAMILIES.map((family) => {
      const count = STYLES.filter((styleItem) => styleItem.family === family.id).length;
      return `<button type="button" class="filter-row" data-family-filter="${escapeHtml(family.id)}" aria-current="${state.family === family.id}"><span>${escapeHtml(family.name.split("&")[0].trim())}</span><span class="filter-row-n">${count}</span></button>`;
    })
  ];
  famContainer.innerHTML = famRows.join("");

  const platContainer = byId("platform-filter-list");
  const platforms = ["all", "YouTube", "Reels", "TikTok", "Shorts"];
  platContainer.innerHTML = [
    `<span class="panel-label">Platform</span>`,
    ...platforms.map((plat) => {
      const count = plat === "all"
        ? STYLES.length
        : STYLES.filter((styleItem) => (styleItem.platform_tags || []).includes(plat)).length;
      return `<button type="button" class="filter-row" data-platform-filter="${escapeHtml(plat)}" aria-current="${state.platform === plat}"><span>${plat === "all" ? "Every platform" : plat}</span><span class="filter-row-n">${count}</span></button>`;
    })
  ].join("");

  const paceContainer = byId("pacing-filter-list");
  const pacings = [
    { id: "all", label: "Any pace" },
    { id: "fast", label: "Fast cuts (<3s)" },
    { id: "medium", label: "Balanced (3s to 4.5s)" },
    { id: "slow", label: "Slow holds (>4.5s)" }
  ];
  paceContainer.innerHTML = [
    `<span class="panel-label">Pacing</span>`,
    ...pacings.map((pace) => {
      const count = pace.id === "all"
        ? STYLES.length
        : STYLES.filter((styleItem) => styleItem.pacing === pace.id).length;
      return `<button type="button" class="filter-row" data-pacing-filter="${pace.id}" aria-current="${state.pacing === pace.id}"><span>${pace.label}</span><span class="filter-row-n">${count}</span></button>`;
    })
  ].join("");

  byId("fav-count-num").textContent = String(state.favs.length);
  byId("fav-filter-btn").setAttribute("aria-current", String(state.favOnly));
  byId("my-cuts-count-num").textContent = String(state.myCuts.length);
  byId("my-cuts-filter-btn").setAttribute("aria-current", String(state.myOnly));
}

function renderActiveChips(totalCount) {
  const chips = [];
  if (state.family !== "all") chips.push({ key: "family", label: getFamilyName(state.family) });
  if (state.platform !== "all") chips.push({ key: "platform", label: state.platform });
  if (state.aspect !== "all") chips.push({ key: "aspect", label: state.aspect });
  if (state.pacing !== "all") chips.push({ key: "pacing", label: state.pacing });
  if (state.era !== "all") chips.push({ key: "era", label: state.era });
  if (state.favOnly) chips.push({ key: "favOnly", label: "Starred" });
  if (state.myOnly) chips.push({ key: "myOnly", label: "My cuts" });
  if (state.query.trim()) chips.push({ key: "query", label: `"${state.query.trim()}"` });

  byId("wall-status").textContent = `Showing ${totalCount} ${totalCount === 1 ? "style" : "styles"}`;
  byId("mobile-filter-count").textContent = String(totalCount);

  const chipWrap = byId("active-chips");
  if (!chips.length) {
    chipWrap.innerHTML = "";
    return;
  }
  chipWrap.innerHTML = chips
    .map((chip) => `<button type="button" class="chip" data-clear-chip="${chip.key}">${escapeHtml(chip.label)} &times;</button>`)
    .join("") + `<button type="button" class="chip" data-clear-chip="all">Clear all</button>`;
}

function renderWall() {
  const matched = getFilteredStyles();
  const isUnfiltered = state.family === "all" && state.platform === "all" && state.aspect === "all" &&
    state.pacing === "all" && state.era === "all" && !state.favOnly && !state.myOnly && !state.query.trim();

  renderFilterSidebar();
  renderActiveChips(matched.length);

  const bentoWrap = byId("lead-bento-wrap");
  if (isUnfiltered) {
    const featured = FEATURED_IDS.map((featId) => STYLES.find((item) => item.id === featId)).filter(Boolean);
    byId("lead-bento").innerHTML = featured.map((item, idx) => buildStyleCardHtml(item, idx === 0)).join("");
    bentoWrap.style.display = "block";
    byId("catalog-grid-title").textContent = state.myCuts.length ? `All ${STYLES.length} styles and ${state.myCuts.length} custom cuts` : `All ${STYLES.length} styles`;
  } else {
    bentoWrap.style.display = "none";
    byId("catalog-grid-title").textContent = matched.length ? "Matching styles" : "No matches";
  }

  const grid = byId("styles-grid");
  if (!matched.length) {
    grid.innerHTML = `<div class="panel-box" style="grid-column:1/-1;text-align:center">
      <h3 style="margin-bottom:8px">No styles match those filters</h3>
      <p style="color:var(--muted);margin-bottom:16px">Clear one filter or reset everything to see all ${STYLES.length} creator formats.</p>
      <button type="button" class="btn btn-primary" data-clear-chip="all">Reset filters</button>
    </div>`;
    return;
  }

  grid.innerHTML = matched.map((styleItem) => buildStyleCardHtml(styleItem, false)).join("");
}

function renderCreatorsView() {
  const filtered = filterCreatorsAndHistory({
    focus: state.creatorCat,
    era: "all",
    query: state.query
  });

  byId("eras-grid").innerHTML = filtered.eras.map((era) => `<button type="button" class="era-card" data-jump-era="${escapeHtml(era.id)}">
      <span class="era-years">${escapeHtml(era.years)}</span>
      <h3>${escapeHtml(era.title)}</h3>
      <p>${escapeHtml(era.vibe)}</p>
      <span class="mono" style="font-size:12px;color:var(--accent);margin-top:auto">${era.mapped_style_ids.length} styles &rarr;</span>
    </button>`).join("");

  byId("creators-grid").innerHTML = filtered.creators.map((creator) => {
    const vid = creator.featured_video || {};
    const handles = [
      creator.handles?.instagram ? `IG ${creator.handles.instagram}` : "",
      creator.handles?.tiktok ? `TT ${creator.handles.tiktok}` : "",
      creator.handles?.youtube ? `YT ${creator.handles.youtube}` : ""
    ].filter(Boolean).join(" · ");

    return `<article class="creator-card rise">
      <div class="media-frame" style="border-radius:0;border:0;border-bottom:1px solid var(--line)" data-youtube-id="${escapeHtml(vid.youtube_id || "")}" data-thumb-url="${escapeHtml(vid.thumbnail_url || "")}" data-video-title="${escapeHtml(`${creator.name} ${vid.title || ""}`)}" data-start-sec="0">
        ${vid.youtube_id ? renderThumbInner(vid.youtube_id, vid.thumbnail_url, `${creator.name} ${vid.title || ""}`, 0) : ""}
      </div>
      <div class="creator-body">
        <div class="card-top-row">
          <span class="entry-no">${escapeHtml(creator.category.toUpperCase())}</span>
          <span class="card-spec">${escapeHtml(creator.style_id)}</span>
        </div>
        <h3>${escapeHtml(creator.name)}</h3>
        <span class="creator-handles">${escapeHtml(handles)}</span>
        <p style="font-size:14px;color:var(--muted)">${escapeHtml(creator.why_study)}</p>
        <div class="card-actions" style="margin-top:auto;padding-top:8px">
          <button type="button" class="card-btn" data-open-dossier="${escapeHtml(creator.style_id)}">Inspect ${escapeHtml(creator.style_id)}</button>
          <button type="button" class="card-btn" data-remix-style="${escapeHtml(creator.style_id)}">Remix</button>
        </div>
      </div>
    </article>`;
  }).join("");
}

function populateSelects() {
  const allItems = [...state.myCuts, ...STYLES];
  const optionsHtml = allItems
    .map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.id)} · ${escapeHtml(item.name)}</option>`)
    .join("");

  const remixBase = byId("remix-base");
  const prevBase = remixBase.value || "V-01";
  remixBase.innerHTML = STYLES.map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.id)} · ${escapeHtml(item.name)}</option>`).join("");
  remixBase.value = STYLES.some((item) => item.id === prevBase) ? prevBase : "V-01";

  const remixBlend = byId("remix-blend");
  const prevBlend = remixBlend.value || "";
  remixBlend.innerHTML = `<option value="">None (single style)</option>` +
    STYLES.map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.id)} · ${escapeHtml(item.name)}</option>`).join("");
  remixBlend.value = prevBlend;

  const planStyle = byId("plan-style");
  const prevPlan = planStyle.value || "V-01";
  planStyle.innerHTML = optionsHtml;
  planStyle.value = resolveAnyStyle(prevPlan) ? prevPlan : "V-01";

  const cmpSelectIds = ["cmp-select-1", "cmp-select-2", "cmp-select-3", "cmp-select-4"];
  cmpSelectIds.forEach((selectId, idx) => {
    const selectEl = byId(selectId);
    const blankOpt = idx >= 2 ? `<option value="">None</option>` : "";
    selectEl.innerHTML = blankOpt + optionsHtml;
    const chosenId = state.compareIds[idx] || "";
    selectEl.value = chosenId && resolveAnyStyle(chosenId) ? chosenId : (idx < 2 ? STYLES[idx].id : "");
  });
}

function readRemixConfig() {
  return {
    base_id: byId("remix-base").value || "V-01",
    blend_with_id: byId("remix-blend").value || undefined,
    blend_weight: Number(byId("remix-weight").value),
    name: byId("remix-name").value.trim() || undefined,
    aspect: byId("remix-aspect").value,
    fps: Number(byId("remix-fps").value),
    ideal_runtime: Number(byId("remix-runtime").value) || undefined,
    avg_shot_length_sec: Number(byId("remix-asl").value),
    silence_trim_ms: Number(byId("remix-silence").value),
    target_lufs: Number(byId("remix-lufs").value),
    music_mode: byId("remix-music").value,
    caption_mode: byId("remix-captions").value,
    creator_note: byId("remix-note").value.trim() || undefined
  };
}

function loadRemixDefaults(styleId) {
  const existing = resolveAnyStyle(styleId) || STYLES[0];
  if (existing.is_custom && existing.base_style_id) {
    state.editingCustomId = existing.id;
    byId("remix-base").value = existing.base_style_id;
    byId("remix-blend").value = existing.remixed_from_blend?.id || "";
    byId("remix-weight").value = existing.remixed_from_blend?.weight_pct ?? 50;
    byId("remix-name").value = existing.name;
    byId("remix-note").value = existing.custom_creator_note || "";
  } else {
    state.editingCustomId = null;
    byId("remix-base").value = existing.id;
    byId("remix-blend").value = "";
    byId("remix-weight").value = 50;
    byId("remix-name").value = "";
    byId("remix-note").value = "";
  }
  byId("remix-aspect").value = existing.format.aspect;
  byId("remix-fps").value = String(existing.format.fps || 30);
  byId("remix-asl").value = String(existing.cut_rules.avg_shot_length_sec);
  byId("remix-silence").value = String(existing.cut_rules.silence_trim_ms);
  byId("remix-lufs").value = String(existing.audio_rules.target_lufs);
  byId("remix-runtime").value = String(existing.format.runtime_sec.ideal);
  byId("remix-music").value = "default";
  byId("remix-captions").value = "default";
  renderRemixPreview();
}

function renderRemixPreview() {
  const cfg = readRemixConfig();
  byId("remix-weight-label").textContent = `${cfg.blend_weight}%`;
  byId("remix-asl-label").textContent = `${cfg.avg_shot_length_sec.toFixed(1)}s`;
  byId("remix-silence-label").textContent = `${cfg.silence_trim_ms}ms`;
  byId("remix-lufs-label").textContent = `${cfg.target_lufs.toFixed(1)} LUFS`;

  const baseStyle = STYLES.find((item) => item.id === cfg.base_id) || STYLES[0];
  const remixed = remixStyle(baseStyle, cfg);

  byId("transform-before").innerHTML = `
    <span class="transform-badge">ORIGINAL · ${escapeHtml(baseStyle.id)}</span>
    <h3 style="font-size:20px">${escapeHtml(baseStyle.name)}</h3>
    <div class="transform-stats">
      <div class="t-stat"><span class="t-stat-k">Avg shot</span><strong class="t-stat-v">${baseStyle.cut_rules.avg_shot_length_sec}s</strong></div>
      <div class="t-stat"><span class="t-stat-k">Silence trim</span><strong class="t-stat-v">${baseStyle.cut_rules.silence_trim_ms}ms</strong></div>
      <div class="t-stat"><span class="t-stat-k">Loudness</span><strong class="t-stat-v">${baseStyle.audio_rules.target_lufs} LUFS</strong></div>
      <div class="t-stat"><span class="t-stat-k">Format</span><strong class="t-stat-v">${escapeHtml(baseStyle.format.aspect)} · ${baseStyle.format.fps}fps</strong></div>
    </div>`;

  byId("transform-after").innerHTML = `
    <span class="transform-badge">YOUR REMIX</span>
    <h3 style="font-size:20px">${escapeHtml(remixed.name)}</h3>
    <div class="transform-stats">
      <div class="t-stat"><span class="t-stat-k">Avg shot</span><strong class="t-stat-v">${remixed.cut_rules.avg_shot_length_sec}s</strong></div>
      <div class="t-stat"><span class="t-stat-k">Silence trim</span><strong class="t-stat-v">${remixed.cut_rules.silence_trim_ms}ms</strong></div>
      <div class="t-stat"><span class="t-stat-k">Loudness</span><strong class="t-stat-v">${remixed.audio_rules.target_lufs} LUFS</strong></div>
      <div class="t-stat"><span class="t-stat-k">Format</span><strong class="t-stat-v">${escapeHtml(remixed.format.aspect)} · ${remixed.format.fps}fps</strong></div>
    </div>`;

  renderMyCutsShelf();
}

function renderMyCutsShelf() {
  const shelf = byId("my-cuts-shelf");
  if (!state.myCuts.length) {
    shelf.innerHTML = `<p style="font-size:14px;color:var(--muted)">No saved cuts yet. Dial in your settings and press Save cut.</p>`;
    return;
  }
  shelf.innerHTML = state.myCuts.map((cut) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)">
    <div style="min-width:0">
      <strong style="font-size:14px">${escapeHtml(cut.id)} · ${escapeHtml(cut.name)}</strong>
      <div class="mono" style="font-size:12px;color:var(--muted)">${cut.cut_rules.avg_shot_length_sec}s ASL · ${escapeHtml(cut.format.aspect)} · ${cut.audio_rules.target_lufs} LUFS</div>
    </div>
    <div style="display:flex;gap:8px">
      <button type="button" class="btn btn-sm" data-edit-cut="${escapeHtml(cut.id)}">Edit</button>
      <button type="button" class="btn btn-sm btn-danger" data-delete-cut="${escapeHtml(cut.id)}">Delete</button>
    </div>
  </div>`).join("");
}

function renderPlanView() {
  const styleId = byId("plan-style").value || "V-01";
  const selected = resolveAnyStyle(styleId) || STYLES[0];
  const durationSec = Number(byId("plan-duration").value) || selected.format.runtime_sec.ideal;
  const topic = byId("plan-topic").value.trim() || "Untitled Vlog";
  const toolTarget = byId("plan-tool").value;
  const transcriptText = byId("plan-notes").value;

  const hasTranscript = transcriptText.trim().length > 0;
  byId("jstep-2").classList.toggle("done", hasTranscript);
  byId("jstep-3").classList.add("done");
  byId("journey-progress-line").setAttribute("x2", hasTranscript ? "640" : "400");

  const plan = buildScaledPlan(selected, {
    topic,
    target_duration_seconds: durationSec,
    notes: transcriptText,
    tool_target: toolTarget
  });

  if (hasTranscript) {
    const cutlist = parseTranscriptToCutlist(selected, transcriptText, durationSec);
    byId("plan-output").textContent = JSON.stringify(cutlist, null, 2);
  } else {
    byId("plan-output").textContent = plan.edit_template;
  }

  const dlWrap = byId("plan-downloads");
  if (selected.is_custom) {
    dlWrap.innerHTML = `
      <button type="button" class="btn btn-sm" data-dl-custom="prompt">Download prompt .txt</button>
      <button type="button" class="btn btn-sm" data-dl-custom="fcpxml">Download .fcpxml</button>
      <button type="button" class="btn btn-sm" data-dl-custom="ass">Download .ass</button>
      <button type="button" class="btn btn-sm" data-dl-custom="edl">Download .edl</button>
      <button type="button" class="btn btn-sm" data-dl-custom="sh">Download .sh</button>`;
  } else {
    dlWrap.innerHTML = `
      <a class="btn btn-sm" href="/fcpxml/${selected.id}.fcpxml?duration=${durationSec}" download="${selected.id}.fcpxml">FCPXML Markers</a>
      <a class="btn btn-sm" href="/captions/${selected.id}.ass?duration=${durationSec}" download="${selected.id}.ass">.ASS Captions</a>
      <a class="btn btn-sm" href="/edl/${selected.id}.edl?duration=${durationSec}" download="${selected.id}.edl">CMX 3600 EDL</a>
      <a class="btn btn-sm" href="/scripts/${selected.id}.sh" download="${selected.id}.sh">FFmpeg .sh</a>
      <a class="btn btn-sm" href="/skills/${selected.id}.md" download="${selected.id}-SKILL.md">SKILL.md</a>`;
  }
}

function downloadLocalFile(filename, content, mimeType = "text/plain") {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function renderCompareView() {
  const selectedIds = ["cmp-select-1", "cmp-select-2", "cmp-select-3", "cmp-select-4"]
    .map((id) => byId(id).value)
    .filter(Boolean);
  const chosenStyles = selectedIds.map((itemId) => resolveAnyStyle(itemId)).filter(Boolean);
  if (chosenStyles.length < 2) {
    byId("compare-grid").innerHTML = `<p style="color:var(--muted)">Pick at least 2 styles above to compare.</p>`;
    return;
  }
  const summary = compareStyles(chosenStyles);
  byId("compare-grid").innerHTML = summary.styles.map((col) => {
    const swatches = col.color_palette.map((sw) => `<span class="swatch-dot" style="background:${escapeHtml(sw.hex)}" title="${escapeHtml(sw.hex)}"></span>`).join("");
    const isFastest = col.id === summary.fastest_cut;
    const isBestAi = col.id === summary.easiest_ai;
    return `<div class="compare-col">
      <div>
        <span class="entry-no">${escapeHtml(col.id)}${isFastest ? " · Fastest" : ""}${isBestAi ? " · Top AI" : ""}</span>
        <h3 style="margin-top:4px">${escapeHtml(col.name)}</h3>
        <p style="font-size:14px;color:var(--muted)">${escapeHtml(col.creator)}</p>
      </div>
      <div class="mix-bar" title="A-roll ${col.a_roll_pct}% / B-roll ${col.b_roll_pct}% / Graphics ${col.screen_or_graphic_pct}%">
        <span class="mix-a" style="width:${col.a_roll_pct}%"></span>
        <span class="mix-b" style="width:${col.b_roll_pct}%"></span>
        <span class="mix-g" style="width:${col.screen_or_graphic_pct}%"></span>
      </div>
      <div class="cmp-row"><span>Aspect</span><strong>${escapeHtml(col.aspect)}</strong></div>
      <div class="cmp-row"><span>Ideal length</span><strong>${escapeHtml(col.ideal_duration)}</strong></div>
      <div class="cmp-row"><span>Avg shot</span><strong>${col.avg_shot_length_sec}s</strong></div>
      <div class="cmp-row"><span>Cuts/min</span><strong>${col.cuts_per_min}</strong></div>
      <div class="cmp-row"><span>Silence trim</span><strong>${col.silence_trim_ms}ms</strong></div>
      <div class="cmp-row"><span>Loudness</span><strong>${col.target_lufs} LUFS</strong></div>
      <div class="cmp-row"><span>AI score</span><strong>${col.ai_score}/10</strong></div>
      <div class="swatch-dots" style="margin-top:4px">${swatches}</div>
      <button type="button" class="btn btn-sm" style="margin-top:8px" data-open-dossier="${escapeHtml(col.id)}">Inspect</button>
    </div>`;
  }).join("");
}

function renderMcpView() {
  const toolNames = [
    ["list_vlog_styles", `Filter ${STYLES.length} styles by family, platform, pacing, creator, or keyword`],
    ["get_vlog_style", "Fetch complete style spec, verified YouTube video, color hexes, and LUT"],
    ["recommend_vlog_style", "Rank top 5 styles from goal, duration, aspect, and gear"],
    ["get_edit_template", "Return copyable prompt tailored to CapCut, Palmier, Resolve, or FFmpeg"],
    ["generate_vlog_plan", "Scale beats and shoot checklist to any target runtime"],
    ["remix_vlog_style", "Blend two styles with custom weight (0 to 100%)"],
    ["compare_vlog_styles", "Side-by-side metrics for 2 to 5 styles"],
    ["list_creators_and_history", `Browse 6 eras and ${CREATOR_DIRECTORY.length} verified YouTube and Reels creators`],
    ["export_vlog_asset", "Export markdown, SKILL.md, FCPXML, .ass, EDL, or synced FFmpeg .sh"],
    ["parse_transcript_to_cutlist", "Parse SRT, VTT, or plain lines into beat-mapped cut intervals"],
    ["export_nle_package", "Generate ready-to-import NLE marker and caption packages"],
    ["audit_edit_against_style", "QC-grade actual ASL, LUFS, duration, and captions against spec"]
  ];
  byId("mcp-tools-list").innerHTML = toolNames
    .map(([toolName, desc]) => `<li><code style="color:var(--accent)">${toolName}</code>: ${desc}</li>`)
    .join("");
}

function stopMetronome() {
  if (state.metronomeTimer) {
    clearInterval(state.metronomeTimer);
    state.metronomeTimer = null;
  }
  const btn = byId("metronome-btn");
  if (btn) {
    btn.setAttribute("aria-pressed", "false");
    btn.textContent = "Hear the pace";
  }
}

function toggleMetronome(aslSec) {
  if (state.metronomeTimer) {
    stopMetronome();
    return;
  }
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    showToast("Web Audio unavailable in this browser");
    return;
  }
  if (!state.audioCtx) state.audioCtx = new AudioContextClass();
  const intervalMs = Math.max(400, Math.round(aslSec * 1000));
  const playTick = () => {
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.08, state.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, state.audioCtx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    osc.start();
    osc.stop(state.audioCtx.currentTime + 0.07);
  };
  playTick();
  state.metronomeTimer = setInterval(playTick, intervalMs);
  const btn = byId("metronome-btn");
  btn.setAttribute("aria-pressed", "true");
  btn.textContent = `Stop (${aslSec}s)`;
}

function animateCount(element, targetVal, decimals = 0, suffix = "") {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    element.textContent = `${targetVal.toFixed(decimals)}${suffix}`;
    return;
  }
  const startMs = performance.now();
  const durationMs = 650;
  const tick = (now) => {
    const progress = Math.min(1, (now - startMs) / durationMs);
    const eased = 1 - Math.pow(2, -10 * progress);
    element.textContent = `${(targetVal * eased).toFixed(decimals)}${suffix}`;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function openDossier(styleId) {
  const styleItem = resolveAnyStyle(styleId);
  if (!styleItem) return;
  state.activeStyleId = styleItem.id;
  state.activeDtab = "beats";
  state.useAltVideo = false;
  state.lastFocusedBeforeModal = document.activeElement;

  const dialog = byId("dossier-modal");
  byId("dossier-id").textContent = styleItem.id.startsWith("MY-") ? `${styleItem.id} · Custom cut` : `No. ${styleItem.id.slice(2)} · ${getFamilyName(styleItem.family)}`;
  byId("dossier-title").textContent = styleItem.name;

  const refVideo = styleItem.reference_video || {};
  const player = byId("theater-player");
  player.classList.toggle("vertical-mode", styleItem.format.aspect === "9:16");
  player.innerHTML = `<img id="theater-thumb" src="${escapeHtml(refVideo.thumbnail_url || "")}" alt="${escapeHtml(refVideo.title || styleItem.name)}" />
    <div class="safe-zone-overlay" id="safe-zone-overlay" aria-hidden="true">
      <div class="sz-top">TOP 12% UI ZONE</div>
      <div class="sz-right"></div>
      <div class="sz-bottom">BOTTOM 26% CAPTIONS / UI</div>
    </div>`;

  byId("safe-zone-btn").setAttribute("aria-pressed", "false");
  byId("theater-yt-link").href = refVideo.url || styleItem.creators?.youtube_url || "#";
  byId("theater-alt-btn").hidden = !styleItem.secondary_video;
  byId("dossier-study-note").textContent = refVideo.study_note || styleItem.tagline;

  byId("dossier-swatches").innerHTML = (styleItem.color_palette || [])
    .map((sw) => `<button type="button" class="swatch-btn" data-copy-hex="${escapeHtml(sw.hex)}">
      <span class="swatch-chip" style="background:${escapeHtml(sw.hex)}"></span>
      <span><strong>${escapeHtml(sw.name)}</strong><br/><span class="mono" style="font-size:12px;color:var(--muted)">${escapeHtml(sw.hex)}</span></span>
    </button>`)
    .join("");

  const reelList = styleItem.reel_creators || [];
  byId("dossier-reels-wrap").innerHTML = reelList.length
    ? `<span class="panel-label" style="margin-left:0">Real creators to study</span><div class="chip-row">${reelList.map((rc) => `<span class="chip">${escapeHtml(rc.name)} ${escapeHtml(rc.handle)}</span>`).join("")}</div>`
    : "";

  byId("dossier-metrics").innerHTML = `
    <div class="metric-tile"><span>Avg shot</span><strong id="m-asl"></strong></div>
    <div class="metric-tile"><span>Cuts/min</span><strong id="m-cpm"></strong></div>
    <div class="metric-tile"><span>Loudness</span><strong id="m-lufs"></strong></div>
    <div class="metric-tile"><span>AI score</span><strong id="m-ai"></strong></div>`;
  animateCount(byId("m-asl"), styleItem.cut_rules.avg_shot_length_sec, 1, "s");
  animateCount(byId("m-cpm"), styleItem.cut_rules.cuts_per_min, 0, "");
  animateCount(byId("m-lufs"), styleItem.audio_rules.target_lufs, 1, "");
  animateCount(byId("m-ai"), styleItem.ai_editability.score, 0, "/10");

  renderDossierTab(styleItem);
  document.documentElement.dataset.preview = "open";
  dialog.showModal();
  byId("modal-close-btn").focus();
}

function closeDossier() {
  stopMetronome();
  const dialog = byId("dossier-modal");
  if (dialog.open) dialog.close();
  delete document.documentElement.dataset.preview;
  byId("theater-player").innerHTML = "";
  if (state.lastFocusedBeforeModal && typeof state.lastFocusedBeforeModal.focus === "function") {
    state.lastFocusedBeforeModal.focus();
  }
}

function renderDossierTab(styleItem) {
  const tabs = document.querySelectorAll(".dtab[data-dtab]");
  for (const tabBtn of tabs) {
    tabBtn.setAttribute("aria-selected", String(tabBtn.dataset.dtab === state.activeDtab));
  }
  const container = byId("dossier-tab-content");

  if (state.activeDtab === "beats") {
    container.innerHTML = `<ol style="margin:0;padding-left:20px;display:grid;gap:12px">${styleItem.beats.map((beat) => `<li>
      <strong>${escapeHtml(beat.label)}</strong> <span class="mono" style="color:var(--accent);font-size:12px">${beat.pct_start}% to ${beat.pct_end}%</span>
      <p style="font-size:14px;color:var(--muted);margin-top:4px">${escapeHtml(beat.goal)} Cut: ${escapeHtml(beat.cut_rule)}</p>
    </li>`).join("")}</ol>`;
  } else if (state.activeDtab === "recipe") {
    const lut = styleItem.lut_recipe || {};
    const searchQuery = encodeURIComponent((styleItem.music_brief?.search_keywords || [])[0] || "cinematic vlog");
    container.innerHTML = `<div style="display:grid;gap:16px;font-size:14px">
      <div class="panel-box" style="padding:16px">
        <h4 style="margin-bottom:8px">Gear and camera</h4>
        <p style="color:var(--muted)">Phone: ${escapeHtml(styleItem.gear_matrix.phone_setup)}</p>
        <p style="color:var(--muted);margin-top:4px">Pro: ${escapeHtml(styleItem.gear_matrix.pro_setup)}</p>
        <p style="color:var(--muted);margin-top:4px">Lens feel: ${escapeHtml(styleItem.shot_recipe.lens_feel || "Wide handheld")}</p>
        <p style="color:var(--muted);margin-top:4px">Shutter: ${escapeHtml(styleItem.gear_matrix.shutter_rule || "180 degree rule")}</p>
        <p style="color:var(--muted);margin-top:4px">Lighting: ${escapeHtml(styleItem.gear_matrix.lighting_rule || "Natural daylight")}</p>
      </div>
      <div class="panel-box" style="padding:16px">
        <h4 style="margin-bottom:8px">Color LUT recipe</h4>
        <p class="mono" style="color:var(--accent)">${escapeHtml(lut.reference_lut || "")}</p>
        <p style="color:var(--muted);margin-top:4px">Profile ${escapeHtml(lut.camera_profile || "")} · Temp ${escapeHtml(lut.temp_shift || "0K")} · Contrast ${escapeHtml(lut.contrast || "0")} · Grain ${lut.grain_pct ?? 0}%</p>
      </div>
      <div class="panel-box" style="padding:16px">
        <h4 style="margin-bottom:8px">Music and SFX</h4>
        <p style="color:var(--muted)">BPM ${escapeHtml(styleItem.music_brief.bpm_range)} · ${escapeHtml((styleItem.music_brief.genres || []).join(", "))}</p>
        <p style="color:var(--muted);margin-top:4px">${escapeHtml(styleItem.audio_rules.sound_notes)}</p>
        <div class="chip-row" style="margin-top:12px">
          <a class="btn btn-sm" href="https://www.epidemicsound.com/music/search/?term=${searchQuery}" target="_blank" rel="noopener">Epidemic Sound</a>
          <a class="btn btn-sm" href="https://artlist.io/royalty-free-music/search?terms=${searchQuery}" target="_blank" rel="noopener">Artlist</a>
        </div>
      </div>
      <div class="panel-box" style="padding:16px">
        <h4 style="margin-bottom:8px">AI vs human edit split</h4>
        <p style="color:var(--muted)">AI handles: ${escapeHtml((styleItem.ai_editability.ai_handles || []).join("; "))}</p>
        <p style="color:var(--muted);margin-top:4px">Human handles: ${escapeHtml((styleItem.ai_editability.human_handles || []).join("; "))}</p>
      </div>
    </div>`;
  } else if (state.activeDtab === "prompt") {
    const promptText = renderEditTemplatePrompt(styleItem);
    container.innerHTML = `<button type="button" class="btn btn-sm btn-primary" id="copy-modal-prompt-btn" style="margin-bottom:12px">Copy AI edit prompt</button>
      <pre class="code-block">${escapeHtml(promptText)}</pre>`;
    byId("copy-modal-prompt-btn").addEventListener("click", (evt) => copyText(promptText, "AI edit prompt", evt.currentTarget));
  } else if (state.activeDtab === "exports") {
    const localNote = styleItem.nle_workflow?.capcut || "";
    const linksHtml = styleItem.is_custom
      ? `<p style="font-size:14px;color:var(--muted);margin-bottom:12px">Custom cut generated locally in browser.</p>
         <div class="chip-row">
           <button type="button" class="btn btn-sm" data-modal-dl="fcpxml">FCPXML</button>
           <button type="button" class="btn btn-sm" data-modal-dl="ass">.ASS Captions</button>
           <button type="button" class="btn btn-sm" data-modal-dl="edl">EDL</button>
           <button type="button" class="btn btn-sm" data-modal-dl="sh">FFmpeg .sh</button>
         </div>`
      : `<div class="chip-row" style="margin-bottom:16px">
           <a class="btn btn-sm" href="/styles/${styleItem.id}">Web page</a>
           <a class="btn btn-sm" href="/fcpxml/${styleItem.id}.fcpxml" download="${styleItem.id}.fcpxml">FCPXML</a>
           <a class="btn btn-sm" href="/captions/${styleItem.id}.ass" download="${styleItem.id}.ass">.ASS Captions</a>
           <a class="btn btn-sm" href="/edl/${styleItem.id}.edl" download="${styleItem.id}.edl">CMX EDL</a>
           <a class="btn btn-sm" href="/scripts/${styleItem.id}.sh" download="${styleItem.id}.sh">FFmpeg .sh</a>
           <a class="btn btn-sm" href="/skills/${styleItem.id}.md" download="${styleItem.id}-SKILL.md">SKILL.md</a>
           <a class="btn btn-sm" href="/styles/${styleItem.id}.json" target="_blank" rel="noopener">Raw JSON</a>
         </div>`;
    container.innerHTML = `${linksHtml}<pre class="code-block">${escapeHtml(renderCapcutPalmierGuide(styleItem))}\n\nCapCut tip: ${escapeHtml(localNote)}</pre>`;
  } else if (state.activeDtab === "shoot") {
    container.innerHTML = `<h4 style="margin-bottom:8px">Pre-shoot checklist</h4>
      <ul style="margin:0 0 16px;padding-left:20px;display:grid;gap:8px;font-size:14px">${styleItem.preshoot_checklist.map((item) => `<li><label style="display:flex;gap:8px;align-items:start"><input type="checkbox" style="margin-top:4px;accent-color:var(--accent)" /><span>${escapeHtml(item)}</span></label></li>`).join("")}</ul>
      <h4 style="margin-bottom:8px">Avoid</h4>
      <ul style="margin:0;padding-left:20px;display:grid;gap:8px;font-size:14px;color:var(--muted)">${styleItem.avoid.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }
}

function switchView(viewName) {
  state.view = viewName;
  const shell = byId("app-shell");
  const showPanel = viewName === "wall" || viewName === "creators";
  shell.classList.toggle("panel-hidden", !showPanel);

  for (const section of document.querySelectorAll(".view-section")) {
    section.classList.toggle("active", section.id === `view-${viewName}`);
  }
  for (const railBtn of document.querySelectorAll(".rail-link[data-view]")) {
    railBtn.setAttribute("aria-current", railBtn.dataset.view === viewName ? "page" : "false");
  }

  if (viewName === "wall") renderWall();
  if (viewName === "creators") renderCreatorsView();
  if (viewName === "remix") renderRemixPreview();
  if (viewName === "plan") renderPlanView();
  if (viewName === "compare") renderCompareView();
  if (viewName === "mcp") renderMcpView();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function clearFilter(chipKey) {
  if (chipKey === "all") {
    state.family = "all";
    state.platform = "all";
    state.aspect = "all";
    state.pacing = "all";
    state.era = "all";
    state.favOnly = false;
    state.myOnly = false;
    state.query = "";
    byId("search-input").value = "";
    for (const aspectBtn of document.querySelectorAll("[data-aspect-btn]")) {
      aspectBtn.setAttribute("aria-pressed", String(aspectBtn.dataset.aspectBtn === "all"));
    }
  } else if (chipKey === "favOnly") state.favOnly = false;
  else if (chipKey === "myOnly") state.myOnly = false;
  else if (chipKey === "query") {
    state.query = "";
    byId("search-input").value = "";
  } else if (chipKey in state) {
    state[chipKey] = "all";
  }
  renderWall();
}

function initEventListeners() {
  document.addEventListener("click", (evt) => {
    const target = evt.target;

    const inlinePlay = target.closest("[data-inline-play]");
    if (inlinePlay) {
      const frame = inlinePlay.closest(".media-frame");
      if (frame) playInsideFrame(frame, inlinePlay.dataset.inlinePlay, inlinePlay.dataset.startSec);
      return;
    }

    const viewBtn = target.closest("[data-view]");
    if (viewBtn) {
      switchView(viewBtn.dataset.view);
      return;
    }

    const viewLink = target.closest("[data-view-link]");
    if (viewLink) {
      evt.preventDefault();
      switchView(viewLink.dataset.viewLink);
      return;
    }

    const aspectBtn = target.closest("[data-aspect-btn]");
    if (aspectBtn) {
      state.aspect = aspectBtn.dataset.aspectBtn;
      for (const btn of document.querySelectorAll("[data-aspect-btn]")) {
        btn.setAttribute("aria-pressed", String(btn === aspectBtn));
      }
      renderWall();
      return;
    }

    const famBtn = target.closest("[data-family-filter]");
    if (famBtn) {
      state.family = famBtn.dataset.familyFilter;
      state.myOnly = false;
      state.favOnly = false;
      if (state.view !== "wall") switchView("wall");
      else renderWall();
      return;
    }

    const platBtn = target.closest("[data-platform-filter]");
    if (platBtn) {
      state.platform = platBtn.dataset.platformFilter;
      if (state.view !== "wall") switchView("wall");
      else renderWall();
      return;
    }

    const paceBtn = target.closest("[data-pacing-filter]");
    if (paceBtn) {
      state.pacing = paceBtn.dataset.pacingFilter;
      if (state.view !== "wall") switchView("wall");
      else renderWall();
      return;
    }

    const chipClear = target.closest("[data-clear-chip]");
    if (chipClear) {
      clearFilter(chipClear.dataset.clearChip);
      return;
    }

    const openBtn = target.closest("[data-open-dossier]");
    if (openBtn) {
      openDossier(openBtn.dataset.openDossier);
      return;
    }

    const remixBtn = target.closest("[data-remix-style]");
    if (remixBtn) {
      loadRemixDefaults(remixBtn.dataset.remixStyle);
      switchView("remix");
      return;
    }

    const favBtn = target.closest("[data-fav-toggle]");
    if (favBtn) {
      const styleId = favBtn.dataset.favToggle;
      if (state.favs.includes(styleId)) {
        state.favs = state.favs.filter((item) => item !== styleId);
      } else {
        state.favs.push(styleId);
      }
      saveJson(STORAGE_FAVS, state.favs);
      renderWall();
      return;
    }

    const eraCard = target.closest("[data-jump-era]");
    if (eraCard) {
      state.era = eraCard.dataset.jumpEra;
      switchView("wall");
      return;
    }

    const catTab = target.closest("[data-creator-cat]");
    if (catTab) {
      state.creatorCat = catTab.dataset.creatorCat;
      for (const tabBtn of document.querySelectorAll("[data-creator-cat]")) {
        tabBtn.setAttribute("aria-selected", String(tabBtn === catTab));
      }
      renderCreatorsView();
      return;
    }

    const dtabBtn = target.closest(".dtab[data-dtab]");
    if (dtabBtn && state.activeStyleId) {
      state.activeDtab = dtabBtn.dataset.dtab;
      const active = resolveAnyStyle(state.activeStyleId);
      if (active) renderDossierTab(active);
      return;
    }

    const hexBtn = target.closest("[data-copy-hex]");
    if (hexBtn) {
      copyText(hexBtn.dataset.copyHex, hexBtn.dataset.copyHex, hexBtn);
      return;
    }

    const editCutBtn = target.closest("[data-edit-cut]");
    if (editCutBtn) {
      loadRemixDefaults(editCutBtn.dataset.editCut);
      showToast(`Editing ${editCutBtn.dataset.editCut}`);
      return;
    }

    const delCutBtn = target.closest("[data-delete-cut]");
    if (delCutBtn) {
      const cutId = delCutBtn.dataset.deleteCut;
      state.myCuts = state.myCuts.filter((cut) => cut.id !== cutId);
      state.favs = state.favs.filter((item) => item !== cutId);
      state.compareIds = state.compareIds.filter((item) => item !== cutId);
      saveJson(STORAGE_MY_CUTS, state.myCuts);
      saveJson(STORAGE_FAVS, state.favs);
      populateSelects();
      renderRemixPreview();
      renderFilterSidebar();
      showToast(`Deleted ${cutId}`);
      return;
    }

    const customDlBtn = target.closest("[data-dl-custom], [data-modal-dl]");
    if (customDlBtn) {
      const format = customDlBtn.dataset.dlCustom || customDlBtn.dataset.modalDl;
      const selected = customDlBtn.dataset.modalDl
        ? resolveAnyStyle(state.activeStyleId)
        : resolveAnyStyle(byId("plan-style").value);
      if (!selected) return;
      if (format === "prompt") downloadLocalFile(`${selected.id}-prompt.txt`, renderEditTemplatePrompt(selected));
      if (format === "fcpxml") downloadLocalFile(`${selected.id}.fcpxml`, renderFcpxml(selected), "application/xml");
      if (format === "ass") downloadLocalFile(`${selected.id}.ass`, renderAssCaptions(selected));
      if (format === "edl") downloadLocalFile(`${selected.id}.edl`, renderCmxEdl(selected));
      if (format === "sh") downloadLocalFile(`${selected.id}.sh`, renderFfmpegScript(selected));
      showToast(`Downloaded ${selected.id} ${format}`);
    }
  });

  document.addEventListener("change", (evt) => {
    const cmpBox = evt.target.closest("[data-cmp-toggle]");
    if (cmpBox) {
      const styleId = cmpBox.dataset.cmpToggle;
      if (cmpBox.checked) {
        if (!state.compareIds.includes(styleId)) {
          if (state.compareIds.length >= 4) state.compareIds.shift();
          state.compareIds.push(styleId);
        }
      } else {
        state.compareIds = state.compareIds.filter((item) => item !== styleId);
      }
      populateSelects();
      if (state.view === "compare") renderCompareView();
      showToast(`Compare queue: ${state.compareIds.join(", ") || "empty"}`);
    }
  });

  byId("search-input").addEventListener("input", (evt) => {
    state.query = evt.target.value;
    if (state.view === "creators") renderCreatorsView();
    else renderWall();
  });

  byId("stop-videos-btn").addEventListener("click", stopInlineVideos);
  byId("header-remix-btn").addEventListener("click", () => {
    loadRemixDefaults(state.activeStyleId || "V-01");
    switchView("remix");
  });
  byId("hero-browse-btn").addEventListener("click", () => byId("catalog-grid-title").scrollIntoView({ behavior: "smooth" }));
  byId("hero-reels-btn").addEventListener("click", () => {
    state.platform = "Reels";
    renderWall();
    byId("catalog-grid-title").scrollIntoView({ behavior: "smooth" });
  });

  byId("fav-filter-btn").addEventListener("click", () => {
    state.favOnly = !state.favOnly;
    if (state.view !== "wall") switchView("wall");
    else renderWall();
  });

  byId("my-cuts-filter-btn").addEventListener("click", () => {
    state.myOnly = !state.myOnly;
    if (state.view !== "wall") switchView("wall");
    else renderWall();
  });

  // Modal controls
  byId("modal-close-btn").addEventListener("click", closeDossier);
  byId("dossier-modal").addEventListener("click", (evt) => {
    if (evt.target === byId("dossier-modal")) closeDossier();
  });
  byId("dossier-modal").addEventListener("cancel", () => {
    stopMetronome();
    delete document.documentElement.dataset.preview;
  });
  byId("modal-remix-btn").addEventListener("click", () => {
    const chosenId = state.activeStyleId;
    closeDossier();
    loadRemixDefaults(chosenId || "V-01");
    switchView("remix");
  });
  byId("theater-play-btn").addEventListener("click", () => {
    const active = resolveAnyStyle(state.activeStyleId);
    if (!active) return;
    const vid = state.useAltVideo && active.secondary_video ? active.secondary_video : active.reference_video;
    if (vid?.youtube_id) {
      playInsideFrame(byId("theater-player"), vid.youtube_id, vid.highlight_start_sec || 0);
    }
  });
  byId("theater-alt-btn").addEventListener("click", () => {
    const active = resolveAnyStyle(state.activeStyleId);
    if (!active?.secondary_video) return;
    state.useAltVideo = !state.useAltVideo;
    const vid = state.useAltVideo ? active.secondary_video : active.reference_video;
    byId("theater-alt-btn").textContent = state.useAltVideo ? "Primary video" : "Alt video";
    byId("theater-yt-link").href = vid.url || "#";
    playInsideFrame(byId("theater-player"), vid.youtube_id, vid.highlight_start_sec || 0);
  });
  byId("safe-zone-btn").addEventListener("click", (evt) => {
    const overlay = byId("safe-zone-overlay");
    if (!overlay) {
      showToast("Pause or re-open style to view safe zones over the frame");
      return;
    }
    const isNowOn = overlay.classList.toggle("visible");
    evt.currentTarget.setAttribute("aria-pressed", String(isNowOn));
  });
  byId("metronome-btn").addEventListener("click", () => {
    const active = resolveAnyStyle(state.activeStyleId);
    if (active) toggleMetronome(active.cut_rules.avg_shot_length_sec);
  });

  // Remix listeners
  const remixForm = byId("remix-form");
  const applyLiveBlendToSliders = () => {
    const baseStyle = STYLES.find((item) => item.id === byId("remix-base").value) || STYLES[0];
    const blendId = byId("remix-blend").value || undefined;
    const weightPct = Number(byId("remix-weight").value);
    const blended = remixStyle(baseStyle, { blend_with_id: blendId, blend_weight: weightPct });
    byId("remix-asl").value = String(blended.cut_rules.avg_shot_length_sec);
    byId("remix-silence").value = String(blended.cut_rules.silence_trim_ms);
    byId("remix-lufs").value = String(blended.audio_rules.target_lufs);
  };
  byId("remix-base").addEventListener("change", () => {
    applyLiveBlendToSliders();
    renderRemixPreview();
  });
  byId("remix-blend").addEventListener("change", () => {
    applyLiveBlendToSliders();
    renderRemixPreview();
  });
  byId("remix-weight").addEventListener("input", () => {
    applyLiveBlendToSliders();
    renderRemixPreview();
  });
  remixForm.addEventListener("input", renderRemixPreview);
  remixForm.addEventListener("change", renderRemixPreview);

  byId("transform-range").addEventListener("input", (evt) => {
    byId("transform-stage").style.setProperty("--pos", `${evt.target.value}%`);
  });

  byId("save-remix-btn").addEventListener("click", (evt) => {
    const cfg = readRemixConfig();
    const baseStyle = STYLES.find((item) => item.id === cfg.base_id) || STYLES[0];
    const cutId = state.editingCustomId || nextCustomCutId();
    const saved = remixStyle(baseStyle, { ...cfg, id: cutId, name: cfg.name || `${baseStyle.name} Cut` });
    const existingIdx = state.myCuts.findIndex((item) => item.id === cutId);
    if (existingIdx >= 0) state.myCuts[existingIdx] = saved;
    else state.myCuts.unshift(saved);
    state.editingCustomId = cutId;
    saveJson(STORAGE_MY_CUTS, state.myCuts);
    populateSelects();
    renderFilterSidebar();
    renderRemixPreview();
    showToast(`Saved ${cutId}`, evt.currentTarget);
  });

  byId("copy-remix-url-btn").addEventListener("click", (evt) => {
    const queryStr = encodeRemixParams(readRemixConfig());
    copyText(`${SITE_URL}/?${queryStr}#remix`, "share link", evt.currentTarget);
  });

  byId("copy-remix-prompt-btn").addEventListener("click", (evt) => {
    const cfg = readRemixConfig();
    const baseStyle = STYLES.find((item) => item.id === cfg.base_id) || STYLES[0];
    const remixed = remixStyle(baseStyle, cfg);
    copyText(renderEditTemplatePrompt(remixed), "remix edit prompt", evt.currentTarget);
  });

  byId("export-my-cuts-btn").addEventListener("click", () => {
    downloadLocalFile("vlog-studio-my-cuts.json", JSON.stringify(state.myCuts, null, 2), "application/json");
    showToast("Exported custom cuts JSON");
  });

  byId("import-my-cuts-input").addEventListener("change", async (evt) => {
    const file = evt.target.files?.[0];
    if (!file) return;
    try {
      const imported = JSON.parse(await file.text());
      if (!Array.isArray(imported)) throw new Error("Expected array");
      for (const cut of imported) {
        if (cut && cut.name && cut.cut_rules) {
          const cleanId = nextCustomCutId();
          state.myCuts.push({ ...cut, id: cleanId, is_custom: true });
        }
      }
      saveJson(STORAGE_MY_CUTS, state.myCuts);
      populateSelects();
      renderRemixPreview();
      renderFilterSidebar();
      showToast("Imported custom cuts");
    } catch {
      showToast("Could not read JSON file");
    }
    evt.target.value = "";
  });

  // Plan & Audit listeners
  ["plan-style", "plan-duration", "plan-topic", "plan-tool", "plan-notes"].forEach((elementId) => {
    byId(elementId).addEventListener("input", renderPlanView);
    byId(elementId).addEventListener("change", renderPlanView);
  });
  byId("build-plan-btn").addEventListener("click", (evt) => {
    renderPlanView();
    showToast("Cutlist updated", evt.currentTarget);
  });
  byId("copy-plan-prompt-btn").addEventListener("click", (evt) => {
    const selected = resolveAnyStyle(byId("plan-style").value) || STYLES[0];
    copyText(renderEditTemplatePrompt(selected, {
      topic: byId("plan-topic").value,
      target_duration_seconds: Number(byId("plan-duration").value) || undefined,
      notes: byId("plan-notes").value,
      tool_target: byId("plan-tool").value
    }), "edit prompt", evt.currentTarget);
  });
  byId("run-audit-btn").addEventListener("click", (evt) => {
    const selected = resolveAnyStyle(byId("plan-style").value) || STYLES[0];
    const report = auditEditAgainstStyle(selected, {
      asl_sec: Number(byId("audit-asl").value),
      lufs: Number(byId("audit-lufs").value),
      duration_sec: Number(byId("plan-duration").value) || undefined
    });
    const outBox = byId("audit-output");
    outBox.style.display = "block";
    outBox.textContent = JSON.stringify(report, null, 2);
    showToast(`Audit: ${report.verdict} (${report.score}%)`, evt.currentTarget);
  });

  // Compare listeners
  ["cmp-select-1", "cmp-select-2", "cmp-select-3", "cmp-select-4"].forEach((selectId) => {
    byId(selectId).addEventListener("change", () => {
      state.compareIds = ["cmp-select-1", "cmp-select-2", "cmp-select-3", "cmp-select-4"]
        .map((id) => byId(id).value)
        .filter(Boolean);
      renderCompareView();
      renderWall();
    });
  });
  byId("blend-compared-btn").addEventListener("click", () => {
    const firstId = byId("cmp-select-1").value || "V-01";
    const secondId = byId("cmp-select-2").value || "V-20";
    loadRemixDefaults(firstId);
    byId("remix-blend").value = secondId;
    renderRemixPreview();
    switchView("remix");
  });

  // MCP listeners
  byId("copy-mcp-endpoint-btn").addEventListener("click", (evt) => copyText(`${SITE_URL}/mcp`, "MCP URL", evt.currentTarget));
  byId("copy-claude-cfg-btn").addEventListener("click", (evt) => {
    copyText(JSON.stringify({ mcpServers: { "vlog-studio": { type: "http", url: `${SITE_URL}/mcp` } } }, null, 2), "Claude config", evt.currentTarget);
  });
  byId("copy-codex-cfg-btn").addEventListener("click", (evt) => {
    copyText(`[mcp_servers.vlog-studio]\nurl = "${SITE_URL}/mcp"\n`, "Codex config", evt.currentTarget);
  });
  byId("run-mcp-test-btn").addEventListener("click", async (evt) => {
    const chosenTool = byId("mcp-tool-select").value;
    const argsMap = {
      list_vlog_styles: { platform: "Reels" },
      get_vlog_style: { id: "V-14" },
      recommend_vlog_style: { aspect: "9:16", goal: "reels day in my life", duration_seconds: 35 },
      list_creators_and_history: { focus: "reels" },
      audit_edit_against_style: { style_id: "V-14", asl_sec: 9.2, lufs: -14.6, duration_sec: 28, aspect: "9:16", has_music: false }
    };
    const outBox = byId("mcp-test-output");
    outBox.textContent = "Querying /mcp...";
    try {
      const mcpResponse = await fetch("/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: { name: chosenTool, arguments: argsMap[chosenTool] || {} }
        })
      });
      const mcpPayload = await mcpResponse.json();
      const textOut = mcpPayload.result?.content?.[0]?.text || JSON.stringify(mcpPayload, null, 2);
      outBox.textContent = textOut.slice(0, 2600);
      showToast("MCP query succeeded", evt.currentTarget);
    } catch (err) {
      outBox.textContent = `Request failed: ${err.message}`;
    }
  });
}

function init() {
  populateSelects();
  initEventListeners();

  // Open desktop filter drawer; keep collapsed on phones so hero sits above the fold
  if (window.matchMedia("(min-width: 768px)").matches) {
    byId("filter-disclosure").open = true;
  }

  // Hydrate shareable remix URL if present
  const remixFromUrl = decodeRemixParams(window.location.search);
  if (remixFromUrl) {
    loadRemixDefaults(remixFromUrl.base_id);
    if (remixFromUrl.blend_with_id) byId("remix-blend").value = remixFromUrl.blend_with_id;
    if (remixFromUrl.blend_weight != null) byId("remix-weight").value = String(remixFromUrl.blend_weight);
    if (remixFromUrl.name) byId("remix-name").value = remixFromUrl.name;
    if (remixFromUrl.aspect) byId("remix-aspect").value = remixFromUrl.aspect;
    if (remixFromUrl.fps) byId("remix-fps").value = String(remixFromUrl.fps);
    if (remixFromUrl.ideal_runtime) byId("remix-runtime").value = String(remixFromUrl.ideal_runtime);
    if (remixFromUrl.avg_shot_length_sec != null) byId("remix-asl").value = String(remixFromUrl.avg_shot_length_sec);
    if (remixFromUrl.silence_trim_ms != null) byId("remix-silence").value = String(remixFromUrl.silence_trim_ms);
    if (remixFromUrl.target_lufs != null) byId("remix-lufs").value = String(remixFromUrl.target_lufs);
    if (remixFromUrl.music_mode) byId("remix-music").value = remixFromUrl.music_mode;
    if (remixFromUrl.caption_mode) byId("remix-captions").value = remixFromUrl.caption_mode;
    if (remixFromUrl.creator_note) byId("remix-note").value = remixFromUrl.creator_note;
    switchView("remix");
    return;
  }

  const hashVal = window.location.hash.replace(/^#/, "");
  if (["wall", "creators", "remix", "plan", "compare", "mcp"].includes(hashVal)) {
    switchView(hashVal);
  } else {
    renderWall();
    if (/^V-\d{2}$/i.test(hashVal)) {
      openDossier(hashVal.toUpperCase());
    }
  }
}

init();
