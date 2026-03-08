// ==================== VARIÁVEIS GLOBAIS ====================
let currentPage = 1;

// ==================== NAVEGAÇÃO ENTRE PÁGINAS ====================
function nextPage() {
    const pages = document.querySelectorAll('.page');
    
    if (currentPage < pages.length) {
        pages[currentPage - 1].classList.remove('active');
        currentPage++;
        pages[currentPage - 1].classList.add('active');
    }
}

function prevPage() {
    const pages = document.querySelectorAll('.page');
    
    if (currentPage > 1) {
        pages[currentPage - 1].classList.remove('active');
        currentPage--;
        pages[currentPage - 1].classList.add('active');
    }
}

// ==================== EXPANSÃO DOS CARTÕES ====================
function toggleCard(header) {
    const card = header.parentElement;
    
    // Fecha todos os outros cartões
    document.querySelectorAll('.card.expanded').forEach(expandedCard => {
        if (expandedCard !== card) {
            expandedCard.classList.remove('expanded');
        }
    });
    
    // Abre/fecha o cartão clicado
    card.classList.toggle('expanded');
}

// ==================== INICIALIZAÇÃO ====================
document.addEventListener('DOMContentLoaded', function() {
    // Garante que a primeira página está ativa
    const firstPage = document.querySelector('.page-1');
    if (firstPage) {
        firstPage.classList.add('active');
    }
    
    // Animação de corações flutuando extras (opcional)
    createFloatingHearts();

    // Inicia o contador na página 3
    startCounter();

    // Configura o áudio de fundo
    setupAudio();
});

// ==================== CONTADOR DE TEMPO JUNTOS ====================
function startCounter() {
    const startDate = new Date('2025-12-15T19:38:00');
    const yearsEl = document.getElementById('years');
    const monthsEl = document.getElementById('months');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function update() {
        const now = new Date();
        let diff = now - startDate;
        if (diff < 0) diff = 0;

        const totalSeconds = Math.floor(diff / 1000);
        const sec = totalSeconds % 60;
        const totalMinutes = Math.floor(totalSeconds / 60);
        const min = totalMinutes % 60;
        const totalHours = Math.floor(totalMinutes / 60);
        const hr = totalHours % 24;
        const totalDays = Math.floor(totalHours / 24);

        const years = Math.floor(totalDays / 365);
        const months = Math.floor((totalDays % 365) / 30);
        const days = totalDays - years * 365 - months * 30;

        if (yearsEl) yearsEl.textContent = years;
        if (monthsEl) monthsEl.textContent = months;
        if (daysEl) daysEl.textContent = days;
        if (hoursEl) hoursEl.textContent = hr;
        if (minutesEl) minutesEl.textContent = min;
        if (secondsEl) secondsEl.textContent = sec;
    }

    update();
    setInterval(update, 1000);
}

// ==================== ANIMAÇÃO DE CORAÇÕES FLUTUANTES ====================
function createFloatingHearts() {
    const particlesContainer = document.querySelector('.background-particles');
    
    // Cria corações adicionais flutuantes
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💜';
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.opacity = Math.random() * 0.3 + 0.1;
        heart.style.pointerEvents = 'none';
        heart.style.animation = `float-single ${Math.random() * 8 + 8}s infinite linear`;
        
        particlesContainer.appendChild(heart);
    }
}

// ==================== EFEITO DE CLIQUE ====================
document.addEventListener('click', function(e) {
    // Cria um pequeno coração ao clicar em certos elementos
    if (e.target.closest('.card-header') || e.target.closest('.arrow-container')) {
        createClickHeart(e.pageX, e.pageY);
    }
});

function createClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💜';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.animation = 'float-up 1.5s ease-out forwards';
    
    document.body.appendChild(heart);
    
    // Remove o elemento após a animação
    setTimeout(() => {
        heart.remove();
    }, 1500);
}

// ==================== ESTILOS DE ANIMAÇÃO ADICIONAIS ====================
// Adiciona estilos de animação dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes float-single {
        0% {
            transform: translateY(0) translateX(0);
        }
        100% {
            transform: translateY(-100vh) translateX(100px);
        }
    }
    
    @keyframes float-up {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(0.5);
        }
    }
`;
document.head.appendChild(style);

// ==================== AUDIO ====================
let bgMusic;
let isMusicPlaying = false;

function setupAudio() {
    bgMusic = document.getElementById('bg-music');
    if (!bgMusic) return;
    bgMusic.volume = 0.2;
    bgMusic.play().then(() => {
        isMusicPlaying = true;
        const btn = document.querySelector('.audio-control');
        if (btn) btn.textContent = '⏸️';
    }).catch(() => {
        // autoplay may be blocked; button can start it
        isMusicPlaying = false;
    });
}

function toggleMusic() {
    if (!bgMusic) return;
    if (isMusicPlaying) {
        bgMusic.pause();
        isMusicPlaying = false;
        document.querySelector('.audio-control').textContent = '▶️';
    } else {
        bgMusic.play();
        isMusicPlaying = true;
        document.querySelector('.audio-control').textContent = '⏸️';
    }
}

// ==================== SUPORTE A TECLADO ====================
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        nextPage();
    } else if (e.key === 'ArrowLeft') {
        prevPage();
    }
});
