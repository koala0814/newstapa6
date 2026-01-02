// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ======================
    // MOBILE MENU FUNCTIONALITY
    // ======================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        // Toggle mobile menu
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent event bubbling
            navMenu.classList.toggle('active');
            mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (navMenu.classList.contains('active') && 
                !navMenu.contains(e.target) && 
                !mobileMenuBtn.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
        
        // Close menu when clicking a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                }
            });
        });
    }
    
    // ======================
    // SECTION NAVIGATION
    // ======================
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get target section ID
            const targetSectionId = this.getAttribute('data-section');
            
            // Remove active class from all links
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show target section
            const targetSection = document.getElementById(targetSectionId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
            
            // Scroll to top
            window.scrollTo(0, 0);
        });
    });
    
    // ======================
    // SINGLE TRANSLATE BUTTON
    // ======================
    const translateBtn = document.getElementById('translateBtn');
    let isTranslated = false;
    
    if (translateBtn) {
        translateBtn.addEventListener('click', function() {
            translatePage();
        });
    }
    
    // ======================
    // VIDEO PLACEHOLDER CLICK
    // ======================
    const videoPlaceholders = document.querySelectorAll('.video-placeholder');
    videoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            const videoTitle = this.closest('.article-video').querySelector('.video-title').textContent;
            alert(`Та "${videoTitle}" видеог YouTube суваг дээрээс үзэх боломжтой.\n\nХолбоос: https://youtube.com/@budragchaaser`);
        });
    });
});

// ======================
// GOOGLE TRANSLATE FUNCTION
// ======================
let translateAttempts = 0;
const maxAttempts = 10;

function translatePage() {
    const translateBtn = document.getElementById('translateBtn');
    
    // Check if Google Translate is loaded
    if (typeof google !== 'undefined' && google.translate) {
        const selectField = document.querySelector('.goog-te-combo');
        
        if (selectField) {
            // Get current language
            const currentLang = selectField.value;
            
            // Toggle language
            if (currentLang === 'mn') {
                // Switch to English
                selectField.value = 'en';
                translateBtn.querySelector('.btn-text').textContent = 'Монгол';
                translateBtn.title = "Монгол хэл рүү буцах";
                showMessage('Translating to English...');
            } else {
                // Switch to Mongolian
                selectField.value = 'mn';
                translateBtn.querySelector('.btn-text').textContent = 'English';
                translateBtn.title = "Translate to English";
                showMessage('Монгол хэл рүү буцаж байна...');
            }
            
            // Trigger translation
            selectField.dispatchEvent(new Event('change'));
            
            // Reset attempts
            translateAttempts = 0;
            
        } else {
            // Google Translate dropdown not found
            translateAttempts++;
            
            if (translateAttempts < maxAttempts) {
                showMessage('Translation service loading...');
                setTimeout(translatePage, 500);
            } else {
                showMessage('Translation service unavailable. Please refresh the page.');
                translateBtn.disabled = true;
                translateBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
                translateBtn.style.backgroundColor = '#999';
            }
        }
    } else {
        // Google Translate not loaded yet
        translateAttempts++;
        
        if (translateAttempts < maxAttempts) {
            showMessage('Loading translation service...');
            setTimeout(translatePage, 500);
        } else {
            showMessage('Google Translate failed to load. Please check your internet connection.');
            translateBtn.disabled = true;
            translateBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
            translateBtn.style.backgroundColor = '#999';
        }
    }
}

// ======================
// HELPER FUNCTIONS
// ======================
function showMessage(message) {
    // Create or get message element
    let messageEl = document.getElementById('translate-message');
    
    if (!messageEl) {
        messageEl = document.createElement('div');
        messageEl.id = 'translate-message';
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 10px 15px;
            border-radius: 5px;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            font-size: 14px;
        `;
        document.body.appendChild(messageEl);
    }
    
    // Show message
    messageEl.textContent = message;
    messageEl.style.display = 'block';
    
    // Hide after 2 seconds
    setTimeout(() => {
        messageEl.style.display = 'none';
    }, 2000);
}

// ======================
// GOOGLE TRANSLATE INITIALIZATION
// ======================
// This function is called by Google Translate script
function googleTranslateElementInit() {
    console.log('Google Translate loaded successfully');
    
    // Update button text once loaded
    const translateBtn = document.getElementById('translateBtn');
    if (translateBtn) {
        translateBtn.disabled = false;
        translateBtn.title = "Click to translate to English";
    }
}