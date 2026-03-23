document.addEventListener('DOMContentLoaded', () => {
    // --- 1. SELETORES DE ELEMENTOS ---
    const formContato = document.getElementById('form-contato');

    // --- 2. VALIDAÇÃO E SIMULAÇÃO DE ENVIO ---
    if (formContato) {
        formContato.addEventListener('submit', (event) => {
            event.preventDefault(); // Impede o recarregamento da página

            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            // Regex para validação de e-mail
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (nome === "" || email === "" || mensagem === "") {
                alert("⚠️ Por favor, preencha todos os campos antes de enviar.");
                return;
            }

            if (!emailRegex.test(email)) {
                alert("📧 Por favor, insira um e-mail válido (ex: usuario@dominio.com).");
                return;
            }

            // Simulação de Sucesso
            console.log("Enviando dados:", { nome, email, mensagem });

            // Mensagem de confirmação (Requisito: Alerta/Elemento Visual)
            alert("✅ Mensagem enviada com sucesso! Entraremos em contato em breve.");

            // Limpeza dos campos (Requisito: Simulação)
            formContato.reset();
        });
    }

    // --- 4. INTERAÇÕES SIMPLES (MENU DINÂMICO/SCROLL) ---
    // Adiciona uma classe ao header quando o usuário rola a página
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = "0.5rem 0";
            header.style.backgroundColor = "rgba(15, 23, 42, 0.95)";
        } else {
            header.style.padding = "0.8rem 0";
            header.style.backgroundColor = "var(--cor-primaria)";
        }
    });
});