const r = require("raylib");

const cellSize = 32;
const boardSize = 15;
const boardX = 24;
const boardY = 72;
const homeSize = 6 * cellSize;

const FINISH_STEP = 57;
const SHARED_TRACK_STEPS = 51;

const commonTrack = [
  { row: 6, col: 1 },
  { row: 6, col: 2 },
  { row: 6, col: 3 },
  { row: 6, col: 4 },
  { row: 6, col: 5 },
  { row: 5, col: 5 },
  { row: 5, col: 6 },
  { row: 4, col: 6 },
  { row: 3, col: 6 },
  { row: 2, col: 6 },
  { row: 1, col: 6 },
  { row: 0, col: 6 },
  { row: 0, col: 7 },
  { row: 0, col: 8 },
  { row: 1, col: 8 },
  { row: 2, col: 8 },
  { row: 3, col: 8 },
  { row: 4, col: 8 },
  { row: 5, col: 8 },
  { row: 5, col: 9 },
  { row: 6, col: 9 },
  { row: 6, col: 10 },
  { row: 6, col: 11 },
  { row: 6, col: 12 },
  { row: 6, col: 13 },
  { row: 6, col: 14 },
  { row: 7, col: 14 },
  { row: 8, col: 14 },
  { row: 8, col: 13 },
  { row: 8, col: 12 },
  { row: 8, col: 11 },
  { row: 8, col: 10 },
  { row: 8, col: 9 },
  { row: 9, col: 9 },
  { row: 9, col: 8 },
  { row: 10, col: 8 },
  { row: 11, col: 8 },
  { row: 12, col: 8 },
  { row: 13, col: 8 },
  { row: 14, col: 8 },
  { row: 14, col: 7 },
  { row: 14, col: 6 },
  { row: 13, col: 6 },
  { row: 12, col: 6 },
  { row: 11, col: 6 },
  { row: 10, col: 6 },
  { row: 9, col: 6 },
  { row: 9, col: 5 },
  { row: 8, col: 5 },
  { row: 8, col: 4 },
  { row: 8, col: 3 },
  { row: 8, col: 2 },
  { row: 8, col: 1 },
  { row: 8, col: 0 },
  { row: 7, col: 0 },
  { row: 6, col: 0 },
];

const startIndices = {
  red: 0,
  green: 14,
  blue: 28,
  yellow: 42,
};

const entryCells = {
  red: { row: 7, col: 0 },
  green: { row: 0, col: 7 },
  blue: { row: 7, col: 14 },
  yellow: { row: 14, col: 7 },
};

const FinishCells = {
  red: { row: 7, col: 6 },
  blue: { row: 7, col: 8 },
  yellow: { row: 8, col: 7 },
  green: { row: 6, col: 7 },
};

const homeLanes = {
  red: [
    { row: 7, col: 1 },
    { row: 7, col: 2 },
    { row: 7, col: 3 },
    { row: 7, col: 4 },
    { row: 7, col: 5 },
  ],
  green: [
    { row: 1, col: 7 },
    { row: 2, col: 7 },
    { row: 3, col: 7 },
    { row: 4, col: 7 },
    { row: 5, col: 7 },
  ],
  blue: [
    { row: 7, col: 13 },
    { row: 7, col: 12 },
    { row: 7, col: 11 },
    { row: 7, col: 10 },
    { row: 7, col: 9 },
  ],
  yellow: [
    { row: 13, col: 7 },
    { row: 12, col: 7 },
    { row: 11, col: 7 },
    { row: 10, col: 7 },
    { row: 9, col: 7 },
  ],
};

const finishCells = {
  red: { row: 7, col: 6 },
  green: { row: 6, col: 7 },
  blue: { row: 7, col: 8 },
  yellow: { row: 8, col: 7 },
};

const safeCells = [
  { row: 6, col: 1 },
  { row: 1, col: 8 },
  { row: 8, col: 13 },
  { row: 13, col: 6 },
  { row: 2, col: 6 },
  { row: 6, col: 12 },
  { row: 12, col: 8 },
  { row: 8, col: 2 },
];

const starCells = [
  { row: 2, col: 6 },
  { row: 6, col: 12 },
  { row: 12, col: 8 },
  { row: 8, col: 2 },
];

function getCellCenter(row, col) {
  return {
    x: boardX + col * cellSize + cellSize / 2,
    y: boardY + row * cellSize + cellSize / 2,
  };
}

const drawStarCell = (cell) => {
  r.DrawRing(
    {
      x: boardX + cell.col * cellSize + cellSize / 2,
      y: boardY + cell.row * cellSize + cellSize / 2,
    },
    12,
    15,
    0,
    360,
    0,
    r.GRAY,
  );
};

const drawStarCells = () => {
  starCells.forEach(drawStarCell);
};

function drawHome(row, col, color) {
  const x = boardX + col * cellSize;
  const y = boardY + row * cellSize;

  r.DrawRectangle(x, y, homeSize, homeSize, color);

  r.DrawRectangle(
    x + cellSize,
    y + cellSize,
    4 * cellSize,
    4 * cellSize,
    r.WHITE,
  );
}

function drawGrid() {
  for (let row = 0; row < boardSize; row++) {
    for (let col = 0; col < boardSize; col++) {
      const x = boardX + col * cellSize;
      const y = boardY + row * cellSize;

      r.DrawRectangleLines(x, y, cellSize, cellSize, r.BLACK);
    }
  }
}

function drawCell(row, col, color) {
  const x = boardX + col * cellSize;
  const y = boardY + row * cellSize;

  r.DrawRectangle(x, y, cellSize, cellSize, color);
}

function drawHomeLanes() {
  drawCell(6, 1, r.RED);

  for (let col = 1; col <= 5; col++) {
    drawCell(7, col, r.RED);
  }

  drawCell(1, 8, r.GREEN);

  for (let row = 1; row <= 5; row++) {
    drawCell(row, 7, r.GREEN);
  }

  drawCell(8, 13, r.BLUE);

  for (let col = 9; col <= 13; col++) {
    drawCell(7, col, r.BLUE);
  }

  drawCell(13, 6, r.YELLOW);

  for (let row = 9; row <= 13; row++) {
    drawCell(row, 7, r.YELLOW);
  }
}
function getPlayerRoute(playerId) {
  const startIndex = startIndices[playerId];
  const homeLane = homeLanes[playerId];

  const route = [];

  for (let i = 0; i < commonTrack.length; i++) {
    const index = (startIndex + i) % commonTrack.length;
    route.push(commonTrack[index]);
  }

  route.push(entryCells[playerId]);
  route.push(...homeLane);
  route.push(finishCells[playerId]);

  return route;
}

function drawCentre() {
  const centreX = boardX + 6 * cellSize;
  const centreY = boardY + 6 * cellSize;
  const centreSize = 3 * cellSize;

  const mid = {
    x: centreX + centreSize / 2,
    y: centreY + centreSize / 2,
  };

  r.DrawTriangle(
    mid,
    { x: centreX, y: centreY },
    { x: centreX, y: centreY + centreSize },
    r.RED,
  );

  r.DrawTriangle(
    mid,
    { x: centreX + centreSize, y: centreY },
    { x: centreX, y: centreY },
    r.GREEN,
  );

  r.DrawTriangle(
    mid,
    { x: centreX + centreSize, y: centreY + centreSize },
    { x: centreX + centreSize, y: centreY },
    r.BLUE,
  );

  r.DrawTriangle(
    mid,
    { x: centreX, y: centreY + centreSize },
    { x: centreX + centreSize, y: centreY + centreSize },
    r.YELLOW,
  );

  r.DrawLine(
    centreX,
    centreY,
    centreX + centreSize,
    centreY + centreSize,
    r.BLACK,
  );

  r.DrawLine(
    centreX + centreSize,
    centreY,
    centreX,
    centreY + centreSize,
    r.BLACK,
  );
}

function drawHomes() {
  drawHome(0, 0, r.RED);
  drawHome(0, 9, r.GREEN);
  drawHome(9, 0, r.YELLOW);
  drawHome(9, 9, r.BLUE);
}

module.exports = {
  drawHomes,
  drawHomeLanes,
  drawCell,
  drawGrid,
  drawCentre,
  drawStarCells,
  getCellCenter,
  getPlayerRoute,
  FinishCells,
  safeCells,
  entryCells
};
