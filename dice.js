const r = require("raylib");

const pipPositions = {
  1: [[50, 50]],
  2: [
    [25, 25],
    [75, 75],
  ],
  3: [
    [25, 25],
    [50, 50],
    [75, 75],
  ],
  4: [
    [25, 25],
    [75, 25],
    [25, 75],
    [75, 75],
  ],
  5: [
    [25, 25],
    [75, 25],
    [50, 50],
    [25, 75],
    [75, 75],
  ],
  6: [
    [25, 25],
    [75, 25],
    [25, 50],
    [75, 50],
    [25, 75],
    [75, 75],
  ],
};

const dice = {
  x: 675,
  y: 250,
  size: 100,
};

let diceValue = 1;

function drawDice(colour) {
  r.DrawRectangle(dice.x, dice.y, dice.size, dice.size, colour)
  r.DrawRectangleLines(dice.x, dice.y, dice.size, dice.size, r.BLACK);

  for (const position of pipPositions[diceValue]) {
    r.DrawCircle(dice.x + position[0], dice.y + position[1], 10, r.BLACK);
  }
}

function updateDice(game, roll) {
  if (r.IsKeyPressed(r.KEY_SPACE) && game.status === "rolling") {
    r.PlaySound(roll);
    diceValue = Math.floor(Math.random() * 6) + 1;
    return diceValue;
  }
}

function getDiceValue() {
  return diceValue;
}

module.exports = {
  drawDice,
  updateDice,
  getDiceValue,
};
