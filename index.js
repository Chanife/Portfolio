
if (!sessionStorage.getItem("cookieShown")) {

    confirm("Deze website gebruikt cookies. Klik op OK om het te accepteren.");

    sessionStorage.setItem("cookieShown", "true");
}

const hour = new Date().getHours();

let text;

if (hour >= 5 && hour < 12) {
    text = "Good morning!";
}
else if (hour >= 12 && hour < 18) {
    text = "Good afternoon!";
}
else if (hour >= 18 && hour < 22) {
    text = "Good evening!";
}
else {
    text = "Good night!";
}

document.getElementById("greeting").textContent = text;


window.addEventListener("DOMContentLoaded", () => {
    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.add("light-mode");
    }
});

function darklightFunction() {
    if (document.body.classList.contains("dark-mode")) {
        document.body.classList.remove("dark-mode");
        document.body.classList.add("light-mode");

        localStorage.setItem("theme", "light");
        console.log("Light mode toggled");
    } else {
        document.body.classList.remove("light-mode");
        document.body.classList.add("dark-mode");

        localStorage.setItem("theme", "dark");
        console.log("Dark mode toggled");
    }
}

let friday = new Date("2026-12-11");

setInterval(function() {

    let now = new Date();
    let timeLeft = new Date("2026-12-21") - now;    

        if (timeLeft <= 0) {
        document.getElementById("countdownText").textContent =
            "Project deadline has passed!";
        return;
    }

    let days = Math.floor(timeLeft / 86400000);
    let hours = Math.floor(timeLeft / 3600000) % 24;
    let minutes = Math.floor(timeLeft / 60000) % 60;
    let seconds = Math.floor(timeLeft / 1000) % 60;

    document.getElementById("countdownText").textContent =
        days + "d " +
        hours + "h " +
        minutes + "m " +
        seconds + "s";

    
}, 1000);

