// js/sticky-focus.js

document.addEventListener('DOMContentLoaded', () => {
    const allCards = document.querySelectorAll('.sticky-card-v3');
    const cardTriggers = document.querySelectorAll('.card-trigger');

    const observerOptions = {
        root: null,
        // Este rootMargin cria uma "linha de ativação" que fica 20% abaixo do topo da tela.
        rootMargin: '-20% 0px -80% 0px',
        threshold: 0
    };

    const handleFocus = (entries) => {
        entries.forEach(entry => {
            const targetId = entry.target.dataset.target;
            const targetCard = document.querySelector(targetId);

            if (entry.isIntersecting) {
                // Remove o foco de todos os outros cards
                allCards.forEach(card => card.classList.remove('is-in-focus'));
                // Adiciona o foco no card alvo
                if(targetCard) {
                    targetCard.classList.add('is-in-focus');
                }
            }
        });
    };

    const focusObserver = new IntersectionObserver(handleFocus, observerOptions);

    cardTriggers.forEach(trigger => {
        focusObserver.observe(trigger);
    });
});