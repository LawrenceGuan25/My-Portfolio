// Project data for modals
const projectsData = [
    {
        title: "Modern Web App",
        description: "A sleek web application focused on responsive design and smooth animations. Features include interactive UI components and modern glassmorphism effects.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/yourusername/modern-web-app",
        live: "https://modern-web-app.example.com"
    },
    {
        title: "Logic Evaluator",
        description: "A specialized tool built to evaluate logic expressions and functions. Perfect for testing boolean logic and understanding complex expressions.",
        tech: ["JavaScript", "Algorithm"],
        github: "https://github.com/yourusername/logic-evaluator",
        live: "https://logic-evaluator.example.com"
    },
    {
        title: "Portfolio Website",
        description: "An aesthetic and responsive portfolio showcasing projects and certifications. Features dark mode, smooth animations, and interactive elements.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/yourusername/portfolio",
        live: "https://yourportfolio.example.com"
    },
    {
        title: "Task Management System",
        description: "Complete task management solution with database integration and real-time updates. Includes user authentication and collaborative features.",
        tech: ["JavaScript", "Backend", "Database"],
        github: "https://github.com/yourusername/task-manager",
        live: "https://task-manager.example.com"
    }
];

// Certificate data for modal
const certificatesData = [
    {
        title: "IT Specialist: JavaScript",
        issuer: "Certiport",
        id: "33794035403",
        icon: "📜",
        link: "assets/Cert33794035403.pdf"
    },
    {
        title: "IT Specialist: Java",
        issuer: "Certiport",
        id: "32293845380",
        icon: "☕",
        link: "assets/Cert32293845380.pdf"
    },
    {
        title: "IC3 Digital Literacy",
        issuer: "GS6 Level 1, 2, & 3",
        id: "767937123",
        icon: "💻",
        link: "assets/Cert767937123.pdf"
    },
    {
        title: "Professional Communication",
        issuer: "Critical Career Skills",
        id: "47693423566",
        icon: "🗣️",
        link: "assets/Cert47693423566.pdf"
    },
    {
        title: "BSIT Student",
        issuer: "Currently Pursuing",
        id: "Networking & Web Development",
        icon: "🎓",
        link: "#education"
    },
    {
        title: "Continuous Learner",
        issuer: "Self-Taught & Dedicated",
        id: "Always improving skills",
        icon: "🚀",
        link: "#skills"
    }
];

// 0. Custom Cursor
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    const hoverables = document.querySelectorAll('a, button, .card, .info-card, .hobby-card');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
    });
}

// 0.1 Interactive 3D Tilt Effect
function init3DTilt() {
    const cards = document.querySelectorAll('.card, .info-card, .cert-card, .hobby-card');
    
    // Disable tilt on touch devices for performance
    if (window.matchMedia("(pointer: coarse)").matches) return;
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// 0.1 Music Player Functionality
function initMusicPlayer() {
    const audio = document.getElementById('bgMusic');
    const playBtn = document.getElementById('playPauseBtn');
    let isPlaying = false;

    if (!playBtn || !audio) return;

    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        } else {
            audio.play().catch(e => console.log("Auto-play prevented by browser. User interaction required."));
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }
        isPlaying = !isPlaying;
    });

    // Lower volume for chill vibes
    audio.volume = 0.3;
}

// Simple throttle function for scroll events
function throttle(fn, wait) {
    let time = Date.now();
    return function() {
        if ((time + wait - Date.now()) < 0) {
            fn();
            time = Date.now();
        }
    }
}

// 0.2 Hero Parallax
function initHeroParallax() {
    const hero = document.querySelector('.hero');
    const profile = document.querySelector('.profile-wrap');

    window.addEventListener('scroll', throttle(() => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            profile.style.transform = `translateY(${scrolled * 0.3}px)`;
            hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
        }
    }, 10));
}

// 0. Page Loader
function initPageLoader() {
    const loader = document.querySelector('.page-loader');
    const loaderContent = document.querySelector('.loader-content');
    const loaderCircle = document.querySelector('.loader-circle');
    if (!loader) return;

    // Create falling particles
    const icons = ['fa-leaf', 'fa-seedling', 'fa-snowflake'];
    const particles = [];

    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'loader-particle';
        p.innerHTML = `<i class="fa-solid ${icons[Math.floor(Math.random() * icons.length)]}"></i>`;
        p.style.left = Math.random() * 100 + 'vw';
        p.style.top = '-50px';
        p.style.color = 'var(--accent-teal)';
        p.style.opacity = Math.random() * 0.5 + 0.2;
        p.style.fontSize = (Math.random() * 10 + 15) + 'px';
        
        // Animate falling
        const duration = 2000 + Math.random() * 3000;
        p.animate([
            { transform: `translateY(0) rotate(0deg)` },
            { transform: `translateY(110vh) rotate(360deg)` }
        ], { duration: duration, iterations: Infinity });

        loader.appendChild(p);
        particles.push(p);
    }

    window.addEventListener('load', () => {
        setTimeout(() => {
            // 1. Gathering Phase
            particles.forEach(p => p.classList.add('gathering'));
            loaderCircle.classList.add('gathering');
            
            setTimeout(() => {
                // 2. Explosion Phase
                loader.classList.add('exploding');
                loaderCircle.classList.add('exploding');
                
                setTimeout(() => {
                    // 3. Final Reveal
                    loader.classList.add('fade-out');
                    document.body.style.overflow = '';
                }, 400);
            }, 600);
        }, 800); // Reduced initial wait for faster perceived speed
    });
}

// 0.5. Scroll Progress Bar
function initScrollProgress() {
    window.addEventListener('scroll', () => {
        const progressBar = document.querySelector('.scroll-progress-bar');
        if (progressBar) {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        }
    });
}

// 1. Fade-in effect on scroll
const faders = document.querySelectorAll('.fade-in');
const appearOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('appear');
        appearOnScroll.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// 2. Mobile Navigation Toggle
function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// 3. Scroll to Top Button
function initScrollToTop() {
    const scrollBtn = document.querySelector('.scroll-top-btn');
    if (!scrollBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// 4. Dark Mode Toggle
function initDarkMode() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;

    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'light' ? '🌙' : '☀️'; // Set initial icon

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeToggle.textContent = newTheme === 'light' ? '🌙' : '☀️';
    });
}

// 5. Active Navigation Highlighting
function initActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    const navOptions = {
        threshold: 0.4,
        rootMargin: "-50px 0px -50px 0px"
    };

    const navObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`a[href="#${entry.target.id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, navOptions);

    sections.forEach(section => navObserver.observe(section));
}

// 6. Project Filtering
function initProjectFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            cards.forEach(card => {
                if (filter === 'all' || card.dataset.category.includes(filter)) { // Use includes for broader matching
                    card.style.display = 'block';
                    setTimeout(() => card.classList.add('show'), 10);
                } else {
                    card.classList.remove('show');
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });
}

// 7. Copy Email to Clipboard
function initCopyEmail() {
    const copyBtns = document.querySelectorAll('.copy-email');

    copyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const email = btn.dataset.email;
            navigator.clipboard.writeText(email).then(() => {
                const originalHTML = btn.innerHTML; // Store original HTML to preserve icon
                btn.innerHTML = '✓ Copied!';
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy email: ', err);
                alert('Failed to copy email. Please try again or copy manually.');
            });
        });
    });
}

// 8. Animated Counter for Stats
function initCounter() {
    const counters = document.querySelectorAll('.counter-num');
    const counterOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.textContent);
                const increment = target / 30;
                let current = 0;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        entry.target.textContent = target;
                        entry.target.classList.add('counted');
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(current);
                    }
                }, 30);

                counterObserver.unobserve(entry.target);
            }
        });
    }, counterOptions);

    counters.forEach(counter => counterObserver.observe(counter));
}

// 9. Animated Skill Bars
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillOptions = {
        threshold: 0.5
    };

    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const targetWidth = entry.target.style.width;
                entry.target.style.width = '0';
                entry.target.classList.add('animated');

                setTimeout(() => {
                    entry.target.style.width = targetWidth;
                }, 100);

                skillObserver.unobserve(entry.target);
            }
        });
    }, skillOptions);

    skillBars.forEach(bar => skillObserver.observe(bar));
}

// 10. Project Modal
function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.querySelector('.modal-close');
    const viewBtns = document.querySelectorAll('.view-project-btn');

    if (!modal) return;

    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectIndex = parseInt(btn.dataset.project); // Parse to integer
            const project = projectsData[projectIndex];

            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDescription').textContent = project.description;

            const techContainer = document.getElementById('modalTech');
            techContainer.innerHTML = project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('');

            document.getElementById('modalGithub').href = project.github;
            document.getElementById('modalLive').href = project.live;

            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
            document.body.style.overflow = ''; // Restore scrolling
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = ''; // Restore scrolling
        }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }
    });
}

// 10.5 Certificate Modal
function initCertificateModal() {
    const modal = document.getElementById('certModal');
    const closeBtn = document.getElementById('certModalClose');
    const viewBtns = document.querySelectorAll('.view-cert-btn');

    if (!modal) return;

    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const certIndex = parseInt(btn.dataset.cert);
            const cert = certificatesData[certIndex];

            document.getElementById('certModalIcon').textContent = cert.icon;
            document.getElementById('certModalTitle').textContent = cert.title;
            document.getElementById('certModalIssuer').textContent = cert.issuer;
            document.getElementById('certModalId').textContent = cert.id;
            
            const idRow = document.getElementById('certModalIdRow');
            if(cert.link.startsWith('#')) {
                idRow.style.display = 'none';
            } else {
                idRow.style.display = 'block';
            }

            document.getElementById('certModalLink').href = cert.link;

            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });

    closeBtn?.addEventListener('click', () => {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }
    });
}

// 11. Keyboard Shortcuts
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key.toLowerCase()) {
                case 'd':
                    e.preventDefault();
                    document.querySelector('.theme-toggle').click();
                    break;
                case 'h':
                    e.preventDefault();
                    window.location.hash = '#home';
                    break;
            }
        }
    });
}

// Initialize all functions
document.addEventListener('DOMContentLoaded', () => {
    initPageLoader();
    initScrollProgress();
    initMobileNav();
    initScrollToTop();
    initDarkMode();
    initActiveNav();
    initProjectFilter();
    initCopyEmail();
    initCounter();
    initSkillBars();
    initProjectModal();
    initCertificateModal();
    initKeyboardShortcuts();
    initCustomCursor();
    initMusicPlayer();
    initHeroParallax();
    init3DTilt();
    initFloatingNature();
});

// 12. Floating Nature Elements
function initFloatingNature() {
    const container = document.querySelector('.floating-shapes');
    if (!container) return;
    
    const icons = ['fa-leaf', 'fa-snowflake', 'fa-wind'];
    
    for (let i = 0; i < 15; i++) {
        const el = document.createElement('div');
        el.className = 'nature-element';
        el.innerHTML = `<i class="fa-solid ${icons[Math.floor(Math.random() * icons.length)]}"></i>`;
        
        el.style.left = Math.random() * 95 + 'vw';
        el.style.top = (Math.random() * 100 + 100) + 'vh';
        el.style.animation = `float ${5 + Math.random() * 10}s linear infinite`;
        el.style.color = 'var(--accent-teal)';
        el.style.opacity = 0.2 + Math.random() * 0.4;
        
        container.appendChild(el);
    }
}