
document.addEventListener("mouseover", (event) => {
  const el = event.target;

  if (
    el.matches("h1, h2, h3, h4, h5, h6, p, a, button, span, div, li, ul, ol, table, tr, td, th, img, input, textarea, select, label, form, section, article, nav, footer, header")
  ) {
    console.log("Hovered:", el.textContent);
  }
});


function toggleMenu() {
    const nav = document.getElementById("mobile-nav");

    if (nav.classList.contains("show")) {
        nav.classList.remove("show");
    } else {
        nav.classList.add("show");
    }
}