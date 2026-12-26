const botonMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu-principal");
const esIngles = document.documentElement.lang === "en";

botonMenu.addEventListener("click", function () {
    menu.classList.toggle("activo");

    if (menu.classList.contains("activo")) {
        botonMenu.textContent = "✕";
        botonMenu.setAttribute("aria-label", esIngles ? "Close menu" : "Cerrar menú");
    } else {
        botonMenu.textContent = "☰";
        botonMenu.setAttribute("aria-label", esIngles ? "Open menu" : "Abrir menú");
    }
});