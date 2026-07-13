document.addEventListener("DOMContentLoaded", () => {
  initCpfMask();
  initFormValidation();
  initVoteButton();
  initSmoothScroll();
});

/**
 * 1. Máscara para o input de CPF (Formata enquanto o usuário digita: 000.000.000-00)
 */
function initCpfMask() {
  const cpfInput = document.getElementById("cpf-field");
  if (!cpfInput) return;

  cpfInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, ""); // Remove tudo o que não for número

    // Aplica a estilização progressivamente
    if (value.length > 3) value = value.replace(/^(\d{3})(\d)/, "$1.$2");
    if (value.length > 6) value = value.replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3");
    if (value.length > 9) value = value.replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d)/, "$1.$2.$3-$4");

    // Limita o tamanho máximo ao padrão de CPF
    e.target.value = value.substring(0, 14);
  });
}

/**
 * 2. Validação do formulário de CPF ao clicar em Confirmar
 */
function initFormValidation() {
  const confirmBtn = document.querySelector(".btn-confirm");
  const cpfInput = document.getElementById("cpf-field");

  if (!confirmBtn || !cpfInput) return;

  confirmBtn.addEventListener("click", () => {
    const cpfLimpo = cpfInput.value.replace(/\D/g, "");

    if (cpfLimpo.length !== 11) {
      alert("Por favor, insira um CPF válido com 11 dígitos.");
      cpfInput.style.borderColor = "#ff3333";
      cpfInput.focus();
    } else {
      cpfInput.style.borderColor = "var(--purple-light)";
      alert(`Obrigado! Seu CPF (${cpfInput.value}) foi registrado com sucesso. Avançando para a abertura de conta...`);
      // Aqui você integraria o envio dos dados para uma API/Backend
    }
  });
}

/**
 * 3. Ação do Botão "Votar Agora" da Arena
 */
function initVoteButton() {
  const voteBtn = document.querySelector(".hero-text .btn-nubank");
  if (!voteBtn) return;

  voteBtn.addEventListener("click", (e) => {
    e.preventDefault();
    
    // Simulação rápida de um voto computado
    voteBtn.textContent = "✓ Voto Computado!";
    voteBtn.style.backgroundColor = "var(--purple-light)";
    voteBtn.style.pointerEvents = "none"; // Desabilita novos cliques
    
    alert("Seu voto para a Arena foi registrado! Em breve você verá seu nome no painel principal.");
  });
}

/**
 * 4. Rolagem suave ao clicar nos links internos do Menu
 */
function initSmoothScroll() {
  const linksMenu = document.querySelectorAll('header nav a, footer a[href^="#"]');

  linksMenu.forEach(link => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      
      // Se for apenas "#", ignora para evitar quebras
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Calcula a posição descontando a altura do Header Fixo (64px)
        const headerOffset = 64;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });
}