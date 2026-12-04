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

const draw = function () {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  c.drawHomeLanes();
  c.drawGrid();
  c.drawHomes();
  c.drawCentre();

  d.drawDice();
  t.drawTokens();

  r.DrawText("LUDO", 310, 15, 25, r.BLACK);

  r.EndDrawing();
};

const update = function (w) {
  if (r.IsKeyPressed(r.KEY_SPACE)) {
    w.game = g.update();
    console.log(w.game);

  }

  const diceValue = d.updateDice();
  if (diceValue) {
    t.moveTokenOut(w.game.currentPlayerIndex, 3, diceValue);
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
