const theme = document.getElementById("dark");
const modeScreen = document.getElementById("mode-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");
const cells = document.querySelectorAll(".cell");
const restart = document.getElementById("restart");
const start = document.getElementById("start-game");
const playagain = document.getElementById("play-again");
const resultMode = document.getElementById("result-mode");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const turnSymbol = document.getElementById("turn-symbol");
const turnText = document.getElementById("turn-text");
const changeMode = document.getElementById("change-mode");
const modeLabel = document.getElementById("mode-label");
const modeCard = document.querySelectorAll(".mode-card");

theme.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        theme.classList.replace("bi-sun", "bi-moon");
    } else {
        theme.classList.replace("bi-moon", "bi-sun");
    }
});

let selectedMode = "two";
let computerTimer = null;
let computerThinking = false;
let gameOver = false;
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

modeCard.forEach((card) => {
    card.addEventListener("click", () => {
        modeCard.forEach((item) => {
            item.classList.remove("active");
        });

        card.classList.add("active");

        selectedMode = card.dataset.mode;
    })
});

start.addEventListener("click", () => {
    modeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    modeLabel.textContent = selectedMode === "two" ? "Two Player Mode" : "Play Against Computer";
    resetGame();
});

cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        const index = Number(cell.dataset.index);

        if (gameOver || board[index] !== "" || computerThinking) {
            return;
        }

        if (currentPlayer === "O" && selectedMode === "computer") {
            return;
        }

        makeMove(index);

        if (gameOver) return;

        if (selectedMode === "computer") {
            computerThinking = true;
            currentPlayer = "O";
            updateTurn();
            computerTimer = setTimeout(computerMove, 500)
        }
        else {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            updateTurn();
        }
    });
});

function makeMove(index) {
    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;
    cells[index].disabled = true;
    checkWinner();
}

function computerMove() {
    computerThinking = false;

    if (gameOver) return;

    const emptyCells = board.map((value, index) => value === "" ? index : null).filter(index => index !== null);

    if (emptyCells.length === 0) return;

    const randomIndex = Math.floor(Math.random() * emptyCells.length);

    const computerChoice = emptyCells[randomIndex];

    currentPlayer = "O";

    makeMove(computerChoice);

    if (!gameOver) {
        currentPlayer = "X";
        updateTurn();
    }
}

function checkWinner() {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
            gameOver = true;

            combination.forEach((index) => {
                cells[index].classList.add("winner");
            });

            showResult(board[a]);
            return;
        }
    }
    if (!board.includes("")) {
        gameOver = true;
        showResult("draw");
    }
}

function updateTurn() {
    turnSymbol.textContent = currentPlayer;

    if (selectedMode === "computer") {
        turnText.textContent = currentPlayer === "X" ? "Your Turn" : "Computer's turn";
    }
    else {
        turnText.textContent = `Player ${currentPlayer}'s Turn`;
    }
}

function showResult(winner) {
    setTimeout(() => {
        gameScreen.classList.add("hidden");
        resultScreen.classList.remove("hidden");

        if (winner === "draw") {
            resultTitle.textContent = "It's a Draw!";
            resultMessage.textContent = "Great game! Nobody won this round!";
        }
        else if (winner === "X" && selectedMode === "computer") {
            resultTitle.textContent = "You Won!";
            resultMessage.textContent = "You defeated the computer!";
        }
        else if (winner === "O" && selectedMode === "computer") {
            resultTitle.textContent = "Computer wins!";
            resultMessage.textContent = "Better luck next Time!";
        }
        else {
            resultTitle.textContent = `Player ${winner} Wins!`;
            resultMessage.textContent = "Congratulations on your victory!";
        }
    }, 600);
}

function resetGame() {
    clearTimeout(computerTimer);
    computerThinking = false;
    gameOver = false;
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";

    cells.forEach((cell) => {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("winner");
    });
    updateTurn();
}

restart.addEventListener("click", () => {
    resetGame();
});

playagain.addEventListener("click", () => {
    resultScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    resetGame();
});

function goToModes() {
    clearTimeout(computerTimer);
    gameScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    modeScreen.classList.remove("hidden");
    resetGame();
}

changeMode.addEventListener("click", goToModes);
resultMode.addEventListener("click", goToModes);