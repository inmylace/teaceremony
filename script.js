document.addEventListener('DOMContentLoaded', function() {
            // Мобильное меню
            const menuToggle = document.getElementById('menuToggle');
            const navMenu = document.getElementById('navMenu');
            
            if (menuToggle && navMenu) {
                menuToggle.addEventListener('click', function() {
                    navMenu.classList.toggle('active');
                    const isExpanded = navMenu.classList.contains('active');
                    this.setAttribute('aria-expanded', isExpanded);
                    
                    // Меняем иконку
                    const icon = this.querySelector('i');
                    if (icon) {
                        icon.classList.toggle('fa-bars');
                        icon.classList.toggle('fa-times');
                    }
                });
                
                // Закрытие меню при клике на ссылку
                document.querySelectorAll('.nav-menu a').forEach(link => {
                    link.addEventListener('click', () => {
                        navMenu.classList.remove('active');
                        menuToggle.setAttribute('aria-expanded', 'false');
                        menuTogge.setAttribute('aria-expanded', 'false');
                        const icon = menuToggle.querySelector('i');
                        if (icon) {icon.classList.remove('fa-times');
                            icon.classList.add('fa-bars');
                        }
                    });
                });
            }
            
            const newsletterForm = document.getElementById('newsletterForm');
            if (newsletterForm) {
                newsletterForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const email = this.querySelector('input[type="email"]').value;
                    alert('Спасибо за подписку! На ' + email + ' будут приходить новости о чае.');
                    this.reset();
                });
            }
            
            // Обновление года в футере
            const yearElement = document.querySelector('.footer-bottom p');
            if (yearElement) {
                yearElement.innerHTML = yearElement.innerHTML.replace('2025', new Date().getFullYear());
            }
        });


const faqQuestions = document.querySelectorAll('.faq-question');
if (faqQuestions.length > 0) {
    faqQuestions.forEach(question => {
        // === НОВОЕ: Эффект наведения на вопросы FAQ ===
        question.addEventListener('mouseenter', () => {
            question.style.color = 'var(--accent-color)';
            question.style.transform = 'translateX(5px)';
        });
        
        question.addEventListener('mouseleave', () => {
            if (!question.classList.contains('active')) {
                question.style.color = 'var(--primary-color)';
            }
            question.style.transform = 'translateX(0)';
        });

        question.addEventListener('click', () => {
            // Закрываем другие открытые вопросы
            faqQuestions.forEach(q => {
                if (q !== question) {
                    q.classList.remove('active');
                    const answer = q.nextElementSibling;
                    answer.style.maxHeight = '0';
                    q.style.color = 'var(--primary-color)';
                    
                    // Анимация стрелки
                    const icon = q.querySelector('i');
                    if (icon) {
                        icon.style.transform = 'rotate(0deg)';
                    }
                }
            });
            
            // Переключаем текущий вопрос
            const isActive = question.classList.contains('active');
            question.classList.toggle('active');
            const answer = question.nextElementSibling;
            const icon = question.querySelector('i');
            
            if (isActive) {
                // Закрываем
                answer.style.maxHeight = '0';
                question.style.color = 'var(--primary-color)';
                if (icon) {
                    icon.style.transform = 'rotate(0deg)';
                }
            } else {
                // Открываем
                question.style.color = 'var(--accent-color)';
                answer.style.maxHeight = answer.scrollHeight + 'px';
                if (icon) {
                    icon.style.transform = 'rotate(180deg)';
                }
            }
        });
    });
}


        // Волна при навелении на кнопку
const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const wave = document.createElement('span');
        wave.style.cssText = `
            position: absolute;
            top: ${y}px;
            left: ${x}px;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%);
            animation: ripple 0.6s linear;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(wave);
        
        setTimeout(() => wave.remove(), 600);
    });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});