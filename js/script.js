// Menu responsivo para telas menores.
const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");

menuButton.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// Fecha o menu depois que o usuário escolhe uma seção.
document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});

// Validação e simulação do envio do formulário.
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !email || !mensagem) {
        formMessage.textContent = "Preencha todos os campos.";
        return;
    }

    // Verifica um formato básico de e-mail.
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailValido) {
        formMessage.textContent = "Digite um e-mail válido.";
        return;
    }

    formMessage.textContent = "Mensagem enviada com sucesso!";
    formMessage.style.color = "#2e7d32";

    // Simulação: limpa os campos sem enviar dados para um servidor.
    form.reset();
});
