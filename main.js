const r = require("raylib");
const d = require("./dice");
const c = require("./chart");
const t = require("./tokens");
const g = require("./game");

const screen = {
  width: 800,
  height: 600,
};

const setup = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Classic Ludo Game");
  r.SetTargetFPS(60);

  const game = g.game;
  return { game }
};

const draw = function (w) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  c.drawHomeLanes();
  c.drawGrid();
  c.drawHomes();
  c.drawStarCells();
  c.drawCentre();

  d.drawDice();
  t.drawTokens();

  r.DrawText("LUDO", 310, 15, 25, r.BLACK);
  drawGameStats(w);
  r.EndDrawing();
};

const update = function (w) {
  d.updateDice(w.game);
  const diceValue = d.getDiceValue();

  if (r.IsKeyPressed(r.KEY_SPACE) && w.game.status === "rolling") {
    w.game = g.startSelection();
  }

  if (w.game.status === "select token") {
    const currentPlayer = t.players[w.game.currentPlayerIndex];
    const routeLength = c.getPlayerRoute(currentPlayer.id).length;

    const canMove = currentPlayer.tokens.some(token => {
      if (token.status === "home") return diceValue === 6;
      if (token.status === "active") return token.stepsMoved + diceValue < routeLength;
      return false;
    });

    if (!canMove) {
      w.game = g.nextTurn(diceValue);
      return;
    }

    const char = r.GetCharPressed();
    if (char >= 49 && char <= 52) {
      const tokenIndex = char - 49;
      const moved = t.moveTokenOut(w.game.currentPlayerIndex, tokenIndex, diceValue);

      if (moved) {
        w.game = g.nextTurn(diceValue);
      }
    }
  }
};


const loop = function (w) {
  while (!r.WindowShouldClose()) {
    update(w);
    draw(w);
  }
};

const end = function () {
  r.CloseWindow();
};

const main = function () {
  const w = setup();
  loop(w);
  end();
};

main();
function drawGameStats(w) {
  r.DrawText(`Player : ${t.players[w.game.currentPlayerIndex].id.toUpperCase()}`, 520, 20, 25, t.players[w.game.currentPlayerIndex].color);
}

