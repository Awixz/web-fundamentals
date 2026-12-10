// Find and save page element references
const board = document.querySelector("#board");
const levelSelect = document.querySelector("#level-select");
const levelName = document.querySelector("#level-name");

// Cardinal Movement Commands
const moves = {
  w: [0, -1], // Up
  s: [0, 1], // Bottom
  d: [1, 0], // Right
  a: [-1, 0], // Left
};

let maze = [];
let images = {};
let playerPos = { x: 0, y: 0 };

async function loadLevel() {
  console.log("Loading level", levelSelect.value);

  const respose = await fetch(`levels/${levelSelect.value}.json`);
  const level = await respose.json();

  images = level.images;
  maze = level.maze.map((row) => row.split("")); // Transform rows into array of characters (Matrix of Characters)

  levelName.textContent = level.name;

  // Capture player's initial position
  const playerRow = maze.findIndex((row) => row.includes("P")); // Array index search
  const playerCol = maze[playerRow].indexOf("P"); // String index search=

  playerPos = { x: playerCol, y: playerRow };

  draw();
}

function draw() {
  board.replaceChildren();

  for (let y = 0; y < maze.length; y++) {
    for (let x = 0; x < maze[y].length; x++) {
      const tile = maze[y][x];
      // console.log(x, y, tile);

      // Cell element
      /**
       * . := Floor
       * # := Wall
       */
      const cell = document.createElement("div");
      cell.className = "relative aspect-square bg-cover";
      cell.style.backgroundImage = `url(${tile === "#" ? images.wall : images.floor})`;

      // Sprite element
      /**
       * P := Player
       * C := Coin
       * E := Exit
       */
      let sprite = "";

      // Dynamic Renderings
      if (playerPos.x === x && playerPos.y === y) {
        sprite = "player";
      } else if (tile === "C") {
        sprite = "coin";
      }

      // Static Renderings
      switch (tile) {
        case "E":
          sprite = "exit";
          break;

        default:
          break;
      }

      if (sprite) {
        const image = document.createElement("img");
        image.src = images[sprite];
        image.className = "absolute object-contain w-full h-full";

        // Add the sprite element to the cell
        cell.append(image);
      }

      // Add the cell element to the board
      board.append(cell);
    }
  }
}

function move(event) {
  const inputKey = event.key.toLowerCase();
  const move = moves[inputKey];

  console.log("Current Pos: ", playerPos);

  console.log("Movement: ", move);

  const playerNewPosX = playerPos.x + move[0];
  const playerNewPosY = playerPos.y + move[1];
  const tile = maze[playerNewPosY][playerNewPosX];

  // Stop at walls and outsize maze
  if (!tile || tile === "#") return;

  // Move the player on valid movements
  playerPos.x = playerNewPosX;
  playerPos.y = playerNewPosY;
  console.log("New Pos: ", playerPos, " Tile: ", tile);

  // Remove coins on collect
  if (tile === "C") {
    maze[playerNewPosY][playerNewPosX] = ".";
  }

  console.log(maze);

  draw();
}

// Listen to level changes
levelSelect.addEventListener("change", loadLevel);

// Listen to user keyboard inputs
window.addEventListener("keydown", move);

loadLevel();
