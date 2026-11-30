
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


// ===============================
// FORMULÁRIO DE CONTATO
// ===============================

const formulario = document.getElementById("formulario-contato");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const projeto = document.getElementById("tipo-projeto").value;
    const mensagem = document.getElementById("mensagem").value.trim();

    const telefone = "5581979122333"; // Substitua pelo seu número de telefone com o código do país e DDD

    const texto = `
Olá, Diego! Gostaria de solicitar um orçamento.

Nome: ${nome}
E-mail: ${email}
Serviço: ${projeto}

Sobre meu projeto:
${mensagem}
    `;

    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");
});
