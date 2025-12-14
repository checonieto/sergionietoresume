// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            const icon = this.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                document.body.style.overflow = 'hidden';
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                    document.body.style.overflow = '';
                }
            });
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Scroll animation for timeline items
    function animateOnScroll() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (itemTop < windowHeight - 100) {
                item.classList.add('visible');
            }
        });
    }
    
    // Initial call and scroll event listener
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);
    
    // Active navigation link based on scroll position
    function setActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav a');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Initial call and scroll event listener for active nav
    setActiveNavLink();
    window.addEventListener('scroll', setActiveNavLink);
    
    // Add hover effect to skill tags
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            if (!this.classList.contains('highlight')) {
                this.style.backgroundColor = '#f0f0f0';
            }
        });
        
        tag.addEventListener('mouseleave', function() {
            if (!this.classList.contains('highlight')) {
                this.style.backgroundColor = '';
            }
        });
    });
    
    // Add hover effect to topic tags
    const topicTags = document.querySelectorAll('.topic-tag');
    topicTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Email button functionality
    const emailBtn = document.querySelector('.btn-email');
    if (emailBtn) {
        emailBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const subject = "Conference Speaking Inquiry - Sergio Nieto";
            const body = "Dear Sergio,\n\nI would like to inquire about having you speak at our event. Please provide me with more information about your availability and speaking topics.\n\nBest regards,\n[Your Name]";
            const mailtoLink = `mailto:checonietoh@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            window.open(mailtoLink, '_blank');
        });
    }
    
    // LinkedIn button functionality
    const linkedinBtn = document.querySelector('.social-links a[href*="linkedin"]');
    if (linkedinBtn) {
        linkedinBtn.addEventListener('click', function(e) {
            // Open in new tab
            this.setAttribute('target', '_blank');
            this.setAttribute('rel', 'noopener noreferrer');
            
            // Optional: Track LinkedIn click
            console.log('LinkedIn profile opened');
        });
    }
    
    // Profile picture hover effect
    const profileFrame = document.querySelector('.profile-frame');
    if (profileFrame) {
        profileFrame.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.03)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        });
        
        profileFrame.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
        });
    }
    
    // Image fallback handling
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.log(`Image failed to load: ${this.src}`);
            
            // If profile picture fails to load
            if (this.classList.contains('profile-pic')) {
                this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><circle cx="150" cy="150" r="150" fill="%23C62828"/><text x="150" y="160" font-size="80" text-anchor="middle" fill="white" font-family="Arial, sans-serif">SN</text></svg>';
            } 
            // If UBC logo fails to load
            else if (this.src.includes('ubc.jpg')) {
                const parent = this.parentElement;
                parent.innerHTML = '<div class="edu-icon-fallback"><i class="fas fa-graduation-cap"></i></div>';
                parent.style.backgroundColor = 'var(--red)';
            }
            // If other logos fail to load
            else if (this.parentElement.classList.contains('company-logo') || 
                      this.parentElement.classList.contains('edu-logo')) {
                const parent = this.parentElement;
                parent.innerHTML = '<div class="logo-fallback"><i class="fas fa-building"></i></div>';
                parent.style.backgroundColor = 'var(--light-gray)';
                parent.style.color = 'var(--dark-blue)';
                parent.style.display = 'flex';
                parent.style.alignItems = 'center';
                parent.style.justifyContent = 'center';
                parent.style.fontSize = '1.5rem';
            }
        });
    });
    
    // Console log for debugging
    console.log('Sergio Nieto Portfolio Website Loaded Successfully');
    console.log('Contact email: checonietoh@gmail.com');
    console.log('LinkedIn: https://www.linkedin.com/in/sergionieto/');
});