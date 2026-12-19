// Chronological history of YouTube and short-form vlogging (2005 to 2026)
// plus 48 verified creators across YouTube, Reels/TikTok, and filmmaking.
// Pure ES module (zero Node imports) so Worker, Node tests, and browser share one source of truth.

export const VLOG_ERAS = [
  {
    "id": "2005-2012-bedroom",
    "years": "2005 to 2012",
    "title": "The Bedroom Diary Era",
    "vibe": "Lo-fi webcam honesty and the birth of the YouTube jump cut.",
    "camera_tech": "Built-in webcams, Flip cameras, early 360p and 480p Handycam camcorders.",
    "editing_leap": "Jump cuts started in iMovie and Windows Movie Maker to strip breaths without rewriting scripts.",
    "audio_signature": "Built-in room mic, zero background music, candid vocal intimacy.",
    "pioneers": [
      "Charles Trippy",
      "Early Daily Vloggers",
      "Hank & John Green"
    ],
    "mapped_style_ids": [
      "V-11",
      "V-12"
    ]
  },
  {
    "id": "2013-2016-daily",
    "years": "2013 to 2016",
    "title": "Golden Age & Daily Vlogs",
    "vibe": "Daily upload schedules turning ordinary routines into ongoing reality series.",
    "camera_tech": "Canon 70D DSLR (flip screen, Dual Pixel AF), Joby GorillaPod, Rode VideoMic Pro.",
    "editing_leap": "Standard daily vlog grammar: cold open, indie pop beds, timelapses, and end-of-day wrap.",
    "audio_signature": "Upbeat indie tracks ducked under energetic daily narration.",
    "pioneers": [
      "ShayCarl",
      "Roman Atwood",
      "Casey Neistat"
    ],
    "mapped_style_ids": [
      "V-06",
      "V-09",
      "V-18"
    ]
  },
  {
    "id": "2015-2019-cinematic",
    "years": "2015 to 2019",
    "title": "The Cinematic Filmmaker Era",
    "vibe": "Every mundane errand filmed and scored like a compact short film.",
    "camera_tech": "Sony Alpha mirrorless, gimbals, DJI drones, variable ND filters, fast primes.",
    "editing_leap": "Whip-pans, match cuts on motion, 60fps to 24fps speed ramps, Foley sound design, and film LUT grading.",
    "audio_signature": "Beat-synced boom-bap drops layered with real street Foley and subtle whooshes.",
    "pioneers": [
      "Casey Neistat",
      "Peter McKinnon",
      "Sam Kolder",
      "Dan Mace",
      "Van Neistat"
    ],
    "mapped_style_ids": [
      "V-01",
      "V-03",
      "V-21",
      "V-26",
      "V-27",
      "V-30",
      "V-37"
    ]
  },
  {
    "id": "2017-2021-squad-hypercut",
    "years": "2017 to 2021",
    "title": "Squad Chaos & Hyper-Cut Era",
    "vibe": "Fast group chemistry, 4:20 micro-bit montages, and zero wasted frames.",
    "camera_tech": "Wide 16mm to 24mm handheld rigs, multi-cam phones, studio warehouses.",
    "editing_leap": "Tight 1.8s to 2.3s average shot length, smash cuts on peak laughs, deadpan zoom-ins.",
    "audio_signature": "Loud normalized banter, abrupt music drops on awkward beats, punchline stings.",
    "pioneers": [
      "David Dobrik",
      "Beta Squad",
      "Yes Theory",
      "Airrack"
    ],
    "mapped_style_ids": [
      "V-05",
      "V-08",
      "V-22",
      "V-28",
      "V-31",
      "V-32",
      "V-33"
    ]
  },
  {
    "id": "2021-2025-anti-vlog-retention",
    "years": "2021 to 2025",
    "title": "Anti-Vlogger & Story Split",
    "vibe": "Split into raw unpolished honesty on one side and high-stakes narrative quests on the other.",
    "camera_tech": "iPhone rear cameras, retro CCD digicams, dual wireless lav mics.",
    "editing_leap": "Emma Chamberlain zoom-roasts, Sam Sulek uncut car monologues, and Ryan Trahan open-loop quests.",
    "audio_signature": "Either pure room tone (-14.6 LUFS, zero music) or multi-act cinematic tension scores.",
    "pioneers": [
      "Emma Chamberlain",
      "Sam Sulek",
      "Ryan Trahan",
      "Life of Riza",
      "Johnny Harris",
      "Matt D'Avella"
    ],
    "mapped_style_ids": [
      "V-02",
      "V-07",
      "V-10",
      "V-19",
      "V-20",
      "V-29",
      "V-34",
      "V-35",
      "V-36",
      "V-38"
    ]
  },
  {
    "id": "2024-2026-vertical-ai-native",
    "years": "2024 to 2026",
    "title": "Vertical, Reels & AI-Native Era",
    "vibe": "Short-form hooks, founder logs, measured 9:16 candids, and programmable cut pipelines.",
    "camera_tech": "Vertical 9:16 phones, Osmo Pocket 3, OBS split tracks, WhisperX and FFmpeg pipelines.",
    "editing_leap": "Programmatic silence cuts, 6s hook captions, locked center quotes, and MCP style templates.",
    "audio_signature": "Crisp close lavs (-14 LUFS) or measured room candids (-14.6 LUFS).",
    "pioneers": [
      "Devin Jatho",
      "Alix Earle",
      "Ryan Magin",
      "Dan Koe",
      "Caleb Simpson",
      "Drey Thomas"
    ],
    "mapped_style_ids": [
      "V-04",
      "V-13",
      "V-14",
      "V-15",
      "V-16",
      "V-17",
      "V-23",
      "V-24",
      "V-25",
      "V-39",
      "V-40"
    ]
  }
];

export const CREATOR_DIRECTORY = [
  {
    "id": "casey-neistat",
    "name": "Casey Neistat",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-01",
    "youtube_url": "https://www.youtube.com/@casey",
    "handles": {
      "youtube": "@casey",
      "instagram": "@caseyneistat",
      "tiktok": "@caseyneistat"
    },
    "featured_video": {
      "youtube_id": "WxfZkMm3wcg",
      "title": "Make It Count",
      "thumbnail_url": "https://i.ytimg.com/vi/WxfZkMm3wcg/maxresdefault.jpg"
    },
    "signature_hook": "Drop mid-motion on a board or subway whip-pan straight into a sharp problem statement.",
    "camera_dna": "Wide 16mm to 24mm handheld, heavy tripod drop-downs, overhead tabletop inserts.",
    "editing_dna": "2.6s ASL, match cuts on physical movement, handwritten marker overlays, zero bloated intros.",
    "audio_dna": "Boom-bap snare loops synced to transit cuts plus raw NYC street transients.",
    "why_study": "Built the blueprint for modern cinematic daily vlogging using tight 3-act micro-stories."
  },
  {
    "id": "emma-chamberlain",
    "name": "Emma Chamberlain",
    "category": "youtube",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-20",
    "youtube_url": "https://www.youtube.com/@emmachamberlain",
    "handles": {
      "youtube": "@emmachamberlain",
      "instagram": "@emmachamberlain",
      "tiktok": "@emmachamberlain"
    },
    "featured_video": {
      "youtube_id": "IrKUfT6Br0A",
      "title": "AN ACCURATE COACHELLA VLOG",
      "thumbnail_url": "https://i.ytimg.com/vi/IrKUfT6Br0A/maxresdefault.jpg"
    },
    "signature_hook": "Camera propped inside a fridge or crooked car angle opening on a relatable disaster.",
    "camera_dna": "Casual handheld 4K, mundane tripod spots, honest unpolished framing.",
    "editing_dna": "Snappy 2.4s jump cuts, sudden 130% deadpan crop zooms, dry self-roasting center text.",
    "audio_dna": "Quirky jazz background abruptly hard-muted on awkward stares.",
    "why_study": "Replaced polished YouTube perfection with self-aware honesty and sharp comedic timing."
  },
  {
    "id": "devin-jatho",
    "name": "Devin Jatho",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-13",
    "youtube_url": "https://www.youtube.com/@devinjatho",
    "handles": {
      "youtube": "@devinjatho",
      "instagram": "@devinjatho",
      "tiktok": "@devinjatho"
    },
    "featured_video": {
      "youtube_id": "zBRbnwXk19M",
      "title": "The NEW Strategy to Get Millions of Views on Instagram",
      "thumbnail_url": "https://i.ytimg.com/vi/zBRbnwXk19M/maxresdefault.jpg"
    },
    "signature_hook": "Immediate frame-1 visual movement paired with a crisp outcome claim.",
    "camera_dna": "Clean 9:16 vertical lens with punchy transitions and tight lighting control.",
    "editing_dna": "High-retention cut rhythm snapped to sound design and clean visual proof cards.",
    "audio_dna": "Tactile transition SFX and clear compressed dialogue sitting above the bed.",
    "why_study": "Leading reference for structured Instagram Reels editing and hook engineering."
  },
  {
    "id": "alix-earle",
    "name": "Alix Earle",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-15",
    "youtube_url": "https://www.youtube.com/@alixearle",
    "handles": {
      "youtube": "@alixearle",
      "instagram": "@alix_earle",
      "tiktok": "@alixearle"
    },
    "featured_video": {
      "youtube_id": "Xo1cz2kJ9MY",
      "title": "Get Reale With Me",
      "thumbnail_url": "https://i.ytimg.com/vi/Xo1cz2kJ9MY/maxresdefault.jpg"
    },
    "signature_hook": "Start mid-routine doing makeup or packing while dropping an unfiltered story.",
    "camera_dna": "Close vertical mirror or desk phone framing with bright natural window light.",
    "editing_dna": "Tight breath-only jump cuts that keep real-time task motion flowing.",
    "audio_dna": "Raw room vocal with zero distracting music bed during storytelling peaks.",
    "why_study": "Shows why doing a real physical task makes talking-to-camera Reels feel like FaceTime."
  },
  {
    "id": "lexi-hidalgo",
    "name": "Lexi Hidalgo",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-15",
    "youtube_url": "https://www.youtube.com/watch?v=5tvD_aiF4g8",
    "handles": {
      "youtube": "@lexihidalgo",
      "instagram": "@lexihidalgo",
      "tiktok": "@lexihidalgo"
    },
    "featured_video": {
      "youtube_id": "5tvD_aiF4g8",
      "title": "Day in my life",
      "thumbnail_url": "https://i.ytimg.com/vi/5tvD_aiF4g8/maxresdefault.jpg"
    },
    "signature_hook": "Warm morning reset montage opening with honest reflection voiceover.",
    "camera_dna": "Handheld 9:16 lifestyle frames mixing coffee, fitness, and candid car talks.",
    "editing_dna": "Smooth morning-to-night diary cuts balanced with grounded spoken pacing.",
    "audio_dna": "Warm acoustic or indie beds tucked gently beneath calm narration.",
    "why_study": "Comfort-watch daily Reel format that builds loyalty without fake hype."
  },
  {
    "id": "monet-mcmichael",
    "name": "Monet McMichael",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-15",
    "youtube_url": "https://www.youtube.com/watch?v=DWRbBeR4vWU",
    "handles": {
      "youtube": "@monetmcmichael",
      "instagram": "@monetmcmichael",
      "tiktok": "@monetmcmichael"
    },
    "featured_video": {
      "youtube_id": "DWRbBeR4vWU",
      "title": "chit chat grwm girls talk",
      "thumbnail_url": "https://i.ytimg.com/vi/DWRbBeR4vWU/maxresdefault.jpg"
    },
    "signature_hook": "High-energy friendly greeting paired with fast outfit or glam reveal beats.",
    "camera_dna": "Crisp vertical framing with steady mirror setups and dynamic handheld cutaways.",
    "editing_dna": "Playful punch-in zooms, crisp product hold cuts, and upbeat conversational pace.",
    "audio_dna": "Natural enthusiastic room voice plus crisp Foley taps and light backing rhythm.",
    "why_study": "Great study in bridging short-form TikTok charisma into longer weekly vlogs."
  },
  {
    "id": "caleb-simpson",
    "name": "Caleb Simpson",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-25",
    "youtube_url": "https://www.youtube.com/@CalebSimpson",
    "handles": {
      "youtube": "@CalebSimpson",
      "instagram": "@calebwsimpson",
      "tiktok": "@calebsimpson"
    },
    "featured_video": {
      "youtube_id": "_T7Wpg7A_xw",
      "title": "This tiny NYC apartment goes for $650 a month!",
      "thumbnail_url": "https://i.ytimg.com/vi/_T7Wpg7A_xw/sddefault.jpg"
    },
    "signature_hook": "Open on the exact dollar question on the sidewalk before entering the space.",
    "camera_dna": "Handheld street POV walking directly into real interiors with wide framing.",
    "editing_dna": "Zero-fluff cold question, rapid room tour cuts, instant payoff number reveal.",
    "audio_dna": "Punchy handheld mic dialogue retaining authentic city room sound.",
    "why_study": "Most repeatable curiosity-loop street interview format in short-form history."
  },
  {
    "id": "ryan-magin",
    "name": "Ryan Magin",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-25",
    "youtube_url": "https://www.youtube.com/@RyanMagin",
    "handles": {
      "youtube": "@RyanMagin",
      "instagram": "@ryanmagin",
      "tiktok": "@ryanmagin"
    },
    "featured_video": {
      "youtube_id": "EE6fukZ9f-w",
      "title": "What Is A Visual Hook?",
      "thumbnail_url": "https://i.ytimg.com/vi/EE6fukZ9f-w/maxresdefault.jpg"
    },
    "signature_hook": "Bold curiosity question inside the first 2 seconds with zero wasted breath.",
    "camera_dna": "9:16 vertical primary framing that puts the guest front and center.",
    "editing_dna": "Tight 120ms silence trims, zoom punches on reactions, single-word pop captions.",
    "audio_dna": "Crisp street and room dialogue with restrained music under spoken hooks.",
    "why_study": "Sharp playbook for conversational short-form authority and visual hooks."
  },
  {
    "id": "dan-koe",
    "name": "Dan Koe",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-24",
    "youtube_url": "https://www.youtube.com/@thedankoe",
    "handles": {
      "youtube": "@thedankoe",
      "instagram": "@thedankoe",
      "tiktok": "@thedankoe"
    },
    "featured_video": {
      "youtube_id": "9Gwp-bqzxwQ",
      "title": "A Day In The Life Of Dan Koe",
      "thumbnail_url": "https://i.ytimg.com/vi/9Gwp-bqzxwQ/maxresdefault.jpg"
    },
    "signature_hook": "Calm contrarian thesis spoken over dark moody deep-work B-roll.",
    "camera_dna": "Minimal dark monochrome studio setups mixed with clean outdoor walking clips.",
    "editing_dna": "Measured calm cuts paired with clean typography and proof-drop structure.",
    "audio_dna": "Low minimal ambient bed supporting clear low-register narration.",
    "why_study": "Turns everyday solo founder routines into focused authority content."
  },
  {
    "id": "caleb-ralston",
    "name": "Caleb Ralston",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-24",
    "youtube_url": "https://www.youtube.com/watch?v=Ch4Sl0POBhU",
    "handles": {
      "youtube": "@calebralston",
      "instagram": "@calebralston",
      "tiktok": "@calebralston"
    },
    "featured_video": {
      "youtube_id": "Ch4Sl0POBhU",
      "title": "How to Build a Personal Brand",
      "thumbnail_url": "https://i.ytimg.com/vi/Ch4Sl0POBhU/maxresdefault.jpg"
    },
    "signature_hook": "Direct operator takeaway backed by real backstage creator systems.",
    "camera_dna": "Balanced two-camera office and studio shots with clean documentary framing.",
    "editing_dna": "Crisp jump cuts on spoken beats with clear proof overlays.",
    "audio_dna": "Close clean lavalier mix normalized for mobile speakers.",
    "why_study": "Practical modern standard for founder and strategist personal-brand content."
  },
  {
    "id": "kallmekris",
    "name": "KallMeKris",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-08",
    "youtube_url": "https://www.youtube.com/watch?v=SwAD8NzExJw",
    "handles": {
      "youtube": "@kallmekris",
      "instagram": "@kallmekris",
      "tiktok": "@kallmekris"
    },
    "featured_video": {
      "youtube_id": "SwAD8NzExJw",
      "title": "Day in my Life",
      "thumbnail_url": "https://i.ytimg.com/vi/SwAD8NzExJw/maxresdefault.jpg"
    },
    "signature_hook": "Immediate deadpan face reaction cutting rapidly into chaotic daily energy.",
    "camera_dna": "Close expressive framing built for facial micro-reactions in vertical and wide.",
    "editing_dna": "Rapid comedic timing cuts with punchy zoom accents on punchlines.",
    "audio_dna": "Crisp room vocals paired with quick silence drops before jokes land.",
    "why_study": "Shows how comedic pacing translates cleanly between TikTok sketches and full vlogs."
  },
  {
    "id": "brandon-li",
    "name": "Brandon Li",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-14",
    "youtube_url": "https://www.youtube.com/@BrandonLiUnscripted",
    "handles": {
      "youtube": "@BrandonLiUnscripted",
      "instagram": "@brandonli_film",
      "tiktok": "@brandonli"
    },
    "featured_video": {
      "youtube_id": "dKkq6GeBWxs",
      "title": "How to Film Your Day Cinematically with Osmo Pocket 4P",
      "thumbnail_url": "https://i.ytimg.com/vi/dKkq6GeBWxs/maxresdefault.jpg"
    },
    "signature_hook": "Fluid one-take gimbal or pocket-cam glide tying objects to human reaction.",
    "camera_dna": "Ultra-mobile Osmo Pocket and mirrorless handheld moves through tight spaces.",
    "editing_dna": "Deliberate match-on-action flow where camera motion motivates every cut.",
    "audio_dna": "Layered environmental ambiance grounding fast travel montages.",
    "why_study": "Demonstrates how tiny pocket cameras deliver cinema framing on real streets."
  },
  {
    "id": "drey-thomas",
    "name": "Drey Thomas",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-14",
    "youtube_url": "https://www.instagram.com/itisdrey",
    "handles": {
      "youtube": "@itisdrey",
      "instagram": "@itisdrey",
      "tiktok": "@dreydrey9000"
    },
    "featured_video": {
      "youtube_id": "dKkq6GeBWxs",
      "title": "Measured Handheld Micro-Vlog Reference",
      "thumbnail_url": "https://i.ytimg.com/vi/dKkq6GeBWxs/maxresdefault.jpg"
    },
    "signature_hook": "Moving phone close-up on the physical object with one locked centered black-box quote.",
    "camera_dna": "9:16 vertical moving phone: object to people reacting to object close-up.",
    "editing_dna": "Measured ~28s spec, ~1 cut every 10s, zero hyper-cutting, zero karaoke clutter.",
    "audio_dna": "Exact -14.6 LUFS natural room sound with zero background music.",
    "why_study": "Proof that restraint and authentic room realism outperform noisy short-form templates."
  },
  {
    "id": "van-neistat",
    "name": "Van Neistat",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-26",
    "youtube_url": "https://www.youtube.com/@vanneistat",
    "handles": {
      "youtube": "@vanneistat",
      "instagram": "@vanneistat",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "C8BsOTAol_o",
      "title": "Tickets, A Necktie & 26 Years of Footage",
      "thumbnail_url": "https://i.ytimg.com/vi/C8BsOTAol_o/maxresdefault.jpg"
    },
    "signature_hook": "Tactile workshop action paired with a handwritten cardboard chapter title.",
    "camera_dna": "Locked overhead workbench shots with warm 16mm-inspired composition.",
    "editing_dna": "4.6s ASL, thoughtful pauses, physical cardboard slates, calm essay pacing.",
    "audio_dna": "Dry authoritative voiceover, real workshop Foley, vintage jazz drops.",
    "why_study": "Analog craft and clear philosophy stand out sharply against synthetic feeds."
  },
  {
    "id": "peter-mckinnon",
    "name": "Peter McKinnon",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-21",
    "youtube_url": "https://www.youtube.com/@PeterMcKinnon",
    "handles": {
      "youtube": "@PeterMcKinnon",
      "instagram": "@petermckinnon",
      "tiktok": "@petermckinnon"
    },
    "featured_video": {
      "youtube_id": "5PXCa6RCG28",
      "title": "8 Camera HACKS in 90 SECONDS!",
      "thumbnail_url": "https://i.ytimg.com/vi/5PXCa6RCG28/maxresdefault.jpg"
    },
    "signature_hook": "Fast 60fps to 24fps speed-ramped macro B-roll snapping straight to bass hits.",
    "camera_dna": "Fast f/1.4 primes, orbital push-ins, moody rim-lit practical lighting.",
    "editing_dna": "2.9s ASL, optical-flow speed ramps, directional whip wipes.",
    "audio_dna": "Crisp Foley clicks and snaps layered over punchy electronic beds.",
    "why_study": "Benchmark for making everyday gear and studio craft look rich and tactile."
  },
  {
    "id": "sam-kolder",
    "name": "Sam Kolder",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-21",
    "youtube_url": "https://www.youtube.com/@koldercreative",
    "handles": {
      "youtube": "@koldercreative",
      "instagram": "@samkolder",
      "tiktok": "@samkolder"
    },
    "featured_video": {
      "youtube_id": "QJbpJQscn9E",
      "title": "KOLD - My Year 2016",
      "thumbnail_url": "https://i.ytimg.com/vi/QJbpJQscn9E/maxresdefault.jpg"
    },
    "signature_hook": "Clean speed-ramp hyperlapse landing precisely on a musical drop.",
    "camera_dna": "Ultra-wide 16mm gimbal and drone sweeps plus 120fps slow-motion inserts.",
    "editing_dna": "Beat-locked speed ramps, masking transitions, bold teal and amber grading.",
    "audio_dna": "Atmospheric risers, wind and water Foley, dramatic electronic drops.",
    "why_study": "Pushed travel transition craft and visual grading into commercial territory."
  },
  {
    "id": "gawx",
    "name": "Gawx",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-27",
    "youtube_url": "https://www.youtube.com/@GawxArt",
    "handles": {
      "youtube": "@GawxArt",
      "instagram": "@gawx_art",
      "tiktok": "@gawxart"
    },
    "featured_video": {
      "youtube_id": "LX_4HSqMX5g",
      "title": "THE CREATIVE PROCESS, a film by Gawx",
      "thumbnail_url": "https://i.ytimg.com/vi/LX_4HSqMX5g/maxresdefault.jpg"
    },
    "signature_hook": "Rapid stop-motion burst snapping cleanly into bold color-blocked motion.",
    "camera_dna": "Vibrant color-blocked framing, rhythmic whip tilts, overhead timelapses.",
    "editing_dna": "2.2s ASL, 12fps stop-motion bursts, clean object match cuts.",
    "audio_dna": "High-energy indie and funk stems locked tightly to visual strokes.",
    "why_study": "Turns solitary making and art progression into kinetic visual storytelling."
  },
  {
    "id": "dan-mace",
    "name": "Dan Mace",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-27",
    "youtube_url": "https://www.youtube.com/@danmace",
    "handles": {
      "youtube": "@danmace",
      "instagram": "@danmace",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "cRxRLG5K1jg",
      "title": "GETTING TO 368",
      "thumbnail_url": "https://i.ytimg.com/vi/cRxRLG5K1jg/maxresdefault.jpg"
    },
    "signature_hook": "Visual metaphor cold open cutting between wide human scale and micro texture.",
    "camera_dna": "Handheld intimacy blended with experimental framing and bold color.",
    "editing_dna": "Fast-to-slow rhythm shifts where visual metaphors answer narration.",
    "audio_dna": "Deep immersive soundscapes swelling into emotional vocal peaks.",
    "why_study": "Bridged daily vlogging with emotionally charged short filmmaking."
  },
  {
    "id": "sam-sulek",
    "name": "Sam Sulek",
    "category": "youtube",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-19",
    "youtube_url": "https://www.youtube.com/@sam_sulek",
    "handles": {
      "youtube": "@sam_sulek",
      "instagram": "@sam_sulek",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "I3wI-DWb0Vg",
      "title": "Light Shoulder Pump",
      "thumbnail_url": "https://i.ytimg.com/vi/I3wI-DWb0Vg/maxresdefault.jpg"
    },
    "signature_hook": "Propped parked-car frame starting mid-thought with zero graphics or music.",
    "camera_dna": "Single propped phone or handheld lens, everyday lighting, zero staging.",
    "editing_dna": "11.5s ASL, minimal cuts stripping only wobble and rare dead pauses.",
    "audio_dna": "Pure natural car and room voice at -14.5 LUFS with zero music.",
    "why_study": "Clear proof that consistent honesty beats flashy editing tricks."
  },
  {
    "id": "ryan-trahan",
    "name": "Ryan Trahan",
    "category": "youtube",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-07",
    "youtube_url": "https://www.youtube.com/@ryantrahan",
    "handles": {
      "youtube": "@ryantrahan",
      "instagram": "@ryantrahan",
      "tiktok": "@ryantrahan"
    },
    "featured_video": {
      "youtube_id": "Py_tOOG99Hw",
      "title": "I crossed America with $0.01",
      "thumbnail_url": "https://i.ytimg.com/vi/Py_tOOG99Hw/maxresdefault.jpg"
    },
    "signature_hook": "Absurd simple constraint stated in 10 seconds with a live win/lose counter.",
    "camera_dna": "Immersion-first 24mm handheld focused on expressive stranger moments.",
    "editing_dna": "2.7s ASL, open-loop goals every 90s, live HUD and map trackers.",
    "audio_dna": "Playful pizzicato shifting to tension pulse and hard silence drops.",
    "why_study": "Modern retention storytelling showing how clear stakes outlast big budgets."
  },
  {
    "id": "david-dobrik",
    "name": "David Dobrik",
    "category": "youtube",
    "era": "2017-2021-squad-hypercut",
    "style_id": "V-28",
    "youtube_url": "https://www.youtube.com/@DavidDobrik",
    "handles": {
      "youtube": "@DavidDobrik",
      "instagram": "@daviddobrik",
      "tiktok": "@daviddobrik"
    },
    "featured_video": {
      "youtube_id": "oy80-T0JJtA",
      "title": "SURPRISING BEST FRIENDS WITH 3 NEW CARS!",
      "thumbnail_url": "https://i.ytimg.com/vi/oy80-T0JJtA/maxresdefault.jpg"
    },
    "signature_hook": "Zero greeting. Drop straight into the peak laugh inside 2 seconds.",
    "camera_dna": "Wide 16mm to 24mm handheld catching three to five reacting faces at once.",
    "editing_dna": "Signature 4:20 runtime, 1.8s ASL, smash cuts right on the punchline.",
    "audio_dna": "Normalized group laughter with zero filler setup dialogue.",
    "why_study": "Highest-density comedy montage structure in YouTube history."
  },
  {
    "id": "johnny-harris",
    "name": "Johnny Harris",
    "category": "filmmaker",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-03",
    "youtube_url": "https://www.youtube.com/@johnnyharris",
    "handles": {
      "youtube": "@johnnyharris",
      "instagram": "@johnnyharris",
      "tiktok": "@johnnyharris"
    },
    "featured_video": {
      "youtube_id": "20CgG5pUv9Q",
      "title": "How One River Built Egypt",
      "thumbnail_url": "https://i.ytimg.com/vi/20CgG5pUv9Q/maxresdefault.jpg"
    },
    "signature_hook": "Historical or travel paradox backed immediately by animated maps and receipts.",
    "camera_dna": "Clean key-lit sit-down A-roll paired with textured field documentary shots.",
    "editing_dna": "4.1s ASL, numbered chapter slates, animated maps, 600ms L-cuts.",
    "audio_dna": "Multi-act investigative synth pulse resolving into warm reflective beds.",
    "why_study": "Blends personal travel vlogging with high-trust visual journalism."
  },
  {
    "id": "life-of-riza",
    "name": "Life of Riza",
    "category": "filmmaker",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-02",
    "youtube_url": "https://www.youtube.com/@lifeofriza",
    "handles": {
      "youtube": "@lifeofriza",
      "instagram": "@lifeofriza",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "m0FYJ3s67hg",
      "title": "Days Of Summer",
      "thumbnail_url": "https://i.ytimg.com/vi/m0FYJ3s67hg/maxresdefault.jpg"
    },
    "signature_hook": "Quiet morning window light held 6 seconds with pure ambient room sound.",
    "camera_dna": "Locked tripod 35mm and 50mm frames with soft natural sidelight.",
    "editing_dna": "7.5s ASL, calm deliberate holds, poetic diary captions.",
    "audio_dna": "Gentle felt piano plus tactile Foley and 35% silence.",
    "why_study": "Slow-cinema benchmark showing restraint drives deep watch time."
  },
  {
    "id": "matt-davella",
    "name": "Matt D'Avella",
    "category": "filmmaker",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-06",
    "youtube_url": "https://www.youtube.com/@mattdavella",
    "handles": {
      "youtube": "@mattdavella",
      "instagram": "@mattdavella",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "tG2GJZcBKOE",
      "title": "A Day in the Life of a Minimalist",
      "thumbnail_url": "https://i.ytimg.com/vi/tG2GJZcBKOE/maxresdefault.jpg"
    },
    "signature_hook": "Minimalist morning ritual framing one clear habit experiment.",
    "camera_dna": "Clean daylight skin tones, balanced tripod framing, architectural space.",
    "editing_dna": "3.8s ASL, 3-shot B-roll triplets, dry understated humor cuts.",
    "audio_dna": "Warm chill beds ducked to -20 dB under clean vocal mix.",
    "why_study": "Cleanest minimalist day-in-the-life framing template on YouTube."
  },
  {
    "id": "yes-theory",
    "name": "Yes Theory",
    "category": "youtube",
    "era": "2017-2021-squad-hypercut",
    "style_id": "V-22",
    "youtube_url": "https://www.youtube.com/@YesTheory",
    "handles": {
      "youtube": "@YesTheory",
      "instagram": "@yestheory",
      "tiktok": "@yestheory"
    },
    "featured_video": {
      "youtube_id": "00fGpWJ1r0g",
      "title": "Convincing Strangers at Airport to Fly Somewhere Else with us...",
      "thumbnail_url": "https://i.ytimg.com/vi/00fGpWJ1r0g/maxresdefault.jpg"
    },
    "signature_hook": "Cold approach to a stranger with real social tension and a bold ask.",
    "camera_dna": "Warm handheld 24mm two-shots framing both host and stranger clearly.",
    "editing_dna": "2.8s ASL, honest rejections early, clean subtitles, emotional finale.",
    "audio_dna": "Clean dual wireless mics plus warm acoustic adventure swells.",
    "why_study": "Shows how to make stranger-driven storytelling feel brave and genuine."
  },
  {
    "id": "mark-wiens",
    "name": "Mark Wiens",
    "category": "youtube",
    "era": "2013-2016-daily",
    "style_id": "V-09",
    "youtube_url": "https://www.youtube.com/@MarkWiens",
    "handles": {
      "youtube": "@MarkWiens",
      "instagram": "@migrationology",
      "tiktok": "@markwiens"
    },
    "featured_video": {
      "youtube_id": "0W9V5TTplDw",
      "title": "Best STREET FOOD in Mauritius!",
      "thumbnail_url": "https://i.ytimg.com/vi/0W9V5TTplDw/maxresdefault.jpg"
    },
    "signature_hook": "Sizzling macro steam shots leading into storefront sign and first-bite reaction.",
    "camera_dna": "Wide street context paired with tight food close-ups filling 70% of frame.",
    "editing_dna": "3.3s ASL, repeatable storefront to prep to bite to verdict loop.",
    "audio_dna": "Boosted crunch and sizzle Foley over clean regional grooves.",
    "why_study": "Repeatable travel food discovery structure built for long binge sessions."
  },
  {
    "id": "alex-hormozi",
    "name": "Alex Hormozi",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-10",
    "youtube_url": "https://www.youtube.com/@AlexHormozi",
    "handles": {
      "youtube": "@AlexHormozi",
      "instagram": "@hormozi",
      "tiktok": "@ahormozi"
    },
    "featured_video": {
      "youtube_id": "OHu1FY1R-x0",
      "title": "It took me 37 years to realize what I'll tell you in 18 minutes.",
      "thumbnail_url": "https://i.ytimg.com/vi/OHu1FY1R-x0/maxresdefault.jpg"
    },
    "signature_hook": "Direct contrarian claim on frame 1 spoken straight into the lens.",
    "camera_dna": "Tight simple walking or desk framing with zero visual clutter.",
    "editing_dna": "Strict silence trims, alternating micro-punch-ins, bold crisp captions.",
    "audio_dna": "Isolated vocal (-14 LUFS) with minimal or zero background music.",
    "why_study": "Proves sharp conviction and idea density carry both long and short vlogs."
  },
  {
    "id": "marc-lou",
    "name": "Marc Lou",
    "category": "youtube",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-04",
    "youtube_url": "https://www.youtube.com/watch?v=GxW4EShS8qM",
    "handles": {
      "youtube": "@marclou",
      "instagram": "@marclou",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "GxW4EShS8qM",
      "title": "I made my SaaS ready for AI agents (in San Francisco)",
      "thumbnail_url": "https://i.ytimg.com/vi/GxW4EShS8qM/maxresdefault.jpg"
    },
    "signature_hook": "Show real code, live deploy error, or metric screenshot inside 5 seconds.",
    "camera_dna": "Casual handheld founder camera interleaved with clean screen recordings.",
    "editing_dna": "Fast error-to-ship progression cutting dead coding time.",
    "audio_dna": "Clear upbeat bed ducked cleanly beneath dry humor narration.",
    "why_study": "Shows indie builders how to turn shipping software into watchable stories."
  },
  {
    "id": "kelly-wakasa",
    "name": "Kelly Wakasa",
    "category": "filmmaker",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-29",
    "youtube_url": "https://www.youtube.com/@kellywakasa",
    "handles": {
      "youtube": "@kellywakasa",
      "instagram": "@kellywakasa",
      "tiktok": "@kellywakasa"
    },
    "featured_video": {
      "youtube_id": "Ez2Utm4c35k",
      "title": "DO WHAT EXCITES",
      "thumbnail_url": "https://i.ytimg.com/vi/Ez2Utm4c35k/maxresdefault.jpg"
    },
    "signature_hook": "High-energy golden-hour sprint opening on one bold dream.",
    "camera_dna": "Loose kinetic wide handheld, rooftop pans, warm sunlit flares.",
    "editing_dna": "2.8s ASL, anthemic indie swells, honest late-night pause.",
    "audio_dna": "Driving indie rock drums plus natural street laugh ambience.",
    "why_study": "Carries Casey Neistat momentum into joyful coming-of-age storytelling."
  },
  {
    "id": "jesse-driftwood",
    "name": "Jesse Driftwood",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-30",
    "youtube_url": "https://www.youtube.com/@JesseDriftwood",
    "handles": {
      "youtube": "@JesseDriftwood",
      "instagram": "@jessedriftwood",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "iteHMISC2ds",
      "title": "Keep them watching",
      "thumbnail_url": "https://i.ytimg.com/vi/iteHMISC2ds/maxresdefault.jpg"
    },
    "signature_hook": "Instant curiosity question paired with crisp visual proof insert.",
    "camera_dna": "Clean 24mm f/1.8 studio shots mixed with tight handheld action.",
    "editing_dna": "2.5s ASL, tight 3-beat mini arcs, zero filler transitions.",
    "audio_dna": "Clean tactile percussion matched with sharp J-cut leads.",
    "why_study": "Sharpened modern daily vlogging around strict story retention."
  },
  {
    "id": "kara-and-nate",
    "name": "Kara and Nate",
    "category": "youtube",
    "era": "2017-2021-squad-hypercut",
    "style_id": "V-31",
    "youtube_url": "https://www.youtube.com/@KaraandNate",
    "handles": {
      "youtube": "@KaraandNate",
      "instagram": "@karaandnate",
      "tiktok": "@karaandnate"
    },
    "featured_video": {
      "youtube_id": "FuFv4iF8wgg",
      "title": "100th COUNTRY DOCUMENTARY",
      "thumbnail_url": "https://i.ytimg.com/vi/FuFv4iF8wgg/maxresdefault.jpg"
    },
    "signature_hook": "Peak destination reveal cutting into real travel costs and stakes.",
    "camera_dna": "Balanced duo two-shots paired with smooth establishing drone sweeps.",
    "editing_dna": "3.1s ASL, animated country maps, honest transit recaps.",
    "audio_dna": "Warm acoustic indie folk leaving room for real outdoor weather.",
    "why_study": "Blueprint for warm, bingeable couple travel documentaries."
  },
  {
    "id": "drew-binsky",
    "name": "Drew Binsky",
    "category": "youtube",
    "era": "2017-2021-squad-hypercut",
    "style_id": "V-32",
    "youtube_url": "https://www.youtube.com/@drewbinsky",
    "handles": {
      "youtube": "@drewbinsky",
      "instagram": "@drewbinsky",
      "tiktok": "@drewbinsky"
    },
    "featured_video": {
      "youtube_id": "yStZR_mmfrQ",
      "title": "I Traveled ALL 197 Countries!",
      "thumbnail_url": "https://i.ytimg.com/vi/yStZR_mmfrQ/maxresdefault.jpg"
    },
    "signature_hook": "Fast street walk introducing a surprising local story immediately.",
    "camera_dna": "Handheld shoulder-level two-shots alongside real locals.",
    "editing_dna": "2.7s ASL, clean subtitles for guests, quick location callouts.",
    "audio_dna": "Natural street chatter beneath restrained regional grooves.",
    "why_study": "Proves genuine curiosity and local voices carry global travel vlogs."
  },
  {
    "id": "danny-duncan",
    "name": "Danny Duncan",
    "category": "youtube",
    "era": "2017-2021-squad-hypercut",
    "style_id": "V-33",
    "youtube_url": "https://www.youtube.com/@DannyDuncan69",
    "handles": {
      "youtube": "@DannyDuncan69",
      "instagram": "@dannyduncan69",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "GxCP5vQkae0",
      "title": "I Visited The Craziest City in America!",
      "thumbnail_url": "https://i.ytimg.com/vi/GxCP5vQkae0/maxresdefault.jpg"
    },
    "signature_hook": "Drop directly into an absurd unscripted road-trip moment.",
    "camera_dna": "Wide 16mm run-and-gun catching full group reactions.",
    "editing_dna": "2.3s ASL, abrupt smash cuts right on peak laughs.",
    "audio_dna": "Raw unfiltered shotgun audio with minimal music beds.",
    "why_study": "Skate-video honesty turned into massive modern road-trip vlogs."
  },
  {
    "id": "max-fosh",
    "name": "Max Fosh",
    "category": "youtube",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-34",
    "youtube_url": "https://www.youtube.com/@MaxFosh",
    "handles": {
      "youtube": "@MaxFosh",
      "instagram": "@max.fosh",
      "tiktok": "@maxfosh"
    },
    "featured_video": {
      "youtube_id": "0HCnnHnpJOU",
      "title": "I Did The Crossword With City Bankers",
      "thumbnail_url": "https://i.ytimg.com/vi/0HCnnHnpJOU/maxresdefault.jpg"
    },
    "signature_hook": "Explain one absurd legal loophole with earnest deadpan delivery.",
    "camera_dna": "Clean symmetrical desk framing plus sneaky wide street coverage.",
    "editing_dna": "2.6s ASL, crisp evidence overlays, held awkward silence beats.",
    "audio_dna": "Cheeky pizzicato strings dropping dead on objections.",
    "why_study": "Cleverest modern stunt storytelling with tight comedic payoff."
  },
  {
    "id": "michelle-khare",
    "name": "Michelle Khare",
    "category": "filmmaker",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-35",
    "youtube_url": "https://www.youtube.com/@MichelleKhare",
    "handles": {
      "youtube": "@MichelleKhare",
      "instagram": "@michellekhare",
      "tiktok": "@michellekhare"
    },
    "featured_video": {
      "youtube_id": "gVWg43uXQ_Y",
      "title": "I Tried Winning Nationals",
      "thumbnail_url": "https://i.ytimg.com/vi/gVWg43uXQ_Y/maxresdefault.jpg"
    },
    "signature_hook": "Peak slow-mo exertion cutting back to honest Day 1 failure.",
    "camera_dna": "Sports-doc rim lighting, 60fps grit inserts, locked sit-down.",
    "editing_dna": "3.0s ASL, day-by-day escalation cards, emotional climax hold.",
    "audio_dna": "Heartbeat tension pulses, raw breathing Foley, orchestral swells.",
    "why_study": "Raises YouTube challenge vlogs to broadcast documentary craft."
  },
  {
    "id": "ur-mom-ashley",
    "name": "Ur Mom Ashley",
    "category": "youtube",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-36",
    "youtube_url": "https://www.youtube.com/@urmomashley",
    "handles": {
      "youtube": "@urmomashley",
      "instagram": "@urmomashley",
      "tiktok": "@urmomashley"
    },
    "featured_video": {
      "youtube_id": "VV8WIdm2zx4",
      "title": "day in my life LA vs. NYC vlog",
      "thumbnail_url": "https://i.ytimg.com/vi/VV8WIdm2zx4/maxresdefault.jpg"
    },
    "signature_hook": "Candid coffee or outfit chaos opening with honest humor.",
    "camera_dna": "Natural apartment kitchen tripod, mirrors, and subway walks.",
    "editing_dna": "2.9s ASL, playful deadpan zooms, warm friend chemistry.",
    "audio_dna": "Cozy indie pop muted fast for punchy roommate jokes.",
    "why_study": "Direct modern heir to Emma Chamberlain warm city diary vlogs."
  },
  {
    "id": "erik-conover",
    "name": "Erik Conover",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-37",
    "youtube_url": "https://www.youtube.com/@ErikConover",
    "handles": {
      "youtube": "@ErikConover",
      "instagram": "@erikconover",
      "tiktok": "@erikconover"
    },
    "featured_video": {
      "youtube_id": "T0WF7HDPOeM",
      "title": "NYC Apartment Hunting...AGAIN",
      "thumbnail_url": "https://i.ytimg.com/vi/T0WF7HDPOeM/maxresdefault.jpg"
    },
    "signature_hook": "Curtains parting onto a sharp blue-hour skyline reveal.",
    "camera_dna": "Ultra-wide level architectural gimbal glides through doorways.",
    "editing_dna": "3.4s ASL, clean forward motion matching, minimal titles.",
    "audio_dna": "Clean electronic downtempo and subtle urban ambience.",
    "why_study": "Cleanest solo NYC architectural and apartment tour cinematography."
  },
  {
    "id": "damon-dominique",
    "name": "Damon Dominique",
    "category": "youtube",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-38",
    "youtube_url": "https://www.youtube.com/@DamonDominique",
    "handles": {
      "youtube": "@DamonDominique",
      "instagram": "@damondominique",
      "tiktok": "@damondominique"
    },
    "featured_video": {
      "youtube_id": "h2EJ1hbLDG8",
      "title": "What a rEAL day in Paris looks like",
      "thumbnail_url": "https://i.ytimg.com/vi/h2EJ1hbLDG8/maxresdefault.jpg"
    },
    "signature_hook": "Sharp expectation-vs-reality joke filmed from a real city balcony.",
    "camera_dna": "Relaxed 28mm street essay framing in overcast daylight.",
    "editing_dna": "3.5s ASL, dry side-note captions, gentle reflection holds.",
    "audio_dna": "Vintage French jazz, cafe clatter, natural vocal breaths.",
    "why_study": "Blends indie film wit with brutally honest solo travel diaries."
  },
  {
    "id": "nara-smith",
    "name": "Nara Smith",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-39",
    "youtube_url": "https://www.youtube.com/@NaraSmith",
    "handles": {
      "youtube": "@NaraSmith",
      "instagram": "@naraaziza",
      "tiktok": "@naraaziza"
    },
    "featured_video": {
      "youtube_id": "pDvdkdrXtEc",
      "title": "the making of HOMEMADE",
      "thumbnail_url": "https://i.ytimg.com/vi/pDvdkdrXtEc/maxresdefault.jpg"
    },
    "signature_hook": "Calm whispered line contrasting an ordinary craving with luxury craft.",
    "camera_dna": "Locked minimalist 9:16 daylight macro shots of hands and prep.",
    "editing_dna": "3.2s ASL, slow mesmerizing tactile process cuts.",
    "audio_dna": "Pure close ASMR Foley under whispered narration with zero music.",
    "why_study": "Stops loud short-form feeds using extreme calm and craft."
  },
  {
    "id": "keith-lee",
    "name": "Keith Lee",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-40",
    "youtube_url": "https://www.youtube.com/watch?v=MEU8fT1GLPA",
    "handles": {
      "youtube": "",
      "instagram": "@keith_lee125",
      "tiktok": "@keith_lee125"
    },
    "featured_video": {
      "youtube_id": "MEU8fT1GLPA",
      "title": "Keith Lee Eats His Last Meal",
      "thumbnail_url": "https://i.ytimg.com/vi/MEU8fT1GLPA/maxresdefault.jpg"
    },
    "signature_hook": "Opening takeout box in windshield light and naming the spot immediately.",
    "camera_dna": "Single locked vertical parked-car frame.",
    "editing_dna": "4.5s ASL, minimal jump cuts, honest chewing pause kept.",
    "audio_dna": "Raw car acoustics with zero background music.",
    "why_study": "Proof that calm honesty beats hype yelling in short-form reviews."
  },
  {
    "id": "bretman-rock",
    "name": "Bretman Rock",
    "category": "youtube",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-36",
    "youtube_url": "https://www.youtube.com/@bretmanrock",
    "handles": {
      "youtube": "@bretmanrock",
      "instagram": "@bretmanrock",
      "tiktok": "@bretmanrock"
    },
    "featured_video": {
      "youtube_id": "P6TVhypUqa0",
      "title": "Philippines and Thailand SOLO Trip",
      "thumbnail_url": "https://i.ytimg.com/vi/P6TVhypUqa0/sddefault.jpg"
    },
    "signature_hook": "Unapologetic hilarious one-liner straight into colorful solo travel.",
    "camera_dna": "Expressive close handheld reactions with vibrant natural daylight.",
    "editing_dna": "Snappy reaction punch-ins paired with confident honest storytelling.",
    "audio_dna": "Punchy room vocal backed by playful upbeat island grooves.",
    "why_study": "Unmatched charisma bridging early Vine comedy into heartfelt travel vlogs."
  },
  {
    "id": "ben-brown",
    "name": "Ben Brown",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-01",
    "youtube_url": "https://www.youtube.com/@benbrown",
    "handles": {
      "youtube": "@benbrown",
      "instagram": "@mrbenbrown",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "Cniqsc9QfDo",
      "title": "ARCTIC - Visual Vibes",
      "thumbnail_url": "https://i.ytimg.com/vi/Cniqsc9QfDo/maxresdefault.jpg"
    },
    "signature_hook": "Silent sweeping landscape montage before the first spoken word.",
    "camera_dna": "Wide cinematic mirrorless pans and crisp atmospheric timelapses.",
    "editing_dna": "Rhythmic Visual Vibes montages anchored by calm daily updates.",
    "audio_dna": "Ambient chill-electronic builds with raw wind and ocean Foley.",
    "why_study": "Co-pioneered the classic daily cinematic travel vlog alongside Casey Neistat."
  },
  {
    "id": "funforlouis",
    "name": "FunForLouis",
    "category": "youtube",
    "era": "2013-2016-daily",
    "style_id": "V-31",
    "youtube_url": "https://www.youtube.com/@FunForLouis",
    "handles": {
      "youtube": "@FunForLouis",
      "instagram": "@funforlouis",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "BbyiDupXrhs",
      "title": "Best Flight Ever! | Daily Vlogs 187",
      "thumbnail_url": "https://i.ytimg.com/vi/BbyiDupXrhs/maxresdefault.jpg"
    },
    "signature_hook": "Warm daily greeting leaping into a global flight or road adventure.",
    "camera_dna": "Classic flip-screen DSLR handheld capturing bright community life.",
    "editing_dna": "Consistent daily cadence pairing travel montages with honest wraps.",
    "audio_dna": "Upbeat acoustic/indie tracks defining the golden daily-vlog era.",
    "why_study": "Helped standardize modern daily travel vlogging years before smartphones caught up."
  },
  {
    "id": "sara-dietschy",
    "name": "Sara Dietschy",
    "category": "youtube",
    "era": "2015-2019-cinematic",
    "style_id": "V-04",
    "youtube_url": "https://www.youtube.com/@saradietschy",
    "handles": {
      "youtube": "@saradietschy",
      "instagram": "@saradietschy",
      "tiktok": "@saradietschy"
    },
    "featured_video": {
      "youtube_id": "ONOiEe0VpY0",
      "title": "SOMETHING I'VE ALWAYS WANTED TO DO!",
      "thumbnail_url": "https://i.ytimg.com/vi/ONOiEe0VpY0/maxresdefault.jpg"
    },
    "signature_hook": "NYC creator energy diving straight into gear, studio, and creative builds.",
    "camera_dna": "Clean overhead desk B-roll blended with lively handheld studio walks.",
    "editing_dna": "Snappy tech-meets-lifestyle rhythm keeping pacing bright and approachable.",
    "audio_dna": "Crisp studio mic paired with energetic indie-pop beds.",
    "why_study": "Bridges Casey-inspired creative vlogging with modern tech and studio builds."
  },
  {
    "id": "matti-haapoja",
    "name": "Matti Haapoja",
    "category": "filmmaker",
    "era": "2015-2019-cinematic",
    "style_id": "V-21",
    "youtube_url": "https://www.youtube.com/@MattiHaapoja",
    "handles": {
      "youtube": "@MattiHaapoja",
      "instagram": "@mattihaapoja",
      "tiktok": ""
    },
    "featured_video": {
      "youtube_id": "zTWCCcJAsA4",
      "title": "5 Easy Steps To Make A Cinematic Travel Film",
      "thumbnail_url": "https://i.ytimg.com/vi/zTWCCcJAsA4/maxresdefault.jpg"
    },
    "signature_hook": "Crisp speed-ramped travel sequence opening straight into lesson value.",
    "camera_dna": "Wide dramatic outdoor landscapes with crisp 60fps slow motion.",
    "editing_dna": "Whip transitions, moody film LUTs, and punchy sound-design hits.",
    "audio_dna": "Deep cinematic hits, atmospheric risers, and tactile Foley.",
    "why_study": "Key voice in turning commercial filmmaking techniques into daily vlog tools."
  },
  {
    "id": "jenn-im",
    "name": "Jenn Im",
    "category": "youtube",
    "era": "2021-2025-anti-vlog-retention",
    "style_id": "V-36",
    "youtube_url": "https://www.youtube.com/@jennim",
    "handles": {
      "youtube": "@jennim",
      "instagram": "@imjennim",
      "tiktok": "@imjennim"
    },
    "featured_video": {
      "youtube_id": "DOFXdI3C6sQ",
      "title": "Cozy Day In My Life",
      "thumbnail_url": "https://i.ytimg.com/vi/DOFXdI3C6sQ/maxresdefault.jpg"
    },
    "signature_hook": "Warm morning kitchen light paired with comforting reflection.",
    "camera_dna": "Soft daylight interior tripod shots and expressive handheld chats.",
    "editing_dna": "Calm comforting pacing mixing cooking, fashion, and honest Q&A.",
    "audio_dna": "Gentle acoustic and lo-fi tracks mixed softly beneath voice.",
    "why_study": "Sets the warm aesthetic standard for honest lifestyle day-in-the-life vlogs."
  },
  {
    "id": "devon-rodriguez",
    "name": "Devon Rodriguez",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-25",
    "youtube_url": "https://www.youtube.com/@DevonRodriguezArt",
    "handles": {
      "youtube": "@DevonRodriguezArt",
      "instagram": "@devonrodriguezart1",
      "tiktok": "@devonrodriguezart1"
    },
    "featured_video": {
      "youtube_id": "MTUgyklPudc",
      "title": "Drawing strangers realistically in NYC",
      "thumbnail_url": "https://i.ytimg.com/vi/MTUgyklPudc/sddefault.jpg"
    },
    "signature_hook": "Close pencil stroke on subway train cutting to real stranger reaction.",
    "camera_dna": "Vertical 9:16 subway POV jumping between sketchbook and subject face.",
    "editing_dna": "Silent progression builds ending in raw unscripted reveal smile.",
    "audio_dna": "Ambient subway track noise swelling into warm emotional track.",
    "why_study": "Mastery of visual payoff curiosity loops with real New York strangers."
  },
  {
    "id": "zach-king",
    "name": "Zach King",
    "category": "reels",
    "era": "2024-2026-vertical-ai-native",
    "style_id": "V-27",
    "youtube_url": "https://www.youtube.com/@ZachKing",
    "handles": {
      "youtube": "@ZachKing",
      "instagram": "@zachking",
      "tiktok": "@zachking"
    },
    "featured_video": {
      "youtube_id": "Q_Y0S5c4j4M",
      "title": "Zach King's Best MAGIC VIDEOS of 2026",
      "thumbnail_url": "https://i.ytimg.com/vi/Q_Y0S5c4j4M/maxresdefault.jpg"
    },
    "signature_hook": "Ordinary action instantly flips reality via seamless match-cut illusion.",
    "camera_dna": "Locked tripod practical frames engineered for pixel-accurate jump cuts.",
    "editing_dna": "Frame-exact masking, speed ramps, and tight looping payoff beats.",
    "audio_dna": "Playful Foley pop effects anchoring every visual trick.",
    "why_study": "All-time benchmark for creative match-cut editing and short-form replay value."
  }
];
