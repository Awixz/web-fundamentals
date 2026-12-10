// 1. Find the page elements and store the current game state.
const board = document.querySelector("#board");
const status = document.querySelector("#status");
const levelSelect = document.querySelector("#level-select");
const levelName = document.querySelector("#level-name");
const restartButton = document.querySelector("#restart");

const moves = { w: [0, -1], a: [-1, 0], s: [0, 1], d: [1, 0] };

let maze = [];
let images = {};
let player = { x: 0, y: 0 };
let coins = 0;
let totalCoins = 0;
let won = false;
let lost = false;

// 2. Load the selected level and reset the game.
// In the maze: # is a wall, . is floor, P is the player,
// C is a coin, and E is the exit.
// B is a bomb that ends the run when stepped on.
async function loadLevel() {
  const response = await fetch(`levels/${levelSelect.value}.json`);
  const level = await response.json();

  images = level.images;
  maze = level.maze.map((row) => row.split(""));

  const startRow = maze.findIndex((row) => row.includes("P"));
  player = { x: maze[startRow].indexOf("P"), y: startRow };

  totalCoins = maze.flat().filter((tile) => tile === "C").length;
  coins = 0;
  won = false;
  lost = false;

  levelName.textContent = level.name;
  status.textContent = `Coins: 0/${totalCoins}`;
  draw();
}

// 3. Draw every maze tile and place sprites over the floor.
// Image paths in the level JSON are relative to index.html.
function draw() {
  board.replaceChildren();

  for (let y = 0; y < maze.length; y++) {
    for (let x = 0; x < maze[y].length; x++) {
      const tile = maze[y][x];
      const cell = document.createElement("div");
      cell.className = "relative aspect-square bg-cover";
      cell.style.backgroundImage = `url(${images[tile === "#" ? "wall" : "floor"]})`;

      let sprite = "";
      if (player.x === x && player.y === y) {
        sprite = "player";
      } else if (tile === "C") {
        sprite = "coin";
      } else if (tile === "E") {
        sprite = "exit";
      } else if (tile === "B") {
        sprite = "bomb";
      }

      if (sprite) {
        const image = document.createElement("img");
        image.src = images[sprite];
        image.alt = "";
        image.className = "absolute inset-0 h-full w-full object-contain";
        cell.append(image);
      }

      board.append(cell);
    }
  }
}

// 4. Move one tile when the player presses W, A, S, or D.
function movePlayer(event) {
  const move = moves[event.key.toLowerCase()];
  if (!move || won || lost) return;
  event.preventDefault();

  const x = player.x + move[0];
  const y = player.y + move[1];
  const tile = maze[y]?.[x];

  // Stop at walls and outside the maze.
  if (!tile || tile === "#") return;

  // The exit opens after every coin has been collected.
  if (tile === "E" && coins < totalCoins) {
    status.textContent = "Collect all coins before using the exit!";
    return;
  }

  player.x = x;
  player.y = y;

  if (tile === "C") {
    coins++;
    maze[y][x] = "."; // Remove the collected coin.
  }

  // Bombs end the run. Only restarting or choosing a level clears lost.
  if (tile === "B") {
    lost = true;
    status.textContent =
      "Boom! You stepped on a bomb. Click Play again to restart.";
    draw();
    return;
  }

  if (tile === "E") won = true;

  status.textContent = won
    ? "You escaped! Play again?"
    : `Coins: ${coins}/${totalCoins}`;

  draw();
}

// Connect the controls, then load the first level.
window.addEventListener("keydown", movePlayer);
levelSelect.addEventListener("change", loadLevel);
restartButton.addEventListener("click", loadLevel);
loadLevel();
