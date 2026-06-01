// ========== MENU MÓVEL ==========
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ========== FORMULÁRIO DE CONTATO ==========
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Pegar valores do formulário
    const formData = new FormData(contactForm);
    
    // Validação básica
    const nome = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const mensagem = contactForm.querySelector('textarea').value;
    
    if (nome.trim() && email.trim() && mensagem.trim()) {
        // Simular envio
        showSuccessMessage();
        contactForm.reset();
    }
});

// Mostrar mensagem de sucesso
function showSuccessMessage() {
    const button = document.querySelector('.submit-button');
    const originalText = button.textContent;
    
    button.textContent = '✓ Mensagem Enviada!';
    button.style.background = '#27ae60';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 3000);
}

// ========== SCROLL SUAVE PARA AÇÕES ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ========== ANIMAÇÕES AO SCROLL ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.card, .challenge-item, .solucao-card, .acao-item').forEach(element => {
    observer.observe(element);
});

// ========== ANIMAÇÃO DE CONTADORES ==========
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (element.textContent.includes('%') ? '%' : '');
    }, 16);
}

// Iniciar contadores quando a seção de dados for visível
const statsSection = document.querySelector('.dados');
const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        document.querySelectorAll('.stat-number').forEach(stat => {
            const number = parseInt(stat.textContent);
            if (!isNaN(number)) {
                animateCounter(stat, number);
            }
        });
        statsObserver.unobserve(statsSection);
    }
}, { threshold: 0.5 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

// ========== NAVBAR STICKY COM BACKGROUND ==========
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop;
});

// ========== CARROSSEL DE SOLUÇÕES (OPCIONAL) ==========
function initCarousel() {
    const cards = document.querySelectorAll('.solucao-card');
    if (cards.length === 0) return;
    
    // Adicionar efeito parallax leve nos cards
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX / window.innerWidth) * 10;
        const moveY = (e.clientY / window.innerHeight) * 10;
        
        cards.forEach((card, index) => {
            card.style.transform = `perspective(1000px) rotateX(${moveY}deg) rotateY(${moveX}deg)`;
        });
    });
}

// ========== DEBOUNCE PARA PERFORMANCE ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== EVENTO DE RESIZE RESPONSIVO ==========
const handleResize = debounce(() => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
    }
}, 250);

window.addEventListener('resize', handleResize);

// ========== INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', () => {
    // Adicionar classe de fade aos elementos
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('slide-up');
    });
    
    // Inicializar carrossel
    initCarousel();
    
    console.log('🌱 Agroforte - Site carregado com sucesso!');
});

// ========== FUNÇÕES AUXILIARES ==========
// Dark mode toggle (opcional)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Verificar dark mode salvo
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ========== ANALYTICS SIMPLES ==========
function trackEvent(eventName, eventData) {
    console.log(`📊 Evento: ${eventName}`, eventData);
    // Aqui você poderia enviar para um serviço de analytics real
}

// Rastrear cliques em botões CTA
document.querySelectorAll('.cta-button, .submit-button').forEach(button => {
    button.addEventListener('click', () => {
        trackEvent('CTA_Click', { buttonText: button.textContent });
    });
});

// Rastrear links de navegação
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        trackEvent('Navigation', { target: link.getAttribute('href') });
    });
});

// ========== SCROLL TO TOP (BOTÃO FLUTUANTE) ==========
const scrollToTopButton = document.createElement('button');
scrollToTopButton.id = 'scrollToTop';
scrollToTopButton.innerHTML = '↑';
scrollToTopButton.style.cssText = `
    display: none;
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: linear-gradient(135deg, #2d7a3e, #8b6f47);
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 1.5rem;
    cursor: pointer;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
`;

document.body.appendChild(scrollToTopButton);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopButton.style.display = 'block';
    } else {
        scrollToTopButton.style.display = 'none';
    }
});

scrollToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    trackEvent('ScrollToTop');
});

scrollToTopButton.addEventListener('mouseover', () => {
    scrollToTopButton.style.transform = 'scale(1.1)';
    scrollToTopButton.style.boxShadow = '0 6px 25px rgba(0, 0, 0, 0.3)';
});

scrollToTopButton.addEventListener('mouseout', () => {
    scrollToTopButton.style.transform = 'scale(1)';
    scrollToTopButton.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
});
