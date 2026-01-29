let editedPlayer = 0;
let activePlayer = 0;
let currRound = 1;
let gameIsOver = false;

const gameData = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
];

const players = [
  {
    name: "",
    symbol: "X",
  },
  {
    name: "",
    symbol: "O",
  },
];
const playerConfigEl = document.getElementById("config-overlay");
const backdropEl = document.getElementById("backdrop");
const formEl = document.querySelector("form");
const editPlayer1BtnEl = document.getElementById("edit-player-1-btn");
const editPlayer2BtnEl = document.getElementById("edit-player-2-btn");
const cancelConfigBtn = document.getElementById("cancel-config-btn");
const errorsOutputEl = document.getElementById("config-errors");
const startNewGameBtn = document.getElementById("start-game-btn");
const activeGameEl = document.getElementById("active-game");
const gameFieldEls = document.querySelectorAll("#game-board li");
const activePlayerNameEl = document.getElementById("active-player-name");
const gameOverEl = document.getElementById("game-over");

editPlayer1BtnEl.addEventListener("click", openPlayerConfig);
editPlayer2BtnEl.addEventListener("click", openPlayerConfig);
cancelConfigBtn.addEventListener("click", closePlayerConfig);
backdropEl.addEventListener("click", closePlayerConfig);
formEl.addEventListener("submit", savePlayerConfig);
startNewGameBtn.addEventListener("click", startNewGame);

for (const gameFieldEl of gameFieldEls) {
  gameFieldEl.addEventListener("click", selectGameField);
}
