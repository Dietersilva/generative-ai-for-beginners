# Bezerk Downhill (working title)

A new game, built from scratch. Only the cars and the 22 drivers come from F1 Bezerk; the race engine, track, cameras and race flow are all new. F1 Bezerk itself (v1, v2) and the two earlier diecast tries are left as they were.

## How a heat works
- Four cars wait behind a starting gate at the top of a tabletop mountain. **Drop the gate** (or press Space) and gravity does the rest. Nobody steers.
- The road winds down the mountain: start ramp, a banked hairpin, S-bends, a split chicane with a lane divider down the middle, a steep drop, a banked left at the bottom, then the finish straight under street lights and a run-off into a foam block.
- Each car has a weight (65 to 115 g, the same every time for that driver). Weight, a little drag and tyre grip decide how it runs. On bends cars drift wide and bang the walls; heavy cars shove light ones.
- Cars can roll over, hit the divider nose head on, stall, or get thrown over the wall and off the mountain (did not finish).
- A heat lasts about 20 seconds. Close finishes go into slow motion with a camera on the line.

## Round 1 (this build)
- Qualifying: the 22 drivers are drawn into six heats (4, 4, 4, 4, 3, 3). Times go on the qualifying board; the best 10 times ever are kept on the device.
- Cameras: Auto (low corner cameras, crash replays from the side, the photo-finish camera), Corner, Chase, Heli, Gate. Keys 1 to 5.
- Captions call the race; a Voice button reads them out loud with the browser's own voice.

## Next rounds (from the plan)
- Tournament: top two of each heat plus the fastest losers, final four, then best of three against the reigning King, who keeps the crown between visits, with a bracket board.
- Announcer intros, replays, night races, then recording races for YouTube.

## Files
- `index.html`: the whole game in one page (three.js 0.160 from jsDelivr).
- `screens/`: pictures from the headless test renders.
