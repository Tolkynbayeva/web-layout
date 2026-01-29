function openPlayerConfig(e) {
  editedPlayer = +e.target.dataset.playerid;
  playerConfigEl.style.display = "block";
  backdropEl.style.display = "block";
}

function closePlayerConfig() {
  playerConfigEl.style.display = "none";
  backdropEl.style.display = "none";
  formEl.firstElementChild.classList.remove("error");
  errorsOutputEl.textContent = "";
  formEl.firstElementChild.lastElementChild.value = "";
}

function savePlayerConfig(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const enteredPlayerName = formData.get("playername").trim();

  if (!enteredPlayerName) {
    e.target.firstElementChild.classList.add("error");
    errorsOutputEl.textContent = "Please enter a valid name!";
    return;
  }

  const updatePlayerDataEl = document.getElementById(
    `player-${editedPlayer}-data`,
  );
  updatePlayerDataEl.children[1].textContent = enteredPlayerName;

  players[editedPlayer - 1].name = enteredPlayerName;

  closePlayerConfig();
}
