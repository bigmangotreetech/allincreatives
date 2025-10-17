// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNavbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all work items
document.querySelectorAll('.fade-in-on-scroll').forEach(item => {
    observer.observe(item);
});

// Video play on hover
document.querySelectorAll('.work-video').forEach(video => {
    const container = video.closest('.video-container');
    
    container.addEventListener('mouseenter', function() {
        video.play();
    });
    
    container.addEventListener('mouseleave', function() {
        video.pause();
    });
});

// More Info button click handler with micro-animation (for buttons, not links)
document.querySelectorAll('.btn-more-info[data-project]').forEach(button => {
    button.addEventListener('click', function(e) {
        const projectId = this.getAttribute('data-project');
        
        // Create ripple effect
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
        
        console.log('More info for project:', projectId);
    });
});

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .btn-more-info {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.5}px) scale(1)`;
    }
});

// Add hover effect to navbar links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Animate work items with stagger effect
function animateWorkItems() {
    const workItems = document.querySelectorAll('.work-item');
    workItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.transitionDelay = `${index * 0.2}s`;
        }, 100);
    });
}

// Call animation on page load
window.addEventListener('load', animateWorkItems);

// Add cursor trail effect (optional micro-animation)
let cursorTrail = [];
const trailLength = 5;

document.addEventListener('mousemove', function(e) {
    cursorTrail.push({ x: e.clientX, y: e.clientY });
    
    if (cursorTrail.length > trailLength) {
        cursorTrail.shift();
    }
});

// Loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            if (navLink) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                navLink.classList.add('active');
            }
        }
    });
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);
    
    if (konamiCode.join('').includes(konamiSequence.join(''))) {
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// Contact Form Enhancements
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    // Add focus animations to form inputs
    const formInputs = contactForm.querySelectorAll('.custom-input');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('input-focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('input-focused');
        });
        
        // Add floating label effect
        input.addEventListener('input', function() {
            if (this.value.length > 0) {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
    });
    
    // Add submit animation
    contactForm.addEventListener('submit', function(e) {
        const submitBtn = this.querySelector('.btn-submit');
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
        submitBtn.disabled = true;
    });
}

// Auto-dismiss flash messages after 5 seconds
document.addEventListener('DOMContentLoaded', function() {
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 5000);
    });
});

// Campaign video play functionality
document.addEventListener('DOMContentLoaded', function() {
    // Main campaign hero video functionality
    const campaignVideoContainer = document.querySelector('.campaign-video-container');
    if (campaignVideoContainer) {
        const campaignVideo = campaignVideoContainer.querySelector('.campaign-video');
        const campaignThumbnail = campaignVideoContainer.querySelector('.campaign-thumbnail');
        const campaignPlayOverlay = campaignVideoContainer.querySelector('.video-play-overlay');
        
        if (campaignVideo && campaignThumbnail && campaignPlayOverlay) {
            // Click on play button
            campaignPlayOverlay.addEventListener('click', function() {
                campaignThumbnail.style.display = 'none';
                campaignVideo.style.display = 'block';
                campaignVideo.play();
                campaignPlayOverlay.style.opacity = '0';
                campaignPlayOverlay.style.pointerEvents = 'none';
            });
            
            // Click on video to pause
            campaignVideo.addEventListener('click', function() {
                if (!campaignVideo.paused) {
                    campaignVideo.pause();
                    campaignPlayOverlay.style.opacity = '1';
                    campaignPlayOverlay.style.pointerEvents = 'auto';
                } else {
                    campaignVideo.play();
                    campaignPlayOverlay.style.opacity = '0';
                    campaignPlayOverlay.style.pointerEvents = 'none';
                }
            });
            
            // Show play button when video ends
            campaignVideo.addEventListener('ended', function() {
                campaignPlayOverlay.style.opacity = '1';
                campaignPlayOverlay.style.pointerEvents = 'auto';
                campaignThumbnail.style.display = 'block';
                campaignVideo.style.display = 'none';
            });
            
            // Show play button when video is paused
            campaignVideo.addEventListener('pause', function() {
                campaignPlayOverlay.style.opacity = '1';
                campaignPlayOverlay.style.pointerEvents = 'auto';
            });
            
            // Hide play button when video is playing
            campaignVideo.addEventListener('play', function() {
                campaignPlayOverlay.style.opacity = '0';
                campaignPlayOverlay.style.pointerEvents = 'none';
            });
        }
    }
    
    // Section video functionality
    const videoContainers = document.querySelectorAll('.campaign-video-frame');
    
    videoContainers.forEach(container => {
        const video = container.querySelector('.section-video');
        const playOverlay = container.querySelector('.video-play-overlay');
        
        if (video && playOverlay) {
            // Click on play button
            playOverlay.addEventListener('click', function() {
                video.play();
                playOverlay.style.opacity = '0';
                playOverlay.style.pointerEvents = 'none';
            });
            
            // Click on video to pause
            video.addEventListener('click', function() {
                if (!video.paused) {
                    video.pause();
                    playOverlay.style.opacity = '1';
                    playOverlay.style.pointerEvents = 'auto';
                } else {
                    video.play();
                    playOverlay.style.opacity = '0';
                    playOverlay.style.pointerEvents = 'none';
                }
            });
            
            // Show play button when video ends
            video.addEventListener('ended', function() {
                playOverlay.style.opacity = '1';
                playOverlay.style.pointerEvents = 'auto';
            });
            
            // Show play button when video is paused
            video.addEventListener('pause', function() {
                playOverlay.style.opacity = '1';
                playOverlay.style.pointerEvents = 'auto';
            });
            
            // Hide play button when video is playing
            video.addEventListener('play', function() {
                playOverlay.style.opacity = '0';
                playOverlay.style.pointerEvents = 'none';
            });
        }
    });
});

