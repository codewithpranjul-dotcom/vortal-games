const theme = document.getElementById("dark");
const reactArea = document.querySelector(".react-area");
const restart = document.getElementById("restart");
const gameicon = document.getElementById("icon");
const gameText = document.getElementById("gameText");
const message = document.getElementById("message");
const attempts = document.getElementById("attempts");
const latest = document.getElementById("latest");
const best = document.getElementById("best");

theme.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        theme.classList.replace("bi-sun", "bi-moon");
    } else {
        theme.classList.replace("bi-moon", "bi-sun");
    }
});

let gameState = "idle";
let timer;
let startTime;
let bestTime = null;
let totalAttempts = 0;

function showState(state, heading, description, icon) {
    reactArea.classList.remove("waiting", "early", "ready", "result");

    if (state !== "idle") {
        reactArea.classList.add(state);
    }

    gameText.textContent = heading;
    message.textContent = description;
    gameicon.className = "bi " + icon;
}

function startGame() {
    gameState = "waiting";

    showState("waiting", "WAIT FOR GREEN..", "Stay focused ! Don't click early.", "bi-hourglass-split");

    let randomtime = Math.floor(Math.random() * 3000) + 2000;

    timer = setTimeout(() => {
        gameState = "ready";

        showState("ready", "CLICK NOW !", "Click as quickly as possible !", "bi-lightning-charge-fill");
        startTime = performance.now();
    }, randomtime);
}

function check() {
    if (gameState === "idle" || gameState === "finished") {
        return;
    }

    if (gameState === "waiting") {
        clearTimeout(timer);

        gameState = "finished";
        totalAttempts++;

        attempts.textContent = String(totalAttempts).padStart("2", 0);
        latest.textContent = "--";

        showState("early", "TOO EARLY!", "Wait for the green signal before clicking.", "bi-x-circle");
    }

    else if (gameState === "ready") {
        let endtime = performance.now();

        let reaction = Math.round(endtime - startTime);

        gameState = "finished";

        totalAttempts++;

        attempts.textContent = String(totalAttempts).padStart("2", 0);
        latest.textContent = reaction + "ms";

        if (bestTime === null || reaction < bestTime) {
            bestTime = reaction;
            best.textContent = reaction + "ms";
        }

        showState("result", reaction + "ms", "Great! That's your reaction time.", "bi-award");
    }
}

function restartGame() {
    clearTimeout(timer);

    gameState = "idle";

    bestTime = null;
    totalAttempts = 0;
    attempts.textContent = "00";
    best.textContent = "0 ms";
    latest.textContent = "0 ms";

    showState("idle", "READY TO TEST?", "Click here to start the reaction test !", "bi-play-circle");
}

reactArea.addEventListener("click", () => {
    if (gameState === "idle" || gameState === "finished") {
        startGame();
    }
    else {
        check();
    }
});

restart.addEventListener("click", restartGame);