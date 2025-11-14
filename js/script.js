// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');
});

// Service buttons
document.querySelectorAll('button').forEach(button => {
    const buttonText = button.textContent.trim();
    if (buttonText.includes('Заказать') || 
        buttonText.includes('Обсудить') || 
        buttonText.includes('Назначить') ||
        buttonText.includes('Подписаться')) {
        
        button.addEventListener('click', function() {
            alert('Спасибо за интерес! Мы свяжемся с вами для обсуждения деталей.');
        });
    }
});

// Mobile menu toggle (if implemented later)
const mobileMenuButton = document.querySelector('[data-mobile-menu-button]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}