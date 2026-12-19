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
  if (STYLES.length !== 40) errors.push(`Expected 40 styles, found ${STYLES.length}`);
  if (VLOG_ERAS.length !== 6) errors.push(`Expected 6 eras, found ${VLOG_ERAS.length}`);
  if (CREATOR_DIRECTORY.length < 48) errors.push(`Expected >=48 creators, found ${CREATOR_DIRECTORY.length}`);

  const familyIds = new Set(FAMILIES.map((item) => item.id));
  const eraIds = new Set(VLOG_ERAS.map((item) => item.id));
  const seenIds = new Set();
  const seenSlugs = new Set();

  for (const styleItem of STYLES) {
    if (seenIds.has(styleItem.id)) errors.push(`Duplicate ID: ${styleItem.id}`);
    seenIds.add(styleItem.id);
    if (seenSlugs.has(styleItem.slug)) errors.push(`Duplicate slug: ${styleItem.slug}`);
    seenSlugs.add(styleItem.slug);

    if (!/^V-\d{2}$/.test(styleItem.id)) errors.push(`Invalid ID format: ${styleItem.id}`);
    if (!familyIds.has(styleItem.family)) errors.push(`${styleItem.id}: unknown family ${styleItem.family}`);
    if (!eraIds.has(styleItem.era)) errors.push(`${styleItem.id}: unknown era ${styleItem.era}`);

    if (!styleItem.creators?.primary || !styleItem.creators?.youtube_url) {
      errors.push(`${styleItem.id}: incomplete creators metadata`);
    } else {
      if (styleItem.creators.youtube_url.includes("results?search_query=")) {
        errors.push(`${styleItem.id}: generic YouTube search URL not allowed`);
      }
      if (styleItem.creators.youtube_url.includes("vlog.dreytools.com")) {
        errors.push(`${styleItem.id}: circular self-link in creator youtube_url`);
      }
    }

    if (!styleItem.reference_video?.youtube_id || !styleItem.reference_video?.thumbnail_url) {
      errors.push(`${styleItem.id}: missing reference_video metadata`);
    }
    if (!Array.isArray(styleItem.color_palette) || styleItem.color_palette.length < 4) {
      errors.push(`${styleItem.id}: color_palette must have 4 hex swatches`);
    }
    if (!styleItem.lut_recipe?.reference_lut) {
      errors.push(`${styleItem.id}: missing lut_recipe`);
    }
    if (!styleItem.caption_spec?.font_family) {
      errors.push(`${styleItem.id}: missing caption_spec`);
    }
    if (!Array.isArray(styleItem.reel_creators) || styleItem.reel_creators.length < 1) {
      errors.push(`${styleItem.id}: missing reel_creators`);
    }
    if (!Array.isArray(styleItem.platform_tags) || styleItem.platform_tags.length < 1) {
      errors.push(`${styleItem.id}: missing platform_tags`);
    }

    const mix = styleItem.shot_recipe.a_roll_pct + styleItem.shot_recipe.b_roll_pct + styleItem.shot_recipe.screen_or_graphic_pct;
    if (mix !== 100) errors.push(`${styleItem.id}: shot_recipe mix must sum to 100 (got ${mix})`);

    if (!Array.isArray(styleItem.beats) || styleItem.beats.length < 3) {
      errors.push(`${styleItem.id}: must have at least 3 beats`);
    } else {
      if (styleItem.beats[0].pct_start !== 0) errors.push(`${styleItem.id}: first beat must start at 0%`);
      for (let idx = 0; idx < styleItem.beats.length; idx++) {
        const beat = styleItem.beats[idx];
        if (beat.pct_end <= beat.pct_start) errors.push(`${styleItem.id}: invalid beat range ${beat.id}`);
        if (idx > 0 && beat.pct_start !== styleItem.beats[idx - 1].pct_end) errors.push(`${styleItem.id}: beat gap before ${beat.id}`);
      }
      if (styleItem.beats[styleItem.beats.length - 1].pct_end !== 100) errors.push(`${styleItem.id}: last beat must end at 100%`);
    }

    if (!Array.isArray(styleItem.hooks) || styleItem.hooks.length < 3) errors.push(`${styleItem.id}: hooks must have >=3 items`);
    if (!styleItem.music_brief?.bpm_range || !Array.isArray(styleItem.music_brief?.genres)) errors.push(`${styleItem.id}: incomplete music_brief`);
    if (!styleItem.gear_matrix?.phone_setup || !styleItem.gear_matrix?.pro_setup) errors.push(`${styleItem.id}: incomplete gear_matrix`);
    if (!styleItem.packaging?.title_formula || !styleItem.packaging?.thumbnail_formula) errors.push(`${styleItem.id}: incomplete packaging`);
  }

  for (const creator of CREATOR_DIRECTORY) {
    if (!seenIds.has(creator.style_id)) errors.push(`Creator ${creator.name} references unknown style_id ${creator.style_id}`);
    if (!eraIds.has(creator.era)) errors.push(`Creator ${creator.name} references unknown era ${creator.era}`);
    if (!creator.featured_video?.youtube_id || !creator.featured_video?.thumbnail_url) {
      errors.push(`Creator ${creator.name} missing verified featured_video`);
    }
  }

  return errors;
}

function escapeHtml(text) {
  return String(text || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

const errors = validateCatalog();
if (errors.length) {
  console.error("Catalog validation failed:\n" + errors.map((err) => `  - ${err}`).join("\n"));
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

// Inject ItemList JSON-LD and pre-JS crawler index idempotently into site/index.html
const indexPath = path.join(ROOT, "site", "index.html");
let indexHtml = await fs.readFile(indexPath, "utf8");

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": `${STYLES.length} Vlog Editing Styles`,
  "numberOfItems": STYLES.length,
  "itemListElement": STYLES.map((styleItem, idx) => ({
    "@type": "ListItem",
    "position": idx + 1,
    "name": `${styleItem.id} ${styleItem.name}`,
    "url": `${SITE_URL}/styles/${styleItem.id}`
  }))
};
const ldBlock = `<!-- ITEMLIST_JSONLD_START -->\n  <script type="application/ld+json">${JSON.stringify(itemListJsonLd)}</script>\n  <!-- ITEMLIST_JSONLD_END -->`;

if (indexHtml.includes("<!-- ITEMLIST_JSONLD_START -->")) {
  indexHtml = indexHtml.replace(/<!-- ITEMLIST_JSONLD_START -->[\s\S]*?<!-- ITEMLIST_JSONLD_END -->/, ldBlock);
} else {
  indexHtml = indexHtml.replace("<!-- ITEMLIST_JSONLD -->", ldBlock);
}

const crawlerListItems = STYLES.map(
  (styleItem) => `<li><a href="/styles/${styleItem.id}">${styleItem.id}: ${escapeHtml(styleItem.name)}</a> (${escapeHtml(styleItem.creators.primary)}, ${styleItem.format.aspect}, ${styleItem.cut_rules.avg_shot_length_sec}s ASL).</li>`
).join("\n        ");
const crawlerBlock = `<!-- CRAWLER_INDEX_START -->\n        <ul class="crawler-list">\n        ${crawlerListItems}\n        </ul>\n        <!-- CRAWLER_INDEX_END -->`;

if (indexHtml.includes("<!-- CRAWLER_INDEX_START -->")) {
  indexHtml = indexHtml.replace(/<!-- CRAWLER_INDEX_START -->[\s\S]*?<!-- CRAWLER_INDEX_END -->/, crawlerBlock);
} else {
  indexHtml = indexHtml.replace("<!-- CRAWLER_INDEX -->", crawlerBlock);
}

await fs.writeFile(indexPath, indexHtml, "utf8");

// Generate site/sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = [
  `${SITE_URL}/`,
  `${SITE_URL}/llms.txt`,
  `${SITE_URL}/styles.json`,
  `${SITE_URL}/creators.json`,
  `${SITE_URL}/history.md`,
  ...STYLES.map((styleItem) => `${SITE_URL}/styles/${styleItem.id}`)
];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`;
await fs.writeFile(path.join(ROOT, "site", "sitemap.xml"), sitemapXml, "utf8");

console.log(`Built & validated ${STYLES.length} styles, ${VLOG_ERAS.length} eras, ${CREATOR_DIRECTORY.length} creators -> site/styles.json + site/lib/ + sitemap.xml + index.html SEO blocks`);
