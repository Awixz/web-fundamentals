# Activity 02: Upgrade Coin Maze

**After lesson 05.** Extend the [Coin Maze lesson](../../lessons/05-coin-maze/README.md) with a cold third level and bomb hazards. Practise JSON level data, object lookups, conditions, and game state.

Give students the [task folder](task/). It contains the working two-level lesson game, all required artwork, and numbered TODO comments in [main.js](task/main.js). Students create level 3 and implement the bomb behavior themselves. Use the [completed solution](solution/) after they try it.

## Run the game

From the repository root, run `python -m http.server 8000` (or `python3 -m http.server 8000`). Open the [student task](http://localhost:8000/js/activities/02-coin-maze-upgrade/task/) or [worked solution](http://localhost:8000/js/activities/02-coin-maze-upgrade/solution/). Opening the HTML as a local file will not load the level JSON.

Use **W A S D** to move, collect every coin, then reach the exit. **Play again** restarts the selected level.

## Student tasks

1. Copy `task/levels/level_2.json` to `task/levels/level_3.json` and name the level **Frozen Passage**. Point its floor and wall images to `assets/cold-floor.png` and `assets/cold-wall.png`. Keep the player, coin, and exit images and add `"bomb": "assets/bomb.png"` inside `images`.
2. Design a 10-column rectangular maze, surrounded by walls, with one player start, one exit, coins, and at least two bombs. Keep a safe route to every coin and the exit. Add an option with `value="level_3"` to the level selector in `task/index.html`.
3. Follow the TODOs in `task/main.js`: add and reset a `lost` state, render `B` tiles with the bomb sprite, detect stepping on a bomb, display a failure message, and prevent further movement after losing.
4. Make **Play again** restore the player, coins, and ability to move. Changing levels must also clear the failure state. Keep the existing wall, coin, and exit rules working.

| Map symbol | Meaning |
| --- | --- |
| `#` | Wall (blocks movement) |
| `.` | Floor |
| `P` | Player start |
| `C` | Coin |
| `E` | Exit (requires all coins) |
| `B` | Bomb (ends the run when stepped on) |

Image paths in level JSON are relative to `index.html`. Bombs spawn at fixed `B` positions when the level is drawn; random placement and timers are not required. Each row must have 10 characters to match the board's 10-column grid.

## Check your work

- Levels 1 and 2 still work, and level 3 displays the cold floor and walls.
- Every `B` displays a bomb; coins remain collectible and walls block movement.
- Stepping on a bomb moves the player onto that tile, shows a failure message, and stops all further movement. The message stays visible.
- Restart after losing: the start position, all coins, and movement are restored. Switch levels after losing and check the new level also works.
- You cannot exit early. Collect all coins while avoiding bombs, reach the exit, and confirm movement stops after winning.

**Done when:** All checks pass and the student can explain how the `B` map marker, sprite lookup, and `lost` state work together.
