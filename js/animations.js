// js/animations.js

// Cria o "observador"
const observer = new IntersectionObserver(
    (entries) => {
        // Loop sobre todas as "entradas" (elementos que estamos observando)
        entries.forEach((entry) => {
            // Se o elemento ESTÁ visível na tela (isIntersecting)
            if (entry.isIntersecting) {
                entry.target.classList.add('visible'); // Adiciona a classe 'visible'
                observer.unobserve(entry.target); // Para de observar este elemento (otimização)
            }
        });
    },
    {
        threshold: 0.1, // A animação começa quando 10% do elemento está visível
    }
);

// Pega todos os elementos que devem ser animados
const elementsToReveal = document.querySelectorAll('.reveal-on-scroll');

// Diz ao observador para "vigiar" cada um desses elementos
elementsToReveal.forEach((element) => {
    observer.observe(element);
});


