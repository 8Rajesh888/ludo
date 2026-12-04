const r = require("raylib");
const chart = require("./chart");

const cellSize = 32;

const board = {
  x: 24,
  y: 72,
};

const players = [
  {
    id: "red",
    color: r.RED,
    homeRow: 0,
    homeCol: 0,
    tokens: [
      { position: -1 },
      { position: -1 },
      { position: -1 },
      { position: -1 },
    ],
  },
  {
    id: "green",
    color: r.GREEN,
    homeRow: 0,
    homeCol: 9,
    tokens: [
      { position: -1 },
      { position: -1 },
      { position: -1 },
      { position: -1 },
    ],
  },
  {
    id: "yellow",
    color: r.YELLOW,
    homeRow: 9,
    homeCol: 0,
    tokens: [
      { position: -1 },
      { position: -1 },
      { position: -1 },
      { position: -1 },
    ],
  },
  {
    id: "blue",
    color: r.BLUE,
    homeRow: 9,
    homeCol: 9,
    tokens: [
      { position: -1 },
      { position: -1 },
      { position: -1 },
      { position: -1 },
    ],
  },
];

function getTokenPosition(player, token) {
  const route = chart.getPlayerRoute(player.id);

  return route[token.position];
}

const homePositions = [
  [64, 64],
  [128, 64],
  [64, 128],
  [128, 128],
];

function moveTokenOut(playerIndex, tokenIndex) {
  const player = players[playerIndex];
  const token = player.tokens[tokenIndex];
  token.position = token.position + 1;
  // if (token.position === -1) {
  //   token.position = 0;
  // }
}

function drawHomeToken(x, y, color) {
  r.DrawCircle(x, y, 15, color);
  r.DrawCircleLines(x, y, 15, r.BLACK);
}

function drawBoardToken(x, y, color) {
  r.DrawCircle(x, y, 15, color);
  r.DrawCircleLines(x, y, 15, r.BLACK);
}

function drawTokens() {
  for (const player of players) {
    const homeX = board.x + player.homeCol * cellSize;
    const homeY = board.y + player.homeRow * cellSize;

    for (let i = 0; i < player.tokens.length; i++) {
      const token = player.tokens[i];

      if (token.position === -1) {
        const [offsetX, offsetY] = homePositions[i];

        drawHomeToken(
          homeX + offsetX,
          homeY + offsetY,
          player.color
        );
      }
      else if (token.position >= 0) {
        const cell = getTokenPosition(player, token);

        const x = chart.getCellCenter(cell.row, cell.col).x;
        const y = chart.getCellCenter(cell.row, cell.col).y;

        r.DrawCircle(x, y, 15, player.color);
        r.DrawCircleLines(x, y, 15, r.BLACK);
      }

    }
  }
}

// for (const player of players) {
//   console.log(player.id, player.tokens.length);
// }

module.exports = {
  drawTokens,
  moveTokenOut,
};
