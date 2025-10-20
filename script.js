let humanScore = 0;
let computerScore = 0;
let rounds = 0;

const resultDiv = document.getElementById("result");
const scoreDiv = document.getElementById("score");
const finalDiv = document.getElementById("final");
const restartBtn = document.getElementById("restart");
const choiceButtons = document.querySelectorAll(".choice");

function getComputerChoice() {
  const random = Math.random();
  if (random < 0.33) return "stein";
  else if (random < 0.66) return "papier";
  else return "schere";
}

function playRound(humanChoice, computerChoice) {
  rounds++;
  choiceButtons.forEach(btn => btn.classList.remove("glow-win", "glow-lose"));

  let resultText = "";

  if (humanChoice === computerChoice) {
    resultText = `🤝 Unentschieden! Beide wählten ${humanChoice}.`;
  } else if (
    (humanChoice === "stein" && computerChoice === "schere") ||
    (humanChoice === "papier" && computerChoice === "stein") ||
    (humanChoice === "schere" && computerChoice === "papier")
  ) {
    humanScore++;
    resultText = `🎉 Du gewinnst! ${humanChoice} schlägt ${computerChoice}.`;
    document.getElementById(humanChoice).classList.add("glow-win");
  } else {
    computerScore++;
    resultText = `😞 Du verlierst! ${computerChoice} schlägt ${humanChoice}.`;
    document.getElementById(humanChoice).classList.add("glow-lose");
  }

  resultDiv.textContent = resultText;
  scoreDiv.textContent = `Spielstand: Du ${humanScore} – ${computerScore} Computer (Runde ${rounds}/5)`;

  if (rounds === 5) {
    endGame();
  }
}

function endGame() {
  let finalText = "";
  if (humanScore > computerScore) {
    finalText = "🏆 Du gewinnst das Spiel!";
  } else if (computerScore > humanScore) {
    finalText = "💻 Der Computer gewinnt das Spiel!";
  } else {
    finalText = "🤝 Das Spiel endet unentschieden!";
  }

  finalDiv.textContent = finalText;
  choiceButtons.forEach(btn => btn.style.pointerEvents = "none");
  restartBtn.style.display = "inline-block";
}

function resetGame() {
  humanScore = 0;
  computerScore = 0;
  rounds = 0;
  resultDiv.textContent = "";
  scoreDiv.textContent = "";
  finalDiv.textContent = "";
  restartBtn.style.display = "none";
  choiceButtons.forEach(btn => {
    btn.classList.remove("glow-win", "glow-lose");
    btn.style.pointerEvents = "auto";
  });
}

choiceButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const humanChoice = btn.dataset.choice;
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  });
});

restartBtn.addEventListener("click", resetGame);