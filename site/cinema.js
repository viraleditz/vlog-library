// Procedural HTML5 <canvas> Cinema Engine for Vlog Studio (vlog.dreytools.com)
// Renders atmospheric, creator-specific live mini-films at ~24fps with zero external dependencies.

const TARGET_FPS = 24;
const FRAME_MS = 1000 / TARGET_FPS;

function pseudoRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function fmtTC(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  const f = Math.floor((s % 1) * 24);
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
}

function drawGrain(ctx, w, h, tick, strength = 0.055) {
  const count = Math.min(280, Math.floor((w * h) / 420));
  ctx.save();
  for (let i = 0; i < count; i++) {
    const gx = pseudoRand(i * 1.13 + tick * 0.71) * w;
    const gy = pseudoRand(i * 2.37 + tick * 1.19) * h;
    const bright = pseudoRand(i * 3.1 + tick) > 0.5;
    ctx.fillStyle = bright ? `rgba(255,248,232,${strength})` : `rgba(0,0,0,${strength * 1.3})`;
    ctx.fillRect(gx, gy, 1.5, 1.5);
  }
  ctx.restore();
}

function drawVignette(ctx, w, h, alpha = 0.52) {
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, `rgba(6,5,4,${alpha})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

function drawBokeh(ctx, w, h, t, count, colorRgb, speed = 1) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const base = i * 17.3;
    const bx = ((pseudoRand(base) * w + t * 14 * speed * (0.3 + pseudoRand(base + 1))) % (w + 60)) - 30;
    const by = pseudoRand(base + 2) * h * 0.85 + Math.sin(t * 0.7 + i) * 6;
    const rad = 6 + pseudoRand(base + 3) * Math.min(w, h) * 0.11;
    const op = 0.08 + pseudoRand(base + 4) * 0.18;
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, rad);
    g.addColorStop(0, `rgba(${colorRgb},${op})`);
    g.addColorStop(1, `rgba(${colorRgb},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bx, by, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawPersonSilhouette(ctx, cx, cy, scale, tint = "rgba(10,9,8,0.88)") {
  ctx.save();
  ctx.fillStyle = tint;
  // Head
  ctx.beginPath();
  ctx.arc(cx, cy - 22 * scale, 13 * scale, 0, Math.PI * 2);
  ctx.fill();
  // Shoulders
  ctx.beginPath();
  ctx.ellipse(cx, cy + 16 * scale, 28 * scale, 24 * scale, 0, Math.PI, Math.PI * 2);
  ctx.lineTo(cx + 28 * scale, cy + 56 * scale);
  ctx.lineTo(cx - 28 * scale, cy + 56 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawScene(ctx, w, h, s, t, cutNum, cutAge, beatPct) {
  const arch = s.visual_scene?.archetype || "desk-screen";
  const isCutFlash = cutAge < 0.085;
  const driftX = s.cut_rules.avg_shot_length_sec < 6 ? Math.sin(t * 1.4) * 4 : Math.sin(t * 0.45) * 1.5;
  const driftY = s.cut_rules.avg_shot_length_sec < 6 ? Math.cos(t * 1.1) * 3 : Math.cos(t * 0.35) * 1.2;

  ctx.save();

  // Gentle camera drift or punch zoom for Emma / Dobrik / Ryan Magin
  let zoom = 1;
  let rot = 0;
  if (arch === "emma-zoom-roast" && cutNum % 2 === 0) {
    zoom = 1.32;
    rot = ((cutNum % 3) - 1) * 0.025;
  } else if (arch === "speed-ramp-macro") {
    const phase = (t % s.cut_rules.avg_shot_length_sec) / s.cut_rules.avg_shot_length_sec;
    zoom = 1.0 + Math.pow(Math.sin(phase * Math.PI), 0.5) * 0.16;
  } else if (arch === "ryan-word-pop" && isCutFlash) {
    zoom = 1.08;
  } else if (arch === "gawx-stopmotion") {
    const stepT = Math.floor(t * 12) / 12;
    rot = Math.sin(stepT * 9) * 0.03;
    zoom = 1.02 + Math.abs(Math.sin(stepT * 4)) * 0.06;
  }

  ctx.translate(w / 2 + driftX, h / 2 + driftY);
  ctx.rotate(rot);
  ctx.scale(zoom, zoom);
  ctx.translate(-w / 2, -h / 2);

  // Archetype scenes
  if (arch === "skyline-whip") {
    // Casey Neistat: Warm golden-amber sunset skyline + parallax city + boosted board whip streaks
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#101829");
    bg.addColorStop(0.55, "#2C2B3B");
    bg.addColorStop(0.82, "#B86E34");
    bg.addColorStop(1, "#1D140E");
    ctx.fillStyle = bg;
    ctx.fillRect(-30, -30, w + 60, h + 60);

    drawBokeh(ctx, w, h, t, 12, "255,190,105", 1.8);

    // Skyline silhouettes parallax
    const pan = (t * 48 + cutNum * 90) % (w * 1.4);
    ctx.fillStyle = "#0B0C11";
    for (let i = -2; i < 22; i++) {
      const bw = w * 0.075 + pseudoRand(i * 4.1) * (w * 0.055);
      const bh = h * (0.22 + pseudoRand(i * 7.3) * 0.42);
      const bx = ((i * w * 0.085 - pan * 0.45) % (w * 1.6) + w * 1.6) % (w * 1.6) - w * 0.25;
      ctx.fillRect(bx, h - bh, bw, bh + 30);
      // Warm apartment windows
      ctx.fillStyle = "rgba(255,212,130,0.45)";
      for (let wy = h - bh + 8; wy < h - 18; wy += 12) {
        if (pseudoRand(i * 11 + wy) > 0.55) {
          ctx.fillRect(bx + 5, wy, 4, 5);
        }
        if (pseudoRand(i * 17 + wy) > 0.62 && bw > 22) {
          ctx.fillRect(bx + bw - 10, wy, 4, 5);
        }
      }
      ctx.fillStyle = "#0B0C11";
    }

    // Whip-pan horizontal streaks on cut hit
    if (cutAge < 0.22) {
      const alpha = (1 - cutAge / 0.22) * 0.65;
      ctx.fillStyle = `rgba(255,232,190,${alpha})`;
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(0, pseudoRand(i + cutNum) * h, w, 1.5 + (i % 2) * 2);
      }
    }
  } else if (arch === "window-steam") {
    // Life of Riza: Soft warm morning sunbeams + window mullions + rising kettle steam
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#1E1B16");
    bg.addColorStop(0.5, "#3E3527");
    bg.addColorStop(1, "#16130F");
    ctx.fillStyle = bg;
    ctx.fillRect(-20, -20, w + 40, h + 40);

    // Diagonal sunbeam
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const beamX = w * 0.18 + Math.sin(t * 0.3) * 14;
    const beam = ctx.createLinearGradient(beamX, 0, beamX + w * 0.55, h);
    beam.addColorStop(0, "rgba(255,220,155,0.28)");
    beam.addColorStop(1, "rgba(255,220,155,0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(beamX, 0);
    ctx.lineTo(beamX + w * 0.38, 0);
    ctx.lineTo(beamX + w * 0.72, h);
    ctx.lineTo(beamX + w * 0.2, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Window pane frame
    ctx.strokeStyle = "rgba(18,15,12,0.72)";
    ctx.lineWidth = 6;
    ctx.strokeRect(w * 0.12, h * 0.1, w * 0.76, h * 0.65);
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.1);
    ctx.lineTo(w * 0.5, h * 0.75);
    ctx.stroke();

    // Steaming mug silhouette
    const mx = w * 0.52;
    const my = h * 0.79;
    ctx.fillStyle = "#14110D";
    ctx.fillRect(mx - 14, my - 18, 28, 24);
    ctx.strokeStyle = "rgba(255,244,224,0.34)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const sy = my - 22 - ((t * 16 + i * 16) % 48);
      const sx = mx - 6 + i * 6 + Math.sin(t * 2 + i) * 4;
      ctx.globalAlpha = Math.max(0, 1 - ((my - 22 - sy) / 48));
      ctx.beginPath();
      ctx.arc(sx, sy, 4 + i, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (arch === "map-doc") {
    // Johnny Harris: Dark editorial cartography + glowing dashed flight/route path + pulsing pin
    ctx.fillStyle = "#11161C";
    ctx.fillRect(-20, -20, w + 40, h + 40);

    // Subtle topo grid
    ctx.strokeStyle = "rgba(232,222,200,0.06)";
    ctx.lineWidth = 1;
    const step = 22;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Abstract landmass contour
    ctx.fillStyle = "rgba(220,204,175,0.1)";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.65);
    ctx.bezierCurveTo(w * 0.25, h * 0.25, w * 0.55, h * 0.5, w * 0.8, h * 0.2);
    ctx.lineTo(w, h * 0.35);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Animated dashed route
    const progress = (t * 0.32) % 1;
    ctx.save();
    ctx.strokeStyle = "#DDA13B";
    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 5]);
    ctx.lineDashOffset = -t * 28;
    ctx.beginPath();
    ctx.moveTo(w * 0.14, h * 0.72);
    ctx.quadraticCurveTo(w * 0.48, h * 0.18, w * 0.82, h * 0.36);
    ctx.stroke();
    ctx.restore();

    // Highlighted yellow doc bar
    ctx.fillStyle = "rgba(221,161,59,0.22)";
    ctx.fillRect(w * 0.1, h * 0.15, w * (0.2 + progress * 0.35), 14);

    // Pulsing pin
    const pr = 5 + ((t * 14) % 14);
    ctx.strokeStyle = `rgba(229,72,52,${1 - pr / 19})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(w * 0.82, h * 0.36, pr, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#E54834";
    ctx.beginPath(); ctx.arc(w * 0.82, h * 0.36, 4.5, 0, Math.PI * 2); ctx.fill();
  } else if (arch === "van-cardboard") {
    // Van Neistat: Alternates between tactile warm shop workbench & handwritten Kraft cardboard slate!
    if (cutNum % 2 === 1) {
      // Kraft cardboard title card
      ctx.fillStyle = "#C8B08A";
      ctx.fillRect(-30, -30, w + 60, h + 60);
      // Corrugated horizontal subtle lines
      ctx.fillStyle = "rgba(82,62,38,0.09)";
      for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 2);
      // Handwritten Sharpie text
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(-0.03);
      ctx.fillStyle = "#181410";
      ctx.font = `700 ${Math.round(Math.min(w, h) * 0.16)}px "Caveat", cursive`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const slates = ["RULE #1: FINISH IT", "START BEFORE READY", "ANALOG > DIGITAL", "FIX THE THING"];
      ctx.fillText(slates[(Math.floor(cutNum / 2)) % slates.length], 0, 0);
      ctx.strokeStyle = "#181410";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-w * 0.28, Math.min(w, h) * 0.11);
      ctx.lineTo(w * 0.28, Math.min(w, h) * 0.095);
      ctx.stroke();
      ctx.restore();
    } else {
      // Warm tungsten overhead workbench
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.4, 10, w * 0.5, h * 0.5, w * 0.7);
      bg.addColorStop(0, "#59442D");
      bg.addColorStop(1, "#18120C");
      ctx.fillStyle = bg;
      ctx.fillRect(-30, -30, w + 60, h + 60);
      // Overhead tool silhouettes
      ctx.fillStyle = "rgba(18,13,9,0.75)";
      ctx.fillRect(w * 0.15, h * 0.24, w * 0.18, h * 0.5);
      ctx.save();
      ctx.translate(w * 0.65, h * 0.52);
      ctx.rotate(0.45 + Math.sin(t * 0.8) * 0.06);
      ctx.fillRect(-w * 0.14, -7, w * 0.28, 14);
      ctx.restore();
      ctx.fillStyle = "rgba(235,215,178,0.65)";
      ctx.fillRect(w * 0.38, h * 0.34, w * 0.2, h * 0.28);
    }
  } else if (arch === "speed-ramp-macro") {
    // Peter McKinnon / Sam Kolder: Moody dark studio + sweeping golden anamorphic flare + rising steam
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#0A0908");
    bg.addColorStop(0.55, "#231911");
    bg.addColorStop(1, "#0B0A08");
    ctx.fillStyle = bg;
    ctx.fillRect(-30, -30, w + 60, h + 60);

    // Sweeping anamorphic rim light flare
    const flareY = h * (0.35 + Math.sin(t * 0.9) * 0.12);
    const flare = ctx.createLinearGradient(0, flareY, w, flareY);
    flare.addColorStop(0, "rgba(221,161,59,0)");
    flare.addColorStop(0.45, "rgba(255,214,132,0.52)");
    flare.addColorStop(0.55, "rgba(255,244,214,0.85)");
    flare.addColorStop(1, "rgba(221,161,59,0)");
    ctx.fillStyle = flare;
    ctx.fillRect(0, flareY - 2, w, 4);

    // Hero cup / lens silhouette with golden rim
    ctx.fillStyle = "#0F0C09";
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.58, Math.min(w, h) * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(235,180,82,0.75)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.58, Math.min(w, h) * 0.24, Math.PI * 1.1, Math.PI * 1.85);
    ctx.stroke();

    // Floating warm bokeh embers
    drawBokeh(ctx, w, h, t, 8, "235,175,78", 1.1);
  } else if (arch === "emma-zoom-roast") {
    // Emma Chamberlain: Warm casual room + iced coffee + deadpan zoom + occasional B&W flash
    const isBw = cutNum % 4 === 0 && cutAge < 0.7;
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, isBw ? "#2B2B2B" : "#2E2223");
    bg.addColorStop(1, isBw ? "#111111" : "#181213");
    ctx.fillStyle = bg;
    ctx.fillRect(-40, -40, w + 80, h + 80);

    drawBokeh(ctx, w, h, t, 6, isBw ? "210,210,210" : "245,190,170", 0.5);
    drawPersonSilhouette(ctx, w * 0.5, h * 0.62, Math.min(w, h) / 145, isBw ? "#0E0E0E" : "#120E0E");

    // Dry italic roast caption on deadpan zooms
    const roasts = ["*this was a mistake*", "literally 4 hrs late", "not me again", "(awkward silence)"];
    ctx.fillStyle = isBw ? "#FFFFFF" : "#F5EAD8";
    ctx.font = `italic 600 ${Math.round(Math.min(w, h) * 0.13)}px "Caveat", cursive`;
    ctx.textAlign = "center";
    ctx.fillText(roasts[cutNum % roasts.length], w / 2, h * 0.32);
  } else if (arch === "ryan-word-pop") {
    // Ryan Magin: Golden-hour vertical street bokeh + dual interview silhouettes + high-impact single-word slam
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#1D130D");
    bg.addColorStop(0.55, "#4E2A16");
    bg.addColorStop(1, "#120C09");
    ctx.fillStyle = bg;
    ctx.fillRect(-20, -20, w + 40, h + 40);
    drawBokeh(ctx, w, h, t, 10, "255,155,75", 1.3);

    // Guest silhouette + mic
    drawPersonSilhouette(ctx, w * 0.52, h * 0.52, Math.min(w, h) / 115, "#100B08");
    // Handheld mic bob
    const micBob = Math.sin(t * 7) * 2.5;
    ctx.fillStyle = "#E5E0D5";
    ctx.fillRect(w * 0.32, h * 0.56 + micBob, 6, 18);
    ctx.beginPath(); ctx.arc(w * 0.35, h * 0.54 + micBob, 5, 0, Math.PI * 2); ctx.fill();

    // Bold single-word slam pop caption
    const words = ["HOW", "MUCH", "DID", "THAT", "COST?", "HONEST."];
    const word = words[(cutNum - 1) % words.length];
    const popScale = cutAge < 0.16 ? 1.18 - cutAge : 1;
    ctx.save();
    ctx.translate(w / 2, h * 0.72);
    ctx.scale(popScale, popScale);
    ctx.font = `900 ${Math.round(Math.min(w, h) * 0.18)}px "Inter", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#080604";
    ctx.strokeText(word, 0, 0);
    ctx.fillStyle = "#F5B841";
    ctx.fillText(word, 0, 0);
    ctx.restore();
  } else if (arch === "drey-quote-box") {
    // Drey V-14: Warm real-life handheld room drift (object -> people -> object) + LOCKED centered black-box quote
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#1D1B18");
    bg.addColorStop(1, "#0F0E0C");
    ctx.fillStyle = bg;
    ctx.fillRect(-20, -20, w + 40, h + 40);
    drawBokeh(ctx, w, h, t, 5, "235,215,180", 0.35);

    const phase = (t % 28) / 28;
    if (phase < 0.34 || phase >= 0.72) {
      // Object close-up (pizza box / table silhouette)
      ctx.fillStyle = "#2E2820";
      ctx.fillRect(w * 0.16, h * 0.56, w * 0.68, h * 0.22);
      ctx.fillStyle = "#CBBBA0";
      ctx.fillRect(w * 0.22, h * 0.52, w * 0.56, h * 0.08);
    } else {
      // People reacting across the table
      drawPersonSilhouette(ctx, w * 0.32, h * 0.6, Math.min(w, h) / 145, "#151311");
      drawPersonSilhouette(ctx, w * 0.68, h * 0.62, Math.min(w, h) / 150, "#181512");
    }

    // Locked centered black-box quoted title held 100% of duration
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const dpr = ctx.canvas.width / w;
    ctx.scale(dpr, dpr);
    const boxW = w * 0.88;
    const boxH = 28;
    ctx.fillStyle = "#000000";
    ctx.fillRect((w - boxW) / 2, h / 2 - boxH / 2, boxW, boxH);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 ${Math.round(Math.max(9.5, w * 0.072))}px "Inter", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText('"Who ordered this?"', w / 2, h / 2 + 0.5);
    ctx.restore();
  } else if (arch === "gym-monologue") {
    // Sam Sulek: Moody blue-hour car windshield interior + calm drifting bokeh lights + raw zero music
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#101621");
    bg.addColorStop(0.55, "#1B222D");
    bg.addColorStop(1, "#0B0C0E");
    ctx.fillStyle = bg;
    ctx.fillRect(-20, -20, w + 40, h + 40);
    drawBokeh(ctx, w, h, t, 8, "240,185,115", 0.35);
    drawPersonSilhouette(ctx, w * 0.52, h * 0.68, Math.min(w, h) / 128, "#0A0A0B");
    // Car windshield frame lines
    ctx.strokeStyle = "rgba(8,8,9,0.85)";
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(0, h * 0.25); ctx.lineTo(w, h * 0.22); ctx.stroke();
  } else if (arch === "gawx-stopmotion") {
    // Gawx / Dan Mace: Vibrant primary color-blocked art canvas with 12fps playful shape snaps
    const stepT = Math.floor(t * 12) / 12;
    const palettes = [["#1B1538", "#FACC15", "#FB7185"], ["#0F2421", "#F59E0B", "#38BDF8"], ["#2A1215", "#FDE047", "#A78BFA"]];
    const p = palettes[cutNum % palettes.length];
    ctx.fillStyle = p[0];
    ctx.fillRect(-30, -30, w + 60, h + 60);

    // Bold color blocks
    ctx.fillStyle = p[1];
    ctx.fillRect(w * (0.1 + Math.sin(stepT * 2) * 0.04), h * 0.16, w * 0.34, h * 0.62);
    ctx.fillStyle = p[2];
    ctx.beginPath();
    ctx.arc(w * 0.68, h * (0.48 + Math.cos(stepT * 3) * 0.06), Math.min(w, h) * 0.26, 0, Math.PI * 2);
    ctx.fill();
    // Expressive black ink brush arc
    ctx.strokeStyle = "#0B0A0A";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w * 0.18, h * 0.72);
    ctx.quadraticCurveTo(w * 0.5, h * 0.12, w * 0.85, h * 0.65);
    ctx.stroke();
  } else if (arch === "dobrik-420") {
    // David Dobrik: High-energy wide multi-person squad silhouettes + iconic 04:20 countdown
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, cutNum % 2 === 0 ? "#24131B" : "#181C26");
    bg.addColorStop(1, "#0B0A0D");
    ctx.fillStyle = bg;
    ctx.fillRect(-30, -30, w + 60, h + 60);
    drawBokeh(ctx, w, h, t, 12, "255,215,175", 2.0);
    const bounce = Math.abs(Math.sin(t * 7)) * 5;
    drawPersonSilhouette(ctx, w * 0.25, h * 0.68 - bounce, Math.min(w, h) / 145, "#0D0B0E");
    drawPersonSilhouette(ctx, w * 0.52, h * 0.62 + bounce * 0.5, Math.min(w, h) / 132, "#09080A");
    drawPersonSilhouette(ctx, w * 0.78, h * 0.69 - bounce * 0.7, Math.min(w, h) / 148, "#0D0B0E");

    ctx.fillStyle = "#E54834";
    ctx.font = `700 ${Math.round(Math.min(w, h) * 0.1)}px ui-monospace, Menlo, monospace`;
    ctx.textAlign = "right";
    ctx.fillText(`BIT #${String((cutNum % 16) + 1).padStart(2, "0")} / 04:20`, w - 12, h * 0.28);
  } else if (arch === "split-5050" || arch === "desk-screen") {
    // Founder / Split-Screen: Glowing minimal code/UI left + warm human desk silhouette right
    ctx.fillStyle = "#101214";
    ctx.fillRect(-20, -20, w + 40, h + 40);
    // Left panel: animated code bars
    ctx.fillStyle = "#16191D";
    ctx.fillRect(0, 0, w * 0.52, h);
    for (let i = 0; i < 8; i++) {
      const lw = w * (0.14 + pseudoRand(i * 5 + Math.floor(t * 2)) * 0.28);
      ctx.fillStyle = i === Math.floor(t * 3) % 8 ? "#DDA13B" : "rgba(231,222,201,0.32)";
      ctx.fillRect(14, h * 0.18 + i * 16, lw, 5);
    }
    // Right panel: warm IRL desk glow
    const rightBg = ctx.createRadialGradient(w * 0.76, h * 0.45, 5, w * 0.76, h * 0.5, w * 0.35);
    rightBg.addColorStop(0, "#4A3722");
    rightBg.addColorStop(1, "#110F0D");
    ctx.fillStyle = rightBg;
    ctx.fillRect(w * 0.52, 0, w * 0.48, h);
    ctx.fillStyle = "#0E0D0C";
    ctx.fillRect(w * 0.52 - 1, 0, 2, h);
    drawPersonSilhouette(ctx, w * 0.76, h * 0.65, Math.min(w, h) / 140, "#0C0B0A");
  } else if (arch === "minidv-tape") {
    // Retro MiniDV 4:3 CRT scanlines + soft blue/green phosphor cast
    ctx.fillStyle = "#191C1A";
    ctx.fillRect(-20, -20, w + 40, h + 40);
    drawBokeh(ctx, w, h, t, 8, "180,220,195", 0.7);
    drawPersonSilhouette(ctx, w * 0.48, h * 0.62, Math.min(w, h) / 145, "#0E100E");
    // Scanlines
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1);
    ctx.fillStyle = "#8EE081";
    ctx.font = `700 10px ui-monospace, Menlo, monospace`;
    ctx.textAlign = "left";
    ctx.fillText("PLAY ▶  SP", 10, 28);
  } else if (arch === "food-macro") {
    // Mark Wiens: Warm sizzling embers + steam + appetizing amber dish glow
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.62, 6, w * 0.5, h * 0.5, w * 0.7);
    bg.addColorStop(0, "#7C3B14");
    bg.addColorStop(0.55, "#2C160C");
    bg.addColorStop(1, "#0F0A07");
    ctx.fillStyle = bg;
    ctx.fillRect(-20, -20, w + 40, h + 40);
    drawBokeh(ctx, w, h, t, 12, "255,165,70", 1.2);
    ctx.fillStyle = "#180F0A";
    ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.72, w * 0.28, h * 0.14, 0, 0, Math.PI * 2); ctx.fill();
  } else if (arch === "countdown-sprint") {
    // 24-Hour Sprint: Dark moody desk + large crisp ticking countdown timer
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#190E10");
    bg.addColorStop(1, "#0E0C0C");
    ctx.fillStyle = bg;
    ctx.fillRect(-20, -20, w + 40, h + 40);
    const remSec = Math.max(0, 86400 - Math.floor(t * 280));
    const hh = String(Math.floor(remSec / 3600)).padStart(2, "0");
    const mm = String(Math.floor((remSec % 3600) / 60)).padStart(2, "0");
    const ss = String(remSec % 60).padStart(2, "0");
    ctx.fillStyle = "#E54834";
    ctx.font = `700 ${Math.round(Math.min(w, h) * 0.22)}px ui-monospace, Menlo, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${hh}:${mm}:${ss}`, w / 2, h / 2);
  } else {
    // Rich tailored default cinema scene using creator's exact palette
    const [c1, c2, accent] = s.visual_scene?.palette || ["#141210", "#29221A", "#DDA13B"];
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, c1);
    bg.addColorStop(1, c2);
    ctx.fillStyle = bg;
    ctx.fillRect(-20, -20, w + 40, h + 40);
    drawBokeh(ctx, w, h, t, 8, "235,210,165", 0.9);
    drawPersonSilhouette(ctx, w * (0.48 + ((cutNum % 3) - 1) * 0.1), h * 0.65, Math.min(w, h) / 138, "rgba(10,9,8,0.8)");

    // Subtle accent kinetic line / horizon bar
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.5;
    ctx.fillRect(w * 0.12, h * 0.78, w * (0.2 + (beatPct / 100) * 0.56), 2);
    ctx.globalAlpha = 1;
  }

  ctx.restore();

  // Brief bright cut flash frame
  if (isCutFlash) {
    ctx.fillStyle = "rgba(255,248,232,0.16)";
    ctx.fillRect(0, 0, w, h);
  }

  // Subtle 24fps cinema letterbox matte on 16:9 widescreen cinematic styles
  if (s.format.aspect !== "9:16" && s.format.fps === 24) {
    const bar = Math.round(h * 0.055);
    ctx.fillStyle = "#060504";
    ctx.fillRect(0, 0, w, bar);
    ctx.fillRect(0, h - bar, w, bar);
  }

  // Film grain + vignette
  drawGrain(ctx, w, h, Math.floor(t * 24), 0.06);
  drawVignette(ctx, w, h, 0.52);

  // Subtle authentic camera viewfinder HUD (tiny tally + timecode + hairline audio needle)
  ctx.save();
  ctx.fillStyle = "#E54834";
  ctx.beginPath();
  ctx.arc(11, 13, 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(242,236,225,0.85)";
  ctx.font = `600 9.5px ui-monospace, Menlo, monospace`;
  ctx.textAlign = "right";
  ctx.fillText(fmtTC(t % Math.max(12, s.format.runtime_sec.ideal)), w - 9, 16);

  // Tiny bottom hairline audio meter
  const hasMusic = s.audio_rules.music_bed_db_under_voice > -90;
  const meterW = hasMusic ? 16 + Math.abs(Math.sin(t * 8 + s.id.length)) * 28 : 8 + Math.abs(Math.sin(t * 3)) * 8;
  ctx.fillStyle = "rgba(242,236,225,0.22)";
  ctx.fillRect(10, h - 10, 44, 2);
  ctx.fillStyle = hasMusic ? "#DDA13B" : "rgba(242,236,225,0.65)";
  ctx.fillRect(10, h - 10, meterW, 2);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(242,236,225,0.58)";
  ctx.fillText(`${String(cutNum).padStart(2, "0")}`, w - 9, h - 7);
  ctx.restore();
}

export function createCinemaEngine(getStyleById) {
  let rafId = null;
  let lastFrameTime = 0;
  let elapsed = 0;
  let playing = true;
  let speed = 1;
  const visible = new Set();
  const canvasStyleMap = new Map();
  let io = null;

  function resizeCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    return { w: rect.width, h: rect.height, dpr };
  }

  function renderOne(canvas, style, t) {
    const size = resizeCanvas(canvas);
    if (!size || !style) return;
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
    const asl = Math.max(0.9, style.cut_rules.avg_shot_length_sec);
    const localT = t % Math.max(12, style.format.runtime_sec.ideal);
    const cutNum = Math.floor(localT / asl) + 1;
    const cutAge = localT % asl;
    const beatPct = (localT / Math.max(12, style.format.runtime_sec.ideal)) * 100;
    drawScene(ctx, size.w, size.h, style, t, cutNum, cutAge, beatPct);
    ctx.restore();
  }

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    if (now - lastFrameTime < FRAME_MS) return;
    const dt = Math.min(0.1, (now - lastFrameTime) / 1000 || 0.04);
    lastFrameTime = now;
    if (playing) elapsed += dt * speed;

    for (const canvas of visible) {
      if (!canvas.isConnected) {
        visible.delete(canvas);
        continue;
      }
      const override = canvasStyleMap.get(canvas);
      const style = override || getStyleById(canvas.dataset.cinemaId);
      if (style) renderOne(canvas, style, elapsed);
    }
  }

  function ensureRunning() {
    if (!rafId) {
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  function observeAll(root = document) {
    if (io) io.disconnect();
    visible.clear();
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
      },
      { threshold: 0.02 }
    );
    root.querySelectorAll("canvas.cinema-canvas").forEach((c) => {
      io.observe(c);
      // Paint frame 0 immediately so nothing ever flashes blank
      const override = canvasStyleMap.get(c);
      const style = override || getStyleById(c.dataset.cinemaId);
      if (style) renderOne(c, style, elapsed);
    });
    ensureRunning();
  }

  function bindStyle(canvas, style) {
    if (!canvas || !style) return;
    canvasStyleMap.set(canvas, style);
    visible.add(canvas);
    renderOne(canvas, style, elapsed);
    ensureRunning();
  }

  function setPlaying(val) {
    playing = Boolean(val);
  }

  function setSpeed(val) {
    speed = Number(val) || 1;
  }

  function paintNow(canvas, style) {
    if (canvas && style) renderOne(canvas, style, elapsed);
  }

  return { observeAll, bindStyle, setPlaying, setSpeed, paintNow };
}
