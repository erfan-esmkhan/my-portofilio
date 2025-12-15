// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;
const isDarkMode = localStorage.getItem('darkMode') === 'enabled';

if (isDarkMode) {
    body.classList.add('dark-mode');
    darkModeToggle.checked = true;
}

darkModeToggle.addEventListener('change', () => {
    if (darkModeToggle.checked) {
        body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'enabled');
    } else {
        body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'disabled');
    }
});

// Navigation and Section Switching
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    // Initialize first section as active
    sections[0].classList.add('active');
    
    // Navigation click handler
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const sectionId = this.getAttribute('href');
            const targetSection = document.querySelector(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Animate skill bars when skills section is shown
                if (sectionId === '#skills') {
                    setTimeout(animateSkillBars, 300);
                }
                
                // Scroll to top of section
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            const menuCheckbox = document.getElementById('click');
            if (menuCheckbox.checked) {
                menuCheckbox.checked = false;
            }
        });
    });
    
    // Initialize skill bars
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
            bar.classList.add('animated');
        });
    }
    
    // Initialize skill bars if skills section is visible on load
    const activeSection = document.querySelector('.section.active');
    if (activeSection && activeSection.id === 'skills') {
        setTimeout(animateSkillBars, 500);
    }
    
    // انیمیشن‌های ویژه برای آیکون‌های سوشال مدیا
    const socialIcons = document.querySelectorAll('.social a');
    socialIcons.forEach((icon, index) => {
        // تأخیر برای انیمیشن‌ها
        setTimeout(() => {
            icon.style.animation = 'pulse 2s infinite';
            icon.style.animationDelay = `${index * 0.3}s`;
        }, 1000);
        
        // انیمیشن‌های هاور
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
            this.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.2)';
            this.style.animation = 'none'; // متوقف کردن پالس هنگام هاور
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
            this.style.animation = 'pulse 2s infinite';
        });
    });
    
    // Add animation to cards on hover
    const cards = document.querySelectorAll('.about-card, .contact-item, .skill-category');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // Active section detection on scroll
    function updateActiveSectionOnScroll() {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - 200)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        if (currentSection) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        }
    }
    
    window.addEventListener('scroll', updateActiveSectionOnScroll);
    
    // Initialize floating elements animation
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.5}s`;
    });
    
    // Code window typing effect
    const codeElement = document.querySelector('.window-content code');
    if (codeElement) {
        const originalCode = codeElement.textContent;
        codeElement.textContent = '';
        let i = 0;
        
        function typeCode() {
            if (i < originalCode.length) {
                codeElement.textContent += originalCode.charAt(i);
                i++;
                setTimeout(typeCode, 20); // سرعت تایپ کمی کاهش یافته
            }
        }
        
        // Start typing after 1 second
        setTimeout(typeCode, 1000);
    }
    
    // Animate CTA buttons on scroll
    const ctaButtons = document.querySelector('.cta-buttons');
    if (ctaButtons) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    ctaButtons.style.animation = 'topSideAni 1s ease forwards';
                    ctaButtons.style.opacity = '1';
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(ctaButtons);
    }
    
    // Add click effect to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Ripple effect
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
    
    // اضافه کردن انیمیشن‌های CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        /* انیمیشن برای آیکون‌های سوشال مدیا */
        .social a {
            animation: SocialAni 1s ease forwards, float 3s ease-in-out infinite;
        }
        
        .social a:nth-child(1) { animation-delay: 0.2s, 0s; }
        .social a:nth-child(2) { animation-delay: 0.4s, 0.5s; }
        .social a:nth-child(3) { animation-delay: 0.6s, 1s; }
        .social a:nth-child(4) { animation-delay: 0.8s, 1.5s; }
    `;
    document.head.appendChild(style);
});

// Handle window resize for particles
function resizeParticles() {
    if (window.pJSDom && window.pJSDom.length > 0) {
        window.pJSDom.forEach(function(pJS) {
            if (pJS.pJS && pJS.pJS.fn && pJS.pJS.fn.canvasSize) {
                pJS.pJS.fn.canvasSize();
                pJS.pJS.fn.particlesDraw();
            }
        });
    }
}

window.addEventListener('resize', resizeParticles);

// Initialize particles after load
window.addEventListener('load', function() {
    setTimeout(resizeParticles, 500);
});