const tokens = require("./tokens");
const game = {
    currentPlayerIndex: 0,
    status: "rolling",
}
const update = () => {
    game.currentPlayerIndex = (game.currentPlayerIndex + 1) % 4;
    return game
}

module.exports = {
    game,
    update
}