/**
 * =============================================
 * ECOVIGIA - Script Principal
 * =============================================
 */

// =============================================
// CONFIGURAÇÃO DA API
// =============================================
const BASE_API = 'http://localhost:3000';

// =============================================
// NAVEGAÇÃO E MENU MOBILE
// =============================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');

// Toggle do menu mobile
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-link, .nav-login');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) navMenu.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
    });
});

// Fechar menu ao redimensionar a janela
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        if (navMenu) navMenu.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
    }
});

// Fechar menu ao clicar fora
document.addEventListener('click', (event) => {
    if (!navMenu || !navToggle) return;
    
    const isClickInsideMenu = navMenu.contains(event.target);
    const isClickOnToggle = navToggle.contains(event.target);

    if (navMenu.classList.contains('active') && !isClickInsideMenu && !isClickOnToggle) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// =============================================
// EFEITO DE SCROLL NA NAVBAR
// =============================================
window.addEventListener('scroll', () => {
    const introSection = document.querySelector('.intro-section');
    if (introSection && navbar) {
        const introSectionTop = introSection.offsetTop;
        
        if (window.scrollY > introSectionTop - 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

window.addEventListener('load', () => {
    const introSection = document.querySelector('.intro-section');
    if (introSection && navbar) {
        const introSectionTop = introSection.offsetTop;
        
        if (window.scrollY > introSectionTop - 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// =============================================
// CARROSSEL
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    function initializeCarousel(containerSelector, itemSelector, prevBtnSelector, nextBtnSelector, dotsContainerSelector) {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        const items = container.querySelectorAll(itemSelector);
        const prevBtn = container.querySelector(prevBtnSelector);
        const nextBtn = container.querySelector(nextBtnSelector);
        const dotsContainer = container.querySelector(dotsContainerSelector);

        if (items.length === 0 || !prevBtn || !nextBtn || !dotsContainer) return;

        let dots = dotsContainer.querySelectorAll('.dot');

        // Se os pontos não existirem no HTML, crie-os
        if (dots.length === 0) {
            items.forEach((_, i) => {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                dotsContainer.appendChild(dot);
            });
            dots = dotsContainer.querySelectorAll('.dot');
        }

        let currentIndex = 0;

        function updateCarousel() {
            const prevIndex = (currentIndex - 1 + items.length) % items.length;
            const nextIndex = (currentIndex + 1) % items.length;

            items.forEach((item, index) => {
                item.classList.remove('active', 'prev', 'next');
                if (index === currentIndex) item.classList.add('active');
                else if (index === prevIndex) item.classList.add('prev');
                else if (index === nextIndex) item.classList.add('next');
            });

            dots.forEach((dot, index) => {
                dot.classList.remove('active');
                if (index === currentIndex) dot.classList.add('active');
            });
        }

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + items.length) % items.length;
            updateCarousel();
        });

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % items.length;
            updateCarousel();
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
            });
        });

        updateCarousel();
    }

    // Inicializa o carrossel de depoimentos
    initializeCarousel('.opinions-container', '.testimonial-item', '.prev-btn', '.next-btn', '.carousel-dots');

    // Inicializa o carrossel de sensores
    initializeCarousel('.sensor-carousel-section', '.carousel-item', '.prev-btn', '.next-btn', '.carousel-dots');
});

// =============================================
// FUNÇÕES DE VALIDAÇÃO
// =============================================
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validarCNPJ(cnpj) {
    const cnpjLimpo = cnpj.replace(/\D/g, '');
    return cnpjLimpo.length === 14;
}

// =============================================
// FORMULÁRIO DE CADASTRO
// =============================================
if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);

        // Validações no lado do cliente
        if (!validarEmail(data.email)) {
            document.getElementById('message').textContent = 'Email inválido';
            return;
        }
        if (!validarCNPJ(data.cnpj)) {
            document.getElementById('message').textContent = 'CNPJ inválido';
            return;
        }
        if (data.senha !== data.confirmar_senha) {
            document.getElementById('message').textContent = 'Senhas não coincidem';
            return;
        }

        try {
            const response = await fetch(`${BASE_API}/api/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            if (response.ok) {
                document.getElementById('message').textContent = 'Usuário cadastrado com sucesso!';
                document.getElementById('message').style.color = 'green';
                setTimeout(() => window.location.href = '/login', 2000);
            } else {
                document.getElementById('message').textContent = result.error;
            }
        } catch (error) {
            document.getElementById('message').textContent = 'Erro de conexão';
        }
    });
}

// =============================================
// FORMULÁRIO DE LOGIN
// =============================================
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch(`${BASE_API}/api/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            if (response.ok) {
                localStorage.setItem('token', result.token);
                window.location.href = '/';
            } else {
                document.getElementById('message').textContent = result.error;
            }
        } catch (error) {
            document.getElementById('message').textContent = 'Erro de conexão';
        }
    });
}

// =============================================
// PÁGINA DE ADMINISTRAÇÃO
// =============================================
if (document.getElementById('usersTable')) {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/login';
    } else {
        buscarUsuarios();
    }

    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('token');
            window.location.href = '/login';
        });
    }

    async function buscarUsuarios() {
        try {
            const response = await fetch(`${BASE_API}/api/users`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const users = await response.json();
                const tbody = document.getElementById('usersBody');
                tbody.innerHTML = '';
                users.forEach(user => {
                    const row = document.createElement('tr');
                    
                    const tdId = document.createElement('td');
                    tdId.textContent = user.id;
                    
                    const tdNome = document.createElement('td');
                    tdNome.textContent = user.nome_usuario;
                    
                    const tdEmail = document.createElement('td');
                    tdEmail.textContent = user.email;
                    
                    const tdCnpj = document.createElement('td');
                    tdCnpj.textContent = user.cnpj;
                    
                    row.appendChild(tdId);
                    row.appendChild(tdNome);
                    row.appendChild(tdEmail);
                    row.appendChild(tdCnpj);
                    
                    tbody.appendChild(row);
                });
            } else {
                document.getElementById('message').textContent = 'Erro ao carregar usuários';
            }
        } catch (error) {
            document.getElementById('message').textContent = 'Erro de conexão';
        }
    }
}
