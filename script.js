// --- Scroll Reveal Animation ---
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);
reveal(); // Trigger on load

// --- Particle Background Canvas ---
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
const numberOfParticles = window.innerWidth < 768 ? 30 : 70; // Less particles on mobile for better performance
const colors = ['#ffddd2', '#e29578', '#d6b160', '#ffffff'];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 4 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * -1 - 0.5; // Float upwards
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Reset particle if it goes off screen
        if (this.y + this.size < 0) {
            this.y = canvas.height + this.size;
            this.x = Math.random() * canvas.width;
        }
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

// --- Gift Reveal & Confetti ---
const openGiftBtn = document.getElementById('openGiftBtn');
const giftBox = document.getElementById('giftBox');
const secretMessage = document.getElementById('secretMessage');

openGiftBtn.addEventListener('click', () => {
    // Hide button/box
    giftBox.style.display = 'none';
    
    // Show hidden message
    secretMessage.style.display = 'block';
    
    // Trigger Confetti (using canvas-confetti library loaded in HTML)
    var duration = 3000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#e29578', '#d6b160', '#ffddd2']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#e29578', '#d6b160', '#ffddd2']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
});

// --- Letter Open Animation ---
const openLetterBtn = document.getElementById('openLetterBtn');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const openedLetter = document.getElementById('openedLetter');
const envelopeFlap = document.getElementById('envelopeFlap');
const cssEnvelope = document.querySelector('.css-envelope');

if (openLetterBtn) {
    openLetterBtn.addEventListener('click', () => {
        // Step 1: Open flap and pull out paper
        envelopeFlap.classList.add('open');
        cssEnvelope.classList.add('open-anim');
        
        // Step 2: Fade out envelope and gently slide in the full letter
        setTimeout(() => {
            envelopeWrapper.style.opacity = '0';
            setTimeout(() => {
                envelopeWrapper.style.display = 'none';
                openedLetter.style.display = 'block';
                // Trigger reflow for transition
                void openedLetter.offsetWidth;
                openedLetter.style.opacity = '1';
                openedLetter.style.transform = 'translateY(0)';
            }, 500);
        }, 1200);
    });
}
