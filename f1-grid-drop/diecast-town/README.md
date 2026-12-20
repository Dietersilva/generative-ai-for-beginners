# Bezerk Diecast: Model Town (new world, round 1)

The F1 Bezerk cars, drivers and racing, in a new world: a grey toy track that runs from a tall launch tower down through a tabletop model town, indoors. It started from F1 Bezerk v2.0 round 9. F1 Bezerk v1.0 and v2.0 are not changed, and neither is the first diecast try in `../diecast/`.

- **Private page:** a new private artifact, "Bezerk Diecast: Model Town". The first try's page stays as it was.
- **Folder:** `f1-grid-drop/diecast-town/` (this folder).

## What stays the same as F1 Bezerk

- The 22 F1 Bezerk cars, liveries and drivers, with the same car models.
- The racing: the same physics, course shape, race rules, chaos obstacles, hosts, replays, phone remote, season, championship and records. All 22 cars race at once, as in F1 Bezerk.

## What is new

1. **Launch tower:** the grid sits on a yellow and red toy scaffold.
2. **Track on stands:** the grey toy track is raised on white stands with wide feet, with a dark joint and a clip at every track piece. There is no mountain under it, so a car that goes over the rail drops to the floor.
3. **Model town:** tables beside the track wherever it runs gently downhill, at the track's own height.
   - Far side: rows of shops facing the track, with shop fronts, signs, striped awnings, rooftop units, lamp posts, a hydrant and people on the sidewalk. All shop names are invented.
   - Near side: a low sidewalk with lamp posts, trees and people, so it never blocks the TV and side cameras.
   - Town windows and signs light up at night.
4. **Indoors:** a big room with walls and a wooden floor instead of a sky, mountains and lake. Balloons and the blimp are put away; the helicopter, dinosaurs, grandstands and jumbotron stay.
5. **LOW camera (key 8):** a camera on the sidewalk at car height that pans as the cars come past, then cuts to the next spot down the track. It only stands where the track is nearly level. The DIRECTOR camera now uses it too.
6. **Saved data** uses `dtown.` names, so it doesn't mix with F1 Bezerk or the first diecast try.
7. **Drivers switch** in RACE SETUP: F1 Bezerk drivers (default) or a made-up field for videos, as in the first try.

## Not done yet

- The track is straight downhill, like F1 Bezerk's course. Curves would need a new way of building the course and are planned as their own round.
- Blurry-background close-ups, toy dinosaurs, and commentary written for the town are later rounds.

## How it was tested

- **Pictures:** the page was drawn with a software graphics renderer (no browser available here). See `screens/`: the launch tower, the TV camera along the town and the LOW camera on the sidewalk. These are drawn without the glow and soft shadows the real page adds.
- **Races:** full races ran in Node.js with both driver fields, chaos on and off, including a world rebuild between races, with no errors. A bug that would have crashed every reset (disposing the town's buildings) was found and fixed this way.
- **Not tested:** a real browser and a real graphics card, sound, and phones.

## Running it locally

```bash
cd f1-grid-drop/diecast-town && python3 -m http.server 8000
```

Then open http://localhost:8000 in Chrome.

## Credits

- Sky photo for reflections: Poly Haven (CC0). three.js 0.160.0 and cannon-es 0.20.0 from jsDelivr.
- A private fan project, not affiliated with Formula 1.
