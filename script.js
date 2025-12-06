// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Check if logo exists and show it
function checkLogo() {
    const logoImg = document.getElementById('logo-img');
    const footerLogoImg = document.getElementById('footer-logo-img');
    
    if (logoImg) {
        logoImg.onload = function() {
            this.classList.add('active');
        };
        logoImg.onerror = function() {
            // Logo yoksa gizli kalır
        };
        // Logo dosyasını kontrol et
        const img = new Image();
        img.onload = function() {
            logoImg.classList.add('active');
            if (footerLogoImg) {
                footerLogoImg.classList.add('active');
            }
        };
        img.src = 'logo.png';
    }
}

// Form submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Form verilerini al
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        
        // Burada form verilerini sunucuya gönderebilirsiniz
        // Şimdilik sadece alert gösteriyoruz
        alert('Mesajınız alındı! En kısa sürede size dönüş yapacağız.');
        
        // Formu temizle
        contactForm.reset();
    });
}

// Header scroll effect - optimized with throttle
let lastScroll = 0;
let ticking = false;
const header = document.querySelector('.header');

function updateHeader() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
    }
}, { passive: true });

// Initialize logo check
checkLogo();

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe service cards - optimized
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.4s ${index * 0.05}s, transform 0.4s ${index * 0.05}s`;
    observer.observe(card);
});

// Observe contact items - optimized
document.querySelectorAll('.contact-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-15px)';
    item.style.transition = `opacity 0.4s ${index * 0.05}s, transform 0.4s ${index * 0.05}s`;
    observer.observe(item);
});

// Observe feature items - optimized
document.querySelectorAll('.feature-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(15px)';
    item.style.transition = `opacity 0.3s ${index * 0.05}s, transform 0.3s ${index * 0.05}s`;
    observer.observe(item);
});

// Parallax effect for hero section - optimized
let parallaxTicking = false;
const hero = document.querySelector('.hero');

function updateParallax() {
    if (!hero) return;
    const scrolled = window.pageYOffset;
    if (scrolled < window.innerHeight) {
        hero.style.transform = `translate3d(0, ${scrolled * 0.3}px, 0)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.3;
    }
    parallaxTicking = false;
}

window.addEventListener('scroll', () => {
    if (!parallaxTicking) {
        window.requestAnimationFrame(updateParallax);
        parallaxTicking = true;
    }
}, { passive: true });

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

