const game = {
    currentPlayerIndex: 0,
    status: "rolling",
    gameOver: false,
};

const startSelection = () => {
    game.status = "select token";
    return game;
};

const nextTurn = (diceValue) => {
    if (diceValue !== 6) {
        game.currentPlayerIndex = (game.currentPlayerIndex + 1) % 4;
    }
    game.status = "rolling";
    return game;
};

module.exports = {
    game,
    startSelection,
    nextTurn,
};
