# Grid Replay — Project Guide

A private, fan-made Formula 1 race replay inspired by the "linear" running-order videos of the
F1Visualized YouTube channel: pick a race and watch the field as an animated running order (leader on
the right, cars trailing by their gap) or on the track map, with team colours, names, tyres, pit stops,
penalties, crashes, team radio with transcripts, analysis charts and a two-voice spoken commentary.

Status as of 17 November 2026. Personal, non-commercial use only — see "Licences and data" below.

---

## 0. Standing rules from the owner

- **Every file sent to the owner must be 25 MB or smaller.** Larger downloads fail in the Claude app
  ("artifact is too large to download"). Split seasons into pieces (`SPLIT_MB=32` in standalone.py gives
  ~20 MB zips) and split backups into parts of at most ~24 MB.
- The project is called **Pit Wall Redux** (renamed 19 Nov 2026; earlier names: Grid Replay, F1 Unleashed).
  Offline: `Pit_Wall_Redux.html` + `Pit_Wall_Redux-YYYY-partN.zip` (built with `tools/launcher.py pub/index.html
  Pit_Wall_Redux.html`; the page itself carries the name). Avoid "F1" in the name: it is a Formula One trademark.
  The season pieces inside the zips keep their file names (`grid-replay-YYYY-N.js`), so older zips still work.

- **Owner's plan (19 Nov 2026):** this artifact and these offline files stay as the **2023–2026 edition** and are
  "locked": no new seasons are added to them (the remaining 2026 rounds and their scheduled tasks still finish 2026).
  **2027 will be its own stand-alone edition** (new artifact + its own offline HTML and zips). **2018–2022** go in
  separate edition(s), split as size requires; they are *estimated* replays from Jolpica lap data (no GPS/radio exists
  without an F1 login). Raw download: `tools/fetch_jolpica.py old/jolpica` (resumable, ~450 requests/hour).

## 1. Where everything is

| What | Where |
| --- | --- |
| Online version (private to you) | https://claude.ai/artifact/HpzTQcSf2n3zTQeMKndKRV (version 36) |
| Source code | GitHub `dietersilva/generative-ai-for-beginners`, branch `claude/optimistic-dirac-orjjnb`, folder `f1-grid-replay/` |
| Offline version | `Pit_Wall_Redux.html` + `Pit_Wall_Redux-YYYY-partN.zip` (unzip all into one folder, double-click the HTML) |
| Backup | `Grid-Replay-backup-1..5` (online files + tools), plus the extra parts listed in section 12 |

## 2. What's in it

| Season | Races | Sprints | Qualifying | Team radio clips | Commentary voice |
| --- | --- | --- | --- | --- | --- |
| 2026 | 20 (+3 to come) | 6 | 26 + 3 previews | 446 | Natural (Piper), online and offline |
| 2025 | 24 | 6 | 29 | 737 | Natural offline; online natural for qualifying, device voice for races |
| 2024 | 24 | 6 | 30 | 1,792 | Natural offline; online natural for qualifying, device voice for races |
| 2023 | 22 | 6 | 28 (incl. sprint shootouts) | 1,778 | Natural offline; online natural for qualifying, device voice for races |

Commentary: 10,572 race lines (9.4 hours, 114 races and sprints) plus 912 qualifying lines (1.3 hours, 116 sessions).

2022 is not possible: OpenF1 starts in 2023, and F1's own live-timing archive now requires a login
(it answers 401 Unauthorized). An "estimated" 2022 from lap times only (Jolpica/Ergast) was offered and
put on hold.

## 3. Features of the page

- **Views:** Linear (running order by gap, leader on the right), Track, Follow and Chase cameras;
  zoom levels; collapsible timing tower; click a car for its driver panel (docked right).
- **Race events:** safety car / VSC / red flag bands, crashes and stopped cars (detected from GPS),
  contact, retirements, pit lane with BOX marker, tyre compound and age, steward chips (investigation,
  penalty, served, track limits), overtakes (must hold 10 s), battles (within 1.0 s for 3+ laps),
  fastest laps.
- **CRASH CAM** (on by default): slow-motion pop-up when a car crashes or stops; incident recreation.
- **Team radio:** plays as it happens, on-air box in the bottom strip, auto-transcripts in the log.
- **Commentary:** COMMENTARY button. Two-person booth (British lead + Scottish analyst). Pre-race
  build-up, lights out, lap-1 report, overtakes with memory, battles with gap trends, pit stops with
  tyres / stop times / undercut verdicts, safety cars, crashes, penalties, rain, 10-lap gap updates,
  team-radio lead-ins, quiet-spell stats and the odd dry joke, finish, podium, biggest mover and the
  championship picture. Faster playback speaks only the bigger moments; big moments cut in.
- **Analysis panel:** Head to head, Incidents, Positions, Lap times, Battles, Weather, Season (bar race).
- **Qualifying:** every driver's fastest lap as ghost cars, live gap to pole, Q1/Q2/Q3 order, tyres.
  Qualifying commentary (about 8 lines per session, timed to the ghost lap): intro, tyres, Q1/Q2
  knockouts, sector leaders, pole call with lap time and margin, front row and teammate/spread notes.
  Previews describe last year's laps. 116 sessions, 912 lines, every pole call checked against the data.
- **Weather overlay:** air/track temperature, wind, rain effect.
- **Video export:** REC button (WebM/MP4 via the browser; commentary audio is not captured).
- **Seasons:** year picker (2026, 2025, 2024, 2023); links like `#2025-round-12`, `#2024-s-<session>`.

## 3b. Added 18 November 2026

- **HIGHLIGHTS** (button or key H): only the key moments back to back, about 5–6 minutes a race.
- **STRATEGY tab:** tyre stints per driver, pit stops with stationary times, SC/VSC/red-flag bands,
  undercut/overcut verdicts, fastest stops.
- **Qualifying TELEMETRY tab:** OpenF1 car_data (about 4 samples a second) for every driver's fastest
  qualifying lap in all 113 sessions: speed, time gap along the lap, throttle, brake, gear, numbered braking
  zones, sector and top-speed table, braking-point comparison (only differences of 5–35 m are shown; more is
  treated as measurement error). Qualifying commentary now calls the speed trap and braking points
  (1,110 qualifying lines). Data: `tools/fetch_qtele.py` → `tele/<sk>.json` → `tools/merge_tele.py`.

- **STATS hub** (STATS button): drivers and teams tables (GP starts, wins, podiums, poles, fastest in
  qualifying, sprint wins, fastest laps, points incl. sprints, average/best finish, places gained, DNFs, 1–2s),
  team-mate head-to-heads (qualifying, races, points), track history (winner, pole, fastest qualifying lap,
  fastest race lap, sprint winner per year) and pit stops (fastest stops, team medians). Season filter or all
  seasons. **Poles = started the GP from P1** (official pole after grid penalties; matches the official counts,
  e.g. 2023 VER 12, LEC 5); "Fastest in Q" counts who was quickest in qualifying. Data: `tools/build_stats.py pub`
  → `stats.json` (217 KB; embedded in Pit_Wall_Redux.html offline). Rebuild it after new races are added, then
  re-add overtakes with ovcollect.js + merge_ov.py (see the timing extras section).

### Added 18 November 2026 (later): official timing extras
- **Official overtakes**: the INCIDENTS tab, timeline, highlights and commentary use OpenF1's `/overtakes` feed.
  The raw feed records every position swap (e.g. 218 at Suzuka 2026), so `officialOvertakes()` in the page keeps
  on-track passes only: it drops swaps near either car's pit stop, during SC/VSC/red flags, swaps undone within 4 s,
  one car swapping with 3+ cars within 5 s after the start (timing-loop glitches, e.g. LAW at Suzuka), and passes
  that don't still stand 8 s later. Races without extras fall back to the old position-based `detectOvertakes()`.
- **CHAMPIONSHIP tab**: drivers' and constructors' standings after the session (OpenF1 `championship_drivers` /
  `championship_teams`), position change and points scored. Sprints have their own standings; a race's "points
  before" already includes that weekend's sprint. Checked: 2023 VER 575 / PER 285 / HAM 234, RBR 860; 2024 VER 437 /
  NOR 374 / LEC 356, McLaren 666 / Ferrari 652; 2025 NOR 423 / VER 421 / PIA 410, McLaren 833 — all match.
- **SPEED & SECTORS tab**: per driver top speed at the speed trap, intermediate 1 and 2/finish, best S1/S2/S3 and
  the ideal lap (sum of best sectors, lap 1 excluded). Sortable.
- **Live sectors**: three bars under each driver code (linear view canvas and timing tower): purple = fastest anyone
  so far, green = personal best so far, yellow = slower; the driver panel shows the sector times, the official
  mini-sector strip for each sector and the speed-trap speed.
- **STATS hub**: Overtakes, Passed by and Net columns (drivers and teams, GPs + sprints).
- Data: `tools/fetch_extras.py pub extras` → `extras/<sk>.json` (resumable), then `tools/pack_extras.py pub extras`
  → ONE gzip file per season (`extra.mp3`, `2025/extra.mp3`, …; ~0.5 MB each) and `extra_file` on every race/sprint
  in the indexes. One file per season because the artifact allows at most **511 files per version** (it had 489).
  Stats: after `build_stats.py`, run `node tools/ovcollect.js overtakes.json` (test server on :8767) and
  `python3 tools/merge_ov.py pub/stats.json overtakes.json`. Offline: standalone.py embeds the season's extra file.
- New sessions added by the weekend updater have no extras until fetch_extras + pack_extras are run again (the
  page then falls back to the old overtake detection and hides the sector bars and new tabs' data).

### Added 19 November 2026
- **Bigger track** (⤢ button next to the camera/qualifying buttons, or key **M**): hides the controls bar and the
  race-control strip, refits the track with smaller margins; a small floating bar keeps play/pause, lap/clock and
  "▴ CONTROLS". Remembered per browser (localStorage `gr_maxi`).
- Fix: with the timing tower folded, qualifying and the LINEAR view left an empty column on the right.
- Offline loader now tries the season pieces (`grid-replay-YYYY-1.js`, …) before an old one-file
  `grid-replay-YYYY.js`, so stale one-file seasons left in the folder are ignored; a missing piece is named on screen.

### Added 19 November 2026 (later)
- Logo: "PIT WALL" white + "REDUX" in sector purple.
- **TYRE WEAR** tab: clean laps (no pit, SC/VSC/red, not >5% over the driver's median) against tyre age per stint,
  with a least-squares trend in s/lap. The trend includes fuel burn (~0.03–0.06 s/lap faster as cars lighten); noted on screen.
- **LAP COMPARE** tab: any two race laps; speed along the lap worked out from car positions (≈4 Hz, approximate) and
  the running gap by lap distance; lap times are official.
- **Race summary** on the podium screen: biggest climb, most overtakes, fastest stop, fastest lap, championship lead.

- **Expandable race control** (▴ EXPAND on the strip, or key **E**): strip grows to ~36% of the stage with larger,
  wrapping text; controls bar hidden; floating mini bar keeps play/pause and ▴ CONTROLS. Exclusive with bigger-track (M).

- **REC** is also on the floating mini bar (expanded race control / bigger track) and now records the whole tab with
  sound via getDisplayMedia (tested: VP9 video + Opus audio, full page).

- **Starting grid two by two:** GPS (≈1 m accuracy) shows the grid as a single file, so `gridSlots()` offsets each car
  sideways (odd places one side, even the other) along the track direction and blends back to GPS over 6 s after lights
  out (inside `carXY`; raw positions are `carXY0`). Pit-lane starters and cars without pre-start GPS are left as is.

- **All-time STATS (1950–2026)** — version 45, 19 Nov 2026: `tools/fetch_alltime.py old/alltime` (Jolpica, ~1.5 h)
  then `tools/merge_alltime.py pub/stats.json old/alltime` (run AFTER build_stats.py and merge_ov.py). Adds 1,533 historic
  events, 790 drivers, a CHAMPIONS tab and a Titles column. Shared 1950s drives are merged per driver; chassis-engine
  names are folded to the maker (Lotus-Climax → Team Lotus). Checked: Hamilton 103 wins to 2022, Schumacher 91 wins /
  7 titles, Senna 41 wins / 65 poles, Prost 51, Fangio 51 starts / 24 wins, Ferrari 16, Lotus 7, Williams 9 titles.
  Points are as awarded (dropped scores before 1991 not removed; noted on screen). stats.json is now ~1.7 MB.
- **2023–2026 edition LOCKED** after this (owner's decision), except the scheduled job that adds the last 2026 races.

### Pit Wall Redux CLASSIC (2018–2022) — started 19 Nov 2026
- Online: https://claude.ai/artifact/4VxQ4oFjoyVSpd38Q6xc72 (separate artifact; downloads capability declared for REC).
  Offline: `Pit_Wall_Redux_Classic.html` + `Pit_Wall_Redux_Classic-YYYY.zip` (one zip per season, ~13 MB), in their own folder.
- Same page code as the main edition; `tools/make_classic_site.py pub/index.html classic` injects
  `window.__EDITION = {seasons, sub}` (seasons found under classic/YYYY/), the CLASSIC badge and title, and copies stats.json.
- Season build: `tools/fetch_jolpica.py old/jolpica <years>` (laps/pits/results/quali/sprint per round, resumable) then
  `tools/build_classic.py old/jolpica <year> classic [rounds]` → classic/YYYY/{data/*.mp3, index.json, season.json, extra.mp3}.
  ESTIMATED replays: each lap follows a reference lap stretched to the real lap time. Reference = fastest clean lap of the
  latest 2023+ race at the circuit, or for circuits not raced since (Paul Ricard, Sochi, Hockenheim, Istanbul, Portimão,
  Mugello, Nürburgring) the MIT-licensed f1-circuits outline (© Tomislav Bacinger, old/circuits/) with a speed profile from
  its curvature. Known layout differences are noted on the race (Albert Park pre-2022, Yas Marina pre-2021, Singapore
  pre-2023, Barcelona chicane pre-2023, Sakhir 2020 outer loop shown on the GP layout).
- Pit stops: cars leave the line ~3.5% before the start/finish, run down a lane 7 m to the side for the pit-lane time.
  Safety cars/red flags: laps whose median is >12% over the race median AND the leader→P5 gap shrinks (or is <6 s);
  >3× median = red flag. VSCs (no bunching) are usually missed; noted on screen. Checked on 2022 (Bahrain SC laps 46–50,
  Monaco red flag, no false SC for Monaco's wet start or Hungary).
- Extras per race: standings before/after (computed from results + sprints, countback on positions), Q1/Q2/Q3, retirement
  reasons, official fastest lap. Page shows QUALIFYING tab, RETIREMENTS list; hides LAP COMPARE, SPEED & SECTORS and an empty
  WEATHER tab on fully estimated races. No radio, no tyre compounds, no sprint replays (sprint points do count).
- All five seasons built and verified 19 Nov 2026 (every race winner and the final top 3 match the official results):
  2022 (22 races) VER 454 / LEC 308 / PER 305; 2021 (22) VER 395.5 / HAM 387.5 / BOT 226; 2020 (17) HAM 347 / BOT 223 /
  VER 214; 2019 (21) HAM 413 / BOT 326 / VER 278; 2018 (21) HAM 408 / VET 320 / RAI 251. Online artifact ≈ 60 MB.
  Offline zips 9.7–13.1 MB each. Quirks handled: Spa 2021 (no full lap → reference outline), Monza 2018 (lap rows without
  positions). `tools/package_classic.sh YYYY` builds the offline zip + HTML and tests it from disk.

### 2027 edition (stand-alone) — prepared 19 Nov 2026
- `PRE_START=330 python3 tools/build_race.py ...` (env read in build_race.build) keeps 5.5 min of car data before lights out,
  which includes the formation lap: checked on São Paulo 2026 — cars sit on the grid until ~5 min before lap 1, then drive
  the formation lap. Default stays 25 s, so 2023–2026 files are unchanged.
- The page applies the two-by-two grid only while a car is within 30 m of its grid slot, so a formation lap drives normally.
- Edition page: same code with `window.__EDITION = {seasons: [{y: 2027, p: ""}], sub: "telemetry replay"}` (see
  make_classic_site.py for how the Classic page is made); new artifact; weekend update tasks created once the 2027 calendar is
  confirmed (scheduled set-up task on 20 Feb 2027).

### 2026 finished — 8 Dec 2026 (version 49)
- Las Vegas, Qatar and Abu Dhabi (races + qualifying) voiced with Piper (509 clips, all decode in Chromium), qualifying
  telemetry, official extras, previews removed. Final 2026: ANT 442 (champion, 10 wins), VER 341, RUS 294, NOR 284, HAM 283;
  Mercedes 736 — identical to OpenF1's official standings. Online 253 MiB / 502 files (the 256 limit is MiB).
- Fixed: the commentary builder crashed when the feed had no starting tyre compound (Abu Dhabi); commscript_all.js now waits
  for a complete script. The 2023–2026 edition is now LOCKED.

## 4. How it is built (architecture)

**Data source:** OpenF1 API (`api.openf1.org/v1`): sessions, meetings, drivers, laps, location (GPS,
~3.7 Hz), position, intervals, stints, pit, race_control, session_result, weather, team_radio.
Team-radio audio files come from `livetiming.formula1.com` (public URLs listed by OpenF1).

**Race pack** (`data/<session_key>`): gzip of `u32 header_len | JSON header | int16 delta positions`.
Positions are resampled to a 0.5 s grid per driver, delta-encoded (shape drivers × samples × 2; cumulative
sum to decode). Location units are 10 per metre; y is flipped for drawing. The header holds drivers,
results, laps, positions, gaps/intervals, stints, pits (pit `date` = pit-lane exit time), race control,
stewards events, weather rows, estimated stretches (`est`) and notes.
Published online as `.mp3` *named* files (the host only serves media types; they are gzip, not audio).

**Radio pack** (`radio/<sk>.mp3`): `u32 header_len | JSON [{t,num,off,len,text}] | concatenated MP3 clips`.
Past seasons and 2026 re-encoded to 24 kbps mono (originals kept separately, see section 12).

**Qualifying file** (`quali/<sk>.mp3`): gzip of `u32 header_len | JSON (drivers without points) | int32 deltas of
each driver's [t*100, x, y] lap points` (`tools/qpack.py`); the page also still reads plain `quali/<sk>.json`
(what the weekend updater writes).

**Commentary pack** (`comm/<sk>.mp3`): same layout, entries `{t,pri,who,e,text,radio?,off,len}`;
`who` L = lead, A = analyst; `e` energy 0–2; `pri` 1–3 controls what is spoken at higher speeds.

**Commentary pipeline:** the page itself writes the script (`buildCommScript` in page.html, seeded so it
is repeatable) → `tools/commscript_all.js` runs the page headless (Playwright) to dump each race's script →
`tools/build_comm.py` renders it with Piper and packs it. Without a pack the page reads the same script
with the device's speech voices.

**Offline versions:**
- *Split* (current): `Grid-Replay.html` (`tools/launcher.py`) loads `grid-replay-YYYY.js`
  (`SPLIT_JS=1 COMM_DIR=comm/YYYY tools/standalone.py ...`) from the same folder when a year is picked.
  Browsers allow script files from disk, so this works without a web server.
- *Single file* per season (`tools/standalone.py`) and combined (`tools/combine.py`) also exist.

## 5. Data notes (what is estimated or corrected)

- **2025 Miami GP:** OpenF1 has no lap records for laps 1–25. Lap starts were rebuilt from each car's
  GPS crossing of the timing line (median error 0.05 s against laps with official timing); lap 1 starts
  at lights out (20:03:42.6 UTC, from the GPS). Car positions are real GPS. Label: LAP TIMING FROM GPS.
  Stints were rebuilt from the pit records (OpenF1's stints were ~4 laps off).
- **2025 Azerbaijan qualifying:** missing (no lap data in OpenF1).
- **2023 points:** OpenF1's points were wrong for Saudi Arabia (Verstappen 2nd shown as 0) and the
  United States (everyone but the winner 0). Recomputed from positions with 2023 rules incl. the
  fastest-lap point (`tools/fix_points.py`). Final 2023 standings match the official table
  (VER 575, PER 285, HAM 234, ALO 206, LEC 206, NOR 205, SAI 200, RUS 175, PIA 97, STR 74).
- **Final standings checked:** 2025 NOR 423 / VER 421 / PIA 410; 2024 VER 437 / NOR 374 / LEC 356.
- **Estimated positions** (labelled ESTIMATED POSITIONS) fill GPS gaps from lap and sector times:
  2026 Monaco (data stops after ~7 min) and short stretches elsewhere; 2023 São Paulo ~13 min around
  the lap-1 red flag; 2023 Australia/Belgium and 2024 Belgium/Singapore/Abu Dhabi under 30 s.
- **Early-2024 radio** file names use UTC instead of local time; the packer picks whichever matches.
- **Transcripts** are automatic (Whisper small.en) and contain errors.

## 6. Commentary voices

Piper (open-source TTS, rhasspy/piper-voices on Hugging Face), version piper-tts 1.8.0:
- Lead: `en_GB-northern_english_male-medium` (trained on OpenSLR 83 data, CC BY-SA 4.0).
- Analyst: `en_GB-alba-medium` (trained on Edinburgh DataShare data, CC BY 4.0).
Rendered at 16 kbps MP3, 22.05 kHz mono. Only "Piastri" and "Bortoleto" are respelled for TTS.
The lines are original; no real commentator's voice or catchphrases are imitated.

## 7. Size budget (online)

The artifact allows 256 MB and **511 files** per version. Current total ≈ 254.3 MB in 493 files (version 45, 19 Nov 2026) (2026 data + radio + commentary,
2023–2025 data + radio). That is why race data is binary, radio is 24 kbps, and past-season commentary
audio is offline only. The three remaining 2026 races add ~6 MB plus ~2 MB of commentary. A 2027
season would need room to be made (e.g. moving a past season to a second artifact).

## 8. Scheduled tasks (automatic updates)

| Task | When (UTC) | What |
| --- | --- | --- |
| Grid Replay: add Las Vegas GP | 22 Nov 2026 14:00 | Builds new sessions with update_new.py, publishes |
| Grid Replay: add Qatar GP | 30 Nov 2026 02:00 | same |
| Grid Replay: add Abu Dhabi GP | 6 Dec 2026 23:00 | same (retries up to 3× every 6 h) |
| Grid Replay: voice the last 2026 races | 8 Dec 2026 15:00 | Natural voices for those races, new 2026 zip + backup part 2 sent to you |

New 2026 races use the device voice until the 8 December job voices them.

## 9. Rebuilding or updating (commands)

Requirements: Python 3, numpy, ffmpeg, Node + Playwright (Chromium), `pip install piper-tts faster-whisper`.
Network: `api.openf1.org`, `livetiming.formula1.com`, and Hugging Face for the Whisper model and Piper voices
(`huggingface.co`, `cdn-lfs.huggingface.co`, `cdn-lfs-us-1.hf.co`, `cas-bridge.xethub.hf.co`,
`cas-server.xethub.hf.co`, `us.aws.cdn.hf.co`; set `HF_HUB_DISABLE_XET=1`).

```bash
# a whole season (resumable; prints ADDED / NOT READY / FILES)
GR_YEAR=2024 HF_HUB_DISABLE_XET=1 python3 -I tools/update_new.py empty_index.json work2024
python3 tools/package2025.py 2024          # -> pub/2024 (also converts data to binary)
python3 tools/fix_points.py work2023        # only if OpenF1 points look wrong
python3 tools/shrink_radio.py in.mp3 out.mp3   # 24 kbps radio
# commentary
node tools/commscript_all.js comm/list.json   # page served locally with the test hook
./tools/render_all_comm.sh
# offline split version
python3 tools/launcher.py pub/index.html Grid-Replay.html
SPLIT_JS=1 COMM_DIR=comm/2025 python3 tools/standalone.py pub/index.html pub/2025/index.json grid-replay-2025.js 2025/
# backup parts
./tools/make_backup_parts.sh
```

Testing: `tools/testyear.js` (every session of a season loads, no errors), `/tmp`-style decode checks of
every radio and commentary clip in Chromium, and spot checks of standings and scripts against real results.

## 10. Known limitations

- REC records the whole browser tab with sound (screen capture: the browser asks which tab to share; tick tab audio).
  Where screen capture isn't allowed it falls back to the track canvas only, without sound.
- Online past-season races (2023–2025) use the device voice (size limit); qualifying and everything offline has natural voices.
- Very large single files (over ~250 MB) failed to download in the Claude app; everything is split
  into files under 80 MB.
- Google Drive upload from here is limited to 10 MB per file.
- Headless tests cannot listen; audio was checked by decoding and by speech recognition.

## 11. History (short)

1. 2026 season replay: linear view, radio, crashes, pit lane, penalties, tyres, transcripts.
2. All 2026 rounds, sprints, qualifying ghost laps, positions and lap-time charts, previews, weekend updates.
3. Head to head, overtakes, accident recreation, battle tracker, weather overlay, video export.
4. 2025 season (Miami GP rebuilt from GPS), season picker, offline single files.
5. Race commentary (device voice), 2024 season (radio timezone fix), 2023 season (points fix),
   binary data and radio compression to fit online.
6. Two-voice commentary with natural Piper voices; split offline version; backups in parts.

Git commits (oldest first): 0d8f82d, e7e8228, 5b70805, 7d977d1, d3fd6dd, 3450555, e9b1313, 584a7a4,
bea9690, 40d8c58, 63c01bf, 668506c.

## 12. What's in the backup parts

| File | Contents |
| --- | --- |
| Grid-Replay-backup-1-tools-scripts-readme.zip | README, all tools, commentary scripts (JSON) |
| Grid-Replay-backup-2-online-2026.zip | Online 2026 files incl. commentary |
| Grid-Replay-backup-3/4/5-online-2025/2024/2023.zip | Online past-season files + their commentary packs |
| Grid-Replay-extra-6-project-guide-and-dev-tools.zip | This guide, every working script incl. tests and page fragments, the code folder from git |
| Grid-Replay-extra-7..-original-radio-*.zip | Team radio at original quality (before 24 kbps), per season |
| Grid-Replay-extra-…-raw-miami-2025.zip | Raw OpenF1 downloads used to rebuild the 2025 Miami GP |

Not included, because they are public downloads: the Piper voice models and the Whisper model
(Hugging Face). The race packs in the online folders are the same data as the build files.

## 13. Licences and data

- Data: OpenF1 (openf1.org), an unofficial community API. Timing data and team radio belong to Formula 1.
- This is a private fan project for personal use. Please don't publish or share it publicly.
- Voices: CC BY-SA 4.0 / CC BY 4.0 training data (credit required if ever shared).
- No API keys, passwords or personal data are stored in any of the files.
