import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FAMILIES, STYLES } from "../data/styles.js";
import { SITE_URL, REPO_URL, ORG_NAME } from "../data/formatters.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

export function validateCatalog() {
  const errors = [];
  if (FAMILIES.length !== 6) {
    errors.push(`Expected 6 families, found ${FAMILIES.length}`);
  }
  if (STYLES.length !== 24) {
    errors.push(`Expected 24 styles, found ${STYLES.length}`);
  }

  const familyIds = new Set(FAMILIES.map((f) => f.id));
  const seenIds = new Set();
  const seenSlugs = new Set();

  for (const s of STYLES) {
    if (seenIds.has(s.id)) errors.push(`Duplicate ID: ${s.id}`);
    seenIds.add(s.id);

    if (seenSlugs.has(s.slug)) errors.push(`Duplicate slug: ${s.slug}`);
    seenSlugs.add(s.slug);

    if (!/^V-\d{2}$/.test(s.id)) errors.push(`Invalid ID format: ${s.id}`);
    if (!familyIds.has(s.family)) errors.push(`${s.id}: unknown family ${s.family}`);
    if (!s.name || !s.tagline) errors.push(`${s.id}: missing name or tagline`);
    if (!Array.isArray(s.best_for) || s.best_for.length < 3) {
      errors.push(`${s.id}: best_for must have at least 3 items`);
    }

    const mix =
      s.shot_recipe.a_roll_pct +
      s.shot_recipe.b_roll_pct +
      s.shot_recipe.screen_or_graphic_pct;
    if (mix !== 100) {
      errors.push(`${s.id}: shot_recipe mix must sum to 100 (got ${mix})`);
    }

    if (!Array.isArray(s.beats) || s.beats.length < 3) {
      errors.push(`${s.id}: must have at least 3 beats`);
    } else {
      if (s.beats[0].pct_start !== 0) {
        errors.push(`${s.id}: first beat must start at 0%`);
      }
      for (let i = 0; i < s.beats.length; i++) {
        const b = s.beats[i];
        if (b.pct_end <= b.pct_start) {
          errors.push(`${s.id}: beat ${b.id} has invalid range ${b.pct_start}-${b.pct_end}`);
        }
        if (i > 0 && b.pct_start !== s.beats[i - 1].pct_end) {
          errors.push(`${s.id}: beat gap/overlap before ${b.id}`);
        }
      }
      if (s.beats[s.beats.length - 1].pct_end !== 100) {
        errors.push(`${s.id}: last beat must end at 100%`);
      }
    }

    if (s.ai_editability.score < 1 || s.ai_editability.score > 10) {
      errors.push(`${s.id}: invalid ai_editability.score ${s.ai_editability.score}`);
    }
    if (!Array.isArray(s.ai_steps) || s.ai_steps.length < 4) {
      errors.push(`${s.id}: must have at least 4 ai_steps`);
    }
    if (!Array.isArray(s.preshoot_checklist) || s.preshoot_checklist.length < 4) {
      errors.push(`${s.id}: must have at least 4 preshoot_checklist items`);
    }
    if (!Array.isArray(s.avoid) || s.avoid.length < 3) {
      errors.push(`${s.id}: must have at least 3 avoid items`);
    }

    // New enriched schema checks
    if (!Array.isArray(s.hooks) || s.hooks.length < 3) {
      errors.push(`${s.id}: hooks must have at least 3 items`);
    } else {
      for (const hk of s.hooks) {
        if (!hk.visual || !hk.spoken) errors.push(`${s.id}: hook missing visual/spoken`);
      }
    }
    if (!s.music_brief?.bpm_range || !Array.isArray(s.music_brief?.genres) || !Array.isArray(s.music_brief?.sfx_kit)) {
      errors.push(`${s.id}: incomplete music_brief`);
    }
    if (!s.gear_matrix?.phone_setup || !s.gear_matrix?.pro_setup || !s.gear_matrix?.mic_rule || !s.gear_matrix?.lighting_rule || !s.gear_matrix?.shutter_rule) {
      errors.push(`${s.id}: incomplete gear_matrix`);
    }
    if (!s.packaging?.title_formula || !s.packaging?.thumbnail_formula || !s.packaging?.first_5s_match) {
      errors.push(`${s.id}: incomplete packaging`);
    }
  }

  return errors;
}

const errors = validateCatalog();
if (errors.length) {
  console.error("Catalog validation failed:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

// 1. Write static site/styles.json
const outPath = path.join(ROOT, "site", "styles.json");
const payload = {
  site: SITE_URL,
  org: ORG_NAME,
  repo: REPO_URL,
  mcp_endpoint: `${SITE_URL}/mcp`,
  llms_txt: `${SITE_URL}/llms.txt`,
  count: STYLES.length,
  families: FAMILIES,
  styles: STYLES
};
await fs.writeFile(outPath, JSON.stringify(payload, null, 2) + "\n", "utf8");

// 2. Sync shared modules to site/lib/ for zero-drift browser imports
const libDir = path.join(ROOT, "site", "lib");
await fs.mkdir(libDir, { recursive: true });
await fs.copyFile(path.join(ROOT, "data", "styles.js"), path.join(libDir, "styles.js"));
await fs.copyFile(path.join(ROOT, "data", "formatters.js"), path.join(libDir, "formatters.js"));

console.log(`Built and validated ${STYLES.length} styles across ${FAMILIES.length} families -> site/styles.json + site/lib/`);
