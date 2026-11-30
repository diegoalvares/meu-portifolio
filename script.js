
// ===============================
// MENU MOBILE
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
    const menuAberto = menu.classList.toggle("ativo");

    menuToggle.setAttribute("aria-expanded", menuAberto);

    menuToggle.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );

    menuToggle.textContent = menuAberto ? "✕" : "☰";
});

// ===============================
// FECHAR MENU AO CLICAR EM UM LINK
// ===============================

const linksMenu = document.querySelectorAll("#menu a");

linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
        menu.classList.remove("ativo");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");

        menuToggle.textContent = "☰";
    });
});

// ===============================
// ANO AUTOMÁTICO
// ===============================

const anoAtual = document.getElementById("ano");

anoAtual.textContent = new Date().getFullYear();
