const theme = document.getElementById("dark");
const playerscore = document.getElementById("player-score");
const computerscore = document.getElementById("computer-score");
const restart = document.getElementById("restart");
const round = document.getElementById("round");
const resultText = document.getElementById("result");
const resultMessage = document.getElementById("result-message");
const choices = document.querySelectorAll(".choice");
const roundsPlayed = document.getElementById("rounds-played");
const empty = document.querySelector(".empty");
const playerChoice = document.getElementById("player-choice");
const computerChoice = document.getElementById("computer-choice");
const historyArea = document.getElementById("history");

theme.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        theme.classList.replace("bi-sun", "bi-moon");
    } else {
        theme.classList.replace("bi-moon", "bi-sun");
    }
});

let playerScore = 0;
let computerScore = 0;
let gameHistory = [];
let roundNo = 1;

const icons = {
    Rock: "✊",
    Paper: "🖐️",
    Scissors: "✌️"
}

const options = ["Rock", "Paper", "Scissors"];

function computerMove() {
    let random = Math.floor(Math.random() * options.length);

    return options[random];
}

function playerMove(selectedMove) {
    let computer = computerMove();

    playerChoice.textContent = `${icons[selectedMove]}`;
    computerChoice.textContent = `${icons[computer]}`;

    let outcome = "";

    if (selectedMove === computer) {
        outcome = "draw";
    }

    else if ((selectedMove === "Rock" && computer === "Scissors") ||
        (selectedMove === "Paper" && computer === "Rock") ||
        (selectedMove === "Scissors" && computer === "Paper")
    ) {
        outcome = "win";
    }
    else {
        outcome = "lose";
    }

    if (outcome === "win") {
        playerScore++
        playerscore.textContent = playerScore;
        resultText.textContent = "You Win 🎉";
        resultMessage.textContent = `${selectedMove} beats ${computer}. Great Move!`;
    }
    else if (outcome === "lose") {
        computerScore++
        computerscore.textContent = computerScore;
        resultText.textContent = "You Lose 🥲";
        resultMessage.textContent = `${computer} beats ${selectedMove}. Try again!`;
    }
    else {
        resultText.textContent = "Draw !";
        resultMessage.textContent = "Both selected the same move. Try again !";
    }

    history(selectedMove, computer, outcome);

    roundNo++;
    round.textContent = roundNo;
}

function history(player, computer, outcome) {
    if (empty) {
        empty.remove();
    }

    const historyItem = document.createElement("div");

    historyItem.className = "history-item";

    let newText = "";

    if (outcome === "win") {
        newText = "You Win";
    }
    else if (outcome === "lose") {
        newText = "You Lost";
    }
    else {
        newText = "Draw";
    }

    historyItem.innerHTML = `
    <span class="round-number">
        Round ${roundNo}: ${icons[player]} vs ${icons[computer]}
    </span>
    <span class="round-result ${outcome}">
        ${newText}
    </span>
    `;

    historyArea.appendChild(historyItem);

    gameHistory.push(outcome);

    roundsPlayed.textContent = `${gameHistory.length}`;
}

choices.forEach((btn) => {
    btn.addEventListener("click", () => {
        let selectedChoice = btn.dataset.choice;

        playerMove(selectedChoice);
    });
});

function resartGame() {
    playerScore = 0;
    computerScore = 0;
    gameHistory = [];
    roundNo = 1;

    resultText.textContent = "Choose your move!"
    resultMessage.textContent = "Rock beats scissors, Paper beats rock, Scissors beats paper.";

    computerChoice.textContent = "❔";
    playerChoice.textContent = "❔";

    computerscore.textContent = 0;
    playerscore.textContent = 0;

    historyArea.innerHTML = `
        <p class="empty">Your match history will appear here.</p>
    `;

    roundsPlayed.textContent = 0;
    round.textContent = roundNo;
}

restart.addEventListener("click", resartGame);