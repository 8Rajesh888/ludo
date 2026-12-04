const r = require("raylib");
const d = require("./dice");
const c = require("./chart");
const t = require("./tokens");

const screen = {
  width: 800,
  height: 600,
};

const setup = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Classic Ludo Game");
  r.SetTargetFPS(60);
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

const update = function () {
  const diceValue = d.updateDice();
  if (diceValue) {
    t.moveTokenOut(0, 0, diceValue);
  }
};

const loop = function () {
  while (!r.WindowShouldClose()) {
    update();
    draw();
  }
};

const end = function () {
  r.CloseWindow();
};

const main = function () {
  setup();
  loop();
  end();
};

main();
