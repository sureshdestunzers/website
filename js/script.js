// ============================================
// BHK TECS - PREMIUM WEBSITE SCRIPTS
// ============================================

// Load company information from localStorage
window.addEventListener('DOMContentLoaded', () => {
    loadCompanyInfo();
    loadLogoAndImages();
    setupNavigation();
    setupContactForm();
});

// Load company information
function loadCompanyInfo() {
    const companyData = JSON.parse(localStorage.getItem('companyInfo')) || {};
    
    // Update contact section
    if (companyData.email) {
        const emailElements = document.querySelectorAll('.contact-info .info-item');
        emailElements.forEach(el => {
            if (el.innerText.includes('Email')) {
                el.querySelector('p').textContent = companyData.email;
            }
        });
    }
    
    if (companyData.phone) {
        const phoneElements = document.querySelectorAll('.contact-info .info-item');
        phoneElements.forEach(el => {
            if (el.innerText.includes('Phone')) {
                el.querySelector('p').textContent = companyData.phone;
            }
        });
    }
    
    if (companyData.location) {
        const locationElements = document.querySelectorAll('.contact-info .info-item');
        locationElements.forEach(el => {
            if (el.innerText.includes('Location')) {
                el.querySelector('p').textContent = companyData.location;
            }
        });
    }

    if (companyData.tagline) {
        const taglineEl = document.querySelector('.header-text .tagline');
        if (taglineEl) {
            taglineEl.textContent = companyData.tagline;
        }
    }

    if (companyData.about) {
        const aboutEl = document.querySelector('.about-text p:first-of-type');
        if (aboutEl) {
            aboutEl.textContent = companyData.about;
        }
    }
}

// Load logo and gallery images
function loadLogoAndImages() {
    // Load header logo
    const headerLogo = localStorage.getItem('headerLogo');
    if (headerLogo) {
        const logoImg = document.getElementById('headerLogo');
        if (logoImg) {
            logoImg.src = headerLogo;
        }
    }

    // Load about image
    const aboutImageData = localStorage.getItem('aboutImage');
    if (aboutImageData) {
        const aboutImg = document.getElementById('aboutImage');
        const noAboutImage = document.getElementById('noAboutImage');
        if (aboutImg) {
            aboutImg.src = aboutImageData;
            aboutImg.style.display = 'block';
            if (noAboutImage) {
                noAboutImage.style.display = 'none';
            }
        }
    }

    // Load portfolio gallery
    const galleryData = JSON.parse(localStorage.getItem('portfolioGallery')) || [];
    const portfolioGallery = document.getElementById('portfolioGallery');
    if (portfolioGallery) {
        portfolioGallery.innerHTML = '';
        if (galleryData.length > 0) {
            galleryData.forEach(img => {
                const item = document.createElement('div');
                item.className = 'portfolio-item';
                item.innerHTML = `<img src="${img}" alt="Portfolio">`;
                portfolioGallery.appendChild(item);
            });
        } else {
            portfolioGallery.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 40px;">No portfolio images uploaded yet. Add them in the Admin Panel.</p>';
        }
    }
}

// Setup smooth navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            e.target.classList.add('active');
        });
    });

    // Highlight active section on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Setup contact form
function setupContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                name: contactForm.querySelector('input[type="text"]').value,
                email: contactForm.querySelector('input[type="email"]').value,
                message: contactForm.querySelector('textarea').value
            };

            // Store message in localStorage for demo purposes
            const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
            messages.push({
                ...formData,
                timestamp: new Date().toLocaleString()
            });
            localStorage.setItem('contactMessages', JSON.stringify(messages));

            // Show success message
            showSuccessAlert('Email sent! (Demo - Check Admin Panel for messages)');
            contactForm.reset();
        });
    }
}

// Show success alert
function showSuccessAlert(message) {
    const alert = document.createElement('div');
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    alert.textContent = message;
    document.body.appendChild(alert);

    setTimeout(() => {
        alert.remove();
    }, 3000);
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Refresh data when returning to the page
window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        loadCompanyInfo();
        loadLogoAndImages();
    }
});
