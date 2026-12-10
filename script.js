// ========== MENU MOBILE ==========
const menuMobileBtn = document.getElementById('menuMobileBtn');
const menu = document.querySelector('.menu');

menuMobileBtn.addEventListener('click', () => {
    menu.classList.toggle('aberto');
});

// Fechar menu ao clicar em um link
const menuLinks = menu.querySelectorAll('a');
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('aberto');
    });
});

// ========== FORMULÁRIO DE CONTATO ==========
const formContato = document.getElementById('formContato');

formContato.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    alert(`Olá, ${nome}! Sua mensagem foi enviada com sucesso ✅`);
    
    formContato.reset();
});

// ========== ANIMAÇÃO AO ROLAR A PÁGINA ==========
const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Aplicar animação nos cards
document.querySelectorAll('.servico-card, .projeto-card, .depoimento-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observador.observe(card);
});
