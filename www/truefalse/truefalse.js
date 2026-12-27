const setup = document.getElementById("setup-screen");
const game = document.getElementById("game");
const result = document.getElementById("result");
const startbtn = document.getElementById("start-game");
const fact = document.getElementById("fact");
const fiction = document.getElementById("fiction");
const backbtn = document.getElementById("back-games");
const playagain = document.getElementById("play-again");
const nextbtn = document.getElementById("next");
const question = document.getElementById("question");
const queno = document.getElementById("que-no");
const quecount = document.getElementById("question-count");
const category = document.getElementById("game-category");
const score = document.getElementById("score");
const progressbar = document.getElementById("progress");
const finalscore = document.getElementById("final-score");
const percentage = document.getElementById("percentage");
const finalprogress = document.getElementById("final-progress");
const correct = document.getElementById("correct-count");
const incorrect = document.getElementById("incorrect-count");

const theme = document.getElementById("dark");

theme.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        theme.classList.replace("bi-sun", "bi-moon");
    } else {
        theme.classList.replace("bi-moon", "bi-sun");
    }
});

// Game Management Starts

const difficultybtn = document.querySelectorAll(".levels");
const questionbtn = document.querySelectorAll(".que");

let selectedDifficulty = "easy";
let selectedAmount = 10;

let answered = false;
let currentque = 0;
let questions = [];
let scored = 0;

difficultybtn.forEach((button) => {
    button.addEventListener("click", () => {
        difficultybtn.forEach((btn) => {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        selectedDifficulty = button.dataset.level;
    })
});

difficultybtn[0].classList.add("active");

questionbtn.forEach((button) => {
    button.addEventListener("click", () => {
        questionbtn.forEach((btn) => {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        selectedAmount = Number(button.dataset.count);
    })
});

questionbtn[0].classList.add("active");

function decodehtml(text) {
    const textarea = document.createElement("textarea");
    textarea.innerHTML = text;
    return textarea.value;
}

async function startGame() {
    const selectedcategory = document.getElementById("category").value;

    const url = `https://opentdb.com/api.php?amount=${selectedAmount}&category=${selectedcategory}&difficulty=${selectedDifficulty}&type=boolean`;
    startbtn.disabled = true;
    startbtn.textContent = "Loading...";

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Unable to connect to the server.")
        }
        const data = await response.json();

        if (data.response_code !== 0) {
            if (data.response_code === 1) {
                throw new Error("Not enough questions available. Try another difficulty or category.");
            }
            throw new Error("Unable to get qustions. Please try again.");
        }
        questions = data.results;
        answered = false;
        currentque = 0;
        scored = 0;

        score.textContent = scored;
        category.textContent = document.getElementById("category").selectedOptions[0].textContent;
        setup.style.display = "none";
        result.style.display = "none";
        game.style.display = "block";
        showquestions();

    }
    catch (error) {
        alert(error.message);
    }
    finally {
        startbtn.disabled = false;
        startbtn.textContent = "Start Game →";
    }
}

function showquestions() {
    const current = questions[currentque];
    question.textContent = decodehtml(current.question);

    queno.textContent = String(currentque + 1).padStart(2, "0");
    quecount.textContent = `${String(currentque + 1).padStart(2, "0")}/${questions.length}`
    progressbar.max = questions.length;
    progressbar.value = currentque + 1;

    fact.disabled = false;
    fiction.disabled = false;

    fact.classList.remove("correct", "wrong");
    fiction.classList.remove("correct", "wrong");

    nextbtn.style.display = "none";

    nextbtn.textContent = currentque === questions.length - 1 ? "See Results →" : "Next Questions →";

    answered = false;
    feedback.textContent = "";
    feedback.className = "";
}

function checkAnswer(selectedAnswer) {
    if (answered) return

    answered = true;

    const correctanswer = questions[currentque].correct_answer === "True";
    const isCorrect = selectedAnswer === correctanswer;

    if (isCorrect) {
        scored++
        score.textContent = scored;
        feedback.textContent = "Correct ! Well done.";
        feedback.className = "correct";
    }
    else {
        feedback.textContent = "Incorrect ! Try the next question.";
        feedback.className = "wrong";
    }

    fact.disabled = true;
    fiction.disabled = true;

    nextbtn.style.display = "block";
}

function nextQuestion() {
    if (!answered) return;

    currentque++

    if (currentque < questions.length) {
        showquestions();
    }
    else {
        showResult();
    }
}

function showResult() {
    game.style.display = "none";
    result.style.display = "flex";

    const totalque = questions.length;
    const incorrectanswers = totalque - scored;

    const finalPercentage = Math.round((scored / totalque) * 100);

    finalscore.textContent = `${scored}/${totalque}`;
    percentage.textContent = `${finalPercentage}%`;
    finalprogress.max = 100;
    finalprogress.value = finalPercentage;

    incorrect.textContent = `${incorrectanswers}`;
    correct.textContent = scored;

}

function restartgame() {
    game.style.display = "none";
    result.style.display = "none";
    setup.style.display = "block";

    currentque = 0;
    scored = 0;

    score.textContent = "0";

    progressbar.value = 0;
    finalprogress.value = 0;
}

startbtn.addEventListener("click", startGame);

fact.addEventListener("click", () => {
    checkAnswer(true);
});
fiction.addEventListener("click", () => {
    checkAnswer(false);
});

playagain.addEventListener("click", restartgame);
nextbtn.addEventListener("click", nextQuestion);

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
        nextbtn.click();
    }
})

backbtn.addEventListener("click", () => {
    window.location.href = "../index.html";
});

game.style.display = "none";
result.style.display = "none";
nextbtn.style.display = "block";