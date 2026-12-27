const theme = document.getElementById("dark");
const setup = document.getElementById("setup-screen");
const game = document.getElementById("game");
const result = document.getElementById("result");
const startbtn = document.getElementById("start-game");
const inputAnswer = document.getElementById("mathans");
const submit = document.getElementById("submit");
const backbtn = document.getElementById("back-games");
const playagain = document.getElementById("play-again");
const nextbtn = document.getElementById("next");
const question = document.getElementById("question");
const queno = document.getElementById("que-no");
const quecount = document.getElementById("question-count");
const score = document.getElementById("score");
const progressbar = document.getElementById("progress");
const finalscore = document.getElementById("final-score");
const percentage = document.getElementById("percentage");
const finalprogress = document.getElementById("final-progress");
const correct = document.getElementById("correct-count");
const incorrect = document.getElementById("incorrect-count");
const timer = document.getElementById("time");
const feedback = document.getElementById("feedback");
let timeleft;
let timeinterval;

theme.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        theme.classList.replace("bi-sun", "bi-moon");
    } else {
        theme.classList.replace("bi-moon", "bi-sun");
    }
});

const difficultybtn = document.querySelectorAll(".levels");
const questionbtn = document.querySelectorAll(".que");
const timebtn = document.querySelectorAll(".time");

let selectedDifficulty = "easy";
let selectedAmount = 10;
let selectedtime = 10;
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

timebtn.forEach((button) => {
    button.addEventListener("click", () => {
        timebtn.forEach((btn) => {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        selectedtime = Number(button.dataset.time);
    })
});

timebtn[0].classList.add("active");

function generateQuestion() {
    let num1, num2, operator, answer;
    if (selectedDifficulty === "easy") {
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        operator = ["+", "-"][Math.floor(Math.random() * 2)];
    }
    else if (selectedDifficulty === "medium") {
        num1 = Math.floor(Math.random() * 40) + 10;
        num2 = Math.floor(Math.random() * 20) + 1;
        operator = ["+", "-", "*"][Math.floor(Math.random() * 3)];
    }
    else {
        num1 = Math.floor(Math.random() * 80) + 20;
        num2 = Math.floor(Math.random() * 20) + 2;
        operator = ["+", "-", "*", "/"][Math.floor(Math.random() * 4)];
    }

    if (operator === "+") {
        answer = num1 + num2;
    }
    else if (operator === "-") {
        answer = num1 - num2;
    }
    else if (operator === "*") {
        answer = num1 * num2;
    }
    else if (operator === "/") {
        answer = num1 / num2;
    }

    return {
        question: `${num1} ${operator} ${num2} = ?`,
        correct_answer: answer
    };
}

async function startGame() {
    questions = [];
    answered = false;
    currentque = 0;
    scored = 0;

    for (let i = 0; i < selectedAmount; i++) {
        questions.push(generateQuestion());
    }
    score.textContent = scored;
    setup.style.display = "none";
    result.style.display = "none";
    game.style.display = "flex";
    showquestions();
}

function showquestions() {
    const current = questions[currentque];

    question.textContent = current.question;
    queno.textContent = String(currentque + 1).padStart(2, "0");
    quecount.textContent = `${String(currentque + 1).padStart(2, "0")}/${questions.length}`

    progressbar.max = questions.length;
    progressbar.value = currentque + 1;

    inputAnswer.value = "";
    inputAnswer.disabled = false;
    submit.disabled = false;
    inputAnswer.focus();

    nextbtn.style.display = "none";

    nextbtn.textContent = currentque === questions.length - 1 ? "See Results →" : "Next Questions →";

    answered = false;
    feedback.textContent = "";
    feedback.className = "";
    startTimer();
}

function startTimer() {
    clearInterval(timeinterval);

    timeleft = selectedtime;

    timer.textContent = `${timeleft}`;
    timeinterval = setInterval(() => {
        timeleft--;

        timer.textContent = `${timeleft}`;

        if (timeleft <= 0) {
            clearInterval(timeinterval);
            if (answered) return;

            answered = true;

            inputAnswer.disabled = true;
            submit.disabled = true;

            feedback.textContent = `Time's Up ! Correct Answer: ${questions[currentque].correct_answer}`;

            feedback.className = "wrong";
            nextbtn.style.display = "block";
        }
    }, 1000);
}

function checkAnswer() {
    if (answered) return;

    const useranswer = inputAnswer.value.trim();

    if (useranswer === "") {
        feedback.textContent = "Please enter your answer first!";
        feedback.className = "wrong";
        inputAnswer.focus();
        return;
    }

    answered = true;
    clearInterval(timeinterval);

    const correctanswer = questions[currentque].correct_answer;

    if (Number(useranswer) === correctanswer) {
        scored++;
        score.textContent = scored;
        feedback.textContent = "Correct! Well done.";
        feedback.className = "correct";
    }
    else {
        feedback.textContent = `Incorrect! Correct answer is: ${correctanswer}.`;
        feedback.className = "wrong";
    }

    inputAnswer.disabled = true;
    submit.disabled = true;

    nextbtn.style.display = "block";
}

function nextQuestion() {
    if (!answered) return;
    clearInterval(timeinterval);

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
    clearInterval(timeinterval);
    game.style.display = "none";
    result.style.display = "none";
    setup.style.display = "flex";

    currentque = 0;
    scored = 0;

    score.textContent = "0";

    progressbar.value = 0;
    finalprogress.value = 0;
    timer.textContent = `${selectedtime}`
}

startbtn.addEventListener("click", startGame);

submit.addEventListener("click", checkAnswer);

inputAnswer.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        checkAnswer();
    }
});

document.addEventListener("keydown", (e) =>{
    if(e.key === "ArrowRight"){
        nextbtn.click();
    }
})

playagain.addEventListener("click", restartgame);
nextbtn.addEventListener("click", nextQuestion);

backbtn.addEventListener("click", () => {
    window.location.href = "../index.html";
});

game.style.display = "none";
result.style.display = "none";
nextbtn.style.display = "none";