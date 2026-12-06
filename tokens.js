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
      {
        id: 1,
        playerId: "red",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 2,
        playerId: "red",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 3,
        playerId: "red",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 4,
        playerId: "red",
        status: "home",
        stepsMoved: -1,
      },
    ],
  },
  {
    id: "green",
    color: r.GREEN,
    homeRow: 0,
    homeCol: 9,
    tokens: [
      {
        id: 1,
        playerId: "green",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 2,
        playerId: "green",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 3,
        playerId: "green",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 4,
        playerId: "green",
        status: "home",
        stepsMoved: -1,
      },
    ],
  },
  {
    id: "blue",
    color: r.BLUE,
    homeRow: 9,
    homeCol: 9,
    tokens: [
      {
        id: 1,
        playerId: "blue",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 2,
        playerId: "blue",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 3,
        playerId: "blue",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 4,
        playerId: "blue",
        status: "home",
        stepsMoved: -1,
      },
    ],
  },
  {
    id: "yellow",
    color: r.YELLOW,
    homeRow: 9,
    homeCol: 0,
    tokens: [
      {
        id: 1,
        playerId: "yellow",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 2,
        playerId: "yellow",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 3,
        playerId: "yellow",
        status: "home",
        stepsMoved: -1,
      },
      {
        id: 4,
        playerId: "yellow",
        status: "home",
        stepsMoved: -1,
      },
    ],
  },
];

function getTokenPosition(player, token) {
  const route = chart.getPlayerRoute(player.id);
  return route[token.stepsMoved];
}

const homePositions = [
  [64, 64],
  [128, 64],
  [64, 128],
  [128, 128],
];

const sub = {
  red: 0,
  yellow: 13,
  blue: 26,
  green: 36,
};

const SAFE_CELLS = chart.safeCells;

function isSafeCell(row, col) {
  return SAFE_CELLS.some((cell) => cell.row === row && cell.col === col);
}

function checkAndCaptureOpponent(currentPlayer, movedToken, kill, w) {
  if (movedToken.status !== "active") return;

  const targetCell = getTokenPosition(currentPlayer, movedToken);
  if (!targetCell || isSafeCell(targetCell.row, targetCell.col)) return;

  for (const opponent of players) {
    if (opponent.id === currentPlayer.id) continue;

    for (const oppToken of opponent.tokens) {
      if (oppToken.status === "active") {
        const oppCell = getTokenPosition(opponent, oppToken);

        if (
          oppCell &&
          oppCell.row === targetCell.row &&
          oppCell.col === targetCell.col
        ) {
          r.PlaySound(kill);
          oppToken.status = "home";
          w.game.message = `Player ${currentPlayer.id} captured a token!`;
        }
      }
    }
  }
}

function moveTokenOut(playerIndex, tokenIndex, diceValue, kill, w) {
  const player = players[playerIndex];
  const token = player.tokens[tokenIndex];
  const routeLength = chart.getPlayerRoute(player.id).length;

  if (token.status === "home" && diceValue === 6) {
    token.stepsMoved = 0;
    token.status = "active";
    w.game.message = `Player ${player.id}'s token ${token.id} started journey.`;
    checkAndCaptureOpponent(player, token, kill, w);
    return true;
  }

  if (token.status === "active") {
    const targetStep = token.stepsMoved + diceValue;
    if (targetStep < routeLength) {
      token.stepsMoved = targetStep;
      w.game.message = `Player ${player.id} moved token ${token.id}.`;
      if (token.stepsMoved === routeLength - 1) {
        token.status = "finished";
        w.game.message = `Player ${player.id}'s token ${token.id} reached home!`;
      } else {
        checkAndCaptureOpponent(player, token, kill, w);
      }
      return true;
    }
  }

  return false;
}

function drawFinishedToken(x, y, color, id) {
  r.DrawCircle(x, y, 12, color);
  r.DrawRing({ x, y }, 12, 15, 0, 360, 0, r.BLACK);
  r.DrawText(`${id}`, x - 3, y - 5, 15, r.BLACK);
}

function drawHomeToken(x, y, color, id) {
  r.DrawCircle(x, y, 12, color);
  r.DrawRing({ x, y }, 12, 15, 0, 360, 0, r.BLACK);
  r.DrawText(`${id}`, x - 3, y - 5, 15, r.BLACK);
}

function drawBoardToken(x, y, color, id) {
  r.DrawCircle(x, y, 12, color);
  r.DrawRing({ x, y }, 12, 15, 0, 360, 0, r.BLACK);
  r.DrawText(`${id}`, x - 3, y - 5, 15, r.BLACK);
}
console.log(chart.FinishCells["red"].row);

function drawTokens() {
  for (const player of players) {
    const homeX = board.x + player.homeCol * cellSize;
    const homeY = board.y + player.homeRow * cellSize;

    for (let i = 0; i < player.tokens.length; i++) {
      const token = player.tokens[i];

      if (token.status === "home") {
        const [offsetX, offsetY] = homePositions[i];

        drawHomeToken(homeX + offsetX, homeY + offsetY, player.color, token.id);
      } else if (token.stepsMoved >= 0) {
        const cell = getTokenPosition(player, token);
        if (token.status === "active") {
          const x = chart.getCellCenter(cell.row, cell.col).x;
          const y = chart.getCellCenter(cell.row, cell.col).y;
          drawBoardToken(x, y, player.color, token.id);
        } else {
          const x = chart.getCellCenter(
            chart.FinishCells[player.id].row,
            chart.FinishCells[player.id].col,
          ).x;
          const y = chart.getCellCenter(
            chart.FinishCells[player.id].row,
            chart.FinishCells[player.id].col,
          ).y;
          drawFinishedToken(x, y, player.color, token.id);
        }
      }
    }
  }
}

module.exports = {
  drawTokens,
  moveTokenOut,
  players,
};
