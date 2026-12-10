// Run on every page
function loadTheme() {
    const theme = localStorage.getItem("theme");

    document.body.classList.remove("light-mode", "dark-mode");

    if (theme === "dark") {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.add("light-mode");
    }
}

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