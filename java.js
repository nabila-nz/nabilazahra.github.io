// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId.startsWith('#')) {
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 20,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Add hover effects to cards
document.querySelectorAll('.card, .project-card, .story-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
    });
});

// Highlight current section in navigation
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if(window.scrollY >= (sectionTop - 100)) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// Add active class styling to CSS
const style = document.createElement('style');
style.textContent = `
    nav a.active {
        background: rgba(255, 255, 255, 0.3) !important;
        font-weight: bold !important;
    }
`;
document.head.appendChild(style);
// Form submission handling
document.getElementById('messageForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <h4>Pesan Terkirim!</h4>
        <p>Terima kasih ${name}, pesan Anda telah dikirim. Saya akan membalas segera ke ${email}.</p>
    `;
    
    // Add styles for success message
    const successStyle = document.createElement('style');
    successStyle.textContent = `
        .success-message {
            background: linear-gradient(135deg, #6BCF7F 0%, #4CAF50 100%);
            color: white;
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
            margin-top: 1rem;
            animation: fadeIn 0.5s ease;
        }
        
        .success-message i {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(successStyle);
    
    // Replace form with success message
    const form = document.querySelector('.contact-form');
    form.innerHTML = '';
    form.appendChild(successMessage);
    
    // Clear form (optional, since form is replaced)
    this.reset();
    
    // Log to console (for development)
    console.log('Message sent:', { name, email, subject, message });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .card, .portfolio-card, .priority-card').forEach(el => {
    observer.observe(el);
});

// Add animated class styles
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .animated {
        animation: slideUp 0.6s ease forwards;
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    section, .card, .portfolio-card, .priority-card {
        opacity: 0;
    }
`;
document.head.appendChild(animationStyle);