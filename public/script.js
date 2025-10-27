// Add this JavaScript to your HTML files or create a separate script.js file

document.addEventListener('DOMContentLoaded', function() {
    // Add transition class to body
    document.body.classList.add('page-transition');
    
    // Add smooth transition for all links
    const allLinks = document.querySelectorAll('a[href]:not([target="_blank"]), button[onclick*="location.href"], button[onclick*="window.location"]');
    
    allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only for internal links
            const href = this.getAttribute('href');
            const isInternal = href && !href.startsWith('http') && !href.startsWith('#');
            const hasOnclick = this.hasAttribute('onclick') && 
                (this.getAttribute('onclick').includes('location.href') || 
                 this.getAttribute('onclick').includes('window.location'));
            
            if (isInternal || hasOnclick) {
                e.preventDefault();
                
                // Start page exit animation
                document.body.classList.add('page-exit');
                
                // Get the target URL
                let targetUrl;
                if (isInternal) {
                    targetUrl = href;
                } else {
                    // Extract URL from onclick attribute
                    const onclickAttr = this.getAttribute('onclick');
                    const urlMatch = onclickAttr.match(/['"]([^'"]*)['"]/);
                    targetUrl = urlMatch ? urlMatch[1] : '';
                }
                
                // Navigate after animation completes
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 300);
            }
        });
    });
    
    // Add fade-in effect for sections on page load
    const sections = document.querySelectorAll('.section, .activity');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        // Stagger the animations
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });
});

// Add this to your window object to handle browser back button
window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
        // Page was loaded from cache (back/forward button)
        document.body.classList.remove('page-exit');
        document.body.classList.add('page-transition');
    }
});




// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Toolbar button interactions
document.querySelectorAll('.toolbar-btn').forEach(button => {
    button.addEventListener('click', function() {
        // Add your specific button click actions here
        console.log(`Clicked: ${this.textContent}`);
        
        // Example: Could show a modal, navigate to a page, etc.
    });
});

// Optional: Add subtle animation to sections on scroll
const sections = document.querySelectorAll('.section');
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});