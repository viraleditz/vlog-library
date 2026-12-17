// Single source of truth for Vlog Studio (vlog.dreytools.com) — Viral Editz.
// 6 style families, 18 deeply analyzed vlog styles (V-01 through V-18).

export const FAMILIES = [
  {
    id: "cinematic-story",
    name: "Cinematic & Visual Story",
    description: "Designed motion, intentional lighting, music-led transitions, and visual essays."
  },
  {
    id: "builder-routine",
    name: "Builder, Founder & Day-in-the-Life",
    description: "Shipping updates, sprint logs, and real work blended with personal stakes."
  },
  {
    id: "high-retention-youtube",
    name: "High-Retention YouTube Story",
    description: "Narrative arcs, escalating stakes, group chemistry, and discovery pacing."
  },
  {
    id: "raw-conversational",
    name: "Raw, Authentic & Conversational",
    description: "Low-friction handheld honesty, direct eye-line connection, and zero over-editing."
  },
  {
    id: "short-form-vertical",
    name: "Short-Form Vertical (9:16)",
    description: "Reels, Shorts, and TikTok vlog cuts built for first-frame retention and loops."
  },
  {
    id: "hybrid-ai-native",
    name: "Hybrid & AI-Native",
    description: "Screen capture, chapter cards, motion callouts, and high-compression recaps."
  }
];

export const STYLES = [
  {
    id: "V-01",
    slug: "kinetic-city",
    name: "Kinetic City / Narrative Montage",
    family: "cinematic-story",
    tagline: "Fast urban movement, whip-pan transitions, and beat-driven B-roll framing a spoken thesis.",
    best_for: [
      "City trips, studio moves, and creative reset days",
      "Turning an ordinary errand day into high-energy momentum",
      "Creators who shoot wide establishing frames and crisp sound bites"
    ],
    reference_feel: "Classic New York kinetic filmmaker style — propulsive acoustic/lo-fi percussion, wide handheld movement, and sharp narrative voiceover.",
    format: {
      aspect: "16:9",
      resolution: "3840x2160",
      fps: 24,
      runtime_sec: { min: 300, ideal: 540, max: 840 },
      platforms: ["YouTube"],
      retention_curve: "High opening spike via cold-open motion, steady sawtooth dips rescued every 45s by music drops."
    },
    effort: "planned",
    pacing: "fast",
    cut_rules: {
      avg_shot_length_sec: 2.6,
      cuts_per_min: 23,
      max_static_shot_sec: 4.5,
      silence_trim_ms: 250,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 450,
      primary_transition: "whip-pan & match-cut on motion",
      rhythm_note: "Cut on physical motion vectors (door swings, footsteps, camera lifts) and snare hits during montage bursts."
    },
    shot_recipe: {
      a_roll_pct: 40,
      b_roll_pct: 55,
      screen_or_graphic_pct: 5,
      b_roll_hold_sec: [1.2, 2.8],
      lens_feel: "16mm–24mm wide angle with visible parallax",
      camera_movement: "Fast walk-bys, tripod drop-downs, overhead tabletop inserts, low-angle street tracking",
      framing_notes: "Place subject slightly off-center with deep foreground pass-bys; never hold two static locked frames back-to-back."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -19,
      music_bed_db_solo: -7,
      sfx_density: "moderate",
      room_tone_keep: true,
      beat_sync: true,
      sound_notes: "Layer real street ambience (train rattle, crosswalk beep, coffee grinder) at -26 dB under beat-synced cuts; duck music aggressively on spoken punchlines."
    },
    visual_rules: {
      color_grade: "Crisp contrast, warm highlights, clean neutral-cool shadows (Kodak-inspired Rec.709)",
      caption_enabled: false,
      caption_style: "Minimalist white sans-serif location stamps only (no full-video burned captions)",
      caption_placement: "Lower-left safe margin for time/place stamps",
      max_words_per_line: 4,
      chapter_cards: "Full-bleed 1.5s visual title cards or marker-pen overlay notes",
      graphic_density: "Low-medium — location/time stamps and occasional scribbled map/checklist callout"
    },
    beats: [
      {
        id: "cold-open",
        label: "Motion Cold Open",
        color_role: "hook",
        pct_start: 0,
        pct_end: 8,
        goal: "Drop viewer mid-motion with an intriguing problem or destination in the first 5 seconds.",
        camera: "Tight action detail -> whip pan to face speaking mid-thought",
        cut_rule: "5–8 rapid cuts (<1.4s each) ending on a sudden silence drop",
        audio_cue: "High-impact ambient transient -> beat kick-in at 0:04",
        ai_instruction: "Extract the single sharpest curiosity line from transcript; precede it with 4 high-motion B-roll clips cut to 1.2s each."
      },
      {
        id: "setup-thesis",
        label: "Setup & Stakes",
        color_role: "setup",
        pct_start: 8,
        pct_end: 24,
        goal: "State what needs to happen today and why it matters before the clock runs out.",
        camera: "Wide tripod studio/desk shot interleaved with handheld prep B-roll",
        cut_rule: "Trim pauses >250ms; L-cut voice 450ms into prep shots",
        audio_cue: "Music bed enters at -19 dB under voice",
        ai_instruction: "Keep spoken thesis tight (under 75s); bridge every pause with 1.8s prep B-roll."
      },
      {
        id: "transit-montage",
        label: "Kinetic Transit",
        color_role: "broll",
        pct_start: 24,
        pct_end: 42,
        goal: "Carry energy across locations with visual rhythm and minimal talking.",
        camera: "Low street angles, subway doors, gear close-ups, horizon tilts",
        cut_rule: "Snap cuts directly to transient beats (1.0–2.0s per clip)",
        audio_cue: "Music swells to -7 dB solo; keep real SFX transients",
        ai_instruction: "Detect audio transients on selected track; snap unused high-motion B-roll clips onto downbeats."
      },
      {
        id: "friction-turn",
        label: "Obstacle & Pivot",
        color_role: "turn",
        pct_start: 42,
        pct_end: 72,
        goal: "Show the unexpected snag, delay, or tension that forces an adaptation.",
        camera: "Unpolished handheld eye-level + reactive close-ups",
        cut_rule: "Slow ASL slightly to 3.2s so emotion lands; cut music out at peak snag",
        audio_cue: "Drop music completely for 6–10s during authentic reaction",
        ai_instruction: "Flag sentiment/energy spike in transcript; mute music bed cleanly at silence gap before key reaction."
      },
      {
        id: "climax-payoff",
        label: "Resolution & Lesson",
        color_role: "payoff",
        pct_start: 72,
        pct_end: 92,
        goal: "Deliver the finished moment and distill the takeaway in one memorable line.",
        camera: "Hero wide shot + golden-hour detail inserts + direct-to-lens reflection",
        cut_rule: "Return to 2.2s montage rhythm, then hold final talking take 4s",
        audio_cue: "Music rises into final chorus; warm room ambience",
        ai_instruction: "Pair reflection voiceover with best unused beauty shots; hold final spoken sentence clean."
      },
      {
        id: "button-exit",
        label: "Hard Cut Button",
        color_role: "aroll",
        pct_start: 92,
        pct_end: 100,
        goal: "End sharply on a visual punchline or lingering frame before viewers click away.",
        camera: "Walk-away wide shot or clean object close-up",
        cut_rule: "Zero bloated outro; cut to black or end-screen on final beat",
        audio_cue: "Abrupt music tail or natural door-close SFX",
        ai_instruction: "Strip any 'thanks for watching / subscribe' ramble; end within 2s of final payoff line."
      }
    ],
    ai_editability: {
      score: 7,
      tier: "assisted",
      automated_pct: 70,
      ai_handles: [
        "Transcript-based A-roll assembly and <250ms silence removal",
        "Auto-tagging high-motion B-roll clips and snapping montage bursts to music beats",
        "L-cut/J-cut audio overlaps (450ms) and LUFS/ducking automation",
        "Generating timestamp/location lower-third cards"
      ],
      human_handles: [
        "Selecting the exact emotional snag moment and music drop timing",
        "Fine-tuning whip-pan directional match cuts within 2–3 frames",
        "Color matching indoor vs. daylight street footage"
      ],
      recommended_stack: ["WhisperX", "Gemini Vision B-roll tagger", "FFmpeg", "DaVinci Resolve / Premiere XML"],
      ffmpeg_hint: "silenceremove=stop_periods=-1:stop_duration=0.25:stop_threshold=-38dB + loudnorm=I=-14:TP=-1:LRA=9 + sidechaincompress ducking"
    },
    ai_steps: [
      { step: 1, title: "Ingest & Vision-Tag", owner: "AI", tool: "Gemini Vision / ffprobe", instruction: "Tag every clip by type (A-roll, motion B-roll, static detail, transit) and motion score." },
      { step: 2, title: "Tighten Spoken Spine", owner: "AI", tool: "WhisperX + LLM", instruction: "Trim silences >250ms, strip filler words, and order A-roll into Cold Open -> Setup -> Snag -> Payoff." },
      { step: 3, title: "Build Beat-Synced Montages", owner: "AI", tool: "Beat detector + FFmpeg", instruction: "Fill transit and payoff windows with 1.2–2.0s motion clips aligned to downbeats." },
      { step: 4, title: "Apply J/L Cuts & Ducking", owner: "AI", tool: "FFmpeg / Resolve XML", instruction: "Extend A-roll audio 450ms under adjacent B-roll; duck music to -19 dB under voice, -7 dB solo." },
      { step: 5, title: "Human Rhythm & Color Pass", owner: "Human", tool: "Resolve / Premiere", instruction: "Nudge match-cut frames, verify music-drop silence at the snag, and balance skin tones." }
    ],
    preshoot_checklist: [
      "Film 6+ physical movement transitions (walking past lens, door opening, placing camera on ground)",
      "Capture 10 wide tripod shots where you walk into and out of the frame",
      "Record 15+ close-up detail shots (1.5s+ clean hold each) of hands, screens, food, street signs",
      "Speak your thesis clearly while looking directly at the lens in quiet audio",
      "Grab 10 seconds of ambient street/room audio without talking"
    ],
    avoid: [
      "Talking head static on a tripod for more than 12 seconds without B-roll coverage",
      "Generic stock whooshes on every cut instead of natural physical movement",
      "Long 'hey guys welcome back to the channel' intros before showing motion",
      "Leaving flat un-ducked music competing with spoken dialogue"
    ]
  },

  {
    id: "V-02",
    slug: "slow-aesthetic",
    name: "Slow Aesthetic / Silent Mood",
    family: "cinematic-story",
    tagline: "Locked tripod frames, ASMR natural audio, gentle piano/ambient bed, and minimal text.",
    best_for: [
      "Solo mornings, studio craft, cooking, and calm reset vlogs",
      "Creators who prefer not to talk on camera in public",
      "High watch-time comfort viewing and weekend slow-living audiences"
    ],
    reference_feel: "Quiet cinema diary — unhurried locked-off compositions, tactile Foley sounds, soft poetic subtitles, and breathing room.",
    format: {
      aspect: "16:9",
      resolution: "3840x2160",
      fps: 24,
      runtime_sec: { min: 420, ideal: 720, max: 1200 },
      platforms: ["YouTube"],
      retention_curve: "Flat gentle slope; viewers stay for mood and ASMR rather than dopamine spikes."
    },
    effort: "handheld",
    pacing: "slow",
    cut_rules: {
      avg_shot_length_sec: 7.5,
      cuts_per_min: 8,
      max_static_shot_sec: 14.0,
      silence_trim_ms: 1400,
      filler_word_removal: "keep",
      j_l_cut_offset_ms: 900,
      primary_transition: "straight cut or 0.5s gentle audio overlap",
      rhythm_note: "Never rush a physical action to completion — let the pour finish, the lid click, or the steam rise before cutting."
    },
    shot_recipe: {
      a_roll_pct: 15,
      b_roll_pct: 78,
      screen_or_graphic_pct: 7,
      b_roll_hold_sec: [5.0, 11.0],
      lens_feel: "35mm–50mm natural prime look with shallow depth of field",
      camera_movement: "90% locked tripod frames, 10% ultra-slow micro-pan",
      framing_notes: "Rule-of-thirds negative space for subtitles; symmetrical architectural/tabletop setups; natural window side-lighting."
    },
    audio_rules: {
      target_lufs: -16,
      true_peak_db: -1.5,
      music_bed_db_under_voice: -22,
      music_bed_db_solo: -14,
      sfx_density: "none",
      room_tone_keep: true,
      beat_sync: false,
      sound_notes: "Natural diegetic Foley (kettle boil, ceramic cup, keyboard keys, rain) is the star. Leave 35%+ of the video with zero music."
    },
    visual_rules: {
      color_grade: "Soft filmic warmth, slightly lifted blacks, muted saturated greens/blues",
      caption_enabled: true,
      caption_style: "Light serif or clean thin sans-serif reflective diary subtitles",
      caption_placement: "Lower center, subtle shadow, small-medium scale",
      max_words_per_line: 9,
      chapter_cards: "Quiet minimalist timestamp or chapter title on clean frame",
      graphic_density: "Minimal — gentle reflective captions only"
    },
    beats: [
      {
        id: "atmosphere-open",
        label: "Sensory Cold Open",
        color_role: "hook",
        pct_start: 0,
        pct_end: 10,
        goal: "Establish light, sound, and emotional temperature in 3 unhurried shots.",
        camera: "Locked morning window light + tactile hand close-up",
        cut_rule: "Hold each shot 5–8 seconds; zero rush",
        audio_cue: "Pure natural ambient sound first 15s, no music yet",
        ai_instruction: "Pick 3 cleanest tripod clips with zero shake and gentle light; preserve raw audio un-trimmed."
      },
      {
        id: "ritual-sequence",
        label: "Morning / Craft Ritual",
        color_role: "setup",
        pct_start: 10,
        pct_end: 35,
        goal: "Walk through a tactile routine step-by-step while introducing the day's quiet thought.",
        camera: "Alternating medium wide room shot and 50mm detail inserts",
        cut_rule: "Cut on completed actions (cup set down, notebook closed)",
        audio_cue: "Soft acoustic/piano bed fades in at -16 dB",
        ai_instruction: "Group clips chronologically by scene; place reflective subtitle thoughts at calm action pauses."
      },
      {
        id: "deep-work-middle",
        label: "Focused Work / Errand",
        color_role: "broll",
        pct_start: 35,
        pct_end: 65,
        goal: "Show real progress or quiet exploration with honest short reflections.",
        camera: "Over-the-shoulder desk angles, window reflections, walking POV",
        cut_rule: "Alternate 7s static shots with 4s detail cutaways; 900ms audio pre-lap",
        audio_cue: "Drop music out for mid-video voiceover or ambient breather",
        ai_instruction: "Insert 900ms audio pre-laps before scene location changes so transitions feel seamless."
      },
      {
        id: "quiet-turn",
        label: "Honest Reflection",
        color_role: "turn",
        pct_start: 65,
        pct_end: 82,
        goal: "Share one vulnerable, grounded insight (spoken softly or via diary captions).",
        camera: "Soft-lit medium close-up or slow dusk window view",
        cut_rule: "Hold takes 8–12s; keep natural breaths",
        audio_cue: "Whisper-soft bed at -22 dB under voice or pure silence",
        ai_instruction: "Do NOT run aggressive silence removal here; keep breaths up to 1.4s intact."
      },
      {
        id: "evening-unwind",
        label: "Evening Wind-Down",
        color_role: "payoff",
        pct_start: 82,
        pct_end: 100,
        goal: "Close the day's loop visually (lamps turning on, night tea, quiet desk).",
        camera: "Warm tungsten interior wide -> static closing shot",
        cut_rule: "Slow final 3 shots to 9–12s each; gentle fade out on music tail",
        audio_cue: "Music resolves warmly, fades cleanly over final 4s",
        ai_instruction: "Sort warmest/evening-lit clips to the end; fade music and ambient tail smoothly over 4 seconds."
      }
    ],
    ai_editability: {
      score: 8,
      tier: "high",
      automated_pct: 78,
      ai_handles: [
        "Sorting clips chronologically and rejecting shaky/blurry frames via stability scoring",
        "Preserving natural ASMR audio peaks and spacing 6–10s holds cleanly",
        "Auto-placing poetic subtitle reflections from short voice notes or text prompts",
        "Gentle LUFS normalization (-16 LUFS) with slow 1.5s crossfades"
      ],
      human_handles: [
        "Choosing the exact poetic phrasing of diary subtitles",
        "Color grading consistency across morning/afternoon/evening light"
      ],
      recommended_stack: ["Gemini Vision quality scorer", "Whisper", "FFmpeg", "Resolve"],
      ffmpeg_hint: "vidstabdetect/motion threshold check -> trim usable holds >=5s -> loudnorm=I=-16:TP=-1.5:LRA=11"
    },
    ai_steps: [
      { step: 1, title: "Stability & Aesthetics Filter", owner: "AI", tool: "Vision / Motion Check", instruction: "Score clips for tripod stability, exposure, and clean framing; discard shaky <3s clips." },
      { step: 2, title: "Chronological Scene Clustering", owner: "AI", tool: "EXIF + Vision", instruction: "Group shots into Morning, Work/Outing, and Evening scenes based on timestamp and lighting." },
      { step: 3, title: "Unhurried Timeline Assembly", owner: "AI", tool: "FFmpeg / EDL", instruction: "Assemble 5–11s holds with 900ms J-cut audio overlaps; keep breaths <1.4s." },
      { step: 4, title: "Subtitle Diary Pass", owner: "AI", tool: "LLM + SRT/ASS", instruction: "Format voice notes or bullet thoughts into calm 1-line lower-center diary captions." },
      { step: 5, title: "Tone & Music Breath Check", owner: "Human", tool: "Resolve / Premiere", instruction: "Verify 35%+ music-free breathing gaps and match warm film LUT across scenes." }
    ],
    preshoot_checklist: [
      "Bring a mini tripod — shoot 90% of clips completely still for at least 10 seconds each",
      "Wait 2 full seconds before and after starting/ending every action (pouring, typing, opening doors)",
      "Keep phone/mic close to sound sources (coffee, frying pan, pages) for crisp natural Foley",
      "Shoot at least 4 distinct angles per routine (wide room, side profile, hands close-up, reaction/detail)",
      "Jot 5–8 short honest journal thoughts in Notes right after filming"
    ],
    avoid: [
      "Fast 1-second jump cuts or hype whoosh SFX — destroys the calm immediately",
      "Aggressive silence trimming (<400ms) that makes breathing feel robotic",
      "Wall-to-wall music with zero silent Foley moments",
      "Loud neon YouTube captions in the middle of the frame"
    ]
  },

  {
    id: "V-03",
    slug: "mini-doc-essay",
    name: "Mini-Doc / Visual Essay Vlog",
    family: "cinematic-story",
    tagline: "Interview-grade A-roll + narrative voiceover weaving personal footage into a bigger idea.",
    best_for: [
      "Deep-dive journeys, creator profiles, and curiosity-led investigations",
      "Turning a real-life experience into a high-value evergreen YouTube video",
      "Storytellers blending sit-down clarity with field footage"
    ],
    reference_feel: "Short documentary style — structured chapters, clean voiceover narration, archival/screen proof, and emotional music swells.",
    format: {
      aspect: "16:9",
      resolution: "3840x2160",
      fps: 24,
      runtime_sec: { min: 480, ideal: 900, max: 1500 },
      platforms: ["YouTube"],
      retention_curve: "Chaptered step-downs with clean re-hooks at every act transition."
    },
    effort: "planned",
    pacing: "medium",
    cut_rules: {
      avg_shot_length_sec: 4.1,
      cuts_per_min: 15,
      max_static_shot_sec: 8.5,
      silence_trim_ms: 350,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 600,
      primary_transition: "L-cut into chapter sting or dark slate",
      rhythm_note: "Voiceover drives the edit; visuals act as proof, atmosphere, and emotional counterpoint."
    },
    shot_recipe: {
      a_roll_pct: 45,
      b_roll_pct: 40,
      screen_or_graphic_pct: 15,
      b_roll_hold_sec: [2.5, 5.5],
      lens_feel: "24mm–50mm cinematic mix (clean key-lit interview + handheld field)",
      camera_movement: "Locked key-lit A-roll; slow gimbal/handheld field B-roll",
      framing_notes: "Give A-roll a slightly off-center documentary eye-line; reserve direct-to-lens for key thesis statements."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -20,
      music_bed_db_solo: -9,
      sfx_density: "moderate",
      room_tone_keep: true,
      beat_sync: false,
      sound_notes: "Use 3–4 distinct music stems across acts (curiosity -> tension -> breakthrough -> reflection) with subtle sub-hits on chapter cards."
    },
    visual_rules: {
      color_grade: "Rich documentary contrast, cool shadows on tension acts, warmer skin on resolution",
      caption_enabled: false,
      caption_style: "Clean lower-third name/role titles and animated highlight quotes",
      caption_placement: "Lower-left third for titles; centered dark card for documentary quotes",
      max_words_per_line: 7,
      chapter_cards: "Yes — bold serif/mono numbered chapter slates (01 / 02 / 03)",
      graphic_density: "Medium-high — highlighted articles, receipts, timelines, maps"
    },
    beats: [
      {
        id: "thesis-question",
        label: "The Central Question",
        color_role: "hook",
        pct_start: 0,
        pct_end: 10,
        goal: "Pose one concrete question or paradox that the next 15 minutes will answer.",
        camera: "Best field moment teaser + clean VO + sharp title slate",
        cut_rule: "3.0s ASL; end cold open on crisp title card + audio sting",
        audio_cue: "Atmospheric drone -> subtle riser -> silence into Title",
        ai_instruction: "Open with highest-stakes clip and the clearest question line from interview/VO."
      },
      {
        id: "context-backstory",
        label: "Context & Proof",
        color_role: "setup",
        pct_start: 10,
        pct_end: 28,
        goal: "Ground the viewer with real numbers, receipts, or history before the field journey.",
        camera: "Key-lit A-roll + screen/document highlights",
        cut_rule: "Insert proof graphic every 12–15s of A-roll",
        audio_cue: "Steady curious pulse music at -20 dB",
        ai_instruction: "Match every factual claim in transcript to a document, screenshot, or location B-roll slot."
      },
      {
        id: "field-investigation",
        label: "Field Journey (Act II)",
        color_role: "broll",
        pct_start: 28,
        pct_end: 58,
        goal: "Put the thesis to the test in the real world with people, places, and friction.",
        camera: "Handheld observational field footage + candid dialogue",
        cut_rule: "600ms J/L-cuts blending VO with live room audio",
        audio_cue: "Crossfade between VO bed and live field mic ambience",
        ai_instruction: "Interleave field soundbites with explanatory VO; mark chapter breaks cleanly."
      },
      {
        id: "revelation-turn",
        label: "The Realization",
        color_role: "turn",
        pct_start: 58,
        pct_end: 78,
        goal: "Reveal what actually happened vs. what you assumed at the start.",
        camera: "Tight A-roll eye-line + quiet slow-motion or lingering B-roll",
        cut_rule: "Hold 5–7s shots; cut music before the main insight",
        audio_cue: "Tension music drops out; new warm emotional stem enters",
        ai_instruction: "Create a 1.2s dramatic pause before the turning-point sentence; switch music cue."
      },
      {
        id: "synthesis-exit",
        label: "Answer & Echo",
        color_role: "payoff",
        pct_start: 78,
        pct_end: 100,
        goal: "Answer the opening question and leave the audience thinking.",
        camera: "Hero wide field frame -> final interview close-up",
        cut_rule: "Slow down to 5s holds; resolve cleanly on last image",
        audio_cue: "Emotional stem peaks gently at -11 dB then resolves",
        ai_instruction: "Ensure final paragraph directly echoes the opening hook question; strip outro fluff."
      }
    ],
    ai_editability: {
      score: 8,
      tier: "high",
      automated_pct: 75,
      ai_handles: [
        "Structuring long interview + VO transcripts into numbered narrative acts",
        "Matching B-roll and document callouts directly to spoken keywords",
        "Generating numbered chapter cards and lower-third speaker titles",
        "Auto-ducking multi-act music stems to -20 dB under narration"
      ],
      human_handles: [
        "Authoring the final sharp voiceover bridges between field scenes",
        "Selecting the exact emotional beat where music changes stems"
      ],
      recommended_stack: ["WhisperX", "Claude/LLM script assembler", "HyperFrames", "Resolve XML"],
      ffmpeg_hint: "Multi-track concat with chapter slate overlays + loudnorm=-14 LUFS + 600ms audio crossfades"
    },
    ai_steps: [
      { step: 1, title: "Transcribe All Interviews & Field", owner: "AI", tool: "WhisperX", instruction: "Diarize speakers and label field vs. sit-down clips." },
      { step: 2, title: "Draft 4-Act Story Spine", owner: "AI", tool: "LLM Editor", instruction: "Assemble Question -> Context -> Field -> Realization -> Answer paper edit." },
      { step: 3, title: "Map Proof & B-Roll Slots", owner: "AI", tool: "Vision + Transcript Sync", instruction: "Insert B-roll and document/screen overlays across 55% of total visual runtime." },
      { step: 4, title: "Build Chapter Slates & Titles", owner: "AI", tool: "HyperFrames / Canvas", instruction: "Render numbered chapter cards and lower-thirds from structured JSON." },
      { step: 5, title: "VO Pickup & Music Stem Mix", owner: "Human", tool: "Mic + Resolve", instruction: "Record any missing 10-second VO glue lines and dial final stem transitions." }
    ],
    preshoot_checklist: [
      "Write your 1-sentence central question BEFORE filming",
      "Film 1 clean, well-lit sit-down A-roll session summarizing the story afterward",
      "Capture 2–3x more observational field B-roll (establishing, wide, detail) than you think you need",
      "Save clean screenshots, articles, receipts, or maps to prove claims visually",
      "Record clean mic audio (lav or shotgun) on every field conversation"
    ],
    avoid: [
      "Starting with 2 minutes of chronological travel before explaining why the viewer should care",
      "Wall-to-wall talking head with zero visual evidence or B-roll relief",
      "Using the same single upbeat vlog loop across serious and reflective sections",
      "Burying the answer under a rambling 90-second goodbye"
    ]
  },

  {
    id: "V-04",
    slug: "founder-build-in-public",
    name: "Founder Build-in-Public Vlog",
    family: "builder-routine",
    tagline: "Real shipping progress, screen proofs, wins/bugs, and candid founder POV in 6–10 minutes.",
    best_for: [
      "Indie hackers, SaaS founders, AI builders, and agency operators",
      "Turning weekly product shipping into trust, signups, and distribution",
      "Documenting real revenue, user feedback, and live launches"
    ],
    reference_feel: "High-trust operator vlog — mix of over-the-shoulder coding/design, real desk talking, crisp screen callouts, and zero fake hype.",
    format: {
      aspect: "16:9",
      resolution: "1920x1080",
      fps: 30,
      runtime_sec: { min: 300, ideal: 480, max: 720 },
      platforms: ["YouTube", "X / LinkedIn native"],
      retention_curve: "Opens on live shipping problem or metric, climbs through demo/build, peaks at real launch test."
    },
    effort: "solo-phone",
    pacing: "medium",
    cut_rules: {
      avg_shot_length_sec: 3.4,
      cuts_per_min: 18,
      max_static_shot_sec: 7.0,
      silence_trim_ms: 300,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 350,
      primary_transition: "hard cut on sentence end + crisp 120ms screen zoom",
      rhythm_note: "Cut ruthlessly out of rambling explanations; prove every claim within 5 seconds using screen capture or real-life action."
    },
    shot_recipe: {
      a_roll_pct: 45,
      b_roll_pct: 25,
      screen_or_graphic_pct: 30,
      b_roll_hold_sec: [2.0, 4.0],
      lens_feel: "24mm phone/webcam A-roll + sharp crisp desktop screen recordings",
      camera_movement: "Desk tripod, quick handheld walk-and-think, over-the-shoulder monitor angle",
      framing_notes: "Alternate camera angle every 25–40s (front desk -> side monitor -> screen capture -> walk outside) to kill monotony."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -21,
      music_bed_db_solo: -10,
      sfx_density: "sparse",
      room_tone_keep: false,
      beat_sync: false,
      sound_notes: "Crystal-clear voice first; light lo-fi/synth pulse under build montages, subtle UI click/pop only on key metric cards."
    },
    visual_rules: {
      color_grade: "Clean natural daylight/desk tone — readable UI screens without blown-out whites",
      caption_enabled: false,
      caption_style: "Bold metric/feature callout pills and clean screen zoom highlights",
      caption_placement: "Top-left / center-card overlays for key numbers ($MRR, users, latency)",
      max_words_per_line: 6,
      chapter_cards: "Minimal clean corner chapter label or animated stat pill",
      graphic_density: "Medium-high — UI zooms, terminal snippets, Stripe/analytics callouts"
    },
    beats: [
      {
        id: "problem-hook",
        label: "Live Stake / Hook",
        color_role: "hook",
        pct_start: 0,
        pct_end: 10,
        goal: "Show what is broken, what is launching today, or the exact goal on the line.",
        camera: "Tight desk/screen framing or urgent handheld clip",
        cut_rule: "Zero intro; start directly on the conflict or goal in <15s",
        audio_cue: "Clean voice, optional subtle synth pulse fade-in at 0:08",
        ai_instruction: "Pick the clip stating the concrete goal/bug/deadline; overlay 1 clean text goal pill."
      },
      {
        id: "plan-and-build",
        label: "The Build Loop",
        color_role: "aroll",
        pct_start: 10,
        pct_end: 42,
        goal: "Explain the approach briefly, then show the actual building (code, design, calls, packaging).",
        camera: "Front A-roll -> over-shoulder monitor -> screen capture",
        cut_rule: "3.0s ASL; never hold pure screen recording >10s without zooming or cutting back to face",
        audio_cue: "Duck lo-fi bed to -21 dB; speed up silent typing/design clips 4x–8x with music at -10 dB",
        ai_instruction: "Sync spoken feature descriptions directly over matching screen recordings; auto-zoom cursor/UI regions."
      },
      {
        id: "real-life-break",
        label: "IRL / Walk Reset",
        color_role: "broll",
        pct_start: 42,
        pct_end: 58,
        goal: "Get off the desk so the vlog feels human, not a screen-share tutorial.",
        camera: "Handheld coffee walk, gym, errand, or team conversation",
        cut_rule: "2.5s B-roll interspersed with candid walking A-roll",
        audio_cue: "Natural street/coffee ambience blended gently",
        ai_instruction: "Insert outside/IRL clips here to break desk fatigue and humanize the founder."
      },
      {
        id: "snag-and-fix",
        label: "Something Breaks",
        color_role: "turn",
        pct_start: 58,
        pct_end: 78,
        goal: "Show an authentic bug, rejection, or hard tradeoff and how you resolved it.",
        camera: "Tight face reaction + error/metric screen proof",
        cut_rule: "Tighten silences to 300ms; cut fast between face and screen",
        audio_cue: "Drop music on bug discovery; bring beat back on fix",
        ai_instruction: "Identify frustration/surprise cues; mute bed during bug reaction, resume on solution."
      },
      {
        id: "ship-and-result",
        label: "Ship Live & Metrics",
        color_role: "payoff",
        pct_start: 78,
        pct_end: 100,
        goal: "Hit deploy, show the live result working, share real numbers, and preview next step.",
        camera: "Screen deploy -> honest wrap-up on desk/walk",
        cut_rule: "Punchy 2.8s cuts on launch proof; clean CTA/link mention in last 12s",
        audio_cue: "Clean voice + warm outro music tail",
        ai_instruction: "Render clean stat callout overlay on final result; end right after stating what ships next."
      }
    ],
    ai_editability: {
      score: 9,
      tier: "high",
      automated_pct: 85,
      ai_handles: [
        "Trimming <300ms pauses and filler words across long founder voice memos",
        "Auto-matching spoken phrases to screen-recording timestamps",
        "Speed-ramping silent screen/coding clips (4x–8x) with music swell",
        "Generating metric/callout cards and auto-zooming UI focus areas",
        "Audio leveling (-14 LUFS) + consistent music ducking (-21 dB)"
      ],
      human_handles: [
        "Final judgment on which private metrics/code details stay blurred or cut",
        "Picking the authentic emotional take if multiple retakes exist"
      ],
      recommended_stack: ["WhisperX", "Agentic Cuts / HyperFrames", "FFmpeg", "Descript / Resolve"],
      ffmpeg_hint: "silenceremove=0.30s + setpts=0.2*PTS on silent screen chunks + zoompan UI crops + loudnorm=-14 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Transcribe & Strip Fluff", owner: "AI", tool: "WhisperX + LLM", instruction: "Remove silences >300ms, uh/um fillers, and duplicate retakes." },
      { step: 2, title: "Order Build Story", owner: "AI", tool: "LLM Paper Edit", instruction: "Sequence into Goal -> Build -> IRL Reset -> Snag -> Ship Live." },
      { step: 3, title: "Overlay Screen Proofs", owner: "AI", tool: "Vision / Screen Matcher", instruction: "Cut to screen recordings whenever UI, bugs, code, or metrics are spoken; speed-ramp dead mouse time 5x." },
      { step: 4, title: "Add Stat Pills & Mix Audio", owner: "AI", tool: "HyperFrames + FFmpeg", instruction: "Render clean stat overlays; normalize voice to -14 LUFS and duck music to -21 dB." },
      { step: 5, title: "Privacy & Launch Check", owner: "Human", tool: "Quick Scrub", instruction: "Verify no API keys/private client info appear in screen captures; approve final cut." }
    ],
    preshoot_checklist: [
      "Record 1080p/4K screen captures in 2–4 minute focused chunks with clean zoomed-in browser windows",
      "Film 2 desk angles (front eye-line + side over-the-shoulder monitor view)",
      "Film at least 3 non-desk IRL clips (coffee walk, whiteboarding, packing, talking with teammate)",
      "State the exact problem or goal out loud before starting the build",
      "Film your genuine reaction the moment you hit deploy or test live"
    ],
    avoid: [
      "10 minutes of raw unzoomed screen recording with monotone narration",
      "Explaining abstract architecture before showing what the product actually does",
      "Leaking API keys, private customer emails, or messy desktop tabs",
      "Forgetting to show the finished live result at the end"
    ]
  },

  {
    id: "V-05",
    slug: "24-hour-sprint",
    name: "24-Hour Sprint / Timed Challenge",
    family: "builder-routine",
    tagline: "Ticking clock, time-stamp cards, escalating fatigue, and a hard deadline payoff.",
    best_for: [
      "Building an app, song, room, or business in 24/48 hours",
      "High-urgency personal challenges where the clock creates natural drama",
      "Viewers who love countdown tension and late-night grit"
    ],
    reference_feel: "Countdown challenge vlog — bold monospace clock overlays, rapid progress bursts, late-night energy shifts, and sprint finish.",
    format: {
      aspect: "16:9",
      resolution: "1920x1080",
      fps: 30,
      runtime_sec: { min: 480, ideal: 660, max: 1080 },
      platforms: ["YouTube"],
      retention_curve: "Strong upward pull toward the 00:00 deadline; mid-video dip solved by a midnight crisis."
    },
    effort: "handheld",
    pacing: "fast",
    cut_rules: {
      avg_shot_length_sec: 2.5,
      cuts_per_min: 24,
      max_static_shot_sec: 5.0,
      silence_trim_ms: 220,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 300,
      primary_transition: "time-stamp hard cut with subtle clock tick SFX",
      rhythm_note: "Every major scene jump gets an unmistakable time-remaining stamp; speed accelerates in the final 20%."
    },
    shot_recipe: {
      a_roll_pct: 40,
      b_roll_pct: 40,
      screen_or_graphic_pct: 20,
      b_roll_hold_sec: [1.3, 2.8],
      lens_feel: "24mm wide handheld + time-lapse tripod corners",
      camera_movement: "Energetic handheld, 20x timelapses, tight clock/watch inserts",
      framing_notes: "Show the physical environment degrading or evolving (coffee cups, sticky notes, dark windows) to prove time passing."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -19,
      music_bed_db_solo: -8,
      sfx_density: "moderate",
      room_tone_keep: false,
      beat_sync: true,
      sound_notes: "Use driving percussive stems early, eerie/minimal pulse at 2 AM slump, and urgent fast tempo in the final hour."
    },
    visual_rules: {
      color_grade: "Shifts subtly from crisp daylight -> warm tungsten -> moody late-night blue/amber",
      caption_enabled: false,
      caption_style: "Monospace countdown stamps (HOUR 04 / 19:42 LEFT) + progress checklist ticks",
      caption_placement: "Top-right corner persistent or full-screen 0.8s beat card",
      max_words_per_line: 5,
      chapter_cards: "Yes — timestamp + remaining-hours cards at every checkpoint",
      graphic_density: "High — progress bar, checklist ticks, clock countdown"
    },
    beats: [
      {
        id: "rules-and-clock",
        label: "Rules & Clock Starts",
        color_role: "hook",
        pct_start: 0,
        pct_end: 12,
        goal: "Lock in the challenge rules, finish line, and consequences in under 60 seconds.",
        camera: "Direct-to-lens + timer start click + flash-forward tease",
        cut_rule: "Rapid 1.8s cuts; clock graphic slams on screen",
        audio_cue: "Stopwatch click + upbeat driving stem",
        ai_instruction: "Open with 6s flash-forward chaos, then cut to clear rules + 24:00:00 timer graphic."
      },
      {
        id: "early-momentum",
        label: "Hours 1–8 Sprint",
        color_role: "broll",
        pct_start: 12,
        pct_end: 34,
        goal: "Show rapid early wins and optimism through fast montage.",
        camera: "10x work timelapses + quick status check-ins",
        cut_rule: "2.2s ASL; speed-ramp setup tasks 6x–12x",
        audio_cue: "Upbeat rhythmic track at -19 dB under voice, -8 dB solo",
        ai_instruction: "Group daytime progress clips with timestamp overlays every ~90s."
      },
      {
        id: "midnight-wall",
        label: "The 2 AM Wall",
        color_role: "turn",
        pct_start: 34,
        pct_end: 64,
        goal: "Hit exhaustion, a major setback, or a full pivot mid-sprint.",
        camera: "Dimly lit close handheld + tired candid check-in",
        cut_rule: "Slow briefly to 3.5s so fatigue and stakes feel real",
        audio_cue: "Cut upbeat track; switch to low ambient tick or silence",
        ai_instruction: "Detect dark/night timestamps via EXIF; shift music stem and slow cut cadence slightly."
      },
      {
        id: "final-scramble",
        label: "Final Hour Scramble",
        color_role: "aroll",
        pct_start: 64,
        pct_end: 86,
        goal: "Race the final 60 minutes with rapid problem solving.",
        camera: "Shaky handheld + tight screen/hands cuts",
        cut_rule: "Tightest pacing in video: 1.5–2.0s cuts, zero >220ms silence",
        audio_cue: "High-tempo urgent music + subtle clock-tick pulse",
        ai_instruction: "Tighten silence trim to 220ms; insert countdown badge updating across final clips."
      },
      {
        id: "buzzer-verdict",
        label: "Time's Up & Verdict",
        color_role: "payoff",
        pct_start: 86,
        pct_end: 100,
        goal: "Stop at 00:00 and honestly grade whether the challenge succeeded.",
        camera: "Alarm buzz + full reveal of finished result",
        cut_rule: "Hold reveal shot cleanly 4–6s; sharp wrap-up",
        audio_cue: "Timer chime/buzz -> triumphant or honest reflective resolution",
        ai_instruction: "Sync buzzer SFX to 00:00 card, then display side-by-side Before/After or live test."
      }
    ],
    ai_editability: {
      score: 9,
      tier: "high",
      automated_pct: 84,
      ai_handles: [
        "Reading EXIF recording timestamps to auto-compute exact 'Hour X / Remaining' overlays",
        "Auto speed-ramping long timelapse work footage to target 4–8s bursts",
        "Cutting pauses down to 220ms and escalating pacing in the final third",
        "Generating progress checklist graphics and countdown badges"
      ],
      human_handles: [
        "Picking the exact music energy swap at the mid-sprint crisis",
        "Verifying honest narrative continuity so timestamps never contradict"
      ],
      recommended_stack: ["EXIF parser + WhisperX", "HyperFrames", "FFmpeg", "Resolve"],
      ffmpeg_hint: "EXIF timestamp -> drawtext/ASS countdown timer + setpts=0.1*PTS timelapses + silenceremove=0.22s"
    },
    ai_steps: [
      { step: 1, title: "Sort Chronologically by EXIF", owner: "AI", tool: "ffprobe / exiftool", instruction: "Order all footage strictly by capture timestamp and compute elapsed hours from T0." },
      { step: 2, title: "Auto-Generate Clock Cards", owner: "AI", tool: "HyperFrames / ASS", instruction: "Create timestamp + countdown overlays for every 2–4 hour jump." },
      { step: 3, title: "Compress Work Timelapses", owner: "AI", tool: "FFmpeg", instruction: "Speed-ramp stationary desk/build clips 8x–16x into 3–5s bursts." },
      { step: 4, title: "Assemble Escalating Cuts", owner: "AI", tool: "LLM + EDL", instruction: "Cut Early (2.4s ASL) -> Wall (3.5s ASL) -> Final Hour (1.7s ASL)." },
      { step: 5, title: "Stakes & Buzzer Polish", owner: "Human", tool: "NLE", instruction: "Refine the 2 AM pivot and align final buzzer SFX on the 00:00 payoff." }
    ],
    preshoot_checklist: [
      "Keep camera clock synced accurately — AI uses EXIF timestamps for your countdown overlays",
      "Film a clean 30s 'rules + timer start' clip before doing any real work",
      "Set a phone/camera in a corner on timelapse or video during 20–30 min work blocks",
      "Film a tired check-in right when things go wrong (do not wait until you fix it)",
      "Film the literal countdown alarm and immediate live reveal"
    ],
    avoid: [
      "Fake tension when the stakes or deadline don't actually matter",
      "Forgetting to update the viewer on what hour it is for 4+ minutes",
      "Speeding through the actual obstacle so fast the payoff feels unearned",
      "Faking timestamps out of chronological order"
    ]
  },

  {
    id: "V-06",
    slug: "desk-to-world-routine",
    name: "Desk-to-World Hybrid Routine",
    family: "builder-routine",
    tagline: "Structured day-in-the-life balancing morning discipline, real work, errands, and evening takeaway.",
    best_for: [
      "Solo creators, students, designers, and hybrid remote professionals",
      "Building consistent weekly vlog habits without needing a huge stunt",
      "Sponsor-friendly lifestyle + productivity storytelling"
    ],
    reference_feel: "Clean aspirational-but-real daily rhythm — crisp chapter transitions, relatable habits, and one clear theme tying the day together.",
    format: {
      aspect: "16:9",
      resolution: "3840x2160",
      fps: 24,
      runtime_sec: { min: 360, ideal: 600, max: 900 },
      platforms: ["YouTube"],
      retention_curve: "Smooth narrative wave held together by a morning theme paid off at night."
    },
    effort: "solo-phone",
    pacing: "medium",
    cut_rules: {
      avg_shot_length_sec: 3.8,
      cuts_per_min: 16,
      max_static_shot_sec: 7.5,
      silence_trim_ms: 380,
      filler_word_removal: "light",
      j_l_cut_offset_ms: 500,
      primary_transition: "J-cut audio lead into next location",
      rhythm_note: "Group shots into 3-clip mini-sequences per activity (wide -> action -> detail) before moving on."
    },
    shot_recipe: {
      a_roll_pct: 40,
      b_roll_pct: 50,
      screen_or_graphic_pct: 10,
      b_roll_hold_sec: [2.2, 4.5],
      lens_feel: "24mm–35mm everyday creator zoom or phone 1x/0.5x mix",
      camera_movement: "Tripod routines at home + relaxed handheld outside",
      framing_notes: "Avoid monotonous talking angles; shoot morning routine from tripod, midday from car/walk, work from side angle."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -20,
      music_bed_db_solo: -10,
      sfx_density: "sparse",
      room_tone_keep: true,
      beat_sync: false,
      sound_notes: "Warm chill-hop or indie instrumental beds; keep real coffee/gym/keyboard room ambience subtle."
    },
    visual_rules: {
      color_grade: "Clean daylight skin tones, balanced warmth, minimal stylized tint",
      caption_enabled: false,
      caption_style: "Clean time-of-day lower-third pills (07:30 AM · STUDIO)",
      caption_placement: "Lower-left or top-left safe zone",
      max_words_per_line: 5,
      chapter_cards: "Subtle time-of-day & activity markers",
      graphic_density: "Low — clean time stamps and optional daily checklist overlay"
    },
    beats: [
      {
        id: "theme-morning",
        label: "Morning & Today's Focus",
        color_role: "hook",
        pct_start: 0,
        pct_end: 18,
        goal: "Establish the day's mood and name the 1 mindset or goal anchoring today.",
        camera: "3-shot morning ritual + direct coffee-desk A-roll",
        cut_rule: "3.2s cuts; state the theme inside first 45s",
        audio_cue: "Natural morning room sound -> warm bed fades in",
        ai_instruction: "Open with 3 tactile morning clips, then cut straight to the A-roll statement of today's focus."
      },
      {
        id: "deep-work-block",
        label: "Work / Craft Block",
        color_role: "aroll",
        pct_start: 18,
        pct_end: 45,
        goal: "Show authentic output (what you're actually working on and why it's hard).",
        camera: "Over-shoulder desk, screen glimpse, concise progress A-roll",
        cut_rule: "3.8s ASL; 500ms L-cut out of work explanation into desk B-roll",
        audio_cue: "Music bed steady at -20 dB",
        ai_instruction: "Cover any >6s desk A-roll with 2.5s detail cutaways of hands, notes, or screen."
      },
      {
        id: "midday-world",
        label: "Errands / Movement / Social",
        color_role: "broll",
        pct_start: 45,
        pct_end: 72,
        goal: "Break up the indoor routine with gym, lunch, errands, or meetings.",
        camera: "Handheld outside walk, car mount, wide café framing",
        cut_rule: "Slightly brisker 2.8s clips during transit/workout",
        audio_cue: "Shift to fresh energetic instrumental cue for midday block",
        ai_instruction: "Cluster outdoor/errand timestamps; generate time-of-day pills automatically."
      },
      {
        id: "evening-debrief",
        label: "Reflection & Wrap",
        color_role: "payoff",
        pct_start: 72,
        pct_end: 100,
        goal: "Tie the evening back to the morning theme with one honest takeaway.",
        camera: "Warm evening lighting A-roll + quiet closing shots",
        cut_rule: "Relax pace to 4.5s holds; resolve music cleanly",
        audio_cue: "Acoustic wind-down bed; fade out cleanly",
        ai_instruction: "Match evening reflection directly to morning theme keywords; trim generic outro."
      }
    ],
    ai_editability: {
      score: 9,
      tier: "high",
      automated_pct: 86,
      ai_handles: [
        "Clustering footage by time-of-day into Morning / Work / Outing / Evening acts",
        "Auto-generating 3-shot B-roll triplets (wide + medium + detail) from clip tags",
        "Removing <380ms pauses while keeping conversational warmth",
        "Generating clean time-of-day stamp overlays from EXIF metadata"
      ],
      human_handles: [
        "Choosing the cohesive 1-sentence morning-to-evening theme",
        "Quick watch-through for pacing feel"
      ],
      recommended_stack: ["EXIF + Gemini Vision", "WhisperX", "HyperFrames", "FFmpeg"],
      ffmpeg_hint: "EXIF time-of-day overlay + silenceremove=0.38s + 500ms audio crossfades + loudnorm=-14 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Group by Activity & Time", owner: "AI", tool: "EXIF + Vision", instruction: "Cluster clips into Morning, Work Block, Outing, and Evening scenes." },
      { step: 2, title: "Extract Theme Thread", owner: "AI", tool: "WhisperX + LLM", instruction: "Highlight A-roll clips mentioning today's main focus or obstacle." },
      { step: 3, title: "Assemble 3-Shot B-Roll Triplets", owner: "AI", tool: "Vision Selector", instruction: "Pair each activity with wide -> action -> detail B-roll before/after talking points." },
      { step: 4, title: "Stamp Time-of-Day & Mix", owner: "AI", tool: "HyperFrames + FFmpeg", instruction: "Add clean time pills and mix 2–3 instrumental stems at -20 dB under voice." },
      { step: 5, title: "Theme Payoff Check", owner: "Human", tool: "Quick Review", instruction: "Verify the evening wrap cleanly answers the morning setup." }
    ],
    preshoot_checklist: [
      "Pick one 1-line theme in the morning (e.g. 'trying to finish X before dinner')",
      "Shoot every routine in 3 quick clips: wide setup, hand detail, face/reaction",
      "Vary your tripod spots so the whole video isn't one angle",
      "Capture 2–3 outdoor transit shots whenever you leave the house",
      "Film a 60-second honest evening recap tying back to the morning goal"
    ],
    avoid: [
      "Pure checklist narration ('then I brushed my teeth, then I ate eggs') with no central theme",
      "10-minute blocks stuck in the exact same bedroom tripod angle",
      "Overusing loud hype transitions in a chill lifestyle routine",
      "Leaving 2 minutes of unfocused desk cleaning footage"
    ]
  },

  {
    id: "V-07",
    slug: "three-act-quest",
    name: "Three-Act Quest / Stakes Arc",
    family: "high-retention-youtube",
    tagline: "Clear objective, escalating complications, open loops, and big payoff engineered for YouTube watch-time.",
    best_for: [
      "Bucket-list missions, money/survival challenges, and big creator stories",
      "Channels optimizing for 60%+ average view duration on 12–20 min videos",
      "Turning a multi-day journey into a gripping narrative episode"
    ],
    reference_feel: "Modern story-driven YouTube quest — cold open at the turning point, crisp visual stakes trackers, and emotional momentum.",
    format: {
      aspect: "16:9",
      resolution: "3840x2160",
      fps: 24,
      runtime_sec: { min: 600, ideal: 960, max: 1500 },
      platforms: ["YouTube"],
      retention_curve: "Flat 65%+ retention through Act II via open loops and escalating rules."
    },
    effort: "planned",
    pacing: "fast",
    cut_rules: {
      avg_shot_length_sec: 2.7,
      cuts_per_min: 22,
      max_static_shot_sec: 5.5,
      silence_trim_ms: 200,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 350,
      primary_transition: "story-beat smash cut or animated map/tracker transition",
      rhythm_note: "Every 90 seconds must introduce a new micro-goal, obstacle, or open question so viewers never feel the story plateau."
    },
    shot_recipe: {
      a_roll_pct: 42,
      b_roll_pct: 43,
      screen_or_graphic_pct: 15,
      b_roll_hold_sec: [1.5, 3.2],
      lens_feel: "20mm–28mm immersive wide-normal handheld",
      camera_movement: "Dynamic handheld POV, selfie walk-and-talk, wide environmental scale",
      framing_notes: "Include strangers, environments, and reaction shots; frame wide enough that viewers feel placed inside the journey."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -18,
      music_bed_db_solo: -8,
      sfx_density: "heavy",
      room_tone_keep: false,
      beat_sync: true,
      sound_notes: "Dynamic score shifts constantly with tension (playful pizzicato -> tense pulse -> silence drop -> cinematic swell); crisp riser/hit punctuation."
    },
    visual_rules: {
      color_grade: "Vibrant, crisp high-dynamic-range look; bright legible faces",
      caption_enabled: false,
      caption_style: "Kinetic emphasis captions on key punchlines + live quest HUD/map trackers",
      caption_placement: "Center-lower for punchlines; top-left for quest score/budget HUD",
      max_words_per_line: 4,
      chapter_cards: "Animated map / milestone progress overlays",
      graphic_density: "High — progress maps, budget/mile counters, rule reminders"
    },
    beats: [
      {
        id: "in-medias-res",
        label: "In-Medias-Res Hook",
        color_role: "hook",
        pct_start: 0,
        pct_end: 8,
        goal: "Hook with the highest-stakes moment or absurd premise in 20–45 seconds.",
        camera: "Urgent handheld action + crisp VO explanation",
        cut_rule: "1.6s cuts; end on cliffhanger freeze/smash cut into premise",
        audio_cue: "Tension riser -> smash cut silence -> quest theme",
        ai_instruction: "Pull peak mid-story conflict clip for first 8s, then snap to clean premise setup."
      },
      {
        id: "rules-and-launch",
        label: "Quest Rules & First Step",
        color_role: "setup",
        pct_start: 8,
        pct_end: 24,
        goal: "Make the rules, win condition, and lose condition unmistakable in 15 seconds.",
        camera: "Clear A-roll + simple visual rules card",
        cut_rule: "2.5s cuts; plant first open loop ('if we miss the 6 PM train, it's over')",
        audio_cue: "Energetic adventure cue at -18 dB under voice",
        ai_instruction: "Highlight rule sentences and generate 3-bullet animated rule card + HUD tracker."
      },
      {
        id: "act2-escalation",
        label: "Escalating Complications",
        color_role: "broll",
        pct_start: 24,
        pct_end: 65,
        goal: "Stack 2–3 progressively harder twists where plan A fails.",
        camera: "Candid interactions, transit chaos, quick reaction tight shots",
        cut_rule: "Maintain 22 cuts/min; drop music cleanly on every awkward/unexpected interaction",
        audio_cue: "Rapid stem swaps (playful -> tense -> abrupt mute)",
        ai_instruction: "Ensure no 90s block goes without a state change on the quest HUD."
      },
      {
        id: "dark-night-twist",
        label: "All-Is-Lost Moment",
        color_role: "turn",
        pct_start: 65,
        pct_end: 82,
        goal: "Reach the lowest point where quitting or failing looks real.",
        camera: "Intimate tired handheld + environmental obstacle wide",
        cut_rule: "Pause pacing briefly to 3.8s ASL so emotional stakes land",
        audio_cue: "Strip playful score; low drone or raw room sound only",
        ai_instruction: "Locate biggest obstacle sequence; mute upbeat stems and slow cut cadence briefly."
      },
      {
        id: "climax-resolution",
        label: "Final Push & Payoff",
        color_role: "payoff",
        pct_start: 82,
        pct_end: 100,
        goal: "Deliver the earned emotional/physical finish line and close every open loop.",
        camera: "High-energy final sprint -> wide triumphant/honest arrival",
        cut_rule: "2.0s cuts into climax, then hold payoff emotion cleanly 5s; end fast",
        audio_cue: "Heroic swell to -8 dB on payoff, clean drop on final line",
        ai_instruction: "Resolve quest HUD to Complete/Failed, close open loops, cut generic outro."
      }
    ],
    ai_editability: {
      score: 6,
      tier: "assisted",
      automated_pct: 62,
      ai_handles: [
        "First-pass assembly cut stripping pauses >200ms and dead transit walking",
        "Logging every potential hook, open-loop, and obstacle moment from transcript",
        "Generating animated HUD trackers, maps, and rule cards",
        "Audio cleanup, LUFS leveling, and initial music ducking"
      ],
      human_handles: [
        "Narrative restructuring (moving scenes, withholding reveals, crafting comedic timing)",
        "Custom music-drop timing and SFX comedic punctuation",
        "Writing crisp VO bridges that raise stakes between raw field clips"
      ],
      recommended_stack: ["WhisperX", "Claude Story Architect", "HyperFrames", "Premiere / Resolve"],
      ffmpeg_hint: "silenceremove=0.20s + chapter/HUD overlays + loudnorm=-14 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Log Story Beats & Stakes", owner: "AI", tool: "WhisperX + LLM", instruction: "Index all transcripts by Hook Candidates, Obstacles, Interactions, and Payoffs." },
      { step: 2, title: "Build 3-Act Paper Edit", owner: "AI", tool: "LLM Story Editor", instruction: "Compress 4+ hours of raw footage into a tight 15-minute narrative spine with open loops." },
      { step: 3, title: "Generate HUD & Map Cards", owner: "AI", tool: "HyperFrames", instruction: "Build quest rule cards, maps, and live progress trackers." },
      { step: 4, title: "Record VO Bridges & Polish Cuts", owner: "Human", tool: "Mic + NLE", instruction: "Record missing 5–10s VO connectors and dial exact comedic music-cut timing." },
      { step: 5, title: "Final Sound Design & QC", owner: "Human", tool: "NLE", instruction: "Layer risers, whooshes, and crowd/room ambience to lock retention." }
    ],
    preshoot_checklist: [
      "Define crystal-clear win/lose stakes BEFORE turning on the camera",
      "Narrate what you're trying to do BEFORE every attempt (creates natural open loops)",
      "Film reaction shots of strangers, teammates, and obstacles immediately",
      "Never turn the camera off during the awkward/failing moments — that's Act II gold",
      "Record clean post-quest voiceover notes in a quiet car or room"
    ],
    avoid: [
      "Burying the premise under 2 minutes of packing bags and airport parking",
      "Keeping dead filler transit footage that adds zero tension or comedy",
      "Resolving an obstacle too easily without showing friction",
      "Dragging out a 3-minute goodbye after the quest finishes"
    ]
  },

  {
    id: "V-08",
    slug: "group-hangout-chaos",
    name: "Group Hangout / Comedy Chaos",
    family: "high-retention-youtube",
    tagline: "Multi-mic banter, reaction cutaways, smash-cut punchlines, and tight comedic timing.",
    best_for: [
      "Friend group trips, house challenges, game nights, and team offsites",
      "Creators whose main strength is chemistry, banter, and spontaneous laughs",
      "High-replayability personality channels"
    ],
    reference_feel: "High-chemistry crew vlog — lightning-fast L-cut banter, deadpan zoom-ins on reactions, and merciless cutting of dead air.",
    format: {
      aspect: "16:9",
      resolution: "1920x1080",
      fps: 30,
      runtime_sec: { min: 480, ideal: 780, max: 1320 },
      platforms: ["YouTube"],
      retention_curve: "High replay spikes around group punchlines; thrives on a laugh/turn every 30–45 seconds."
    },
    effort: "handheld",
    pacing: "fast",
    cut_rules: {
      avg_shot_length_sec: 2.3,
      cuts_per_min: 26,
      max_static_shot_sec: 4.5,
      silence_trim_ms: 180,
      filler_word_removal: "keep",
      j_l_cut_offset_ms: 250,
      primary_transition: "smash cut on reaction / 115% deadpan punch-in",
      rhythm_note: "Cut RIGHT on the peak laugh or awkward silence beat — never let a joke breathe past its peak."
    },
    shot_recipe: {
      a_roll_pct: 65,
      b_roll_pct: 25,
      screen_or_graphic_pct: 10,
      b_roll_hold_sec: [1.0, 2.5],
      lens_feel: "16mm–24mm wide so 3–5 faces fit in frame comfortably",
      camera_movement: "Whip-pans from speaker to reactor, reactive zooms, chaotic handheld",
      framing_notes: "Capture reaction faces of people NOT talking; punch-in 120% digitally for silent deadpan stares."
    },
    audio_rules: {
      target_lufs: -13.5,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -22,
      music_bed_db_solo: -10,
      sfx_density: "moderate",
      room_tone_keep: false,
      beat_sync: false,
      sound_notes: "Prioritize multi-mic voice clarity and laughter leveling (prevent clipping screams with limiter); drop music completely for awkward deadpan pauses."
    },
    visual_rules: {
      color_grade: "Bright, punchy, natural colors — zero muddy shadows",
      caption_enabled: true,
      caption_style: "Color-coded speaker captions ONLY during overlapping banter or punchlines",
      caption_placement: "Lower third, distinct color per speaker during chaos",
      max_words_per_line: 4,
      chapter_cards: "Optional short skit/location title cards",
      graphic_density: "Medium — speaker callout captions, quick freeze-frame zoom text"
    },
    beats: [
      {
        id: "cold-chaos",
        label: "5-Second Chaos Hook",
        color_role: "hook",
        pct_start: 0,
        pct_end: 6,
        goal: "Drop into a hilarious out-of-context group moment before introducing the plan.",
        camera: "Wide chaotic room + sudden punch-in reaction",
        cut_rule: "Smash cut right at the laugh peak into the day's premise",
        audio_cue: "Big laugh/shout -> record-scratch or clean silence -> title",
        ai_instruction: "Scan audio peaks + laughter energy to pull the funniest 12s cold open."
      },
      {
        id: "crew-and-plan",
        label: "Crew Intro & Premise",
        color_role: "setup",
        pct_start: 6,
        pct_end: 20,
        goal: "Introduce who is here and the loose mission/bet uniting the group.",
        camera: "Car/kitchen wide shot catching everyone talking",
        cut_rule: "Fast J-cuts; overlay name pills on each person's first funny line",
        audio_cue: "Light upbeat funk/hip-hop loop at -22 dB",
        ai_instruction: "Detect distinct speakers via diarization; add quick name tag overlays on first appearance."
      },
      {
        id: "escalating-bits",
        label: "Setpieces & Bits",
        color_role: "aroll",
        pct_start: 20,
        pct_end: 74,
        goal: "String together 3–4 distinct mini-setpieces (driving, store challenge, game, disaster).",
        camera: "Multi-angle phone + main camera whip-pans + digital punch-ins",
        cut_rule: "26 cuts/min; cut anything without energy, reaction, or setup",
        audio_cue: "Cut music abruptly during awkward/sarcastic pauses",
        ai_instruction: "Keep high laughter/energy clusters; trim dead small talk >180ms; punch-in 118% on silent reactions."
      },
      {
        id: "peak-disaster",
        label: "Peak Moment / Bet Payoff",
        color_role: "turn",
        pct_start: 74,
        pct_end: 92,
        goal: "Pay off the group bet, prank, or main event with everyone in the room.",
        camera: "Wide room angle + secondary phone reaction angle",
        cut_rule: "Rapid cross-cut between main action and reactions",
        audio_cue: "Hard limiter on group cheering; upbeat drop right after",
        ai_instruction: "Sync multi-cam clips by audio waveform and intercut speaker + reactor angles."
      },
      {
        id: "tag-outro",
        label: "Post-Credit Joke Cut",
        color_role: "payoff",
        pct_start: 92,
        pct_end: 100,
        goal: "End on a final stray funny remark rather than a scripted goodbye.",
        camera: "Loose handheld wrap-up",
        cut_rule: "Smash cut to black right on the last laugh",
        audio_cue: "Abrupt music stop + clean room punchline",
        ai_instruction: "Append best leftover 8s outtake joke as final button; cut immediately after laugh."
      }
    ],
    ai_editability: {
      score: 7,
      tier: "assisted",
      automated_pct: 68,
      ai_handles: [
        "Multi-camera audio waveform syncing across phones and main cam",
        "Scoring laughter/audio peaks to isolate the funniest 20% of 3 hours of raw footage",
        "Color-coded overlapping speaker captions when 3 people talk at once",
        "Hard limiting screams/laughs so audio stays consistent at -13.5 LUFS"
      ],
      human_handles: [
        "Comedic timing (deciding the exact frame to cut a deadpan stare)",
        "Dropping inside jokes that don't land for outside viewers"
      ],
      recommended_stack: ["WhisperX Diarization", "Audio Peak Detector", "FFmpeg", "Resolve Multicam"],
      ffmpeg_hint: "acompressor + alimiter=-1dB + loudnorm=-13.5 LUFS + dynamic 1.18x crop punch-ins"
    },
    ai_steps: [
      { step: 1, title: "Sync Multi-Cam Angles", owner: "AI", tool: "Audio Sync", instruction: "Align all group phones and main camera clips onto a single synced timeline." },
      { step: 2, title: "Rank Comedy & Energy Clusters", owner: "AI", tool: "Audio Energy + LLM", instruction: "Score clips for laughter, rapid banter, and high-emotion reactions; hide dead air." },
      { step: 3, title: "Caption Overlapping Banter", owner: "AI", tool: "WhisperX + ASS", instruction: "Add color-coded punchline captions only when multiple voices overlap." },
      { step: 4, title: "Apply Punch-Ins & Audio Limiter", owner: "AI", tool: "FFmpeg / XML", instruction: "Apply 118% punch-in on reaction silences and hard-limit audio peaks at -1 dB TP." },
      { step: 5, title: "Comedic Rhythm Cut", owner: "Human", tool: "Resolve / Premiere", instruction: "Trim joke tails by 3–8 frames and refine abrupt music mutes for maximum punch." }
    ],
    preshoot_checklist: [
      "Put a second phone recording wide audio/video on a shelf during group games or dinners",
      "Wear wireless mics on the 2 loudest/main speakers so overlapping jokes stay intelligible",
      "Set a clear group bet or goal at the start so the chaos has a spine",
      "Hold the camera on people's reactions for 2 full seconds AFTER someone says something wild",
      "Avoid shooting 100% cramped close-ups — shoot wide enough to see group body language"
    ],
    avoid: [
      "Inside jokes with zero context that alienate new viewers",
      "Uncapped audio screams clipping and blowing out viewers' headphones",
      "Keeping 5 minutes of people ordering food or deciding where to go",
      "Subtitling every single word in huge TikTok font across a 16:9 horizontal vlog"
    ]
  },

  {
    id: "V-09",
    slug: "travel-food-discovery",
    name: "Travel & Food Discovery Vlog",
    family: "high-retention-youtube",
    tagline: "Sense-of-place visuals, local voices, food close-ups, and clean geographic chapters.",
    best_for: [
      "City guides, street food tours, neighborhood explorations, and weekend trips",
      "Viewers searching specific places or wanting immersive vicarious travel",
      "Balancing practical info (names, prices, locations) with sensory B-roll"
    ],
    reference_feel: "Appetizing & grounded travel guide — crisp bite/texture audio, clean location cards, real local interactions, and zero tourist-brochure clichés.",
    format: {
      aspect: "16:9",
      resolution: "3840x2160",
      fps: 24,
      runtime_sec: { min: 480, ideal: 840, max: 1320 },
      platforms: ["YouTube"],
      retention_curve: "Chaptered stops keep viewers hopping forward; clean pacing prevents mid-trip fatigue."
    },
    effort: "handheld",
    pacing: "medium",
    cut_rules: {
      avg_shot_length_sec: 3.3,
      cuts_per_min: 18,
      max_static_shot_sec: 6.5,
      silence_trim_ms: 320,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 500,
      primary_transition: "whip/sound-bridge or clean stop-card",
      rhythm_note: "Every stop gets a tight 3-part loop: Arrival/Vibe (8s) -> Craft/Order (12s) -> First Bite & Honest Verdict (20s)."
    },
    shot_recipe: {
      a_roll_pct: 38,
      b_roll_pct: 52,
      screen_or_graphic_pct: 10,
      b_roll_hold_sec: [1.8, 3.8],
      lens_feel: "24mm street environment + 50mm/macro food close-up",
      camera_movement: "Slow smooth walk-ins, overhead plating shots, tight 45-degree steam/pour inserts",
      framing_notes: "Always shoot the storefront sign BEFORE walking in, and shoot food tight enough to fill 70% of frame."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -20,
      music_bed_db_solo: -9,
      sfx_density: "sparse",
      room_tone_keep: true,
      beat_sync: false,
      sound_notes: "Boost sizzling, crunching, and street ambience subtly (+3 dB) during food B-roll; match regional acoustic music texture without stereotypes."
    },
    visual_rules: {
      color_grade: "Rich natural food color (clean whites, warm appetizing golds/reds, never green-tinted skin)",
      caption_enabled: false,
      caption_style: "Clean place-name + price + neighborhood lower-thirds",
      caption_placement: "Lower-left clean pill + optional mini route map",
      max_words_per_line: 6,
      chapter_cards: "Yes — Stop # / Place Name / Price tag slate",
      graphic_density: "Medium — stop badges, simple map pins, price/rating tags"
    },
    beats: [
      {
        id: "destination-hook",
        label: "Sensory Tease & Mission",
        color_role: "hook",
        pct_start: 0,
        pct_end: 10,
        goal: "Show the best 3 bites/views up front and state the concrete route or budget.",
        camera: "Macro food/street sizzle montage -> direct mission line",
        cut_rule: "1.5s teaser bites into clean A-roll statement",
        audio_cue: "Street/sizzle SFX punch -> groove enters",
        ai_instruction: "Extract top 4 macro food/scenery clips and place before the mission A-roll."
      },
      {
        id: "stop-one",
        label: "Stop 1 (Establish & Taste)",
        color_role: "setup",
        pct_start: 10,
        pct_end: 35,
        goal: "Set the bar quickly with a recognizable classic or morning spot.",
        camera: "Signage -> kitchen/prep -> bite close-up -> verdict A-roll",
        cut_rule: "3.0s ASL; overlay clean Stop #1 + price card",
        audio_cue: "Keep sizzle/crunch Foley crisp over music at -20 dB",
        ai_instruction: "Enforce Storefront -> Prep -> Macro Dish -> Verdict ordering per stop."
      },
      {
        id: "stop-two-local",
        label: "Deep Cut / Local Detour",
        color_role: "broll",
        pct_start: 35,
        pct_end: 65,
        goal: "Deliver the unexpected neighborhood find or vendor conversation.",
        camera: "Candid counter interaction + transit textures",
        cut_rule: "500ms L-cuts carrying vendor/ambient voices into transit",
        audio_cue: "Fresh music cue; subtitle foreign/quiet vendor dialogue cleanly",
        ai_instruction: "Transcribe and subtitle non-English or soft-spoken vendor lines cleanly."
      },
      {
        id: "surprise-turn",
        label: "The Miss or Hidden Gem",
        color_role: "turn",
        pct_start: 65,
        pct_end: 84,
        goal: "Give an honest critique (either overrated line or surprise #1 winner).",
        camera: "Unfiltered reaction + close-up proof of why",
        cut_rule: "Hold reaction A-roll 4s cleanly so trust feels real",
        audio_cue: "Pull music down to -24 dB or mute during honest verdict",
        ai_instruction: "Keep honest critique un-cut and clear; highlight pros/cons visually."
      },
      {
        id: "ranking-wrap",
        label: "Best-of Recap & Route",
        color_role: "payoff",
        pct_start: 84,
        pct_end: 100,
        goal: "Rank the day's stops clearly so viewers leave with an actionable list.",
        camera: "Golden-hour scenic wide + 1.5s flashback clips per stop",
        cut_rule: "Fast 1.5s flashback montage for rankings -> 10s final sign-off",
        audio_cue: "Warm outro music resolution",
        ai_instruction: "Auto-build Top 3 / Recap card using flashback clips from Stops 1–3."
      }
    ],
    ai_editability: {
      score: 8,
      tier: "high",
      automated_pct: 78,
      ai_handles: [
        "Clustering GPS/EXIF footage into separate Stops automatically",
        "Ordering each stop into Exterior -> Prep -> Food Macro -> Reaction",
        "Generating Stop Title, Neighborhood, and Price lower-third cards",
        "Building the final Best-of Recap montage from each stop's best 2s shot"
      ],
      human_handles: [
        "Verifying exact spot spelling, prices, and map pins",
        "Balancing food skin/white color under mixed neon/restaurant lighting"
      ],
      recommended_stack: ["EXIF GPS + Vision", "WhisperX", "HyperFrames", "FFmpeg"],
      ffmpeg_hint: "Scene/GPS clustering -> standardized lower-thirds -> loudnorm=-14 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Cluster by GPS & Timestamp", owner: "AI", tool: "EXIF + Vision", instruction: "Group clips into Stop 1, Stop 2, Stop 3, and Transit scenes." },
      { step: 2, title: "Sequence Each Stop Loop", owner: "AI", tool: "Vision Classifier", instruction: "Order each stop: Storefront -> Cooking/Environment -> Macro Dish -> Bite & Verdict." },
      { step: 3, title: "Generate Location & Price Cards", owner: "AI", tool: "HyperFrames / ASS", instruction: "Attach clean Stop badges and subtitles for any quiet vendor dialogue." },
      { step: 4, title: "Build Finale Recap", owner: "AI", tool: "Clip Selector", instruction: "Pull top 1.5s macro dish clip from each stop for the closing ranking." },
      { step: 5, title: "Fact & Color Check", owner: "Human", tool: "Resolve", instruction: "Verify restaurant names/prices and fix warm/green restaurant cast on food." }
    ],
    preshoot_checklist: [
      "Always film 3s of the storefront sign or street corner before walking inside",
      "Hold the camera steady for 4s right over the dish BEFORE taking the first bite",
      "Film the chef/barista/street motion so the stop feels alive",
      "Describe the specific flavor/texture/price clearly (don't just say 'so good')",
      "Keep location/receipt notes in your phone so lower-thirds are 100% accurate"
    ],
    avoid: [
      "Eating messy close-ups straight into a wide lens with loud chewing noises",
      "Every dish described with the exact same '10 out of 10, insane' phrase",
      "Forgetting to put place names/prices on screen",
      "Long unedited Uber/walking clips with nothing happening"
    ]
  },

  {
    id: "V-10",
    slug: "walk-and-talk",
    name: "Walk-and-Talk / Car Confessional",
    family: "raw-conversational",
    tagline: "Zero-friction direct-to-lens thoughts recorded on a walk or drive with light visual breathing room.",
    best_for: [
      "High-frequency creators shipping 2–5x/week with zero production crew",
      "Unfiltered mindset shifts, founder lessons, and timely reactions",
      "Building deep parasocial trust through raw conversational cadence"
    ],
    reference_feel: "Intimate phone-in-hand monologue — moving background keeps the eye engaged while tight silence cuts make speech effortless.",
    format: {
      aspect: "both",
      resolution: "1920x1080",
      fps: 30,
      runtime_sec: { min: 180, ideal: 360, max: 600 },
      platforms: ["YouTube", "X", "IG Reels"],
      retention_curve: "Driven 90% by vocal conviction and idea sharpness; visual background movement prevents static fatigue."
    },
    effort: "solo-phone",
    pacing: "medium",
    cut_rules: {
      avg_shot_length_sec: 4.5,
      cuts_per_min: 13,
      max_static_shot_sec: 9.0,
      silence_trim_ms: 280,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 0,
      primary_transition: "clean jump cut with subtle 106% micro-scale alternation",
      rhythm_note: "Alternate 100% and 107% scale on jump cuts so edits feel intentional instead of glitchy; insert 1 short POV cutaway every 45s."
    },
    shot_recipe: {
      a_roll_pct: 82,
      b_roll_pct: 15,
      screen_or_graphic_pct: 3,
      b_roll_hold_sec: [2.0, 3.5],
      lens_feel: "24mm–26mm front/back phone camera at arm's length or car dash mount",
      camera_movement: "Natural walking sway or steady car dash movement",
      framing_notes: "Eye-line slightly above center; avoid shooting straight up nostrils from low dash mount; clean sky/tree movement behind head."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -25,
      music_bed_db_solo: -18,
      sfx_density: "none",
      room_tone_keep: true,
      beat_sync: false,
      sound_notes: "Voice clarity is everything — run wind/road-noise isolation without turning voice robotic; keep music barely audible or zero."
    },
    visual_rules: {
      color_grade: "Natural auto-balanced skin; slight contrast boost so flat phone log/SDR pops",
      caption_enabled: true,
      caption_style: "Clean 1-line minimalist subtitle or subtle key-phrase emphasis only",
      caption_placement: "Lower center safe zone",
      max_words_per_line: 7,
      chapter_cards: "Optional single thesis title in first 5s",
      graphic_density: "Minimal — occasional 2-word key-point pop"
    },
    beats: [
      {
        id: "direct-thesis",
        label: "No-Fluff Opening Line",
        color_role: "hook",
        pct_start: 0,
        pct_end: 12,
        goal: "Drop straight into the hot take, confession, or observation on frame 1.",
        camera: "Arm's-length walking eye-line",
        cut_rule: "Cut any breathing/camera-adjusting first 3 seconds; start mid-conviction",
        audio_cue: "Crisp isolated vocal",
        ai_instruction: "Trim opening throat clears/camera taps; start on the sharpest provocative sentence."
      },
      {
        id: "personal-story",
        label: "What Triggered This",
        color_role: "setup",
        pct_start: 12,
        pct_end: 38,
        goal: "Anchor the idea in a specific thing that just happened today.",
        camera: "Walking A-roll + 1 quick flip-camera POV shot of the street/coffee/desk",
        cut_rule: "4.5s ASL; alternate 100%/107% digital crop on jump cuts",
        audio_cue: "Optional ultra-subtle bed at -25 dB",
        ai_instruction: "Strip >280ms silences and retakes; apply alternating 1.00/1.07 scale on adjacent cuts."
      },
      {
        id: "unpacked-truth",
        label: "The Core Shift",
        color_role: "aroll",
        pct_start: 38,
        pct_end: 78,
        goal: "Walk through 2–3 clear angles on the idea without rambling.",
        camera: "Continuing walk / car turn light shift + 2 brief POV cutaways",
        cut_rule: "Insert 2.5s flip-cam or walking-feet B-roll every ~45s to reset eye fatigue",
        audio_cue: "Clean denoised dialogue",
        ai_instruction: "Remove repetitive phrasing via LLM transcript cleanup while keeping natural cadence."
      },
      {
        id: "actionable-close",
        label: "One Clear Takeaway",
        color_role: "payoff",
        pct_start: 78,
        pct_end: 100,
        goal: "Land the final thought cleanly and end before repeating yourself.",
        camera: "Steady stop-walking eye-line frame",
        cut_rule: "Hold final sentence cleanly 1.5s, hard cut out",
        audio_cue: "Pure vocal finish",
        ai_instruction: "Detect when speaker starts summarizing twice; cut right after the strongest closing line."
      }
    ],
    ai_editability: {
      score: 10,
      tier: "high",
      automated_pct: 95,
      ai_handles: [
        "100% automated transcript-based jump cutting (removing pauses >280ms, stumbles, retakes)",
        "AI voice isolation / wind & road noise cleanup",
        "Alternating 100%/107% micro-crops so jump cuts feel smooth",
        "Auto-inserting 2–3 POV B-roll cutaways from phone roll",
        "Clean subtitle generation and -14 LUFS leveling"
      ],
      human_handles: [
        "Quick 60s final watch to verify no valuable nuance got trimmed"
      ],
      recommended_stack: ["WhisperX", "Voice Isolation (RNNoise/Adobe/Descript)", "FFmpeg", "Agentic Cuts"],
      ffmpeg_hint: "afftdn/arnndn denoise -> silenceremove=0.28s -> alternating scale=1.07 crop -> loudnorm=-14 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Isolate & Denoise Vocal", owner: "AI", tool: "RNNoise / Voice Isolate", instruction: "Remove wind, traffic, and car AC rumble while keeping natural vocal warmth." },
      { step: 2, title: "Transcript Jump-Cut Pass", owner: "AI", tool: "WhisperX + LLM", instruction: "Delete false starts, um/uh fillers, and silences >280ms." },
      { step: 3, title: "Smooth Jump Cuts & POV Relief", owner: "AI", tool: "FFmpeg", instruction: "Apply alternating 107% micro-punch on cuts and insert 2–3 short flip-cam B-roll clips." },
      { step: 4, title: "Title Card & Level Audio", owner: "AI", tool: "FFmpeg / ASS", instruction: "Add clean 4s opening thesis title and normalize to -14 LUFS." },
      { step: 5, title: "60-Second Gut Check", owner: "Human", tool: "Preview", instruction: "Confirm the ending stops cleanly on the punchline." }
    ],
    preshoot_checklist: [
      "Clip a $20 wireless lav mic to your collar — turns windy walks into studio audio",
      "Walk facing soft shade or indirect light (never harsh sun squinting or backlit silhouette)",
      "Flip the camera for 5 seconds twice during the walk to give AI easy visual relief clips",
      "Start speaking with conviction immediately — skip 'so yeah, today I wanted to talk about'",
      "Stop talking 2 seconds before hitting stop recording"
    ],
    avoid: [
      "Unfiltered car AC blasting or wind clipping the iPhone mic",
      "Repeating the exact same point three different ways at the end",
      "Backlit dashboard shot where your face is completely black",
      "Over-editing with explosion SFX and flashing MrBeast captions"
    ]
  },

  {
    id: "V-11",
    slug: "sit-down-diary",
    name: "Sit-Down Diary + Cutaway B-Roll",
    family: "raw-conversational",
    tagline: "Grounded desk/couch honesty anchored by 30% visual cutaways, screenshots, and life clips.",
    best_for: [
      "Monthly recaps, life updates, deep reflections, and candid lessons",
      "Creators who film 10–15 minutes at home and patch in phone B-roll",
      "Building loyal long-form community connection"
    ],
    reference_feel: "Trusted late-night studio chat — clean warm key light, calm conversational rhythm, and phone-roll cutaways illustrating every story.",
    format: {
      aspect: "16:9",
      resolution: "3840x2160",
      fps: 24,
      runtime_sec: { min: 420, ideal: 660, max: 1080 },
      platforms: ["YouTube"],
      retention_curve: "Steady conversational arc; visual cutaways every 20–30s prevent visual stagnation."
    },
    effort: "solo-phone",
    pacing: "medium",
    cut_rules: {
      avg_shot_length_sec: 4.8,
      cuts_per_min: 13,
      max_static_shot_sec: 12.0,
      silence_trim_ms: 400,
      filler_word_removal: "light",
      j_l_cut_offset_ms: 450,
      primary_transition: "cutaway B-roll bridge across A-roll jump cuts",
      rhythm_note: "Use phone-roll B-roll and screenshots specifically to hide A-roll jump cuts whenever topics shift."
    },
    shot_recipe: {
      a_roll_pct: 68,
      b_roll_pct: 22,
      screen_or_graphic_pct: 10,
      b_roll_hold_sec: [2.5, 5.0],
      lens_feel: "35mm–50mm clean room depth",
      camera_movement: "Locked main camera + optional 4K 115% digital punch-in for emphasis",
      framing_notes: "Warm lamp in background, clean eye-line, uncluttered foreground."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -23,
      music_bed_db_solo: -15,
      sfx_density: "none",
      room_tone_keep: true,
      beat_sync: false,
      sound_notes: "Podcast-grade warm vocal EQ (+2 dB presence, gentle low cut at 85Hz); ultra-soft ambient/lo-fi bed at -23 dB or silent."
    },
    visual_rules: {
      color_grade: "Warm cozy indoor grade with natural skin tones",
      caption_enabled: false,
      caption_style: "Chapter title cards + occasional clean tweet/text/photo overlays",
      caption_placement: "Center/side clean card overlays for receipts & photos",
      max_words_per_line: 6,
      chapter_cards: "Yes — soft serif topic headings at major shifts",
      graphic_density: "Low-medium — personal photos, text screenshots, journal snippets"
    },
    beats: [
      {
        id: "open-confession",
        label: "Honest Opener",
        color_role: "hook",
        pct_start: 0,
        pct_end: 12,
        goal: "State the real situation or turning point honestly without theatrics.",
        camera: "Clean medium A-roll + 1 illustrative photo/clip",
        cut_rule: "Start at first meaningful sentence; remove warm-up chatter",
        audio_cue: "Warm clean mic vocal",
        ai_instruction: "Skip throat clearing; start on the most honest emotional statement."
      },
      {
        id: "story-chapters",
        label: "2–3 Diary Chapters",
        color_role: "aroll",
        pct_start: 12,
        pct_end: 78,
        goal: "Walk through each topic/update with visual receipts and phone clips.",
        camera: "A-roll + 115% emphasis punch-ins + 22% camera-roll B-roll",
        cut_rule: "Cover every topic shift with a 3s cutaway or soft chapter card",
        audio_cue: "Soft instrumental enters gently on chapter 1 at -23 dB",
        ai_instruction: "Segment transcript into 3 chapters; insert matching camera-roll clips over A-roll edits."
      },
      {
        id: "closing-perspective",
        label: "What I'm Carrying Forward",
        color_role: "payoff",
        pct_start: 78,
        pct_end: 100,
        goal: "Share the quiet lesson and preview what comes next.",
        camera: "Hold tight 115% framing on final 20 seconds",
        cut_rule: "Leave natural pauses up to 700ms on emotional beats",
        audio_cue: "Gentle music rise to -15 dB as final shot fades",
        ai_instruction: "Preserve natural emotional cadence in closing minute; add clean end screen space."
      }
    ],
    ai_editability: {
      score: 9,
      tier: "high",
      automated_pct: 90,
      ai_handles: [
        "Trimming silences >400ms and cleaning A-roll retakes automatically",
        "Auto-detecting topic boundaries and generating chapter cards",
        "Matching spoken nouns/events to camera-roll photos, screenshots, and clips",
        "Applying 4K->1080p 115% digital punch-ins on emotional lines",
        "Podcast-grade voice EQ + -14 LUFS mastering"
      ],
      human_handles: [
        "Swapping out any overly personal photo/screenshot AI selected",
        "Final tone check on emotional pauses"
      ],
      recommended_stack: ["WhisperX", "Photo/Clip Semantic Matcher", "FFmpeg", "Descript"],
      ffmpeg_hint: "highpass=f=85 + equalizer + silenceremove=0.40s + 1.15x punch-in crops + loudnorm=-14 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Clean Spoken A-Roll", owner: "AI", tool: "WhisperX + LLM", instruction: "Remove retakes and >400ms dead air while preserving natural light fillers." },
      { step: 2, title: "Detect 3 Topic Chapters", owner: "AI", tool: "LLM", instruction: "Label topic shifts and generate minimal chapter slates." },
      { step: 3, title: "Match Camera-Roll Cutaways", owner: "AI", tool: "Vision + Filename/Date", instruction: "Place 2.5–5s photos, screenshots, or clips over A-roll cut points." },
      { step: 4, title: "Apply 115% Punch-Ins & Vocal EQ", owner: "AI", tool: "FFmpeg", instruction: "Zoom 115% on key takeaways and level voice to -14 LUFS." },
      { step: 5, title: "Privacy & Tone Review", owner: "Human", tool: "Quick Scrub", instruction: "Verify personal screenshots/texts are safe to publish." }
    ],
    preshoot_checklist: [
      "Shoot in 4K so AI can punch in 115% cleanly with zero pixelation",
      "Drop 10–15 relevant photos, screenshots, and short clips into one folder for AI cutaways",
      "Turn off fans/AC and put mic 6–10 inches from mouth",
      "Pause 1 second between distinct stories so AI splits chapters effortlessly"
    ],
    avoid: [
      "45 seconds straight of un-cut static desk talking without a single visual cutaway or zoom",
      "Over-aggressive 150ms silence cutting that destroys emotional gravity",
      "Tiny unreadable screenshots flashed for 0.8 seconds"
    ]
  },

  {
    id: "V-12",
    slug: "uncut-lofi-camcorder",
    name: "Uncut Lo-Fi / Handheld Camcorder",
    family: "raw-conversational",
    tagline: "Nostalgic tape/digicam texture, minimal cuts, raw group audio, and zero corporate polish.",
    best_for: [
      "Late-night hangs, skate/creative crew memories, tours, and nostalgia diaries",
      "Brands/creators leaning into anti-polished Gen-Z / archival authenticity",
      "Capturing pure vibe where over-editing would kill the charm"
    ],
    reference_feel: "MiniDV / early-2000s camcorder tape — optical zoom snaps, wind-in-the-mic honesty, imperfect framing, and zero background music.",
    format: {
      aspect: "both",
      resolution: "1440x1080",
      fps: 30,
      runtime_sec: { min: 180, ideal: 420, max: 900 },
      platforms: ["YouTube", "IG Reels", "TikTok"],
      retention_curve: "Cult-like organic completion from viewers drawn to raw unscripted reality."
    },
    effort: "handheld",
    pacing: "slow",
    cut_rules: {
      avg_shot_length_sec: 8.5,
      cuts_per_min: 7,
      max_static_shot_sec: 18.0,
      silence_trim_ms: 2500,
      filler_word_removal: "keep",
      j_l_cut_offset_ms: 0,
      primary_transition: "hard tape cut (no smooth fades or whooshes)",
      rhythm_note: "Do NOT cut mid-conversation; let awkward laughs, camera zooms, and ambient silences play naturally."
    },
    shot_recipe: {
      a_roll_pct: 70,
      b_roll_pct: 28,
      screen_or_graphic_pct: 2,
      b_roll_hold_sec: [4.0, 12.0],
      lens_feel: "Digicam / CCD zoom lens or 4:3 cropped phone look",
      camera_movement: "Natural shaky handheld, optical snap-zooms onto faces/objects",
      framing_notes: "4:3 aspect option (1440x1080) or authentic date-stamp corner; embrace imperfections."
    },
    audio_rules: {
      target_lufs: -15,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -99,
      music_bed_db_solo: -12,
      sfx_density: "none",
      room_tone_keep: true,
      beat_sync: false,
      sound_notes: "Zero corporate background music under talking. Keep raw room audio, car stereo bleed, and natural camera handling sounds; limit only harsh clipping."
    },
    visual_rules: {
      color_grade: "Slight halation/grain, soft highlights, optional vintage CCD warmth or cool flash look",
      caption_enabled: false,
      caption_style: "Monospace camcorder REC / date-stamp in corner only",
      caption_placement: "Lower-right or top-left corner VCR stamp",
      max_words_per_line: 3,
      chapter_cards: "Simple black slate with date or tape number",
      graphic_density: "Minimal — date stamp only"
    },
    beats: [
      {
        id: "tape-start",
        label: "Cold Tape Start",
        color_role: "hook",
        pct_start: 0,
        pct_end: 12,
        goal: "Drop straight into a real unscripted moment as the camera clicks on.",
        camera: "Handheld optical zoom settling onto scene",
        cut_rule: "Keep the first 10–20s raw; only trim pocket-shots",
        audio_cue: "Raw mic + ambient room sound",
        ai_instruction: "Trim only accidental lens-cap/pocket clips; keep raw opening laugh or comment intact."
      },
      {
        id: "scene-blocks",
        label: "Chronological Tape Scenes",
        color_role: "aroll",
        pct_start: 12,
        pct_end: 85,
        goal: "String together 4–6 chronological slices of life with zero narration.",
        camera: "Long continuous handheld takes",
        cut_rule: "8–15s clips; only remove completely dead boring stretches >3s",
        audio_cue: "Natural room audio only; add music only on silent scenic drive",
        ai_instruction: "Select best 30–60s continuous scene blocks by speech/visual interest rather than chopping every breath."
      },
      {
        id: "tape-end",
        label: "Late-Night Sign-Off",
        color_role: "payoff",
        pct_start: 85,
        pct_end: 100,
        goal: "Close on an unforced late-night or wrap-up moment.",
        camera: "Dim street/car/kitchen shot",
        cut_rule: "Cut cleanly on natural conversation end or camera power-off",
        audio_cue: "Ambient tail -> sharp cut to black",
        ai_instruction: "Keep final scene un-rushed; stamp date on final card if desired."
      }
    ],
    ai_editability: {
      score: 8,
      tier: "high",
      automated_pct: 82,
      ai_handles: [
        "Culling pocket footage, blurry floor shots, and dead silent minutes",
        "Chronological tape assembly preserving 8–20s natural takes",
        "Optional subtle grain/4:3/date-stamp overlay from EXIF date",
        "Peak limiting so loud room laughs don't clip"
      ],
      human_handles: [
        "Picking which raw imperfect moments carry real charm vs. boring dead time"
      ],
      recommended_stack: ["Vision Trash Culler", "EXIF Stamp", "FFmpeg"],
      ffmpeg_hint: "crop=ih*4/3:ih + noise/halation LUT + drawtext date stamp + alimiter + loudnorm=-15 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Cull Trash & Pocket Clips", owner: "AI", tool: "Vision Filter", instruction: "Flag lens-blocked, floor-pointing, and completely silent static clips for removal." },
      { step: 2, title: "Select Scene Highlights", owner: "AI", tool: "WhisperX + Energy", instruction: "Keep full 10–30s conversational takes intact without chopping pauses." },
      { step: 3, title: "Optional 4:3 + Date Stamp", owner: "AI", tool: "FFmpeg", instruction: "Apply optional 4:3 crop, subtle grain, and EXIF date stamp." },
      { step: 4, title: "Protect Peaks & Level", owner: "AI", tool: "FFmpeg", instruction: "Apply soft limiter at -1 dB TP and normalize overall output to -15 LUFS." },
      { step: 5, title: "Vibe Check", owner: "Human", tool: "Playthrough", instruction: "Make sure nothing feels artificially paced or over-trimmed." }
    ],
    preshoot_checklist: [
      "Let the camera roll 5 seconds longer than feels comfortable on good moments",
      "Use real optical zoom or physical movement instead of fake digital zoom in post",
      "Don't talk 'like a YouTuber' — talk to the people with you",
      "Keep camera level on actual human moments rather than endless shoe shots"
    ],
    avoid: [
      "Chopping every 1.5s like a MrBeast short — kills the lo-fi authenticity",
      "Adding stock 'VHS glitch' transitions on every single cut",
      "Slapping upbeat corporate royalty-free ukulele music over raw room footage"
    ]
  },

  {
    id: "V-13",
    slug: "voiceover-micro-vlog",
    name: "30–60s Voiceover Micro-Vlog",
    family: "short-form-vertical",
    tagline: "Tight 9:16 daily highlight reel driven by a crisp post-recorded voiceover and 1.6s clips.",
    best_for: [
      "Daily Reels/Shorts/TikTok consistency without filming yourself talking in public",
      "Turning 10 random phone clips from your day into a polished story",
      "Creators maximizing completion rate (>90%) on vertical feeds"
    ],
    reference_feel: "Snappy vertical mini-story — crisp narrative VO over bright moving lifestyle B-roll, clean centered captions, and a seamless ending.",
    format: {
      aspect: "9:16",
      resolution: "1080x1920",
      fps: 30,
      runtime_sec: { min: 25, ideal: 42, max: 60 },
      platforms: ["IG Reels", "YouTube Shorts", "TikTok"],
      retention_curve: "Strong 3s visual+verbal hook followed by rapid 1.5s visual novelty keeping retention flat to 100%."
    },
    effort: "solo-phone",
    pacing: "fast",
    cut_rules: {
      avg_shot_length_sec: 1.6,
      cuts_per_min: 38,
      max_static_shot_sec: 2.8,
      silence_trim_ms: 140,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 150,
      primary_transition: "hard cut on voiceover phrase/beat",
      rhythm_note: "Cut every 1.2–2.2 seconds; every single sentence of the VO must correspond to a fresh visual clip."
    },
    shot_recipe: {
      a_roll_pct: 10,
      b_roll_pct: 85,
      screen_or_graphic_pct: 5,
      b_roll_hold_sec: [1.1, 2.2],
      lens_feel: "Vertical 9:16 phone 1x + 0.5x mix",
      camera_movement: "Gentle handheld movement, first-person POV, crisp action",
      framing_notes: "Keep subject in middle 60% vertical safe zone (avoid top 15% status/UI and bottom 25% Reels description/buttons)."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -20,
      music_bed_db_solo: -11,
      sfx_density: "sparse",
      room_tone_keep: false,
      beat_sync: true,
      sound_notes: "Record VO cleanly at home in a closet/desk mic; layer subtle ambient sound from clips at -26 dB so video doesn't feel muted."
    },
    visual_rules: {
      color_grade: "Bright, clean mobile contrast",
      caption_enabled: true,
      caption_style: "Clean 2–4 word white sans-serif with subtle dark pill or crisp outline",
      caption_placement: "Center-lower safe zone (above Reels UI bottom 25%)",
      max_words_per_line: 4,
      chapter_cards: "None — 1 hook headline in first 3 seconds only",
      graphic_density: "Low-medium — hook headline + crisp VO captions"
    },
    beats: [
      {
        id: "hook-3s",
        label: "3-Second Hook",
        color_role: "hook",
        pct_start: 0,
        pct_end: 12,
        goal: "Stop the scroll with an intriguing outcome, contrast, or number in <4 seconds.",
        camera: "Best visual movement clip in the whole day",
        cut_rule: "2 clips inside first 4 seconds",
        audio_cue: "Crisp VO hook sentence immediately at 0.0s",
        ai_instruction: "Write 10-word hook VO; place highest-motion visual clip first."
      },
      {
        id: "rapid-day-arc",
        label: "Chronological Mini-Arc",
        color_role: "broll",
        pct_start: 12,
        pct_end: 78,
        goal: "Tell what happened in 4–6 fast visual beats tied to one mini-theme.",
        camera: "Alternating POV, wide, and detail vertical clips",
        cut_rule: "1.4–2.0s per clip; trim VO silences to 140ms",
        audio_cue: "Music bed at -20 dB + subtle natural SFX",
        ai_instruction: "Match each 1.6s VO clause to a distinct B-roll clip; never repeat clip angles back-to-back."
      },
      {
        id: "payoff-loop",
        label: "Payoff & Loop Cut",
        color_role: "payoff",
        pct_start: 78,
        pct_end: 100,
        goal: "Land the final result or lesson and cut abruptly so viewers loop back.",
        camera: "Final finished result / reaction close-up",
        cut_rule: "Zero outro; end on exact final word",
        audio_cue: "VO finishes cleanly; music loops or cuts cleanly",
        ai_instruction: "Trim trailing silence after last VO word to 100ms for instant Reels loop."
      }
    ],
    ai_editability: {
      score: 10,
      tier: "high",
      automated_pct: 95,
      ai_handles: [
        "Turning 10–20 raw vertical phone clips + voice memo into a finished 42s reel",
        "Auto-trimming VO pauses to 140ms and selecting peak 1.6s visual windows from each clip",
        "Safe-zone caption placement (avoiding Reels/TikTok UI overlays)",
        "Auto-ducking music (-20 dB) and preserving 10% subtle original clip Foley"
      ],
      human_handles: [
        "Recording the 35-second voiceover with real energy (or approving AI script)"
      ],
      recommended_stack: ["WhisperX", "Agentic Cuts / HyperFrames", "FFmpeg"],
      ffmpeg_hint: "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920 + 1.6s clip windows + ASS captions in safe zone + loudnorm=-14 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Draft 90-Word VO Script", owner: "AI", tool: "LLM", instruction: "Turn today's bullet notes into a punchy 35–45s spoken script (90–115 words)." },
      { step: 2, title: "Trim VO Dead Air", owner: "AI", tool: "FFmpeg / WhisperX", instruction: "Cut silences >140ms so VO flows smoothly without rushed overlap." },
      { step: 3, title: "Pick Best 1.6s Clip Windows", owner: "AI", tool: "Vision Selector", instruction: "Extract sharpest 1.2–2.0s active motion window from each phone clip and match to VO lines." },
      { step: 4, title: "Burn Safe-Zone Captions & Mix", owner: "AI", tool: "FFmpeg + ASS", instruction: "Place 3–4 word captions in center-lower safe zone; mix VO (-14 LUFS) + music (-20 dB) + clip SFX (-26 dB)." },
      { step: 5, title: "Quick Loop Watch", owner: "Human", tool: "Phone Preview", instruction: "Watch once on phone to verify ending loops smoothly." }
    ],
    preshoot_checklist: [
      "Shoot everything vertically (9:16) — hold each shot steady for 3–4 seconds so AI can pick the cleanest 1.6s",
      "Capture 12–18 varied clips across the day (hands, screen, walking, wide room, reaction)",
      "Frame subjects slightly centered away from top/bottom platform icons",
      "Record your 40s voiceover afterward in a quiet spot with real conversational warmth"
    ],
    avoid: [
      "Slow 5-second static clips while the VO has already moved to two new topics",
      "Captions placed too low where Instagram/TikTok captions cover them",
      "Monotone robotic pacing or rambling intros ('here is everything I ate today...')"
    ]
  },

  {
    id: "V-14",
    slug: "handheld-single-caption",
    name: "Handheld Moment + Single Caption",
    family: "short-form-vertical",
    tagline: "Drey's measured ~28s vertical candid: moving phone camera, object-to-reaction cuts, single centered quote title, natural room sound.",
    best_for: [
      "Authentic real-life moments with friends, team, or clients (e.g. pizza-box debate)",
      "Zero-music, high-trust candid reels that don't feel 'over-edited'",
      "30-second capture-and-post moments straight from the room"
    ],
    reference_feel: "Measured from Drey's top-performing real-life reel (DcoqdqiEjIF: 3,619 views, 18.5s avg watch of 28s) — raw presence, single locked caption line, pure room audio.",
    format: {
      aspect: "9:16",
      resolution: "1080x1920",
      fps: 30,
      runtime_sec: { min: 18, ideal: 28, max: 38 },
      platforms: ["IG Reels", "TikTok", "YouTube Shorts"],
      retention_curve: "66% average watch completion (~18.5s of 28s) driven by immediate real-life curiosity and the single title hook."
    },
    effort: "solo-phone",
    pacing: "slow",
    cut_rules: {
      avg_shot_length_sec: 9.3,
      cuts_per_min: 6,
      max_static_shot_sec: 12.0,
      silence_trim_ms: 900,
      filler_word_removal: "keep",
      j_l_cut_offset_ms: 0,
      primary_transition: "simple straight handheld cut (~1 cut per 10 seconds)",
      rhythm_note: "Measured spec: ~1 cut every 10 seconds. Do NOT chop into rapid TikTok jump cuts; let the moving phone camera do the pacing."
    },
    shot_recipe: {
      a_roll_pct: 55,
      b_roll_pct: 45,
      screen_or_graphic_pct: 0,
      b_roll_hold_sec: [6.0, 11.0],
      lens_feel: "1x vertical handheld phone camera",
      camera_movement: "Moving phone camera: starts close on the object, pans/cuts to people reacting, finishes on object close-up",
      framing_notes: "Keep space in dead-center for the single black-box title caption; never frame faces behind the center text."
    },
    audio_rules: {
      target_lufs: -14.6,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -99,
      music_bed_db_solo: -99,
      sfx_density: "none",
      room_tone_keep: true,
      beat_sync: false,
      sound_notes: "Measured spec: -14.6 LUFS natural room sound ONLY. Zero background music, zero sound effects, zero robotic AI voice."
    },
    visual_rules: {
      color_grade: "Natural ungraded phone realism (light exposure balance only)",
      caption_enabled: true,
      caption_style: "One single title line in quotes inside a solid black box, held on screen the entire time",
      caption_placement: "Dead center vertical/horizontal",
      max_words_per_line: 8,
      chapter_cards: "None — the single centered quote box IS the entire hook & frame",
      graphic_density: "Minimal — 1 persistent black-box quote line only; no karaoke captions"
    },
    beats: [
      {
        id: "object-close",
        label: "Close on the Object",
        color_role: "hook",
        pct_start: 0,
        pct_end: 34,
        goal: "Establish the physical object/trigger immediately while moving phone camera holds viewer.",
        camera: "Moving handheld phone close-up on the object",
        cut_rule: "Hold ~9–10s continuous moving shot; persistent centered quote box visible from frame 1",
        audio_cue: "Natural room voices + environment (-14.6 LUFS)",
        ai_instruction: "Lock persistent single quoted title in centered black box across entire duration; open on object close-up."
      },
      {
        id: "people-react",
        label: "People Reacting",
        color_role: "aroll",
        pct_start: 34,
        pct_end: 72,
        goal: "Show genuine unscripted human reaction/debate around the object.",
        camera: "Single cut (~10s mark) to people reacting in room",
        cut_rule: "Hold ~10s; keep real overlaps, laughs, and room pacing intact",
        audio_cue: "Pure room sound (-14.6 LUFS), zero music",
        ai_instruction: "Place single clean cut at ~10s onto the strongest human reaction; do NOT trim natural pauses."
      },
      {
        id: "object-ending",
        label: "Return Close-Up on Object",
        color_role: "payoff",
        pct_start: 72,
        pct_end: 100,
        goal: "Bookend the moment by cutting back to a tight close-up of the object as the reaction lands.",
        camera: "Close-up on the object (~8s hold)",
        cut_rule: "Single clean cut ~20s mark; end cleanly around 28s",
        audio_cue: "Natural room comment/laugh lands -> clean cut out",
        ai_instruction: "Cut back to object close-up for final ~8s; normalize full mix to -14.6 LUFS without adding music."
      }
    ],
    ai_editability: {
      score: 10,
      tier: "high",
      automated_pct: 96,
      ai_handles: [
        "Selecting the 3-part ~28s structure (Object Close-up -> Reaction -> Object Close-up) at ~1 cut per 10s",
        "Rendering the exact persistent single-line quoted title inside a centered black box",
        "Loudness leveling pure room audio to exact -14.6 LUFS without music or SFX",
        "Exporting clean 1080x1920 vertical cut ready to post"
      ],
      human_handles: [
        "Approving the 1-line quoted title copy so it captures the real room joke/tension"
      ],
      recommended_stack: ["Agentic Cuts (vlog style)", "WhisperX", "FFmpeg"],
      ffmpeg_hint: "3-clip concat (~9-10s each) + drawbox/ASS centered black-box quoted title full duration + loudnorm=I=-14.6:TP=-1"
    },
    ai_steps: [
      { step: 1, title: "Select 3 Moving Handheld Windows", owner: "AI", tool: "Vision Classifier", instruction: "Pick Object Close-Up (~9.5s), People Reacting (~10.5s), and Object Ending (~8s) = ~28s total." },
      { step: 2, title: "Write Quoted Title Line", owner: "AI", tool: "LLM", instruction: "Write 1 punchy conversational line in quotes summarizing the room debate/moment." },
      { step: 3, title: "Overlay Persistent Centered Box", owner: "AI", tool: "FFmpeg drawtext/ASS", instruction: "Place single quoted line in a solid black box dead-center for 100% of runtime." },
      { step: 4, title: "Normalize Room Sound (-14.6 LUFS)", owner: "AI", tool: "FFmpeg", instruction: "Normalize pure room audio to -14.6 LUFS; add ZERO music and ZERO SFX." },
      { step: 5, title: "10-Second Authenticity Check", owner: "Human", tool: "Phone Preview", instruction: "Confirm the quote reads fast and faces aren't blocked by the center box." }
    ],
    preshoot_checklist: [
      "Keep the phone moving smoothly — start close on the physical object causing the moment",
      "Pan or shoot a clean 10s angle of the people reacting in the room",
      "Grab an 8–10s closing close-up back on the object",
      "Keep background speakers/music off in the room if possible so voices carry clearly",
      "Leave dead-center space in framing for the single black-box caption"
    ],
    avoid: [
      "Adding background music or whoosh SFX — ruins the measured raw room realism",
      "Chopping into 15 fast cuts — this style relies on ~1 cut per 10 seconds",
      "Word-by-word karaoke captions instead of the single persistent centered quote box",
      "Ending on a talking face instead of returning to the object close-up"
    ]
  },

  {
    id: "V-15",
    slug: "fast-come-with-me",
    name: "Fast 'Come With Me' / GRWM Cut",
    family: "short-form-vertical",
    tagline: "High-energy 9:16 personality hook, beat-matched action cuts, and word-level dynamic captions.",
    best_for: [
      "Event days, launches, morning routines, and behind-the-scenes hype",
      "High-energy creators speaking directly to camera between outfit/setup cuts",
      "TikTok & IG Reels discovery reach"
    ],
    reference_feel: "Magnetic vertical diary — immediate first-frame movement + direct eye contact, quick tactile cuts, and brisk upbeat energy.",
    format: {
      aspect: "9:16",
      resolution: "1080x1920",
      fps: 60,
      runtime_sec: { min: 22, ideal: 38, max: 58 },
      platforms: ["TikTok", "IG Reels", "YouTube Shorts"],
      retention_curve: "Relies on immediate physical motion + spoken curiosity in the first 1.8 seconds."
    },
    effort: "solo-phone",
    pacing: "fast",
    cut_rules: {
      avg_shot_length_sec: 1.4,
      cuts_per_min: 43,
      max_static_shot_sec: 2.5,
      silence_trim_ms: 110,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 100,
      primary_transition: "action-match cut (grabbing keys, jacket snap, car door)",
      rhythm_note: "Cut mid-movement so action carries across cuts; zero dead milliseconds between spoken phrases."
    },
    shot_recipe: {
      a_roll_pct: 50,
      b_roll_pct: 45,
      screen_or_graphic_pct: 5,
      b_roll_hold_sec: [0.9, 1.8],
      lens_feel: "Phone 1x vertical propped on counter/car/tripod",
      camera_movement: "Rapid prop setups, mirror/tabletop angles, brisk walking selfie",
      framing_notes: "Place subject in upper-middle third; leave clear space below chin for dynamic captions."
    },
    audio_rules: {
      target_lufs: -13.5,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -18,
      music_bed_db_solo: -9,
      sfx_density: "moderate",
      room_tone_keep: false,
      beat_sync: true,
      sound_notes: "Trending upbeat groove at -18 dB under energetic voice; emphasize real tactile snaps/door slams subtly."
    },
    visual_rules: {
      color_grade: "Crisp bright skin tones, vivid clean whites",
      caption_enabled: true,
      caption_style: "Punchy 2–3 word bold captions with key-word highlight",
      caption_placement: "Lower-middle safe zone",
      max_words_per_line: 3,
      chapter_cards: "3s opening bold hook sticker only",
      graphic_density: "Medium — crisp word captions + opening hook badge"
    },
    beats: [
      {
        id: "motion-hook",
        label: "1.8s Action Hook",
        color_role: "hook",
        pct_start: 0,
        pct_end: 14,
        goal: "Start mid-action while speaking the exact premise immediately.",
        camera: "Hand reaching for camera/coffee + eye-contact line",
        cut_rule: "2 rapid 0.9s cuts right out of the gate",
        audio_cue: "Upbeat track kicks in immediately on frame 1",
        ai_instruction: "Trim any dead pre-roll; force first frame to show active hand/body motion."
      },
      {
        id: "prep-to-go",
        label: "Rapid Action Montage",
        color_role: "broll",
        pct_start: 14,
        pct_end: 58,
        goal: "Show 5–7 tactile steps leading to the destination/event.",
        camera: "Counter tripod + bag pack + car door + elevator",
        cut_rule: "1.1–1.6s clips; trim pauses >110ms",
        audio_cue: "Match action snaps to downbeats",
        ai_instruction: "Tighten every spoken gap to 110ms and alternate talking angle with action insert."
      },
      {
        id: "arrival-payoff",
        label: "Arrival & Twist/Outcome",
        color_role: "payoff",
        pct_start: 58,
        pct_end: 100,
        goal: "Arrive at the real destination and deliver the honest mini-outcome.",
        camera: "Reveal wide + tight candid reaction",
        cut_rule: "End abruptly on final punchline or open question for comments",
        audio_cue: "Clean voice + tight beat end",
        ai_instruction: "Close cleanly with 0.1s tail so video loops naturally on feed."
      }
    ],
    ai_editability: {
      score: 9,
      tier: "high",
      automated_pct: 90,
      ai_handles: [
        "Aggressive <110ms silence trimming for zero-dead-air vertical pacing",
        "Selecting 1.2s peak-motion action windows from longer prep clips",
        "Generating synced 2–3 word bold safe-zone captions",
        "Leveling vocal (-13.5 LUFS) and beat-ducking background track (-18 dB)"
      ],
      human_handles: [
        "Picking a trending sound that fits the brand without copyright issues"
      ],
      recommended_stack: ["WhisperX", "Motion Peak Detector", "FFmpeg + ASS", "Agentic Cuts"],
      ffmpeg_hint: "silenceremove=0.11s + 1.2s motion-peak cuts + ASS 3-word captions + loudnorm=-13.5 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Strip Every 110ms Pause", owner: "AI", tool: "WhisperX + FFmpeg", instruction: "Tighten all spoken A-roll with zero dead gaps." },
      { step: 2, title: "Extract Action-Match B-Roll", owner: "AI", tool: "Motion Scorer", instruction: "Trim prep/transit clips to peak 1.1–1.6s motion windows." },
      { step: 3, title: "Sync Captions & Hook Badge", owner: "AI", tool: "ASS / HyperFrames", instruction: "Generate bold 3-word captions inside vertical safe bounds." },
      { step: 4, title: "Beat-Mix Audio", owner: "AI", tool: "FFmpeg", instruction: "Duck music -18 dB under voice, normalize to -13.5 LUFS." },
      { step: 5, title: "Frame-1 Motion Verify", owner: "Human", tool: "Phone Check", instruction: "Verify frame 1 is moving and captions clear platform UI." }
    ],
    preshoot_checklist: [
      "Start moving BEFORE you finish your first sentence — never sit still waiting to hit record",
      "Film actions in tight 3s bursts (grabbing gear, opening door, walking past mirror)",
      "Speak 15% more energetically than normal room volume",
      "Leave clean headroom/chin space for vertical captions"
    ],
    avoid: [
      "2 seconds of staring at the camera silently before starting",
      "Holding a single boring mirror clip for 8 seconds",
      "Placing captions behind the TikTok/Reels right-side buttons"
    ]
  },

  {
    id: "V-16",
    slug: "screen-plus-irl-build",
    name: "Split-Screen / Screen + IRL Build Vlog",
    family: "hybrid-ai-native",
    tagline: "Picture-in-picture, split layouts, terminal/UI proofs, and real-world testing woven into one build story.",
    best_for: [
      "AI tool demos, hardware/robotics builds, automation workflows, and creative tech",
      "Showing simultaneously WHAT you clicked/built and HOW it behaved in real life",
      "Creators who want high information density without boring screen shares"
    ],
    reference_feel: "Hyper-clear visual engineering vlog — crisp PiP/split layouts, smooth cursor zooms, and live real-world tests proving the build.",
    format: {
      aspect: "16:9",
      resolution: "3840x2160",
      fps: 30,
      runtime_sec: { min: 240, ideal: 450, max: 720 },
      platforms: ["YouTube", "X"],
      retention_curve: "High save/bookmark rate because viewers see both the workflow and the real-world payoff."
    },
    effort: "solo-phone",
    pacing: "medium",
    cut_rules: {
      avg_shot_length_sec: 3.1,
      cuts_per_min: 19,
      max_static_shot_sec: 6.0,
      silence_trim_ms: 260,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 300,
      primary_transition: "layout morph (full cam <-> PiP screen <-> 50/50 split)",
      rhythm_note: "Switch visual layout every 8–15 seconds so the brain sees motion even during software demos."
    },
    shot_recipe: {
      a_roll_pct: 30,
      b_roll_pct: 25,
      screen_or_graphic_pct: 45,
      b_roll_hold_sec: [2.0, 4.0],
      lens_feel: "Crisp desk webcam/cam + 4K screen + handheld IRL test phone",
      camera_movement: "Locked desk A-roll + dynamic digital screen zooms + handheld test clips",
      framing_notes: "Design PiP corner cleanly (rounded border, subtle shadow); never block key UI buttons with your face cam."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -21,
      music_bed_db_solo: -10,
      sfx_density: "sparse",
      room_tone_keep: false,
      beat_sync: false,
      sound_notes: "Crisp voiceover + clean subtle UI pop on layout switches; muted keyboard noise."
    },
    visual_rules: {
      color_grade: "Clean neutral studio contrast; preserve sharp UI text legibility",
      caption_enabled: false,
      caption_style: "Terminal/architecture callout labels + key metric badges",
      caption_placement: "Top bar or clean floating callout cards",
      max_words_per_line: 6,
      chapter_cards: "Minimal dark/cyan pipeline step badges (STEP 1 -> RESULT)",
      graphic_density: "High — split screens, PiP rounded cards, highlighted UI regions"
    },
    beats: [
      {
        id: "irl-result-first",
        label: "Show Finished Thing Working IRL",
        color_role: "hook",
        pct_start: 0,
        pct_end: 12,
        goal: "Prove the build actually works in the real world in the first 20 seconds.",
        camera: "50/50 split: screen command on left, IRL test result on right",
        cut_rule: "2.2s dynamic cuts; zero setup preamble",
        audio_cue: "Crisp clean hook line + subtle UI pop",
        ai_instruction: "Open with 50/50 split-screen combining final screen run and IRL outcome clip."
      },
      {
        id: "architecture-why",
        label: "Why & Simple Blueprint",
        color_role: "setup",
        pct_start: 12,
        pct_end: 26,
        goal: "Explain the 3-step idea in plain language using one clean diagram.",
        camera: "Full-frame A-roll -> clean 3-node diagram card",
        cut_rule: "Keep explanation under 60s; trim all jargon",
        audio_cue: "Subtle synth groove enters at -21 dB",
        ai_instruction: "Generate 3-box visual diagram card from spoken system summary."
      },
      {
        id: "build-and-pip",
        label: "Build Montage + PiP Walkthrough",
        color_role: "broll",
        pct_start: 26,
        pct_end: 68,
        goal: "Walk through building it using PiP, UI zooms, and quick desk/coffee B-roll breaks.",
        camera: "PiP face + zoomed UI + 2 IRL cutaways",
        cut_rule: "Morph layout every 8–15s; speed-ramp boring installs 8x",
        audio_cue: "Music rises to -10 dB during speed-ramped code/wiring",
        ai_instruction: "Alternate Full Face / PiP Screen / Zoomed UI every 10s based on transcript cues."
      },
      {
        id: "live-test-turn",
        label: "First Live Test (And Bug)",
        color_role: "turn",
        pct_start: 68,
        pct_end: 86,
        goal: "Run it live, catch one real hiccup, fix it, and re-run.",
        camera: "Split-screen terminal error + real-world reaction",
        cut_rule: "Fast 2.0s cuts between log/terminal and face",
        audio_cue: "Drop music on failure; clean chime on green pass",
        ai_instruction: "Sync terminal/screen run timestamp with face reaction clip into 50/50 split."
      },
      {
        id: "live-ship-cta",
        label: "Live Link & Next",
        color_role: "payoff",
        pct_start: 86,
        pct_end: 100,
        goal: "Show live URL/tool running cleanly and tell viewers where to try or clone it.",
        camera: "Clean wide desk + URL card overlay",
        cut_rule: "Crisp 15s wrap-up, no fluff",
        audio_cue: "Clean synth resolve",
        ai_instruction: "Overlay repo/live URL badge cleanly during closing 10 seconds."
      }
    ],
    ai_editability: {
      score: 10,
      tier: "high",
      automated_pct: 92,
      ai_handles: [
        "Programmatic FFmpeg/HyperFrames split-screen, PiP rounded borders, and UI region zoom",
        "Auto-switching layout every 8–15s based on speech context",
        "Speed-ramping slow loading/install screens 8x automatically",
        "Rendering step badges, URL pills, and 3-box system diagrams from JSON"
      ],
      human_handles: [
        "Confirming PiP box never hides a specific UI element being pointed at"
      ],
      recommended_stack: ["HyperFrames", "WhisperX", "FFmpeg filter_complex", "Agentic Cuts"],
      ffmpeg_hint: "hstack/overlay PiP with rounded alpha mask + crop zoompan + silenceremove=0.26s + loudnorm=-14 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Sync Face Cam + Screen Capture", owner: "AI", tool: "Audio Sync", instruction: "Align webcam A-roll and desktop screen capture on a single timebase." },
      { step: 2, title: "Classify Layout State per Beat", owner: "AI", tool: "LLM + Transcript", instruction: "Assign Full Cam, PiP, Zoomed UI, or 50/50 Split every 8–15 seconds." },
      { step: 3, title: "Render Split/PiP & Diagrams", owner: "AI", tool: "FFmpeg / HyperFrames", instruction: "Composite rounded PiP, UI zoom crops, and step/URL callout cards." },
      { step: 4, title: "Speed-Ramp Dead Waiting", owner: "AI", tool: "FFmpeg", instruction: "Speed up long installs/builds 8x with music swell." },
      { step: 5, title: "UI Legibility Spot Check", owner: "Human", tool: "Scrub", instruction: "Check that zoomed screen text is crisp and no secrets appear." }
    ],
    preshoot_checklist: [
      "Record screen and face cam as TWO separate files (never bake tiny webcam inside OBS — gives AI full layout control)",
      "Zoom browser/editor to 125%–150% before recording so text stays legible on phones",
      "Film a 15s vertical/horizontal phone clip of the tool working in real life for the 50/50 opener",
      "Keep clean separate mic track"
    ],
    avoid: [
      "Baking a tiny blurry webcam permanently over the bottom-right corner of the screen capture",
      "Unreadable 8pt terminal font at 100% full-screen scale",
      "10 minutes of setup before showing the actual working output"
    ]
  },

  {
    id: "V-17",
    slug: "chapter-motion-annotated",
    name: "Chapter-Card & Motion-Annotated Vlog",
    family: "hybrid-ai-native",
    tagline: "Real-life vlog upgraded with Motion Studio-style kinetic chapter cards, animated stats, and visual callouts.",
    best_for: [
      "Monthly business reviews, case-study vlogs, and structured creator storytelling",
      "Creators pairing HyperFrames/Motion Studio graphics with handheld footage",
      "Turning casual footage into a polished high-authority episode"
    ],
    reference_feel: "Editorial motion-upgraded vlog — crisp serif/sans chapter dividers, floating timeline/stat overlays, and purposeful rhythm.",
    format: {
      aspect: "16:9",
      resolution: "3840x2160",
      fps: 30,
      runtime_sec: { min: 360, ideal: 600, max: 960 },
      platforms: ["YouTube"],
      retention_curve: "Chapter cards act as visual palate cleansers that re-anchor viewer attention every 2 minutes."
    },
    effort: "handheld",
    pacing: "medium",
    cut_rules: {
      avg_shot_length_sec: 3.5,
      cuts_per_min: 17,
      max_static_shot_sec: 7.0,
      silence_trim_ms: 320,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 400,
      primary_transition: "animated chapter card / clean motion wipe",
      rhythm_note: "Hit motion callouts directly on spoken emphasis words; let full-screen chapter slates breathe 1.6 seconds."
    },
    shot_recipe: {
      a_roll_pct: 45,
      b_roll_pct: 35,
      screen_or_graphic_pct: 20,
      b_roll_hold_sec: [2.0, 4.0],
      lens_feel: "24mm–35mm clean editorial framing",
      camera_movement: "Steady handheld + intentional tripod A-roll",
      framing_notes: "Leave clean left or right side negative space on key A-roll takes so floating motion cards sit cleanly beside your face."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -20,
      music_bed_db_solo: -9,
      sfx_density: "moderate",
      room_tone_keep: true,
      beat_sync: false,
      sound_notes: "Pair every chapter slate and motion stat card with a subtle crisp mechanical click/thud SFX at -18 dB."
    },
    visual_rules: {
      color_grade: "Editorial contrast, deep clean blacks matching dark motion cards",
      caption_enabled: false,
      caption_style: "Kinetic callout cards, animated counters, and serif chapter dividers",
      caption_placement: "Side-split negative space or full-screen 1.6s slate",
      max_words_per_line: 5,
      chapter_cards: "Yes — signature 1.6s Motion Studio-style chapter slates",
      graphic_density: "High — animated cards, numbers, timelines, checklists"
    },
    beats: [
      {
        id: "hook-stat-card",
        label: "Hook + Hero Card",
        color_role: "hook",
        pct_start: 0,
        pct_end: 10,
        goal: "Pair an immediate real-world moment with one bold visual stat/question card.",
        camera: "Handheld A-roll -> clean full-frame title slate",
        cut_rule: "2.5s cuts ending on a crisp 1.6s title slate",
        audio_cue: "Mechanical click sting on title slate",
        ai_instruction: "Extract headline number/claim from intro and render opening Motion card."
      },
      {
        id: "chapter-one",
        label: "Chapter 01 (Annotated A/B-Roll)",
        color_role: "setup",
        pct_start: 10,
        pct_end: 38,
        goal: "Deliver Act 1 story while visual callouts make complex points instant to grasp.",
        camera: "Rule-of-thirds A-roll + B-roll cutaways",
        cut_rule: "Place motion callout cards on key spoken nouns/numbers",
        audio_cue: "Clean voice + subtle mechanical pop on card entries",
        ai_instruction: "Map word timestamps of key numbers/steps to HyperFrames motion overlay triggers."
      },
      {
        id: "chapter-two",
        label: "Chapter 02 (Field & Timeline)",
        color_role: "broll",
        pct_start: 38,
        pct_end: 70,
        goal: "Show real-world execution anchored by a floating timeline or progress tracker.",
        camera: "Field handheld + desk progress clips",
        cut_rule: "3.2s ASL; 400ms L-cuts across B-roll",
        audio_cue: "Music shifts slightly warmer at -20 dB",
        ai_instruction: "Insert Chapter 02 slate; render animated progress/timeline bar on key transition."
      },
      {
        id: "chapter-three-payoff",
        label: "Chapter 03 (Lesson & Recap)",
        color_role: "payoff",
        pct_start: 70,
        pct_end: 100,
        goal: "Close with a 3-bullet animated summary card over final B-roll/A-roll.",
        camera: "Clean A-roll + closing B-roll montage",
        cut_rule: "Hold summary checklist cleanly 6s; resolve ending fast",
        audio_cue: "Subtle swells -> clean drop on final bullet",
        ai_instruction: "Auto-compile 3 takeaways into closing motion card synced to final A-roll."
      }
    ],
    ai_editability: {
      score: 9,
      tier: "high",
      automated_pct: 88,
      ai_handles: [
        "Detecting spoken numbers, steps, and chapter pivots from WhisperX word timestamps",
        "Auto-generating HyperFrames / HTML-rendered transparent chapter cards & stat animations",
        "Compositing overlays on exact word-hit timestamps with subtle click SFX",
        "Trimming silences >320ms and leveling mix to -14 LUFS"
      ],
      human_handles: [
        "Picking the 4–6 highest-impact phrases to animate (avoiding clutter)"
      ],
      recommended_stack: ["WhisperX Word Timestamps", "HyperFrames / Motion Studio", "FFmpeg"],
      ffmpeg_hint: "Composite transparent WebM/MOV motion cards at exact word timestamps + mechanical click SFX + loudnorm=-14 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Word-Level Transcript & Beat Table", owner: "AI", tool: "WhisperX + LLM", instruction: "Identify 3 chapter breaks and 6–8 hero numbers/phrases with exact ms timestamps." },
      { step: 2, title: "Render Motion Cards", owner: "AI", tool: "HyperFrames / Motion Studio", instruction: "Render transparent chapter slates, counters, and 3-bullet summary cards." },
      { step: 3, title: "Assemble Clean A/B-Roll Spine", owner: "AI", tool: "FFmpeg / EDL", instruction: "Cut silences >320ms, add 400ms L-cuts, and weave 35% B-roll." },
      { step: 4, title: "Composite Cards & SFX Hits", owner: "AI", tool: "FFmpeg", instruction: "Overlay rendered motion cards on exact spoken-word timestamps with subtle -18 dB SFX ticks." },
      { step: 5, title: "Restraint Review", owner: "Human", tool: "Playthrough", instruction: "Ensure graphics reinforce the story instead of crowding the face." }
    ],
    preshoot_checklist: [
      "Frame A-roll slightly left or right on key explanations so motion graphics have clean space",
      "Say clear chapter transitions or numbers cleanly so word-timestamp triggers hit sharply",
      "Capture dark/moody or clean uncluttered backgrounds that pair well with sharp cards",
      "Leave 1s pauses before big topic pivots for clean chapter slate insertion"
    ],
    avoid: [
      "Animating EVERY single sentence — reserve motion cards for the 10–15% hero moments",
      "Clashing neon comic templates over calm realistic footage",
      "Covering your eyes or mouth with floating stat cards"
    ]
  },

  {
    id: "V-18",
    slug: "week-in-5-minutes",
    name: "Condensed Week-in-5-Minutes Recap",
    family: "hybrid-ai-native",
    tagline: "7 days of messy phone clips compressed by AI into a crisp 5-minute Mon–Sun story.",
    best_for: [
      "Busy founders and creators who shoot 30 random clips all week with zero edit time",
      "Consistent Sunday recap series across YouTube or X",
      "Maximum output-to-effort ratio when pairing AI curation with 15-min VO"
    ],
    reference_feel: "Tight weekly chronicle — clean Mon–Sun day tags, rapid best-of-day highlights, and one overarching narrative voiceover.",
    format: {
      aspect: "16:9",
      resolution: "1920x1080",
      fps: 30,
      runtime_sec: { min: 210, ideal: 300, max: 420 },
      platforms: ["YouTube", "X"],
      retention_curve: "Daily progression creates built-in forward momentum ('what happened by Friday?')."
    },
    effort: "solo-phone",
    pacing: "fast",
    cut_rules: {
      avg_shot_length_sec: 2.4,
      cuts_per_min: 25,
      max_static_shot_sec: 4.5,
      silence_trim_ms: 240,
      filler_word_removal: "strict",
      j_l_cut_offset_ms: 300,
      primary_transition: "day-marker card (MON -> TUE -> WED) + hard cut",
      rhythm_note: "Each day gets 30–50 seconds max unless a major event earns 75s; let VO carry across clips while key live soundbites punch through."
    },
    shot_recipe: {
      a_roll_pct: 25,
      b_roll_pct: 65,
      screen_or_graphic_pct: 10,
      b_roll_hold_sec: [1.5, 3.0],
      lens_feel: "Phone 1x/0.5x mix + occasional desk/screen clip",
      camera_movement: "Mixed handheld life clips, quick selfies, event snippets",
      framing_notes: "Shoot horizontal all week if targeting YouTube 16:9 (or pillarbox intentionally cleanly only for rare 9:16 texts/clips)."
    },
    audio_rules: {
      target_lufs: -14,
      true_peak_db: -1.0,
      music_bed_db_under_voice: -20,
      music_bed_db_solo: -9,
      sfx_density: "sparse",
      room_tone_keep: true,
      beat_sync: false,
      sound_notes: "Weekly VO unifies mixed phone mics; punch in raw clip audio cleanly for funny/important 3–6s live soundbites."
    },
    visual_rules: {
      color_grade: "Clean auto-normalize exposure/white-balance across mixed phone scenes",
      caption_enabled: false,
      caption_style: "Minimalist Mon–Sun corner pill + key event label",
      caption_placement: "Top-left day pill (MON · 01)",
      max_words_per_line: 4,
      chapter_cards: "Yes — crisp 0.6s Mon–Sun day divider badges",
      graphic_density: "Medium — day pills, progress counter, rare screenshot"
    },
    beats: [
      {
        id: "week-premise",
        label: "The Week's Headline",
        color_role: "hook",
        pct_start: 0,
        pct_end: 10,
        goal: "Summarize the week's main goal or surprise outcome in 25 seconds.",
        camera: "Best 5 clips from the week flashed rapidly",
        cut_rule: "1.4s cuts into clean title",
        audio_cue: "Opening VO thesis sentence",
        ai_instruction: "Pick peak visual clip from Mon–Sun to preview the week's central arc."
      },
      {
        id: "mon-wed-build",
        label: "Mon–Wed (Momentum)",
        color_role: "setup",
        pct_start: 10,
        pct_end: 45,
        goal: "Cover early-week work, setups, and seeds planted.",
        camera: "Chronological phone clips sorted by EXIF weekday",
        cut_rule: "2.3s ASL; clean MON / TUE / WED corner pills",
        audio_cue: "Upbeat steady bed at -20 dB under VO",
        ai_instruction: "Bucket Mon/Tue/Wed clips by EXIF weekday; select top 2.2s window per clip."
      },
      {
        id: "thu-fri-turn",
        label: "Thu–Fri (Crunch / Turn)",
        color_role: "turn",
        pct_start: 45,
        pct_end: 78,
        goal: "Highlight the mid/late-week curveball, launch, or peak live moment.",
        camera: "Live room audio soundbite + screen/field proof",
        cut_rule: "Pause VO to let 5–10s live raw clip audio play cleanly",
        audio_cue: "Fade VO briefly for live room moment; music drops if tense",
        ai_instruction: "Detect highest-energy live speech clips from Thu–Fri to drop in as un-narrated live moments."
      },
      {
        id: "weekend-lesson",
        label: "Weekend & Next Week",
        color_role: "payoff",
        pct_start: 78,
        pct_end: 100,
        goal: "Land the Sunday decompression + honest 1-sentence lesson for next week.",
        camera: "Relaxed weekend B-roll + 15s direct camera wrap",
        cut_rule: "Slow gently to 3.2s holds on final 30s; hard wrap",
        audio_cue: "Warm outro swell",
        ai_instruction: "Generate brief Sunday wrap and clean ending card."
      }
    ],
    ai_editability: {
      score: 10,
      tier: "high",
      automated_pct: 94,
      ai_handles: [
        "Sorting an entire week's messy folder by EXIF weekday (Mon–Sun)",
        "Auto-generating a tight 700-word weekly VO script from your clip descriptions & transcripts",
        "Cutting each clip to its sharpest 1.5–3s window and generating MON–SUN day pills",
        "Ducking music (-20 dB) around VO and punching in raw live soundbites",
        "Auto-normalizing exposure/white balance across wildly different lighting"
      ],
      human_handles: [
        "Recording the 4-minute VO script in one sitting on Sunday night"
      ],
      recommended_stack: ["EXIF + Gemini Vision", "WhisperX", "HyperFrames", "FFmpeg"],
      ffmpeg_hint: "EXIF weekday clustering -> best 2s clip trims -> day pill overlays -> auto color normalize -> loudnorm=-14 LUFS"
    },
    ai_steps: [
      { step: 1, title: "Dump Folder & Sort Mon–Sun", owner: "AI", tool: "EXIF + Vision", instruction: "Read all clip timestamps, discard accidental pocket clips, and bucket by weekday." },
      { step: 2, title: "Draft 5-Min Weekly VO Script", owner: "AI", tool: "LLM + Transcripts", instruction: "Write a tight ~700-word narrative connecting the week's clips around 1 central arc." },
      { step: 3, title: "Trim Peak Windows & Add Day Pills", owner: "AI", tool: "FFmpeg + ASS", instruction: "Extract sharpest 1.5–3s windows per clip and stamp MON..SUN corner pills." },
      { step: 4, title: "Sync VO + Live Soundbites", owner: "AI", tool: "WhisperX + FFmpeg", instruction: "Align recorded Sunday VO to visuals while opening mic tracks for 3–6s live clips." },
      { step: 5, title: "Final Quick Review", owner: "Human", tool: "Playthrough", instruction: "Check that any rare vertical clips are cleanly framed and publish." }
    ],
    preshoot_checklist: [
      "Dump every clip from the week into ONE folder (`week-XX-raw`) — AI handles the sorting",
      "Film horizontal (16:9) all week if publishing on YouTube",
      "Whenever something funny or intense happens, capture 10s with audio so AI can drop it in live",
      "Jot 1 sentence each night in Notes on what actually mattered that day"
    ],
    avoid: [
      "Spending 40 seconds on a Tuesday morning coffee when nothing happened Tuesday",
      "Mixing 16:9 and 9:16 with ugly raw black sidebars instead of clean blurred/split framing",
      "Recording a tired, low-energy VO reading word-for-word like a robot"
    ]
  }
];
