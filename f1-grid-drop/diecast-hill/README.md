# Bezerk Downhill (working title)

A new game, built from scratch. Only the cars and the 22 drivers come from F1 Bezerk; the race engine, track, cameras and race flow are all new. F1 Bezerk itself (v1, v2) and the two earlier diecast tries are left as they were.

## How a heat works
- Four cars wait behind a starting gate at the top of a tabletop mountain. **Drop the gate** (or press Space) and gravity does the rest. Nobody steers.
- The road winds down the mountain: start ramp, a banked hairpin, S-bends, a split chicane with a lane divider down the middle, a steep drop, a banked left at the bottom, then the finish straight under street lights and a run-off into a foam block.
- Each car has a weight (65 to 115 g, the same every time for that driver). Weight, a little drag and tyre grip decide how it runs. On bends cars drift wide and bang the walls; heavy cars shove light ones.
- Cars can roll over, hit the divider nose head on, stall, or get thrown over the wall and off the mountain (did not finish).
- A heat lasts about 20 seconds. Close finishes go into slow motion with a camera on the line.

## Round 2: the tournament and the King
- **Qualifying:** every driver except the King is drawn into heats of four (the rest in threes). The top two of each heat go through, plus the fastest of the rest, 16 in all.
- **Quarter-finals:** four heats of four, seeded by qualifying time. Only the winner of each goes on.
- **The final:** the four quarter-final winners. The winner takes on the King.
- **King's challenge:** the tournament winner against the reigning King, first to two wins, lanes swapped each race. If both cars fail to finish, the race runs again. With no King yet, the tournament winner is crowned the first King.
- The King is kept on the device between visits (with the date and number of defences), wears a gold crown on the car and a gold name tag, and sits out the tournament until the challenge.
- The right-hand board shows every stage. **Fast ×3** (or F) speeds up a heat.

## Round 5: sound and commentators
- **Race sounds** made live with the browser's own audio (no sound files): the gate clank, the rumble of rolling wheels (louder as the pack speeds up), wall hits, car-on-car clacks, crashes, landings, a crowd that cheers at the finish and gasps at crashes, a bell at the line and a chime for intros. Sound starts on the first tap (browsers block sound until then). A "Tap anywhere for sound" note shows until it's running, and says so if the viewer blocks sound.
- **Two commentators:** Barry calls the race (start, each section of the road, lead changes, the finish) and Jen reacts (crashes, saves, wins). Captions show who is talking. Voices: on claude.ai the page uses Claude's own voices (the `tts` capability, the same way F1 Bezerk v2.0's hosts talk; Barry is "rounded", Jen "airy"), which also work inside the Claude app. Elsewhere it falls back to the device's own speech. Surnames are spoken instead of codes. The live page needs the capability `tts` declared; keep it when you republish. Where the viewer has no speech voices, the commentary stays as on-screen text and the Voice button reads "Voice n/a".
- Sound and Voice are on by default; both can be switched off under More.

## Round 4: intros, replays and night races
- **Announcer intros:** each heat opens with a title card (stage and what's at stake), then the camera visits each car behind the gate with its lane, name, team, weight and qualifying form (the King gets his defences). Dropping the gate skips it. With Voice on, the browser reads it out.
- **Replays:** every heat is recorded. Watch replay (or R) plays it back with the race cameras, the crash views and the photo-finish slow motion.
- **Night races:** the Night button (or N) darkens the room; street lamps, half the town's windows and the shop signs light up. The choice is remembered on the device.

## Round 3: the model town
- About 90 buildings line the road: chalets at the start, a gas station and shops round the hairpin, a main street of shops through the S-bends, a church and a hotel at the split, barns at the bottom of the drop and a high street down the finish straight.
- Shops have striped awnings and signs (Bakery, Diner, Grocer, Bank, Ice Cream and more). Town buildings sit on sidewalks with townspeople standing out front; some houses have a parked car.
- Plastic toy dinosaurs watch the race: a T-rex in the middle of the hairpin and more on the hillsides.
- The town is merged into a handful of meshes so phones keep up. Cars thrown off the mountain can land on roofs.

## Phones
- On a phone the race gets the screen: a slim top strip (title, stage, King, timer), a small lineup you can tap to fold away, and one bottom bar with the main button, a camera button that cycles the views, ×3 and More. More opens the other buttons and the tournament board. In portrait the view widens so the whole road still fits across.

## Round 1
- Qualifying heats with times on a board; the best 10 times ever are kept on the device.
- Cameras: Auto (low corner cameras, crash replays from the side, the photo-finish camera), Corner, Chase, Heli, Gate. Keys 1 to 5.
- Captions call the race; a Voice button reads them out loud with the browser's own voice.

## Next rounds (from the plan)
- Announcer intros, replays, night races, then recording races for YouTube.

## Files
- `index.html`: the whole game in one page (three.js 0.160 from jsDelivr).
- `screens/`: pictures from the headless test renders.

## Sound fix (Dec 21)
- The noise every effect is built from switched between two kinds of noise on every sample, which turns into plain hiss. It now uses F1 Bezerk's smooth noise.
- The crowd no longer hisses all the time; it only cheers at crashes and the finish. Hits and crashes add a metal "tink" and the cars have a whirr that follows their speed, so a phone speaker plays more than noise.
- Commentary uses the device's own voices first (as F1 Bezerk does). Claude voices are used only where there are none, and if they don't start within 6 seconds the page goes back to device voices or captions.
- Sound starts on the first tap: phones only allow sound from a finished tap (finger lifted), not from the moment a finger lands, so the page now also listens for touchend, pointerup and click. Before, sound only woke when a button such as Sound off/on was pressed.
- Commentators prefer British (en-GB) device voices, then any English voice. With a single British voice on the phone, Barry and Jen share it at different pitches. Claude's own voices (used only where the device has none) don't offer a choice of accent.
- Commentator voices now copy F1 Bezerk exactly: its voice picking (British English first, then any English, same name lists), Barry = Rex (rate 1.1, pitch 0.95), Jen = Priya (rate 1.02, pitch 1.1), same language fallback. Claude's voices remain only as a fallback where the device has no voices (F1 Bezerk shows captions there).
- The intro (and its first words) now waits for the first tap, with "Tap anywhere to start" on screen. Before, it began on page load, so the phone blocked the first lines and sound only seemed to start at the 2nd or 3rd racer.
- Commentary queue now works like F1 Bezerk's: a line is never cut off (no cancel()), big lines jump the queue, up to 6 lines wait, and lines older than 3.5 s (6 s for big ones) are dropped. Before, every big line called cancel(), which chopped the line being spoken.
- Real cause of the late, choppy voices: phones load their voice list a few seconds late. Until then the page handed lines to Claude's own voices, then switched to the phone's voices mid-heat (and could switch the phone voices off after 2 s). Barry and Jen now use only the phone's voices, exactly as F1 Bezerk does; the heat title is spoken inside the first tap.
- Dec 21: Downhill's own sound and commentary code was removed. The page now carries F1 Bezerk v2.0's sound and commentary code unchanged (v2/index.html lines 1590-1626, 3005-3034 and 3056, between the BEGIN/END F1 Bezerk code lines), checked against the live F1 Bezerk page. Downhill only feeds it events (gate, hits, crashes, finish, commentary lines) and gives it small stand-ins for the names it expects. Barry speaks with Rex's voice and Jen with Priya's; only the caption names differ. Like F1 Bezerk, the race effects start on the second tap (Chrome on a phone allows audio from the second tap on).
- Dec 21: blue daytime sky. The room walls are now a painted blue-sky backdrop with clouds (one 1024x512 texture, unlit material) and the background and haze are sky blue; night mode darkens them. Nothing else changed.
- Dec 21 visuals round (none of it changes the race or the sound code): sun glow and drifting clouds; dust behind fast cars, sparks when a car scrapes a rail, skid marks where cars slide; a painted snowy mountain range and pines on the backdrop; two grandstands with fans, banners and flags on the finish straight; confetti and fireworks when the winner crosses (F1 Bezerk's own firework pop sound); a Rain switch (under More on phones) with falling rain, a wet shiny road, grey sky and F1 Bezerk's own rain sound. One draw call per effect, fewer particles on phones.
- Dec 21: after-race camera. It was chosen before the town was built, so a house could stand between it and the cars. It is now picked after the town stands: the first spot near the finish with nothing built between it and the road and a clear view of the finish and run-off; if none, it looks down from above the finish.
- Dec 21: car colours. The cars already used F1 Bezerk's exact colours, liveries and car code; Downhill lit them with warm indoor light. Daytime light now copies F1 Bezerk's (cool sky light 0xd6e8ff/0x557a3c 1.05, sun 0xfff6e6 3.4, blue fill 0.3, exposure 0.72; wet day 0.95/1.1/0.9) and the car paint reflects the same sky photo (assets/sky_day_1k.jpg, copied from F1 Bezerk). Night unchanged.
- Dec 21: Record button (under More on phones). Uses the browser's own recorder (MediaRecorder, no paid services): MP4 where the browser supports it, else WebM. The video is the race picture with the scoreboard, timer, captions and winner drawn on, plus the game sound (F1 Bezerk's sound output). The spoken commentary can't be recorded (browsers play device voices outside the page); the captions show it instead. While recording, buttons hide, the gate drops by itself after the intro and the next heat starts by itself; Stop recording (top right) or the end of the tournament ends the recording; Save video then saves it through the page's download permission (declared capability: downloads), which asks the viewer to confirm.
- Dec 21: die-cast toy details on top of F1 Bezerk's car (colours and liveries unchanged): glossier metal-flake paint, a metal base plate with rivets, chrome hub caps and axle pins, and a made-up race number on the nose (no real logos).
- Dec 21: Pick your winner: before each heat a "Who wins this heat?" box lists the drivers; tap one to back them. The result panel says whether you called it, and the running score (right out of total) is saved on the device. Hidden while recording.
- Dec 21: Season table in the Tournament board: points per heat 10, 6, 3, 1, plus heat wins, crashes (did not finish), tournament titles and King reigns per driver, saved across tournaments on the device. "New season" (tap twice) clears it.

## Camera fix (Dec 21)
- Cause: roadside and finish cameras were placed before the town was built and never checked, so houses, lamps, stands and the hill could block them. The finish camera during the race hid the cars crossing the line, so a race looked like it never finished.
- Fix: every roadside camera spot is checked for a clear view (hill, buildings, dinosaurs, trees, lamps, signs, stands, people) before use; a camera that loses sight of the cars cuts away. Finish and after-race cameras are checked the same way. Spots are worked out a little each frame and kept on the device.

## Tracks and car damage (Dec 22)
- Three tracks, picked in the box at the start of a tournament (first qualifying heat): Mountain road (unchanged), Snowy pass (mirrored, steeper, tighter, snow, white roofs, falling snow) and Desert canyon (long sweeping bends, sand, adobe, cacti). Same 14 pieces in the same order, so corner names, signs and calls fit. The pick is kept on the device and the page restarts on the new track. Best times and checked camera spots are kept per track.
- Car damage, looks only (race physics unchanged): off the mountain, a roll or a head-on divider hit throws bits of wing (and, except the divider, a wheel) off the car; the car carries dents and darker scuffs into its later heats of the same tournament, more with each crash (up to 3).
