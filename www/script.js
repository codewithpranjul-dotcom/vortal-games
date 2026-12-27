const explorebtn = document.getElementById("explore-games");
const gamesection = document.getElementById("games");

explorebtn.addEventListener("click", () => [
    gamesection.scrollIntoView({
        behavior: "smooth"
    })
]);

const theme = document.getElementById("dark");

theme.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        theme.classList.replace("bi-sun", "bi-moon");
    } else {
        theme.classList.replace("bi-moon", "bi-sun");
    }
})