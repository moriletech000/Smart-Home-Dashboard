// ===================================
// Multi-Page Navigation System
// For non-SPA pages (devices, settings, etc.)
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-item[href]');
    
    // Set active state based on current page
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        // Remove any existing active class
        link.classList.remove('active');
        
        // Add active class to current page
        if (href === currentPage) {
            link.classList.add('active');
        }
        
        // Special case for index.html when on root
        if (currentPage === '' && href === 'index.html') {
            link.classList.add('active');
        }
    });
    
    // Add smooth page transitions
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip transition for hash links or external links
            if (href === '#' || href.startsWith('http') || href.startsWith('mailto')) {
                return;
            }
            
            // Don't prevent default - let normal navigation happen
            // Just add a visual transition effect
            const mainContent = document.querySelector('.main-content');
            if (mainContent) {
                mainContent.style.opacity = '0.5';
                mainContent.style.transform = 'translateY(-10px)';
            }
        });
    });
    
    // Fade in content on page load
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.style.opacity = '0';
        mainContent.style.transform = 'translateY(20px)';
        mainContent.style.transition = 'all 0.4s ease-out';
        
        // Trigger animation after a brief delay
        setTimeout(() => {
            mainContent.style.opacity = '1';
            mainContent.style.transform = 'translateY(0)';
        }, 50);
    }
    
    // Smooth scroll to top on page load
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    console.log('Multi-Page Navigation Loaded ✅');
});
