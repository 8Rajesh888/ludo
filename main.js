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
  r.InitAudioDevice();
  const game = g.game;
  const kill = r.LoadSound("/Users/akuratirajesh/workspace/ludo_game/ludo/psssssssssss.wav");
  const roll = r.LoadSound("/Users/akuratirajesh/workspace/ludo_game/ludo/diceRolling.wav");
  return { game, kill, roll }
};

const draw = function (w) {
  r.BeginDrawing();
  r.ClearBackground(r.GRAY);

  c.drawHomeLanes();
  c.drawGrid();
  c.drawHomes();
  c.drawStarCells();
  c.drawCentre();

  d.drawDice(t.players[w.game.currentPlayerIndex].color);
  t.drawTokens();

  r.DrawText("LUDO", 310, 15, 25, r.BLACK);
  drawGameStats(w);
  r.EndDrawing();
};

const update = function (w) {
  d.updateDice(w.game, w.roll);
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
  r.DrawText(`RED: ${t.players[0].tokens.reduce((acc, t) => acc += t.status === "finished" ? 1 : 0, 0)}`, 520, 20, 25, t.players[0].color);
  r.DrawText(`GREEN: ${t.players[1].tokens.reduce((acc, t) => acc += t.status === "finished" ? 1 : 0, 0)}`, 520, 50, 25, t.players[1].color);
  r.DrawText(`BLUE: ${t.players[2].tokens.reduce((acc, t) => acc += t.status === "finished" ? 1 : 0, 0)}`, 520, 80, 25, t.players[2].color);
  r.DrawText(`YELLOW: ${t.players[3].tokens.reduce((acc, t) => acc += t.status === "finished" ? 1 : 0, 0)}`, 520, 110, 25, t.players[3].color);
}

