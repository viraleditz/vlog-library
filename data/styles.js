// Single source of truth for Vlog Studio (vlog.dreytools.com) by Viral Editz.
// 6 style families, 40 creator-backed vlog styles (V-01 through V-40).
// Verified YouTube video IDs and thumbnails checked HTTP 200 via oEmbed & i.ytimg.com.

export const FAMILIES = [
  {
    "id": "cinematic-story",
    "name": "Cinematic & Visual Story",
    "description": "Designed motion, intentional lighting, music-led transitions, and visual essays."
  },
  {
    "id": "builder-routine",
    "name": "Builder, Founder & Day-in-the-Life",
    "description": "Shipping updates, sprint logs, and real work blended with personal stakes."
  },
  {
    "id": "high-retention-youtube",
    "name": "High-Retention YouTube Story",
    "description": "Narrative arcs, escalating stakes, group chemistry, and discovery pacing."
  },
  {
    "id": "raw-conversational",
    "name": "Raw, Authentic & Conversational",
    "description": "Low-friction handheld honesty, direct eye-line connection, and zero over-editing."
  },
  {
    "id": "short-form-vertical",
    "name": "Short-Form Vertical (9:16)",
    "description": "Reels, Shorts, and TikTok vlog cuts built for first-frame retention and loops."
  },
  {
    "id": "hybrid-ai-native",
    "name": "Hybrid & AI-Native",
    "description": "Screen capture, chapter cards, motion callouts, and high-compression recaps."
  }
];

export const STYLES = [
  {
    "id": "V-01",
    "slug": "kinetic-city",
    "name": "Kinetic City / Narrative Montage",
    "family": "cinematic-story",
    "tagline": "Fast urban movement, whip-pan transitions, and beat-driven B-roll framing a spoken thesis.",
    "best_for": [
      "City trips, studio moves, and creative reset days",
      "Turning an ordinary errand day into high-energy momentum",
      "Creators who shoot wide establishing frames and crisp sound bites"
    ],
    "reference_feel": "Classic New York kinetic filmmaker style: propulsive acoustic/lo-fi percussion, wide handheld movement, and sharp narrative voiceover.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 300,
        "ideal": 540,
        "max": 840
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "High opening spike via cold-open motion, steady sawtooth dips rescued every 45s by music drops."
    },
    "effort": "planned",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.6,
      "cuts_per_min": 23,
      "max_static_shot_sec": 4.5,
      "silence_trim_ms": 250,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 450,
      "primary_transition": "whip-pan & match-cut on motion",
      "rhythm_note": "Cut on physical motion vectors (door swings, footsteps, camera lifts) and snare hits during montage bursts."
    },
    "shot_recipe": {
      "a_roll_pct": 40,
      "b_roll_pct": 55,
      "screen_or_graphic_pct": 5,
      "b_roll_hold_sec": [
        1.2,
        2.8
      ],
      "lens_feel": "16mm–24mm wide angle with visible parallax",
      "camera_movement": "Fast walk-bys, tripod drop-downs, overhead tabletop inserts, low-angle street tracking",
      "framing_notes": "Place subject slightly off-center with deep foreground pass-bys; never hold two static locked frames back-to-back."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -19,
      "music_bed_db_solo": -7,
      "sfx_density": "moderate",
      "room_tone_keep": true,
      "beat_sync": true,
      "sound_notes": "Layer real street ambience (train rattle, crosswalk beep, coffee grinder) at -26 dB under beat-synced cuts; duck music aggressively on spoken punchlines."
    },
    "visual_rules": {
      "color_grade": "Crisp contrast, warm highlights, clean neutral-cool shadows (Kodak-inspired Rec.709)",
      "caption_enabled": false,
      "caption_style": "Minimalist white sans-serif location stamps only (no full-video burned captions)",
      "caption_placement": "Lower-left safe margin for time/place stamps",
      "max_words_per_line": 4,
      "chapter_cards": "Full-bleed 1.5s visual title cards or marker-pen overlay notes"
    },
    "beats": [
      {
        "id": "cold-open",
        "label": "Motion Cold Open",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 8,
        "goal": "Drop viewer mid-motion with an intriguing problem or destination in the first 5 seconds.",
        "camera": "Tight action detail -> whip pan to face speaking mid-thought",
        "cut_rule": "5–8 rapid cuts (<1.4s each) ending on a sudden silence drop",
        "audio_cue": "High-impact ambient transient -> beat kick-in at 0:04",
        "ai_instruction": "Extract the single sharpest curiosity line from transcript; precede it with 4 high-motion B-roll clips cut to 1.2s each."
      },
      {
        "id": "setup-thesis",
        "label": "Setup & Stakes",
        "color_role": "setup",
        "pct_start": 8,
        "pct_end": 24,
        "goal": "State what needs to happen today and why it matters before the clock runs out.",
        "camera": "Wide tripod studio/desk shot interleaved with handheld prep B-roll",
        "cut_rule": "Trim pauses >250ms; L-cut voice 450ms into prep shots",
        "audio_cue": "Music bed enters at -19 dB under voice",
        "ai_instruction": "Keep spoken thesis tight (under 75s); bridge every pause with 1.8s prep B-roll."
      },
      {
        "id": "transit-montage",
        "label": "Kinetic Transit",
        "color_role": "broll",
        "pct_start": 24,
        "pct_end": 42,
        "goal": "Carry energy across locations with visual rhythm and minimal talking.",
        "camera": "Low street angles, subway doors, gear close-ups, horizon tilts",
        "cut_rule": "Snap cuts directly to transient beats (1.0–2.0s per clip)",
        "audio_cue": "Music swells to -7 dB solo; keep real SFX transients",
        "ai_instruction": "Detect audio transients on selected track; snap unused high-motion B-roll clips onto downbeats."
      },
      {
        "id": "friction-turn",
        "label": "Obstacle & Pivot",
        "color_role": "turn",
        "pct_start": 42,
        "pct_end": 72,
        "goal": "Show the unexpected snag, delay, or tension that forces an adaptation.",
        "camera": "Unpolished handheld eye-level + reactive close-ups",
        "cut_rule": "Slow ASL slightly to 3.2s so emotion lands; cut music out at peak snag",
        "audio_cue": "Drop music completely for 6–10s during authentic reaction",
        "ai_instruction": "Flag sentiment/energy spike in transcript; mute music bed cleanly at silence gap before key reaction."
      },
      {
        "id": "climax-payoff",
        "label": "Resolution & Lesson",
        "color_role": "payoff",
        "pct_start": 72,
        "pct_end": 92,
        "goal": "Deliver the finished moment and distill the takeaway in one memorable line.",
        "camera": "Hero wide shot + golden-hour detail inserts + direct-to-lens reflection",
        "cut_rule": "Return to 2.2s montage rhythm, then hold final talking take 4s",
        "audio_cue": "Music rises into final chorus; warm room ambience",
        "ai_instruction": "Pair reflection voiceover with best unused beauty shots; hold final spoken sentence clean."
      },
      {
        "id": "button-exit",
        "label": "Hard Cut Button",
        "color_role": "aroll",
        "pct_start": 92,
        "pct_end": 100,
        "goal": "End sharply on a visual punchline or lingering frame before viewers click away.",
        "camera": "Walk-away wide shot or clean object close-up",
        "cut_rule": "Zero bloated outro; cut to black or end-screen on final beat",
        "audio_cue": "Abrupt music tail or natural door-close SFX",
        "ai_instruction": "Strip any 'thanks for watching / subscribe' ramble; end within 2s of final payoff line."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 70,
      "ai_handles": [
        "Transcript-based A-roll assembly and <250ms silence removal",
        "Auto-tagging high-motion B-roll clips and snapping montage bursts to music beats",
        "L-cut/J-cut audio overlaps (450ms) and LUFS/ducking automation",
        "Generating timestamp/location lower-third cards"
      ],
      "human_handles": [
        "Selecting the exact emotional snag moment and music drop timing",
        "Fine-tuning whip-pan directional match cuts within 2–3 frames",
        "Color matching indoor vs. daylight street footage"
      ],
      "recommended_stack": [
        "WhisperX",
        "Gemini Vision B-roll tagger",
        "FFmpeg",
        "DaVinci Resolve / Premiere XML"
      ],
      "ffmpeg_hint": "silenceremove=stop_periods=-1:stop_duration=0.25:stop_threshold=-38dB + loudnorm=I=-14:TP=-1:LRA=9 + sidechaincompress ducking"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest & Vision-Tag",
        "owner": "AI",
        "tool": "Gemini Vision / ffprobe",
        "instruction": "Tag every clip by type (A-roll, motion B-roll, static detail, transit) and motion score."
      },
      {
        "step": 2,
        "title": "Tighten Spoken Spine",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Trim silences >250ms, strip filler words, and order A-roll into Cold Open -> Setup -> Snag -> Payoff."
      },
      {
        "step": 3,
        "title": "Build Beat-Synced Montages",
        "owner": "AI",
        "tool": "Beat detector + FFmpeg",
        "instruction": "Fill transit and payoff windows with 1.2–2.0s motion clips aligned to downbeats."
      },
      {
        "step": 4,
        "title": "Apply J/L Cuts & Ducking",
        "owner": "AI",
        "tool": "FFmpeg / Resolve XML",
        "instruction": "Extend A-roll audio 450ms under adjacent B-roll; duck music to -19 dB under voice, -7 dB solo."
      },
      {
        "step": 5,
        "title": "Human Rhythm & Color Pass",
        "owner": "Human",
        "tool": "Resolve / Premiere",
        "instruction": "Nudge match-cut frames, verify music-drop silence at the snag, and balance skin tones."
      }
    ],
    "preshoot_checklist": [
      "Film 6+ physical movement transitions (walking past lens, door opening, placing camera on ground)",
      "Capture 10 wide tripod shots where you walk into and out of the frame",
      "Record 15+ close-up detail shots (1.5s+ clean hold each) of hands, screens, food, street signs",
      "Speak your thesis clearly while looking directly at the lens in quiet audio",
      "Grab 10 seconds of ambient street/room audio without talking"
    ],
    "avoid": [
      "Talking head static on a tripod for more than 12 seconds without B-roll coverage",
      "Generic stock whooshes on every cut instead of natural physical movement",
      "Long 'hey guys welcome back to the channel' intros before showing motion",
      "Leaving flat un-ducked music competing with spoken dialogue"
    ],
    "hooks": [
      {
        "visual": "Whip-pan across subway train passing -> snap to gear on table",
        "spoken": "I have four hours to pull this off before the city shuts down."
      },
      {
        "visual": "Low-angle boots hitting concrete -> abrupt stop at locked studio door",
        "spoken": "This was supposed to be an easy morning: until I got here."
      },
      {
        "visual": "Overhead coffee pour -> rapid 3-cut street transit -> eye-contact",
        "spoken": "Everyone says this part of town is dead, so I came to see."
      }
    ],
    "music_brief": {
      "bpm_range": "95–124 BPM",
      "genres": [
        "Lo-fi boom-bap",
        "Acoustic indie drums",
        "Jazz-hop percussion"
      ],
      "search_keywords": [
        "dusty snare loop",
        "nyc beat tape instrumental",
        "kinetic acoustic drums"
      ],
      "sfx_kit": [
        "Natural street transients",
        "Subway rattle",
        "Camera shutter/bag zip",
        "Subtle tape stop"
      ]
    },
    "gear_matrix": {
      "phone_setup": "0.5x ultrawide + 1x in 4K24, mini pocket tripod (GorillaPod/MagSafe stand), clip-on wireless mic",
      "pro_setup": "16-35mm f/2.8 or 24mm f/1.4 on compact mirrorless + top shotgun mic + ND filter",
      "mic_rule": "On-camera shotgun for natural street punch; lav only if wind >12 mph",
      "lighting_rule": "Embrace harsh directional sunlight & deep shadows; expose for skin/highlights",
      "shutter_rule": "1/50s (180-degree shutter at 24fps) for natural motion blur on whip-pans"
    },
    "packaging": {
      "title_formula": "[Action / Mission] in [City / Time Limit] (e.g. '24 Hours Fixing My Studio in NYC')",
      "thumbnail_formula": "Wide environmental action shot mid-movement + 2-word punchy upper-left context",
      "first_5s_match": "First frame must show physical forward movement matching the title's location/mission."
    },
    "era": "2015-2019-cinematic",
    "creators": {
      "primary": "Casey Neistat",
      "also_like": [
        "Jesse Driftwood",
        "Dan Mace"
      ],
      "role": "Cinematic Daily Vlogger",
      "youtube_url": "https://www.youtube.com/@casey",
      "why_famous": "Invented modern cinematic daily vlogging using 3-act micro-stories, timelapses, and kinetic NYC movement.",
      "signature_moves": [
        "Whip-pan match cuts",
        "Sunglasses/wide-angle framing",
        "Marker-pen cardboard notes",
        "Street-ambience boom-bap beds"
      ]
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Casey Neistat",
        "handle": "@caseyneistat",
        "platform": "Instagram"
      },
      {
        "name": "Dan Mace",
        "handle": "@danmace",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "WxfZkMm3wcg",
      "title": "Make It Count",
      "channel": "CaseyNeistat",
      "url": "https://www.youtube.com/watch?v=WxfZkMm3wcg",
      "thumbnail_url": "https://i.ytimg.com/vi/WxfZkMm3wcg/maxresdefault.jpg",
      "highlight_start_sec": 12,
      "study_note": "Includes Make It Count, DO WHAT YOU CAN'T (jG7dSXcfVqE), and Bike Lanes (bzE-IMaegzQ) framing cues."
    },
    "color_palette": [
      {
        "name": "Concrete Shadow",
        "role": "shadows",
        "hex": "#141416"
      },
      {
        "name": "Warm Asphalt",
        "role": "midtones",
        "hex": "#5C5852"
      },
      {
        "name": "Daylight Film",
        "role": "highlights",
        "hex": "#EFECE6"
      },
      {
        "name": "Marker Red",
        "role": "accent",
        "hex": "#E5483B"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 / S-Log3",
      "temp_shift": "+200K",
      "contrast": "+18",
      "saturation": "+6",
      "grain_pct": 8,
      "reference_lut": "Kodak 2383 Warm Print"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#F3F3F1",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 12,
      "position": "lower-left",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 4 words/line. Trim silences over 250ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 2.6s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-01.fcpxml for beat markers. Apply Kodak 2383 Warm Print (+200K, contrast +18).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    },
    "secondary_video": {
      "youtube_id": "jG7dSXcfVqE",
      "title": "DO WHAT YOU CAN'T",
      "channel": "CaseyNeistat",
      "url": "https://www.youtube.com/watch?v=jG7dSXcfVqE",
      "thumbnail_url": "https://i.ytimg.com/vi/jG7dSXcfVqE/maxresdefault.jpg"
    }
  },
  {
    "id": "V-02",
    "slug": "slow-aesthetic",
    "name": "Slow Aesthetic / Silent Mood",
    "family": "cinematic-story",
    "tagline": "Locked tripod frames, ASMR natural audio, gentle piano/ambient bed, and minimal text.",
    "best_for": [
      "Solo mornings, studio craft, cooking, and calm reset vlogs",
      "Creators who prefer not to talk on camera in public",
      "High watch-time comfort viewing and weekend slow-living audiences"
    ],
    "reference_feel": "Quiet cinema diary: unhurried locked-off compositions, tactile Foley sounds, soft poetic subtitles, and breathing room.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 420,
        "ideal": 720,
        "max": 1200
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Flat gentle slope; viewers stay for mood and ASMR rather than dopamine spikes."
    },
    "effort": "handheld",
    "pacing": "slow",
    "cut_rules": {
      "avg_shot_length_sec": 7.5,
      "cuts_per_min": 8,
      "max_static_shot_sec": 14,
      "silence_trim_ms": 1400,
      "filler_word_removal": "keep",
      "j_l_cut_offset_ms": 900,
      "primary_transition": "straight cut or 0.5s gentle audio overlap",
      "rhythm_note": "Never rush a physical action to completion: let the pour finish, the lid click, or the steam rise before cutting."
    },
    "shot_recipe": {
      "a_roll_pct": 15,
      "b_roll_pct": 78,
      "screen_or_graphic_pct": 7,
      "b_roll_hold_sec": [
        5,
        11
      ],
      "lens_feel": "35mm–50mm natural prime look with shallow depth of field",
      "camera_movement": "90% locked tripod frames, 10% ultra-slow micro-pan",
      "framing_notes": "Rule-of-thirds negative space for subtitles; symmetrical architectural/tabletop setups; natural window side-lighting."
    },
    "audio_rules": {
      "target_lufs": -16,
      "true_peak_db": -1.5,
      "music_bed_db_under_voice": -22,
      "music_bed_db_solo": -14,
      "sfx_density": "none",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Natural diegetic Foley (kettle boil, ceramic cup, keyboard keys, rain) is the star. Leave 35%+ of the video with zero music."
    },
    "visual_rules": {
      "color_grade": "Soft filmic warmth, slightly lifted blacks, muted saturated greens/blues",
      "caption_enabled": true,
      "caption_style": "Light serif or clean thin sans-serif reflective diary subtitles",
      "caption_placement": "Lower center, subtle shadow, small-medium scale",
      "max_words_per_line": 9,
      "chapter_cards": "Quiet minimalist timestamp or chapter title on clean frame"
    },
    "beats": [
      {
        "id": "atmosphere-open",
        "label": "Sensory Cold Open",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Establish light, sound, and emotional temperature in 3 unhurried shots.",
        "camera": "Locked morning window light + tactile hand close-up",
        "cut_rule": "Hold each shot 5–8 seconds; zero rush",
        "audio_cue": "Pure natural ambient sound first 15s, no music yet",
        "ai_instruction": "Pick 3 cleanest tripod clips with zero shake and gentle light; preserve raw audio un-trimmed."
      },
      {
        "id": "ritual-sequence",
        "label": "Morning / Craft Ritual",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 35,
        "goal": "Walk through a tactile routine step-by-step while introducing the day's quiet thought.",
        "camera": "Alternating medium wide room shot and 50mm detail inserts",
        "cut_rule": "Cut on completed actions (cup set down, notebook closed)",
        "audio_cue": "Soft acoustic/piano bed fades in at -16 dB",
        "ai_instruction": "Group clips chronologically by scene; place reflective subtitle thoughts at calm action pauses."
      },
      {
        "id": "deep-work-middle",
        "label": "Focused Work / Errand",
        "color_role": "broll",
        "pct_start": 35,
        "pct_end": 65,
        "goal": "Show real progress or quiet exploration with honest short reflections.",
        "camera": "Over-the-shoulder desk angles, window reflections, walking POV",
        "cut_rule": "Alternate 7s static shots with 4s detail cutaways; 900ms audio pre-lap",
        "audio_cue": "Drop music out for mid-video voiceover or ambient breather",
        "ai_instruction": "Insert 900ms audio pre-laps before scene location changes so transitions feel clean."
      },
      {
        "id": "quiet-turn",
        "label": "Honest Reflection",
        "color_role": "turn",
        "pct_start": 65,
        "pct_end": 82,
        "goal": "Share one vulnerable, grounded insight (spoken softly or via diary captions).",
        "camera": "Soft-lit medium close-up or slow dusk window view",
        "cut_rule": "Hold takes 8–12s; keep natural breaths",
        "audio_cue": "Whisper-soft bed at -22 dB under voice or pure silence",
        "ai_instruction": "Do NOT run aggressive silence removal here; keep breaths up to 1.4s intact."
      },
      {
        "id": "evening-unwind",
        "label": "Evening Wind-Down",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Close the day's loop visually (lamps turning on, night tea, quiet desk).",
        "camera": "Warm tungsten interior wide -> static closing shot",
        "cut_rule": "Slow final 3 shots to 9–12s each; gentle fade out on music tail",
        "audio_cue": "Music resolves warmly, fades cleanly over final 4s",
        "ai_instruction": "Sort warmest/evening-lit clips to the end; fade music and ambient tail smoothly over 4 seconds."
      }
    ],
    "ai_editability": {
      "score": 8,
      "tier": "high",
      "automated_pct": 78,
      "ai_handles": [
        "Sorting clips chronologically and rejecting shaky/blurry frames via stability scoring",
        "Preserving natural ASMR audio peaks and spacing 6–10s holds cleanly",
        "Auto-placing poetic subtitle reflections from short voice notes or text prompts",
        "Gentle LUFS normalization (-16 LUFS) with slow 1.5s crossfades"
      ],
      "human_handles": [
        "Choosing the exact poetic phrasing of diary subtitles",
        "Color grading consistency across morning/afternoon/evening light"
      ],
      "recommended_stack": [
        "Gemini Vision quality scorer",
        "Whisper",
        "FFmpeg",
        "Resolve"
      ],
      "ffmpeg_hint": "vidstabdetect/motion threshold check -> trim usable holds >=5s -> loudnorm=I=-16:TP=-1.5:LRA=11"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Stability & Aesthetics Filter",
        "owner": "AI",
        "tool": "Vision / Motion Check",
        "instruction": "Score clips for tripod stability, exposure, and clean framing; discard shaky <3s clips."
      },
      {
        "step": 2,
        "title": "Chronological Scene Clustering",
        "owner": "AI",
        "tool": "EXIF + Vision",
        "instruction": "Group shots into Morning, Work/Outing, and Evening scenes based on timestamp and lighting."
      },
      {
        "step": 3,
        "title": "Unhurried Timeline Assembly",
        "owner": "AI",
        "tool": "FFmpeg / EDL",
        "instruction": "Assemble 5–11s holds with 900ms J-cut audio overlaps; keep breaths <1.4s."
      },
      {
        "step": 4,
        "title": "Subtitle Diary Pass",
        "owner": "AI",
        "tool": "LLM + SRT/ASS",
        "instruction": "Format voice notes or bullet thoughts into calm 1-line lower-center diary captions."
      },
      {
        "step": 5,
        "title": "Tone & Music Breath Check",
        "owner": "Human",
        "tool": "Resolve / Premiere",
        "instruction": "Verify 35%+ music-free breathing gaps and match warm film LUT across scenes."
      }
    ],
    "preshoot_checklist": [
      "Bring a mini tripod: shoot 90% of clips completely still for at least 10 seconds each",
      "Wait 2 full seconds before and after starting/ending every action (pouring, typing, opening doors)",
      "Keep phone/mic close to sound sources (coffee, frying pan, pages) for crisp natural Foley",
      "Shoot at least 4 distinct angles per routine (wide room, side profile, hands close-up, reaction/detail)",
      "Jot 5–8 short honest journal thoughts in Notes right after filming"
    ],
    "avoid": [
      "Fast 1-second jump cuts or hype whoosh SFX: destroys the calm immediately",
      "Aggressive silence trimming (<400ms) that makes breathing feel robotic",
      "Wall-to-wall music with zero silent Foley moments",
      "Loud neon YouTube captions in the middle of the frame"
    ],
    "hooks": [
      {
        "visual": "Locked window light over empty desk -> kettle steam rising silently for 4s",
        "spoken": "(No spoken hook: soft diary subtitle: '6:14 AM. Trying to start slower this week.')"
      },
      {
        "visual": "Close-up of rain on glass -> hand turning on warm lamp",
        "spoken": "(Soft room tone + subtle piano note: zero talking for first 12s)"
      },
      {
        "visual": "Overhead table pour -> notebook opening cleanly",
        "spoken": "I stopped rushing my mornings for seven days to see what changed."
      }
    ],
    "music_brief": {
      "bpm_range": "60–78 BPM",
      "genres": [
        "Felt piano",
        "Warm ambient cello",
        "Minimalist acoustic guitar"
      ],
      "search_keywords": [
        "felt piano intimate",
        "quiet morning acoustic",
        "soft tape ambient"
      ],
      "sfx_kit": [
        "None: use 100% real room Foley (kettle, ceramic, rain, pen on paper)"
      ]
    },
    "gear_matrix": {
      "phone_setup": "1x lens in 4K24 locked on tabletop tripod; lock exposure/focus so brightness never hunts",
      "pro_setup": "35mm or 50mm f/1.8 prime on sturdy tripod; external stereo field recorder or shotgun",
      "mic_rule": "Move camera/mic close to physical sound sources (coffee, frying pan, pages) to capture rich Foley",
      "lighting_rule": "Turn off overhead cool LEDs; shoot strictly with window sidelight + 1 warm lamp",
      "shutter_rule": "1/50s at 24fps with natural shallow depth of field"
    },
    "packaging": {
      "title_formula": "quiet [routine/season/reset] vlog · [specific feeling or anchor] (lowercase/calm tone)",
      "thumbnail_formula": "Warm golden-hour or window-lit still-life frame with calm negative space, zero clickbait text",
      "first_5s_match": "Match thumbnail lighting & calm temperature in the very first 5-second tripod frame."
    },
    "era": "2021-2025-anti-vlog-retention",
    "creators": {
      "primary": "Life of Riza",
      "also_like": [
        "Haegreendal",
        "Nami's Life"
      ],
      "role": "Slow Cinema Vlogger",
      "youtube_url": "https://www.youtube.com/@lifeofriza",
      "why_famous": "Turned quiet routines, locked tripod light, and soft diary subtitles into deeply comforting cinema.",
      "signature_moves": [
        "Locked morning light frames",
        "Pure ASMR Foley",
        "35%+ silent breathing space",
        "Poetic lower-center subtitles"
      ]
    },
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Life of Riza",
        "handle": "@lifeofriza",
        "platform": "Instagram"
      },
      {
        "name": "Nami's Life",
        "handle": "@namis.life",
        "platform": "YouTube"
      }
    ],
    "reference_video": {
      "youtube_id": "m0FYJ3s67hg",
      "title": "Days Of Summer",
      "channel": "Life Of Riza",
      "url": "https://www.youtube.com/watch?v=m0FYJ3s67hg",
      "thumbnail_url": "https://i.ytimg.com/vi/m0FYJ3s67hg/maxresdefault.jpg",
      "highlight_start_sec": 8,
      "study_note": "Locked natural sidelight, long breathing holds, and quiet Foley."
    },
    "color_palette": [
      {
        "name": "Espresso Wood",
        "role": "shadows",
        "hex": "#211C18"
      },
      {
        "name": "Linen Mist",
        "role": "midtones",
        "hex": "#9E9589"
      },
      {
        "name": "Window Morning",
        "role": "highlights",
        "hex": "#F5F0E6"
      },
      {
        "name": "Matcha Leaf",
        "role": "accent",
        "hex": "#7A8F6B"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 / Fuji Eterna",
      "temp_shift": "+350K",
      "contrast": "+4",
      "saturation": "-10",
      "grain_pct": 12,
      "reference_lut": "Soft Fuji Eterna 250D"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 400,
      "text_color": "#F3F3F1",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 12,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 9 words/line. Trim silences over 1400ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 7.5s and -16 LUFS.",
      "resolve": "Import /fcpxml/V-02.fcpxml for beat markers. Apply Soft Fuji Eterna 250D (+350K, contrast +4).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -16"
    }
  },
  {
    "id": "V-03",
    "slug": "mini-doc-essay",
    "name": "Mini-Doc / Visual Essay Vlog",
    "family": "cinematic-story",
    "tagline": "Interview-grade A-roll + narrative voiceover weaving personal footage into a bigger idea.",
    "best_for": [
      "Deep-dive journeys, creator profiles, and curiosity-led investigations",
      "Turning a real-life experience into a high-value evergreen YouTube video",
      "Storytellers blending sit-down clarity with field footage"
    ],
    "reference_feel": "Short documentary style: structured chapters, clean voiceover narration, archival/screen proof, and emotional music swells.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 480,
        "ideal": 900,
        "max": 1500
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Chaptered step-downs with clean re-hooks at every act transition."
    },
    "effort": "planned",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 4.1,
      "cuts_per_min": 15,
      "max_static_shot_sec": 8.5,
      "silence_trim_ms": 350,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 600,
      "primary_transition": "L-cut into chapter sting or dark slate",
      "rhythm_note": "Voiceover drives the edit; visuals act as proof, atmosphere, and emotional counterpoint."
    },
    "shot_recipe": {
      "a_roll_pct": 45,
      "b_roll_pct": 40,
      "screen_or_graphic_pct": 15,
      "b_roll_hold_sec": [
        2.5,
        5.5
      ],
      "lens_feel": "24mm–50mm cinematic mix (clean key-lit interview + handheld field)",
      "camera_movement": "Locked key-lit A-roll; slow gimbal/handheld field B-roll",
      "framing_notes": "Give A-roll a slightly off-center documentary eye-line; reserve direct-to-lens for key thesis statements."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -9,
      "sfx_density": "moderate",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Use 3–4 distinct music stems across acts (curiosity -> tension -> breakthrough -> reflection) with subtle sub-hits on chapter cards."
    },
    "visual_rules": {
      "color_grade": "Rich documentary contrast, cool shadows on tension acts, warmer skin on resolution",
      "caption_enabled": false,
      "caption_style": "Clean lower-third name/role titles and animated highlight quotes",
      "caption_placement": "Lower-left third for titles; centered dark card for documentary quotes",
      "max_words_per_line": 7,
      "chapter_cards": "Yes: bold serif/mono numbered chapter slates (01 / 02 / 03)"
    },
    "beats": [
      {
        "id": "thesis-question",
        "label": "The Central Question",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Pose one concrete question or paradox that the next 15 minutes will answer.",
        "camera": "Best field moment teaser + clean VO + sharp title slate",
        "cut_rule": "3.0s ASL; end cold open on crisp title card + audio sting",
        "audio_cue": "Atmospheric drone -> subtle riser -> silence into Title",
        "ai_instruction": "Open with highest-stakes clip and the clearest question line from interview/VO."
      },
      {
        "id": "context-backstory",
        "label": "Context & Proof",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 28,
        "goal": "Ground the viewer with real numbers, receipts, or history before the field journey.",
        "camera": "Key-lit A-roll + screen/document highlights",
        "cut_rule": "Insert proof graphic every 12–15s of A-roll",
        "audio_cue": "Steady curious pulse music at -20 dB",
        "ai_instruction": "Match every factual claim in transcript to a document, screenshot, or location B-roll slot."
      },
      {
        "id": "field-investigation",
        "label": "Field Journey (Act II)",
        "color_role": "broll",
        "pct_start": 28,
        "pct_end": 58,
        "goal": "Put the thesis to the test in the real world with people, places, and friction.",
        "camera": "Handheld observational field footage + candid dialogue",
        "cut_rule": "600ms J/L-cuts blending VO with live room audio",
        "audio_cue": "Crossfade between VO bed and live field mic ambience",
        "ai_instruction": "Interleave field soundbites with explanatory VO; mark chapter breaks cleanly."
      },
      {
        "id": "revelation-turn",
        "label": "The Realization",
        "color_role": "turn",
        "pct_start": 58,
        "pct_end": 78,
        "goal": "Reveal what actually happened vs. what you assumed at the start.",
        "camera": "Tight A-roll eye-line + quiet slow-motion or lingering B-roll",
        "cut_rule": "Hold 5–7s shots; cut music before the main insight",
        "audio_cue": "Tension music drops out; new warm emotional stem enters",
        "ai_instruction": "Create a 1.2s dramatic pause before the turning-point sentence; switch music cue."
      },
      {
        "id": "synthesis-exit",
        "label": "Answer & Echo",
        "color_role": "payoff",
        "pct_start": 78,
        "pct_end": 100,
        "goal": "Answer the opening question and leave the audience thinking.",
        "camera": "Hero wide field frame -> final interview close-up",
        "cut_rule": "Slow down to 5s holds; resolve cleanly on last image",
        "audio_cue": "Emotional stem peaks gently at -11 dB then resolves",
        "ai_instruction": "Ensure final paragraph directly echoes the opening hook question; strip outro fluff."
      }
    ],
    "ai_editability": {
      "score": 8,
      "tier": "high",
      "automated_pct": 75,
      "ai_handles": [
        "Structuring long interview + VO transcripts into numbered narrative acts",
        "Matching B-roll and document callouts directly to spoken keywords",
        "Generating numbered chapter cards and lower-third speaker titles",
        "Auto-ducking multi-act music stems to -20 dB under narration"
      ],
      "human_handles": [
        "Authoring the final sharp voiceover bridges between field scenes",
        "Selecting the exact emotional beat where music changes stems"
      ],
      "recommended_stack": [
        "WhisperX",
        "Claude/LLM script assembler",
        "HyperFrames",
        "Resolve XML"
      ],
      "ffmpeg_hint": "Multi-track concat with chapter slate overlays + loudnorm=-14 LUFS + 600ms audio crossfades"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Transcribe All Interviews & Field",
        "owner": "AI",
        "tool": "WhisperX",
        "instruction": "Diarize speakers and label field vs. sit-down clips."
      },
      {
        "step": 2,
        "title": "Draft 4-Act Story Spine",
        "owner": "AI",
        "tool": "LLM Editor",
        "instruction": "Assemble Question -> Context -> Field -> Realization -> Answer paper edit."
      },
      {
        "step": 3,
        "title": "Map Proof & B-Roll Slots",
        "owner": "AI",
        "tool": "Vision + Transcript Sync",
        "instruction": "Insert B-roll and document/screen overlays across 55% of total visual runtime."
      },
      {
        "step": 4,
        "title": "Build Chapter Slates & Titles",
        "owner": "AI",
        "tool": "HyperFrames / Canvas",
        "instruction": "Render numbered chapter cards and lower-thirds from structured JSON."
      },
      {
        "step": 5,
        "title": "VO Pickup & Music Stem Mix",
        "owner": "Human",
        "tool": "Mic + Resolve",
        "instruction": "Record any missing 10-second VO glue lines and dial final stem transitions."
      }
    ],
    "preshoot_checklist": [
      "Write your 1-sentence central question BEFORE filming",
      "Film 1 clean, well-lit sit-down A-roll session summarizing the story afterward",
      "Capture 2–3x more observational field B-roll (establishing, wide, detail) than you think you need",
      "Save clean screenshots, articles, receipts, or maps to prove claims visually",
      "Record clean mic audio (lav or shotgun) on every field conversation"
    ],
    "avoid": [
      "Starting with 2 minutes of chronological travel before explaining why the viewer should care",
      "Wall-to-wall talking head with zero visual evidence or B-roll relief",
      "Using the same single upbeat vlog loop across serious and reflective sections",
      "Burying the answer under a rambling 90-second goodbye"
    ],
    "hooks": [
      {
        "visual": "Archival receipt/stat flash -> field shot of empty location",
        "spoken": "On paper this shouldn't work at all: so I spent two weeks tracking why it does."
      },
      {
        "visual": "Close-up subject working -> abrupt cut to map/timeline overlay",
        "spoken": "Nobody talks about the hidden cost behind what you're looking at right now."
      },
      {
        "visual": "Tense field moment muted under clean VO",
        "spoken": "In 48 hours this place changes forever. Here is the story before it does."
      }
    ],
    "music_brief": {
      "bpm_range": "80–115 BPM (multi-act stems)",
      "genres": [
        "Modern investigative pulse",
        "Atmospheric synth-cello",
        "Warm reflective piano"
      ],
      "search_keywords": [
        "vox documentary pulse",
        "curious marimba synth",
        "emotional documentary swell"
      ],
      "sfx_kit": [
        "Sub-bass chapter hit",
        "Paper/highlighter rustle",
        "Typewriter/UI click",
        "Soft drone riser"
      ]
    },
    "gear_matrix": {
      "phone_setup": "1x 4K24 on tripod for sit-down A-roll + handheld field capture + external lav mic",
      "pro_setup": "24-70mm f/2.8 + 50mm prime, 1 softbox key light for interview A-roll, dual-channel wireless lavs",
      "mic_rule": "Always separate clean studio VO mic (cardioid/dynamic) from field lavs",
      "lighting_rule": "Consistent soft 45-degree key light on sit-down interviews; natural contrast in field",
      "shutter_rule": "1/50s at 24fps"
    },
    "packaging": {
      "title_formula": "Why [Surprising Reality] / How [Specific Subject] Actually Works",
      "thumbnail_formula": "High-contrast documentary subject + 1 sharp visual proof artifact (chart, receipt, object)",
      "first_5s_match": "Open on the exact tension/question implied by the thumbnail within 5 seconds."
    },
    "era": "2021-2025-anti-vlog-retention",
    "creators": {
      "primary": "Johnny Harris",
      "also_like": [
        "Cleo Abram",
        "Vox Borders"
      ],
      "role": "Visual Essay Filmmaker",
      "youtube_url": "https://www.youtube.com/@johnnyharris",
      "why_famous": "Blended personal field vlogging with animated maps, receipts, and Netflix-grade documentary pacing.",
      "signature_moves": [
        "Animated map callouts",
        "Multi-act tension stems",
        "Key-lit thesis A-roll",
        "Highlighted document proof"
      ]
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Johnny Harris",
        "handle": "@johnnyharris",
        "platform": "Instagram"
      },
      {
        "name": "Cleo Abram",
        "handle": "@cleoabram",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "20CgG5pUv9Q",
      "title": "How One River Built Egypt",
      "channel": "Johnny Harris",
      "url": "https://www.youtube.com/watch?v=20CgG5pUv9Q",
      "thumbnail_url": "https://i.ytimg.com/vi/20CgG5pUv9Q/maxresdefault.jpg",
      "highlight_start_sec": 15,
      "study_note": "Field documentary energy bridged with animated map chapters."
    },
    "color_palette": [
      {
        "name": "Archive Charcoal",
        "role": "shadows",
        "hex": "#131518"
      },
      {
        "name": "Map Slate",
        "role": "midtones",
        "hex": "#4D5A66"
      },
      {
        "name": "Newsprint",
        "role": "highlights",
        "hex": "#ECE8DF"
      },
      {
        "name": "Highlight Yellow",
        "role": "accent",
        "hex": "#F2C94C"
      }
    ],
    "lut_recipe": {
      "camera_profile": "C-Log2 / S-Log3",
      "temp_shift": "-100K",
      "contrast": "+20",
      "saturation": "-4",
      "grain_pct": 6,
      "reference_lut": "Documentary Crisp Neutral"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 600,
      "text_color": "#F3F3F1",
      "bg_color": "#111317",
      "safe_zone_bottom_pct": 14,
      "position": "lower-third",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 7 words/line. Trim silences over 350ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 4.1s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-03.fcpxml for beat markers. Apply Documentary Crisp Neutral (-100K, contrast +20).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-04",
    "slug": "founder-build-in-public",
    "name": "Founder Build-in-Public Vlog",
    "family": "builder-routine",
    "tagline": "Real shipping progress, screen proofs, wins/bugs, and candid founder POV in 6–10 minutes.",
    "best_for": [
      "Indie hackers, SaaS founders, AI builders, and agency operators",
      "Turning weekly product shipping into trust, signups, and distribution",
      "Documenting real revenue, user feedback, and live launches"
    ],
    "reference_feel": "High-trust operator vlog: mix of over-the-shoulder coding/design, real desk talking, crisp screen callouts, and zero fake hype.",
    "format": {
      "aspect": "16:9",
      "resolution": "1920x1080",
      "fps": 30,
      "runtime_sec": {
        "min": 300,
        "ideal": 480,
        "max": 720
      },
      "platforms": [
        "YouTube",
        "X / LinkedIn native"
      ],
      "retention_curve": "Opens on live shipping problem or metric, climbs through demo/build, peaks at real launch test."
    },
    "effort": "solo-phone",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 3.4,
      "cuts_per_min": 18,
      "max_static_shot_sec": 7,
      "silence_trim_ms": 300,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 350,
      "primary_transition": "hard cut on sentence end + crisp 120ms screen zoom",
      "rhythm_note": "Cut ruthlessly out of rambling explanations; prove every claim within 5 seconds using screen capture or real-life action."
    },
    "shot_recipe": {
      "a_roll_pct": 45,
      "b_roll_pct": 25,
      "screen_or_graphic_pct": 30,
      "b_roll_hold_sec": [
        2,
        4
      ],
      "lens_feel": "24mm phone/webcam A-roll + sharp crisp desktop screen recordings",
      "camera_movement": "Desk tripod, quick handheld walk-and-think, over-the-shoulder monitor angle",
      "framing_notes": "Alternate camera angle every 25–40s (front desk -> side monitor -> screen capture -> walk outside) to kill monotony."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -21,
      "music_bed_db_solo": -10,
      "sfx_density": "sparse",
      "room_tone_keep": false,
      "beat_sync": false,
      "sound_notes": "Crystal-clear voice first; light lo-fi/synth pulse under build montages, subtle UI click/pop only on key metric cards."
    },
    "visual_rules": {
      "color_grade": "Clean natural daylight/desk tone: readable UI screens without blown-out whites",
      "caption_enabled": false,
      "caption_style": "Bold metric/feature callout pills and clean screen zoom highlights",
      "caption_placement": "Top-left / center-card overlays for key numbers ($MRR, users, latency)",
      "max_words_per_line": 6,
      "chapter_cards": "Minimal clean corner chapter label or animated stat pill"
    },
    "beats": [
      {
        "id": "problem-hook",
        "label": "Live Stake / Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Show what is broken, what is launching today, or the exact goal on the line.",
        "camera": "Tight desk/screen framing or urgent handheld clip",
        "cut_rule": "Zero intro; start directly on the conflict or goal in <15s",
        "audio_cue": "Clean voice, optional subtle synth pulse fade-in at 0:08",
        "ai_instruction": "Pick the clip stating the concrete goal/bug/deadline; overlay 1 clean text goal pill."
      },
      {
        "id": "plan-and-build",
        "label": "The Build Loop",
        "color_role": "aroll",
        "pct_start": 10,
        "pct_end": 42,
        "goal": "Explain the approach briefly, then show the actual building (code, design, calls, packaging).",
        "camera": "Front A-roll -> over-shoulder monitor -> screen capture",
        "cut_rule": "3.0s ASL; never hold pure screen recording >10s without zooming or cutting back to face",
        "audio_cue": "Duck lo-fi bed to -21 dB; speed up silent typing/design clips 4x–8x with music at -10 dB",
        "ai_instruction": "Sync spoken feature descriptions directly over matching screen recordings; auto-zoom cursor/UI regions."
      },
      {
        "id": "real-life-break",
        "label": "IRL / Walk Reset",
        "color_role": "broll",
        "pct_start": 42,
        "pct_end": 58,
        "goal": "Get off the desk so the vlog feels human, not a screen-share tutorial.",
        "camera": "Handheld coffee walk, gym, errand, or team conversation",
        "cut_rule": "2.5s B-roll interspersed with candid walking A-roll",
        "audio_cue": "Natural street/coffee ambience blended gently",
        "ai_instruction": "Insert outside/IRL clips here to break desk fatigue and humanize the founder."
      },
      {
        "id": "snag-and-fix",
        "label": "Something Breaks",
        "color_role": "turn",
        "pct_start": 58,
        "pct_end": 78,
        "goal": "Show an authentic bug, rejection, or hard tradeoff and how you resolved it.",
        "camera": "Tight face reaction + error/metric screen proof",
        "cut_rule": "Tighten silences to 300ms; cut fast between face and screen",
        "audio_cue": "Drop music on bug discovery; bring beat back on fix",
        "ai_instruction": "Identify frustration/surprise cues; mute bed during bug reaction, resume on solution."
      },
      {
        "id": "ship-and-result",
        "label": "Ship Live & Metrics",
        "color_role": "payoff",
        "pct_start": 78,
        "pct_end": 100,
        "goal": "Hit deploy, show the live result working, share real numbers, and preview next step.",
        "camera": "Screen deploy -> honest wrap-up on desk/walk",
        "cut_rule": "Punchy 2.8s cuts on launch proof; clean CTA/link mention in last 12s",
        "audio_cue": "Clean voice + warm outro music tail",
        "ai_instruction": "Render clean stat callout overlay on final result; end right after stating what ships next."
      }
    ],
    "ai_editability": {
      "score": 9,
      "tier": "high",
      "automated_pct": 85,
      "ai_handles": [
        "Trimming <300ms pauses and filler words across long founder voice memos",
        "Auto-matching spoken phrases to screen-recording timestamps",
        "Speed-ramping silent screen/coding clips (4x–8x) with music swell",
        "Generating metric/callout cards and auto-zooming UI focus areas",
        "Audio leveling (-14 LUFS) + consistent music ducking (-21 dB)"
      ],
      "human_handles": [
        "Final judgment on which private metrics/code details stay blurred or cut",
        "Picking the authentic emotional take if multiple retakes exist"
      ],
      "recommended_stack": [
        "WhisperX",
        "Agentic Cuts / HyperFrames",
        "FFmpeg",
        "Descript / Resolve"
      ],
      "ffmpeg_hint": "silenceremove=0.30s + setpts=0.2*PTS on silent screen chunks + zoompan UI crops + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Transcribe & Strip Fluff",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Remove silences >300ms, uh/um fillers, and duplicate retakes."
      },
      {
        "step": 2,
        "title": "Order Build Story",
        "owner": "AI",
        "tool": "LLM Paper Edit",
        "instruction": "Sequence into Goal -> Build -> IRL Reset -> Snag -> Ship Live."
      },
      {
        "step": 3,
        "title": "Overlay Screen Proofs",
        "owner": "AI",
        "tool": "Vision / Screen Matcher",
        "instruction": "Cut to screen recordings whenever UI, bugs, code, or metrics are spoken; speed-ramp dead mouse time 5x."
      },
      {
        "step": 4,
        "title": "Add Stat Pills & Mix Audio",
        "owner": "AI",
        "tool": "HyperFrames + FFmpeg",
        "instruction": "Render clean stat overlays; normalize voice to -14 LUFS and duck music to -21 dB."
      },
      {
        "step": 5,
        "title": "Privacy & Launch Check",
        "owner": "Human",
        "tool": "Quick Scrub",
        "instruction": "Verify no API keys/private client info appear in screen captures; approve final cut."
      }
    ],
    "preshoot_checklist": [
      "Record 1080p/4K screen captures in 2–4 minute focused chunks with clean zoomed-in browser windows",
      "Film 2 desk angles (front eye-line + side over-the-shoulder monitor view)",
      "Film at least 3 non-desk IRL clips (coffee walk, whiteboarding, packing, talking with teammate)",
      "State the exact problem or goal out loud before starting the build",
      "Film your genuine reaction the moment you hit deploy or test live"
    ],
    "avoid": [
      "10 minutes of raw unzoomed screen recording with monotone narration",
      "Explaining abstract architecture before showing what the product actually does",
      "Leaking API keys, private customer emails, or messy desktop tabs",
      "Forgetting to show the finished live result at the end"
    ],
    "hooks": [
      {
        "visual": "Tight monitor error/deploy log -> snap to founder face at desk",
        "spoken": "We ship this in six hours or the whole launch slips: and half of it just broke."
      },
      {
        "visual": "Stripe/analytics metric card over live product demo",
        "spoken": "Here is what actually happened when we rebuilt our onboarding from scratch."
      },
      {
        "visual": "Walking with coffee -> quick cut to clean UI prototype",
        "spoken": "I'm building a real AI tool from zero to live URL today: no mockups."
      }
    ],
    "music_brief": {
      "bpm_range": "90–118 BPM",
      "genres": [
        "Clean lo-fi tech",
        "Minimalist synthwave pulse",
        "Subtle Rhodes chill-hop"
      ],
      "search_keywords": [
        "indie hacker lo-fi",
        "clean tech product beat",
        "minimalist rhodes instrumental"
      ],
      "sfx_kit": [
        "Crisp UI pop",
        "Keyboard clack (real)",
        "Deploy chime / subtle whoosh"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Phone on MagSafe desk arm + 1080p/4K separate screen capture (OBS/QuickTime) + USB/lav mic",
      "pro_setup": "Mirrorless webcam/desk cam + separate Lossless screen recording + dynamic broadcast mic",
      "mic_rule": "Never record webcam + screen baked into one file: keep A-roll and screen separate",
      "lighting_rule": "Clean daylight window or 1 key light + subtle warm desk lamp behind monitor",
      "shutter_rule": "1/60s at 30fps so screen refresh rates never flicker"
    },
    "packaging": {
      "title_formula": "I Built [Specific Outcome] in [Timeframe] (Honest Numbers / Live Launch)",
      "thumbnail_formula": "Founder + clean readable UI/metric card (max 3 words, high contrast)",
      "first_5s_match": "Show the real product/problem from the thumbnail immediately in second 1–4."
    },
    "era": "2024-2026-vertical-ai-native",
    "creators": {
      "primary": "Marc Lou",
      "also_like": [
        "Indie Hackers",
        "Drey Thomas"
      ],
      "role": "Build-in-Public Founder",
      "youtube_url": "https://www.youtube.com/@marclouvion",
      "why_famous": "Makes shipping software, real metrics, bugs, and launches transparent and addictive to watch.",
      "signature_moves": [
        "Live screen proof every 5s",
        "IRL coffee reset breaks",
        "Error-to-deploy tension",
        "Clean metric pills"
      ]
    },
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Marc Lou",
        "handle": "@marclou",
        "platform": "X"
      },
      {
        "name": "Drey Thomas",
        "handle": "@itisdrey",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "GxW4EShS8qM",
      "title": "I made my SaaS ready for AI agents (in San Francisco)",
      "channel": "Marc Lou",
      "url": "https://www.youtube.com/watch?v=GxW4EShS8qM",
      "thumbnail_url": "https://i.ytimg.com/vi/GxW4EShS8qM/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Fast code-and-screen receipts cut against real founder life."
    },
    "color_palette": [
      {
        "name": "Editor Dark",
        "role": "shadows",
        "hex": "#0E1014"
      },
      {
        "name": "Desk Neutral",
        "role": "midtones",
        "hex": "#3B404A"
      },
      {
        "name": "Screen White",
        "role": "highlights",
        "hex": "#F4F6F9"
      },
      {
        "name": "Ship Lime",
        "role": "accent",
        "hex": "#C8F169"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Natural",
      "temp_shift": "0K",
      "contrast": "+10",
      "saturation": "+4",
      "grain_pct": 0,
      "reference_lut": "Clean Digital Daylight"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#0B0B0C",
      "bg_color": "#C8F169",
      "safe_zone_bottom_pct": 14,
      "position": "bottom-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Auto-captions 6 words/line. Trim silences over 300ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 3.4s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-04.fcpxml for beat markers. Apply Clean Digital Daylight (0K, contrast +10).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-05",
    "slug": "24-hour-sprint",
    "name": "24-Hour Sprint / Timed Challenge",
    "family": "builder-routine",
    "tagline": "Ticking clock, time-stamp cards, escalating fatigue, and a hard deadline payoff.",
    "best_for": [
      "Building an app, song, room, or business in 24/48 hours",
      "High-urgency personal challenges where the clock creates natural drama",
      "Viewers who love countdown tension and late-night grit"
    ],
    "reference_feel": "Countdown challenge vlog: bold monospace clock overlays, rapid progress bursts, late-night energy shifts, and sprint finish.",
    "format": {
      "aspect": "16:9",
      "resolution": "1920x1080",
      "fps": 30,
      "runtime_sec": {
        "min": 480,
        "ideal": 660,
        "max": 1080
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Strong upward pull toward the 00:00 deadline; mid-video dip solved by a midnight crisis."
    },
    "effort": "handheld",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.5,
      "cuts_per_min": 24,
      "max_static_shot_sec": 5,
      "silence_trim_ms": 220,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 300,
      "primary_transition": "time-stamp hard cut with subtle clock tick SFX",
      "rhythm_note": "Every major scene jump gets an unmistakable time-remaining stamp; speed accelerates in the final 20%."
    },
    "shot_recipe": {
      "a_roll_pct": 40,
      "b_roll_pct": 40,
      "screen_or_graphic_pct": 20,
      "b_roll_hold_sec": [
        1.3,
        2.8
      ],
      "lens_feel": "24mm wide handheld + time-lapse tripod corners",
      "camera_movement": "Energetic handheld, 20x timelapses, tight clock/watch inserts",
      "framing_notes": "Show the physical environment degrading or evolving (coffee cups, sticky notes, dark windows) to prove time passing."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -19,
      "music_bed_db_solo": -8,
      "sfx_density": "moderate",
      "room_tone_keep": false,
      "beat_sync": true,
      "sound_notes": "Use driving percussive stems early, eerie/minimal pulse at 2 AM slump, and urgent fast tempo in the final hour."
    },
    "visual_rules": {
      "color_grade": "Shifts subtly from crisp daylight -> warm tungsten -> moody late-night blue/amber",
      "caption_enabled": false,
      "caption_style": "Monospace countdown stamps (HOUR 04 / 19:42 LEFT) + progress checklist ticks",
      "caption_placement": "Top-right corner persistent or full-screen 0.8s beat card",
      "max_words_per_line": 5,
      "chapter_cards": "Yes: timestamp + remaining-hours cards at every checkpoint"
    },
    "beats": [
      {
        "id": "rules-and-clock",
        "label": "Rules & Clock Starts",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "Lock in the challenge rules, finish line, and consequences in under 60 seconds.",
        "camera": "Direct-to-lens + timer start click + flash-forward tease",
        "cut_rule": "Rapid 1.8s cuts; clock graphic slams on screen",
        "audio_cue": "Stopwatch click + upbeat driving stem",
        "ai_instruction": "Open with 6s flash-forward chaos, then cut to clear rules + 24:00:00 timer graphic."
      },
      {
        "id": "early-momentum",
        "label": "Hours 1–8 Sprint",
        "color_role": "broll",
        "pct_start": 12,
        "pct_end": 34,
        "goal": "Show rapid early wins and optimism through fast montage.",
        "camera": "10x work timelapses + quick status check-ins",
        "cut_rule": "2.2s ASL; speed-ramp setup tasks 6x–12x",
        "audio_cue": "Upbeat rhythmic track at -19 dB under voice, -8 dB solo",
        "ai_instruction": "Group daytime progress clips with timestamp overlays every ~90s."
      },
      {
        "id": "midnight-wall",
        "label": "The 2 AM Wall",
        "color_role": "turn",
        "pct_start": 34,
        "pct_end": 64,
        "goal": "Hit exhaustion, a major setback, or a full pivot mid-sprint.",
        "camera": "Dimly lit close handheld + tired candid check-in",
        "cut_rule": "Slow briefly to 3.5s so fatigue and stakes feel real",
        "audio_cue": "Cut upbeat track; switch to low ambient tick or silence",
        "ai_instruction": "Detect dark/night timestamps via EXIF; shift music stem and slow cut cadence slightly."
      },
      {
        "id": "final-scramble",
        "label": "Final Hour Scramble",
        "color_role": "aroll",
        "pct_start": 64,
        "pct_end": 86,
        "goal": "Race the final 60 minutes with rapid problem solving.",
        "camera": "Shaky handheld + tight screen/hands cuts",
        "cut_rule": "Tightest pacing in video: 1.5–2.0s cuts, zero >220ms silence",
        "audio_cue": "High-tempo urgent music + subtle clock-tick pulse",
        "ai_instruction": "Tighten silence trim to 220ms; insert countdown badge updating across final clips."
      },
      {
        "id": "buzzer-verdict",
        "label": "Time's Up & Verdict",
        "color_role": "payoff",
        "pct_start": 86,
        "pct_end": 100,
        "goal": "Stop at 00:00 and honestly grade whether the challenge succeeded.",
        "camera": "Alarm buzz + full reveal of finished result",
        "cut_rule": "Hold reveal shot cleanly 4–6s; sharp wrap-up",
        "audio_cue": "Timer chime/buzz -> triumphant or honest reflective resolution",
        "ai_instruction": "Sync buzzer SFX to 00:00 card, then display side-by-side Before/After or live test."
      }
    ],
    "ai_editability": {
      "score": 9,
      "tier": "high",
      "automated_pct": 84,
      "ai_handles": [
        "Reading EXIF recording timestamps to auto-compute exact 'Hour X / Remaining' overlays",
        "Auto speed-ramping long timelapse work footage to target 4–8s bursts",
        "Cutting pauses down to 220ms and escalating pacing in the final third",
        "Generating progress checklist graphics and countdown badges"
      ],
      "human_handles": [
        "Picking the exact music energy swap at the mid-sprint crisis",
        "Verifying honest narrative continuity so timestamps never contradict"
      ],
      "recommended_stack": [
        "EXIF parser + WhisperX",
        "HyperFrames",
        "FFmpeg",
        "Resolve"
      ],
      "ffmpeg_hint": "EXIF timestamp -> drawtext/ASS countdown timer + setpts=0.1*PTS timelapses + silenceremove=0.22s"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Sort Chronologically by EXIF",
        "owner": "AI",
        "tool": "ffprobe / exiftool",
        "instruction": "Order all footage strictly by capture timestamp and compute elapsed hours from T0."
      },
      {
        "step": 2,
        "title": "Auto-Generate Clock Cards",
        "owner": "AI",
        "tool": "HyperFrames / ASS",
        "instruction": "Create timestamp + countdown overlays for every 2–4 hour jump."
      },
      {
        "step": 3,
        "title": "Compress Work Timelapses",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Speed-ramp stationary desk/build clips 8x–16x into 3–5s bursts."
      },
      {
        "step": 4,
        "title": "Assemble Escalating Cuts",
        "owner": "AI",
        "tool": "LLM + EDL",
        "instruction": "Cut Early (2.4s ASL) -> Wall (3.5s ASL) -> Final Hour (1.7s ASL)."
      },
      {
        "step": 5,
        "title": "Stakes & Buzzer Polish",
        "owner": "Human",
        "tool": "NLE",
        "instruction": "Refine the 2 AM pivot and align final buzzer SFX on the 00:00 payoff."
      }
    ],
    "preshoot_checklist": [
      "Keep camera clock synced accurately: AI uses EXIF timestamps for your countdown overlays",
      "Film a clean 30s 'rules + timer start' clip before doing any real work",
      "Set a phone/camera in a corner on timelapse or video during 20–30 min work blocks",
      "Film a tired check-in right when things go wrong (do not wait until you fix it)",
      "Film the literal countdown alarm and immediate live reveal"
    ],
    "avoid": [
      "Fake tension when the stakes or deadline don't actually matter",
      "Forgetting to update the viewer on what hour it is for 4+ minutes",
      "Speeding through the actual obstacle so fast the payoff feels unearned",
      "Faking timestamps out of chronological order"
    ],
    "hooks": [
      {
        "visual": "Digital stopwatch hitting 00:00:01 -> flash-forward of midnight chaos",
        "spoken": "I have 24 hours to build and ship this before my flight leaves at 7 AM."
      },
      {
        "visual": "Empty whiteboard/desk -> slam-cut to messy desk at 2 AM",
        "spoken": "Hour zero starts right now: if it's not live by tomorrow morning, we scrap it."
      },
      {
        "visual": "Phone alarm buzzing -> running out door",
        "spoken": "Here is what 24 straight hours of building without sleep actually looks like."
      }
    ],
    "music_brief": {
      "bpm_range": "110–138 BPM",
      "genres": [
        "Urgent electronic pulse",
        "Percussive heist drums",
        "Late-night minimal bass"
      ],
      "search_keywords": [
        "ticking clock suspense",
        "high energy sprint beat",
        "dark synth tension"
      ],
      "sfx_kit": [
        "Mechanical stopwatch click",
        "Ticking clock pulse",
        "Alarm buzzer",
        "Heavy bass drop"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Main phone handheld + old spare phone plugged into wall on corner timelapse mode",
      "pro_setup": "Wide 16-24mm handheld + action cam/secondary camera dedicated to desk timelapses",
      "mic_rule": "Keep wireless mic clipped on continuously so late-night reactions aren't missed",
      "lighting_rule": "Let window light shift naturally from day to dark night so passage of time proves itself",
      "shutter_rule": "1/60s at 30fps; timelapse interval 1 frame every 2–3 seconds"
    },
    "packaging": {
      "title_formula": "24 Hours to [High-Stakes Goal] (Before [Hard Deadline])",
      "thumbnail_formula": "Big bold timer badge ('24:00:00' or '00:12 LEFT') + exhausted/focused creator + result preview",
      "first_5s_match": "Show the clock starting and flash the hardest mid-sprint moment within 5 seconds."
    },
    "era": "2017-2021-squad-hypercut",
    "creators": {
      "primary": "Airrack",
      "also_like": [
        "MrBeast Challenges",
        "24H Builders"
      ],
      "role": "Timed Sprint Creator",
      "youtube_url": "https://www.youtube.com/@airrack",
      "why_famous": "Proved a relentless ticking clock turns any ambitious build or mission into must-finish drama.",
      "signature_moves": [
        "Persistent countdown timer",
        "EXIF hour-jump cards",
        "2 AM slump pivot",
        "Final buzzer reveal"
      ]
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Airrack",
        "handle": "@airrack",
        "platform": "Instagram"
      },
      {
        "name": "Ryan Trahan",
        "handle": "@ryantrahan",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "QQGm9DLdgVo",
      "title": "Youtubers Control My Life for 24 Hours!",
      "channel": "Airrack",
      "url": "https://www.youtube.com/watch?v=QQGm9DLdgVo",
      "thumbnail_url": "https://i.ytimg.com/vi/QQGm9DLdgVo/maxresdefault.jpg",
      "highlight_start_sec": 5,
      "study_note": "Persistent ticking-clock stakes pushing every scene toward the deadline."
    },
    "color_palette": [
      {
        "name": "Studio Ink",
        "role": "shadows",
        "hex": "#111216"
      },
      {
        "name": "Sky Mid",
        "role": "midtones",
        "hex": "#426699"
      },
      {
        "name": "Clean Pop",
        "role": "highlights",
        "hex": "#FFFFFF"
      },
      {
        "name": "Timer Amber",
        "role": "accent",
        "hex": "#F59E0B"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Punch",
      "temp_shift": "+100K",
      "contrast": "+16",
      "saturation": "+14",
      "grain_pct": 0,
      "reference_lut": "Bright Entertainment Pop"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 14,
      "position": "top-right-hud",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Auto-captions 5 words/line. Trim silences over 220ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 2.5s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-05.fcpxml for beat markers. Apply Bright Entertainment Pop (+100K, contrast +16).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-06",
    "slug": "desk-to-world-routine",
    "name": "Desk-to-World Hybrid Routine",
    "family": "builder-routine",
    "tagline": "Structured day-in-the-life balancing morning discipline, real work, errands, and evening takeaway.",
    "best_for": [
      "Solo creators, students, designers, and hybrid remote professionals",
      "Building consistent weekly vlog habits without needing a huge stunt",
      "Sponsor-friendly lifestyle + productivity storytelling"
    ],
    "reference_feel": "Clean aspirational-but-real daily rhythm: crisp chapter transitions, relatable habits, and one clear theme tying the day together.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 360,
        "ideal": 600,
        "max": 900
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Smooth narrative wave held together by a morning theme paid off at night."
    },
    "effort": "solo-phone",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 3.8,
      "cuts_per_min": 16,
      "max_static_shot_sec": 7.5,
      "silence_trim_ms": 380,
      "filler_word_removal": "light",
      "j_l_cut_offset_ms": 500,
      "primary_transition": "J-cut audio lead into next location",
      "rhythm_note": "Group shots into 3-clip mini-sequences per activity (wide -> action -> detail) before moving on."
    },
    "shot_recipe": {
      "a_roll_pct": 40,
      "b_roll_pct": 50,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        2.2,
        4.5
      ],
      "lens_feel": "24mm–35mm everyday creator zoom or phone 1x/0.5x mix",
      "camera_movement": "Tripod routines at home + relaxed handheld outside",
      "framing_notes": "Avoid monotonous talking angles; shoot morning routine from tripod, midday from car/walk, work from side angle."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -10,
      "sfx_density": "sparse",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Warm chill-hop or indie instrumental beds; keep real coffee/gym/keyboard room ambience subtle."
    },
    "visual_rules": {
      "color_grade": "Clean daylight skin tones, balanced warmth, minimal stylized tint",
      "caption_enabled": false,
      "caption_style": "Clean time-of-day lower-third pills (07:30 AM · STUDIO)",
      "caption_placement": "Lower-left or top-left safe zone",
      "max_words_per_line": 5,
      "chapter_cards": "Subtle time-of-day & activity markers"
    },
    "beats": [
      {
        "id": "theme-morning",
        "label": "Morning & Today's Focus",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 18,
        "goal": "Establish the day's mood and name the 1 mindset or goal anchoring today.",
        "camera": "3-shot morning ritual + direct coffee-desk A-roll",
        "cut_rule": "3.2s cuts; state the theme inside first 45s",
        "audio_cue": "Natural morning room sound -> warm bed fades in",
        "ai_instruction": "Open with 3 tactile morning clips, then cut straight to the A-roll statement of today's focus."
      },
      {
        "id": "deep-work-block",
        "label": "Work / Craft Block",
        "color_role": "aroll",
        "pct_start": 18,
        "pct_end": 45,
        "goal": "Show authentic output (what you're actually working on and why it's hard).",
        "camera": "Over-shoulder desk, screen glimpse, concise progress A-roll",
        "cut_rule": "3.8s ASL; 500ms L-cut out of work explanation into desk B-roll",
        "audio_cue": "Music bed steady at -20 dB",
        "ai_instruction": "Cover any >6s desk A-roll with 2.5s detail cutaways of hands, notes, or screen."
      },
      {
        "id": "midday-world",
        "label": "Errands / Movement / Social",
        "color_role": "broll",
        "pct_start": 45,
        "pct_end": 72,
        "goal": "Break up the indoor routine with gym, lunch, errands, or meetings.",
        "camera": "Handheld outside walk, car mount, wide café framing",
        "cut_rule": "Slightly brisker 2.8s clips during transit/workout",
        "audio_cue": "Shift to fresh energetic instrumental cue for midday block",
        "ai_instruction": "Cluster outdoor/errand timestamps; generate time-of-day pills automatically."
      },
      {
        "id": "evening-debrief",
        "label": "Reflection & Wrap",
        "color_role": "payoff",
        "pct_start": 72,
        "pct_end": 100,
        "goal": "Tie the evening back to the morning theme with one honest takeaway.",
        "camera": "Warm evening lighting A-roll + quiet closing shots",
        "cut_rule": "Relax pace to 4.5s holds; resolve music cleanly",
        "audio_cue": "Acoustic wind-down bed; fade out cleanly",
        "ai_instruction": "Match evening reflection directly to morning theme keywords; trim generic outro."
      }
    ],
    "ai_editability": {
      "score": 9,
      "tier": "high",
      "automated_pct": 86,
      "ai_handles": [
        "Clustering footage by time-of-day into Morning / Work / Outing / Evening acts",
        "Auto-generating 3-shot B-roll triplets (wide + medium + detail) from clip tags",
        "Removing <380ms pauses while keeping conversational warmth",
        "Generating clean time-of-day stamp overlays from EXIF metadata"
      ],
      "human_handles": [
        "Choosing the cohesive 1-sentence morning-to-evening theme",
        "Quick watch-through for pacing feel"
      ],
      "recommended_stack": [
        "EXIF + Gemini Vision",
        "WhisperX",
        "HyperFrames",
        "FFmpeg"
      ],
      "ffmpeg_hint": "EXIF time-of-day overlay + silenceremove=0.38s + 500ms audio crossfades + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Group by Activity & Time",
        "owner": "AI",
        "tool": "EXIF + Vision",
        "instruction": "Cluster clips into Morning, Work Block, Outing, and Evening scenes."
      },
      {
        "step": 2,
        "title": "Extract Theme Thread",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Highlight A-roll clips mentioning today's main focus or obstacle."
      },
      {
        "step": 3,
        "title": "Assemble 3-Shot B-Roll Triplets",
        "owner": "AI",
        "tool": "Vision Selector",
        "instruction": "Pair each activity with wide -> action -> detail B-roll before/after talking points."
      },
      {
        "step": 4,
        "title": "Stamp Time-of-Day & Mix",
        "owner": "AI",
        "tool": "HyperFrames + FFmpeg",
        "instruction": "Add clean time pills and mix 2–3 instrumental stems at -20 dB under voice."
      },
      {
        "step": 5,
        "title": "Theme Payoff Check",
        "owner": "Human",
        "tool": "Quick Review",
        "instruction": "Verify the evening wrap cleanly answers the morning setup."
      }
    ],
    "preshoot_checklist": [
      "Pick one 1-line theme in the morning (e.g. 'trying to finish X before dinner')",
      "Shoot every routine in 3 quick clips: wide setup, hand detail, face/reaction",
      "Vary your tripod spots so the whole video isn't one angle",
      "Capture 2–3 outdoor transit shots whenever you leave the house",
      "Film a 60-second honest evening recap tying back to the morning goal"
    ],
    "avoid": [
      "Pure checklist narration ('then I brushed my teeth, then I ate eggs') with no central theme",
      "10-minute blocks stuck in the exact same bedroom tripod angle",
      "Overusing loud hype transitions in a chill lifestyle routine",
      "Leaving 2 minutes of unfocused desk cleaning footage"
    ],
    "hooks": [
      {
        "visual": "3-shot morning espresso/desk -> eye-contact on walk",
        "spoken": "Today has one job: finish the hardest task on my list before 2 PM."
      },
      {
        "visual": "Alarm off -> blinds opening -> sitting at clean desk",
        "spoken": "Here is a realistic workday when everything isn't optimized for Instagram."
      },
      {
        "visual": "Packing bag -> stepping outside into morning light",
        "spoken": "Let me take you through the exact daily system keeping me sane this month."
      }
    ],
    "music_brief": {
      "bpm_range": "84–104 BPM",
      "genres": [
        "Warm chill-hop",
        "Indie soul guitar",
        "Laid-back jazz beats"
      ],
      "search_keywords": [
        "morning routine chill beat",
        "warm neo soul instrumental",
        "productive lo-fi guitar"
      ],
      "sfx_kit": [
        "Subtle paper/door ambience",
        "Soft whoosh only on morning-to-midday shift"
      ]
    },
    "gear_matrix": {
      "phone_setup": "1x 4K24 on pocket tripod indoors + handheld outside + mini wireless mic",
      "pro_setup": "24-35mm f/2.8 compact rig + on-camera mini shotgun",
      "mic_rule": "Use camera/phone internal mic for tactile morning Foley, clip lav on before walking outside",
      "lighting_rule": "Clean daylight indoors; open curtains and turn off mismatched yellow/blue bulbs",
      "shutter_rule": "1/50s at 24fps"
    },
    "packaging": {
      "title_formula": "A Realistic Day in My Life as a [Role] ([Specific Anchor/Season])",
      "thumbnail_formula": "Clean bright 3-photo collage or single crisp desk-to-street frame, zero clutter",
      "first_5s_match": "Open with crisp morning light + the 1-line focus of the day."
    },
    "era": "2013-2016-daily",
    "creators": {
      "primary": "Matt D'Avella",
      "also_like": [
        "Ali Abdaal",
        "Minimalist Creators"
      ],
      "role": "Routine & Habit Filmmaker",
      "youtube_url": "https://www.youtube.com/@mattdavella",
      "why_famous": "sharpened realistic day-in-the-life routines with clean minimalist cinematography and one cohesive theme.",
      "signature_moves": [
        "3-shot B-roll triplets",
        "Daylight skin tones",
        "Subtle time-of-day pills",
        "Dry understated wit"
      ]
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Matt D'Avella",
        "handle": "@mattdavella",
        "platform": "Instagram"
      },
      {
        "name": "Ali Abdaal",
        "handle": "@aliabdaal",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "tG2GJZcBKOE",
      "title": "A Day in the Life of a Minimalist",
      "channel": "Matt D'Avella",
      "url": "https://www.youtube.com/watch?v=tG2GJZcBKOE",
      "thumbnail_url": "https://i.ytimg.com/vi/tG2GJZcBKOE/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Balanced daylight skin tones, 3-shot B-roll triplets, and dry pacing."
    },
    "color_palette": [
      {
        "name": "Graphite",
        "role": "shadows",
        "hex": "#181818"
      },
      {
        "name": "Stone Wall",
        "role": "midtones",
        "hex": "#8B8A86"
      },
      {
        "name": "Clean White",
        "role": "highlights",
        "hex": "#F5F5F3"
      },
      {
        "name": "Muted Sage",
        "role": "accent",
        "hex": "#6F8B74"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Natural",
      "temp_shift": "+50K",
      "contrast": "+8",
      "saturation": "-2",
      "grain_pct": 3,
      "reference_lut": "Minimal Daylight Clean"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 600,
      "text_color": "#F3F3F1",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 12,
      "position": "lower-left",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 5 words/line. Trim silences over 380ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 3.8s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-06.fcpxml for beat markers. Apply Minimal Daylight Clean (+50K, contrast +8).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-07",
    "slug": "three-act-quest",
    "name": "Three-Act Quest / Stakes Arc",
    "family": "high-retention-youtube",
    "tagline": "Clear objective, escalating complications, open loops, and big payoff engineered for YouTube watch-time.",
    "best_for": [
      "Bucket-list missions, money/survival challenges, and big creator stories",
      "Channels optimizing for 60%+ average view duration on 12–20 min videos",
      "Turning a multi-day journey into a gripping narrative episode"
    ],
    "reference_feel": "Modern story-driven YouTube quest: cold open at the turning point, crisp visual stakes trackers, and emotional momentum.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 600,
        "ideal": 960,
        "max": 1500
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Flat 65%+ retention through Act II via open loops and escalating rules."
    },
    "effort": "planned",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.7,
      "cuts_per_min": 22,
      "max_static_shot_sec": 5.5,
      "silence_trim_ms": 200,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 350,
      "primary_transition": "story-beat smash cut or animated map/tracker transition",
      "rhythm_note": "Every 90 seconds must introduce a new micro-goal, obstacle, or open question so viewers never feel the story plateau."
    },
    "shot_recipe": {
      "a_roll_pct": 42,
      "b_roll_pct": 43,
      "screen_or_graphic_pct": 15,
      "b_roll_hold_sec": [
        1.5,
        3.2
      ],
      "lens_feel": "20mm–28mm immersive wide-normal handheld",
      "camera_movement": "Dynamic handheld POV, selfie walk-and-talk, wide environmental scale",
      "framing_notes": "Include strangers, environments, and reaction shots; frame wide enough that viewers feel placed inside the journey."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -18,
      "music_bed_db_solo": -8,
      "sfx_density": "heavy",
      "room_tone_keep": false,
      "beat_sync": true,
      "sound_notes": "Dynamic score shifts constantly with tension (playful pizzicato -> tense pulse -> silence drop -> cinematic swell); crisp riser/hit punctuation."
    },
    "visual_rules": {
      "color_grade": "Vibrant, crisp high-dynamic-range look; bright legible faces",
      "caption_enabled": false,
      "caption_style": "Kinetic emphasis captions on key punchlines + live quest HUD/map trackers",
      "caption_placement": "Center-lower for punchlines; top-left for quest score/budget HUD",
      "max_words_per_line": 4,
      "chapter_cards": "Animated map / milestone progress overlays"
    },
    "beats": [
      {
        "id": "in-medias-res",
        "label": "In-Medias-Res Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 8,
        "goal": "Hook with the highest-stakes moment or absurd premise in 20–45 seconds.",
        "camera": "Urgent handheld action + crisp VO explanation",
        "cut_rule": "1.6s cuts; end on cliffhanger freeze/smash cut into premise",
        "audio_cue": "Tension riser -> smash cut silence -> quest theme",
        "ai_instruction": "Pull peak mid-story conflict clip for first 8s, then snap to clean premise setup."
      },
      {
        "id": "rules-and-launch",
        "label": "Quest Rules & First Step",
        "color_role": "setup",
        "pct_start": 8,
        "pct_end": 24,
        "goal": "Make the rules, win condition, and lose condition unmistakable in 15 seconds.",
        "camera": "Clear A-roll + simple visual rules card",
        "cut_rule": "2.5s cuts; plant first open loop ('if we miss the 6 PM train, it's over')",
        "audio_cue": "Energetic adventure cue at -18 dB under voice",
        "ai_instruction": "Highlight rule sentences and generate 3-bullet animated rule card + HUD tracker."
      },
      {
        "id": "act2-escalation",
        "label": "Escalating Complications",
        "color_role": "broll",
        "pct_start": 24,
        "pct_end": 65,
        "goal": "Stack 2–3 progressively harder twists where plan A fails.",
        "camera": "Candid interactions, transit chaos, quick reaction tight shots",
        "cut_rule": "Maintain 22 cuts/min; drop music cleanly on every awkward/unexpected interaction",
        "audio_cue": "Rapid stem swaps (playful -> tense -> abrupt mute)",
        "ai_instruction": "Ensure no 90s block goes without a state change on the quest HUD."
      },
      {
        "id": "dark-night-twist",
        "label": "All-Is-Lost Moment",
        "color_role": "turn",
        "pct_start": 65,
        "pct_end": 82,
        "goal": "Reach the lowest point where quitting or failing looks real.",
        "camera": "Intimate tired handheld + environmental obstacle wide",
        "cut_rule": "Pause pacing briefly to 3.8s ASL so emotional stakes land",
        "audio_cue": "Strip playful score; low drone or raw room sound only",
        "ai_instruction": "Locate biggest obstacle sequence; mute upbeat stems and slow cut cadence briefly."
      },
      {
        "id": "climax-resolution",
        "label": "Final Push & Payoff",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Deliver the earned emotional/physical finish line and close every open loop.",
        "camera": "High-energy final sprint -> wide triumphant/honest arrival",
        "cut_rule": "2.0s cuts into climax, then hold payoff emotion cleanly 5s; end fast",
        "audio_cue": "Heroic swell to -8 dB on payoff, clean drop on final line",
        "ai_instruction": "Resolve quest HUD to Complete/Failed, close open loops, cut generic outro."
      }
    ],
    "ai_editability": {
      "score": 6,
      "tier": "assisted",
      "automated_pct": 62,
      "ai_handles": [
        "First-pass assembly cut stripping pauses >200ms and dead transit walking",
        "Logging every potential hook, open-loop, and obstacle moment from transcript",
        "Generating animated HUD trackers, maps, and rule cards",
        "Audio cleanup, LUFS leveling, and initial music ducking"
      ],
      "human_handles": [
        "Narrative restructuring (moving scenes, withholding reveals, crafting comedic timing)",
        "Custom music-drop timing and SFX comedic punctuation",
        "Writing crisp VO bridges that raise stakes between raw field clips"
      ],
      "recommended_stack": [
        "WhisperX",
        "Claude Story Architect",
        "HyperFrames",
        "Premiere / Resolve"
      ],
      "ffmpeg_hint": "silenceremove=0.20s + chapter/HUD overlays + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Log Story Beats & Stakes",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Index all transcripts by Hook Candidates, Obstacles, Interactions, and Payoffs."
      },
      {
        "step": 2,
        "title": "Build 3-Act Paper Edit",
        "owner": "AI",
        "tool": "LLM Story Editor",
        "instruction": "Compress 4+ hours of raw footage into a tight 15-minute narrative spine with open loops."
      },
      {
        "step": 3,
        "title": "Generate HUD & Map Cards",
        "owner": "AI",
        "tool": "HyperFrames",
        "instruction": "Build quest rule cards, maps, and live progress trackers."
      },
      {
        "step": 4,
        "title": "Record VO Bridges & Polish Cuts",
        "owner": "Human",
        "tool": "Mic + NLE",
        "instruction": "Record missing 5–10s VO connectors and dial exact comedic music-cut timing."
      },
      {
        "step": 5,
        "title": "Final Sound Design & QC",
        "owner": "Human",
        "tool": "NLE",
        "instruction": "Layer risers, whooshes, and crowd/room ambience to lock retention."
      }
    ],
    "preshoot_checklist": [
      "Define crystal-clear win/lose stakes BEFORE turning on the camera",
      "Narrate what you're trying to do BEFORE every attempt (creates natural open loops)",
      "Film reaction shots of strangers, teammates, and obstacles immediately",
      "Never turn the camera off during the awkward/failing moments: that's Act II gold",
      "Record clean post-quest voiceover notes in a quiet car or room"
    ],
    "avoid": [
      "Burying the premise under 2 minutes of packing bags and airport parking",
      "Keeping dead filler transit footage that adds zero tension or comedy",
      "Resolving an obstacle too easily without showing friction",
      "Dragging out a 3-minute goodbye after the quest finishes"
    ],
    "hooks": [
      {
        "visual": "Creator soaked/stranded/stressed at hour 30 -> freeze frame",
        "spoken": "Three days ago this sounded easy. Right now I have $4 left and no ride."
      },
      {
        "visual": "Pointing at map/target -> smash cut to obstacle slamming shut",
        "spoken": "Rule one: zero credit cards. Rule two: if I miss sunset, the challenge ends."
      },
      {
        "visual": "Walking up to stranger/venue -> awkward pause cut",
        "spoken": "Can you actually [do impossible quest] starting with literally nothing?"
      }
    ],
    "music_brief": {
      "bpm_range": "100–136 BPM",
      "genres": [
        "Quirky adventure pizzicato",
        "Driving indie pop",
        "Emotional cinematic swell"
      ],
      "search_keywords": [
        "playful adventure strings",
        "upbeat quest bass",
        "triumphant indie climax"
      ],
      "sfx_kit": [
        "Riser into silence drop",
        "Map pop/pin drop",
        "Record scratch/comedy thud",
        "Cash/counter chime"
      ]
    },
    "gear_matrix": {
      "phone_setup": "1x/0.5x handheld phone + battery bank + dual-transmitter wireless mics (creator + strangers)",
      "pro_setup": "Wide 16-24mm stabilized handheld + backup pocket cam + dual wireless lavs",
      "mic_rule": "Dual wireless mics are non-negotiable so stranger interactions are crisp",
      "lighting_rule": "Always keep faces readable even at night (portable pocket LED or streetlamp facing)",
      "shutter_rule": "1/50s at 24fps"
    },
    "packaging": {
      "title_formula": "I Tried [Clear Quest] With [Hard Constraint]!",
      "thumbnail_formula": "Expressive face + unmistakable visual constraint (dollar bill, map line, empty tank) + short 2–3 word hook",
      "first_5s_match": "Pay off the thumbnail curiosity inside 5 seconds with high-stakes motion or the core rule."
    },
    "era": "2021-2025-anti-vlog-retention",
    "creators": {
      "primary": "Ryan Trahan",
      "also_like": [
        "Jet Lag: The Game",
        "MrBeast"
      ],
      "role": "High-Retention Quest Master",
      "youtube_url": "https://www.youtube.com/@ryantrahan",
      "why_famous": "Turned low-budget constraints ($0.01 / cross-country quests) into viral Netflix-level open-loop storytelling.",
      "signature_moves": [
        "In-medias-res cold open",
        "Live quest HUD/counter",
        "Open loops every 90s",
        "Silence drop on twists"
      ]
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Ryan Trahan",
        "handle": "@ryantrahan",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "Py_tOOG99Hw",
      "title": "I crossed America with $0.01",
      "channel": "Ryan Trahan",
      "url": "https://www.youtube.com/watch?v=Py_tOOG99Hw",
      "thumbnail_url": "https://i.ytimg.com/vi/Py_tOOG99Hw/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Simple absurd rule, live quest counter, and open loops every 90s."
    },
    "color_palette": [
      {
        "name": "Night Road",
        "role": "shadows",
        "hex": "#15171A"
      },
      {
        "name": "Denim Slate",
        "role": "midtones",
        "hex": "#50647A"
      },
      {
        "name": "Paper Card",
        "role": "highlights",
        "hex": "#F7F5EF"
      },
      {
        "name": "Penny Green",
        "role": "accent",
        "hex": "#4ADE80"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Warm",
      "temp_shift": "+150K",
      "contrast": "+12",
      "saturation": "+8",
      "grain_pct": 2,
      "reference_lut": "Clean Storyteller Warm"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#111214",
      "safe_zone_bottom_pct": 14,
      "position": "upper-corner-hud",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 4 words/line. Trim silences over 200ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 2.7s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-07.fcpxml for beat markers. Apply Clean Storyteller Warm (+150K, contrast +12).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-08",
    "slug": "group-hangout-chaos",
    "name": "Group Hangout / Comedy Chaos",
    "family": "high-retention-youtube",
    "tagline": "Multi-mic banter, reaction cutaways, smash-cut punchlines, and tight comedic timing.",
    "best_for": [
      "Friend group trips, house challenges, game nights, and team offsites",
      "Creators whose main strength is chemistry, banter, and spontaneous laughs",
      "High-replayability personality channels"
    ],
    "reference_feel": "High-chemistry crew vlog: lightning-fast L-cut banter, deadpan zoom-ins on reactions, and merciless cutting of dead air.",
    "format": {
      "aspect": "16:9",
      "resolution": "1920x1080",
      "fps": 30,
      "runtime_sec": {
        "min": 480,
        "ideal": 780,
        "max": 1320
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "High replay spikes around group punchlines; thrives on a laugh/turn every 30–45 seconds."
    },
    "effort": "handheld",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.3,
      "cuts_per_min": 26,
      "max_static_shot_sec": 4.5,
      "silence_trim_ms": 180,
      "filler_word_removal": "keep",
      "j_l_cut_offset_ms": 250,
      "primary_transition": "smash cut on reaction / 115% deadpan punch-in",
      "rhythm_note": "Cut RIGHT on the peak laugh or awkward silence beat: never let a joke breathe past its peak."
    },
    "shot_recipe": {
      "a_roll_pct": 65,
      "b_roll_pct": 25,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        1,
        2.5
      ],
      "lens_feel": "16mm–24mm wide so 3–5 faces fit in frame comfortably",
      "camera_movement": "Whip-pans from speaker to reactor, reactive zooms, chaotic handheld",
      "framing_notes": "Capture reaction faces of people NOT talking; punch-in 120% digitally for silent deadpan stares."
    },
    "audio_rules": {
      "target_lufs": -13.5,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -22,
      "music_bed_db_solo": -10,
      "sfx_density": "moderate",
      "room_tone_keep": false,
      "beat_sync": false,
      "sound_notes": "Prioritize multi-mic voice clarity and laughter leveling (prevent clipping screams with limiter); drop music completely for awkward deadpan pauses."
    },
    "visual_rules": {
      "color_grade": "Bright, punchy, natural colors: zero muddy shadows",
      "caption_enabled": true,
      "caption_style": "Color-coded speaker captions ONLY during overlapping banter or punchlines",
      "caption_placement": "Lower third, distinct color per speaker during chaos",
      "max_words_per_line": 4,
      "chapter_cards": "Optional short skit/location title cards"
    },
    "beats": [
      {
        "id": "cold-chaos",
        "label": "5-Second Chaos Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 6,
        "goal": "Drop into a hilarious out-of-context group moment before introducing the plan.",
        "camera": "Wide chaotic room + sudden punch-in reaction",
        "cut_rule": "Smash cut right at the laugh peak into the day's premise",
        "audio_cue": "Big laugh/shout -> record-scratch or clean silence -> title",
        "ai_instruction": "Scan audio peaks + laughter energy to pull the funniest 12s cold open."
      },
      {
        "id": "crew-and-plan",
        "label": "Crew Intro & Premise",
        "color_role": "setup",
        "pct_start": 6,
        "pct_end": 20,
        "goal": "Introduce who is here and the loose mission/bet uniting the group.",
        "camera": "Car/kitchen wide shot catching everyone talking",
        "cut_rule": "Fast J-cuts; overlay name pills on each person's first funny line",
        "audio_cue": "Light upbeat funk/hip-hop loop at -22 dB",
        "ai_instruction": "Detect distinct speakers via diarization; add quick name tag overlays on first appearance."
      },
      {
        "id": "escalating-bits",
        "label": "Setpieces & Bits",
        "color_role": "aroll",
        "pct_start": 20,
        "pct_end": 74,
        "goal": "String together 3–4 distinct mini-setpieces (driving, store challenge, game, disaster).",
        "camera": "Multi-angle phone + main camera whip-pans + digital punch-ins",
        "cut_rule": "26 cuts/min; cut anything without energy, reaction, or setup",
        "audio_cue": "Cut music abruptly during awkward/sarcastic pauses",
        "ai_instruction": "Keep high laughter/energy clusters; trim dead small talk >180ms; punch-in 118% on silent reactions."
      },
      {
        "id": "peak-disaster",
        "label": "Peak Moment / Bet Payoff",
        "color_role": "turn",
        "pct_start": 74,
        "pct_end": 92,
        "goal": "Pay off the group bet, prank, or main event with everyone in the room.",
        "camera": "Wide room angle + secondary phone reaction angle",
        "cut_rule": "Rapid cross-cut between main action and reactions",
        "audio_cue": "Hard limiter on group cheering; upbeat drop right after",
        "ai_instruction": "Sync multi-cam clips by audio waveform and intercut speaker + reactor angles."
      },
      {
        "id": "tag-outro",
        "label": "Post-Credit Joke Cut",
        "color_role": "payoff",
        "pct_start": 92,
        "pct_end": 100,
        "goal": "End on a final stray funny remark rather than a scripted goodbye.",
        "camera": "Loose handheld wrap-up",
        "cut_rule": "Smash cut to black right on the last laugh",
        "audio_cue": "Abrupt music stop + clean room punchline",
        "ai_instruction": "Append best leftover 8s outtake joke as final button; cut immediately after laugh."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 68,
      "ai_handles": [
        "Multi-camera audio waveform syncing across phones and main cam",
        "Scoring laughter/audio peaks to isolate the funniest 20% of 3 hours of raw footage",
        "Color-coded overlapping speaker captions when 3 people talk at once",
        "Hard limiting screams/laughs so audio stays consistent at -13.5 LUFS"
      ],
      "human_handles": [
        "Comedic timing (deciding the exact frame to cut a deadpan stare)",
        "Dropping inside jokes that don't land for outside viewers"
      ],
      "recommended_stack": [
        "WhisperX Diarization",
        "Audio Peak Detector",
        "FFmpeg",
        "Resolve Multicam"
      ],
      "ffmpeg_hint": "acompressor + alimiter=-1dB + loudnorm=-13.5 LUFS + dynamic 1.18x crop punch-ins"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Sync Multi-Cam Angles",
        "owner": "AI",
        "tool": "Audio Sync",
        "instruction": "Align all group phones and main camera clips onto a single synced timeline."
      },
      {
        "step": 2,
        "title": "Rank Comedy & Energy Clusters",
        "owner": "AI",
        "tool": "Audio Energy + LLM",
        "instruction": "Score clips for laughter, rapid banter, and high-emotion reactions; hide dead air."
      },
      {
        "step": 3,
        "title": "Caption Overlapping Banter",
        "owner": "AI",
        "tool": "WhisperX + ASS",
        "instruction": "Add color-coded punchline captions only when multiple voices overlap."
      },
      {
        "step": 4,
        "title": "Apply Punch-Ins & Audio Limiter",
        "owner": "AI",
        "tool": "FFmpeg / XML",
        "instruction": "Apply 118% punch-in on reaction silences and hard-limit audio peaks at -1 dB TP."
      },
      {
        "step": 5,
        "title": "Comedic Rhythm Cut",
        "owner": "Human",
        "tool": "Resolve / Premiere",
        "instruction": "Trim joke tails by 3–8 frames and refine abrupt music mutes for maximum punch."
      }
    ],
    "preshoot_checklist": [
      "Put a second phone recording wide audio/video on a shelf during group games or dinners",
      "Wear wireless mics on the 2 loudest/main speakers so overlapping jokes stay intelligible",
      "Set a clear group bet or goal at the start so the chaos has a spine",
      "Hold the camera on people's reactions for 2 full seconds AFTER someone says something wild",
      "Avoid shooting 100% cramped close-ups: shoot wide enough to see group body language"
    ],
    "avoid": [
      "Inside jokes with zero context that alienate new viewers",
      "Uncapped audio screams clipping and blowing out viewers' headphones",
      "Keeping 5 minutes of people ordering food or deciding where to go",
      "Subtitling every single word in huge TikTok font across a 16:9 horizontal vlog"
    ],
    "hooks": [
      {
        "visual": "Wide living room -> friend drops something -> deadpan zoom on another face",
        "spoken": "(No scripted hook: raw chaotic 6-second laugh clip -> smash cut to premise)"
      },
      {
        "visual": "Four friends squeezed in car -> everyone arguing at once",
        "spoken": "We made one stupid bet and now nobody is allowed to leave until someone wins."
      },
      {
        "visual": "Holding weird object in store aisle -> sudden whip-pan to friend",
        "spoken": "Worst idea we've had all year: and we haven't even left the parking lot."
      }
    ],
    "music_brief": {
      "bpm_range": "105–128 BPM",
      "genres": [
        "Bouncy funk groove",
        "Playful hip-hop bassline",
        "Upbeat synth comedy"
      ],
      "search_keywords": [
        "playful funk bass loop",
        "sitcom transition groove",
        "quirky upbeat hip hop"
      ],
      "sfx_kit": [
        "Comedy thud on deadpan zoom",
        "Bleep/censor tone",
        "Vinyl stop on awkward silence"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Main 0.5x/1x handheld phone + 1 spare phone propped wide in corner capturing group reactions",
      "pro_setup": "Wide 16-20mm handheld + secondary GoPro/Osmo room cam + 2 wireless mics",
      "mic_rule": "Clip wireless mics on the 2 people driving conversations; use room mic for group laughs",
      "lighting_rule": "Turn on room lights evenly so fast whip-pans don't turn dark and blurry",
      "shutter_rule": "1/60s at 30fps"
    },
    "packaging": {
      "title_formula": "We [Did Chaotic Group Bet / Trip] And Everything Went Wrong",
      "thumbnail_formula": "3+ authentic laughing/shocked faces in one wide chaotic frame (real moment, not fake YouTube O-face)",
      "first_5s_match": "Cold open with a real unscripted laugh/chaos moment in the first 5 seconds."
    },
    "era": "2017-2021-squad-hypercut",
    "creators": {
      "primary": "Beta Squad",
      "also_like": [
        "SIDEMEN",
        "AMP"
      ],
      "role": "Crew Comedy Vloggers",
      "youtube_url": "https://www.youtube.com/@BetaSquad",
      "why_famous": "Showed how multi-mic chemistry, reaction faces, and fast smash-cuts turn friend hangouts into events.",
      "signature_moves": [
        "Cold chaos laugh hook",
        "Color-coded banter caps",
        "118% deadpan punch-in",
        "Hard limiter audio"
      ]
    },
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Beta Squad",
        "handle": "@betasquad",
        "platform": "TikTok"
      },
      {
        "name": "KallMeKris",
        "handle": "@kallmekris",
        "platform": "TikTok"
      }
    ],
    "reference_video": {
      "youtube_id": "V9lb4uBkWNk",
      "title": "Beta Squad Make Big Mac's Without A Recipe",
      "channel": "Beta Squad",
      "url": "https://www.youtube.com/watch?v=V9lb4uBkWNk",
      "thumbnail_url": "https://i.ytimg.com/vi/V9lb4uBkWNk/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Multi-mic banter, reaction smash cuts, and deadpan zoom timing."
    },
    "color_palette": [
      {
        "name": "Deep Studio",
        "role": "shadows",
        "hex": "#121114"
      },
      {
        "name": "Skin Warm",
        "role": "midtones",
        "hex": "#9E7358"
      },
      {
        "name": "Key Highlight",
        "role": "highlights",
        "hex": "#F8F6F2"
      },
      {
        "name": "Banter Yellow",
        "role": "accent",
        "hex": "#FACC15"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Broadcast",
      "temp_shift": "+100K",
      "contrast": "+14",
      "saturation": "+12",
      "grain_pct": 0,
      "reference_lut": "Clean Group Comedy"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FACC15",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 14,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Auto-captions 4 words/line. Trim silences over 180ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 2.3s and -13.5 LUFS.",
      "resolve": "Import /fcpxml/V-08.fcpxml for beat markers. Apply Clean Group Comedy (+100K, contrast +14).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -13.5"
    }
  },
  {
    "id": "V-09",
    "slug": "travel-food-discovery",
    "name": "Travel & Food Discovery Vlog",
    "family": "high-retention-youtube",
    "tagline": "Sense-of-place visuals, local voices, food close-ups, and clean geographic chapters.",
    "best_for": [
      "City guides, street food tours, neighborhood explorations, and weekend trips",
      "Viewers searching specific places or wanting immersive vicarious travel",
      "Balancing practical info (names, prices, locations) with sensory B-roll"
    ],
    "reference_feel": "Appetizing & grounded travel guide: crisp bite/texture audio, clean location cards, real local interactions, and zero tourist-brochure clichés.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 480,
        "ideal": 840,
        "max": 1320
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Chaptered stops keep viewers hopping forward; clean pacing prevents mid-trip fatigue."
    },
    "effort": "handheld",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 3.3,
      "cuts_per_min": 18,
      "max_static_shot_sec": 6.5,
      "silence_trim_ms": 320,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 500,
      "primary_transition": "whip/sound-bridge or clean stop-card",
      "rhythm_note": "Every stop gets a tight 3-part loop: Arrival/Vibe (8s) -> Craft/Order (12s) -> First Bite & Honest Verdict (20s)."
    },
    "shot_recipe": {
      "a_roll_pct": 38,
      "b_roll_pct": 52,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        1.8,
        3.8
      ],
      "lens_feel": "24mm street environment + 50mm/macro food close-up",
      "camera_movement": "Slow smooth walk-ins, overhead plating shots, tight 45-degree steam/pour inserts",
      "framing_notes": "Always shoot the storefront sign BEFORE walking in, and shoot food tight enough to fill 70% of frame."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -9,
      "sfx_density": "sparse",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Boost sizzling, crunching, and street ambience subtly (+3 dB) during food B-roll; match regional acoustic music texture without stereotypes."
    },
    "visual_rules": {
      "color_grade": "Rich natural food color (clean whites, warm appetizing golds/reds, never green-tinted skin)",
      "caption_enabled": false,
      "caption_style": "Clean place-name + price + neighborhood lower-thirds",
      "caption_placement": "Lower-left clean pill + optional mini route map",
      "max_words_per_line": 6,
      "chapter_cards": "Yes: Stop # / Place Name / Price tag slate"
    },
    "beats": [
      {
        "id": "destination-hook",
        "label": "Sensory Tease & Mission",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Show the best 3 bites/views up front and state the concrete route or budget.",
        "camera": "Macro food/street sizzle montage -> direct mission line",
        "cut_rule": "1.5s teaser bites into clean A-roll statement",
        "audio_cue": "Street/sizzle SFX punch -> groove enters",
        "ai_instruction": "Extract top 4 macro food/scenery clips and place before the mission A-roll."
      },
      {
        "id": "stop-one",
        "label": "Stop 1 (Establish & Taste)",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 35,
        "goal": "Set the bar quickly with a recognizable classic or morning spot.",
        "camera": "Signage -> kitchen/prep -> bite close-up -> verdict A-roll",
        "cut_rule": "3.0s ASL; overlay clean Stop #1 + price card",
        "audio_cue": "Keep sizzle/crunch Foley crisp over music at -20 dB",
        "ai_instruction": "Enforce Storefront -> Prep -> Macro Dish -> Verdict ordering per stop."
      },
      {
        "id": "stop-two-local",
        "label": "Deep Cut / Local Detour",
        "color_role": "broll",
        "pct_start": 35,
        "pct_end": 65,
        "goal": "Deliver the unexpected neighborhood find or vendor conversation.",
        "camera": "Candid counter interaction + transit textures",
        "cut_rule": "500ms L-cuts carrying vendor/ambient voices into transit",
        "audio_cue": "Fresh music cue; subtitle foreign/quiet vendor dialogue cleanly",
        "ai_instruction": "Transcribe and subtitle non-English or soft-spoken vendor lines cleanly."
      },
      {
        "id": "surprise-turn",
        "label": "The Miss or Hidden Gem",
        "color_role": "turn",
        "pct_start": 65,
        "pct_end": 84,
        "goal": "Give an honest critique (either overrated line or surprise #1 winner).",
        "camera": "Unfiltered reaction + close-up proof of why",
        "cut_rule": "Hold reaction A-roll 4s cleanly so trust feels real",
        "audio_cue": "Pull music down to -24 dB or mute during honest verdict",
        "ai_instruction": "Keep honest critique un-cut and clear; highlight pros/cons visually."
      },
      {
        "id": "ranking-wrap",
        "label": "Best-of Recap & Route",
        "color_role": "payoff",
        "pct_start": 84,
        "pct_end": 100,
        "goal": "Rank the day's stops clearly so viewers leave with an actionable list.",
        "camera": "Golden-hour scenic wide + 1.5s flashback clips per stop",
        "cut_rule": "Fast 1.5s flashback montage for rankings -> 10s final sign-off",
        "audio_cue": "Warm outro music resolution",
        "ai_instruction": "Auto-build Top 3 / Recap card using flashback clips from Stops 1–3."
      }
    ],
    "ai_editability": {
      "score": 8,
      "tier": "high",
      "automated_pct": 78,
      "ai_handles": [
        "Clustering GPS/EXIF footage into separate Stops automatically",
        "Ordering each stop into Exterior -> Prep -> Food Macro -> Reaction",
        "Generating Stop Title, Neighborhood, and Price lower-third cards",
        "Building the final Best-of Recap montage from each stop's best 2s shot"
      ],
      "human_handles": [
        "Verifying exact spot spelling, prices, and map pins",
        "Balancing food skin/white color under mixed neon/restaurant lighting"
      ],
      "recommended_stack": [
        "EXIF GPS + Vision",
        "WhisperX",
        "HyperFrames",
        "FFmpeg"
      ],
      "ffmpeg_hint": "Scene/GPS clustering -> standardized lower-thirds -> loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Cluster by GPS & Timestamp",
        "owner": "AI",
        "tool": "EXIF + Vision",
        "instruction": "Group clips into Stop 1, Stop 2, Stop 3, and Transit scenes."
      },
      {
        "step": 2,
        "title": "Sequence Each Stop Loop",
        "owner": "AI",
        "tool": "Vision Classifier",
        "instruction": "Order each stop: Storefront -> Cooking/Environment -> Macro Dish -> Bite & Verdict."
      },
      {
        "step": 3,
        "title": "Generate Location & Price Cards",
        "owner": "AI",
        "tool": "HyperFrames / ASS",
        "instruction": "Attach clean Stop badges and subtitles for any quiet vendor dialogue."
      },
      {
        "step": 4,
        "title": "Build Finale Recap",
        "owner": "AI",
        "tool": "Clip Selector",
        "instruction": "Pull top 1.5s macro dish clip from each stop for the closing ranking."
      },
      {
        "step": 5,
        "title": "Fact & Color Check",
        "owner": "Human",
        "tool": "Resolve",
        "instruction": "Verify restaurant names/prices and fix warm/green restaurant cast on food."
      }
    ],
    "preshoot_checklist": [
      "Always film 3s of the storefront sign or street corner before walking inside",
      "Hold the camera steady for 4s right over the dish BEFORE taking the first bite",
      "Film the chef/barista/street motion so the stop feels alive",
      "Describe the specific flavor/texture/price clearly (don't just say 'so good')",
      "Keep location/receipt notes in your phone so lower-thirds are 100% accurate"
    ],
    "avoid": [
      "Eating messy close-ups straight into a wide lens with loud chewing noises",
      "Every dish described with the exact same '10 out of 10, insane' phrase",
      "Forgetting to put place names/prices on screen",
      "Long unedited Uber/walking clips with nothing happening"
    ],
    "hooks": [
      {
        "visual": "4K macro cheese pull / wok flames -> cut to bustling alley",
        "spoken": "Everyone lines up two hours at the tourist spot: the real best bite is around this corner."
      },
      {
        "visual": "3 rapid 1.2s street food close-ups -> holding cash in hand",
        "spoken": "Can you eat like a local in [City] for under $25 total? Let's test five spots."
      },
      {
        "visual": "Storefront neon in rain -> plate sliding onto table",
        "spoken": "This tiny 8-seat shop has only one thing on the menu."
      }
    ],
    "music_brief": {
      "bpm_range": "88–112 BPM",
      "genres": [
        "Global acoustic groove",
        "Warm jazz-hop",
        "Upbeat indie percussion"
      ],
      "search_keywords": [
        "warm street market acoustic",
        "jazzy travel groove",
        "chill culinary instrumental"
      ],
      "sfx_kit": [
        "Boosted natural wok sizzle/crunch",
        "Subtle map pin pop on stop transitions"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Phone 1x/2x for macro food shots + small magnetic pocket tripod + compact directional mic",
      "pro_setup": "24-70mm f/2.8 (wide street to tight dish) + compact shotgun mic + pocket RGB light for dark restaurants",
      "mic_rule": "Shotgun mic pointed at food/vendor captures both sizzling Foley and vendor voices cleanly",
      "lighting_rule": "Sit near restaurant window or patio light so food looks appetizing without harsh flash",
      "shutter_rule": "1/50s at 24fps (or 1/100s at 24fps if shooting brief 60fps slow-mo pours)"
    },
    "packaging": {
      "title_formula": "Eating Everything at [Specific Neighborhood/Market] ($X Budget / Top 5 Spots)",
      "thumbnail_formula": "Mouthwatering hero food close-up filling 65% of frame + small clean location badge",
      "first_5s_match": "Show the exact hero dish sizzling or plated inside the first 4 seconds."
    },
    "era": "2013-2016-daily",
    "creators": {
      "primary": "Mark Wiens",
      "also_like": [
        "Best Ever Food Review",
        "Strictly Dumpling"
      ],
      "role": "Travel & Food Vlogger",
      "youtube_url": "https://www.youtube.com/@MarkWiens",
      "why_famous": "Built the most bingeable repeatable street-food loop: storefront, prep, macro sizzle, honest verdict.",
      "signature_moves": [
        "Storefront -> Prep -> Bite",
        "Boosted sizzle/crunch Foley",
        "Spot + Price lower-thirds",
        "Top-3 flashback finale"
      ]
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Mark Wiens",
        "handle": "@migrationology",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "0W9V5TTplDw",
      "title": "Best STREET FOOD in Mauritius!",
      "channel": "Mark Wiens",
      "url": "https://www.youtube.com/watch?v=0W9V5TTplDw",
      "thumbnail_url": "https://i.ytimg.com/vi/0W9V5TTplDw/maxresdefault.jpg",
      "highlight_start_sec": 10,
      "study_note": "Storefront, prep, macro sizzle, and honest first-bite loop."
    },
    "color_palette": [
      {
        "name": "Char Grill",
        "role": "shadows",
        "hex": "#1A1410"
      },
      {
        "name": "Spice Warm",
        "role": "midtones",
        "hex": "#A66334"
      },
      {
        "name": "Steam White",
        "role": "highlights",
        "hex": "#F9F4EA"
      },
      {
        "name": "Chili Red",
        "role": "accent",
        "hex": "#EF4444"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Vivid Food",
      "temp_shift": "+250K",
      "contrast": "+14",
      "saturation": "+18",
      "grain_pct": 0,
      "reference_lut": "Warm Culinary Crisp"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#14100C",
      "safe_zone_bottom_pct": 14,
      "position": "lower-left",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 6 words/line. Trim silences over 320ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 3.3s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-09.fcpxml for beat markers. Apply Warm Culinary Crisp (+250K, contrast +14).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-10",
    "slug": "walk-and-talk",
    "name": "Walk-and-Talk / Car Confessional",
    "family": "raw-conversational",
    "tagline": "Zero-friction direct-to-lens thoughts recorded on a walk or drive with light visual breathing room.",
    "best_for": [
      "High-frequency creators shipping 2–5x/week with zero production crew",
      "Unfiltered mindset shifts, founder lessons, and timely reactions",
      "Building deep parasocial trust through raw conversational cadence"
    ],
    "reference_feel": "Intimate phone-in-hand monologue: moving background keeps the eye engaged while tight silence cuts make speech effortless.",
    "format": {
      "aspect": "both",
      "resolution": "1920x1080",
      "fps": 30,
      "runtime_sec": {
        "min": 180,
        "ideal": 360,
        "max": 600
      },
      "platforms": [
        "YouTube",
        "X",
        "IG Reels"
      ],
      "retention_curve": "Driven 90% by vocal conviction and idea sharpness; visual background movement prevents static fatigue."
    },
    "effort": "solo-phone",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 4.5,
      "cuts_per_min": 13,
      "max_static_shot_sec": 9,
      "silence_trim_ms": 280,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 0,
      "primary_transition": "clean jump cut with subtle 106% micro-scale alternation",
      "rhythm_note": "Alternate 100% and 107% scale on jump cuts so edits feel intentional instead of glitchy; insert 1 short POV cutaway every 45s."
    },
    "shot_recipe": {
      "a_roll_pct": 82,
      "b_roll_pct": 15,
      "screen_or_graphic_pct": 3,
      "b_roll_hold_sec": [
        2,
        3.5
      ],
      "lens_feel": "24mm–26mm front/back phone camera at arm's length or car dash mount",
      "camera_movement": "Natural walking sway or steady car dash movement",
      "framing_notes": "Eye-line slightly above center; avoid shooting straight up nostrils from low dash mount; clean sky/tree movement behind head."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -25,
      "music_bed_db_solo": -18,
      "sfx_density": "none",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Voice clarity is everything: run wind/road-noise isolation without turning voice robotic; keep music barely audible or zero."
    },
    "visual_rules": {
      "color_grade": "Natural auto-balanced skin; slight contrast boost so flat phone log/SDR pops",
      "caption_enabled": true,
      "caption_style": "Clean 1-line minimalist subtitle or subtle key-phrase emphasis only",
      "caption_placement": "Lower center safe zone",
      "max_words_per_line": 7,
      "chapter_cards": "Optional single thesis title in first 5s"
    },
    "beats": [
      {
        "id": "direct-thesis",
        "label": "No-Fluff Opening Line",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "Drop straight into the hot take, confession, or observation on frame 1.",
        "camera": "Arm's-length walking eye-line",
        "cut_rule": "Cut any breathing/camera-adjusting first 3 seconds; start mid-conviction",
        "audio_cue": "Crisp isolated vocal",
        "ai_instruction": "Trim opening throat clears/camera taps; start on the sharpest provocative sentence."
      },
      {
        "id": "personal-story",
        "label": "What Triggered This",
        "color_role": "setup",
        "pct_start": 12,
        "pct_end": 38,
        "goal": "Anchor the idea in a specific thing that just happened today.",
        "camera": "Walking A-roll + 1 quick flip-camera POV shot of the street/coffee/desk",
        "cut_rule": "4.5s ASL; alternate 100%/107% digital crop on jump cuts",
        "audio_cue": "Optional ultra-subtle bed at -25 dB",
        "ai_instruction": "Strip >280ms silences and retakes; apply alternating 1.00/1.07 scale on adjacent cuts."
      },
      {
        "id": "unpacked-truth",
        "label": "The Core Shift",
        "color_role": "aroll",
        "pct_start": 38,
        "pct_end": 78,
        "goal": "Walk through 2–3 clear angles on the idea without rambling.",
        "camera": "Continuing walk / car turn light shift + 2 brief POV cutaways",
        "cut_rule": "Insert 2.5s flip-cam or walking-feet B-roll every ~45s to reset eye fatigue",
        "audio_cue": "Clean denoised dialogue",
        "ai_instruction": "Remove repetitive phrasing via LLM transcript cleanup while keeping natural cadence."
      },
      {
        "id": "actionable-close",
        "label": "One Clear Takeaway",
        "color_role": "payoff",
        "pct_start": 78,
        "pct_end": 100,
        "goal": "Land the final thought cleanly and end before repeating yourself.",
        "camera": "Steady stop-walking eye-line frame",
        "cut_rule": "Hold final sentence cleanly 1.5s, hard cut out",
        "audio_cue": "Pure vocal finish",
        "ai_instruction": "Detect when speaker starts summarizing twice; cut right after the strongest closing line."
      }
    ],
    "ai_editability": {
      "score": 10,
      "tier": "high",
      "automated_pct": 95,
      "ai_handles": [
        "100% automated transcript-based jump cutting (removing pauses >280ms, stumbles, retakes)",
        "AI voice isolation / wind & road noise cleanup",
        "Alternating 100%/107% micro-crops so jump cuts feel smooth",
        "Auto-inserting 2–3 POV B-roll cutaways from phone roll",
        "Clean subtitle generation and -14 LUFS leveling"
      ],
      "human_handles": [
        "Quick 60s final watch to verify no valuable nuance got trimmed"
      ],
      "recommended_stack": [
        "WhisperX",
        "Voice Isolation (RNNoise/Adobe/Descript)",
        "FFmpeg",
        "Agentic Cuts"
      ],
      "ffmpeg_hint": "afftdn/arnndn denoise -> silenceremove=0.28s -> alternating scale=1.07 crop -> loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Isolate & Denoise Vocal",
        "owner": "AI",
        "tool": "RNNoise / Voice Isolate",
        "instruction": "Remove wind, traffic, and car AC rumble while keeping natural vocal warmth."
      },
      {
        "step": 2,
        "title": "Transcript Jump-Cut Pass",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Delete false starts, um/uh fillers, and silences >280ms."
      },
      {
        "step": 3,
        "title": "Smooth Jump Cuts & POV Relief",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Apply alternating 107% micro-punch on cuts and insert 2–3 short flip-cam B-roll clips."
      },
      {
        "step": 4,
        "title": "Title Card & Level Audio",
        "owner": "AI",
        "tool": "FFmpeg / ASS",
        "instruction": "Add clean 4s opening thesis title and normalize to -14 LUFS."
      },
      {
        "step": 5,
        "title": "60-Second Gut Check",
        "owner": "Human",
        "tool": "Preview",
        "instruction": "Confirm the ending stops cleanly on the punchline."
      }
    ],
    "preshoot_checklist": [
      "Clip a $20 wireless lav mic to your collar: turns windy walks into studio audio",
      "Walk facing soft shade or indirect light (never harsh sun squinting or backlit silhouette)",
      "Flip the camera for 5 seconds twice during the walk to give AI easy visual relief clips",
      "Start speaking with conviction immediately: skip 'so yeah, today I wanted to talk about'",
      "Stop talking 2 seconds before hitting stop recording"
    ],
    "avoid": [
      "Unfiltered car AC blasting or wind clipping the iPhone mic",
      "Repeating the exact same point three different ways at the end",
      "Backlit dashboard shot where your face is completely black",
      "Over-editing with explosion SFX and flashing MrBeast captions"
    ],
    "hooks": [
      {
        "visual": "Walking briskly outdoors, eye-line locked on lens",
        "spoken": "Most people quit right before the boring part starts working: here is why."
      },
      {
        "visual": "Car dash parked or slow cruise, direct serious look",
        "spoken": "I almost didn't post this today, because it's uncomfortable to admit."
      },
      {
        "visual": "Mid-stride turn toward camera on quiet street",
        "spoken": "Stop building features nobody asked for. Let me show you what just happened."
      }
    ],
    "music_brief": {
      "bpm_range": "0–85 BPM (mostly silent)",
      "genres": [
        "Voice-only (preferred)",
        "Ultra-subtle warm pad at -25 dB"
      ],
      "search_keywords": [
        "barely audible ambient pad",
        "minimalist chill drone"
      ],
      "sfx_kit": [
        "None: zero SFX"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Front or 1x rear phone camera handheld at chest/eye height + $20 wireless lav mic",
      "pro_setup": "Compact wide vlog cam (ZV-1/Osmo Pocket 3) + wireless clip lav",
      "mic_rule": "Wireless lav with deadcat windscreen is mandatory outdoors",
      "lighting_rule": "Walk facing open shade or overcast sky; avoid harsh dappled tree shadows on face",
      "shutter_rule": "Auto-shutter or 1/60s at 30fps with active stabilization on"
    },
    "packaging": {
      "title_formula": "The Honest Truth About [Specific Topic] (Walk & Talk)",
      "thumbnail_formula": "Candid unposed walking/car frame + 3–4 word bold emotional quote",
      "first_5s_match": "Deliver the exact core thesis line in the very first 4 seconds with zero intro."
    },
    "era": "2021-2025-anti-vlog-retention",
    "creators": {
      "primary": "Alex Hormozi",
      "also_like": [
        "Raw Founder Walks"
      ],
      "role": "Conviction Walk-and-Talk",
      "youtube_url": "https://www.youtube.com/@AlexHormozi",
      "why_famous": "Stripped away flashy production to prove sharp ideas + clean voice + direct eye contact drive massive trust.",
      "signature_moves": [
        "Zero-fluff frame-1 claim",
        "Alternating 100/107% crops",
        "Wind-isolated lav audio",
        "Sharp single takeaway"
      ]
    },
    "platform_tags": [
      "YouTube",
      "Reels",
      "TikTok"
    ],
    "reel_creators": [
      {
        "name": "Alex Hormozi",
        "handle": "@hormozi",
        "platform": "Instagram"
      },
      {
        "name": "Caleb Ralston",
        "handle": "@calebralston",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "OHu1FY1R-x0",
      "title": "It took me 37 years to realize what I'll tell you in 18 minutes.",
      "channel": "Alex Hormozi",
      "url": "https://www.youtube.com/watch?v=OHu1FY1R-x0",
      "thumbnail_url": "https://i.ytimg.com/vi/OHu1FY1R-x0/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Direct eye contact, strict silence cuts, and crisp vocal isolation."
    },
    "color_palette": [
      {
        "name": "Matte Black",
        "role": "shadows",
        "hex": "#0C0C0E"
      },
      {
        "name": "Neutral Grey",
        "role": "midtones",
        "hex": "#5A5A60"
      },
      {
        "name": "Crisp White",
        "role": "highlights",
        "hex": "#FFFFFF"
      },
      {
        "name": "Punch Lime",
        "role": "accent",
        "hex": "#C8F169"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 High Contrast",
      "temp_shift": "0K",
      "contrast": "+15",
      "saturation": "+2",
      "grain_pct": 0,
      "reference_lut": "Direct Authority Clean"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#000000",
      "safe_zone_bottom_pct": 24,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set both 30fps. Auto-captions 7 words/line. Trim silences over 280ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 4.5s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-10.fcpxml for beat markers. Apply Direct Authority Clean (0K, contrast +15).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-11",
    "slug": "sit-down-diary",
    "name": "Sit-Down Diary + Cutaway B-Roll",
    "family": "raw-conversational",
    "tagline": "Grounded desk/couch honesty anchored by 30% visual cutaways, screenshots, and life clips.",
    "best_for": [
      "Monthly recaps, life updates, deep reflections, and candid lessons",
      "Creators who film 10–15 minutes at home and patch in phone B-roll",
      "Building loyal long-form community connection"
    ],
    "reference_feel": "Trusted late-night studio chat: clean warm key light, calm conversational rhythm, and phone-roll cutaways illustrating every story.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 420,
        "ideal": 660,
        "max": 1080
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Steady conversational arc; visual cutaways every 20–30s prevent visual stagnation."
    },
    "effort": "solo-phone",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 4.8,
      "cuts_per_min": 13,
      "max_static_shot_sec": 12,
      "silence_trim_ms": 400,
      "filler_word_removal": "light",
      "j_l_cut_offset_ms": 450,
      "primary_transition": "cutaway B-roll bridge across A-roll jump cuts",
      "rhythm_note": "Use phone-roll B-roll and screenshots specifically to hide A-roll jump cuts whenever topics shift."
    },
    "shot_recipe": {
      "a_roll_pct": 68,
      "b_roll_pct": 22,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        2.5,
        5
      ],
      "lens_feel": "35mm–50mm clean room depth",
      "camera_movement": "Locked main camera + optional 4K 115% digital punch-in for emphasis",
      "framing_notes": "Warm lamp in background, clean eye-line, uncluttered foreground."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -23,
      "music_bed_db_solo": -15,
      "sfx_density": "none",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Podcast-grade warm vocal EQ (+2 dB presence, gentle low cut at 85Hz); ultra-soft ambient/lo-fi bed at -23 dB or silent."
    },
    "visual_rules": {
      "color_grade": "Warm cozy indoor grade with natural skin tones",
      "caption_enabled": false,
      "caption_style": "Chapter title cards + occasional clean tweet/text/photo overlays",
      "caption_placement": "Center/side clean card overlays for receipts & photos",
      "max_words_per_line": 6,
      "chapter_cards": "Yes: soft serif topic headings at major shifts"
    },
    "beats": [
      {
        "id": "open-confession",
        "label": "Honest Opener",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "State the real situation or turning point honestly without theatrics.",
        "camera": "Clean medium A-roll + 1 illustrative photo/clip",
        "cut_rule": "Start at first meaningful sentence; remove warm-up chatter",
        "audio_cue": "Warm clean mic vocal",
        "ai_instruction": "Skip throat clearing; start on the most honest emotional statement."
      },
      {
        "id": "story-chapters",
        "label": "2–3 Diary Chapters",
        "color_role": "aroll",
        "pct_start": 12,
        "pct_end": 78,
        "goal": "Walk through each topic/update with visual receipts and phone clips.",
        "camera": "A-roll + 115% emphasis punch-ins + 22% camera-roll B-roll",
        "cut_rule": "Cover every topic shift with a 3s cutaway or soft chapter card",
        "audio_cue": "Soft instrumental enters gently on chapter 1 at -23 dB",
        "ai_instruction": "Segment transcript into 3 chapters; insert matching camera-roll clips over A-roll edits."
      },
      {
        "id": "closing-perspective",
        "label": "What I'm Carrying Forward",
        "color_role": "payoff",
        "pct_start": 78,
        "pct_end": 100,
        "goal": "Share the quiet lesson and preview what comes next.",
        "camera": "Hold tight 115% framing on final 20 seconds",
        "cut_rule": "Leave natural pauses up to 700ms on emotional beats",
        "audio_cue": "Gentle music rise to -15 dB as final shot fades",
        "ai_instruction": "Preserve natural emotional cadence in closing minute; add clean end screen space."
      }
    ],
    "ai_editability": {
      "score": 9,
      "tier": "high",
      "automated_pct": 90,
      "ai_handles": [
        "Trimming silences >400ms and cleaning A-roll retakes automatically",
        "Auto-detecting topic boundaries and generating chapter cards",
        "Matching spoken nouns/events to camera-roll photos, screenshots, and clips",
        "Applying 4K->1080p 115% digital punch-ins on emotional lines",
        "Podcast-grade voice EQ + -14 LUFS mastering"
      ],
      "human_handles": [
        "Swapping out any overly personal photo/screenshot AI selected",
        "Final tone check on emotional pauses"
      ],
      "recommended_stack": [
        "WhisperX",
        "Photo/Clip Semantic Matcher",
        "FFmpeg",
        "Descript"
      ],
      "ffmpeg_hint": "highpass=f=85 + equalizer + silenceremove=0.40s + 1.15x punch-in crops + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Clean Spoken A-Roll",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Remove retakes and >400ms dead air while preserving natural light fillers."
      },
      {
        "step": 2,
        "title": "Detect 3 Topic Chapters",
        "owner": "AI",
        "tool": "LLM",
        "instruction": "Label topic shifts and generate minimal chapter slates."
      },
      {
        "step": 3,
        "title": "Match Camera-Roll Cutaways",
        "owner": "AI",
        "tool": "Vision + Filename/Date",
        "instruction": "Place 2.5–5s photos, screenshots, or clips over A-roll cut points."
      },
      {
        "step": 4,
        "title": "Apply 115% Punch-Ins & Vocal EQ",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Zoom 115% on key takeaways and level voice to -14 LUFS."
      },
      {
        "step": 5,
        "title": "Privacy & Tone Review",
        "owner": "Human",
        "tool": "Quick Scrub",
        "instruction": "Verify personal screenshots/texts are safe to publish."
      }
    ],
    "preshoot_checklist": [
      "Shoot in 4K so AI can punch in 115% cleanly with zero pixelation",
      "Drop 10–15 relevant photos, screenshots, and short clips into one folder for AI cutaways",
      "Turn off fans/AC and put mic 6–10 inches from mouth",
      "Pause 1 second between distinct stories so AI splits chapters naturally"
    ],
    "avoid": [
      "45 seconds straight of un-cut static desk talking without a single visual cutaway or zoom",
      "Over-aggressive 150ms silence cutting that destroys emotional gravity",
      "Tiny unreadable screenshots flashed for 0.8 seconds"
    ],
    "hooks": [
      {
        "visual": "Clean warm desk lamp -> candid sigh -> direct eye-contact",
        "spoken": "The last three months looked huge from the outside, and pretty messy behind the scenes."
      },
      {
        "visual": "Holding printed notes/journal -> cut to phone screenshot",
        "spoken": "Here are the three honest lessons I'm keeping from this entire year."
      },
      {
        "visual": "Sitting down into frame -> framing settles cleanly",
        "spoken": "I'm pivoting away from the thing we spent six months building."
      }
    ],
    "music_brief": {
      "bpm_range": "70–88 BPM",
      "genres": [
        "Warm minimal piano",
        "Subtle tape ambient",
        "Soft Rhodes"
      ],
      "search_keywords": [
        "reflective late night rhodes",
        "minimal warm piano pad"
      ],
      "sfx_kit": [
        "None: soft natural breath only"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Rear 1x 4K24 camera on tripod (better dynamic range than front selfie) + USB/lav mic",
      "pro_setup": "35mm or 50mm f/1.8 in 4K24 (allows crisp 115% digital punch-ins on 1080p timeline) + podcast mic",
      "mic_rule": "Cardioid dynamic or shotgun 8–12 inches off-frame above mouth for rich studio warmth",
      "lighting_rule": "Soft diffused window or 1 softbox at 45° + warm practical lamp in background",
      "shutter_rule": "1/50s at 24fps"
    },
    "packaging": {
      "title_formula": "An Honest Update: [Real Turning Point / What Changed]",
      "thumbnail_formula": "Calm warm eye-contact portrait + 2–3 word honest understated phrase",
      "first_5s_match": "Start directly on the honest turning point: zero warm-up rambling."
    },
    "era": "2005-2012-bedroom",
    "creators": {
      "primary": "Nathaniel Drew",
      "also_like": [
        "Early Bedroom Essayists"
      ],
      "role": "Sit-Down Diary Creator",
      "youtube_url": "https://www.youtube.com/@nathanieldrew",
      "why_famous": "Combined classic intimate bedroom honesty with warm studio lighting and curated camera-roll cutaways.",
      "signature_moves": [
        "4K 115% emphasis zooms",
        "Phone-roll photo receipts",
        "Warm tungsten backdrop",
        "Chaptered heart-to-heart"
      ]
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Nathaniel Drew",
        "handle": "@nathanieldrew_",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "bkABj1AwxrI",
      "title": "Why You're Not Thinking Clearly",
      "channel": "Nathaniel Drew",
      "url": "https://www.youtube.com/watch?v=bkABj1AwxrI",
      "thumbnail_url": "https://i.ytimg.com/vi/bkABj1AwxrI/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Thoughtful sit-down diary cut against textured everyday B-roll."
    },
    "color_palette": [
      {
        "name": "Warm Ink",
        "role": "shadows",
        "hex": "#1B1917"
      },
      {
        "name": "Clay Slate",
        "role": "midtones",
        "hex": "#766F66"
      },
      {
        "name": "Window Soft",
        "role": "highlights",
        "hex": "#F2EFE8"
      },
      {
        "name": "Cobalt Note",
        "role": "accent",
        "hex": "#60A5FA"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Soft Film",
      "temp_shift": "+200K",
      "contrast": "+10",
      "saturation": "-6",
      "grain_pct": 9,
      "reference_lut": "Warm Essayist Film"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 500,
      "text_color": "#F3F3F1",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 12,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 6 words/line. Trim silences over 400ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 4.8s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-11.fcpxml for beat markers. Apply Warm Essayist Film (+200K, contrast +10).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-12",
    "slug": "uncut-lofi-camcorder",
    "name": "Uncut Lo-Fi / Handheld Camcorder",
    "family": "raw-conversational",
    "tagline": "Nostalgic tape/digicam texture, minimal cuts, raw group audio, and zero corporate polish.",
    "best_for": [
      "Late-night hangs, skate/creative crew memories, tours, and nostalgia diaries",
      "Brands/creators leaning into anti-polished Gen-Z / archival authenticity",
      "Capturing pure vibe where over-editing would kill the charm"
    ],
    "reference_feel": "MiniDV / early-2000s camcorder tape: optical zoom snaps, wind-in-the-mic honesty, imperfect framing, and zero background music.",
    "format": {
      "aspect": "both",
      "resolution": "1440x1080",
      "fps": 30,
      "runtime_sec": {
        "min": 180,
        "ideal": 420,
        "max": 900
      },
      "platforms": [
        "YouTube",
        "IG Reels",
        "TikTok"
      ],
      "retention_curve": "Cult-like organic completion from viewers drawn to raw unscripted reality."
    },
    "effort": "handheld",
    "pacing": "slow",
    "cut_rules": {
      "avg_shot_length_sec": 8.5,
      "cuts_per_min": 7,
      "max_static_shot_sec": 18,
      "silence_trim_ms": 2500,
      "filler_word_removal": "keep",
      "j_l_cut_offset_ms": 0,
      "primary_transition": "hard tape cut (no smooth fades or whooshes)",
      "rhythm_note": "Do NOT cut mid-conversation; let awkward laughs, camera zooms, and ambient silences play naturally."
    },
    "shot_recipe": {
      "a_roll_pct": 70,
      "b_roll_pct": 28,
      "screen_or_graphic_pct": 2,
      "b_roll_hold_sec": [
        4,
        12
      ],
      "lens_feel": "Digicam / CCD zoom lens or 4:3 cropped phone look",
      "camera_movement": "Natural shaky handheld, optical snap-zooms onto faces/objects",
      "framing_notes": "4:3 aspect option (1440x1080) or authentic date-stamp corner; embrace imperfections."
    },
    "audio_rules": {
      "target_lufs": -15,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -99,
      "music_bed_db_solo": -12,
      "sfx_density": "none",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Zero corporate background music under talking. Keep raw room audio, car stereo bleed, and natural camera handling sounds; limit only harsh clipping."
    },
    "visual_rules": {
      "color_grade": "Slight halation/grain, soft highlights, optional vintage CCD warmth or cool flash look",
      "caption_enabled": false,
      "caption_style": "Monospace camcorder REC / date-stamp in corner only",
      "caption_placement": "Lower-right or top-left corner VCR stamp",
      "max_words_per_line": 3,
      "chapter_cards": "Simple black slate with date or tape number"
    },
    "beats": [
      {
        "id": "tape-start",
        "label": "Cold Tape Start",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "Drop straight into a real unscripted moment as the camera clicks on.",
        "camera": "Handheld optical zoom settling onto scene",
        "cut_rule": "Keep the first 10–20s raw; only trim pocket-shots",
        "audio_cue": "Raw mic + ambient room sound",
        "ai_instruction": "Trim only accidental lens-cap/pocket clips; keep raw opening laugh or comment intact."
      },
      {
        "id": "scene-blocks",
        "label": "Chronological Tape Scenes",
        "color_role": "aroll",
        "pct_start": 12,
        "pct_end": 85,
        "goal": "String together 4–6 chronological slices of life with zero narration.",
        "camera": "Long continuous handheld takes",
        "cut_rule": "8–15s clips; only remove completely dead boring stretches >3s",
        "audio_cue": "Natural room audio only; add music only on silent scenic drive",
        "ai_instruction": "Select best 30–60s continuous scene blocks by speech/visual interest rather than chopping every breath."
      },
      {
        "id": "tape-end",
        "label": "Late-Night Sign-Off",
        "color_role": "payoff",
        "pct_start": 85,
        "pct_end": 100,
        "goal": "Close on an unforced late-night or wrap-up moment.",
        "camera": "Dim street/car/kitchen shot",
        "cut_rule": "Cut cleanly on natural conversation end or camera power-off",
        "audio_cue": "Ambient tail -> sharp cut to black",
        "ai_instruction": "Keep final scene un-rushed; stamp date on final card if desired."
      }
    ],
    "ai_editability": {
      "score": 8,
      "tier": "high",
      "automated_pct": 82,
      "ai_handles": [
        "Culling pocket footage, blurry floor shots, and dead silent minutes",
        "Chronological tape assembly preserving 8–20s natural takes",
        "Optional subtle grain/4:3/date-stamp overlay from EXIF date",
        "Peak limiting so loud room laughs don't clip"
      ],
      "human_handles": [
        "Picking which raw imperfect moments carry real charm vs. boring dead time"
      ],
      "recommended_stack": [
        "Vision Trash Culler",
        "EXIF Stamp",
        "FFmpeg"
      ],
      "ffmpeg_hint": "crop=ih*4/3:ih + noise/halation LUT + drawtext date stamp + alimiter + loudnorm=-15 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Cull Trash & Pocket Clips",
        "owner": "AI",
        "tool": "Vision Filter",
        "instruction": "Flag lens-blocked, floor-pointing, and completely silent static clips for removal."
      },
      {
        "step": 2,
        "title": "Select Scene Highlights",
        "owner": "AI",
        "tool": "WhisperX + Energy",
        "instruction": "Keep full 10–30s conversational takes intact without chopping pauses."
      },
      {
        "step": 3,
        "title": "Optional 4:3 + Date Stamp",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Apply optional 4:3 crop, subtle grain, and EXIF date stamp."
      },
      {
        "step": 4,
        "title": "Protect Peaks & Level",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Apply soft limiter at -1 dB TP and normalize overall output to -15 LUFS."
      },
      {
        "step": 5,
        "title": "Vibe Check",
        "owner": "Human",
        "tool": "Playthrough",
        "instruction": "Make sure nothing feels artificially paced or over-trimmed."
      }
    ],
    "preshoot_checklist": [
      "Let the camera roll 5 seconds longer than feels comfortable on good moments",
      "Use real optical zoom or physical movement instead of fake digital zoom in post",
      "Don't talk 'like a YouTuber': talk to the people with you",
      "Keep camera level on actual human moments rather than endless shoe shots"
    ],
    "avoid": [
      "Chopping every 1.5s like a MrBeast short: kills the lo-fi authenticity",
      "Adding stock 'VHS glitch' transitions on every single cut",
      "Slapping upbeat corporate royalty-free ukulele music over raw room footage"
    ],
    "hooks": [
      {
        "visual": "Camcorder optical zoom snapping onto friend laughing in parking lot",
        "spoken": "(Raw room laugh or candid offhand remark as tape clicks on)"
      },
      {
        "visual": "4:3 night streetlamp grain -> quick pan to car interior",
        "spoken": "Wait: are you actually filming right now?"
      },
      {
        "visual": "Handheld shoe-to-face tilt inside messy studio",
        "spoken": "(Ambient stereo bleed + unscripted slice-of-life opener)"
      }
    ],
    "music_brief": {
      "bpm_range": "N/A (No music under dialogue)",
      "genres": [
        "Diegetic room music / car stereo only",
        "Zero score"
      ],
      "search_keywords": [
        "no background music: raw room tone"
      ],
      "sfx_kit": [
        "None: natural camera zoom/handling sounds only"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Phone set to 4:3 or cropped 4:3 in post + subtle film grain + EXIF date stamp",
      "pro_setup": "2000s Sony MiniDV/CCD digicam or 24-70mm handheld with built-in stereo mic",
      "mic_rule": "Built-in camera stereo mic IS the aesthetic: never over-process into sterile podcast voice",
      "lighting_rule": "Embrace harsh flash, neon street light, and dim tungsten authenticity",
      "shutter_rule": "1/60s at 30fps"
    },
    "packaging": {
      "title_formula": "[Month / City] on tape (or '[Year] digicam memories')",
      "thumbnail_formula": "Raw unedited candid frame with flash/grain + optional clean date corner",
      "first_5s_match": "Immediate unscripted tape-on presence with raw room sound."
    },
    "era": "2005-2012-bedroom",
    "creators": {
      "primary": "Andrew Ahi",
      "also_like": [
        "MiniDV Tour Tapes",
        "Sony Handycam Creators"
      ],
      "role": "Lo-Fi Camcorder Vlogger",
      "youtube_url": "https://www.youtube.com/watch?v=nuUFbhMIy5s",
      "why_famous": "Captures nostalgic summer energy with raw camcorder optics, imperfect zooms, and candid room audio.",
      "signature_moves": [
        "Real optical zoom wobble",
        "Zero LUT polish",
        "Candid overlapping talk",
        "Authentic tape timestamps"
      ]
    },
    "platform_tags": [
      "YouTube",
      "Reels",
      "TikTok"
    ],
    "reel_creators": [
      {
        "name": "Andrew Ahi",
        "handle": "@andrewahi",
        "platform": "YouTube"
      }
    ],
    "reference_video": {
      "youtube_id": "nuUFbhMIy5s",
      "title": "I Filmed my ENTIRE SUMMER on a CAMCORDER",
      "channel": "Andrew Ahi",
      "url": "https://www.youtube.com/watch?v=nuUFbhMIy5s",
      "thumbnail_url": "https://i.ytimg.com/vi/nuUFbhMIy5s/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Honest MiniDV texture, imperfect exposure, and real tour-tape energy."
    },
    "color_palette": [
      {
        "name": "Tape Black",
        "role": "shadows",
        "hex": "#181715"
      },
      {
        "name": "CCD Greenish",
        "role": "midtones",
        "hex": "#5C6862"
      },
      {
        "name": "Blown Highlight",
        "role": "highlights",
        "hex": "#EDEBE3"
      },
      {
        "name": "Rec Red",
        "role": "accent",
        "hex": "#E05246"
      }
    ],
    "lut_recipe": {
      "camera_profile": "MiniDV / CCD Emulation",
      "temp_shift": "-150K",
      "contrast": "+6",
      "saturation": "+8",
      "grain_pct": 18,
      "reference_lut": "Sony Handycam 2002"
    },
    "caption_spec": {
      "font_family": "ui-monospace",
      "weight": 600,
      "text_color": "#F3F3F1",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 10,
      "position": "bottom-left",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set both 30fps. Auto-captions 3 words/line. Trim silences over 2500ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 8.5s and -15 LUFS.",
      "resolve": "Import /fcpxml/V-12.fcpxml for beat markers. Apply Sony Handycam 2002 (-150K, contrast +6).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -15"
    }
  },
  {
    "id": "V-13",
    "slug": "voiceover-micro-vlog",
    "name": "30–60s Voiceover Micro-Vlog",
    "family": "short-form-vertical",
    "tagline": "Tight 9:16 daily highlight reel driven by a crisp post-recorded voiceover and 1.6s clips.",
    "best_for": [
      "Daily Reels/Shorts/TikTok consistency without filming yourself talking in public",
      "Turning 10 random phone clips from your day into a polished story",
      "Creators maximizing completion rate (>90%) on vertical feeds"
    ],
    "reference_feel": "Snappy vertical mini-story: crisp narrative VO over bright moving lifestyle B-roll, clean centered captions, and a clean ending.",
    "format": {
      "aspect": "9:16",
      "resolution": "1080x1920",
      "fps": 30,
      "runtime_sec": {
        "min": 25,
        "ideal": 42,
        "max": 60
      },
      "platforms": [
        "IG Reels",
        "YouTube Shorts",
        "TikTok"
      ],
      "retention_curve": "Strong 3s visual+verbal hook followed by rapid 1.5s visual novelty keeping retention flat to 100%."
    },
    "effort": "solo-phone",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 1.6,
      "cuts_per_min": 38,
      "max_static_shot_sec": 2.8,
      "silence_trim_ms": 140,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 150,
      "primary_transition": "hard cut on voiceover phrase/beat",
      "rhythm_note": "Cut every 1.2–2.2 seconds; every single sentence of the VO must correspond to a fresh visual clip."
    },
    "shot_recipe": {
      "a_roll_pct": 10,
      "b_roll_pct": 85,
      "screen_or_graphic_pct": 5,
      "b_roll_hold_sec": [
        1.1,
        2.2
      ],
      "lens_feel": "Vertical 9:16 phone 1x + 0.5x mix",
      "camera_movement": "Gentle handheld movement, first-person POV, crisp action",
      "framing_notes": "Keep subject in middle 60% vertical safe zone (avoid top 15% status/UI and bottom 25% Reels description/buttons)."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -11,
      "sfx_density": "sparse",
      "room_tone_keep": false,
      "beat_sync": true,
      "sound_notes": "Record VO cleanly at home in a closet/desk mic; layer subtle ambient sound from clips at -26 dB so video doesn't feel muted."
    },
    "visual_rules": {
      "color_grade": "Bright, clean mobile contrast",
      "caption_enabled": true,
      "caption_style": "Clean 2–4 word white sans-serif with subtle dark pill or crisp outline",
      "caption_placement": "Center-lower safe zone (above Reels UI bottom 25%)",
      "max_words_per_line": 4,
      "chapter_cards": "None: 1 hook headline in first 3 seconds only"
    },
    "beats": [
      {
        "id": "hook-3s",
        "label": "3-Second Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "Stop the scroll with an intriguing outcome, contrast, or number in <4 seconds.",
        "camera": "Best visual movement clip in the whole day",
        "cut_rule": "2 clips inside first 4 seconds",
        "audio_cue": "Crisp VO hook sentence immediately at 0.0s",
        "ai_instruction": "Write 10-word hook VO; place highest-motion visual clip first."
      },
      {
        "id": "rapid-day-arc",
        "label": "Chronological Mini-Arc",
        "color_role": "broll",
        "pct_start": 12,
        "pct_end": 78,
        "goal": "Tell what happened in 4–6 fast visual beats tied to one mini-theme.",
        "camera": "Alternating POV, wide, and detail vertical clips",
        "cut_rule": "1.4–2.0s per clip; trim VO silences to 140ms",
        "audio_cue": "Music bed at -20 dB + subtle natural SFX",
        "ai_instruction": "Match each 1.6s VO clause to a distinct B-roll clip; never repeat clip angles back-to-back."
      },
      {
        "id": "payoff-loop",
        "label": "Payoff & Loop Cut",
        "color_role": "payoff",
        "pct_start": 78,
        "pct_end": 100,
        "goal": "Land the final result or lesson and cut abruptly so viewers loop back.",
        "camera": "Final finished result / reaction close-up",
        "cut_rule": "Zero outro; end on exact final word",
        "audio_cue": "VO finishes cleanly; music loops or cuts cleanly",
        "ai_instruction": "Trim trailing silence after last VO word to 100ms for instant Reels loop."
      }
    ],
    "ai_editability": {
      "score": 10,
      "tier": "high",
      "automated_pct": 95,
      "ai_handles": [
        "Turning 10–20 raw vertical phone clips + voice memo into a finished 42s reel",
        "Auto-trimming VO pauses to 140ms and selecting peak 1.6s visual windows from each clip",
        "Safe-zone caption placement (avoiding Reels/TikTok UI overlays)",
        "Auto-ducking music (-20 dB) and preserving 10% subtle original clip Foley"
      ],
      "human_handles": [
        "Recording the 35-second voiceover with real energy (or approving AI script)"
      ],
      "recommended_stack": [
        "WhisperX",
        "Agentic Cuts / HyperFrames",
        "FFmpeg"
      ],
      "ffmpeg_hint": "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920 + 1.6s clip windows + ASS captions in safe zone + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Draft 90-Word VO Script",
        "owner": "AI",
        "tool": "LLM",
        "instruction": "Turn today's bullet notes into a punchy 35–45s spoken script (90–115 words)."
      },
      {
        "step": 2,
        "title": "Trim VO Dead Air",
        "owner": "AI",
        "tool": "FFmpeg / WhisperX",
        "instruction": "Cut silences >140ms so VO flows smoothly without rushed overlap."
      },
      {
        "step": 3,
        "title": "Pick Best 1.6s Clip Windows",
        "owner": "AI",
        "tool": "Vision Selector",
        "instruction": "Extract sharpest 1.2–2.0s active motion window from each phone clip and match to VO lines."
      },
      {
        "step": 4,
        "title": "Burn Safe-Zone Captions & Mix",
        "owner": "AI",
        "tool": "FFmpeg + ASS",
        "instruction": "Place 3–4 word captions in center-lower safe zone; mix VO (-14 LUFS) + music (-20 dB) + clip SFX (-26 dB)."
      },
      {
        "step": 5,
        "title": "Quick Loop Watch",
        "owner": "Human",
        "tool": "Phone Preview",
        "instruction": "Watch once on phone to verify ending loops smoothly."
      }
    ],
    "preshoot_checklist": [
      "Shoot everything vertically (9:16): hold each shot steady for 3–4 seconds so AI can pick the cleanest 1.6s",
      "Capture 12–18 varied clips across the day (hands, screen, walking, wide room, reaction)",
      "Frame subjects slightly centered away from top/bottom platform icons",
      "Record your 40s voiceover afterward in a quiet spot with real conversational warmth"
    ],
    "avoid": [
      "Slow 5-second static clips while the VO has already moved to two new topics",
      "Captions placed too low where Instagram/TikTok captions cover them",
      "Monotone robotic pacing or rambling intros ('here is everything I ate today...')"
    ],
    "hooks": [
      {
        "visual": "Fastest visual motion clip of day + bold 4-word top-center hook",
        "spoken": "I tried [concrete thing] before 9 AM and here is what happened."
      },
      {
        "visual": "POV hand placing object cleanly -> immediate cut to result",
        "spoken": "Three hours, zero meetings, and one rule that saved my entire week."
      },
      {
        "visual": "Door opening into bright studio -> coffee pour",
        "spoken": "Here is what an actual productive day looks like when nobody is watching."
      }
    ],
    "music_brief": {
      "bpm_range": "94–118 BPM",
      "genres": [
        "Snappy lo-fi bounce",
        "Clean indie electronic",
        "Soft acoustic beat"
      ],
      "search_keywords": [
        "clean reels voiceover beat",
        "45 second montage groove",
        "upbeat chill hop"
      ],
      "sfx_kit": [
        "Subtle ambient Foley kept at -26 dB under VO"
      ]
    },
    "gear_matrix": {
      "phone_setup": "9:16 vertical 1x/0.5x phone clips (3–4s steady holds) + quiet closet/desk mic for VO later",
      "pro_setup": "Vertical-mounted mirrorless or Osmo Pocket 3 + USB condenser mic at home for VO",
      "mic_rule": "Record VO separately in a quiet room at -14 LUFS; layer 10% real clip ambience underneath",
      "lighting_rule": "Clean bright daylight exposures so fast 1.6s clips read instantaneously on mobile",
      "shutter_rule": "1/60s at 30fps"
    },
    "packaging": {
      "title_formula": "1-line scroll-stopper hook badge in top-center safe zone (4–6 words max)",
      "thumbnail_formula": "Brightest movement frame from middle of reel with clean readable title pill",
      "first_5s_match": "VO line 1 + top-center hook text + highest-motion clip all fire at 0.0s."
    },
    "era": "2024-2026-vertical-ai-native",
    "creators": {
      "primary": "Devin Jatho",
      "also_like": [
        "Lexi Hidalgo",
        "KallMeKris"
      ],
      "role": "Short-Form Reel Architect",
      "youtube_url": "https://www.youtube.com/@devinjatho",
      "why_famous": "Popularized high-retention Instagram Reels hooks, tactile sound design, and tight vertical editing.",
      "signature_moves": [
        "Frame-1 visual hook",
        "6s hook caption discipline",
        "Sound-snapped transitions",
        "9:16 safe-zone framing"
      ]
    },
    "platform_tags": [
      "Reels",
      "TikTok",
      "Shorts"
    ],
    "reel_creators": [
      {
        "name": "Devin Jatho",
        "handle": "@devinjatho",
        "platform": "Instagram"
      },
      {
        "name": "Lexi Hidalgo",
        "handle": "@lexihidalgo",
        "platform": "TikTok"
      },
      {
        "name": "KallMeKris",
        "handle": "@kallmekris",
        "platform": "TikTok"
      }
    ],
    "reference_video": {
      "youtube_id": "zBRbnwXk19M",
      "title": "The NEW Strategy to Get Millions of Views on Instagram",
      "channel": "Devin Jatho",
      "url": "https://www.youtube.com/watch?v=zBRbnwXk19M",
      "thumbnail_url": "https://i.ytimg.com/vi/zBRbnwXk19M/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Fast vertical storytelling with crisp sound design and tight hook pacing."
    },
    "color_palette": [
      {
        "name": "Obsidian",
        "role": "shadows",
        "hex": "#0D0E10"
      },
      {
        "name": "Slate Mid",
        "role": "midtones",
        "hex": "#494D57"
      },
      {
        "name": "Clean Cream",
        "role": "highlights",
        "hex": "#F5F5F0"
      },
      {
        "name": "Hook Lime",
        "role": "accent",
        "hex": "#C8F169"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Apple Log / Rec.709",
      "temp_shift": "+80K",
      "contrast": "+16",
      "saturation": "+6",
      "grain_pct": 4,
      "reference_lut": "Crisp Vertical Reel Grade"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 24,
      "position": "center-lower",
      "hook_only_sec": 6
    },
    "nle_workflow": {
      "capcut": "Set 9:16 30fps. Auto-captions first 6s only. Trim silences over 140ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 1.6s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-13.fcpxml for beat markers. Apply Crisp Vertical Reel Grade (+80K, contrast +16).",
      "agentic_cuts_cli": "face-reframe input.mp4 --render vertical.mp4 && loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-14",
    "slug": "handheld-single-caption",
    "name": "Handheld Moment + Single Caption",
    "family": "short-form-vertical",
    "tagline": "Drey's measured ~28s vertical candid: moving phone camera, object-to-reaction cuts, single centered quote title, natural room sound.",
    "best_for": [
      "Authentic real-life moments with friends, team, or clients (e.g. pizza-box debate)",
      "Zero-music, high-trust candid reels that don't feel 'over-edited'",
      "30-second capture-and-post moments straight from the room"
    ],
    "reference_feel": "Measured from Drey's top-performing real-life reel (DcoqdqiEjIF: 3,619 views, 18.5s avg watch of 28s): raw presence, single locked caption line, pure room audio.",
    "format": {
      "aspect": "9:16",
      "resolution": "1080x1920",
      "fps": 30,
      "runtime_sec": {
        "min": 18,
        "ideal": 28,
        "max": 38
      },
      "platforms": [
        "IG Reels",
        "TikTok",
        "YouTube Shorts"
      ],
      "retention_curve": "66% average watch completion (~18.5s of 28s) driven by immediate real-life curiosity and the single title hook."
    },
    "effort": "solo-phone",
    "pacing": "slow",
    "cut_rules": {
      "avg_shot_length_sec": 9.3,
      "cuts_per_min": 6,
      "max_static_shot_sec": 12,
      "silence_trim_ms": 900,
      "filler_word_removal": "keep",
      "j_l_cut_offset_ms": 0,
      "primary_transition": "simple straight handheld cut (~1 cut per 10 seconds)",
      "rhythm_note": "Measured spec: ~1 cut every 10 seconds. Do NOT chop into rapid TikTok jump cuts; let the moving phone camera do the pacing."
    },
    "shot_recipe": {
      "a_roll_pct": 55,
      "b_roll_pct": 45,
      "screen_or_graphic_pct": 0,
      "b_roll_hold_sec": [
        6,
        11
      ],
      "lens_feel": "1x vertical handheld phone camera",
      "camera_movement": "Moving phone camera: starts close on the object, pans/cuts to people reacting, finishes on object close-up",
      "framing_notes": "Keep space in dead-center for the single black-box title caption; never frame faces behind the center text."
    },
    "audio_rules": {
      "target_lufs": -14.6,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -99,
      "music_bed_db_solo": -99,
      "sfx_density": "none",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Measured spec: -14.6 LUFS natural room sound ONLY. Zero background music, zero sound effects, zero robotic AI voice."
    },
    "visual_rules": {
      "color_grade": "Natural ungraded phone realism (light exposure balance only)",
      "caption_enabled": true,
      "caption_style": "One single title line in quotes inside a solid black box, held on screen the entire time",
      "caption_placement": "Dead center vertical/horizontal",
      "max_words_per_line": 8,
      "chapter_cards": "None: the single centered quote box IS the entire hook & frame"
    },
    "beats": [
      {
        "id": "object-close",
        "label": "Close on the Object",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 34,
        "goal": "Establish the physical object/trigger immediately while moving phone camera holds viewer.",
        "camera": "Moving handheld phone close-up on the object",
        "cut_rule": "Hold ~9–10s continuous moving shot; persistent centered quote box visible from frame 1",
        "audio_cue": "Natural room voices + environment (-14.6 LUFS)",
        "ai_instruction": "Lock persistent single quoted title in centered black box across entire duration; open on object close-up."
      },
      {
        "id": "people-react",
        "label": "People Reacting",
        "color_role": "aroll",
        "pct_start": 34,
        "pct_end": 72,
        "goal": "Show genuine unscripted human reaction/debate around the object.",
        "camera": "Single cut (~10s mark) to people reacting in room",
        "cut_rule": "Hold ~10s; keep real overlaps, laughs, and room pacing intact",
        "audio_cue": "Pure room sound (-14.6 LUFS), zero music",
        "ai_instruction": "Place single clean cut at ~10s onto the strongest human reaction; do NOT trim natural pauses."
      },
      {
        "id": "object-ending",
        "label": "Return Close-Up on Object",
        "color_role": "payoff",
        "pct_start": 72,
        "pct_end": 100,
        "goal": "Bookend the moment by cutting back to a tight close-up of the object as the reaction lands.",
        "camera": "Close-up on the object (~8s hold)",
        "cut_rule": "Single clean cut ~20s mark; end cleanly around 28s",
        "audio_cue": "Natural room comment/laugh lands -> clean cut out",
        "ai_instruction": "Cut back to object close-up for final ~8s; normalize full mix to -14.6 LUFS without adding music."
      }
    ],
    "ai_editability": {
      "score": 10,
      "tier": "high",
      "automated_pct": 96,
      "ai_handles": [
        "Selecting the 3-part ~28s structure (Object Close-up -> Reaction -> Object Close-up) at ~1 cut per 10s",
        "Rendering the exact persistent single-line quoted title inside a centered black box",
        "Loudness leveling pure room audio to exact -14.6 LUFS without music or SFX",
        "Exporting clean 1080x1920 vertical cut ready to post"
      ],
      "human_handles": [
        "Approving the 1-line quoted title copy so it captures the real room joke/tension"
      ],
      "recommended_stack": [
        "Agentic Cuts (vlog style)",
        "WhisperX",
        "FFmpeg"
      ],
      "ffmpeg_hint": "3-clip concat (~9-10s each) + drawbox/ASS centered black-box quoted title full duration + loudnorm=I=-14.6:TP=-1"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Select 3 Moving Handheld Windows",
        "owner": "AI",
        "tool": "Vision Classifier",
        "instruction": "Pick Object Close-Up (~9.5s), People Reacting (~10.5s), and Object Ending (~8s) = ~28s total."
      },
      {
        "step": 2,
        "title": "Write Quoted Title Line",
        "owner": "AI",
        "tool": "LLM",
        "instruction": "Write 1 punchy conversational line in quotes summarizing the room debate/moment."
      },
      {
        "step": 3,
        "title": "Overlay Persistent Centered Box",
        "owner": "AI",
        "tool": "FFmpeg drawtext/ASS",
        "instruction": "Place single quoted line in a solid black box dead-center for 100% of runtime."
      },
      {
        "step": 4,
        "title": "Normalize Room Sound (-14.6 LUFS)",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Normalize pure room audio to -14.6 LUFS; add ZERO music and ZERO SFX."
      },
      {
        "step": 5,
        "title": "10-Second Authenticity Check",
        "owner": "Human",
        "tool": "Phone Preview",
        "instruction": "Confirm the quote reads fast and faces aren't blocked by the center box."
      }
    ],
    "preshoot_checklist": [
      "Keep the phone moving smoothly: start close on the physical object causing the moment",
      "Pan or shoot a clean 10s angle of the people reacting in the room",
      "Grab an 8–10s closing close-up back on the object",
      "Keep background speakers/music off in the room if possible so voices carry clearly",
      "Leave dead-center space in framing for the single black-box caption"
    ],
    "avoid": [
      "Adding background music or whoosh SFX: ruins the measured raw room realism",
      "Chopping into 15 fast cuts: this style relies on ~1 cut per 10 seconds",
      "Word-by-word karaoke captions instead of the single persistent centered quote box",
      "Ending on a talking face instead of returning to the object close-up"
    ],
    "hooks": [
      {
        "visual": "Moving phone camera tight on physical object (pizza box, sneaker, receipt) + centered black-box quote",
        "spoken": "(Natural room voices debating the object: zero scripted opener)"
      },
      {
        "visual": "Close-up of broken/weird item on table -> pan up toward room",
        "spoken": "\"Wait, why did you actually buy this?\" (Pure live room audio)"
      },
      {
        "visual": "Tight handheld detail shot -> steady orbit -> cut to reaction",
        "spoken": "(Authentic unedited room reaction from frame 1)"
      }
    ],
    "music_brief": {
      "bpm_range": "0 BPM: NO MUSIC",
      "genres": [
        "None: measured spec uses 100% pure natural room sound"
      ],
      "search_keywords": [
        "no music",
        "pure room ambience -14.6 LUFS"
      ],
      "sfx_kit": [
        "None: zero SFX"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Vertical 9:16 1x handheld phone moving smoothly: zero gimbal needed, natural hand drift",
      "pro_setup": "Any vertical phone (do NOT over-produce with cinema rig; phone intimacy is the secret)",
      "mic_rule": "Phone mic in room normalized cleanly to -14.6 LUFS: keep real room resonance",
      "lighting_rule": "Real room lighting as-is (balanced exposure only)",
      "shutter_rule": "Default 30fps mobile shutter"
    },
    "packaging": {
      "title_formula": "One conversational quote in quotation marks inside a solid black box, dead-center all 28s",
      "thumbnail_formula": "Frame 1 object close-up with the exact centered black-box quote visible",
      "first_5s_match": "The centered quote creates immediate curiosity while the moving close-up invites viewers to lean in."
    },
    "era": "2024-2026-vertical-ai-native",
    "creators": {
      "primary": "Drey Thomas",
      "also_like": [
        "Brandon Li",
        "Raw Phone Micro-Vloggers"
      ],
      "role": "Measured Candid Micro-Vlog",
      "youtube_url": "https://www.instagram.com/itisdrey",
      "why_famous": "Measured ~28s spec (~1 cut per 10s): moving phone object to reaction to object, single black-box quote, and -14.6 LUFS room sound.",
      "signature_moves": [
        "Object -> reaction -> object",
        "Single centered black-box quote",
        "-14.6 LUFS raw room audio",
        "12% top / 26% bottom safe zone"
      ]
    },
    "platform_tags": [
      "Reels",
      "TikTok",
      "Shorts"
    ],
    "reel_creators": [
      {
        "name": "Drey Thomas",
        "handle": "@itisdrey",
        "platform": "Instagram"
      },
      {
        "name": "Brandon Li",
        "handle": "@brandonli_film",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "dKkq6GeBWxs",
      "title": "How to Film Your Day Cinematically with Osmo Pocket 4P",
      "channel": "Brandon Li",
      "url": "https://www.youtube.com/watch?v=dKkq6GeBWxs",
      "thumbnail_url": "https://i.ytimg.com/vi/dKkq6GeBWxs/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Measured 28s handheld phone spec by Drey Thomas paired with Brandon Li handheld framing."
    },
    "color_palette": [
      {
        "name": "Room Shadow",
        "role": "shadows",
        "hex": "#141416"
      },
      {
        "name": "Neutral Phone",
        "role": "midtones",
        "hex": "#6E6D6B"
      },
      {
        "name": "Daylight Top",
        "role": "highlights",
        "hex": "#F2F2EF"
      },
      {
        "name": "Quote Box Black",
        "role": "accent",
        "hex": "#0B0B0C"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Native Phone Rec.709",
      "temp_shift": "0K",
      "contrast": "+4",
      "saturation": "0",
      "grain_pct": 0,
      "reference_lut": "Zero LUT (Raw Realism)"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 600,
      "text_color": "#FFFFFF",
      "bg_color": "#000000",
      "safe_zone_bottom_pct": 26,
      "position": "center-locked",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 9:16 30fps. Auto-captions 8 words/line. Trim silences over 900ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 9.3s and -14.6 LUFS.",
      "resolve": "Import /fcpxml/V-14.fcpxml for beat markers. Apply Zero LUT (Raw Realism) (0K, contrast +4).",
      "agentic_cuts_cli": "face-reframe input.mp4 --render vertical.mp4 && loudnorm input.mp4 -o norm.mp4 --target -14.6"
    }
  },
  {
    "id": "V-15",
    "slug": "fast-come-with-me",
    "name": "Fast 'Come With Me' / GRWM Cut",
    "family": "short-form-vertical",
    "tagline": "High-energy 9:16 personality hook, beat-matched action cuts, and word-level dynamic captions.",
    "best_for": [
      "Event days, launches, morning routines, and behind-the-scenes hype",
      "High-energy creators speaking directly to camera between outfit/setup cuts",
      "TikTok & IG Reels discovery reach"
    ],
    "reference_feel": "Magnetic vertical diary: immediate first-frame movement + direct eye contact, quick tactile cuts, and brisk upbeat energy.",
    "format": {
      "aspect": "9:16",
      "resolution": "1080x1920",
      "fps": 60,
      "runtime_sec": {
        "min": 22,
        "ideal": 38,
        "max": 58
      },
      "platforms": [
        "TikTok",
        "IG Reels",
        "YouTube Shorts"
      ],
      "retention_curve": "Relies on immediate physical motion + spoken curiosity in the first 1.8 seconds."
    },
    "effort": "solo-phone",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 1.4,
      "cuts_per_min": 43,
      "max_static_shot_sec": 2.5,
      "silence_trim_ms": 110,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 100,
      "primary_transition": "action-match cut (grabbing keys, jacket snap, car door)",
      "rhythm_note": "Cut mid-movement so action carries across cuts; zero dead milliseconds between spoken phrases."
    },
    "shot_recipe": {
      "a_roll_pct": 50,
      "b_roll_pct": 45,
      "screen_or_graphic_pct": 5,
      "b_roll_hold_sec": [
        0.9,
        1.8
      ],
      "lens_feel": "Phone 1x vertical propped on counter/car/tripod",
      "camera_movement": "Rapid prop setups, mirror/tabletop angles, brisk walking selfie",
      "framing_notes": "Place subject in upper-middle third; leave clear space below chin for dynamic captions."
    },
    "audio_rules": {
      "target_lufs": -13.5,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -18,
      "music_bed_db_solo": -9,
      "sfx_density": "moderate",
      "room_tone_keep": false,
      "beat_sync": true,
      "sound_notes": "Trending upbeat groove at -18 dB under energetic voice; emphasize real tactile snaps/door slams subtly."
    },
    "visual_rules": {
      "color_grade": "Crisp bright skin tones, vivid clean whites",
      "caption_enabled": true,
      "caption_style": "Punchy 2–3 word bold captions with key-word highlight",
      "caption_placement": "Lower-middle safe zone",
      "max_words_per_line": 3,
      "chapter_cards": "3s opening bold hook sticker only"
    },
    "beats": [
      {
        "id": "motion-hook",
        "label": "1.8s Action Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 14,
        "goal": "Start mid-action while speaking the exact premise immediately.",
        "camera": "Hand reaching for camera/coffee + eye-contact line",
        "cut_rule": "2 rapid 0.9s cuts right out of the gate",
        "audio_cue": "Upbeat track kicks in immediately on frame 1",
        "ai_instruction": "Trim any dead pre-roll; force first frame to show active hand/body motion."
      },
      {
        "id": "prep-to-go",
        "label": "Rapid Action Montage",
        "color_role": "broll",
        "pct_start": 14,
        "pct_end": 58,
        "goal": "Show 5–7 tactile steps leading to the destination/event.",
        "camera": "Counter tripod + bag pack + car door + elevator",
        "cut_rule": "1.1–1.6s clips; trim pauses >110ms",
        "audio_cue": "Match action snaps to downbeats",
        "ai_instruction": "Tighten every spoken gap to 110ms and alternate talking angle with action insert."
      },
      {
        "id": "arrival-payoff",
        "label": "Arrival & Twist/Outcome",
        "color_role": "payoff",
        "pct_start": 58,
        "pct_end": 100,
        "goal": "Arrive at the real destination and deliver the honest mini-outcome.",
        "camera": "Reveal wide + tight candid reaction",
        "cut_rule": "End abruptly on final punchline or open question for comments",
        "audio_cue": "Clean voice + tight beat end",
        "ai_instruction": "Close cleanly with 0.1s tail so video loops naturally on feed."
      }
    ],
    "ai_editability": {
      "score": 9,
      "tier": "high",
      "automated_pct": 90,
      "ai_handles": [
        "Aggressive <110ms silence trimming for zero-dead-air vertical pacing",
        "Selecting 1.2s peak-motion action windows from longer prep clips",
        "Generating synced 2–3 word bold safe-zone captions",
        "Leveling vocal (-13.5 LUFS) and beat-ducking background track (-18 dB)"
      ],
      "human_handles": [
        "Picking a trending sound that fits the brand without copyright issues"
      ],
      "recommended_stack": [
        "WhisperX",
        "Motion Peak Detector",
        "FFmpeg + ASS",
        "Agentic Cuts"
      ],
      "ffmpeg_hint": "silenceremove=0.11s + 1.2s motion-peak cuts + ASS 3-word captions + loudnorm=-13.5 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Strip Every 110ms Pause",
        "owner": "AI",
        "tool": "WhisperX + FFmpeg",
        "instruction": "Tighten all spoken A-roll with zero dead gaps."
      },
      {
        "step": 2,
        "title": "Extract Action-Match B-Roll",
        "owner": "AI",
        "tool": "Motion Scorer",
        "instruction": "Trim prep/transit clips to peak 1.1–1.6s motion windows."
      },
      {
        "step": 3,
        "title": "Sync Captions & Hook Badge",
        "owner": "AI",
        "tool": "ASS / HyperFrames",
        "instruction": "Generate bold 3-word captions inside vertical safe bounds."
      },
      {
        "step": 4,
        "title": "Beat-Mix Audio",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Duck music -18 dB under voice, normalize to -13.5 LUFS."
      },
      {
        "step": 5,
        "title": "Frame-1 Motion Verify",
        "owner": "Human",
        "tool": "Phone Check",
        "instruction": "Verify frame 1 is moving and captions clear platform UI."
      }
    ],
    "preshoot_checklist": [
      "Start moving BEFORE you finish your first sentence: never sit still waiting to hit record",
      "Film actions in tight 3s bursts (grabbing gear, opening door, walking past mirror)",
      "Speak 15% more energetically than normal room volume",
      "Leave clean headroom/chin space for vertical captions"
    ],
    "avoid": [
      "2 seconds of staring at the camera silently before starting",
      "Holding a single boring mirror clip for 8 seconds",
      "Placing captions behind the TikTok/Reels right-side buttons"
    ],
    "hooks": [
      {
        "visual": "Hand grabbing camera/keys mid-motion + direct eye contact",
        "spoken": "Come with me to pitch a client in 40 minutes while running completely late."
      },
      {
        "visual": "Mirror/counter setup -> snappy jacket/coffee grab cut",
        "spoken": "Three things have to go right this morning or today falls apart."
      },
      {
        "visual": "Car door closing -> quick lean toward lens",
        "spoken": "Here is what actually happens behind the scenes before an event kicks off."
      }
    ],
    "music_brief": {
      "bpm_range": "115–132 BPM",
      "genres": [
        "Trending upbeat pop/house",
        "Crisp hip-hop bounce",
        "High-energy funk"
      ],
      "search_keywords": [
        "upbeat grwm house",
        "energetic reels pop beat",
        "fast transition groove"
      ],
      "sfx_kit": [
        "Natural snap/door slam boost",
        "Subtle crisp pop on opening hook sticker"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Vertical 9:16 phone in 60fps + magnetic MagSafe mount for instant counter/car sticking",
      "pro_setup": "Phone or Osmo Pocket 3 vertical mode + clip-on wireless mic",
      "mic_rule": "Wireless clip mic keeps energy loud and crisp (-13.5 LUFS) even while walking/driving",
      "lighting_rule": "Bright, clean front/window light so skin tones pop at 60fps",
      "shutter_rule": "1/120s at 60fps for ultra-crisp motion match cuts"
    },
    "packaging": {
      "title_formula": "Come with me to [Specific High-Stakes Event / Errand]",
      "thumbnail_formula": "Energetic mid-action frame + 3-word bold hook sticker in upper safe zone",
      "first_5s_match": "Body motion + upbeat music + first sentence all land within 1.8 seconds."
    },
    "era": "2024-2026-vertical-ai-native",
    "creators": {
      "primary": "Alix Earle",
      "also_like": [
        "Monet McMichael",
        "Lexi Hidalgo"
      ],
      "role": "GRWM & Come-With-Me Icon",
      "youtube_url": "https://www.youtube.com/@alixearle",
      "why_famous": "Defined unfiltered vertical GRWM vlogging where raw conversation happens while getting ready.",
      "signature_moves": [
        "Continuous task action",
        "Confessional direct eye contact",
        "6s hook text opener",
        "Snappy breath-only jump cuts"
      ]
    },
    "platform_tags": [
      "TikTok",
      "Reels",
      "Shorts"
    ],
    "reel_creators": [
      {
        "name": "Alix Earle",
        "handle": "@alixearle",
        "platform": "TikTok"
      },
      {
        "name": "Monet McMichael",
        "handle": "@monetmcmichael",
        "platform": "TikTok"
      },
      {
        "name": "Lexi Hidalgo",
        "handle": "@lexihidalgo",
        "platform": "TikTok"
      }
    ],
    "reference_video": {
      "youtube_id": "Xo1cz2kJ9MY",
      "title": "Get Reale With Me",
      "channel": "Alix Earle",
      "url": "https://www.youtube.com/watch?v=Xo1cz2kJ9MY",
      "thumbnail_url": "https://i.ytimg.com/vi/Xo1cz2kJ9MY/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Unfiltered GRWM pacing combining real-time task action and confessional chat."
    },
    "color_palette": [
      {
        "name": "Mirror Shadow",
        "role": "shadows",
        "hex": "#231F1E"
      },
      {
        "name": "Warm Skin",
        "role": "midtones",
        "hex": "#BA937E"
      },
      {
        "name": "Ring Daylight",
        "role": "highlights",
        "hex": "#FAF7F3"
      },
      {
        "name": "Rose Pop",
        "role": "accent",
        "hex": "#E8799B"
      }
    ],
    "lut_recipe": {
      "camera_profile": "iPhone Native / Warm",
      "temp_shift": "+150K",
      "contrast": "+6",
      "saturation": "+4",
      "grain_pct": 0,
      "reference_lut": "Bright Vanity Daylight"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 26,
      "position": "lower-middle",
      "hook_only_sec": 6
    },
    "nle_workflow": {
      "capcut": "Set 9:16 60fps. Auto-captions first 6s only. Trim silences over 110ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 1.4s and -13.5 LUFS.",
      "resolve": "Import /fcpxml/V-15.fcpxml for beat markers. Apply Bright Vanity Daylight (+150K, contrast +6).",
      "agentic_cuts_cli": "face-reframe input.mp4 --render vertical.mp4 && loudnorm input.mp4 -o norm.mp4 --target -13.5"
    }
  },
  {
    "id": "V-16",
    "slug": "screen-plus-irl-build",
    "name": "Split-Screen / Screen + IRL Build Vlog",
    "family": "hybrid-ai-native",
    "tagline": "Picture-in-picture, split layouts, terminal/UI proofs, and real-world testing woven into one build story.",
    "best_for": [
      "AI tool demos, hardware/robotics builds, automation workflows, and creative tech",
      "Showing simultaneously WHAT you clicked/built and HOW it behaved in real life",
      "Creators who want high information density without boring screen shares"
    ],
    "reference_feel": "Hyper-clear visual engineering vlog: crisp PiP/split layouts, smooth cursor zooms, and live real-world tests proving the build.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 30,
      "runtime_sec": {
        "min": 240,
        "ideal": 450,
        "max": 720
      },
      "platforms": [
        "YouTube",
        "X"
      ],
      "retention_curve": "High save/bookmark rate because viewers see both the workflow and the real-world payoff."
    },
    "effort": "solo-phone",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 3.1,
      "cuts_per_min": 19,
      "max_static_shot_sec": 6,
      "silence_trim_ms": 260,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 300,
      "primary_transition": "layout morph (full cam <-> PiP screen <-> 50/50 split)",
      "rhythm_note": "Switch visual layout every 8–15 seconds so the brain sees motion even during software demos."
    },
    "shot_recipe": {
      "a_roll_pct": 30,
      "b_roll_pct": 25,
      "screen_or_graphic_pct": 45,
      "b_roll_hold_sec": [
        2,
        4
      ],
      "lens_feel": "Crisp desk webcam/cam + 4K screen + handheld IRL test phone",
      "camera_movement": "Locked desk A-roll + dynamic digital screen zooms + handheld test clips",
      "framing_notes": "Design PiP corner cleanly (rounded border, subtle shadow); never block key UI buttons with your face cam."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -21,
      "music_bed_db_solo": -10,
      "sfx_density": "sparse",
      "room_tone_keep": false,
      "beat_sync": false,
      "sound_notes": "Crisp voiceover + clean subtle UI pop on layout switches; muted keyboard noise."
    },
    "visual_rules": {
      "color_grade": "Clean neutral studio contrast; preserve sharp UI text legibility",
      "caption_enabled": false,
      "caption_style": "Terminal/architecture callout labels + key metric badges",
      "caption_placement": "Top bar or clean floating callout cards",
      "max_words_per_line": 6,
      "chapter_cards": "Minimal dark/cyan pipeline step badges (STEP 1 -> RESULT)"
    },
    "beats": [
      {
        "id": "irl-result-first",
        "label": "Show Finished Thing Working IRL",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "Prove the build actually works in the real world in the first 20 seconds.",
        "camera": "50/50 split: screen command on left, IRL test result on right",
        "cut_rule": "2.2s dynamic cuts; zero setup preamble",
        "audio_cue": "Crisp clean hook line + subtle UI pop",
        "ai_instruction": "Open with 50/50 split-screen combining final screen run and IRL outcome clip."
      },
      {
        "id": "architecture-why",
        "label": "Why & Simple Blueprint",
        "color_role": "setup",
        "pct_start": 12,
        "pct_end": 26,
        "goal": "Explain the 3-step idea in plain language using one clean diagram.",
        "camera": "Full-frame A-roll -> clean 3-node diagram card",
        "cut_rule": "Keep explanation under 60s; trim all jargon",
        "audio_cue": "Subtle synth groove enters at -21 dB",
        "ai_instruction": "Generate 3-box visual diagram card from spoken system summary."
      },
      {
        "id": "build-and-pip",
        "label": "Build Montage + PiP Walkthrough",
        "color_role": "broll",
        "pct_start": 26,
        "pct_end": 68,
        "goal": "Walk through building it using PiP, UI zooms, and quick desk/coffee B-roll breaks.",
        "camera": "PiP face + zoomed UI + 2 IRL cutaways",
        "cut_rule": "Morph layout every 8–15s; speed-ramp boring installs 8x",
        "audio_cue": "Music rises to -10 dB during speed-ramped code/wiring",
        "ai_instruction": "Alternate Full Face / PiP Screen / Zoomed UI every 10s based on transcript cues."
      },
      {
        "id": "live-test-turn",
        "label": "First Live Test (And Bug)",
        "color_role": "turn",
        "pct_start": 68,
        "pct_end": 86,
        "goal": "Run it live, catch one real hiccup, fix it, and re-run.",
        "camera": "Split-screen terminal error + real-world reaction",
        "cut_rule": "Fast 2.0s cuts between log/terminal and face",
        "audio_cue": "Drop music on failure; clean chime on green pass",
        "ai_instruction": "Sync terminal/screen run timestamp with face reaction clip into 50/50 split."
      },
      {
        "id": "live-ship-cta",
        "label": "Live Link & Next",
        "color_role": "payoff",
        "pct_start": 86,
        "pct_end": 100,
        "goal": "Show live URL/tool running cleanly and tell viewers where to try or clone it.",
        "camera": "Clean wide desk + URL card overlay",
        "cut_rule": "Crisp 15s wrap-up, no fluff",
        "audio_cue": "Clean synth resolve",
        "ai_instruction": "Overlay repo/live URL badge cleanly during closing 10 seconds."
      }
    ],
    "ai_editability": {
      "score": 10,
      "tier": "high",
      "automated_pct": 92,
      "ai_handles": [
        "Programmatic FFmpeg/HyperFrames split-screen, PiP rounded borders, and UI region zoom",
        "Auto-switching layout every 8–15s based on speech context",
        "Speed-ramping slow loading/install screens 8x automatically",
        "Rendering step badges, URL pills, and 3-box system diagrams from JSON"
      ],
      "human_handles": [
        "Confirming PiP box never hides a specific UI element being pointed at"
      ],
      "recommended_stack": [
        "HyperFrames",
        "WhisperX",
        "FFmpeg filter_complex",
        "Agentic Cuts"
      ],
      "ffmpeg_hint": "hstack/overlay PiP with rounded alpha mask + crop zoompan + silenceremove=0.26s + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Sync Face Cam + Screen Capture",
        "owner": "AI",
        "tool": "Audio Sync",
        "instruction": "Align webcam A-roll and desktop screen capture on a single timebase."
      },
      {
        "step": 2,
        "title": "Classify Layout State per Beat",
        "owner": "AI",
        "tool": "LLM + Transcript",
        "instruction": "Assign Full Cam, PiP, Zoomed UI, or 50/50 Split every 8–15 seconds."
      },
      {
        "step": 3,
        "title": "Render Split/PiP & Diagrams",
        "owner": "AI",
        "tool": "FFmpeg / HyperFrames",
        "instruction": "Composite rounded PiP, UI zoom crops, and step/URL callout cards."
      },
      {
        "step": 4,
        "title": "Speed-Ramp Dead Waiting",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Speed up long installs/builds 8x with music swell."
      },
      {
        "step": 5,
        "title": "UI Legibility Spot Check",
        "owner": "Human",
        "tool": "Scrub",
        "instruction": "Check that zoomed screen text is crisp and no secrets appear."
      }
    ],
    "preshoot_checklist": [
      "Record screen and face cam as TWO separate files (never bake tiny webcam inside OBS: gives AI full layout control)",
      "Zoom browser/editor to 125%–150% before recording so text stays legible on phones",
      "Film a 15s vertical/horizontal phone clip of the tool working in real life for the 50/50 opener",
      "Keep clean separate mic track"
    ],
    "avoid": [
      "Baking a tiny blurry webcam permanently over the bottom-right corner of the screen capture",
      "Unreadable 8pt terminal font at 100% full-screen scale",
      "10 minutes of setup before showing the actual working output"
    ],
    "hooks": [
      {
        "visual": "50/50 split: terminal/code running on left, real-world device/output reacting on right",
        "spoken": "Watch what happens on my desk the second I press Enter on this script."
      },
      {
        "visual": "Full screen live URL working -> zoom out to PiP founder at desk",
        "spoken": "I built this entire workflow in one afternoon: let me show you every moving piece."
      },
      {
        "visual": "Clean phone clip of IRL problem -> cut to 150% zoomed UI fixing it",
        "spoken": "This manual task took two hours a day, so I automated it down to ten seconds."
      }
    ],
    "music_brief": {
      "bpm_range": "96–120 BPM",
      "genres": [
        "Clean tech synth",
        "Minimal electronic focus",
        "Modern ambient beat"
      ],
      "search_keywords": [
        "clean software demo beat",
        "minimal synth focus",
        "tech build montage"
      ],
      "sfx_kit": [
        "Crisp UI switch pop",
        "Soft terminal success chime",
        "Subtle zoom swoosh"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Phone on desk arm (16:9) + Clean Mac/PC screen recording at 125–150% browser zoom",
      "pro_setup": "Webcam/mirrorless A-roll + OBS recording separate canvas tracks + broadcast mic",
      "mic_rule": "Dedicated desk dynamic/USB mic + noise gate so mechanical keyboard doesn't overpower speech",
      "lighting_rule": "Slightly dim desk ambient with clean key light on face so bright screens stay crisp",
      "shutter_rule": "1/60s at 30fps"
    },
    "packaging": {
      "title_formula": "I Built [Specific Automation/Tool] That Actually Works (Live Demo + Code)",
      "thumbnail_formula": "Split visual: clean outcome/UI + IRL proof or clear 2-word arrow result",
      "first_5s_match": "Show the finished split-screen result working IRL in the first 5 seconds."
    },
    "era": "2024-2026-vertical-ai-native",
    "creators": {
      "primary": "Fireship / AI Tool Builders",
      "also_like": [
        "NetworkChuck",
        "Theo"
      ],
      "role": "Hybrid Screen + IRL Builder",
      "youtube_url": "https://www.youtube.com/@Fireship",
      "why_famous": "Combines crisp software/terminal proof with real-world tests via fast layout morphing and zero boring screen shares.",
      "signature_moves": [
        "50/50 code+IRL opener",
        "Layout morph every 10s",
        "8x install speed-ramps",
        "Rounded PiP face cam"
      ]
    },
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Fireship",
        "handle": "@fireship_dev",
        "platform": "YouTube"
      }
    ],
    "reference_video": {
      "youtube_id": "PeMlggyqz0Y",
      "title": "Machine Learning Explained in 100 Seconds",
      "channel": "Fireship",
      "url": "https://www.youtube.com/watch?v=PeMlggyqz0Y",
      "thumbnail_url": "https://i.ytimg.com/vi/PeMlggyqz0Y/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Ultra-tight screen-and-code narration with rapid visual receipt swaps."
    },
    "color_palette": [
      {
        "name": "Code Void",
        "role": "shadows",
        "hex": "#0B0D12"
      },
      {
        "name": "Terminal Grey",
        "role": "midtones",
        "hex": "#3A4252"
      },
      {
        "name": "Syntax White",
        "role": "highlights",
        "hex": "#F1F5F9"
      },
      {
        "name": "Signal Cyan",
        "role": "accent",
        "hex": "#38BDF8"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Screen Capture sRGB",
      "temp_shift": "0K",
      "contrast": "+12",
      "saturation": "+6",
      "grain_pct": 0,
      "reference_lut": "Crisp Screen Native"
    },
    "caption_spec": {
      "font_family": "ui-monospace",
      "weight": 700,
      "text_color": "#F1F5F9",
      "bg_color": "#0B0D12",
      "safe_zone_bottom_pct": 14,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Auto-captions 6 words/line. Trim silences over 260ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 3.1s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-16.fcpxml for beat markers. Apply Crisp Screen Native (0K, contrast +12).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-17",
    "slug": "chapter-motion-annotated",
    "name": "Chapter-Card & Motion-Annotated Vlog",
    "family": "hybrid-ai-native",
    "tagline": "Real-life vlog upgraded with Motion Studio-style kinetic chapter cards, animated stats, and visual callouts.",
    "best_for": [
      "Monthly business reviews, case-study vlogs, and structured creator storytelling",
      "Creators pairing HyperFrames/Motion Studio graphics with handheld footage",
      "Turning casual footage into a polished high-authority episode"
    ],
    "reference_feel": "Editorial motion-upgraded vlog: crisp serif/sans chapter dividers, floating timeline/stat overlays, and purposeful rhythm.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 30,
      "runtime_sec": {
        "min": 360,
        "ideal": 600,
        "max": 960
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Chapter cards act as visual palate cleansers that re-anchor viewer attention every 2 minutes."
    },
    "effort": "handheld",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 3.5,
      "cuts_per_min": 17,
      "max_static_shot_sec": 7,
      "silence_trim_ms": 320,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 400,
      "primary_transition": "animated chapter card / clean motion wipe",
      "rhythm_note": "Hit motion callouts directly on spoken emphasis words; let full-screen chapter slates breathe 1.6 seconds."
    },
    "shot_recipe": {
      "a_roll_pct": 45,
      "b_roll_pct": 35,
      "screen_or_graphic_pct": 20,
      "b_roll_hold_sec": [
        2,
        4
      ],
      "lens_feel": "24mm–35mm clean editorial framing",
      "camera_movement": "Steady handheld + intentional tripod A-roll",
      "framing_notes": "Leave clean left or right side negative space on key A-roll takes so floating motion cards sit cleanly beside your face."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -9,
      "sfx_density": "moderate",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Pair every chapter slate and motion stat card with a subtle crisp mechanical click/thud SFX at -18 dB."
    },
    "visual_rules": {
      "color_grade": "Editorial contrast, deep clean blacks matching dark motion cards",
      "caption_enabled": false,
      "caption_style": "Kinetic callout cards, animated counters, and serif chapter dividers",
      "caption_placement": "Side-split negative space or full-screen 1.6s slate",
      "max_words_per_line": 5,
      "chapter_cards": "Yes: signature 1.6s Motion Studio-style chapter slates"
    },
    "beats": [
      {
        "id": "hook-stat-card",
        "label": "Hook + Hero Card",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Pair an immediate real-world moment with one bold visual stat/question card.",
        "camera": "Handheld A-roll -> clean full-frame title slate",
        "cut_rule": "2.5s cuts ending on a crisp 1.6s title slate",
        "audio_cue": "Mechanical click sting on title slate",
        "ai_instruction": "Extract headline number/claim from intro and render opening Motion card."
      },
      {
        "id": "chapter-one",
        "label": "Chapter 01 (Annotated A/B-Roll)",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 38,
        "goal": "Deliver Act 1 story while visual callouts make complex points instant to grasp.",
        "camera": "Rule-of-thirds A-roll + B-roll cutaways",
        "cut_rule": "Place motion callout cards on key spoken nouns/numbers",
        "audio_cue": "Clean voice + subtle mechanical pop on card entries",
        "ai_instruction": "Map word timestamps of key numbers/steps to HyperFrames motion overlay triggers."
      },
      {
        "id": "chapter-two",
        "label": "Chapter 02 (Field & Timeline)",
        "color_role": "broll",
        "pct_start": 38,
        "pct_end": 70,
        "goal": "Show real-world execution anchored by a floating timeline or progress tracker.",
        "camera": "Field handheld + desk progress clips",
        "cut_rule": "3.2s ASL; 400ms L-cuts across B-roll",
        "audio_cue": "Music shifts slightly warmer at -20 dB",
        "ai_instruction": "Insert Chapter 02 slate; render animated progress/timeline bar on key transition."
      },
      {
        "id": "chapter-three-payoff",
        "label": "Chapter 03 (Lesson & Recap)",
        "color_role": "payoff",
        "pct_start": 70,
        "pct_end": 100,
        "goal": "Close with a 3-bullet animated summary card over final B-roll/A-roll.",
        "camera": "Clean A-roll + closing B-roll montage",
        "cut_rule": "Hold summary checklist cleanly 6s; resolve ending fast",
        "audio_cue": "Subtle swells -> clean drop on final bullet",
        "ai_instruction": "Auto-compile 3 takeaways into closing motion card synced to final A-roll."
      }
    ],
    "ai_editability": {
      "score": 9,
      "tier": "high",
      "automated_pct": 88,
      "ai_handles": [
        "Detecting spoken numbers, steps, and chapter pivots from WhisperX word timestamps",
        "Auto-generating HyperFrames / HTML-rendered transparent chapter cards & stat animations",
        "Compositing overlays on exact word-hit timestamps with subtle click SFX",
        "Trimming silences >320ms and leveling mix to -14 LUFS"
      ],
      "human_handles": [
        "Picking the 4–6 highest-impact phrases to animate (avoiding clutter)"
      ],
      "recommended_stack": [
        "WhisperX Word Timestamps",
        "HyperFrames / Motion Studio",
        "FFmpeg"
      ],
      "ffmpeg_hint": "Composite transparent WebM/MOV motion cards at exact word timestamps + mechanical click SFX + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Word-Level Transcript & Beat Table",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Identify 3 chapter breaks and 6–8 hero numbers/phrases with exact ms timestamps."
      },
      {
        "step": 2,
        "title": "Render Motion Cards",
        "owner": "AI",
        "tool": "HyperFrames / Motion Studio",
        "instruction": "Render transparent chapter slates, counters, and 3-bullet summary cards."
      },
      {
        "step": 3,
        "title": "Assemble Clean A/B-Roll Spine",
        "owner": "AI",
        "tool": "FFmpeg / EDL",
        "instruction": "Cut silences >320ms, add 400ms L-cuts, and weave 35% B-roll."
      },
      {
        "step": 4,
        "title": "Composite Cards & SFX Hits",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Overlay rendered motion cards on exact spoken-word timestamps with subtle -18 dB SFX ticks."
      },
      {
        "step": 5,
        "title": "Restraint Review",
        "owner": "Human",
        "tool": "Playthrough",
        "instruction": "Ensure graphics reinforce the story instead of crowding the face."
      }
    ],
    "preshoot_checklist": [
      "Frame A-roll slightly left or right on key explanations so motion graphics have clean space",
      "Say clear chapter transitions or numbers cleanly so word-timestamp triggers hit sharply",
      "Capture dark/moody or clean uncluttered backgrounds that pair well with sharp cards",
      "Leave 1s pauses before big topic pivots for clean chapter slate insertion"
    ],
    "avoid": [
      "Animating EVERY single sentence: reserve motion cards for the 10–15% hero moments",
      "Clashing neon comic templates over calm realistic footage",
      "Covering your eyes or mouth with floating stat cards"
    ],
    "hooks": [
      {
        "visual": "Handheld A-roll speaking -> hard hit into full-screen Motion Studio card",
        "spoken": "We ran 14 experiments this month and only two actually moved revenue."
      },
      {
        "visual": "Walking into studio -> floating animated stat badge pops beside head",
        "spoken": "Here is the exact breakdown of what changed from $0 to this month."
      },
      {
        "visual": "Desk shot with clean negative space -> 1.6s chapter slate slam",
        "spoken": "If you're stuck on step two, this visual breakdown will save you a month."
      }
    ],
    "music_brief": {
      "bpm_range": "92–116 BPM",
      "genres": [
        "Modern editorial electronic",
        "Warm corporate-free indie",
        "Minimal rhythmic synth"
      ],
      "search_keywords": [
        "clean editorial motion beat",
        "modern case study instrumental"
      ],
      "sfx_kit": [
        "Mechanical click/thud at -18 dB on card entries",
        "Subtle chapter slate hit"
      ]
    },
    "gear_matrix": {
      "phone_setup": "4K30 tripod/handheld A-roll framed off-center (rule of thirds) leaving room for floating cards",
      "pro_setup": "24-35mm f/2.8 4K30 + soft key light + HyperFrames / Motion Studio overlay pipeline",
      "mic_rule": "Crisp close mic so WhisperX word-timestamps align within <30ms for exact card hits",
      "lighting_rule": "Clean contrasty lighting with uncluttered background so crisp motion cards stand out",
      "shutter_rule": "1/60s at 30fps"
    },
    "packaging": {
      "title_formula": "How We [Achieved Specific Result] (Full Breakdown)",
      "thumbnail_formula": "Creator portrait on left + clean high-contrast UI/stat card on right",
      "first_5s_match": "Trigger the first hero stat/title card inside the opening 5 seconds."
    },
    "era": "2024-2026-vertical-ai-native",
    "creators": {
      "primary": "Cleo Abram",
      "also_like": [
        "Motion Studio / HyperFrames"
      ],
      "role": "Motion-Annotated Educator",
      "youtube_url": "https://www.youtube.com/@CleoAbram",
      "why_famous": "Upgrades everyday vlogs with crisp kinetic chapter cards, animated stat counters, and word-synced callouts.",
      "signature_moves": [
        "1.6s kinetic chapter slates",
        "Word-synced stat pops",
        "Side negative-space framing",
        "Mechanical -18 dB clicks"
      ]
    },
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Cleo Abram",
        "handle": "@cleoabram",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "IiccMHqXxVo",
      "title": "So You Just Cut A Deep Sea Internet Cable",
      "channel": "Cleo Abram",
      "url": "https://www.youtube.com/watch?v=IiccMHqXxVo",
      "thumbnail_url": "https://i.ytimg.com/vi/IiccMHqXxVo/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Clean chapter cards, optimistic curiosity pacing, and crisp visual explainers."
    },
    "color_palette": [
      {
        "name": "Deep Slate",
        "role": "shadows",
        "hex": "#10141B"
      },
      {
        "name": "Cool Studio",
        "role": "midtones",
        "hex": "#4D5D75"
      },
      {
        "name": "Crisp Paper",
        "role": "highlights",
        "hex": "#F4F6FA"
      },
      {
        "name": "Signal Lime",
        "role": "accent",
        "hex": "#A3E635"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Broadcast",
      "temp_shift": "-50K",
      "contrast": "+14",
      "saturation": "+8",
      "grain_pct": 0,
      "reference_lut": "Modern Explainer Crisp"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#0B0B0C",
      "bg_color": "#F4F6FA",
      "safe_zone_bottom_pct": 14,
      "position": "lower-third",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Auto-captions 5 words/line. Trim silences over 320ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 3.5s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-17.fcpxml for beat markers. Apply Modern Explainer Crisp (-50K, contrast +14).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-18",
    "slug": "week-in-5-minutes",
    "name": "Condensed Week-in-5-Minutes Recap",
    "family": "hybrid-ai-native",
    "tagline": "7 days of messy phone clips compressed by AI into a crisp 5-minute Mon–Sun story.",
    "best_for": [
      "Busy founders and creators who shoot 30 random clips all week with zero edit time",
      "Consistent Sunday recap series across YouTube or X",
      "Maximum output-to-effort ratio when pairing AI curation with 15-min VO"
    ],
    "reference_feel": "Tight weekly chronicle: clean Mon–Sun day tags, rapid best-of-day highlights, and one overarching narrative voiceover.",
    "format": {
      "aspect": "16:9",
      "resolution": "1920x1080",
      "fps": 30,
      "runtime_sec": {
        "min": 210,
        "ideal": 300,
        "max": 420
      },
      "platforms": [
        "YouTube",
        "X"
      ],
      "retention_curve": "Daily progression creates built-in forward momentum ('what happened by Friday?')."
    },
    "effort": "solo-phone",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.4,
      "cuts_per_min": 25,
      "max_static_shot_sec": 4.5,
      "silence_trim_ms": 240,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 300,
      "primary_transition": "day-marker card (MON -> TUE -> WED) + hard cut",
      "rhythm_note": "Each day gets 30–50 seconds max unless a major event earns 75s; let VO carry across clips while key live soundbites punch through."
    },
    "shot_recipe": {
      "a_roll_pct": 25,
      "b_roll_pct": 65,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        1.5,
        3
      ],
      "lens_feel": "Phone 1x/0.5x mix + occasional desk/screen clip",
      "camera_movement": "Mixed handheld life clips, quick selfies, event snippets",
      "framing_notes": "Shoot horizontal all week if targeting YouTube 16:9 (or pillarbox intentionally cleanly only for rare 9:16 texts/clips)."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -9,
      "sfx_density": "sparse",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Weekly VO unifies mixed phone mics; punch in raw clip audio cleanly for funny/important 3–6s live soundbites."
    },
    "visual_rules": {
      "color_grade": "Clean auto-normalize exposure/white-balance across mixed phone scenes",
      "caption_enabled": false,
      "caption_style": "Minimalist Mon–Sun corner pill + key event label",
      "caption_placement": "Top-left day pill (MON · 01)",
      "max_words_per_line": 4,
      "chapter_cards": "Yes: crisp 0.6s Mon–Sun day divider badges"
    },
    "beats": [
      {
        "id": "week-premise",
        "label": "The Week's Headline",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Summarize the week's main goal or surprise outcome in 25 seconds.",
        "camera": "Best 5 clips from the week flashed rapidly",
        "cut_rule": "1.4s cuts into clean title",
        "audio_cue": "Opening VO thesis sentence",
        "ai_instruction": "Pick peak visual clip from Mon–Sun to preview the week's central arc."
      },
      {
        "id": "mon-wed-build",
        "label": "Mon–Wed (Momentum)",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 45,
        "goal": "Cover early-week work, setups, and seeds planted.",
        "camera": "Chronological phone clips sorted by EXIF weekday",
        "cut_rule": "2.3s ASL; clean MON / TUE / WED corner pills",
        "audio_cue": "Upbeat steady bed at -20 dB under VO",
        "ai_instruction": "Bucket Mon/Tue/Wed clips by EXIF weekday; select top 2.2s window per clip."
      },
      {
        "id": "thu-fri-turn",
        "label": "Thu–Fri (Crunch / Turn)",
        "color_role": "turn",
        "pct_start": 45,
        "pct_end": 78,
        "goal": "Highlight the mid/late-week curveball, launch, or peak live moment.",
        "camera": "Live room audio soundbite + screen/field proof",
        "cut_rule": "Pause VO to let 5–10s live raw clip audio play cleanly",
        "audio_cue": "Fade VO briefly for live room moment; music drops if tense",
        "ai_instruction": "Detect highest-energy live speech clips from Thu–Fri to drop in as un-narrated live moments."
      },
      {
        "id": "weekend-lesson",
        "label": "Weekend & Next Week",
        "color_role": "payoff",
        "pct_start": 78,
        "pct_end": 100,
        "goal": "Land the Sunday decompression + honest 1-sentence lesson for next week.",
        "camera": "Relaxed weekend B-roll + 15s direct camera wrap",
        "cut_rule": "Slow gently to 3.2s holds on final 30s; hard wrap",
        "audio_cue": "Warm outro swell",
        "ai_instruction": "Generate brief Sunday wrap and clean ending card."
      }
    ],
    "ai_editability": {
      "score": 10,
      "tier": "high",
      "automated_pct": 94,
      "ai_handles": [
        "Sorting an entire week's messy folder by EXIF weekday (Mon–Sun)",
        "Auto-generating a tight 700-word weekly VO script from your clip descriptions & transcripts",
        "Cutting each clip to its sharpest 1.5–3s window and generating MON–SUN day pills",
        "Ducking music (-20 dB) around VO and punching in raw live soundbites",
        "Auto-normalizing exposure/white balance across wildly different lighting"
      ],
      "human_handles": [
        "Recording the 4-minute VO script in one sitting on Sunday night"
      ],
      "recommended_stack": [
        "EXIF + Gemini Vision",
        "WhisperX",
        "HyperFrames",
        "FFmpeg"
      ],
      "ffmpeg_hint": "EXIF weekday clustering -> best 2s clip trims -> day pill overlays -> auto color normalize -> loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Dump Folder & Sort Mon–Sun",
        "owner": "AI",
        "tool": "EXIF + Vision",
        "instruction": "Read all clip timestamps, discard accidental pocket clips, and bucket by weekday."
      },
      {
        "step": 2,
        "title": "Draft 5-Min Weekly VO Script",
        "owner": "AI",
        "tool": "LLM + Transcripts",
        "instruction": "Write a tight ~700-word narrative connecting the week's clips around 1 central arc."
      },
      {
        "step": 3,
        "title": "Trim Peak Windows & Add Day Pills",
        "owner": "AI",
        "tool": "FFmpeg + ASS",
        "instruction": "Extract sharpest 1.5–3s windows per clip and stamp MON..SUN corner pills."
      },
      {
        "step": 4,
        "title": "Sync VO + Live Soundbites",
        "owner": "AI",
        "tool": "WhisperX + FFmpeg",
        "instruction": "Align recorded Sunday VO to visuals while opening mic tracks for 3–6s live clips."
      },
      {
        "step": 5,
        "title": "Final Quick Review",
        "owner": "Human",
        "tool": "Playthrough",
        "instruction": "Check that any rare vertical clips are cleanly framed and publish."
      }
    ],
    "preshoot_checklist": [
      "Dump every clip from the week into ONE folder (`week-XX-raw`): AI handles the sorting",
      "Film horizontal (16:9) all week if publishing on YouTube",
      "Whenever something funny or intense happens, capture 10s with audio so AI can drop it in live",
      "Jot 1 sentence each night in Notes on what actually mattered that day"
    ],
    "avoid": [
      "Spending 40 seconds on a Tuesday morning coffee when nothing happened Tuesday",
      "Mixing 16:9 and 9:16 with ugly raw black sidebars instead of clean blurred/split framing",
      "Recording a tired, low-energy VO reading word-for-word like a robot"
    ],
    "hooks": [
      {
        "visual": "5 rapid 1.4s clips spanning Mon–Sun -> MON · 01 badge",
        "spoken": "Monday started with a broken server, and by Friday we shipped to 500 users."
      },
      {
        "visual": "Quick flash of worst snag + best win -> calm Sunday desk",
        "spoken": "Seven days of raw phone clips compressed into five honest minutes."
      },
      {
        "visual": "Coffee Monday -> stage/launch Friday cut",
        "spoken": "Here is everything that actually moved the needle this week."
      }
    ],
    "music_brief": {
      "bpm_range": "98–120 BPM",
      "genres": [
        "Driving indie chill-hop",
        "Upbeat lo-fi synth",
        "Clean montage groove"
      ],
      "search_keywords": [
        "weekly recap instrumental",
        "upbeat montage chill beat"
      ],
      "sfx_kit": [
        "Subtle day-pill tick",
        "Brief clean pause before live room soundbites"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Horizontal 16:9 phone capture all week dumped into 1 folder + Sunday desk mic for 4-min VO",
      "pro_setup": "Any pocket cam + desktop mic for Sunday recap narration",
      "mic_rule": "Shoot horizontal phone clips with audio on so live Thu/Fri moments punch through cleanly",
      "lighting_rule": "Mixed real-world lighting; let AI auto-normalize exposure/white balance across the week",
      "shutter_rule": "30fps across all phone clips for uniform timeline sync"
    },
    "packaging": {
      "title_formula": "Week [XX]: [Biggest Event or Lesson] in 5 Minutes",
      "thumbnail_formula": "1 strong real-world week photo + clean monospace 'WEEK XX' pill",
      "first_5s_match": "Flash the week's main highlight + headline VO within 4 seconds."
    },
    "era": "2013-2016-daily",
    "creators": {
      "primary": "Ali Abdaal",
      "also_like": [
        "Lexi Hidalgo",
        "Monet McMichael"
      ],
      "role": "Weekly Digest & Productivity Vlogger",
      "youtube_url": "https://www.youtube.com/@aliabdaal",
      "why_famous": "Turns dense weeks of work, learning, and travel into calm structured recaps.",
      "signature_moves": [
        "MON-SUN corner labels",
        "Clean Sunday VO glue",
        "Key takeaway chapter cards",
        "Balanced desk/life B-roll"
      ]
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Ali Abdaal",
        "handle": "@aliabdaal",
        "platform": "Instagram"
      },
      {
        "name": "Monet McMichael",
        "handle": "@monetmcmichael",
        "platform": "TikTok"
      }
    ],
    "reference_video": {
      "youtube_id": "nR80VkXyjYE",
      "title": "The Only Time Management Video You'll Ever Need",
      "channel": "Ali Abdaal",
      "url": "https://www.youtube.com/watch?v=nR80VkXyjYE",
      "thumbnail_url": "https://i.ytimg.com/vi/nR80VkXyjYE/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Structured weekday digest with clean corner day labels and calm voiceover."
    },
    "color_palette": [
      {
        "name": "Desk Dark",
        "role": "shadows",
        "hex": "#16181D"
      },
      {
        "name": "Warm Studio",
        "role": "midtones",
        "hex": "#686B70"
      },
      {
        "name": "Clean Soft",
        "role": "highlights",
        "hex": "#F7F7F5"
      },
      {
        "name": "Calendar Teal",
        "role": "accent",
        "hex": "#2DD4BF"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Daylight",
      "temp_shift": "+120K",
      "contrast": "+8",
      "saturation": "+2",
      "grain_pct": 0,
      "reference_lut": "Clean Creator Studio"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 600,
      "text_color": "#F3F3F1",
      "bg_color": "#141416",
      "safe_zone_bottom_pct": 12,
      "position": "top-left-badge",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Auto-captions 4 words/line. Trim silences over 240ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 2.4s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-18.fcpxml for beat markers. Apply Clean Creator Studio (+120K, contrast +8).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-19",
    "slug": "raw-gym-monologue",
    "name": "Raw Gym / Car Uncut Monologue",
    "family": "raw-conversational",
    "tagline": "Long-form unvarnished post-workout or parked-car truth: slow cuts, zero music, raw breath & grit.",
    "best_for": [
      "Deep unfiltered philosophical/founder thoughts after training or heavy work",
      "Creators building hardcore loyal audiences who hate flashy edits",
      "Zero-prep 15–25 minute uploads recorded in one take on a phone"
    ],
    "reference_feel": "Unpolished direct-to-lens confession: zero background music, steady eye contact, raw room/gym echo, and minimal cuts.",
    "format": {
      "aspect": "16:9",
      "resolution": "1920x1080",
      "fps": 30,
      "runtime_sec": {
        "min": 600,
        "ideal": 1080,
        "max": 1800
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Slow warm burn; viewers treat it like an intimate 1-on-1 podcast they watch while working or driving."
    },
    "effort": "solo-phone",
    "pacing": "slow",
    "cut_rules": {
      "avg_shot_length_sec": 11.5,
      "cuts_per_min": 5,
      "max_static_shot_sec": 28,
      "silence_trim_ms": 1200,
      "filler_word_removal": "keep",
      "j_l_cut_offset_ms": 0,
      "primary_transition": "straight unmasked jump cut only on major thought pauses",
      "rhythm_note": "Do NOT chop every pause: let the speaker think out loud, catch a breath, and land the thought organically."
    },
    "shot_recipe": {
      "a_roll_pct": 92,
      "b_roll_pct": 8,
      "screen_or_graphic_pct": 0,
      "b_roll_hold_sec": [
        3,
        6
      ],
      "lens_feel": "24mm phone lens propped on dash, gym bench, or steering wheel",
      "camera_movement": "Static propped frame + occasional handheld repositioning",
      "framing_notes": "Raw eye-level framing; embrace imperfect real-life sweat, hoodie, or car interior without studio staging."
    },
    "audio_rules": {
      "target_lufs": -14.5,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -99,
      "music_bed_db_solo": -99,
      "sfx_density": "none",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Zero music, zero SFX. Apply gentle wind/AC de-noise only if distracting; preserve natural vocal grit and room acoustics."
    },
    "visual_rules": {
      "color_grade": "Raw natural SDR contrast: no teal-and-orange LUT",
      "caption_enabled": false,
      "caption_style": "None (optional single 4-second topic title at 0:00 only)",
      "caption_placement": "Lower-left subtle text if used",
      "max_words_per_line": 6,
      "chapter_cards": "None: YouTube description timestamps only"
    },
    "beats": [
      {
        "id": "raw-premise",
        "label": "Immediate Honest Premise",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "State the raw realization or internal conflict right away without apologizing for the setting.",
        "camera": "Single propped eye-level frame",
        "cut_rule": "Trim only the 3s phone-propping setup; keep natural opening breath",
        "audio_cue": "Pure natural voice & room tone",
        "ai_instruction": "Trim only physical camera-placement wobble at start; begin on first complete thought."
      },
      {
        "id": "deep-unpack",
        "label": "Long-Form Unpack",
        "color_role": "aroll",
        "pct_start": 10,
        "pct_end": 82,
        "goal": "Explore the core tension from personal experience with zero rush.",
        "camera": "Continuous A-roll + 1–2 short real-life cutaway glimpses",
        "cut_rule": "11.5s ASL; only remove dead silences >1200ms or accidental interruptions",
        "audio_cue": "Zero music; gentle vocal leveling at -14.5 LUFS",
        "ai_instruction": "Remove only >1200ms pauses and off-topic interruptions; never chop thinking pauses."
      },
      {
        "id": "grounded-close",
        "label": "Quiet Landing",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Distill the final takeaway and hit stop without begging for subscribers.",
        "camera": "Steady direct eye-line",
        "cut_rule": "Hold final 1.5s pause before clean cut out",
        "audio_cue": "Natural room tone fade",
        "ai_instruction": "Keep final summary intact; trim hand reaching to stop recording."
      }
    ],
    "ai_editability": {
      "score": 9,
      "tier": "high",
      "automated_pct": 94,
      "ai_handles": [
        "Trimming camera-prop setup, hand reach at end, and rare >1.2s dead air",
        "Cleaning light car/AC background hum while preserving raw voice grit",
        "Generating YouTube chapter timestamps from transcript pivots",
        "Mastering loudness cleanly to -14.5 LUFS"
      ],
      "human_handles": [
        "Deciding if any overly sensitive real-world name/story should be snipped"
      ],
      "recommended_stack": [
        "WhisperX",
        "Gentle Denoise (RNNoise)",
        "FFmpeg"
      ],
      "ffmpeg_hint": "silenceremove=1.2s + light highpass=f=75 + loudnorm=I=-14.5:TP=-1"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Trim Start/End Camera Handling",
        "owner": "AI",
        "tool": "Vision + Audio",
        "instruction": "Remove phone propping wobble at start and hand-reach at end."
      },
      {
        "step": 2,
        "title": "Conservative Silence Pass",
        "owner": "AI",
        "tool": "WhisperX + FFmpeg",
        "instruction": "Cut only true dead air >1200ms and external interruptions; preserve natural pauses."
      },
      {
        "step": 3,
        "title": "Light Hum Cleanup & LUFS",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Apply gentle highpass (75 Hz) and normalize to -14.5 LUFS with zero music."
      },
      {
        "step": 4,
        "title": "Generate YT Chapter Timestamps",
        "owner": "AI",
        "tool": "LLM",
        "instruction": "Output 4–6 clean timestamp labels for the YouTube description."
      },
      {
        "step": 5,
        "title": "Privacy Spot Check",
        "owner": "Human",
        "tool": "Quick Scrub",
        "instruction": "Verify no unintended private details were left in."
      }
    ],
    "preshoot_checklist": [
      "Prop the phone steady on steering wheel/gym bag at eye level: not pointing up from your lap",
      "Turn car AC fan down to 1 or off while parked so mic stays clean",
      "Talk directly like you're leaving a voice memo for one smart friend",
      "Skip 'hey guys welcome back': start straight with what's on your mind"
    ],
    "avoid": [
      "Chopping every 300ms pause into robotic hyper-edited jump cuts",
      "Adding epic motivational piano music underneath a raw real talk",
      "Filming while driving unsafely (park first)"
    ],
    "hooks": [
      {
        "visual": "Propped car frame, seat leaned slightly back, direct eye contact",
        "spoken": "I just had a realization in the middle of my set that changed how I'm thinking about all of next year."
      },
      {
        "visual": "Gym corner bench, slightly out of breath, honest smile",
        "spoken": "Nobody actually talks about how boring the middle part gets once the hype wears off."
      },
      {
        "visual": "Parked night car dashboard glow",
        "spoken": "If you're doing everything right on paper and still feel behind, listen to this for five minutes."
      }
    ],
    "music_brief": {
      "bpm_range": "0 BPM: NO MUSIC",
      "genres": [
        "None: pure raw voice & natural room tone"
      ],
      "search_keywords": [
        "no music"
      ],
      "sfx_kit": [
        "None"
      ]
    },
    "gear_matrix": {
      "phone_setup": "16:9 horizontal rear or front phone propped steady + wireless clip mic (or quiet car)",
      "pro_setup": "Not needed: phone simplicity IS the credibility of this format",
      "mic_rule": "Car parked with AC off sounds surprisingly studio-clean; outdoors use clip lav",
      "lighting_rule": "Natural windshield daylight or gym ambient: zero ring lights",
      "shutter_rule": "Default 30fps"
    },
    "packaging": {
      "title_formula": "raw talk on [uncomfortable truth / real life topic] (lowercase or plain)",
      "thumbnail_formula": "Unposed candid frame straight from the video, zero big red arrows or fake expression",
      "first_5s_match": "Start speaking mid-truth immediately with zero polish."
    },
    "era": "2021-2025-anti-vlog-retention",
    "creators": {
      "primary": "Sam Sulek",
      "also_like": [
        "Raw Lifting Monologues"
      ],
      "role": "Uncut Monologue Pioneer",
      "youtube_url": "https://www.youtube.com/@sam_sulek",
      "why_famous": "Proved 20-minute raw parked-car & gym talks with ZERO music or flashy edits beat over-produced hype.",
      "signature_moves": [
        "Zero background music",
        "11.5s natural uncut holds",
        "Parked-car intimacy",
        "Real breathing kept"
      ]
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Sam Sulek",
        "handle": "@sam_sulek",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "I3wI-DWb0Vg",
      "title": "Light Shoulder Pump",
      "channel": "Sam Sulek",
      "url": "https://www.youtube.com/watch?v=I3wI-DWb0Vg",
      "thumbnail_url": "https://i.ytimg.com/vi/I3wI-DWb0Vg/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Raw parked-car and gym holds with zero background music."
    },
    "color_palette": [
      {
        "name": "Gym Shadow",
        "role": "shadows",
        "hex": "#141414"
      },
      {
        "name": "Car Interior",
        "role": "midtones",
        "hex": "#504E4B"
      },
      {
        "name": "Overhead Bulb",
        "role": "highlights",
        "hex": "#E5E2DC"
      },
      {
        "name": "Raw Chalk",
        "role": "accent",
        "hex": "#D4D4D8"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Unedited Natural",
      "temp_shift": "0K",
      "contrast": "+2",
      "saturation": "0",
      "grain_pct": 0,
      "reference_lut": "No LUT (Raw Camera)"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 400,
      "text_color": "#FFFFFF",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 10,
      "position": "none",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Auto-captions 6 words/line. Trim silences over 1200ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 11.5s and -14.5 LUFS.",
      "resolve": "Import /fcpxml/V-19.fcpxml for beat markers. Apply No LUT (Raw Camera) (0K, contrast +2).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14.5"
    }
  },
  {
    "id": "V-20",
    "slug": "zoom-cut-comedy-diary",
    "name": "Self-Aware Zoom-Cut Comedy Diary",
    "family": "high-retention-youtube",
    "tagline": "Fast deadpan punch-ins, self-roasting white text overlays, mundane errands turned hilarious.",
    "best_for": [
      "Witty solo creators who turn normal errands, cooking, and life fails into comedy",
      "Personality channels thriving on sarcastic inner-monologue editing",
      "Solo filming without needing a crew or crazy budget"
    ],
    "reference_feel": "Dry self-aware YouTube comedy diary: rapid 130% crop zooms on awkward silences, centered sarcastic editor notes, and snappy pacing.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 30,
      "runtime_sec": {
        "min": 420,
        "ideal": 660,
        "max": 960
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Consistent laugh/pattern-interrupt spikes every 20–30 seconds."
    },
    "effort": "solo-phone",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.4,
      "cuts_per_min": 25,
      "max_static_shot_sec": 4.5,
      "silence_trim_ms": 190,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 200,
      "primary_transition": "hard cut + 130% sudden crop zoom on deadpan beats",
      "rhythm_note": "Cut sentences 2 frames early for comedic snappiness; use sudden silent 130% close-up zooms to roast yourself."
    },
    "shot_recipe": {
      "a_roll_pct": 58,
      "b_roll_pct": 30,
      "screen_or_graphic_pct": 12,
      "b_roll_hold_sec": [
        1.2,
        2.5
      ],
      "lens_feel": "24mm handheld/tripod 4K (gives sharp 135% digital zoom headroom)",
      "camera_movement": "Quick fridge/counter prop setups, walking selfie, ironic slow zoom-ins",
      "framing_notes": "Look directly into the lens for 1 full silent second after a dumb mistake so the editor zoom hits."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -10,
      "sfx_density": "moderate",
      "room_tone_keep": false,
      "beat_sync": false,
      "sound_notes": "Upbeat quirky jazz/bossa/funk bed that abruptly hard-cuts to dead silence whenever a self-roasting joke lands."
    },
    "visual_rules": {
      "color_grade": "Clean natural bright tones; brief black-and-white flash only for dramatic comedy bits",
      "caption_enabled": true,
      "caption_style": "Short sarcastic white-on-black or clean bold center editor-note popups",
      "caption_placement": "Center or upper-center for 1.2s editor roast tags",
      "max_words_per_line": 5,
      "chapter_cards": "Ironic lowercase title cards"
    },
    "beats": [
      {
        "id": "petty-hook",
        "label": "Absurd Micro-Problem Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Turn a tiny relatable annoyance or dumb decision into an urgent hilarious mission.",
        "camera": "Tight kitchen/car frame -> 130% deadpan zoom",
        "cut_rule": "1.8s fast setup ending on silent self-roast zoom",
        "audio_cue": "Quirky groove cuts dead for 0.8s punchline",
        "ai_instruction": "Open on sharpest self-deprecating line; apply 130% crop zoom on trailing pause."
      },
      {
        "id": "errand-escalation",
        "label": "Errands & Inner Monologue",
        "color_role": "aroll",
        "pct_start": 10,
        "pct_end": 55,
        "goal": "Weave 2–3 everyday tasks with dry commentary and ironic visual receipts.",
        "camera": "Counter tripod + store/car handheld + B-roll inserts",
        "cut_rule": "25 cuts/min; trim gaps to 190ms except deliberate deadpan stares",
        "audio_cue": "Upbeat bossa/jazz loop ducked to -20 dB",
        "ai_instruction": "Alternate 100% and 128% zoom on comedic emphasis words; insert sarcastic text overlays."
      },
      {
        "id": "minor-disaster",
        "label": "The Petty Disaster",
        "color_role": "turn",
        "pct_start": 55,
        "pct_end": 82,
        "goal": "Something minor goes wrong (burnt food, wrong order, locked out) and gets treated like a movie tragedy.",
        "camera": "Handheld close-up on disaster + dramatic silent stare",
        "cut_rule": "Rapid 1.5s back-and-forth cuts -> 2s frozen zoom stare",
        "audio_cue": "Abrupt music stop + optional soft dramatic violin/silence",
        "ai_instruction": "Detect frustration moment; mute music completely and add B&W flash/zoom if ironic."
      },
      {
        "id": "anti-climax-exit",
        "label": "Dry Payoff & Cut",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Resolve the trivial mission and cut out on a stray dry joke.",
        "camera": "Desk/couch medium shot",
        "cut_rule": "Smash cut mid-reaction on final joke",
        "audio_cue": "Music abruptly ends on last line",
        "ai_instruction": "Cut right after final punchline; strip generic sign-offs."
      }
    ],
    "ai_editability": {
      "score": 8,
      "tier": "high",
      "automated_pct": 80,
      "ai_handles": [
        "Cutting dialogue down to 190ms crisp snappy pacing",
        "Auto-applying 128%–135% 4K punch-in zooms on reaction pauses and punchlines",
        "Generating sarcastic editor-note text overlays from transcript humor",
        "Automated music mutes on awkward pause markers"
      ],
      "human_handles": [
        "Fine-tuning exact comedic timing (sometimes 4 frames makes or breaks a deadpan cut)"
      ],
      "recommended_stack": [
        "WhisperX",
        "LLM Comedy Marker",
        "FFmpeg",
        "Resolve / Premiere"
      ],
      "ffmpeg_hint": "silenceremove=0.19s + dynamic 1.3x crop zoom on punchline windows + audio mute gaps + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Tighten Dialogue to 190ms",
        "owner": "AI",
        "tool": "WhisperX + FFmpeg",
        "instruction": "Trim dead air aggressively EXCEPT intentional 1s silent camera stares."
      },
      {
        "step": 2,
        "title": "Flag Punch-In & Roast Moments",
        "owner": "AI",
        "tool": "LLM",
        "instruction": "Pick 10–14 sarcastic remarks for 130% crop zooms and short center text notes."
      },
      {
        "step": 3,
        "title": "Drop Music on Awkward Beats",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Hard-mute music bed for 1–2s during self-roast pauses."
      },
      {
        "step": 4,
        "title": "Mix & Normalize",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Level full timeline to -14 LUFS with crisp voice presence."
      },
      {
        "step": 5,
        "title": "Comedy Frame Nudge",
        "owner": "Human",
        "tool": "NLE",
        "instruction": "Nudge 4–5 punchline cuts by 3–5 frames for maximum dry timing."
      }
    ],
    "preshoot_checklist": [
      "Shoot in 4K so 135% comedy punch-in zooms stay razor sharp",
      "Hold an awkward straight face at the lens for 1.5s whenever something goes slightly wrong",
      "Put the camera inside funny mundane spots (fridge shelf, microwave, car floor)",
      "Keep dry observations concise: one punchy sentence beats three"
    ],
    "avoid": [
      "Overusing loud cartoon boing/vine-boom SFX on every single zoom",
      "Laughing at your own deadpan stare before holding it 1 second",
      "Letting dull unfunny errand walking drag past 5 seconds"
    ],
    "hooks": [
      {
        "visual": "Camera sitting inside fridge looking out at tired creator",
        "spoken": "I have $14, half an onion, and zero self-control: let's make dinner."
      },
      {
        "visual": "130% zoom onto crooked shelf/spill",
        "spoken": "How to turn a five-minute errand into a four-hour identity crisis."
      },
      {
        "visual": "Holding broken coffee lid in parking lot",
        "spoken": "Today is off to an incredible start and I haven't even turned the car on."
      }
    ],
    "music_brief": {
      "bpm_range": "102–126 BPM",
      "genres": [
        "Quirky bossa nova",
        "Plucky indie jazz",
        "Playful upright bass"
      ],
      "search_keywords": [
        "quirky comedy bossa",
        "dry humor jazz groove",
        "upbeat errand funk"
      ],
      "sfx_kit": [
        "Abrupt music silence (strongest comedy tool)",
        "Subtle tape-stop",
        "Rare crisp pop on text notes"
      ]
    },
    "gear_matrix": {
      "phone_setup": "4K30 phone + MagSafe mount (fridge/mirror/car) + small lav mic",
      "pro_setup": "24mm f/2.8 4K30 on tiny tabletop tripod + mini shotgun",
      "mic_rule": "Clean close mic so whispered sarcastic side-comments read clearly",
      "lighting_rule": "Bright everyday room lighting: comedy needs clear facial expressions",
      "shutter_rule": "1/60s at 30fps"
    },
    "packaging": {
      "title_formula": "a totally normal day except [absurd mundane twist]",
      "thumbnail_formula": "Unflattering/funny candid freeze frame + 2–3 lowercase dry text words",
      "first_5s_match": "Hit the first dry joke + 130% punch-in inside the opening 5 seconds."
    },
    "era": "2021-2025-anti-vlog-retention",
    "creators": {
      "primary": "Emma Chamberlain",
      "also_like": [
        "Dry Comedy Vloggers"
      ],
      "role": "Anti-Vlogger Icon",
      "youtube_url": "https://www.youtube.com/@emmachamberlain",
      "why_famous": "Redefined Gen-Z YouTube vlogging with messy authenticity, 130% deadpan zooms, and hilarious self-roasts.",
      "signature_moves": [
        "130% deadpan crop zoom",
        "Sarcastic center roast text",
        "Fridge/awkward angles",
        "Abrupt music mutes"
      ]
    },
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Emma Chamberlain",
        "handle": "@emmachamberlain",
        "platform": "Instagram"
      },
      {
        "name": "KallMeKris",
        "handle": "@kallmekris",
        "platform": "TikTok"
      }
    ],
    "reference_video": {
      "youtube_id": "IrKUfT6Br0A",
      "title": "AN ACCURATE COACHELLA VLOG",
      "channel": "emma chamberlain",
      "url": "https://www.youtube.com/watch?v=IrKUfT6Br0A",
      "thumbnail_url": "https://i.ytimg.com/vi/IrKUfT6Br0A/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Deadpan 130% crop zooms, dry center text roasts, and abrupt audio mutes."
    },
    "color_palette": [
      {
        "name": "Lo-Fi Black",
        "role": "shadows",
        "hex": "#181615"
      },
      {
        "name": "Coffee Warm",
        "role": "midtones",
        "hex": "#8F7762"
      },
      {
        "name": "Flash White",
        "role": "highlights",
        "hex": "#F6F3EC"
      },
      {
        "name": "Roast Acid",
        "role": "accent",
        "hex": "#EAB308"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Casual Warm",
      "temp_shift": "+180K",
      "contrast": "+10",
      "saturation": "-2",
      "grain_pct": 7,
      "reference_lut": "Candid Film Snapshot"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 16,
      "position": "center-roast",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Auto-captions 5 words/line. Trim silences over 190ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 2.4s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-20.fcpxml for beat markers. Apply Candid Film Snapshot (+180K, contrast +10).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    },
    "secondary_video": {
      "youtube_id": "22eIG1wpe_c",
      "title": "EMMA'S LEGENDARY COFFEE RECIPE",
      "channel": "emma chamberlain",
      "url": "https://www.youtube.com/watch?v=22eIG1wpe_c",
      "thumbnail_url": "https://i.ytimg.com/vi/22eIG1wpe_c/maxresdefault.jpg"
    }
  },
  {
    "id": "V-21",
    "slug": "speed-ramp-broll-gear",
    "name": "B-Roll Speed-Ramp Coffee & Gear",
    "family": "cinematic-story",
    "tagline": "Crisp 60fps->24fps speed-ramped tactile B-roll sequences paired with enthusiastic studio A-roll.",
    "best_for": [
      "Camera/tech creators, studio setups, coffee craft, and automotive/gear channels",
      "Showcasing physical products or craft with compelling motion energy",
      "Sponsor-ready high production value without a big crew"
    ],
    "reference_feel": "Precision filmmaker B-roll showcase: sweeping 120fps/60fps macro push-ins snapped into 24fps speed ramps synced to bass hits.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 300,
        "ideal": 510,
        "max": 780
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "High visual polish holds viewers through gear/process sequences between punchy A-roll commentary."
    },
    "effort": "planned",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 2.9,
      "cuts_per_min": 21,
      "max_static_shot_sec": 5.5,
      "silence_trim_ms": 260,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 400,
      "primary_transition": "speed-ramp whip / optical flow blur cut on beat",
      "rhythm_note": "Shoot B-roll at 60fps and time-warp fast-slow-fast (400% -> 40% -> 300%) across beat drops."
    },
    "shot_recipe": {
      "a_roll_pct": 42,
      "b_roll_pct": 50,
      "screen_or_graphic_pct": 8,
      "b_roll_hold_sec": [
        1.4,
        3.2
      ],
      "lens_feel": "24mm–50mm fast prime (f/1.4–f/2.0) for creamy background separation",
      "camera_movement": "Gimbal/handheld orbital push-ins, whip tilts, clean slider glides",
      "framing_notes": "Start/end every B-roll move with a deliberate whip or foreground object wipe so speed-ramps connect cleanly."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -19,
      "music_bed_db_solo": -7,
      "sfx_density": "heavy",
      "room_tone_keep": false,
      "beat_sync": true,
      "sound_notes": "Layer clean mechanical Foley (lens click, coffee tamper, switch snap) + subtle bass whooshes directly beneath speed-ramp curves."
    },
    "visual_rules": {
      "color_grade": "Rich commercial contrast, sculpted shadows, clean skin tones, subtle teal/amber studio accent",
      "caption_enabled": false,
      "caption_style": "Sleek minimalist gear/spec callout lines with thin hairline pointers",
      "caption_placement": "Clean lower-left or floating near product edge",
      "max_words_per_line": 5,
      "chapter_cards": "Sleek dark animated spec dividers"
    },
    "beats": [
      {
        "id": "hero-sequence",
        "label": "8-Second Hero B-Roll Sequence",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 9,
        "goal": "Dazzle visually in the first 8 seconds while stating what this setup/gear solves.",
        "camera": "4 rapid 60fps->24fps speed-ramped macro shots -> crisp studio A-roll",
        "cut_rule": "1.4s cuts synced to 4 snare/bass hits",
        "audio_cue": "Crisp whoosh + bass drop -> clean A-roll voice",
        "ai_instruction": "Build 4-clip beat-synced teaser sequence before cutting cleanly to studio A-roll."
      },
      {
        "id": "context-aroll",
        "label": "Why & Studio Setup",
        "color_role": "setup",
        "pct_start": 9,
        "pct_end": 28,
        "goal": "Explain the goal or workflow bottleneck in crisp, zero-fluff A-roll.",
        "camera": "Key-lit studio desk A-roll + 2 tight insert cutaways",
        "cut_rule": "Trim silences >260ms; L-cut 400ms into first process sequence",
        "audio_cue": "Music bed steady at -19 dB",
        "ai_instruction": "Keep A-roll explanations concise; insert spec callouts on named gear/metrics."
      },
      {
        "id": "tactile-montage",
        "label": "Craft / Gear B-Roll Sequence",
        "color_role": "broll",
        "pct_start": 28,
        "pct_end": 66,
        "goal": "Demonstrate the workflow or morning craft through rhythmic speed-ramped sequences.",
        "camera": "60fps macro pours, clicks, lighting changes, desk builds",
        "cut_rule": "Speed-ramp clips (fast entry -> 40% slow-mo hero -> fast exit) onto music beats",
        "audio_cue": "Music swells to -7 dB solo; layer crisp Foley clicks",
        "ai_instruction": "Detect 60fps clips and map speed-ramp curves + Foley hit markers to music downbeats."
      },
      {
        "id": "honest-verdict",
        "label": "Real-World Tradeoffs",
        "color_role": "turn",
        "pct_start": 66,
        "pct_end": 86,
        "goal": "Give an authentic pros/cons breakdown so the video feels helpful, not a commercial.",
        "camera": "Handheld test footage + honest A-roll",
        "cut_rule": "3.2s ASL; straightforward cuts",
        "audio_cue": "Pull music down to -21 dB for clear critique",
        "ai_instruction": "Create clean 2-column Pros/Tradeoffs visual overlay from transcript."
      },
      {
        "id": "final-beauty-exit",
        "label": "Hero Reveal & Clean Outro",
        "color_role": "payoff",
        "pct_start": 86,
        "pct_end": 100,
        "goal": "Show the finished setup in its best light and sign off sharply.",
        "camera": "Slow wide pull-back of studio/desk",
        "cut_rule": "Hold final pull-back 4s, resolve cleanly",
        "audio_cue": "Music swells to end hit",
        "ai_instruction": "Place cleanest wide beauty shot as closing frame."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 68,
      "ai_handles": [
        "Separating 24fps A-roll from 60fps B-roll automatically via ffprobe",
        "Trimming A-roll silences >260ms and building the spoken spine",
        "Beat-detecting music tracks and placing cut markers on downbeats",
        "Generating sleek hairline spec callouts and LUFS/ducking automation"
      ],
      "human_handles": [
        "Sculpting smooth optical-flow speed-ramp curves inside Resolve/Premiere",
        "Fine-tuning directional whip-pan blur frames and custom Foley whooshes"
      ],
      "recommended_stack": [
        "ffprobe FPS sorter",
        "WhisperX",
        "Beat Detector",
        "DaVinci Resolve / Premiere"
      ],
      "ffmpeg_hint": "ffprobe stream r_frame_rate==60 -> mark for speed-ramp + silenceremove=0.26s + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Auto-Separate 24fps vs 60fps",
        "owner": "AI",
        "tool": "ffprobe",
        "instruction": "Tag 24fps dialogue A-roll and 60fps B-roll clips into separate bins."
      },
      {
        "step": 2,
        "title": "Tighten A-Roll Spine",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Cut silences >260ms and align spoken points to beat slots."
      },
      {
        "step": 3,
        "title": "Generate Beat-Grid Markers",
        "owner": "AI",
        "tool": "Beat Detector + XML",
        "instruction": "Export Resolve/Premiere XML with music beat markers and suggested 60fps B-roll placements."
      },
      {
        "step": 4,
        "title": "Speed-Ramp & Foley Pass",
        "owner": "Human",
        "tool": "Resolve / Premiere",
        "instruction": "Sculpt 400%->40%->300% speed-ramp curves and tuck whoosh/click SFX underneath."
      },
      {
        "step": 5,
        "title": "Grade & Master Audio",
        "owner": "Human",
        "tool": "Resolve",
        "instruction": "Apply unified contrast grade and export at -14 LUFS."
      }
    ],
    "preshoot_checklist": [
      "Shoot ALL talking A-roll at 24fps (1/50s) and ALL tactile B-roll at 60fps (1/125s)",
      "Whip or sweep the camera cleanly at the start and end of every B-roll clip for ramp transitions",
      "Use clean practical backlighting or side light on glass/metal/coffee",
      "Record isolated clicks/snaps close up with mic for custom Foley"
    ],
    "avoid": [
      "Speed-ramping 24fps jittery footage down to 40% slow-mo (causes choppy frame blending)",
      "Pure B-roll flexing with zero useful insight or honest tradeoff",
      "Overpowering whooshes louder than the actual voice"
    ],
    "hooks": [
      {
        "visual": "4 rapid 60fps macro shots of coffee/gear snapping to bass hits",
        "spoken": "I rebuilt my entire workflow around three tiny changes: and cut setup time in half."
      },
      {
        "visual": "Orbital camera sweep around clean desk turning on practical lights",
        "spoken": "After testing twelve setups this year, this is the only one I'm keeping."
      },
      {
        "visual": "Hands snapping camera onto rig -> fast whip to studio wide",
        "spoken": "Why simple gear always beats a complicated rig when you're actually shipping."
      }
    ],
    "music_brief": {
      "bpm_range": "105–128 BPM",
      "genres": [
        "Bass-heavy future garage",
        "Crisp trap-soul instrumental",
        "Clean electronic percussion"
      ],
      "search_keywords": [
        "peter mckinnon style beat",
        "clean bass b-roll instrumental",
        "crisp snare future beats"
      ],
      "sfx_kit": [
        "Smooth cloth/air whoosh",
        "Mechanical shutter/latch click",
        "Subtle sub-bass drop"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Phone 4K60 B-roll mode + magnetic ND filter + smooth handheld push-ins",
      "pro_setup": "Mirrorless 4K60 B-roll / 4K24 A-roll + 24mm f/1.4 + variable ND + gimbal or heavy tripod",
      "mic_rule": "Studio condenser/shotgun boomed just out of frame for A-roll + handheld mic for Foley",
      "lighting_rule": "Soft side key light + rim/backlight to make metal, glass, and steam gleam",
      "shutter_rule": "1/50s for 24fps A-roll; 1/125s for 60fps speed-ramp B-roll"
    },
    "packaging": {
      "title_formula": "My [Year] Minimalist [Craft/Desk/Camera] Setup: What Actually Changed",
      "thumbnail_formula": "Moody rim-lit hero shot of the gear/desk + crisp 2-word label",
      "first_5s_match": "Open on the exact rim-lit hero shot via a clean 3-clip speed-ramp burst."
    },
    "era": "2015-2019-cinematic",
    "creators": {
      "primary": "Peter McKinnon",
      "also_like": [
        "Sam Kolder",
        "Matti Haapoja"
      ],
      "role": "Filmmaker Gear & B-Roll Icon",
      "youtube_url": "https://www.youtube.com/@PeterMcKinnon",
      "why_famous": "Standardized crisp 60fps->24fps speed ramps, coffee B-roll artistry, and bold Foley sound design.",
      "signature_moves": [
        "400%->40%->300% speed ramp",
        "Rim-lit macro coffee/gear",
        "Tactile click/whoosh Foley",
        "24fps A-roll / 60fps B-roll"
      ]
    },
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Peter McKinnon",
        "handle": "@petermckinnon",
        "platform": "Instagram"
      },
      {
        "name": "Sam Kolder",
        "handle": "@samkolder",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "5PXCa6RCG28",
      "title": "8 Camera HACKS in 90 SECONDS!",
      "channel": "Peter McKinnon",
      "url": "https://www.youtube.com/watch?v=5PXCa6RCG28",
      "thumbnail_url": "https://i.ytimg.com/vi/5PXCa6RCG28/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "60fps to 24fps speed ramps, crisp Foley snaps, and moody rim light."
    },
    "color_palette": [
      {
        "name": "Moody Espresso",
        "role": "shadows",
        "hex": "#12100E"
      },
      {
        "name": "Steel Teal",
        "role": "midtones",
        "hex": "#38525C"
      },
      {
        "name": "Rim Gold",
        "role": "highlights",
        "hex": "#F2E7D3"
      },
      {
        "name": "Amber Key",
        "role": "accent",
        "hex": "#D97706"
      }
    ],
    "lut_recipe": {
      "camera_profile": "C-Log2 / S-Log3",
      "temp_shift": "+150K",
      "contrast": "+22",
      "saturation": "+6",
      "grain_pct": 6,
      "reference_lut": "Moody Teal & Amber Print"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#F3F3F1",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 14,
      "position": "lower-third",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 5 words/line. Trim silences over 260ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 2.9s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-21.fcpxml for beat markers. Apply Moody Teal & Amber Print (+150K, contrast +22).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-22",
    "slug": "stranger-adventure",
    "name": "Stranger-Driven Adventure / Social Proof",
    "family": "high-retention-youtube",
    "tagline": "Dual-mic cold approaches, spontaneous human kindness, escalating dares, and real emotional stakes.",
    "best_for": [
      "Social experiments, networking adventures, street challenges, and travel quests",
      "Creators great at talking to strangers and turning awkwardness into warmth",
      "High shareability and emotional payoff episodes"
    ],
    "reference_feel": "Human-connection adventure: clear personal stakes, crisp dual-mic street dialogue, authentic rejections, and surprising wins.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 540,
        "ideal": 840,
        "max": 1260
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Spikes on every new stranger approach; rejection moments fuel empathy and keep viewers hooked for the breakthrough."
    },
    "effort": "planned",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.8,
      "cuts_per_min": 21,
      "max_static_shot_sec": 5.5,
      "silence_trim_ms": 210,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 350,
      "primary_transition": "approach -> interaction -> post-walk reaction cut",
      "rhythm_note": "Cut straight into the interaction mid-approach, include 2 real rejections early so the eventual 'yes' feels earned."
    },
    "shot_recipe": {
      "a_roll_pct": 52,
      "b_roll_pct": 38,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        1.5,
        3
      ],
      "lens_feel": "20mm–24mm wide so both creator and stranger fit comfortably at arm's length",
      "camera_movement": "Shoulder/handheld two-shot + quick self-debrief walking shots",
      "framing_notes": "Never shove a wide lens 6 inches into a stranger's face; shoot slightly off-axis two-shot."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -21,
      "music_bed_db_solo": -9,
      "sfx_density": "moderate",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Clean street dialogue is paramount: match lav + handheld mic levels cleanly; drop music during tense/kind stranger dialogue."
    },
    "visual_rules": {
      "color_grade": "Warm inviting daylight look; friendly natural skin tones",
      "caption_enabled": true,
      "caption_style": "Clean subtitles whenever strangers speak softly or in noisy streets",
      "caption_placement": "Lower-center clean white text with soft drop shadow",
      "max_words_per_line": 7,
      "chapter_cards": "Attempt / Milestone counter badges (ATTEMPT 04 · ACCEPTED)"
    },
    "beats": [
      {
        "id": "social-hook",
        "label": "Bold Social Premise + Tease",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 9,
        "goal": "Show one wild stranger reaction clip, then state the clear challenge rules.",
        "camera": "Street interaction flash -> direct walk-and-talk",
        "cut_rule": "2.0s cuts; state the mission inside 30s",
        "audio_cue": "Crisp street reaction -> upbeat groove",
        "ai_instruction": "Extract highest-surprise stranger reaction as 6s opener before mission A-roll."
      },
      {
        "id": "early-rejections",
        "label": "First Attempts & Rejections",
        "color_role": "setup",
        "pct_start": 9,
        "pct_end": 30,
        "goal": "Establish social awkwardness and prove rejections are real.",
        "camera": "Two-shot approaches + quick post-rejection laughs",
        "cut_rule": "Rapid 2.2s montage of 2–3 'no thank you' turns -> 1 real conversation",
        "audio_cue": "Playful stop-start music hits on rejections",
        "ai_instruction": "Tag short 'no' moments and assemble a brisk 15s rejection sequence with counter overlays."
      },
      {
        "id": "breakthrough-person",
        "label": "The Unexpected Connection",
        "color_role": "broll",
        "pct_start": 30,
        "pct_end": 68,
        "goal": "Follow the stranger who says yes and turns the day in an unexpected direction.",
        "camera": "Two-shot conversation + genuine environment B-roll",
        "cut_rule": "3.2s ASL; keep dialogue authentic with clean stranger subtitles",
        "audio_cue": "Warm acoustic/indie score enters under genuine story",
        "ai_instruction": "Transcribe and subtitle all stranger dialogue; preserve natural emotional pacing."
      },
      {
        "id": "climax-test",
        "label": "Final Big Ask / Twist",
        "color_role": "turn",
        "pct_start": 68,
        "pct_end": 86,
        "goal": "Push the mission one level further before time runs out.",
        "camera": "High-energy street approach + reaction close-ups",
        "cut_rule": "2.2s cuts; drop music right before the stranger answers",
        "audio_cue": "Silence gap right before final 'yes/no' answer",
        "ai_instruction": "Mute music 1.5s before key answer; resume upbeat swell on response."
      },
      {
        "id": "gratitude-close",
        "label": "Human Takeaway & Wrap",
        "color_role": "payoff",
        "pct_start": 86,
        "pct_end": 100,
        "goal": "Reflect on what strangers taught you today and leave viewers smiling.",
        "camera": "Golden hour walk-and-talk + quick flashback of people met",
        "cut_rule": "1.5s smiling flashback clips -> crisp warm ending",
        "audio_cue": "Warm emotional stem to end",
        "ai_instruction": "Build 6s closing portrait/smile montage from every stranger featured."
      }
    ],
    "ai_editability": {
      "score": 6,
      "tier": "assisted",
      "automated_pct": 64,
      "ai_handles": [
        "Transcribing and subtitling noisy street stranger dialogue accurately",
        "Tagging rejection bursts vs. deep conversations via speaker diarization",
        "Generating Attempt Counter overlays and closing stranger flashback montage",
        "Denoising street traffic and leveling dual mics to -14 LUFS"
      ],
      "human_handles": [
        "Social awareness & taste (removing awkwardness that feels mean vs. charming)",
        "Blurring faces of anyone who didn't want to be on camera"
      ],
      "recommended_stack": [
        "WhisperX Diarization",
        "Voice Isolation",
        "FFmpeg",
        "Resolve"
      ],
      "ffmpeg_hint": "Voice isolation + dual-mic loudness balance + ASS stranger subtitles + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Diarize Creator vs. Strangers",
        "owner": "AI",
        "tool": "WhisperX",
        "instruction": "Separate creator voice from stranger responses and generate clean street subtitles."
      },
      {
        "step": 2,
        "title": "Cluster Approaches & Rejections",
        "owner": "AI",
        "tool": "LLM",
        "instruction": "Tag Attempt #1..#N outcomes (Rejection, Short Chat, Breakthrough)."
      },
      {
        "step": 3,
        "title": "Build Counter Cards & Flashback",
        "owner": "AI",
        "tool": "HyperFrames / ASS",
        "instruction": "Overlay attempt numbers and pull smiling clips for closing recap."
      },
      {
        "step": 4,
        "title": "Denoise & Level Street Audio",
        "owner": "AI",
        "tool": "Voice Isolate + FFmpeg",
        "instruction": "Clean wind/traffic noise without making stranger voices robotic."
      },
      {
        "step": 5,
        "title": "Consent & Empathy Pass",
        "owner": "Human",
        "tool": "NLE",
        "instruction": "Verify everyone shown clearly consented and pacing feels warm, never pushy."
      }
    ],
    "preshoot_checklist": [
      "Carry a clean handheld wireless mic (or clip-on) so strangers hear you and viewers hear them",
      "Ask clearly with warmth + get verbal/camera consent before deep filming",
      "Debrief straight to camera right after every interaction while adrenaline is fresh",
      "Shoot wide 24mm so body language and street environment stay visible"
    ],
    "avoid": [
      "Harassing uncomfortable strangers for clickbait tension",
      "Inaudible mumbled stranger answers with zero subtitles",
      "10 minutes of walking between approaches with nothing happening"
    ],
    "hooks": [
      {
        "visual": "Quick flash of stranger laughing -> handing something unexpected",
        "spoken": "I asked 100 strangers in this city one awkward question: here is what actually happened."
      },
      {
        "visual": "Holding simple prop on busy sidewalk",
        "spoken": "Can you trade a paperclip up to a dinner with a stranger before midnight?"
      },
      {
        "visual": "Walking up to first closed door",
        "spoken": "I spent 12 hours saying yes to whatever the next stranger recommends."
      }
    ],
    "music_brief": {
      "bpm_range": "95–122 BPM",
      "genres": [
        "Warm indie folk-pop",
        "Playful upbeat marimba",
        "Heartfelt acoustic swell"
      ],
      "search_keywords": [
        "warm street adventure indie",
        "uplifting acoustic documentary",
        "playful marimba pulse"
      ],
      "sfx_kit": [
        "Soft counter ding",
        "Subtle music silence right before stranger answers"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Phone on small handheld grip (1x/0.5x) + dual wireless mic receiver (one handheld/mic flag)",
      "pro_setup": "Lightweight 24mm f/2.8 handheld + dual DJI/Rode wireless mics",
      "mic_rule": "Hand-hold one wireless mic like a casual interview mic or clip receiver on chest",
      "lighting_rule": "Shaded street sides / open daylight; avoid squinting directly into noon sun",
      "shutter_rule": "1/50s at 24fps"
    },
    "packaging": {
      "title_formula": "I Asked [Number] Strangers [Intriguing Goal]: Here's What Happened",
      "thumbnail_formula": "Warm genuine 2-person reaction frame + 2–3 word curiosity label",
      "first_5s_match": "Show real human connection/surprise within 4 seconds."
    },
    "era": "2017-2021-squad-hypercut",
    "creators": {
      "primary": "Yes Theory",
      "also_like": [
        "Seek Discomfort",
        "Mike Shake"
      ],
      "role": "Social Adventure Filmmakers",
      "youtube_url": "https://www.youtube.com/@YesTheory",
      "why_famous": "Turned cold approaches to strangers and 'saying yes' into deeply emotional viral documentaries.",
      "signature_moves": [
        "Real rejections early",
        "Dual-mic street two-shots",
        "Subtitled quiet strangers",
        "Smiling closing montage"
      ]
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Yes Theory",
        "handle": "@yestheory",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "00fGpWJ1r0g",
      "title": "Convincing Strangers at Airport to Fly Somewhere Else with us...",
      "channel": "Yes Theory",
      "url": "https://www.youtube.com/watch?v=00fGpWJ1r0g",
      "thumbnail_url": "https://i.ytimg.com/vi/00fGpWJ1r0g/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Honest early rejections leading into warm dual-mic stranger moments."
    },
    "color_palette": [
      {
        "name": "Terminal Ink",
        "role": "shadows",
        "hex": "#12161E"
      },
      {
        "name": "Horizon Blue",
        "role": "midtones",
        "hex": "#446D94"
      },
      {
        "name": "Sunlight Warm",
        "role": "highlights",
        "hex": "#F8F3E8"
      },
      {
        "name": "Seek Blue",
        "role": "accent",
        "hex": "#3B82F6"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Adventure",
      "temp_shift": "+200K",
      "contrast": "+14",
      "saturation": "+8",
      "grain_pct": 4,
      "reference_lut": "Warm Travel Doc"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 600,
      "text_color": "#FFFFFF",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 14,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 7 words/line. Trim silences over 210ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 2.8s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-22.fcpxml for beat markers. Apply Warm Travel Doc (+200K, contrast +14).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-23",
    "slug": "event-backstage-recap",
    "name": "Event / Conference / Backstage Recap",
    "family": "builder-routine",
    "tagline": "High-energy 1–3 day live event story blending crowd energy, backstage moments, and sharp 10s soundbites.",
    "best_for": [
      "Conferences, product launches, meetups, workshops, and live shows",
      "Founders & creators turning a busy weekend trip into a high-trust highlight asset",
      "Capturing speakers, attendees, and personal behind-the-scenes tension"
    ],
    "reference_feel": "VIP backstage pass: kinetic crowd walk-ins, sharp 10-second attendee/speaker insights, clean lower-third name tags, and zero shaky filler.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 30,
      "runtime_sec": {
        "min": 240,
        "ideal": 420,
        "max": 660
      },
      "platforms": [
        "YouTube",
        "X",
        "LinkedIn"
      ],
      "retention_curve": "Fast venue variety keeps momentum high; quick 10s hallway interviews re-engage viewers constantly."
    },
    "effort": "handheld",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.5,
      "cuts_per_min": 24,
      "max_static_shot_sec": 5,
      "silence_trim_ms": 220,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 400,
      "primary_transition": "L-cut from speaker/attendee voice over crowd B-roll",
      "rhythm_note": "Never linger on 45-second conference stage slides: pull one killer 10s quote and cover half of it with crowd/backstage B-roll."
    },
    "shot_recipe": {
      "a_roll_pct": 44,
      "b_roll_pct": 48,
      "screen_or_graphic_pct": 8,
      "b_roll_hold_sec": [
        1.4,
        2.8
      ],
      "lens_feel": "24mm–35mm nimble run-and-gun zoom",
      "camera_movement": "Brisk walk-ins through venue doors, tight badge/stage detail, handheld hallway chats",
      "framing_notes": "Grab quick 2s establishing signs/banners at every venue so chapters anchor naturally."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -8,
      "sfx_density": "moderate",
      "room_tone_keep": true,
      "beat_sync": true,
      "sound_notes": "Loud conference halls ruin built-in mics: isolate hallway voices cleanly, layer subtle crowd murmur + applause swells under B-roll."
    },
    "visual_rules": {
      "color_grade": "Clean balanced event tones: correct fluorescent/stage magenta casts on faces",
      "caption_enabled": false,
      "caption_style": "Crisp speaker/attendee Name + Role lower-third badges + Day 1/2/3 corner pills",
      "caption_placement": "Lower-left clean pill for names; top-left for Day 1 / Venue",
      "max_words_per_line": 5,
      "chapter_cards": "Day 1 / Day 2 / Stage / Afterparty clean slates"
    },
    "beats": [
      {
        "id": "arrival-hype",
        "label": "Arrival & Stakes Cold Open",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Establish the venue scale and what you personally came here to do (speak, ship, meet X).",
        "camera": "Flight/venue entrance -> packed room -> backstage prep",
        "cut_rule": "1.6s energetic montage + clear 10s goal A-roll",
        "audio_cue": "Crowd buzz -> upbeat driving beat kicks in",
        "ai_instruction": "Open with 4 peak crowd/stage shots, then cut to A-roll stating your personal event goal."
      },
      {
        "id": "hallway-energy",
        "label": "Hallway Soundbites & Booths",
        "color_role": "aroll",
        "pct_start": 10,
        "pct_end": 45,
        "goal": "Capture the pulse of the event through fast 10–15s conversations and demo clips.",
        "camera": "Hallway two-shots + product/booth close-ups",
        "cut_rule": "400ms L-cuts carrying attendee quotes over crowd B-roll; overlay Name + Role pills",
        "audio_cue": "Isolate voices cleanly from hall noise; music at -20 dB",
        "ai_instruction": "Diarize hallway interviews, trim fillers to 220ms, and attach Name/Role lower-thirds."
      },
      {
        "id": "main-moment-stage",
        "label": "The Big Moment / Talk",
        "color_role": "turn",
        "pct_start": 45,
        "pct_end": 78,
        "goal": "Build tension right before your talk/launch/meeting and deliver the live highlight.",
        "camera": "Nervous backstage mic-up -> stage walk-on -> audience reaction",
        "cut_rule": "Pull only top 30–45s of stage highlight; intercut audience shots",
        "audio_cue": "Drop music on backstage nerves; swell on stage highlight",
        "ai_instruction": "Keep backstage emotion intact; condense any long stage recording to top 3 sharpest insights."
      },
      {
        "id": "afterparty-takeaway",
        "label": "Late Wrap & Key Takeaway",
        "color_role": "payoff",
        "pct_start": 78,
        "pct_end": 100,
        "goal": "Distill the single biggest insight or connection from the event on the trip home.",
        "camera": "Evening dinner/rooftop/airport walk debrief",
        "cut_rule": "Relax pace slightly to 3.0s holds; end cleanly",
        "audio_cue": "Warm outro beat resolution",
        "ai_instruction": "Match final debrief A-roll over closing highlight montage of people met."
      }
    ],
    "ai_editability": {
      "score": 9,
      "tier": "high",
      "automated_pct": 86,
      "ai_handles": [
        "Clustering chaotic 2-day event footage by Day/Venue EXIF timestamps",
        "Summarizing 45-minute keynote/stage clips down to the top 30s soundbites",
        "Denoising crowded conference hall reverb and leveling hallway interviews",
        "Auto-generating speaker lower-thirds and Day 1/2/3 corner badges"
      ],
      "human_handles": [
        "Double-checking exact spelling and titles of guests/speakers met in hallways"
      ],
      "recommended_stack": [
        "EXIF + WhisperX",
        "Voice Isolation",
        "HyperFrames",
        "FFmpeg"
      ],
      "ffmpeg_hint": "Voice denoise on noisy rooms + EXIF day/venue pills + 2.5s beat cuts + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Sort by Day & Venue",
        "owner": "AI",
        "tool": "EXIF + Vision",
        "instruction": "Cluster clips into Travel, Day 1, Stage/Backstage, and Evening Wrap."
      },
      {
        "step": 2,
        "title": "Condense Long Talks",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Extract top 10–20s killer soundbites from long stage or hallway recordings."
      },
      {
        "step": 3,
        "title": "Isolate Noisy Room Audio",
        "owner": "AI",
        "tool": "Voice Isolate",
        "instruction": "Clean crowded hallway chatter while preserving crowd energy under B-roll."
      },
      {
        "step": 4,
        "title": "Generate Speaker & Day Cards",
        "owner": "AI",
        "tool": "HyperFrames / ASS",
        "instruction": "Stamp Name/Role lower-thirds and Day pills across scenes."
      },
      {
        "step": 5,
        "title": "Name Spelling Check",
        "owner": "Human",
        "tool": "Quick Scrub",
        "instruction": "Verify every guest's name/handle spelling before export."
      }
    ],
    "preshoot_checklist": [
      "Clip a wireless mic to yourself and hold a second transmitter/phone mic for quick 10s hallway chats",
      "Film 3s of every venue sign, name badge, and stage title screen for easy AI lower-thirds",
      "Record a 30s backstage clip right BEFORE going on stage or into a big meeting",
      "Capture 10 wide 3s crowd/audience shots so stage talk audio can be covered cleanly",
      "Snap a quick Notes list of names/handles of everyone you interviewed"
    ],
    "avoid": [
      "Uploading 15 straight minutes of blurry far-away keynote slides",
      "Unintelligible echoey hallway audio with zero mic close-up",
      "Forgetting to introduce who the random people talking on screen actually are"
    ],
    "hooks": [
      {
        "visual": "Walking through massive conference doors -> fast crowd montage",
        "spoken": "Three days, 400 founders, and one conversation that changed our whole roadmap."
      },
      {
        "visual": "Mic-ing up backstage -> peeking at packed room",
        "spoken": "Ten minutes until I go on stage and half my demo just stopped working."
      },
      {
        "visual": "Airport sprint -> badge pickup -> packed hallway",
        "spoken": "Come behind the scenes of [Event Name]: not the polished highlight reel, the real rooms."
      }
    ],
    "music_brief": {
      "bpm_range": "108–126 BPM",
      "genres": [
        "Clean energetic electronic",
        "Upbeat indie synth-pop",
        "Modern conference house"
      ],
      "search_keywords": [
        "event recap upbeat groove",
        "tech conference montage beat",
        "kinetic backstage track"
      ],
      "sfx_kit": [
        "Subtle stage riser",
        "Crowd applause swell",
        "Crisp card click on speaker tags"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Phone 1x/0.5x handheld + dual wireless mic kit (lav for self + handheld adapter for guests)",
      "pro_setup": "Compact 24-70mm f/2.8 or Osmo Pocket 3 + dual wireless mics + pocket mini LED",
      "mic_rule": "Dual wireless mics turn noisy convention halls into crystal-clear clips",
      "lighting_rule": "Step near venue glass lobbies for quick chats; avoid dark purple stage uplighting directly on faces",
      "shutter_rule": "1/60s at 30fps (prevents LED stage wall banding)"
    },
    "packaging": {
      "title_formula": "Inside [Event Name]: What Actually Happened Behind the Scenes",
      "thumbnail_formula": "Candid backstage/stage wide shot + clean event badge/2-word hook",
      "first_5s_match": "Show immediate scale + personal stakes inside 5 seconds."
    },
    "era": "2024-2026-vertical-ai-native",
    "creators": {
      "primary": "GaryVee",
      "also_like": [
        "Event Backstage Crews"
      ],
      "role": "Event & Backstage Recap",
      "youtube_url": "https://www.youtube.com/@garyvee",
      "why_famous": "Turns conferences, keynotes, and backstage energy into high-output authority content.",
      "signature_moves": [
        "10s hallway soundbites",
        "Stage-to-crowd L-cuts",
        "Guest Name/Role tags",
        "Day 1/2/3 pills"
      ]
    },
    "platform_tags": [
      "YouTube",
      "Reels",
      "TikTok"
    ],
    "reel_creators": [
      {
        "name": "GaryVee",
        "handle": "@garyvee",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "5wSad35z6A0",
      "title": "Behind the Scenes of a Global CEO's Day in Singapore | DailyVee 557",
      "channel": "GaryVee",
      "url": "https://www.youtube.com/watch?v=5wSad35z6A0",
      "thumbnail_url": "https://i.ytimg.com/vi/5wSad35z6A0/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Run-and-gun backstage hallway soundbites with stage-to-crowd L-cuts."
    },
    "color_palette": [
      {
        "name": "Backstage Black",
        "role": "shadows",
        "hex": "#0F0F12"
      },
      {
        "name": "Venue Concrete",
        "role": "midtones",
        "hex": "#595962"
      },
      {
        "name": "Stage Spot",
        "role": "highlights",
        "hex": "#F5F5F7"
      },
      {
        "name": "Pass Tag Red",
        "role": "accent",
        "hex": "#EF4444"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Event",
      "temp_shift": "-50K",
      "contrast": "+16",
      "saturation": "+4",
      "grain_pct": 3,
      "reference_lut": "Crisp Venue Documentary"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 18,
      "position": "lower-third",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Auto-captions 5 words/line. Trim silences over 220ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 2.5s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-23.fcpxml for beat markers. Apply Crisp Venue Documentary (-50K, contrast +16).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-24",
    "slug": "agency-brand-micro-vlog",
    "name": "Founder / Client Authority Micro-Vlog",
    "family": "short-form-vertical",
    "tagline": "Viral Editz vertical signature: IRL authority hook, behind-the-scenes proof, crisp safe captions, soft CTA.",
    "best_for": [
      "Agency owners, B2B founders, coaches, and personal brands converting Reels/Shorts into inbound DMs",
      "Turning real client shoots, studio wins, or daily ops into trust-building 45s content",
      "High-volume daily vertical posting handled 95% by AI"
    ],
    "reference_feel": "High-trust Viral Editz vertical: immediate real-world hook, smooth proof cutaways, bold readable safe-zone captions, and natural soft close.",
    "format": {
      "aspect": "9:16",
      "resolution": "1080x1920",
      "fps": 30,
      "runtime_sec": {
        "min": 30,
        "ideal": 45,
        "max": 58
      },
      "platforms": [
        "IG Reels",
        "TikTok",
        "YouTube Shorts",
        "LinkedIn vertical"
      ],
      "retention_curve": "Immediate credibility visual + sharp claim holds 75%+ past 3s; proof B-roll prevents mid-reel drop."
    },
    "effort": "solo-phone",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 1.9,
      "cuts_per_min": 32,
      "max_static_shot_sec": 3.4,
      "silence_trim_ms": 140,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 200,
      "primary_transition": "A-roll hook -> B-roll proof -> A-roll close",
      "rhythm_note": "Cut every 1.6–2.4 seconds by alternating face authority and real-world proof (client call, studio, dashboard, team)."
    },
    "shot_recipe": {
      "a_roll_pct": 50,
      "b_roll_pct": 38,
      "screen_or_graphic_pct": 12,
      "b_roll_hold_sec": [
        1.3,
        2.5
      ],
      "lens_feel": "9:16 1x vertical phone or crisp mirrorless vertical crop",
      "camera_movement": "Confident walking A-roll, desk over-shoulder B-roll, clean screen metric inserts",
      "framing_notes": "Frame chest-up in upper 55% of frame; reserve lower-middle safe zone cleanly for 3-word bold captions."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -21,
      "music_bed_db_solo": -12,
      "sfx_density": "sparse",
      "room_tone_keep": false,
      "beat_sync": false,
      "sound_notes": "Authoritative warm vocal clarity first; subtle modern lo-fi/synth pulse at -21 dB and 1 crisp pop on proof overlay."
    },
    "visual_rules": {
      "color_grade": "Crisp clean editorial contrast, rich warm skin tones",
      "caption_enabled": true,
      "caption_style": "Clean 3-word bold sans-serif captions (white with key phrase accent color)",
      "caption_placement": "Lower-middle safe zone (clear of top/bottom/right platform UI)",
      "max_words_per_line": 3,
      "chapter_cards": "3s opening bold topic pill (top-center safe zone)"
    },
    "beats": [
      {
        "id": "irl-authority-hook",
        "label": "IRL Credibility Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 18,
        "goal": "State a real result, client lesson, or contrarian truth while visibly doing real work.",
        "camera": "Walking into studio / desk shoot / setting up mic",
        "cut_rule": "2 clips in first 5s; opening topic pill visible 0:00–0:03",
        "audio_cue": "Confident vocal + subtle pulse at -21 dB",
        "ai_instruction": "Open with strongest result/lesson sentence + overlay 4-word topic pill in top-center safe zone."
      },
      {
        "id": "bts-proof-unpack",
        "label": "Behind-the-Scenes Proof",
        "color_role": "broll",
        "pct_start": 18,
        "pct_end": 78,
        "goal": "Back up the claim with 1 concrete breakdown + real-world proof B-roll (not generic stock).",
        "camera": "Team/shoot B-roll, zoomed dashboard, editing timeline, notebook",
        "cut_rule": "1.9s ASL; trim silences >140ms; alternate face and proof every 2–3s",
        "audio_cue": "Voice clean at -14 LUFS; subtle click on proof screenshot",
        "ai_instruction": "Cover 50% of explanation with real studio/screen proof B-roll; burn 3-word safe-zone captions."
      },
      {
        "id": "soft-conversion-cta",
        "label": "Sharp Takeaway & Soft CTA",
        "color_role": "payoff",
        "pct_start": 78,
        "pct_end": 100,
        "goal": "Land the final actionable takeaway and invite comments/DM naturally without desperation.",
        "camera": "Direct eye-line A-roll",
        "cut_rule": "Clean 140ms gaps; end tightly on final word",
        "audio_cue": "Music fades cleanly on final phrase",
        "ai_instruction": "Keep CTA under 5 seconds ('comment X' or 'save this'); trim trailing silence."
      }
    ],
    "ai_editability": {
      "score": 10,
      "tier": "high",
      "automated_pct": 95,
      "ai_handles": [
        "Cutting raw vertical talking clip to 140ms crisp cadence",
        "Auto-inserting real behind-the-scenes proof B-roll and zoomed screen receipts",
        "Rendering safe-zone 3-word captions + 3s opening topic pill",
        "Audio cleanup, -21 dB music ducking, and -14 LUFS export"
      ],
      "human_handles": [
        "15-second watch to approve the hook line and client privacy"
      ],
      "recommended_stack": [
        "Agentic Cuts",
        "WhisperX",
        "HyperFrames",
        "FFmpeg"
      ],
      "ffmpeg_hint": "1080x1920 vertical crop + silenceremove=0.14s + ASS safe-zone 3-word captions + loudnorm=-14 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Select Sharpest Hook + Cut 140ms",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Tighten A-roll to 140ms gaps and ensure the first 5s deliver a concrete result/claim."
      },
      {
        "step": 2,
        "title": "Insert Real BTS Proof B-Roll",
        "owner": "AI",
        "tool": "Vision Matcher",
        "instruction": "Layer real shoot/desk/screen proof over 38–50% of the middle breakdown."
      },
      {
        "step": 3,
        "title": "Render Safe Captions & Hook Pill",
        "owner": "AI",
        "tool": "HyperFrames / ASS",
        "instruction": "Add 3s opening topic pill and 3-word lower-middle captions clearing platform UI."
      },
      {
        "step": 4,
        "title": "Master Audio (-14 LUFS)",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Duck subtle music bed to -21 dB and normalize mix to -14 LUFS."
      },
      {
        "step": 5,
        "title": "Quick Brand Check",
        "owner": "Human",
        "tool": "Phone Preview",
        "instruction": "Confirm hook lands and CTA feels natural."
      }
    ],
    "preshoot_checklist": [
      "Film A-roll while moving or standing in a real workspace: avoid blank bedroom walls",
      "Capture 6–8 quick 3s vertical B-roll clips of your actual screen, team, camera gear, or client work",
      "Use a wireless mic clipped neatly so vocal authority sounds crisp",
      "Frame high enough that bottom 25% of screen stays clean for captions"
    ],
    "avoid": [
      "Fake guru hype ('nobody knows this secret!!') instead of real operational proof",
      "Generic stock footage of skyscrapers or people typing instead of YOUR real work",
      "12-second hard-sell pitch at the end that tanks retention"
    ],
    "hooks": [
      {
        "visual": "Stepping into studio with camera -> clean BTS timeline B-roll",
        "spoken": "We cut 40 client vlogs this month: here is the single change that doubled average watch time."
      },
      {
        "visual": "Zoomed dashboard/analytics -> snap to calm walking A-roll",
        "spoken": "Stop editing vlogs like tutorials. Here is what actually keeps people watching past second 15."
      },
      {
        "visual": "Setting down coffee next to edit monitor",
        "spoken": "If your short-form vlogs die at 300 views, check these three seconds in your timeline."
      }
    ],
    "music_brief": {
      "bpm_range": "90–114 BPM",
      "genres": [
        "Clean dark lo-fi",
        "Subtle modern R&B instrumental",
        "Minimal tech pulse"
      ],
      "search_keywords": [
        "founder reels beat",
        "clean dark lo-fi instrumental",
        "authority short form bed"
      ],
      "sfx_kit": [
        "1 subtle pop on proof card",
        "Clean riser into hook if needed"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Vertical 9:16 1x iPhone + clip-on wireless mic (DJI Mic / Rode)",
      "pro_setup": "Vertical-rigged mirrorless 24mm f/2.8 + wireless lav",
      "mic_rule": "Wireless lav 6 inches below chin: crisp authority without room echo",
      "lighting_rule": "Natural window light or soft studio key at 45°",
      "shutter_rule": "1/60s at 30fps"
    },
    "packaging": {
      "title_formula": "3–5 word curiosity/proof pill in top-center safe zone (e.g. 'Why Most Vlogs Flop')",
      "thumbnail_formula": "Clean vertical BTS frame with bold readable 4-word top-center hook badge",
      "first_5s_match": "Motion + concrete number/proof + topic pill all align in frame 1."
    },
    "era": "2024-2026-vertical-ai-native",
    "creators": {
      "primary": "Dan Koe",
      "also_like": [
        "Caleb Ralston",
        "Drey Thomas",
        "Viral Editz"
      ],
      "role": "Founder Authority Micro-Vlog",
      "youtube_url": "https://www.youtube.com/@thedankoe",
      "why_famous": "Blends deep-work lifestyle visuals with razor-sharp business authority and proof-drop reel structure.",
      "signature_moves": [
        "Proof-drop 35s cadence",
        "Split screen receipt + face",
        "High-contrast quiet grading",
        "1-word comment CTA"
      ]
    },
    "platform_tags": [
      "Reels",
      "TikTok",
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Dan Koe",
        "handle": "@thedankoe",
        "platform": "Instagram"
      },
      {
        "name": "Caleb Ralston",
        "handle": "@calebralston",
        "platform": "Instagram"
      },
      {
        "name": "Drey Thomas",
        "handle": "@itisdrey",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "9Gwp-bqzxwQ",
      "title": "A Day In The Life Of Dan Koe (My Routine As A Writer & Founder)",
      "channel": "Dan Koe",
      "url": "https://www.youtube.com/watch?v=9Gwp-bqzxwQ",
      "thumbnail_url": "https://i.ytimg.com/vi/9Gwp-bqzxwQ/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "35s Proof-Drop alternate: 45% split proof, 45% zoomed screen, 10% face punch-ins."
    },
    "color_palette": [
      {
        "name": "Founder Black",
        "role": "shadows",
        "hex": "#0B0B0C"
      },
      {
        "name": "Graphite",
        "role": "midtones",
        "hex": "#3F3F46"
      },
      {
        "name": "Paper Crisp",
        "role": "highlights",
        "hex": "#F4F4F5"
      },
      {
        "name": "Signal Lime",
        "role": "accent",
        "hex": "#C8F169"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Monochrome Leaning",
      "temp_shift": "-100K",
      "contrast": "+18",
      "saturation": "-14",
      "grain_pct": 5,
      "reference_lut": "Editorial Minimal Dark"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 24,
      "position": "center-seam",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 9:16 30fps. Auto-captions 3 words/line. Trim silences over 140ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 1.9s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-24.fcpxml for beat markers. Apply Editorial Minimal Dark (-100K, contrast +18).",
      "agentic_cuts_cli": "face-reframe input.mp4 --render vertical.mp4 && loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-25",
    "slug": "ryan-magin-street-interview",
    "name": "Street Interview / Curiosity Vlog",
    "family": "short-form-vertical",
    "era": "2024-2026-vertical-ai-native",
    "tagline": "High-energy conversational street vlog: 2s bold question hook, guest as star, zero dead air, single-word pop captions.",
    "best_for": [
      "Street interviews, business/wealth curiosity questions, and live event vox-pops",
      "Founders and personal brands building instant charisma and viral vertical reach",
      "Making guests the star while keeping razor-sharp retention"
    ],
    "reference_feel": "Inspired by Ryan Magin's disruptive conversational style: bold direct question in the first 2 seconds, tight reaction zooms, zero wasted silence, and single-word pop captions.",
    "creators": {
      "primary": "Ryan Magin",
      "also_like": [
        "Caleb Simpson",
        "Street Q&A Creators"
      ],
      "role": "Short-Form Street Interviewer",
      "youtube_url": "https://www.youtube.com/watch?v=EE6fukZ9f-w",
      "why_famous": "Built repeatable street and table Q&A formats using instant 2s curiosity hooks and reaction punches.",
      "signature_moves": [
        "2-second bold question hook",
        "Fixed top payoff headline",
        "Single-word accent captions",
        "Reaction zoom punch"
      ]
    },
    "format": {
      "aspect": "9:16",
      "resolution": "1080x1920",
      "fps": 30,
      "runtime_sec": {
        "min": 35,
        "ideal": 60,
        "max": 90
      },
      "platforms": [
        "IG Reels",
        "TikTok",
        "YouTube Shorts"
      ],
      "retention_curve": "Steep front-loaded curiosity hook holding strong across rapid back-and-forth guest exchanges."
    },
    "effort": "handheld",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 1.8,
      "cuts_per_min": 33,
      "max_static_shot_sec": 3.5,
      "silence_trim_ms": 120,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 120,
      "primary_transition": "hard jump cut on energy dips + 120% reaction zoom punch",
      "rhythm_note": "Zero silence tolerance: cut any energy dip instantly and punch in tightly on the guest's facial reaction."
    },
    "shot_recipe": {
      "a_roll_pct": 72,
      "b_roll_pct": 18,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        1,
        2
      ],
      "lens_feel": "Vertical 9:16 1x handheld phone or tight two-shot",
      "camera_movement": "Energetic handheld pivot between interviewer and guest",
      "framing_notes": "Keep the guest prominent; place bold guest label early and single-word pop captions dead-safe below chin."
    },
    "audio_rules": {
      "target_lufs": -13.5,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -11,
      "sfx_density": "moderate",
      "room_tone_keep": false,
      "beat_sync": false,
      "sound_notes": "Crisp handheld/dual wireless street mic dialogue first; strategic upbeat bed that never competes with spoken punchlines."
    },
    "visual_rules": {
      "color_grade": "High contrast, punchy, slightly warm gritty street realism",
      "caption_enabled": true,
      "caption_style": "Single-word bold sans-serif pop captions (high contrast, zero script fonts)",
      "caption_placement": "Center-lower safe zone clearing platform UI",
      "max_words_per_line": 1,
      "chapter_cards": "Guest intro label badge in first 3 seconds"
    },
    "beats": [
      {
        "id": "question-hook",
        "label": "2-Second Question Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "Open instantly with a bold, unmistakable curiosity question to the guest.",
        "camera": "Tight vertical framing on guest + mic",
        "cut_rule": "Start on syllable 1 at 0.0s; zero greeting",
        "audio_cue": "Crisp mic vocal + energetic bed",
        "ai_instruction": "Trim all pre-roll; start frame 1 directly on the curiosity question."
      },
      {
        "id": "banter-escalation",
        "label": "Fast Back-and-Forth",
        "color_role": "aroll",
        "pct_start": 12,
        "pct_end": 58,
        "goal": "Keep the guest talking while pushing energy with tight follow-up prompts.",
        "camera": "Dynamic handheld pivots + 120% reaction zooms",
        "cut_rule": "1.8s ASL; cut every pause >120ms and energy dip",
        "audio_cue": "Keep voices forward at -13.5 LUFS, music at -20 dB",
        "ai_instruction": "Remove dead air >120ms; insert guest label badge and single-word pop captions."
      },
      {
        "id": "reveal-turn",
        "label": "The Reveal / Twist Answer",
        "color_role": "turn",
        "pct_start": 58,
        "pct_end": 82,
        "goal": "Land the surprising number, car/object reveal, or bold confession.",
        "camera": "Reaction close-up + 1.5s reveal B-roll insert",
        "cut_rule": "Punch in 125% on peak reaction",
        "audio_cue": "Brief music duck on reveal line",
        "ai_instruction": "Highlight the reveal phrase with subtle punch-in and crisp caption pop."
      },
      {
        "id": "punch-close",
        "label": "Sharp Closing Button",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "End cleanly on the guest's strongest remark or instant loop beat.",
        "camera": "Tight reaction shot",
        "cut_rule": "Zero bloated outro; cut within 150ms of final word",
        "audio_cue": "Tight cut out for instant replay loop",
        "ai_instruction": "Trim trailing room silence after final punchline."
      }
    ],
    "ai_editability": {
      "score": 9,
      "tier": "high",
      "automated_pct": 91,
      "ai_handles": [
        "Trimming dead air down to 120ms across street interview clips",
        "Generating single-word pop ASS captions inside vertical safe zones",
        "Applying automated 120% punch-in zooms on guest reactions",
        "Denoising street traffic and leveling dual voices to -13.5 LUFS"
      ],
      "human_handles": [
        "Choosing the single sharpest 60s curiosity moment from a longer street shoot"
      ],
      "recommended_stack": [
        "WhisperX Word Timestamps",
        "Voice Isolation",
        "FFmpeg + ASS",
        "Agentic Cuts"
      ],
      "ffmpeg_hint": "silenceremove=0.12s + word-level ASS single-word pop + 1.2x reaction punch crops + loudnorm=-13.5 LUFS"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Isolate Dual Street Voices",
        "owner": "AI",
        "tool": "Voice Isolate",
        "instruction": "Remove wind/traffic rumble and balance interviewer + guest volume."
      },
      {
        "step": 2,
        "title": "Find 2s Question Hook",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Start timeline directly on the sharpest curiosity question."
      },
      {
        "step": 3,
        "title": "Zero-Dead-Air Jump Cut",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Cut every >120ms pause and energy dip."
      },
      {
        "step": 4,
        "title": "Single-Word Pop Captions",
        "owner": "AI",
        "tool": "ASS / HyperFrames",
        "instruction": "Render bold high-contrast 1-word pop captions + guest name badge."
      },
      {
        "step": 5,
        "title": "Energy & Punch Review",
        "owner": "Human",
        "tool": "Phone Preview",
        "instruction": "Confirm reaction zooms hit cleanly and ending loops tight."
      }
    ],
    "preshoot_checklist": [
      "Carry a clean handheld wireless mic: hand it close to the guest's mouth for crisp punch",
      "Ask a bold specific question immediately instead of 'what do you do?'",
      "Shoot quick 2s B-roll of the car/object/location mentioned for reveal inserts",
      "Get clear vertical framing with room below chin for single-word pop captions"
    ],
    "avoid": [
      "Slow 5-second intros or awkward handshakes before the hook question",
      "Script fonts, pastel minimal elegance, or low-contrast captions",
      "Leaving dead air or letting the interviewer talk more than the guest"
    ],
    "hooks": [
      {
        "visual": "Handheld mic pushed forward in busy street/valet",
        "spoken": "What's the single smartest move that paid for this?"
      },
      {
        "visual": "Quick walk-up straight to guest beside car/shop",
        "spoken": "Be honest: how much did it actually take to start?"
      },
      {
        "visual": "Close tight reaction framing on frame 1",
        "spoken": "What's the biggest lie people believe about your industry?"
      }
    ],
    "music_brief": {
      "bpm_range": "105–128 BPM",
      "genres": [
        "Gritty hip-hop instrumental",
        "High-energy trap-funk",
        "Minimal punchy bass"
      ],
      "search_keywords": [
        "street interview bold beat",
        "swagger hip hop instrumental"
      ],
      "sfx_kit": [
        "Subtle punch whoosh on zoom-in",
        "Clean pop on reveal"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Vertical 9:16 1x handheld phone + wireless handheld mic (DJI/Rode interview handle)",
      "pro_setup": "Compact vertical-mounted mirrorless 24mm f/2.8 + dual wireless mics",
      "mic_rule": "Mic 3 inches from guest speaker: guest audio carries the whole reel",
      "lighting_rule": "High-contrast warm golden hour or bright open shade",
      "shutter_rule": "1/60s at 30fps"
    },
    "packaging": {
      "title_formula": "Direct 3–5 word bold curiosity prompt / reveal badge",
      "thumbnail_formula": "High-contrast frame of guest smiling/shocked next to object with gritty bold text",
      "first_5s_match": "The exact bold question fires on frame 1 with guest already in frame."
    },
    "platform_tags": [
      "Reels",
      "TikTok",
      "Shorts"
    ],
    "reel_creators": [
      {
        "name": "Ryan Magin",
        "handle": "@ryanmagin",
        "platform": "Instagram"
      },
      {
        "name": "Caleb Simpson",
        "handle": "@calebsimpson",
        "platform": "TikTok"
      }
    ],
    "reference_video": {
      "youtube_id": "_T7Wpg7A_xw",
      "title": "This tiny NYC apartment goes for $650 a month!",
      "channel": "CALEB SIMPSON",
      "url": "https://www.youtube.com/watch?v=_T7Wpg7A_xw",
      "thumbnail_url": "https://i.ytimg.com/vi/_T7Wpg7A_xw/sddefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Table/Street Q&A POV: fixed payoff headline + highlighted key-word captions."
    },
    "secondary_video": {
      "youtube_id": "EE6fukZ9f-w",
      "title": "What Is A Visual Hook?",
      "channel": "Ryan Magin",
      "thumbnail_url": "https://i.ytimg.com/vi/EE6fukZ9f-w/maxresdefault.jpg",
      "url": "https://www.youtube.com/watch?v=EE6fukZ9f-w"
    },
    "color_palette": [
      {
        "name": "Street Ink",
        "role": "shadows",
        "hex": "#101012"
      },
      {
        "name": "Brick Mid",
        "role": "midtones",
        "hex": "#70655E"
      },
      {
        "name": "Daylight Pop",
        "role": "highlights",
        "hex": "#FAF9F6"
      },
      {
        "name": "Question Lime",
        "role": "accent",
        "hex": "#C8F169"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Street Crisp",
      "temp_shift": "0K",
      "contrast": "+14",
      "saturation": "+8",
      "grain_pct": 0,
      "reference_lut": "Street Interview Pop"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#000000",
      "safe_zone_bottom_pct": 25,
      "position": "dual-top-payoff-and-lower",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 9:16 30fps. Auto-captions 1 words/line. Trim silences over 120ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 1.8s and -13.5 LUFS.",
      "resolve": "Import /fcpxml/V-25.fcpxml for beat markers. Apply Street Interview Pop (0K, contrast +14).",
      "agentic_cuts_cli": "face-reframe input.mp4 --render vertical.mp4 && loudnorm input.mp4 -o norm.mp4 --target -13.5"
    }
  },
  {
    "id": "V-26",
    "slug": "van-neistat-analog-craft",
    "name": "Analog Artisan / Spirited Filmmaker Vlog",
    "family": "cinematic-story",
    "era": "2015-2019-cinematic",
    "tagline": "Tactile workbench filmmaking, handwritten cardboard slates, philosophical voiceover, and timeless analog texture.",
    "best_for": [
      "Makers, engineers, craftsmen, studio builders, and thoughtful essayists",
      "Turning a real physical repair, build, or problem into a timeless mini-film",
      "Standing out completely from generic glossy digital YouTube templates"
    ],
    "reference_feel": "Inspired by Van Neistat's 'Spirited Man' aesthetic: physical handwritten index cards, warm workshop lighting, patient shots, and dry timeless narration.",
    "creators": {
      "primary": "Van Neistat",
      "also_like": [
        "Tom Sachs Studio Films",
        "Jon Bois"
      ],
      "role": "Analog Filmmaker & Artisan",
      "youtube_url": "https://www.youtube.com/@vanneistat",
      "why_famous": "Brings old-school analog craft, handwritten title cards, and deeply grounded philosophy to modern YouTube.",
      "signature_moves": [
        "Handwritten cardboard title slates",
        "Overhead workbench shots",
        "Metaphorical archival inserts",
        "Dry philosophical VO"
      ]
    },
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 420,
        "ideal": 600,
        "max": 900
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "High completion from thoughtful viewers drawn to craft, rhythm, and real conviction."
    },
    "effort": "planned",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 4.6,
      "cuts_per_min": 13,
      "max_static_shot_sec": 10,
      "silence_trim_ms": 600,
      "filler_word_removal": "light",
      "j_l_cut_offset_ms": 700,
      "primary_transition": "physical handwritten card cut or hard analog edit",
      "rhythm_note": "Let hands finish tightening the bolt or writing the card; honor tactile physical rhythm over hyper-fast cuts."
    },
    "shot_recipe": {
      "a_roll_pct": 32,
      "b_roll_pct": 58,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        3,
        7
      ],
      "lens_feel": "28mm–50mm vintage/character prime with natural film grain",
      "camera_movement": "Sturdy locked overhead tripod + intentional steady handheld",
      "framing_notes": "Physical props, index cards, chalkboards, and labeled tools are your graphics engine."
    },
    "audio_rules": {
      "target_lufs": -15,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -21,
      "music_bed_db_solo": -10,
      "sfx_density": "sparse",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Rich dry voiceover + crisp analog workshop Foley (marker squeak, wrench click, paper tear) + vintage jazz/classical needle drops."
    },
    "visual_rules": {
      "color_grade": "Warm analog film stock emulation, subtle fine grain, deep earthy shadows",
      "caption_enabled": false,
      "caption_style": "Handwritten physical marker cards filmed on camera (not slick neon digital titles)",
      "caption_placement": "Full-frame card shots",
      "max_words_per_line": 5,
      "chapter_cards": "Physical Sharpie-on-cardboard slates"
    },
    "beats": [
      {
        "id": "analog-hook",
        "label": "Card Slate & Principle",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "Introduce the physical problem and timeless human lesson in one crisp metaphor.",
        "camera": "Physical handwritten card -> tactile close-up",
        "cut_rule": "Hold card 2.5s cleanly; sharp VO entrance",
        "audio_cue": "Marker/paper SFX + dry authoritative VO",
        "ai_instruction": "Open with physical title card frame + sharpest thesis sentence."
      },
      {
        "id": "workshop-setup",
        "label": "The Problem & Tools",
        "color_role": "setup",
        "pct_start": 12,
        "pct_end": 34,
        "goal": "Lay out the real physical tools, parts, or rules needed.",
        "camera": "Overhead flat-lay + medium workbench shot",
        "cut_rule": "4.6s ASL; 700ms J/L-cut overlaps",
        "audio_cue": "Vintage jazz/classical cue at -21 dB",
        "ai_instruction": "Match VO nouns directly to overhead tool/part inserts."
      },
      {
        "id": "craft-process",
        "label": "Tactile Build / Trial",
        "color_role": "broll",
        "pct_start": 34,
        "pct_end": 74,
        "goal": "Show real effort, mistakes, and careful craft paying off.",
        "camera": "Locked macro hands + honest frustration beat",
        "cut_rule": "Let actions finish naturally before cutting",
        "audio_cue": "Keep natural tool/shop Foley prominent",
        "ai_instruction": "Preserve natural pauses up to 600ms; do not chop thinking beats."
      },
      {
        "id": "philosophical-turn",
        "label": "The Deeper Lesson",
        "color_role": "turn",
        "pct_start": 74,
        "pct_end": 90,
        "goal": "Connect the physical craft back to life, discipline, or art.",
        "camera": "Slow pull-back wide + golden tungsten light",
        "cut_rule": "Hold 6s clean frames",
        "audio_cue": "Music rises gently to -14 dB on transition",
        "ai_instruction": "Slow cut cadence slightly during closing thesis VO."
      },
      {
        "id": "analog-button",
        "label": "Signed Finish",
        "color_role": "payoff",
        "pct_start": 90,
        "pct_end": 100,
        "goal": "Show the repaired/finished object working + simple end slate.",
        "camera": "Finished hero frame -> credits card",
        "cut_rule": "Clean decisive cut to black",
        "audio_cue": "Vinyl/jazz resolve",
        "ai_instruction": "End cleanly on hero finished object shot."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 70,
      "ai_handles": [
        "Organizing overhead workshop clips and syncing VO script timestamps",
        "Trimming dead prep time while preserving 600ms thoughtful pacing",
        "Detecting filmed handwritten title cards and placing chapter markers",
        "Normalizing warm voiceover + real Foley to -15 LUFS"
      ],
      "human_handles": [
        "Writing the sharp philosophical voiceover essay",
        "Film-grain color matching across shop lighting"
      ],
      "recommended_stack": [
        "WhisperX",
        "LLM Script Polish",
        "FFmpeg",
        "DaVinci Resolve"
      ],
      "ffmpeg_hint": "silenceremove=0.60s + subtle film grain + loudnorm=I=-15:TP=-1"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Cluster Build & Card Slates",
        "owner": "AI",
        "tool": "Vision Classifier",
        "instruction": "Separate handwritten title card shots, overhead shots, and talking clips."
      },
      {
        "step": 2,
        "title": "Align Essay Voiceover",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Map VO paragraphs to corresponding physical build steps."
      },
      {
        "step": 3,
        "title": "Apply 700ms L-Cuts & Foley Balance",
        "owner": "AI",
        "tool": "FFmpeg / XML",
        "instruction": "Preserve real shop sound and thoughtful 600ms pacing."
      },
      {
        "step": 4,
        "title": "Film Texture & Music Polish",
        "owner": "Human",
        "tool": "Resolve",
        "instruction": "Dial fine warm grain and place classical/jazz needle drops."
      }
    ],
    "preshoot_checklist": [
      "Keep a thick black Sharpie and cardboard/index cards on your desk to film real title slates",
      "Mount one overhead phone/camera directly above your hands/workspace",
      "Record crisp dry voiceover in a quiet room AFTER filming the physical build",
      "Turn off harsh fluorescent overhead lights: use warm tungsten desk lamps"
    ],
    "avoid": [
      "Flashy digital After Effects neon swooshes: ruins the analog soul",
      "Fast 1.5s TikTok pacing that rushes physical craft",
      "Generic corporate ukulele royalty-free background loops"
    ],
    "hooks": [
      {
        "visual": "Sharpie writing bold principle across torn cardboard",
        "spoken": "Most broken things don't need a new part. They need better attention."
      },
      {
        "visual": "Overhead shot of cluttered workbench snapping to clean layout",
        "spoken": "I spent ten years ignoring this rule until it cost me a whole project."
      },
      {
        "visual": "Close-up of hands striking a match / turning a dial",
        "spoken": "Here is why the hard slow way is usually faster."
      }
    ],
    "music_brief": {
      "bpm_range": "72–102 BPM",
      "genres": [
        "Vintage upright jazz",
        "Chamber strings",
        "Analog soul drums"
      ],
      "search_keywords": [
        "vintage analog jazz trio",
        "1960s studio film score",
        "warm upright bass"
      ],
      "sfx_kit": [
        "Real marker squeak",
        "Paper/cardboard flip",
        "Mechanical shop clicks"
      ]
    },
    "gear_matrix": {
      "phone_setup": "4K24 phone on overhead arm + warm desk lamp + USB VO mic",
      "pro_setup": "35mm/50mm vintage prime + sturdy overhead rig + cardioid VO mic",
      "mic_rule": "Studio-dry VO mic for narration; keep real on-camera mic for workshop Foley",
      "lighting_rule": "Directional warm tungsten practicals + textured shadows",
      "shutter_rule": "1/50s at 24fps"
    },
    "packaging": {
      "title_formula": "The [Simple Principle] (or 'Why Every [Maker/Creator] Should...')",
      "thumbnail_formula": "Handwritten physical label/card next to authentic shop object, warm film tone",
      "first_5s_match": "Open directly on the tactile object + handwritten thesis slate."
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Van Neistat",
        "handle": "@vanneistat",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "C8BsOTAol_o",
      "title": "Tickets, A Necktie & 26 Years of Footage",
      "channel": "Van Neistat",
      "url": "https://www.youtube.com/watch?v=C8BsOTAol_o",
      "thumbnail_url": "https://i.ytimg.com/vi/C8BsOTAol_o/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Overhead workbench symmetry, handwritten cardboard slates, and analog calm."
    },
    "color_palette": [
      {
        "name": "Shop Ink",
        "role": "shadows",
        "hex": "#1A1815"
      },
      {
        "name": "Cardboard Tan",
        "role": "midtones",
        "hex": "#A38A67"
      },
      {
        "name": "Shop Lamp",
        "role": "highlights",
        "hex": "#F2EDE1"
      },
      {
        "name": "Sharpie Black",
        "role": "accent",
        "hex": "#26231F"
      }
    ],
    "lut_recipe": {
      "camera_profile": "16mm Film Emulation",
      "temp_shift": "+280K",
      "contrast": "+14",
      "saturation": "-6",
      "grain_pct": 14,
      "reference_lut": "Kodak Vision3 500T"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#1A1815",
      "bg_color": "#E8DCC5",
      "safe_zone_bottom_pct": 12,
      "position": "cardboard-slate",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 5 words/line. Trim silences over 600ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 4.6s and -15 LUFS.",
      "resolve": "Import /fcpxml/V-26.fcpxml for beat markers. Apply Kodak Vision3 500T (+280K, contrast +14).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -15"
    }
  },
  {
    "id": "V-27",
    "slug": "gawx-dan-mace-creative-film",
    "name": "Kinetic Art & Creative Filmmaker Vlog",
    "family": "cinematic-story",
    "era": "2015-2019-cinematic",
    "tagline": "Vibrant color-blocked creative journey blending 12fps stop-motion bursts, match cuts, and emotional sound swells.",
    "best_for": [
      "Artists, designers, filmmakers, musicians, and visual builders documenting creative projects",
      "Turning a multi-day creative grind into an electric visual adventure",
      "High-retention aesthetic channels with signature color identity"
    ],
    "reference_feel": "Inspired by Gawx & Dan Mace: energetic, metaphorical, vibrant primary colors, fast match-cut transitions, and playful stop-motion bursts.",
    "creators": {
      "primary": "Gawx",
      "also_like": [
        "Dan Mace",
        "ZHC (refined craft)"
      ],
      "role": "Creative Art-Vlogger & Filmmaker",
      "youtube_url": "https://www.youtube.com/@GawxArt",
      "why_famous": "Turned creative making/art progression into vivid, ultra-kinetic filmmaking with stop-motion rhythm and joyful pacing.",
      "signature_moves": [
        "12fps stop-motion bursts",
        "Primary color-blocked shots",
        "Object match-cut whips",
        "Emotional music swells"
      ]
    },
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 360,
        "ideal": 510,
        "max": 780
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Constant visual playfulness and creative progress milestones pull viewers cleanly to the big reveal."
    },
    "effort": "planned",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.2,
      "cuts_per_min": 27,
      "max_static_shot_sec": 4.5,
      "silence_trim_ms": 210,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 350,
      "primary_transition": "stop-motion snap / colorful object match-cut",
      "rhythm_note": "Cut creatively on visual shapes and colors: paint stroke matches camera pan, marker cap matches lens cap."
    },
    "shot_recipe": {
      "a_roll_pct": 34,
      "b_roll_pct": 54,
      "screen_or_graphic_pct": 12,
      "b_roll_hold_sec": [
        1,
        2.4
      ],
      "lens_feel": "24mm vibrant wide + crisp macro creative inserts",
      "camera_movement": "Energetic whip tilts, smooth step-by-step overhead stop-motion, rhythmic handheld",
      "framing_notes": "Design bold deliberate color palettes per scene (yellow/indigo, crimson/teal) so every frame pops as art."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -19,
      "music_bed_db_solo": -7,
      "sfx_density": "heavy",
      "room_tone_keep": false,
      "beat_sync": true,
      "sound_notes": "Bouncy indie/funk beats paired tightly with brush swipes, camera clicks, tape rips, and celebratory climax swells."
    },
    "visual_rules": {
      "color_grade": "Bold saturated stylized cinema: vibrant clean pops without clipping skin",
      "caption_enabled": false,
      "caption_style": "Hand-drawn kinetic title accents and bold playful step labels",
      "caption_placement": "Creative screen space complementing the shot",
      "max_words_per_line": 4,
      "chapter_cards": "Animated playful progress/sketch cards"
    },
    "beats": [
      {
        "id": "wild-spark",
        "label": "Visual Cold Open & Spark",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Show a flash of the wild creative goal + immediate visual punch.",
        "camera": "Stop-motion burst -> energetic A-roll",
        "cut_rule": "1.2s rapid cuts ending on crisp music drop",
        "audio_cue": "Beat hits hard after playful SFX click",
        "ai_instruction": "Open with highest-color/motion burst before clear 1-line creative goal."
      },
      {
        "id": "sketch-prep",
        "label": "Concept & First Mess",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 30,
        "goal": "Turn the blank canvas/page/room into visible early momentum.",
        "camera": "Overhead progress + colorful prop shots",
        "cut_rule": "2.2s ASL snapped to track percussion",
        "audio_cue": "Playful groove at -19 dB under voice, -7 dB solo",
        "ai_instruction": "Cluster early sketch/prep clips into beat-synced montage."
      },
      {
        "id": "creative-flow",
        "label": "Creation Montage (Stop-Mo)",
        "color_role": "broll",
        "pct_start": 30,
        "pct_end": 65,
        "goal": "Deliver pure satisfying creative progress without dragging.",
        "camera": "12fps stop-motion bursts + tactile macro shots",
        "cut_rule": "1.0–2.0s bursts alternating with quick honest status lines",
        "audio_cue": "Layer brush/tape/snap Foley onto beats",
        "ai_instruction": "Tag progress timelapse/stop-motion bursts and align transitions to downbeats."
      },
      {
        "id": "creative-block",
        "label": "Doubt / Ruin Moment",
        "color_role": "turn",
        "pct_start": 65,
        "pct_end": 82,
        "goal": "Show the ugly middle where it almost gets scrapped: makes the win feel human.",
        "camera": "Tight honest handheld reaction + mistake close-up",
        "cut_rule": "Drop pace briefly to 3.4s ASL",
        "audio_cue": "Drop energetic track; warm quiet piano/silence",
        "ai_instruction": "Flag frustration line; mute bouncy beat cleanly before turnaround."
      },
      {
        "id": "big-reveal",
        "label": "Final Reveal & Joy",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Reveal the finished piece with cinematic pride and crisp emotional close.",
        "camera": "Slow reveal tilt -> wide hero showcase",
        "cut_rule": "Hold reveal beauty frames cleanly 3–4s",
        "audio_cue": "Full soundtrack swell resolving warmly",
        "ai_instruction": "Place cleanest finished hero shots at climax; end right after peak payoff."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 66,
      "ai_handles": [
        "Trimming A-roll silences >210ms and building the narrative arc",
        "Auto-detecting music transients and placing beat markers for match cuts",
        "Compiling overhead photo sequences into crisp 12fps stop-motion clips",
        "Audio leveling (-14 LUFS) + automated music ducking"
      ],
      "human_handles": [
        "Hand-crafting creative shape/color match cuts and emotional soundtrack timing"
      ],
      "recommended_stack": [
        "FFmpeg image2 stop-motion",
        "WhisperX",
        "Beat Detector",
        "Resolve / Premiere"
      ],
      "ffmpeg_hint": "framerate=12 stop-motion concat + silenceremove=0.21s + loudnorm=I=-14:TP=-1"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Compile Stop-Motion Bursts",
        "owner": "AI",
        "tool": "FFmpeg",
        "instruction": "Turn overhead step photo bursts into crisp 12fps sequence clips."
      },
      {
        "step": 2,
        "title": "Tighten Creative Story",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Order into Spark -> Mess -> Flow -> Doubt -> Final Reveal."
      },
      {
        "step": 3,
        "title": "Beat-Sync Montage Markers",
        "owner": "AI",
        "tool": "Beat Detector",
        "instruction": "Place downbeat cut markers for whip/match transitions."
      },
      {
        "step": 4,
        "title": "Artistic Match-Cut & SFX Pass",
        "owner": "Human",
        "tool": "NLE",
        "instruction": "Fine-tune shape/color match cuts and tactile creative SFX."
      }
    ],
    "preshoot_checklist": [
      "Lock one tripod overhead for 12fps stop-motion progress snaps every few minutes",
      "Pick 2–3 bold signature colors for clothing, backdrop, or lights",
      "Film honest reaction right when the piece looks messy in the middle",
      "Hold the finished hero shot in multiple clean angles (wide, macro, slow pan)"
    ],
    "avoid": [
      "Boring un-edited 10-minute painting/coding time-lapses with flat music",
      "Skipping the 'ugly middle' doubt moment (makes the reveal feel fake)",
      "Muddy flat lighting that kills vibrant creative energy"
    ],
    "hooks": [
      {
        "visual": "Rapid 12fps blank canvas bursting to life in 3 seconds",
        "spoken": "I gave myself one week to build the coolest thing I've ever made in this room."
      },
      {
        "visual": "Colorful match cut: paintbrush wipe -> giant outdoor mural",
        "spoken": "Wait until you see what happens when we take this out into the real world."
      },
      {
        "visual": "Ripping up failed sketch -> slamming fresh paper down",
        "spoken": "Version one was garbage: so I broke every rule I usually follow."
      }
    ],
    "music_brief": {
      "bpm_range": "106–130 BPM",
      "genres": [
        "Vibrant indie-funk",
        "Playful hip-hop percussion",
        "Emotional cinematic pop"
      ],
      "search_keywords": [
        "creative art vlog funk",
        "colorful indie drums",
        "energetic cinematic swell"
      ],
      "sfx_kit": [
        "Paint/brush swipe",
        "Tape rip",
        "Camera click",
        "Riser into reveal"
      ]
    },
    "gear_matrix": {
      "phone_setup": "4K24 phone + overhead clamp arm for stop-motion interval snaps + colorful RGB tube/bulb",
      "pro_setup": "24mm f/1.4 + sturdy overhead rig + bright RGB practical accents",
      "mic_rule": "Crisp on-camera shotgun for punchy real-life SFX + wireless lav for dialogue",
      "lighting_rule": "Bold controlled studio color contrast with bright clean key light on subject",
      "shutter_rule": "1/50s at 24fps (1/100s on sharp stop-motion action)"
    },
    "packaging": {
      "title_formula": "I Turned [Ordinary Object/Space] Into [Bold Creative Vision]",
      "thumbnail_formula": "Ultra-vibrant high-saturation Before/After or finished hero art + creator beaming",
      "first_5s_match": "Flash the vivid creative motion + core mission immediately."
    },
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Gawx",
        "handle": "@gawx_art",
        "platform": "Instagram"
      },
      {
        "name": "Dan Mace",
        "handle": "@danmace",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "LX_4HSqMX5g",
      "title": "THE CREATIVE PROCESS, a film by Gawx",
      "channel": "Gawx Art",
      "url": "https://www.youtube.com/watch?v=LX_4HSqMX5g",
      "thumbnail_url": "https://i.ytimg.com/vi/LX_4HSqMX5g/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "12fps stop-motion bursts, color-blocked frames, and joyful music swells."
    },
    "color_palette": [
      {
        "name": "Ink Shadow",
        "role": "shadows",
        "hex": "#141418"
      },
      {
        "name": "Studio Blue",
        "role": "midtones",
        "hex": "#2E5B9A"
      },
      {
        "name": "Canvas White",
        "role": "highlights",
        "hex": "#F8F7F2"
      },
      {
        "name": "Primary Orange",
        "role": "accent",
        "hex": "#F97316"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Vivid Art",
      "temp_shift": "+120K",
      "contrast": "+18",
      "saturation": "+20",
      "grain_pct": 7,
      "reference_lut": "Primary Color Film Pop"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#141418",
      "safe_zone_bottom_pct": 12,
      "position": "lower-left",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Auto-captions 4 words/line. Trim silences over 210ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 2.2s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-27.fcpxml for beat markers. Apply Primary Color Film Pop (+120K, contrast +18).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-28",
    "slug": "dobrik-420-hyper-montage",
    "name": "4:20 Hyper-Cut Comedy Squad Vlog",
    "family": "high-retention-youtube",
    "era": "2017-2021-squad-hypercut",
    "tagline": "Iconic 4-minute-20-second blitz: 8–15s micro-bits smash-cut right on the peak laugh with zero setup fluff.",
    "best_for": [
      "Fast hilarious friend crews, launch parties, studio hangs, and high-energy recaps",
      "Creators who want maximum laughs-per-minute in under 4.5 minutes",
      "Turning 3 hours of wild handheld footage into an addictive replay loop"
    ],
    "reference_feel": "Inspired by David Dobrik's 4:20 montage format: zero greeting, rapid-fire 8–15s comedic vignettes, smash cuts straight on punchlines, iconic abrupt ending.",
    "creators": {
      "primary": "David Dobrik",
      "also_like": [
        "Classic Squad Vlogs"
      ],
      "role": "Hyper-Cut Montage Pioneer",
      "youtube_url": "https://www.youtube.com/@DavidDobrik",
      "why_famous": "Perfected the exact 4:20 runtime formula: zero fluff, pure peak moments stitched back-to-back at breakneck speed.",
      "signature_moves": [
        "Exact 4:20 runtime target",
        "8–15s micro-bit vignettes",
        "Cut right on peak laugh",
        "Zero intro or outro"
      ]
    },
    "format": {
      "aspect": "16:9",
      "resolution": "1920x1080",
      "fps": 30,
      "runtime_sec": {
        "min": 220,
        "ideal": 260,
        "max": 300
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Near-horizontal high retention because every boring transition is mercilessly deleted."
    },
    "effort": "handheld",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 1.8,
      "cuts_per_min": 33,
      "max_static_shot_sec": 3.5,
      "silence_trim_ms": 140,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 150,
      "primary_transition": "smash cut right on peak laugh or shock reaction",
      "rhythm_note": "Target 260s (4:20). Every vignette gets 8–15s MAX: arrive late, leave the exact millisecond the joke peaks."
    },
    "shot_recipe": {
      "a_roll_pct": 78,
      "b_roll_pct": 17,
      "screen_or_graphic_pct": 5,
      "b_roll_hold_sec": [
        0.8,
        1.8
      ],
      "lens_feel": "16mm–24mm wide handheld so everyone fits inside the shot",
      "camera_movement": "Energetic whip handheld, constant leaning toward loudest reaction",
      "framing_notes": "Wide group body language; zero slow moody pans."
    },
    "audio_rules": {
      "target_lufs": -13.5,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -99,
      "music_bed_db_solo": -12,
      "sfx_density": "none",
      "room_tone_keep": false,
      "beat_sync": false,
      "sound_notes": "Zero continuous background music under comedy bits: raw energy & hard-limited group laughter drive the entire 4:20 rhythm."
    },
    "visual_rules": {
      "color_grade": "Clean punchy bright daylight/indoor look",
      "caption_enabled": false,
      "caption_style": "Zero heavy subtitles: only tiny quick context label if needed",
      "caption_placement": "Lower-center minimal",
      "max_words_per_line": 3,
      "chapter_cards": "None: relentless micro-bit stream"
    },
    "beats": [
      {
        "id": "instant-bit-1",
        "label": "Bit #1 Cold Laugh Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 8,
        "goal": "Drop directly into a hilarious 12s payoff with zero greeting.",
        "camera": "Wide chaotic handheld",
        "cut_rule": "Smash cut straight at peak laugh",
        "audio_cue": "Raw room energy, hard limiter -1 dB TP",
        "ai_instruction": "Open with highest laughter/energy spike in raw folder."
      },
      {
        "id": "micro-bit-stream",
        "label": "Rapid 8–15s Micro-Bits",
        "color_role": "aroll",
        "pct_start": 8,
        "pct_end": 85,
        "goal": "Stack 12–16 punchy standalone vignettes back-to-back with zero filler.",
        "camera": "Wide handheld group chemistry",
        "cut_rule": "1.8s ASL; ruthlessly cut every setup sentence that isn't funny",
        "audio_cue": "Pure raw voice/laughs, zero background bed",
        "ai_instruction": "Rank audio-energy clusters and stitch top 14 micro-scenes (8–15s each) totaling ~4:00."
      },
      {
        "id": "biggest-payoff-bit",
        "label": "Finale Peak Bit (4:20)",
        "color_role": "payoff",
        "pct_start": 85,
        "pct_end": 100,
        "goal": "Save the biggest reveal/laugh for the final 35 seconds and cut abruptly to black.",
        "camera": "Wide reaction shot",
        "cut_rule": "Abrupt black cut right at 4:20 (260s) on peak laugh",
        "audio_cue": "Peak cheer -> instant silence/end screen",
        "ai_instruction": "Lock timeline exit cleanly at ~260s right on peak laugh."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 70,
      "ai_handles": [
        "Scoring laughter/audio spikes across hours of raw crew footage",
        "Auto-assembling candidate 8–15s micro-bits totaling 260s (4:20)",
        "Hard limiting screaming/laughing peaks so audio sits cleanly at -13.5 LUFS"
      ],
      "human_handles": [
        "Curating the exact best 12 jokes and trimming final punchline frames"
      ],
      "recommended_stack": [
        "Audio Energy Peak Scorer",
        "WhisperX",
        "FFmpeg",
        "Resolve"
      ],
      "ffmpeg_hint": "silenceremove=0.14s + alimiter=limit=-1dB + loudnorm=I=-13.5:TP=-1"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Score Audio Peaks & Laughter",
        "owner": "AI",
        "tool": "Audio Energy",
        "instruction": "Isolate the top 25 highest-energy comedic moments."
      },
      {
        "step": 2,
        "title": "Trim to 8–15s Micro-Bits",
        "owner": "AI",
        "tool": "WhisperX + LLM",
        "instruction": "Start each bit late and cut setup fluff immediately."
      },
      {
        "step": 3,
        "title": "Pack to Exact 4:20 (260s)",
        "owner": "AI",
        "tool": "EDL Builder",
        "instruction": "Sequence best bits saving peak moment for final 30s."
      },
      {
        "step": 4,
        "title": "Punchline Frame Trim",
        "owner": "Human",
        "tool": "NLE",
        "instruction": "Cut each bit within 2–4 frames of peak laugh."
      }
    ],
    "preshoot_checklist": [
      "Shoot wide (16–24mm) so multiple people and reactions fit inside one frame",
      "Don't film boring travel between spots: only press record when energy spikes",
      "Keep camera steady enough to read faces even while moving quickly",
      "Capture at least 15 distinct micro-situations to fill a killer 4:20"
    ],
    "avoid": [
      "Dragging past 4:30 with filler transitions and slow small talk",
      "Leaving the camera rolling 5 seconds AFTER the laugh dies",
      "Adding slow sentimental background music under quick comedy bits"
    ],
    "hooks": [
      {
        "visual": "Wide living room -> instant prank reveal in 1.5 seconds",
        "spoken": "(No greeting: straight into live chaos & laughter)"
      },
      {
        "visual": "Car door whips open -> friend screaming in disbelief",
        "spoken": "\"Wait: whose car is that?!\""
      },
      {
        "visual": "Holding ridiculous surprise behind back",
        "spoken": "\"Close your eyes for three seconds!\""
      }
    ],
    "music_brief": {
      "bpm_range": "0 BPM (Raw Energy)",
      "genres": [
        "None under dialogue: pure raw room chaos",
        "Optional 3s upbeat outro sting"
      ],
      "search_keywords": [
        "no music comedy montage"
      ],
      "sfx_kit": [
        "None: real laughter & slams carry the track"
      ]
    },
    "gear_matrix": {
      "phone_setup": "Wide 0.5x/1x handheld phone + wrist strap for chaotic runs",
      "pro_setup": "Compact 16–24mm f/2.8 handheld + top shotgun mic with limiter enabled",
      "mic_rule": "On-camera shotgun captures room laughs cleanly: ALWAYS turn on audio limiter",
      "lighting_rule": "Even bright room/daylight so whip reactions stay clear",
      "shutter_rule": "1/60s at 30fps"
    },
    "packaging": {
      "title_formula": "BIGGEST [SURPRISE / PRANK / NIGHT]!! (punchy, high energy)",
      "thumbnail_formula": "Wide chaotic candid laugh/shock reaction frame, minimal 0–2 word text",
      "first_5s_match": "Immediate laugh peak within 2 seconds, zero intro."
    },
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "David Dobrik",
        "handle": "@daviddobrik",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "oy80-T0JJtA",
      "title": "SURPRISING BEST FRIENDS WITH 3 NEW CARS!",
      "channel": "David Dobrik",
      "url": "https://www.youtube.com/watch?v=oy80-T0JJtA",
      "thumbnail_url": "https://i.ytimg.com/vi/oy80-T0JJtA/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "4:20 micro-bit structure cutting right on peak laugh with zero outro."
    },
    "color_palette": [
      {
        "name": "Night Flash",
        "role": "shadows",
        "hex": "#111114"
      },
      {
        "name": "LA Concrete",
        "role": "midtones",
        "hex": "#6F6E6D"
      },
      {
        "name": "High Key Sun",
        "role": "highlights",
        "hex": "#FFFFFF"
      },
      {
        "name": "Laugh Coral",
        "role": "accent",
        "hex": "#FB7185"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Natural Wide",
      "temp_shift": "+100K",
      "contrast": "+12",
      "saturation": "+10",
      "grain_pct": 0,
      "reference_lut": "Bright Handheld LA"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 14,
      "position": "none",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Auto-captions 3 words/line. Trim silences over 140ms.",
      "palmier": "Run scene-detect + beats, then timeline-export --format palmier. Target ASL 1.8s and -13.5 LUFS.",
      "resolve": "Import /fcpxml/V-28.fcpxml for beat markers. Apply Bright Handheld LA (+100K, contrast +12).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -13.5"
    }
  },
  {
    "id": "V-29",
    "slug": "dream-chaser-cinema",
    "name": "Dream Chasing Youth Cinema",
    "family": "cinematic-story",
    "tagline": "Kinetic handheld chases, optimistic music swells, and raw coming-of-age energy inspired by Kelly Wakasa.",
    "best_for": [
      "Creative goal sprints and moving cities",
      "High-energy friend adventures with heart",
      "Young builders documenting big leaps"
    ],
    "reference_feel": "Casey-lineage optimism updated with looser handheld intimacy and warm summer film color.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 360,
        "ideal": 660,
        "max": 1200
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "planned",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.8,
      "cuts_per_min": 21,
      "max_static_shot_sec": 5,
      "silence_trim_ms": 260,
      "filler_word_removal": "moderate",
      "j_l_cut_offset_ms": 420,
      "primary_transition": "motion match-cut & music swell wipe",
      "rhythm_note": "Fast joyful bursts on beats followed by honest slow-down voiceover."
    },
    "shot_recipe": {
      "a_roll_pct": 40,
      "b_roll_pct": 55,
      "screen_or_graphic_pct": 5,
      "b_roll_hold_sec": [
        1.4,
        3.4
      ],
      "lens_feel": "20mm to 35mm wide handheld",
      "camera_movement": "Running follow shots, bike tracking, rooftop pans",
      "framing_notes": "Dynamic movement with sunlit flare and candid faces."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -18,
      "music_bed_db_solo": -6,
      "sfx_density": "moderate",
      "room_tone_keep": true,
      "beat_sync": true,
      "sound_notes": "Indie rock and anthemic drums swelling on milestone moments."
    },
    "visual_rules": {
      "color_grade": "Warm nostalgic highlights, crisp shadows, light halation",
      "caption_enabled": false,
      "caption_style": "Clean handwritten chapter words only",
      "caption_placement": "Center title cards",
      "max_words_per_line": 4,
      "chapter_cards": "Minimal bold chapter slates"
    },
    "beats": [
      {
        "id": "spark-open",
        "label": "Spark Cold Open",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Drop into high-energy motion stating one bold dream or goal.",
        "camera": "Wide running shot cutting to tight face",
        "cut_rule": "1.4s cuts into quick title hit",
        "audio_cue": "Rising drum swell",
        "ai_instruction": "Open with highest motion clip and single thesis line."
      },
      {
        "id": "chase-setup",
        "label": "The Plan and Crew",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 28,
        "goal": "Introduce the stakes, location, and friends joining.",
        "camera": "Handheld two-shots and room prep",
        "cut_rule": "L-cut narration across prep clips",
        "audio_cue": "Upbeat indie guitar bed",
        "ai_instruction": "Bridge talking gaps with motion prep B-roll."
      },
      {
        "id": "momentum-run",
        "label": "Chaos Montage",
        "color_role": "broll",
        "pct_start": 28,
        "pct_end": 65,
        "goal": "Stack escalating progress, laughs, and city movement.",
        "camera": "Wide tracking and detail inserts",
        "cut_rule": "Snap cuts directly to snare hits",
        "audio_cue": "Full music drop with street Foley",
        "ai_instruction": "Align action peaks to track downbeats."
      },
      {
        "id": "real-talk",
        "label": "Quiet Doubt Beat",
        "color_role": "turn",
        "pct_start": 65,
        "pct_end": 82,
        "goal": "Pause energy for an honest doubt or turning point.",
        "camera": "Eye-level tripod or parked car",
        "cut_rule": "Slow ASL to 4.5s, drop drums",
        "audio_cue": "Soft piano or ambient room tone",
        "ai_instruction": "Drop bed volume completely during confession line."
      },
      {
        "id": "payoff-end",
        "label": "Sunset Payoff",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Land the emotional win and close on a forward-looking frame.",
        "camera": "Golden hour wide silhouette",
        "cut_rule": "Clean resolve cut on final chord",
        "audio_cue": "Full anthemic chorus tail",
        "ai_instruction": "Place hero beauty clips under final takeaway sentence."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 68,
      "ai_handles": [
        "Tightening dialogue spine",
        "Beat-snapping chase montage clips"
      ],
      "human_handles": [
        "Picking emotional music swell drop",
        "Color matching golden hour"
      ],
      "recommended_stack": [
        "WhisperX",
        "Resolve",
        "FFmpeg"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.26s && loudnorm=I=-14:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 260ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 2.8s average shot length with motion match-cut & music swell wipe."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -14 LUFS, check music drops, and apply Warm Summer 16mm."
      }
    ],
    "preshoot_checklist": [
      "Capture golden-hour running wide shot",
      "Film 10+ candid laugh reactions",
      "Record one quiet direct-to-lens reflection",
      "Grab city ambience between scenes"
    ],
    "avoid": [
      "Generic corporate stock tracks",
      "Cutting off genuine laughter early",
      "Flat unmotivated talking head stretches"
    ],
    "hooks": [
      {
        "visual": "Sprinting across empty rooftop at sunrise",
        "spoken": "I have 30 days to make this city feel like home."
      },
      {
        "visual": "Boarding a one-way flight with one backpack",
        "spoken": "Everyone told me to wait another year. I left today."
      },
      {
        "visual": "Late-night studio whiteboard wiped clean",
        "spoken": "Here is what happens when you bet on the scary idea."
      }
    ],
    "music_brief": {
      "bpm_range": "112-132 BPM",
      "genres": [
        "Indie Rock",
        "Anthemic Lo-Fi",
        "Summer Electronic"
      ],
      "search_keywords": [
        "coming of age indie vlog",
        "uplifting cinematic vlog"
      ],
      "sfx_kit": [
        "camera shutter",
        "footsteps concrete",
        "subtle wind whoosh"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone wide 0.5x + Action mode + wireless lav",
      "pro_setup": "Sony FX3 / A7SIII + 24mm f/1.4 + Rode VideoMic",
      "shutter_rule": "1/50s at 24fps",
      "lighting_rule": "Chasing golden hour and neon city practicals"
    },
    "packaging": {
      "title_formula": "DO WHAT [BOLD VERB] / Moving to [City] at [Age]",
      "thumbnail_formula": "High-motion sunlit candid frame with 2 to 3 bold white words",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Kelly Wakasa",
      "also_like": [
        "Casey Neistat",
        "Dan Mace",
        "Ben Brown"
      ],
      "role": "Kinetic Lifestyle Filmmaker",
      "youtube_url": "https://www.youtube.com/@kellywakasa",
      "why_famous": "Carried Casey Neistat momentum into joyful Gen-Z dream-chasing storytelling and raw friendship energy.",
      "signature_moves": [
        "Golden-hour sprint cold opens",
        "Bold minimal title words",
        "Honest late-night car pauses",
        "Anthemic indie swells"
      ]
    },
    "era": "2021-2025-anti-vlog-retention",
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Kelly Wakasa",
        "handle": "@kellywakasa",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "Ez2Utm4c35k",
      "title": "DO WHAT EXCITES",
      "channel": "Kelly Wakasa",
      "thumbnail_url": "https://i.ytimg.com/vi/Ez2Utm4c35k/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "High-energy coming-of-age framing carrying the Casey Neistat torch.",
      "url": "https://www.youtube.com/watch?v=Ez2Utm4c35k"
    },
    "color_palette": [
      {
        "name": "Night Alley",
        "role": "shadows",
        "hex": "#141418"
      },
      {
        "name": "Denim Mid",
        "role": "midtones",
        "hex": "#4D637A"
      },
      {
        "name": "Sun Haze",
        "role": "highlights",
        "hex": "#F6EFE4"
      },
      {
        "name": "Spark Gold",
        "role": "accent",
        "hex": "#F59E0B"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Warm Film",
      "temp_shift": "+220K",
      "contrast": "+16",
      "saturation": "+8",
      "grain_pct": 9,
      "reference_lut": "Warm Summer 16mm"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 12,
      "position": "center-title-only",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Clean frame captions off. Trim silences over 260ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 2.8s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-29.fcpxml for beat markers. Apply Warm Summer 16mm (+220K, contrast +16).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-30",
    "slug": "story-first-daily",
    "name": "Story First Daily Micro Film",
    "family": "cinematic-story",
    "tagline": "Tight micro-stories, sharp curiosity hooks, and intentional B-roll sequences inspired by Jesse Driftwood.",
    "best_for": [
      "Daily creative vlogs under 8 minutes",
      "Teaching storytelling inside real life",
      "Hybrid YouTube and Reels creators"
    ],
    "reference_feel": "Stripped-down filmmaker craft where every single cut earns the next second.",
    "format": {
      "aspect": "both",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 180,
        "ideal": 420,
        "max": 660
      },
      "platforms": [
        "YouTube",
        "Reels"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "light",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.5,
      "cuts_per_min": 24,
      "max_static_shot_sec": 4.5,
      "silence_trim_ms": 220,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 480,
      "primary_transition": "hard cut on action & J-cut voice",
      "rhythm_note": "Tight 3-beat mini arcs inside every chapter with zero filler."
    },
    "shot_recipe": {
      "a_roll_pct": 45,
      "b_roll_pct": 45,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        1.3,
        3
      ],
      "lens_feel": "24mm f/1.8 natural perspective",
      "camera_movement": "Locked studio setups mixed with snappy handheld detail moves",
      "framing_notes": "Rule-of-thirds speaking head with foreground texture."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -19,
      "music_bed_db_solo": -8,
      "sfx_density": "moderate",
      "room_tone_keep": true,
      "beat_sync": true,
      "sound_notes": "Tactile acoustic percussion matched with J-cut breath leads."
    },
    "visual_rules": {
      "color_grade": "Clean neutral darks, slightly desaturated greens, crisp skin",
      "caption_enabled": true,
      "caption_style": "Crisp minimal lower-third keywords",
      "caption_placement": "Lower center safe zone",
      "max_words_per_line": 4,
      "chapter_cards": "Simple sans-serif chapter lines"
    },
    "beats": [
      {
        "id": "hook-q",
        "label": "Hook Question",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Raise an immediate curiosity question in under 10 seconds.",
        "camera": "Close talking face + fast proof insert",
        "cut_rule": "Cut at 1.5s to visual proof",
        "audio_cue": "Clean click into groove",
        "ai_instruction": "Extract strongest opening claim."
      },
      {
        "id": "friction",
        "label": "Story Tension",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 35,
        "goal": "Frame the creative friction or real problem.",
        "camera": "Studio desk + over-shoulder clips",
        "cut_rule": "Trim all pauses >220ms",
        "audio_cue": "Steady minimalist bed",
        "ai_instruction": "Pair narrative with screen or desk B-roll."
      },
      {
        "id": "method",
        "label": "Visual Breakdown",
        "color_role": "broll",
        "pct_start": 35,
        "pct_end": 78,
        "goal": "Deliver steps as visual mini-stories instead of lectures.",
        "camera": "Alternating close detail and face",
        "cut_rule": "Switch shot angle every 2.5s",
        "audio_cue": "Subtle transition hits",
        "ai_instruction": "Insert B-roll callout on every step noun."
      },
      {
        "id": "button",
        "label": "Punchy Button",
        "color_role": "payoff",
        "pct_start": 78,
        "pct_end": 100,
        "goal": "Deliver clear payoff and hard exit.",
        "camera": "Clean wide closing frame",
        "cut_rule": "Zero rambling outro",
        "audio_cue": "Track resolves sharp",
        "ai_instruction": "End within 3s of final lesson line."
      }
    ],
    "ai_editability": {
      "score": 8,
      "tier": "high",
      "automated_pct": 78,
      "ai_handles": [
        "Pruning filler sentences",
        "Marking hook-to-payoff loops",
        "Building J-cut overlaps"
      ],
      "human_handles": [
        "Refining final story twist"
      ],
      "recommended_stack": [
        "WhisperX",
        "Gemini Vision",
        "Resolve XML"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.22s && loudnorm=I=-14:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 220ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 2.5s average shot length with hard cut on action & J-cut voice."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -14 LUFS, check music drops, and apply Clean Studio Film."
      }
    ],
    "preshoot_checklist": [
      "Write one sentence story question before filming",
      "Shoot 3 matching angles of key hands-on action",
      "Capture quiet lav dialogue"
    ],
    "avoid": [
      "Long rambling intros",
      "Showing static face without B-roll proof",
      "Over-processed lens flares"
    ],
    "hooks": [
      {
        "visual": "Side-by-side clip comparison snapping sharply",
        "spoken": "Nobody stops watching a good story. Here is the exact cut."
      },
      {
        "visual": "Hand hitting pause on crowded timeline",
        "spoken": "I cut half this vlog and doubled the watch time."
      },
      {
        "visual": "Close coffee pour snapping to studio wide",
        "spoken": "Three seconds decide if they stay or leave."
      }
    ],
    "music_brief": {
      "bpm_range": "95-115 BPM",
      "genres": [
        "Minimal Hip-Hop",
        "Clean Acoustic",
        "Warm Synth"
      ],
      "search_keywords": [
        "storytelling vlog music",
        "modern filmmaker groove"
      ],
      "sfx_kit": [
        "mouse click",
        "subtle riser",
        "paper slide"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone 24fps + wireless lav + compact tripod",
      "pro_setup": "Sony A7IV + 24mm f/1.4 + shotgun mic",
      "shutter_rule": "1/50s at 24fps",
      "lighting_rule": "Soft key window + dark practical background"
    },
    "packaging": {
      "title_formula": "Keep Them Watching: [Specific Story Habit]",
      "thumbnail_formula": "Clean face + simple visual timeline cue, max 3 words",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Jesse Driftwood",
      "also_like": [
        "Casey Neistat",
        "Matt D'Avella"
      ],
      "role": "Story-First Daily Filmmaker",
      "youtube_url": "https://www.youtube.com/@JesseDriftwood",
      "why_famous": "Championed tight micro-story craft and retention discipline inside everyday filmmaker vlogs.",
      "signature_moves": [
        "Instant curiosity hook",
        "Fast 3-beat visual loops",
        "Crisp tactile J-cuts",
        "Clean zero-fluff exits"
      ]
    },
    "era": "2015-2019-cinematic",
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Jesse Driftwood",
        "handle": "@jessedriftwood",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "iteHMISC2ds",
      "title": "Keep them watching - Tips for better story telling!",
      "channel": "JesseDriftwood",
      "thumbnail_url": "https://i.ytimg.com/vi/iteHMISC2ds/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Practical story-first daily filmmaking rhythm.",
      "url": "https://www.youtube.com/watch?v=iteHMISC2ds"
    },
    "color_palette": [
      {
        "name": "Studio Shadow",
        "role": "shadows",
        "hex": "#121215"
      },
      {
        "name": "Warm Wood",
        "role": "midtones",
        "hex": "#785D47"
      },
      {
        "name": "Paper Light",
        "role": "highlights",
        "hex": "#F4F2EE"
      },
      {
        "name": "Marker Lime",
        "role": "accent",
        "hex": "#C8F169"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Crisp",
      "temp_shift": "+80K",
      "contrast": "+14",
      "saturation": "-4",
      "grain_pct": 4,
      "reference_lut": "Clean Studio Film"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 16,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set both 24fps. 4 words/line max. Trim silences over 220ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 2.5s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-30.fcpxml for beat markers. Apply Clean Studio Film (+80K, contrast +14).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-31",
    "slug": "couple-travel-adventure",
    "name": "Couple Travel Adventure Vlog",
    "family": "high-retention-youtube",
    "tagline": "Warm bucket-list travel documentaries balancing two-person chemistry, maps, and honest budget moments.",
    "best_for": [
      "International travel series and road trips",
      "Co-hosted partner or duo channels",
      "Long-form weekend binge episodes"
    ],
    "reference_feel": "Accessible cinematic travel storytelling modeled after Kara and Nate.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 600,
        "ideal": 1200,
        "max": 2400
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "planned",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 3.1,
      "cuts_per_min": 19,
      "max_static_shot_sec": 6,
      "silence_trim_ms": 320,
      "filler_word_removal": "moderate",
      "j_l_cut_offset_ms": 400,
      "primary_transition": "route-map wipe & environmental cut",
      "rhythm_note": "Alternating scenic wonder shots with candid reaction banter."
    },
    "shot_recipe": {
      "a_roll_pct": 45,
      "b_roll_pct": 45,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        1.6,
        3.7
      ],
      "lens_feel": "16-35mm travel zoom + drone",
      "camera_movement": "Two-shot selfie walks, smooth drone reveals, train windows",
      "framing_notes": "Keep both hosts balanced with landscape context behind."
    },
    "audio_rules": {
      "target_lufs": -15,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -8,
      "sfx_density": "light",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Warm acoustic indie folk leaving room for real outdoor weather."
    },
    "visual_rules": {
      "color_grade": "Vibrant natural sky blues and warm golden skin tones",
      "caption_enabled": false,
      "caption_style": "Location and route map lower-thirds",
      "caption_placement": "Lower left margin",
      "max_words_per_line": 5,
      "chapter_cards": "Day / Country map cards"
    },
    "beats": [
      {
        "id": "dest-hook",
        "label": "Destination Cold Open",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 8,
        "goal": "Show the single wildest view or challenge ahead.",
        "camera": "Drone reveal + amazed reaction",
        "cut_rule": "Tease 4 peak moments in 12s",
        "audio_cue": "Big ambient swell",
        "ai_instruction": "Pull highest-energy reaction and drone clip."
      },
      {
        "id": "journey",
        "label": "Getting There",
        "color_role": "setup",
        "pct_start": 8,
        "pct_end": 30,
        "goal": "Show flights, trains, logistics, and real costs.",
        "camera": "Airport and transit handheld",
        "cut_rule": "Keep map transitions snappy",
        "audio_cue": "Light travel guitar",
        "ai_instruction": "Insert location tag whenever city changes."
      },
      {
        "id": "experience",
        "label": "Main Adventure",
        "color_role": "broll",
        "pct_start": 30,
        "pct_end": 80,
        "goal": "Immerse viewers in the stay, food, and activity.",
        "camera": "Wide scenery + close POV",
        "cut_rule": "3.1s ASL blending action and faces",
        "audio_cue": "Dynamic upbeat folk",
        "ai_instruction": "Keep natural ambience under outdoor dialogue."
      },
      {
        "id": "reflection",
        "label": "Honest Verdict",
        "color_role": "payoff",
        "pct_start": 80,
        "pct_end": 100,
        "goal": "Share what it cost and if it was worth the trip.",
        "camera": "Sunset two-shot sit-down",
        "cut_rule": "Hold warm closing shot 5s",
        "audio_cue": "Warm acoustic fade",
        "ai_instruction": "Keep final recommendation direct and clear."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 65,
      "ai_handles": [
        "Sorting footage by day",
        "Generating map route timestamps"
      ],
      "human_handles": [
        "Shaping emotional finale",
        "Balancing duo banter"
      ],
      "recommended_stack": [
        "WhisperX",
        "Resolve",
        "GeoLayers"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.32s && loudnorm=I=-15:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 320ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 3.1s average shot length with route-map wipe & environmental cut."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -15 LUFS, check music drops, and apply Natural Adventure Daylight."
      }
    ],
    "preshoot_checklist": [
      "Film boarding and arrival signs",
      "Get 5s drone or wide establishing clip per location",
      "Record candid end-of-day cost recap"
    ],
    "avoid": [
      "Showing only scenery with zero human stakes",
      "Skipping transit friction",
      "Over-saturated fake HDR sky"
    ],
    "hooks": [
      {
        "visual": "Stepping onto balcony overlooking glaciers",
        "spoken": "We just spent 48 hours in the most remote hotel we could find."
      },
      {
        "visual": "Overnight sleeper train door sliding open",
        "spoken": "This $19 train ride crossed three borders while we slept."
      },
      {
        "visual": "Checking map pin in rainstorm",
        "spoken": "Our flight got canceled, so we picked a random town instead."
      }
    ],
    "music_brief": {
      "bpm_range": "98-118 BPM",
      "genres": [
        "Indie Folk",
        "Acoustic Adventure",
        "Warm Ambient"
      ],
      "search_keywords": [
        "travel documentary folk",
        "scenic adventure acoustic"
      ],
      "sfx_kit": [
        "plane cabin",
        "train rattle",
        "wind breeze"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone 15/16 Pro + gimbal + dual DJI mics",
      "pro_setup": "Sony A7C II + 16-35mm + DJI Mini drone",
      "shutter_rule": "1/50s at 24fps (ND outdoors)",
      "lighting_rule": "Natural golden hour and cabin practicals"
    },
    "packaging": {
      "title_formula": "100th Country / We Spent [Time] Inside [Wild Place]",
      "thumbnail_formula": "Wide scenic backdrop with two expressive faces",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Kara and Nate",
      "also_like": [
        "FunForLouis",
        "Yes Theory"
      ],
      "role": "Couple Travel Vloggers",
      "youtube_url": "https://www.youtube.com/@KaraandNate",
      "why_famous": "Turned full-time travel across 100+ countries into warm, bingeable documentary episodes.",
      "signature_moves": [
        "Animated country route maps",
        "Duo reaction honesty",
        "Real cost transparency",
        "Epic establishing drone shots"
      ]
    },
    "era": "2017-2021-squad-hypercut",
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Kara and Nate",
        "handle": "@karaandnate",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "FuFv4iF8wgg",
      "title": "100th COUNTRY DOCUMENTARY",
      "channel": "Kara and Nate",
      "thumbnail_url": "https://i.ytimg.com/vi/FuFv4iF8wgg/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Bucket-list couple documentary pacing and map storytelling.",
      "url": "https://www.youtube.com/watch?v=FuFv4iF8wgg"
    },
    "color_palette": [
      {
        "name": "Alpine Shadow",
        "role": "shadows",
        "hex": "#141D24"
      },
      {
        "name": "Fjord Blue",
        "role": "midtones",
        "hex": "#3E6B89"
      },
      {
        "name": "Cloud Soft",
        "role": "highlights",
        "hex": "#F4F6F7"
      },
      {
        "name": "Compass Amber",
        "role": "accent",
        "hex": "#D97706"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Travel",
      "temp_shift": "+140K",
      "contrast": "+12",
      "saturation": "+10",
      "grain_pct": 2,
      "reference_lut": "Natural Adventure Daylight"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 600,
      "text_color": "#FFFFFF",
      "bg_color": "#141D24",
      "safe_zone_bottom_pct": 12,
      "position": "lower-left",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Clean frame captions off. Trim silences over 320ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 3.1s and -15 LUFS.",
      "resolve": "Import /fcpxml/V-31.fcpxml for beat markers. Apply Natural Adventure Daylight (+140K, contrast +12).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -15"
    }
  },
  {
    "id": "V-32",
    "slug": "cultural-street-explorer",
    "name": "Cultural Street Explorer Vlog",
    "family": "high-retention-youtube",
    "tagline": "Fast, friendly street-level cultural immersion spotlighting real locals, neighborhoods, and everyday life.",
    "best_for": [
      "City deep-dives and local guides",
      "Meeting artisans and locals on camera",
      "Educational travel series"
    ],
    "reference_feel": "High-curiosity street journalism built for instant empathy and energy.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 30,
      "runtime_sec": {
        "min": 480,
        "ideal": 960,
        "max": 1600
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "light",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.7,
      "cuts_per_min": 22,
      "max_static_shot_sec": 5,
      "silence_trim_ms": 260,
      "filler_word_removal": "moderate",
      "j_l_cut_offset_ms": 320,
      "primary_transition": "hard cut & subtitle pop",
      "rhythm_note": "Brisk walk-and-talk anchored by genuine local conversations."
    },
    "shot_recipe": {
      "a_roll_pct": 55,
      "b_roll_pct": 35,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        1.4,
        3.2
      ],
      "lens_feel": "16-24mm handheld close street lens",
      "camera_movement": "Walking shoulder-level POV alongside locals",
      "framing_notes": "Tight lively frame putting local guests beside the host."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -9,
      "sfx_density": "light",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Keep authentic street chatter and local music bleeding naturally."
    },
    "visual_rules": {
      "color_grade": "Crisp true-to-life documentary color",
      "caption_enabled": true,
      "caption_style": "Clean white subtitles for local guest audio",
      "caption_placement": "Lower center",
      "max_words_per_line": 7,
      "chapter_cards": "Neighborhood & fact callouts"
    },
    "beats": [
      {
        "id": "street-hook",
        "label": "Neighborhood Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Introduce the surprising local fact or place immediately.",
        "camera": "Busy street walk straight into lens",
        "cut_rule": "Rapid 2s intro clips",
        "audio_cue": "Real crowd sound",
        "ai_instruction": "Open with strongest local reaction quote."
      },
      {
        "id": "local-guide",
        "label": "Meet the Locals",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 45,
        "goal": "Walk through shops, homes, and markets with real voices.",
        "camera": "Two-shot handheld walk",
        "cut_rule": "Subtitle every guest phrase cleanly",
        "audio_cue": "Subtle regional groove",
        "ai_instruction": "Tighten walk gaps while preserving greetings."
      },
      {
        "id": "deep-moment",
        "label": "Surprising Story",
        "color_role": "turn",
        "pct_start": 45,
        "pct_end": 82,
        "goal": "Highlight the human story behind the tradition.",
        "camera": "Close expressive portrait + craft B-roll",
        "cut_rule": "Hold reactions 3.5s",
        "audio_cue": "Soft acoustic underscore",
        "ai_instruction": "Keep emotional guest lines uncut."
      },
      {
        "id": "wrap",
        "label": "Takeaway Goodbye",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Thank the community and summarize what changed your view.",
        "camera": "Group wave + street wide",
        "cut_rule": "Warm 4s close",
        "audio_cue": "Upbeat fade out",
        "ai_instruction": "End cleanly on group smile."
      }
    ],
    "ai_editability": {
      "score": 8,
      "tier": "high",
      "automated_pct": 75,
      "ai_handles": [
        "Translating/subtitling guest speech",
        "Removing dead walk gaps"
      ],
      "human_handles": [
        "Keeping respectful cultural nuance"
      ],
      "recommended_stack": [
        "WhisperX",
        "Resolve",
        "FFmpeg"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.26s && loudnorm=I=-14:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 260ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 2.7s average shot length with hard cut & subtitle pop."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -14 LUFS, check music drops, and apply Neutral Street Doc."
      }
    ],
    "preshoot_checklist": [
      "Capture street signs and neighborhood map facts",
      "Carry dual wireless mics for spontaneous guests",
      "Film local craft details closely"
    ],
    "avoid": [
      "Speaking over guests",
      "Rushing authentic smiles",
      "Over-dramatic horror music on ordinary places"
    ],
    "hooks": [
      {
        "visual": "Stepping into crowded night market at midnight",
        "spoken": "I asked locals to show me the neighborhood tourists never see."
      },
      {
        "visual": "Standing beside colorful street mural",
        "spoken": "Everything you heard about this city changes in the first ten minutes."
      },
      {
        "visual": "Shaking hands outside tiny bakery",
        "spoken": "This family has baked here every morning for 60 years."
      }
    ],
    "music_brief": {
      "bpm_range": "100-120 BPM",
      "genres": [
        "World Acoustic",
        "Light Percussion",
        "Documentary Groove"
      ],
      "search_keywords": [
        "world travel upbeat",
        "cultural documentary groove"
      ],
      "sfx_kit": [
        "street ambience",
        "market bell",
        "footsteps"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone + dual wireless lavs + wide handle",
      "pro_setup": "Sony ZV-E10 / A7C + 16mm + wireless mics",
      "shutter_rule": "1/60s at 30fps",
      "lighting_rule": "Available daylight and market lamps"
    },
    "packaging": {
      "title_formula": "Inside the [Place] Everyone Misunderstands",
      "thumbnail_formula": "Expressive host + local landmark + vivid color",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Drew Binsky",
      "also_like": [
        "Mark Wiens",
        "Yes Theory"
      ],
      "role": "Cultural Travel Explorer",
      "youtube_url": "https://www.youtube.com/@drewbinsky",
      "why_famous": "Documented all 197 countries with approachable street-level curiosity and fast human-first edits.",
      "signature_moves": [
        "Direct local conversations",
        "Fast fact overlays",
        "Clean guest subtitles",
        "High-energy walk-and-talks"
      ]
    },
    "era": "2017-2021-squad-hypercut",
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Drew Binsky",
        "handle": "@drewbinsky",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "yStZR_mmfrQ",
      "title": "I Traveled ALL 197 Countries! Here's What It's Like!",
      "channel": "Drew Binsky",
      "thumbnail_url": "https://i.ytimg.com/vi/yStZR_mmfrQ/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Fast local-first travel storytelling across global streets.",
      "url": "https://www.youtube.com/watch?v=yStZR_mmfrQ"
    },
    "color_palette": [
      {
        "name": "Market Ink",
        "role": "shadows",
        "hex": "#161513"
      },
      {
        "name": "Terracotta",
        "role": "midtones",
        "hex": "#B05D42"
      },
      {
        "name": "Sun Wall",
        "role": "highlights",
        "hex": "#F7F2E8"
      },
      {
        "name": "Passport Blue",
        "role": "accent",
        "hex": "#2563EB"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 True Color",
      "temp_shift": "+100K",
      "contrast": "+10",
      "saturation": "+8",
      "grain_pct": 2,
      "reference_lut": "Neutral Street Doc"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 12,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. 7 words/line max. Trim silences over 260ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 2.7s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-32.fcpxml for beat markers. Apply Neutral Street Doc (+100K, contrast +10).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-33",
    "slug": "roadtrip-mischief-vlog",
    "name": "Unfiltered Road Trip Mischief",
    "family": "raw-conversational",
    "tagline": "Zero-filter handheld road-trip chaos, loud friends, abrupt hard cuts, and pure deadpan comedy.",
    "best_for": [
      "Cross-country friend road trips",
      "High-personality raw vlogs",
      "Unscripted comedy hangout channels"
    ],
    "reference_feel": "Skate-video honesty meets unpredictable road-trip sitcom.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 30,
      "runtime_sec": {
        "min": 480,
        "ideal": 900,
        "max": 1800
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "minimal",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.3,
      "cuts_per_min": 26,
      "max_static_shot_sec": 4,
      "silence_trim_ms": 200,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 150,
      "primary_transition": "smash cut on punchline",
      "rhythm_note": "Abrupt hard cuts mid-laugh keeping only peak absurd moments."
    },
    "shot_recipe": {
      "a_roll_pct": 70,
      "b_roll_pct": 25,
      "screen_or_graphic_pct": 5,
      "b_roll_hold_sec": [
        1.1,
        2.8
      ],
      "lens_feel": "16-20mm wide run-and-gun",
      "camera_movement": "Raw shaky handheld following the group",
      "framing_notes": "Wide enough to catch reactions and environmental chaos."
    },
    "audio_rules": {
      "target_lufs": -13.5,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -99,
      "music_bed_db_solo": -99,
      "sfx_density": "minimal",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Mostly raw camera/shotgun audio with rare brief song transitions."
    },
    "visual_rules": {
      "color_grade": "Untouched sunlit natural digital look",
      "caption_enabled": false,
      "caption_style": "No full-video captions (occasional punchline text)",
      "caption_placement": "Center flash",
      "max_words_per_line": 4,
      "chapter_cards": "None"
    },
    "beats": [
      {
        "id": "cold-bit",
        "label": "Absurd Cold Bit",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 8,
        "goal": "Jump into a hilarious unscripted moment with zero intro.",
        "camera": "Handheld chaotic wide",
        "cut_rule": "Smash cut straight on laugh",
        "audio_cue": "Raw loud banter",
        "ai_instruction": "Find loudest laugh spike inside first 2 minutes."
      },
      {
        "id": "road-stops",
        "label": "Random Stops",
        "color_role": "setup",
        "pct_start": 8,
        "pct_end": 65,
        "goal": "Chain unpredictable towns, gas stations, and dares.",
        "camera": "Dashboard and sidewalk POV",
        "cut_rule": "Drop boring stretches completely",
        "audio_cue": "Natural road noise",
        "ai_instruction": "Cluster clips by location and energy peaks."
      },
      {
        "id": "peak-chaos",
        "label": "Main Event",
        "color_role": "turn",
        "pct_start": 65,
        "pct_end": 90,
        "goal": "Deliver the wildest prank, dare, or meetup.",
        "camera": "Multi-angle phone + main cam",
        "cut_rule": "Rapid 1.8s reaction cuts",
        "audio_cue": "Peak limited group audio",
        "ai_instruction": "Keep reactions unmuted and crisp."
      },
      {
        "id": "abrupt-exit",
        "label": "Hard Exit",
        "color_role": "payoff",
        "pct_start": 90,
        "pct_end": 100,
        "goal": "Cut abruptly on one final joke.",
        "camera": "Closing car door or wide laugh",
        "cut_rule": "No goodbye monologue",
        "audio_cue": "Sudden cut to silence",
        "ai_instruction": "End cleanly on final punchline."
      }
    ],
    "ai_editability": {
      "score": 6,
      "tier": "human-led",
      "automated_pct": 45,
      "ai_handles": [
        "Stripping dead travel transit",
        "Audio limiter leveling"
      ],
      "human_handles": [
        "Cutting right on awkward comedic pauses"
      ],
      "recommended_stack": [
        "WhisperX",
        "Premiere / Resolve"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.20s && loudnorm=I=-13.5:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 200ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 2.3s average shot length with smash cut on punchline."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -13.5 LUFS, check music drops, and apply No LUT (Raw Camera)."
      }
    ],
    "preshoot_checklist": [
      "Keep camera rolling through unexpected detours",
      "Mount shotgun mic with wind fur",
      "Use wide lens to capture group reactions"
    ],
    "avoid": [
      "Over-produced corporate color grades",
      "Heavy background music drowning banter",
      "Explaining jokes before they happen"
    ],
    "hooks": [
      {
        "visual": "Friend jumping into fountain fully clothed",
        "spoken": "We drove 14 hours just to end up in this parking lot."
      },
      {
        "visual": "Flat tire spark on highway shoulder",
        "spoken": "Five minutes into the trip and everything broke."
      },
      {
        "visual": "Crowd cheering at random gas station",
        "spoken": "Nobody planned this town stop."
      }
    ],
    "music_brief": {
      "bpm_range": "0 BPM (Raw)",
      "genres": [
        "Raw Audio",
        "Brief Punk/Hip-Hop Stings"
      ],
      "search_keywords": [
        "raw skate vlog",
        "minimal roadtrip beat"
      ],
      "sfx_kit": [
        "none (pure raw)"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone 0.5x ultra-wide handheld",
      "pro_setup": "Sony ZV-1 / A7SIII + 16-35mm + deadcat mic",
      "shutter_rule": "1/60s at 30fps",
      "lighting_rule": "Pure available sun and fluorescent"
    },
    "packaging": {
      "title_formula": "I Visited the [Superlative] Town in America!",
      "thumbnail_formula": "Raw unpolished chaotic moment with zero clutter text",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Danny Duncan",
      "also_like": [
        "David Dobrik",
        "Beta Squad"
      ],
      "role": "Unfiltered Road-Trip Vlogger",
      "youtube_url": "https://www.youtube.com/@DannyDuncan69",
      "why_famous": "Turned zero-polish raw road-trip comedy and deadpan mischief into massive multi-million view vlogs.",
      "signature_moves": [
        "Zero background music",
        "Abrupt punchline smash cuts",
        "Real unscripted detours",
        "Deadpan stare holds"
      ]
    },
    "era": "2017-2021-squad-hypercut",
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Danny Duncan",
        "handle": "@dannyduncan69",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "GxCP5vQkae0",
      "title": "I Visited The Craziest City in America!",
      "channel": "Danny Duncan",
      "thumbnail_url": "https://i.ytimg.com/vi/GxCP5vQkae0/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Raw unfiltered road-trip energy and abrupt comedic smash cuts.",
      "url": "https://www.youtube.com/watch?v=GxCP5vQkae0"
    },
    "color_palette": [
      {
        "name": "Road Shadow",
        "role": "shadows",
        "hex": "#141414"
      },
      {
        "name": "Concrete Dust",
        "role": "midtones",
        "hex": "#76736E"
      },
      {
        "name": "Noon Sky",
        "role": "highlights",
        "hex": "#F2F4F7"
      },
      {
        "name": "Caution Red",
        "role": "accent",
        "hex": "#EF4444"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Native Rec.709 Raw",
      "temp_shift": "0K",
      "contrast": "+6",
      "saturation": "+4",
      "grain_pct": 0,
      "reference_lut": "No LUT (Raw Camera)"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 12,
      "position": "none",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 30fps. Clean frame captions off. Trim silences over 200ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 2.3s and -13.5 LUFS.",
      "resolve": "Import /fcpxml/V-33.fcpxml for beat markers. Apply No LUT (Raw Camera) (0K, contrast +6).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -13.5"
    }
  },
  {
    "id": "V-34",
    "slug": "deadpan-stunt-quest",
    "name": "Deadpan Investigative Stunt",
    "family": "high-retention-youtube",
    "tagline": "Witty British-style loophole quests mixing deadpan voiceover, props, and escalating real-world stakes.",
    "best_for": [
      "Clever social experiments and street stunts",
      "Comedy journalism with tight payoff",
      "Single-premise viral story arcs"
    ],
    "reference_feel": "Polished deadpan comedy docu-vlog modeled after Max Fosh.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 480,
        "ideal": 840,
        "max": 1500
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "planned",
    "pacing": "fast",
    "cut_rules": {
      "avg_shot_length_sec": 2.6,
      "cuts_per_min": 23,
      "max_static_shot_sec": 5,
      "silence_trim_ms": 230,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 380,
      "primary_transition": "document zoom & hard reaction cut",
      "rhythm_note": "Setup rule cleanly, escalate absurdity, cut right on polite deadpan stare."
    },
    "shot_recipe": {
      "a_roll_pct": 50,
      "b_roll_pct": 30,
      "screen_or_graphic_pct": 20,
      "b_roll_hold_sec": [
        1.3,
        3.1
      ],
      "lens_feel": "24mm street + clean studio desk",
      "camera_movement": "Locked deadpan close-ups + sneaky wide street coverage",
      "framing_notes": "Symmetrical earnest framing selling absurd premises."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -8,
      "sfx_density": "moderate",
      "room_tone_keep": true,
      "beat_sync": true,
      "sound_notes": "Cheeky pizzicato strings shifting into heist tension beats."
    },
    "visual_rules": {
      "color_grade": "Crisp neutral contrast matching cinematic broadcast comedy",
      "caption_enabled": true,
      "caption_style": "Crisp subtitles for street strangers",
      "caption_placement": "Lower center",
      "max_words_per_line": 6,
      "chapter_cards": "Stamped evidence cards"
    },
    "beats": [
      {
        "id": "loophole",
        "label": "Premise & Rule",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "Explain the absurd clever rule in 15 seconds.",
        "camera": "Direct earnest desk shot",
        "cut_rule": "Show visual proof immediately",
        "audio_cue": "Cheeky pizzicato sting",
        "ai_instruction": "Open with premise sentence and prop reveal."
      },
      {
        "id": "prep-scheme",
        "label": "The Scheme",
        "color_role": "setup",
        "pct_start": 12,
        "pct_end": 35,
        "goal": "Build the costume, sign, or blueprint.",
        "camera": "Overhead prop + map inserts",
        "cut_rule": "Snappy 2s prep montage",
        "audio_cue": "Heist rhythm percussion",
        "ai_instruction": "Cut prep steps tightly to beat."
      },
      {
        "id": "execution",
        "label": "Street Execution",
        "color_role": "turn",
        "pct_start": 35,
        "pct_end": 82,
        "goal": "Test the stunt on real people and embrace snags.",
        "camera": "Hidden/wide two-shots",
        "cut_rule": "Hold awkward silence 1.2s",
        "audio_cue": "Drop music on sudden objection",
        "ai_instruction": "Mute bed cleanly on awkward stare."
      },
      {
        "id": "verdict",
        "label": "Payoff Reveal",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Reveal whether the loophole actually succeeded.",
        "camera": "Hero reaction + final stamp",
        "cut_rule": "Hard button ending",
        "audio_cue": "Triumphant horn or flat sting",
        "ai_instruction": "Close immediately after verdict."
      }
    ],
    "ai_editability": {
      "score": 8,
      "tier": "assisted",
      "automated_pct": 70,
      "ai_handles": [
        "Generating evidence zoom cards",
        "Subtitling street interactions"
      ],
      "human_handles": [
        "Precision deadpan pause timing"
      ],
      "recommended_stack": [
        "WhisperX",
        "After Effects / Resolve",
        "FFmpeg"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.23s && loudnorm=I=-14:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 230ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 2.6s average shot length with document zoom & hard reaction cut."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -14 LUFS, check music drops, and apply Broadcast Comedy Clean."
      }
    ],
    "preshoot_checklist": [
      "Print real physical props or signs",
      "Shoot wide reaction angle plus close face",
      "Record crisp VO explaining exact rules"
    ],
    "avoid": [
      "Winking at the camera too hard",
      "Dragging setup past 90 seconds",
      "Sloppy unreadable prop text"
    ],
    "hooks": [
      {
        "visual": "Unfolding giant cardboard sign in financial district",
        "spoken": "I challenged London bankers to solve a giant crossword."
      },
      {
        "visual": "Holding printed rulebook page",
        "spoken": "Technically, this loophole breaks zero laws."
      },
      {
        "visual": "Checking stopwatch outside venue",
        "spoken": "I have 20 minutes to convince security this is real."
      }
    ],
    "music_brief": {
      "bpm_range": "105-128 BPM",
      "genres": [
        "Pizzicato Comedy",
        "Heist Groove",
        "Light Brass"
      ],
      "search_keywords": [
        "clever heist pizzicato",
        "cheeky british comedy bed"
      ],
      "sfx_kit": [
        "rubber stamp",
        "page turn",
        "camera beep"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone + hidden lav mic + printed props",
      "pro_setup": "Dual Sony A7SIII + wireless lavs + wide lens",
      "shutter_rule": "1/50s at 24fps",
      "lighting_rule": "Overcast daylight and clean desk key"
    },
    "packaging": {
      "title_formula": "I [Absurd Legal Action] With [Specific Group]",
      "thumbnail_formula": "Polite deadpan expression holding one bold prop",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Max Fosh",
      "also_like": [
        "Ryan Trahan",
        "Yes Theory"
      ],
      "role": "Deadpan Stunt Storyteller",
      "youtube_url": "https://www.youtube.com/@MaxFosh",
      "why_famous": "Blended prank charm, smart journalism, and spotless comedic editing into viral YouTube quests.",
      "signature_moves": [
        "Earnest deadpan delivery",
        "Printed prop visuals",
        "Cheeky pizzicato drops",
        "Fast legal-loophole arcs"
      ]
    },
    "era": "2021-2025-anti-vlog-retention",
    "platform_tags": [
      "YouTube",
      "Reels"
    ],
    "reel_creators": [
      {
        "name": "Max Fosh",
        "handle": "@max.fosh",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "0HCnnHnpJOU",
      "title": "I Did The Crossword With City Bankers | StreetSmart",
      "channel": "Max Fosh",
      "thumbnail_url": "https://i.ytimg.com/vi/0HCnnHnpJOU/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Clean deadpan stunt setup and tight street payoff.",
      "url": "https://www.youtube.com/watch?v=0HCnnHnpJOU"
    },
    "color_palette": [
      {
        "name": "Suit Charcoal",
        "role": "shadows",
        "hex": "#13161C"
      },
      {
        "name": "Banker Slate",
        "role": "midtones",
        "hex": "#4B5563"
      },
      {
        "name": "Broadsheet",
        "role": "highlights",
        "hex": "#F5F3EE"
      },
      {
        "name": "Loophole Red",
        "role": "accent",
        "hex": "#DC2626"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Crisp",
      "temp_shift": "-40K",
      "contrast": "+14",
      "saturation": "+2",
      "grain_pct": 3,
      "reference_lut": "Broadcast Comedy Clean"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 14,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. 6 words/line max. Trim silences over 230ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 2.6s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-34.fcpxml for beat markers. Apply Broadcast Comedy Clean (-40K, contrast +14).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-35",
    "slug": "cinematic-skill-challenge",
    "name": "Cinematic Skill Challenge Doc",
    "family": "cinematic-story",
    "tagline": "High-stakes training documentary following a real creator through failure into peak performance.",
    "best_for": [
      "30-day skill mastery arcs",
      "Athletic or physical challenges",
      "Premium sponsor-ready mini-docs"
    ],
    "reference_feel": "Sports-film documentary pacing inspired by Michelle Khare.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 720,
        "ideal": 1200,
        "max": 2400
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "planned",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 3,
      "cuts_per_min": 20,
      "max_static_shot_sec": 5.5,
      "silence_trim_ms": 280,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 520,
      "primary_transition": "hard breath cut & slow-mo ramp",
      "rhythm_note": "Build tension with slow training montage, peak fast during final test."
    },
    "shot_recipe": {
      "a_roll_pct": 40,
      "b_roll_pct": 50,
      "screen_or_graphic_pct": 10,
      "b_roll_hold_sec": [
        1.5,
        3.6
      ],
      "lens_feel": "24mm + 50mm f/1.4 shallow portrait",
      "camera_movement": "Gimbal orbit, slow-mo 60fps impact shots, locked sit-down",
      "framing_notes": "Dramatic key/rim contrast on sweat, chalk, and focus."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -20,
      "music_bed_db_solo": -6,
      "sfx_density": "heavy",
      "room_tone_keep": true,
      "beat_sync": true,
      "sound_notes": "Heavy heartbeat pulses, breathing Foley, and cinematic orchestral builds."
    },
    "visual_rules": {
      "color_grade": "High-contrast sports film teal shadows and warm skin",
      "caption_enabled": false,
      "caption_style": "Clean progress-day cards",
      "caption_placement": "Upper left chapter card",
      "max_words_per_line": 4,
      "chapter_cards": "Day 1 / Day 15 / Competition Day"
    },
    "beats": [
      {
        "id": "failure-hook",
        "label": "In-Action Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 8,
        "goal": "Show the physical toll and final competition stakes immediately.",
        "camera": "Slow-mo struggle + breath SFX",
        "cut_rule": "Hard cut to title card",
        "audio_cue": "Heartbeat pulse stop",
        "ai_instruction": "Open on peak exertion frame."
      },
      {
        "id": "day-one",
        "label": "Day 1 Baseline",
        "color_role": "setup",
        "pct_start": 8,
        "pct_end": 25,
        "goal": "Show honest beginner struggle and meet the expert coach.",
        "camera": "Wide gym/field + reaction",
        "cut_rule": "Keep raw misses visible",
        "audio_cue": "Minimal tension bass",
        "ai_instruction": "Pair coach critique with fail clips."
      },
      {
        "id": "grind",
        "label": "Training Escalation",
        "color_role": "broll",
        "pct_start": 25,
        "pct_end": 72,
        "goal": "Compress weeks of sweat, setbacks, and small breakthroughs.",
        "camera": "60fps slow-mo detail + handheld",
        "cut_rule": "Match cuts across training days",
        "audio_cue": "Percussive rising build",
        "ai_instruction": "Insert day counter stamps across weeks."
      },
      {
        "id": "final-test",
        "label": "The Final Test",
        "color_role": "payoff",
        "pct_start": 72,
        "pct_end": 100,
        "goal": "Play the final performance cleanly with real stakes and verdict.",
        "camera": "Multi-cam live coverage",
        "cut_rule": "Tight 2s climax cuts -> 5s exhale",
        "audio_cue": "Full orchestral swell",
        "ai_instruction": "Hold post-attempt emotional silence."
      }
    ],
    "ai_editability": {
      "score": 6,
      "tier": "assisted",
      "automated_pct": 58,
      "ai_handles": [
        "Organizing day-by-day folders",
        "Transcribing coach feedback"
      ],
      "human_handles": [
        "Building emotional sports climax",
        "Timing slow-mo impact beats"
      ],
      "recommended_stack": [
        "WhisperX",
        "Resolve",
        "Epidemic stems"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.28s && loudnorm=I=-14:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 280ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 3s average shot length with hard breath cut & slow-mo ramp."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -14 LUFS, check music drops, and apply Gritty Sports 35mm."
      }
    ],
    "preshoot_checklist": [
      "Capture honest Day 1 failures",
      "Record coach critiques on lav mic",
      "Shoot 60fps detail reps for slow motion"
    ],
    "avoid": [
      "Skipping the painful middle setbacks",
      "Over-acting fake drama",
      "Drowning breath Foley with loud EDM"
    ],
    "hooks": [
      {
        "visual": "Dropping exhausted to mat in slow motion",
        "spoken": "I have six weeks to qualify against athletes who trained for years."
      },
      {
        "visual": "Coach shaking head at stopwatch",
        "spoken": "My Day 1 score was dead last by twenty seconds."
      },
      {
        "visual": "Chalk dust exploding under spotlight",
        "spoken": "One mistake today sends me home."
      }
    ],
    "music_brief": {
      "bpm_range": "85-125 BPM",
      "genres": [
        "Cinematic Pulse",
        "Sports Drums",
        "Emotional Strings"
      ],
      "search_keywords": [
        "training montage documentary",
        "cinematic sports tension"
      ],
      "sfx_kit": [
        "heartbeat",
        "exhale breath",
        "impact boom"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone 60fps action + tripod + lav mic",
      "pro_setup": "FX6 / A7SIII + 24-70mm f/2.8 + dual lavs",
      "shutter_rule": "1/120s for 60fps slow-mo",
      "lighting_rule": "Hard rim and overhead moody gym lighting"
    },
    "packaging": {
      "title_formula": "I Tried [Elite Discipline] for [Time]",
      "thumbnail_formula": "High-contrast determined close-up + dramatic sweat/action",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Michelle Khare",
      "also_like": [
        "Yes Theory",
        "Ryan Trahan"
      ],
      "role": "Docu-Challenge Filmmaker",
      "youtube_url": "https://www.youtube.com/@MichelleKhare",
      "why_famous": "Elevated creator challenges into Emmy-nominated mini documentaries with real physical stakes.",
      "signature_moves": [
        "Day-by-day escalation",
        "Authentic beginner failure",
        "60fps grit inserts",
        "Emotional climax exhale"
      ]
    },
    "era": "2021-2025-anti-vlog-retention",
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Michelle Khare",
        "handle": "@michellekhare",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "gVWg43uXQ_Y",
      "title": "I Tried Winning Nationals",
      "channel": "Michelle Khare",
      "thumbnail_url": "https://i.ytimg.com/vi/gVWg43uXQ_Y/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Sports-documentary pacing turning real effort into cinema.",
      "url": "https://www.youtube.com/watch?v=gVWg43uXQ_Y"
    },
    "color_palette": [
      {
        "name": "Arena Ink",
        "role": "shadows",
        "hex": "#0D1014"
      },
      {
        "name": "Steel Sweat",
        "role": "midtones",
        "hex": "#435364"
      },
      {
        "name": "Spot Light",
        "role": "highlights",
        "hex": "#F5F7FA"
      },
      {
        "name": "Clock Red",
        "role": "accent",
        "hex": "#E11D48"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Cine",
      "temp_shift": "-60K",
      "contrast": "+22",
      "saturation": "-2",
      "grain_pct": 8,
      "reference_lut": "Gritty Sports 35mm"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#0B0B0C",
      "safe_zone_bottom_pct": 12,
      "position": "upper-left-day",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Clean frame captions off. Trim silences over 280ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 3s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-35.fcpxml for beat markers. Apply Gritty Sports 35mm (-60K, contrast +22).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  },
  {
    "id": "V-36",
    "slug": "city-apartment-friends-diary",
    "name": "City Apartment & Friends Diary",
    "family": "raw-conversational",
    "tagline": "Warm, funny NYC/LA apartment life, candid friend hangouts, outfit checks, and self-aware diary edits.",
    "best_for": [
      "City lifestyle and apartment vlogs",
      "Friends-and-roommate comedy diaries",
      "Comfort-watch weekly uploads"
    ],
    "reference_feel": "Emma Chamberlain warmth blended with cozy city hangout pacing.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 480,
        "ideal": 900,
        "max": 1500
      },
      "platforms": [
        "YouTube",
        "Reels"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "light",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 2.9,
      "cuts_per_min": 21,
      "max_static_shot_sec": 5.5,
      "silence_trim_ms": 280,
      "filler_word_removal": "moderate",
      "j_l_cut_offset_ms": 300,
      "primary_transition": "hard cut & playful zoom-in",
      "rhythm_note": "Conversational hangout rhythm with quick comedic roast text."
    },
    "shot_recipe": {
      "a_roll_pct": 65,
      "b_roll_pct": 30,
      "screen_or_graphic_pct": 5,
      "b_roll_hold_sec": [
        1.4,
        3.5
      ],
      "lens_feel": "24mm cozy interior handheld",
      "camera_movement": "Mirror checks, kitchen island propped shots, subway walks",
      "framing_notes": "Natural messy apartment realism over sterile sets."
    },
    "audio_rules": {
      "target_lufs": -14.5,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -21,
      "music_bed_db_solo": -9,
      "sfx_density": "light",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Warm bossa/indie pop muted quickly for deadpan friend jokes."
    },
    "visual_rules": {
      "color_grade": "Soft warm indoor skin tones with mild grain",
      "caption_enabled": true,
      "caption_style": "Dry tiny self-roast captions on funny beats",
      "caption_placement": "Center lower",
      "max_words_per_line": 6,
      "chapter_cards": "Casual timestamp titles"
    },
    "beats": [
      {
        "id": "messy-open",
        "label": "Candid Morning Open",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Open mid-coffee or mid-outfit chaos with relatable energy.",
        "camera": "Kitchen tripod or mirror",
        "cut_rule": "Jump straight into honest remark",
        "audio_cue": "Room ambience + soft track",
        "ai_instruction": "Start right on first expressive reaction."
      },
      {
        "id": "errands",
        "label": "City Errands",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 45,
        "goal": "Move between coffee, subway, and studio with banter.",
        "camera": "Handheld chest-level walk",
        "cut_rule": "2.5s upbeat walk clips",
        "audio_cue": "Light cozy indie beat",
        "ai_instruction": "Strip dead elevator/walk silence."
      },
      {
        "id": "friends-hang",
        "label": "Friends Dinner / Chaos",
        "color_role": "turn",
        "pct_start": 45,
        "pct_end": 82,
        "goal": "Show real chemistry, jokes, and tiny disasters.",
        "camera": "Pass-the-camera wide shots",
        "cut_rule": "120% zoom on deadpan stares",
        "audio_cue": "Mute bed on punchlines",
        "ai_instruction": "Tag laughter peaks for quick cuts."
      },
      {
        "id": "night-chat",
        "label": "Wind-Down Chat",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Close quietly in cozy light recapping the week.",
        "camera": "Warm lamp bedside/couch",
        "cut_rule": "Hold warm honest wrap",
        "audio_cue": "Soft lo-fi fade",
        "ai_instruction": "Leave natural breaths in final wrap."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 66,
      "ai_handles": [
        "Trimming pauses",
        "Drafting funny moment timestamps"
      ],
      "human_handles": [
        "Picking exact sarcastic zoom beats"
      ],
      "recommended_stack": [
        "WhisperX",
        "CapCut / Premiere"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.28s && loudnorm=I=-14.5:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 280ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 2.9s average shot length with hard cut & playful zoom-in."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -14.5 LUFS, check music drops, and apply Warm Apartment Film."
      }
    ],
    "preshoot_checklist": [
      "Prop camera on kitchen counter during morning coffee",
      "Pass camera to friends for reaction shots",
      "Film short city transit clips between stops"
    ],
    "avoid": [
      "Cleaning room to look fake-perfect",
      "Over-scripted robotic intros",
      "Aggressive loud club music over talking"
    ],
    "hooks": [
      {
        "visual": "Spilling iced matcha on counter mid-sentence",
        "spoken": "I am trying to balance two cities and losing badly."
      },
      {
        "visual": "Dragging suitcase up tiny apartment stairs",
        "spoken": "Nobody warns you about this part of living in New York."
      },
      {
        "visual": "Friends laughing silently across dinner table",
        "spoken": "This week actually went completely off script."
      }
    ],
    "music_brief": {
      "bpm_range": "90-112 BPM",
      "genres": [
        "Cozy Indie",
        "Bossa Nova",
        "Lo-Fi Pop"
      ],
      "search_keywords": [
        "nyc aesthetic vlog",
        "cozy coffee indie pop"
      ],
      "sfx_kit": [
        "coffee clink",
        "subtle pop",
        "room tone"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone handheld + mini tripod + warm lamp",
      "pro_setup": "Sony ZV-E10 / Canon G7X III",
      "shutter_rule": "1/50s at 24fps",
      "lighting_rule": "Window daylight and warm apartment lamps"
    },
    "packaging": {
      "title_formula": "day in my life [city] vlog *honest update*",
      "thumbnail_formula": "Candid smiling collage or authentic mirror frame",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Ur Mom Ashley",
      "also_like": [
        "Bretman Rock",
        "Jenn Im",
        "Emma Chamberlain"
      ],
      "role": "City Lifestyle Diary Vlogger",
      "youtube_url": "https://www.youtube.com/@urmomashley",
      "why_famous": "Captures warm, hilarious NYC apartment and friendship energy in the direct lineage of Emma Chamberlain.",
      "signature_moves": [
        "Messy apartment realism",
        "Quick zoom-in jokes",
        "Cozy friend chemistry",
        "Late-night lamp wraps"
      ]
    },
    "era": "2021-2025-anti-vlog-retention",
    "platform_tags": [
      "YouTube",
      "Reels",
      "TikTok"
    ],
    "reel_creators": [
      {
        "name": "Ur Mom Ashley",
        "handle": "@urmomashley",
        "platform": "Instagram"
      },
      {
        "name": "Jenn Im",
        "handle": "@imjennim",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "VV8WIdm2zx4",
      "title": "day in my life LA vs. NYC vlog",
      "channel": "ur mom ashley",
      "thumbnail_url": "https://i.ytimg.com/vi/VV8WIdm2zx4/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Relatable city diary blending friends, humor, and candid pacing.",
      "url": "https://www.youtube.com/watch?v=VV8WIdm2zx4"
    },
    "color_palette": [
      {
        "name": "Loft Shadow",
        "role": "shadows",
        "hex": "#1B1917"
      },
      {
        "name": "Brick Warm",
        "role": "midtones",
        "hex": "#9C7A68"
      },
      {
        "name": "Window Cream",
        "role": "highlights",
        "hex": "#F7F3EB"
      },
      {
        "name": "Matcha Soft",
        "role": "accent",
        "hex": "#84A98C"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Rec.709 Cozy Warm",
      "temp_shift": "+180K",
      "contrast": "+6",
      "saturation": "+2",
      "grain_pct": 6,
      "reference_lut": "Warm Apartment Film"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 600,
      "text_color": "#FFFFFF",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 14,
      "position": "center-roast",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. 6 words/line max. Trim silences over 280ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 2.9s and -14.5 LUFS.",
      "resolve": "Import /fcpxml/V-36.fcpxml for beat markers. Apply Warm Apartment Film (+180K, contrast +6).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14.5"
    }
  },
  {
    "id": "V-37",
    "slug": "city-architecture-solo-cinema",
    "name": "City Architecture & Solo Cinema",
    "family": "cinematic-story",
    "tagline": "Polished urban apartment tours, sweeping skyline timelapses, and crisp solo city storytelling.",
    "best_for": [
      "Architecture, design, and real estate vlogs",
      "Aspirational solo city living",
      "Clean luxury creator channels"
    ],
    "reference_feel": "Sleek New York filmmaker polish modeled after Erik Conover.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 480,
        "ideal": 780,
        "max": 1400
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "planned",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 3.4,
      "cuts_per_min": 18,
      "max_static_shot_sec": 6,
      "silence_trim_ms": 300,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 500,
      "primary_transition": "smooth gimbal glide & whip-pan",
      "rhythm_note": "Unrushed architectural reveals paired with crisp spoken narration."
    },
    "shot_recipe": {
      "a_roll_pct": 35,
      "b_roll_pct": 60,
      "screen_or_graphic_pct": 5,
      "b_roll_hold_sec": [
        1.7,
        4.1
      ],
      "lens_feel": "16mm ultra-wide rectlinear architectural",
      "camera_movement": "Smooth gimbal push-ins through doorways and windows",
      "framing_notes": "Keep vertical building lines straight and balanced."
    },
    "audio_rules": {
      "target_lufs": -14.5,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -19,
      "music_bed_db_solo": -7,
      "sfx_density": "moderate",
      "room_tone_keep": true,
      "beat_sync": true,
      "sound_notes": "Clean modern electronic and city ambient pads."
    },
    "visual_rules": {
      "color_grade": "Crisp architectural contrast, cool steel shadows, clean whites",
      "caption_enabled": false,
      "caption_style": "Clean minimal lower-left specs only",
      "caption_placement": "Lower left",
      "max_words_per_line": 4,
      "chapter_cards": "Minimal thin-sans location titles"
    },
    "beats": [
      {
        "id": "skyline-open",
        "label": "Skyline Reveal",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 10,
        "goal": "Hook with the most dramatic skyline or interior reveal.",
        "camera": "Window push-in + wide skyline",
        "cut_rule": "Smooth 3s reveal sequence",
        "audio_cue": "Atmospheric city rise",
        "ai_instruction": "Start with hero architectural clip."
      },
      {
        "id": "tour-context",
        "label": "Context & Price",
        "color_role": "setup",
        "pct_start": 10,
        "pct_end": 30,
        "goal": "Frame why this neighborhood or space matters.",
        "camera": "Walking street approach",
        "cut_rule": "L-cut voice into lobby doors",
        "audio_cue": "Steady minimalist groove",
        "ai_instruction": "Add price/sqft card early."
      },
      {
        "id": "space-flow",
        "label": "Room by Room Flow",
        "color_role": "broll",
        "pct_start": 30,
        "pct_end": 82,
        "goal": "Glide through rooms linking light, views, and craft.",
        "camera": "Gimbal doorway push-ins",
        "cut_rule": "Match forward camera motion",
        "audio_cue": "Clean bassline drive",
        "ai_instruction": "Group B-roll per room sequentially."
      },
      {
        "id": "dusk-wrap",
        "label": "Blue Hour Outro",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Deliver final verdict against glowing evening skyline.",
        "camera": "Blue-hour wide silhouette",
        "cut_rule": "Slow cinematic hold",
        "audio_cue": "Warm ambient tail",
        "ai_instruction": "Close cleanly on city lights."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 64,
      "ai_handles": [
        "Sorting room-by-room clips",
        "Loudness ducking automation"
      ],
      "human_handles": [
        "Stabilizing architectural glides",
        "Color balancing window highlights"
      ],
      "recommended_stack": [
        "WhisperX",
        "Resolve",
        "Premiere"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.30s && loudnorm=I=-14.5:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 300ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 3.4s average shot length with smooth gimbal glide & whip-pan."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -14.5 LUFS, check music drops, and apply Clean Glass Neutral."
      }
    ],
    "preshoot_checklist": [
      "Keep verticals level in ultra-wide frames",
      "Expose for windows when gliding indoors",
      "Shoot one blue-hour skyline timelapse"
    ],
    "avoid": [
      "Shaky crooked doorways",
      "Blown-out white windows",
      "Loud cluttered text boxes"
    ],
    "hooks": [
      {
        "visual": "Curtains parting to reveal Manhattan skyline",
        "spoken": "I toured five apartments in one afternoon to see what actually exists here."
      },
      {
        "visual": "Smooth push-in across concrete penthouse",
        "spoken": "Wait until you see the terrace hidden above this floor."
      },
      {
        "visual": "Subway stairs opening to rainy avenue",
        "spoken": "Moving solo forced me to rethink how I live."
      }
    ],
    "music_brief": {
      "bpm_range": "100-118 BPM",
      "genres": [
        "Chill Electronic",
        "Urban Ambient",
        "Clean Downtempo"
      ],
      "search_keywords": [
        "nyc modern electronic vlog",
        "luxury architectural beat"
      ],
      "sfx_kit": [
        "elevator ding",
        "door click",
        "subtle swoosh"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone 0.5x on gimbal + ND filter",
      "pro_setup": "Sony A7SIII + 16-35mm f/2.8 GM + RS3 gimbal",
      "shutter_rule": "1/50s at 24fps",
      "lighting_rule": "Blue hour, window bounce, warm interior lamps"
    },
    "packaging": {
      "title_formula": "NYC Apartment Hunting / Inside a $[Price] [Space]",
      "thumbnail_formula": "Straight-line wide architectural interior with clean daylight",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Erik Conover",
      "also_like": [
        "Casey Neistat",
        "Peter McKinnon"
      ],
      "role": "Urban Architectural Filmmaker",
      "youtube_url": "https://www.youtube.com/@ErikConover",
      "why_famous": "Blended Casey-era NYC solo vlogging with ultra-clean real estate and architectural cinematography.",
      "signature_moves": [
        "Doorway gimbal push-ins",
        "Blue-hour skyline timelapses",
        "Clean level verticals",
        "Crisp minimal titles"
      ]
    },
    "era": "2015-2019-cinematic",
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Erik Conover",
        "handle": "@erikconover",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "T0WF7HDPOeM",
      "title": "NYC Apartment Hunting...AGAIN",
      "channel": "Erik Van Conover",
      "thumbnail_url": "https://i.ytimg.com/vi/T0WF7HDPOeM/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Clean level urban glides and aspirational NYC storytelling.",
      "url": "https://www.youtube.com/watch?v=T0WF7HDPOeM"
    },
    "color_palette": [
      {
        "name": "Steel Night",
        "role": "shadows",
        "hex": "#11151B"
      },
      {
        "name": "Glass Grey",
        "role": "midtones",
        "hex": "#5A6673"
      },
      {
        "name": "Marble White",
        "role": "highlights",
        "hex": "#F5F7F8"
      },
      {
        "name": "Skyline Blue",
        "role": "accent",
        "hex": "#38BDF8"
      }
    ],
    "lut_recipe": {
      "camera_profile": "S-Log3 Architectural",
      "temp_shift": "-80K",
      "contrast": "+16",
      "saturation": "-4",
      "grain_pct": 2,
      "reference_lut": "Clean Glass Neutral"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 500,
      "text_color": "#F5F7F8",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 12,
      "position": "lower-left",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. Clean frame captions off. Trim silences over 300ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 3.4s and -14.5 LUFS.",
      "resolve": "Import /fcpxml/V-37.fcpxml for beat markers. Apply Clean Glass Neutral (-80K, contrast +16).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -14.5"
    }
  },
  {
    "id": "V-38",
    "slug": "solo-europe-comedy-diary",
    "name": "Dry Comedy Solo Travel Diary",
    "family": "raw-conversational",
    "tagline": "Self-deprecating solo city walks, smart cultural wit, and warm cafe storytelling modeled after Damon Dominique.",
    "best_for": [
      "Solo travel essays and abroad diaries",
      "Dry observational humor",
      "Smart slow-ish conversational channels"
    ],
    "reference_feel": "Witty European indie film vibe with honest solo commentary.",
    "format": {
      "aspect": "16:9",
      "resolution": "3840x2160",
      "fps": 24,
      "runtime_sec": {
        "min": 600,
        "ideal": 1080,
        "max": 1800
      },
      "platforms": [
        "YouTube"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "light",
    "pacing": "medium",
    "cut_rules": {
      "avg_shot_length_sec": 3.5,
      "cuts_per_min": 17,
      "max_static_shot_sec": 6.5,
      "silence_trim_ms": 340,
      "filler_word_removal": "moderate",
      "j_l_cut_offset_ms": 420,
      "primary_transition": "soft film cut & witty caption pop",
      "rhythm_note": "Relaxed observation paced around dry vocal punchlines."
    },
    "shot_recipe": {
      "a_roll_pct": 60,
      "b_roll_pct": 35,
      "screen_or_graphic_pct": 5,
      "b_roll_hold_sec": [
        1.8,
        4.2
      ],
      "lens_feel": "28mm natural street essay lens",
      "camera_movement": "Handheld balcony chats, cafe tables, wandering alleys",
      "framing_notes": "Warm European street light with relaxed eye-line framing."
    },
    "audio_rules": {
      "target_lufs": -15,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -22,
      "music_bed_db_solo": -10,
      "sfx_density": "minimal",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "French jazz, indie guitar, and authentic cafe clatter."
    },
    "visual_rules": {
      "color_grade": "Warm vintage film tones with gentle shadow lift",
      "caption_enabled": true,
      "caption_style": "Witty tiny translation or side-note captions",
      "caption_placement": "Lower center",
      "max_words_per_line": 7,
      "chapter_cards": "Simple serif day headers"
    },
    "beats": [
      {
        "id": "real-open",
        "label": "Unfiltered Reality Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "Contrast Instagram fantasy with hilarious real-life city truth.",
        "camera": "Balcony or crowded street",
        "cut_rule": "Dry punchline cut",
        "audio_cue": "Cafe ambience + jazz note",
        "ai_instruction": "Start on sharpest contrast observation."
      },
      {
        "id": "wander",
        "label": "Neighborhood Drift",
        "color_role": "setup",
        "pct_start": 12,
        "pct_end": 55,
        "goal": "Share errands, awkward language moments, and local texture.",
        "camera": "Walking street POV",
        "cut_rule": "Hold scenic inserts 3.5s",
        "audio_cue": "Light acoustic jazz",
        "ai_instruction": "Keep natural street chatter underneath."
      },
      {
        "id": "honest-beat",
        "label": "Solo Reflection",
        "color_role": "turn",
        "pct_start": 55,
        "pct_end": 85,
        "goal": "Drop jokes briefly for honest thoughts on being alone abroad.",
        "camera": "Golden cafe window seat",
        "cut_rule": "Slow ASL to 5s",
        "audio_cue": "Warm stripped guitar",
        "ai_instruction": "Preserve natural sighs and pauses."
      },
      {
        "id": "closing-toast",
        "label": "Evening Wrap",
        "color_role": "payoff",
        "pct_start": 85,
        "pct_end": 100,
        "goal": "Close with dry humor and affectionate city view.",
        "camera": "Dusk street corner",
        "cut_rule": "Gentle fade out",
        "audio_cue": "Soft jazz tail",
        "ai_instruction": "End warmly on closing remark."
      }
    ],
    "ai_editability": {
      "score": 7,
      "tier": "assisted",
      "automated_pct": 62,
      "ai_handles": [
        "Tightening long pauses",
        "Drafting subtitle translations"
      ],
      "human_handles": [
        "Keeping dry comic rhythm intact"
      ],
      "recommended_stack": [
        "WhisperX",
        "Resolve"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.34s && loudnorm=I=-15:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 340ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 3.5s average shot length with soft film cut & witty caption pop."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -15 LUFS, check music drops, and apply Warm European 35mm."
      }
    ],
    "preshoot_checklist": [
      "Capture candid cafe and street table shots",
      "Record natural ambient cafe noise",
      "Write 2 sharp self-aware observations per day"
    ],
    "avoid": [
      "Generic tourist bucket-list voiceover",
      "Hyper-speed MrBeast cuts",
      "Loud synthetic SFX"
    ],
    "hooks": [
      {
        "visual": "Sipping espresso watching chaotic scooter traffic",
        "spoken": "Here is what a real day in Paris actually looks like."
      },
      {
        "visual": "Staring at broken apartment radiator",
        "spoken": "Nobody puts this part on their moving-abroad Pinterest board."
      },
      {
        "visual": "Crossing empty rainy bridge at dusk",
        "spoken": "Learning to enjoy your own company takes practice."
      }
    ],
    "music_brief": {
      "bpm_range": "80-105 BPM",
      "genres": [
        "French Jazz",
        "Warm Indie Folk",
        "Cafe Acoustic"
      ],
      "search_keywords": [
        "paris cafe jazz",
        "indie solo travel guitar"
      ],
      "sfx_kit": [
        "cup clink",
        "rain drizzle",
        "metro chime"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone 24fps + pocket tripod",
      "pro_setup": "Fujifilm X100V / Sony A7C + 28mm",
      "shutter_rule": "1/50s at 24fps",
      "lighting_rule": "Overcast European streets and warm bistro bulbs"
    },
    "packaging": {
      "title_formula": "What a REAL Day in [City] Looks Like",
      "thumbnail_formula": "Relaxed candid portrait in iconic real street setting",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Damon Dominique",
      "also_like": [
        "Emma Chamberlain",
        "Nathaniel Drew"
      ],
      "role": "Solo Travel Comedy Essayist",
      "youtube_url": "https://www.youtube.com/@DamonDominique",
      "why_famous": "Brings sharp dry humor and film-school warmth to realistic solo travel and living abroad.",
      "signature_moves": [
        "Expectation vs reality wit",
        "Vintage cafe sound beds",
        "Honest solitary reflections",
        "Subtle side-note captions"
      ]
    },
    "era": "2021-2025-anti-vlog-retention",
    "platform_tags": [
      "YouTube"
    ],
    "reel_creators": [
      {
        "name": "Damon Dominique",
        "handle": "@damondominique",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "h2EJ1hbLDG8",
      "title": "What a rEAL day in Paris looks like",
      "channel": "Damon Dominique",
      "thumbnail_url": "https://i.ytimg.com/vi/h2EJ1hbLDG8/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Warm realistic solo travel humor with vintage calm pacing.",
      "url": "https://www.youtube.com/watch?v=h2EJ1hbLDG8"
    },
    "color_palette": [
      {
        "name": "Bistro Dark",
        "role": "shadows",
        "hex": "#1B1816"
      },
      {
        "name": "Stone Alley",
        "role": "midtones",
        "hex": "#8B8175"
      },
      {
        "name": "Cream Linen",
        "role": "highlights",
        "hex": "#F4EFE6"
      },
      {
        "name": "Wine Accent",
        "role": "accent",
        "hex": "#9F3A48"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Fuji Classic Chrome",
      "temp_shift": "+180K",
      "contrast": "+10",
      "saturation": "-8",
      "grain_pct": 11,
      "reference_lut": "Warm European 35mm"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 500,
      "text_color": "#F4EFE6",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 12,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 16:9 24fps. 7 words/line max. Trim silences over 340ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 3.5s and -15 LUFS.",
      "resolve": "Import /fcpxml/V-38.fcpxml for beat markers. Apply Warm European 35mm (+180K, contrast +10).",
      "agentic_cuts_cli": "loudnorm input.mp4 -o norm.mp4 --target -15"
    }
  },
  {
    "id": "V-39",
    "slug": "whisper-aesthetic-reel",
    "name": "Whisper Aesthetic From Scratch Reel",
    "family": "short-form-vertical",
    "tagline": "Ultra-calm whispered voiceover, luxury tactile cooking or craft ASMR, and deliberate slow vertical frames.",
    "best_for": [
      "ASMR cooking, craft, and home rituals",
      "High-aesthetic luxury vertical Reels",
      "Calm scroll-stopping contrast on loud feeds"
    ],
    "reference_feel": "Quiet high-fashion domestic cinema modeled after Nara Smith.",
    "format": {
      "aspect": "9:16",
      "resolution": "1080x1920",
      "fps": 30,
      "runtime_sec": {
        "min": 30,
        "ideal": 75,
        "max": 180
      },
      "platforms": [
        "Reels",
        "TikTok",
        "Shorts"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "planned",
    "pacing": "slow",
    "cut_rules": {
      "avg_shot_length_sec": 3.2,
      "cuts_per_min": 19,
      "max_static_shot_sec": 6,
      "silence_trim_ms": 450,
      "filler_word_removal": "strict",
      "j_l_cut_offset_ms": 300,
      "primary_transition": "soft clean cut on tactile action",
      "rhythm_note": "Hypnotic slow pouring, slicing, and mixing synced to soft whispered narration."
    },
    "shot_recipe": {
      "a_roll_pct": 25,
      "b_roll_pct": 75,
      "screen_or_graphic_pct": 0,
      "b_roll_hold_sec": [
        1.6,
        3.8
      ],
      "lens_feel": "35mm to 50mm macro shallow depth",
      "camera_movement": "Locked tripod frames + slow overhead hands",
      "framing_notes": "9:16 safe zone with clean minimalist kitchen/studio space."
    },
    "audio_rules": {
      "target_lufs": -15,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -99,
      "music_bed_db_solo": -99,
      "sfx_density": "heavy",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Pure crisp tactile Foley (pour, chop, sizzle) under close whispered VO."
    },
    "visual_rules": {
      "color_grade": "Warm creamy neutral highlights, soft blacks, subtle film grain",
      "caption_enabled": true,
      "caption_style": "Small clean minimalist white serif/sans caption inside safe zone",
      "caption_placement": "Lower center above 26% UI",
      "max_words_per_line": 5,
      "chapter_cards": "None"
    },
    "beats": [
      {
        "id": "calm-hook",
        "label": "Surreal Calm Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 12,
        "goal": "Contrast an ordinary craving with calm from-scratch luxury.",
        "camera": "Striking styled portrait + macro prep",
        "cut_rule": "Whisper starts at 0.3s",
        "audio_cue": "Close crisp Foley",
        "ai_instruction": "Start right on first soft sentence."
      },
      {
        "id": "tactile-prep",
        "label": "Sensory Process",
        "color_role": "broll",
        "pct_start": 12,
        "pct_end": 82,
        "goal": "Chain mesmerising pours, kneads, and chops in clean light.",
        "camera": "Macro hands 9:16 locked",
        "cut_rule": "3.2s steady holds",
        "audio_cue": "Pure ASMR kitchen sound",
        "ai_instruction": "Boost crisp Foley transients gently."
      },
      {
        "id": "quiet-reveal",
        "label": "Finished Bite/Result",
        "color_role": "payoff",
        "pct_start": 82,
        "pct_end": 100,
        "goal": "Reveal final finished result in silence and calm bite.",
        "camera": "Hero close-up slow pull",
        "cut_rule": "Hold final reveal 4s",
        "audio_cue": "Clean crunch/pour tail",
        "ai_instruction": "End smoothly with no loud CTA."
      }
    ],
    "ai_editability": {
      "score": 8,
      "tier": "high",
      "automated_pct": 76,
      "ai_handles": [
        "Noise-cleaning crisp Foley",
        "Placing safe-zone minimal captions"
      ],
      "human_handles": [
        "Styling tactile hero frame"
      ],
      "recommended_stack": [
        "WhisperX",
        "CapCut / Resolve",
        "loudnorm"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.45s && loudnorm=I=-15:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 450ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 3.2s average shot length with soft clean cut on tactile action."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -15 LUFS, check music drops, and apply Creamy Editorial Daylight."
      }
    ],
    "preshoot_checklist": [
      "Record close whispered VO in quiet room",
      "Mic kitchen/craft sounds closely for crisp Foley",
      "Keep all framing clean inside 9:16 safe zone"
    ],
    "avoid": [
      "Loud EDM or hype voice",
      "Aggressive flashing captions",
      "Cluttered messy backgrounds"
    ],
    "hooks": [
      {
        "visual": "Sifting flour in dramatic morning sidelight",
        "spoken": "My kids asked for cereal, so I spent four hours making it from scratch."
      },
      {
        "visual": "Slow honey drizzle in macro",
        "spoken": "Today I wanted something warm, quiet, and homemade."
      },
      {
        "visual": "Cracking egg on ceramic bowl",
        "spoken": "I started from scratch before sunrise."
      }
    ],
    "music_brief": {
      "bpm_range": "0 BPM (ASMR)",
      "genres": [
        "Pure ASMR",
        "Room Foley"
      ],
      "search_keywords": [
        "no music asmr cooking"
      ],
      "sfx_kit": [
        "liquid pour",
        "knife chop",
        "whisk bowl"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone 9:16 + tripod + close condenser mic",
      "pro_setup": "Sony A7IV + 50mm f/1.4 + boom mic close",
      "shutter_rule": "1/60s at 30fps",
      "lighting_rule": "Soft diffused window sidelight"
    },
    "packaging": {
      "title_formula": "making [Ordinary Item] completely from scratch",
      "thumbnail_formula": "Clean high-fashion frame holding homemade ingredient",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Nara Smith",
      "also_like": [
        "Life of Riza",
        "Haegreendal"
      ],
      "role": "ASMR Vertical Creator",
      "youtube_url": "https://www.youtube.com/@NaraSmith",
      "why_famous": "Broke loud TikTok feeds using whisper-soft narration and ultra-aesthetic from-scratch process Reels.",
      "signature_moves": [
        "Calm whispered VO hook",
        "Crisp tactile ASMR Foley",
        "Zero background music",
        "Editorial minimal styling"
      ]
    },
    "era": "2024-2026-vertical-ai-native",
    "platform_tags": [
      "Reels",
      "TikTok",
      "Shorts"
    ],
    "reel_creators": [
      {
        "name": "Nara Smith",
        "handle": "@naraaziza",
        "platform": "TikTok"
      },
      {
        "name": "Life of Riza",
        "handle": "@lifeofriza",
        "platform": "Instagram"
      }
    ],
    "reference_video": {
      "youtube_id": "pDvdkdrXtEc",
      "title": "the making of HOMEMADE",
      "channel": "Nara Smith",
      "thumbnail_url": "https://i.ytimg.com/vi/pDvdkdrXtEc/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Whisper-soft pacing and tactile visual calm for vertical feeds.",
      "url": "https://www.youtube.com/watch?v=pDvdkdrXtEc"
    },
    "color_palette": [
      {
        "name": "Dark Wood",
        "role": "shadows",
        "hex": "#1F1A17"
      },
      {
        "name": "Oat Cream",
        "role": "midtones",
        "hex": "#B5A695"
      },
      {
        "name": "Silk White",
        "role": "highlights",
        "hex": "#FAF7F2"
      },
      {
        "name": "Butter Gold",
        "role": "accent",
        "hex": "#D6B06C"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Soft Film Warm",
      "temp_shift": "+200K",
      "contrast": "+6",
      "saturation": "-8",
      "grain_pct": 7,
      "reference_lut": "Creamy Editorial Daylight"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 400,
      "text_color": "#FAF7F2",
      "bg_color": "transparent",
      "safe_zone_bottom_pct": 26,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 9:16 30fps. 5 words/line max. Trim silences over 450ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 3.2s and -15 LUFS.",
      "resolve": "Import /fcpxml/V-39.fcpxml for beat markers. Apply Creamy Editorial Daylight (+200K, contrast +6).",
      "agentic_cuts_cli": "face-reframe input.mp4 --render vertical.mp4 && loudnorm input.mp4 -o norm.mp4 --target -15"
    }
  },
  {
    "id": "V-40",
    "slug": "car-food-review-microvlog",
    "name": "Raw Parked Car Food Review",
    "family": "short-form-vertical",
    "tagline": "Single-angle parked car honesty, real-time first bite reaction, clear 1 to 10 rating, and zero fluff.",
    "best_for": [
      "Food and product reviews on TikTok/Reels",
      "Solo vertical creators shooting fast",
      "Trust-first local discovery"
    ],
    "reference_feel": "High-trust unpolished honesty modeled after Keith Lee.",
    "format": {
      "aspect": "9:16",
      "resolution": "1080x1920",
      "fps": 30,
      "runtime_sec": {
        "min": 30,
        "ideal": 75,
        "max": 180
      },
      "platforms": [
        "TikTok",
        "Reels",
        "Shorts"
      ],
      "retention_curve": "Strong cold-open hook followed by rhythmic story escalations and a clean visual payoff."
    },
    "effort": "minimal",
    "pacing": "slow",
    "cut_rules": {
      "avg_shot_length_sec": 4.5,
      "cuts_per_min": 13,
      "max_static_shot_sec": 9,
      "silence_trim_ms": 400,
      "filler_word_removal": "light",
      "j_l_cut_offset_ms": 100,
      "primary_transition": "simple straight jump cut",
      "rhythm_note": "Hold genuine chewing and thinking pause before giving honest score."
    },
    "shot_recipe": {
      "a_roll_pct": 85,
      "b_roll_pct": 15,
      "screen_or_graphic_pct": 0,
      "b_roll_hold_sec": [
        2.3,
        5.4
      ],
      "lens_feel": "iPhone front/rear 9:16 vertical",
      "camera_movement": "Locked dashboard or hand-held close shot",
      "framing_notes": "Face and food container both clearly visible in center safe zone."
    },
    "audio_rules": {
      "target_lufs": -14,
      "true_peak_db": -1,
      "music_bed_db_under_voice": -99,
      "music_bed_db_solo": -99,
      "sfx_density": "minimal",
      "room_tone_keep": true,
      "beat_sync": false,
      "sound_notes": "Pure car acoustics and authentic crunch/wrapper sounds."
    },
    "visual_rules": {
      "color_grade": "Natural unedited phone daylight",
      "caption_enabled": true,
      "caption_style": "Simple clean score + dish caption",
      "caption_placement": "Lower center above 26% safe zone",
      "max_words_per_line": 6,
      "chapter_cards": "None"
    },
    "beats": [
      {
        "id": "spot-open",
        "label": "Dish & Story Hook",
        "color_role": "hook",
        "pct_start": 0,
        "pct_end": 18,
        "goal": "Show the spot, dish, and why you stopped here.",
        "camera": "Box held right near lens",
        "cut_rule": "Start talking on frame 1",
        "audio_cue": "Real wrapper crinkle",
        "ai_instruction": "Display dish name cleanly."
      },
      {
        "id": "first-bite",
        "label": "Real First Bite",
        "color_role": "turn",
        "pct_start": 18,
        "pct_end": 65,
        "goal": "Take an honest bite and react naturally without hype.",
        "camera": "Steady car frame",
        "cut_rule": "Keep real pause after bite",
        "audio_cue": "Pure natural audio",
        "ai_instruction": "Do not speed up or trim genuine reaction."
      },
      {
        "id": "score-verdict",
        "label": "Score & Verdict",
        "color_role": "payoff",
        "pct_start": 65,
        "pct_end": 100,
        "goal": "Give exact 1 to 10 rating and clear recommendation.",
        "camera": "Direct steady eye contact",
        "cut_rule": "Hold score cleanly 3s",
        "audio_cue": "Natural car tone",
        "ai_instruction": "Overlay crisp 1-10 score text."
      }
    ],
    "ai_editability": {
      "score": 9,
      "tier": "high",
      "automated_pct": 88,
      "ai_handles": [
        "Tightening empty dead air",
        "Adding clean dish name and 1-10 score badge"
      ],
      "human_handles": [
        "Giving genuine honest opinion"
      ],
      "recommended_stack": [
        "WhisperX",
        "CapCut",
        "loudnorm"
      ],
      "ffmpeg_hint": "auto-editor input.mp4 --margin 0.40s && loudnorm=I=-14:TP=-1:LRA=8"
    },
    "ai_steps": [
      {
        "step": 1,
        "title": "Ingest and tag footage",
        "owner": "AI",
        "tool": "ffprobe / Vision",
        "instruction": "Separate A-roll, motion B-roll, and detail inserts by scene energy."
      },
      {
        "step": 2,
        "title": "Cut dead air spine",
        "owner": "AI",
        "tool": "WhisperX / auto-editor",
        "instruction": "Trim pauses over 400ms and arrange into hook, tension, and payoff."
      },
      {
        "step": 3,
        "title": "Layer B-roll rhythm",
        "owner": "AI",
        "tool": "FFmpeg / Resolve",
        "instruction": "Aim near 4.5s average shot length with simple straight jump cut."
      },
      {
        "step": 4,
        "title": "Mix audio and polish",
        "owner": "Human",
        "tool": "Resolve / CapCut",
        "instruction": "Normalize to -14 LUFS, check music drops, and apply No LUT (Raw Honesty)."
      }
    ],
    "preshoot_checklist": [
      "Park facing soft natural windshield light",
      "Hold food clearly inside upper/center frame",
      "Give an honest specific reason behind every score"
    ],
    "avoid": [
      "Fake exaggerated yelling",
      "Heavy music hiding voice honesty",
      "Over-cutting genuine chewing reactions"
    ],
    "hooks": [
      {
        "visual": "Opening hot takeout container in car seat",
        "spoken": "I got it. Let us try it and rate it 1 to 10."
      },
      {
        "visual": "Close steam rising off street food tray",
        "spoken": "People waited two hours for this spot. Here is the truth."
      },
      {
        "visual": "Holding receipt and bag cleanly",
        "spoken": "This tiny family shop only had one customer today."
      }
    ],
    "music_brief": {
      "bpm_range": "0 BPM (Raw)",
      "genres": [
        "Pure Car Room Tone"
      ],
      "search_keywords": [
        "none"
      ],
      "sfx_kit": [
        "wrapper crinkle",
        "honest crunch"
      ]
    },
    "gear_matrix": {
      "phone_setup": "iPhone on dashboard mount or handheld + windshield light",
      "pro_setup": "Same phone setup (authenticity beats cinema rigs)",
      "shutter_rule": "Auto 30fps",
      "lighting_rule": "Soft daylight through windshield"
    },
    "packaging": {
      "title_formula": "Trying [Local Spot]: Honest 1 to 10 Review",
      "thumbnail_formula": "Honest mid-bite hold with food clearly in foreground",
      "first_5s_match": "Open on the exact moment promised in the thumbnail before explaining context."
    },
    "creators": {
      "primary": "Keith Lee",
      "also_like": [
        "Sam Sulek",
        "Mark Wiens"
      ],
      "role": "Honest Food Review Creator",
      "youtube_url": "https://www.youtube.com/watch?v=MEU8fT1GLPA",
      "why_famous": "Proved simple parked-car authenticity and fair 1 to 10 honesty can transform local businesses overnight.",
      "signature_moves": [
        "Windshield natural light",
        "Calm direct 1-10 rating",
        "Zero background music",
        "Respectful genuine reactions"
      ]
    },
    "era": "2024-2026-vertical-ai-native",
    "platform_tags": [
      "TikTok",
      "Reels",
      "Shorts"
    ],
    "reel_creators": [
      {
        "name": "Keith Lee",
        "handle": "@keith_lee125",
        "platform": "TikTok"
      }
    ],
    "reference_video": {
      "youtube_id": "MEU8fT1GLPA",
      "title": "Keith Lee Eats His Last Meal",
      "channel": "Mythical Kitchen",
      "thumbnail_url": "https://i.ytimg.com/vi/MEU8fT1GLPA/maxresdefault.jpg",
      "highlight_start_sec": 0,
      "study_note": "Parked-car authenticity and calm honest food review structure.",
      "url": "https://www.youtube.com/watch?v=MEU8fT1GLPA"
    },
    "color_palette": [
      {
        "name": "Car Interior",
        "role": "shadows",
        "hex": "#171719"
      },
      {
        "name": "Takeout Brown",
        "role": "midtones",
        "hex": "#9A744E"
      },
      {
        "name": "Windshield Day",
        "role": "highlights",
        "hex": "#F5F4F0"
      },
      {
        "name": "Score Green",
        "role": "accent",
        "hex": "#4ADE80"
      }
    ],
    "lut_recipe": {
      "camera_profile": "Native Phone Daylight",
      "temp_shift": "0K",
      "contrast": "+2",
      "saturation": "0",
      "grain_pct": 0,
      "reference_lut": "No LUT (Raw Honesty)"
    },
    "caption_spec": {
      "font_family": "Hanken Grotesk",
      "weight": 700,
      "text_color": "#FFFFFF",
      "bg_color": "#000000",
      "safe_zone_bottom_pct": 26,
      "position": "lower-center",
      "hook_only_sec": 0
    },
    "nle_workflow": {
      "capcut": "Set 9:16 30fps. 6 words/line max. Trim silences over 400ms.",
      "palmier": "Run scene-detect and beats, then timeline-export --format palmier. Target ASL 4.5s and -14 LUFS.",
      "resolve": "Import /fcpxml/V-40.fcpxml for beat markers. Apply No LUT (Raw Honesty) (0K, contrast +2).",
      "agentic_cuts_cli": "face-reframe input.mp4 --render vertical.mp4 && loudnorm input.mp4 -o norm.mp4 --target -14"
    }
  }
];
