// Add particles to the background
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDelay = Math.random() * 6 + 's';
        particlesContainer.appendChild(particle);
    }
}

// Typing effect for quotes
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Apply typing effect to quotes
function applyTypingEffect() {
    const quotes = document.querySelectorAll('.quote');
    quotes.forEach((quote, index) => {
        const text = quote.textContent;
        setTimeout(() => {
            typeWriter(quote, text);
        }, index * 1000);
    });
}

// Heart click effect
function addHeartEffect() {
    document.addEventListener('click', function(e) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'absolute';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.fontSize = '2em';
        heart.style.pointerEvents = 'none';
        heart.style.animation = 'heartFloat 1s ease-out forwards';
        document.body.appendChild(heart);

        setTimeout(() => {
            document.body.removeChild(heart);
        }, 1000);
    });
}

// Heart float animation
const style = document.createElement('style');
style.textContent = `
@keyframes heartFloat {
    0% { transform: scale(0); opacity: 1; }
    100% { transform: scale(1) translateY(-50px); opacity: 0; }
}
`;
document.head.appendChild(style);

// Initialize effects
window.addEventListener('load', function() {
    createParticles();
    // applyTypingEffect(); // Moved to button click
    addHeartEffect();
    addSurpriseReveal();
});

// Function to reveal surprise on photo click
function addSurpriseReveal() {
    const surpriseBtn = document.querySelector('.surprise-btn');
    
    surpriseBtn.addEventListener('click', function() {
        document.querySelector('.congrats').style.display = 'block';
        document.querySelector('.quotes').style.display = 'block';
        document.querySelector('.promises').style.display = 'block';
        applyTypingEffect(); // Reapply typing effect now that quotes are visible
    });
}