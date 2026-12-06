// Find and save page element references
const board = document.querySelector("#board");

let maze = [];

let images = {};

async function loadLevel() {
  console.log("Loading level");

  const respose = await fetch(`levels/level_2.json`);
  const level = await respose.json();

  images = level.images;
  maze = level.maze;

  draw();
}

function draw() {
  board.replaceChildren();

  for (let y = 0; y < maze.length; y++) {
    for (let x = 0; x < maze[y].length; x++) {
      const tile = maze[y][x];
      console.log(x, y, tile);

      // Cell element
      const cell = document.createElement("div");
      cell.className = "relative aspect-square bg-cover";
      cell.style.backgroundImage = `url(${tile === "#" ? images.wall : images.floor})`;

      // Add the cell element to the board
      board.append(cell);
    }
  }
}

loadLevel();
