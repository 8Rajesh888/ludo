const { players } = require("./tokens")
const game = {
    currentPlayerIndex: 0,
    status: "rolling",
    gameOver: false,
    message: "Player Red's turn",
};

const startSelection = () => {
    game.status = "select token";
    game.message = `${players[game.currentPlayerIndex].id} select a token`;
    return game;
};

const nextTurn = (diceValue) => {
    if (diceValue !== 6) {
        game.currentPlayerIndex = (game.currentPlayerIndex + 1) % 4;
        game.message = `Player ${players[game.currentPlayerIndex].id}'s turn`;
    } else {
        game.message = `Player ${players[game.currentPlayerIndex].id} rolled a 6!\n Roll again.`;
    }
    game.status = "rolling";
    return game;
};

module.exports = {
    game,
    startSelection,
    nextTurn,
};
