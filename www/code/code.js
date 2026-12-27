const attempts = document.getElementById("attempts");
const restart = document.getElementById("restart");
const digits = document.querySelectorAll(".digit");
const secretBoxes = document.querySelectorAll(".secret-box");
const submit = document.getElementById("submit");
const message = document.getElementById("message");
const history = document.getElementById("history");
const result = document.getElementById("result");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const theme = document.getElementById("dark");

theme.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        theme.classList.replace("bi-sun", "bi-moon");
    } else {
        theme.classList.replace("bi-moon", "bi-sun");
    }
});

let secretCode = [];
let attemptsLeft = 8;
let gameover = false;

function generateCode() {
    let numbers = [];

    while (numbers.length < 4) {
        let random = Math.floor(Math.random() * 10)

        if (!numbers.includes(random)) {
            numbers.push(random);
        }
    }
    // console.log(numbers);
    return numbers;
}

function startGame() {
    secretCode = generateCode();

    attemptsLeft = 8;
    gameover = false;

    attempts.textContent = attemptsLeft;

    digits.forEach(input => {
        input.value = "";
        input.disabled = false;
    });

    secretBoxes.forEach(box => {
        box.textContent = "?"
    });

    history.innerHTML = `
    <p class="empty">Your guess will appear here.</p>`;

    message.textContent = "Enter four different digits.";

    result.classList.add("hidden");

    submit.disabled = false;
    digits[0].focus();
}

digits.forEach((input, index) => {
    input.addEventListener("input", () => {
        input.value = input.value.replace(/[^0-9]/g, "").slice(0, 1);

        if (input.value && index < digits.length - 1) {
            digits[index + 1].focus();
        }
    });

    input.addEventListener("keydown", (event) => {
        if (event.key === "Backspace" && !input.value && index > 0) {
            digits[index - 1].focus();
        }

        if (event.key === "Enter") {
            checkGuess();
        }
    });
});

function checkGuess() {
    if (gameover) return;

    let guess = Array.from(digits).map(input => input.value);

    if (guess.some(digit => digit === "")) {
        message.textContent = "Please Enter all four digits."
        return;
    };

    if (new Set(guess).size !== 4) {
        message.textContent = "Enter four different digits.";
        return;
    }

    guess = guess.map(Number);

    attemptsLeft--;
    attempts.textContent = attemptsLeft;

    let correct = 0;
    let wrong = 0;

    guess.forEach((digit, index) => {
        if (digit === secretCode[index]) {
            correct++;

            secretBoxes[index].textContent = digit;
        }

        else if (secretCode.includes(digit)) {
            wrong++;
        }
    });

    const empty = history.querySelector(".empty");

    if (empty) {
        empty.remove();
    }

    const historyItem = document.createElement("div");
    historyItem.className = "history-item";

    historyItem.innerHTML = `
    <span class="guess-number">${guess.join("")}</span>
    <div class="guess-feedback">
        <span>${correct} Exact</span>
        <span>· ${wrong} Misplaced</span>
    </div>
    `;

    history.appendChild(historyItem);

    if (correct === 4) {
        endGame(true);
        return;
    }

    if (attemptsLeft === 0) {
        endGame(false);
        return;
    }

    message.textContent = `${correct} Exact · ${wrong} Misplaced.`;

    digits.forEach((input) => {
        input.value = "";
    });

    digits[0].focus();
}

function endGame(won) {
    gameover = true;
    submit.disabled = true;

    digits.forEach((input) => {
        input.disabled = true;
    });

    secretBoxes.forEach((box, index) =>{
        box.textContent = secretCode[index];
    });

    result.classList.remove("hidden");

    if(won){
        resultTitle.textContent = "Congratulations!";
        resultMessage.textContent = `You cracked the code in ${8 - attemptsLeft} attempts!`;
    }
    else{
        resultTitle.textContent = "Game Over!";
        resultMessage.textContent = `The secret code was ${secretCode.join("")}. Better luck next Time!`;
    }
}

submit.addEventListener("click", checkGuess);
restart.addEventListener("click", startGame);

startGame();