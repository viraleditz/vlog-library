import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FAMILIES, STYLES } from "../data/styles.js";
import { VLOG_ERAS, CREATOR_DIRECTORY } from "../data/history.js";
import { SITE_URL, REPO_URL, ORG_NAME } from "../data/formatters.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

export function validateCatalog() {
  const errors = [];
  if (FAMILIES.length !== 6) errors.push(`Expected 6 families, found ${FAMILIES.length}`);
  if (STYLES.length !== 28) errors.push(`Expected 28 styles, found ${STYLES.length}`);
  if (VLOG_ERAS.length !== 6) errors.push(`Expected 6 eras, found ${VLOG_ERAS.length}`);
  if (CREATOR_DIRECTORY.length < 18) errors.push(`Expected >=18 creators, found ${CREATOR_DIRECTORY.length}`);

  const familyIds = new Set(FAMILIES.map((f) => f.id));
  const eraIds = new Set(VLOG_ERAS.map((e) => e.id));
  const seenIds = new Set();
  const seenSlugs = new Set();

  for (const s of STYLES) {
    if (seenIds.has(s.id)) errors.push(`Duplicate ID: ${s.id}`);
    seenIds.add(s.id);
    if (seenSlugs.has(s.slug)) errors.push(`Duplicate slug: ${s.slug}`);
    seenSlugs.add(s.slug);

    if (!/^V-\d{2}$/.test(s.id)) errors.push(`Invalid ID format: ${s.id}`);
    if (!familyIds.has(s.family)) errors.push(`${s.id}: unknown family ${s.family}`);
    if (!eraIds.has(s.era)) errors.push(`${s.id}: unknown era ${s.era}`);
    if (!s.creators?.primary || !s.creators?.youtube_url) errors.push(`${s.id}: incomplete creators metadata`);
    if (!s.visual_scene?.badge_label || !Array.isArray(s.visual_scene?.palette) || !s.visual_scene?.archetype) {
      errors.push(`${s.id}: incomplete visual_scene`);
    }

    const mix = s.shot_recipe.a_roll_pct + s.shot_recipe.b_roll_pct + s.shot_recipe.screen_or_graphic_pct;
    if (mix !== 100) errors.push(`${s.id}: shot_recipe mix must sum to 100 (got ${mix})`);

    if (!Array.isArray(s.beats) || s.beats.length < 3) {
      errors.push(`${s.id}: must have at least 3 beats`);
    } else {
      if (s.beats[0].pct_start !== 0) errors.push(`${s.id}: first beat must start at 0%`);
      for (let i = 0; i < s.beats.length; i++) {
        const b = s.beats[i];
        if (b.pct_end <= b.pct_start) errors.push(`${s.id}: invalid beat range ${b.id}`);
        if (i > 0 && b.pct_start !== s.beats[i - 1].pct_end) errors.push(`${s.id}: beat gap before ${b.id}`);
      }
      if (s.beats[s.beats.length - 1].pct_end !== 100) errors.push(`${s.id}: last beat must end at 100%`);
    }

    if (!Array.isArray(s.hooks) || s.hooks.length < 3) errors.push(`${s.id}: hooks must have >=3 items`);
    if (!s.music_brief?.bpm_range || !Array.isArray(s.music_brief?.genres)) errors.push(`${s.id}: incomplete music_brief`);
    if (!s.gear_matrix?.phone_setup || !s.gear_matrix?.pro_setup) errors.push(`${s.id}: incomplete gear_matrix`);
    if (!s.packaging?.title_formula || !s.packaging?.thumbnail_formula) errors.push(`${s.id}: incomplete packaging`);
  }

  for (const c of CREATOR_DIRECTORY) {
    if (!seenIds.has(c.style_id)) errors.push(`Creator ${c.name} references unknown style_id ${c.style_id}`);
    if (!eraIds.has(c.era)) errors.push(`Creator ${c.name} references unknown era ${c.era}`);
  }

  return errors;
}

const errors = validateCatalog();
if (errors.length) {
  console.error("Catalog validation failed:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

const payload = {
  site: SITE_URL,
  org: ORG_NAME,
  repo: REPO_URL,
  mcp_endpoint: `${SITE_URL}/mcp`,
  llms_txt: `${SITE_URL}/llms.txt`,
  count: STYLES.length,
  families: FAMILIES,
  eras: VLOG_ERAS,
  creators: CREATOR_DIRECTORY,
  styles: STYLES
};
await fs.writeFile(path.join(ROOT, "site", "styles.json"), JSON.stringify(payload, null, 2) + "\n", "utf8");

const libDir = path.join(ROOT, "site", "lib");
await fs.mkdir(libDir, { recursive: true });
for (const file of ["styles.js", "history.js", "formatters.js"]) {
  await fs.copyFile(path.join(ROOT, "data", file), path.join(libDir, file));
}

console.log(`Built & validated ${STYLES.length} styles, ${VLOG_ERAS.length} eras, ${CREATOR_DIRECTORY.length} creators -> site/styles.json + site/lib/`);
