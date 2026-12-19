# Bezerk Diecast (diecast edition, round 1)

A toy-diecast version of F1 Bezerk: 22 toy cars race down a long grey plastic track with no engines. It started as a copy of F1 Bezerk v2.0 round 9. F1 Bezerk v1.0 and v2.0 are not changed.

- **Private page:** a new private artifact, "Bezerk Diecast". The F1 Bezerk pages stay as they are.
- **Folder:** `f1-grid-drop/diecast/` (this folder).
- **Private fan project.** The default field uses the F1 Bezerk driver names, so keep that mode private. Use the made-up field for anything posted publicly.

## What round 1 changed

1. **Two fields of drivers.** RACE SETUP has a DRIVERS row:
   - **F1 BEZERK** (default): the same 22 drivers and teams as F1 Bezerk.
   - **MADE-UP (FOR VIDEOS):** 11 invented teams with two drivers each, for races you record for YouTube. The names were checked on the web and match no well-known racing driver.
   - Changing it reloads the page. Driver codes never repeat between the two fields.
2. **Five original toy car styles:** retro GT, muscle coupe, wedge supercar, rally hatchback and pickup. Each team gets one style in its colours.
   - Metallic paint with a fine flake, tinted windows under a painted roof, a chrome base plate, visible axles, headlights and tail lights.
   - A racing roundel with the car number and driver code on both doors.
   - Big chrome five-spoke wheels on shiny plastic tyres.
   - Same size and wheel positions as the F1 cars, so the physics is unchanged.
3. **Grey plastic track.** Smooth grey plastic with low side rails, a dark joint every 19.2 m (one 30 cm track piece at 1:64 scale) and a clip on each rail at every joint. The kerbs, fences and light-tower masts are gone. The invisible walls are the same height as before.
4. **Plain tabletop.** A wooden floor replaces the mountains. The ramp under the track is draped in a navy cloth. Forests, rocks, the lake, the rubber duck, the hillside sign and the wind turbines are removed.
5. **Words.** The page is called Bezerk Diecast. Commentary lines about F1, Formula 1 cars and the mountain now talk about toy cars and the track. The full rewrite is round 4.
6. **Phones.** Friends open the page link with `#phone`, or `#phone=toy` for the made-up field. The PHONES tab shows the right one.
7. **Saved data.** Season, records, championship and settings are saved under `diecast.` names, so they don't mix with F1 Bezerk.

## Not changed yet

- The dinosaurs, helicopter, balloons, blimp, grandstands and jumbotron are as before. The dinosaurs become plastic toy dinosaurs in round 2.
- The sky is still outdoors. The room, lamps and model buildings are round 2.
- Under the track is a cloth-covered ramp rather than stands and clamps, because the physics needs that solid slope for cars that fall off.
- The driver's-eye camera sits just above the roof.

## How it was tested

- **Syntax:** the page's script passes a JavaScript syntax check.
- **Cars:** all 44 cars (both fields) build without errors in a geometry test, about 4.5 to 4.9 m long like the F1 cars.
- **Races:** a test harness ran the whole page in Node.js with the 3D drawing switched off. Full races with chaos on and off ran with no errors, for both fields, and the finish counts and winning times were in the same range as v2.0. The phone watch view started correctly for both fields.
- **Not tested:** how it looks on screen. This environment can't open a browser, so nobody has seen it rendered yet. Sound, cheering and the phone remote on a real phone are also untested.

## Build order

| Round | What it adds |
| --- | --- |
| 1 | Toy cars, grey plastic track, driver switch (this round) |
| 2 | Tabletop diorama: model buildings, figures, room, indoor lamps, plastic toy dinosaurs |
| 3 | Close-up cameras: blurry background, low lens, nose-cam view |
| 4 | Toy sounds and new commentary for toy racing |
| 5 | Record a race for YouTube (16:9 and 9:16), with the made-up field |
| 6 | Fixes, and optional toy handling |

## Running it locally

Serve the folder with a small web server, then open http://localhost:8000 in Chrome:

```bash
cd f1-grid-drop/diecast && python3 -m http.server 8000
```

## Credits

- The sky photo for reflections is from Poly Haven (CC0).
- three.js 0.160.0 and cannon-es 0.20.0, from jsDelivr at pinned versions.
- Everything else was written for this project.
