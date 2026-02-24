
// --- LOGIC & INTERACTIVITY ---

// Initialize Icons AFTER all DOM injections
lucide.createIcons();

// Mobile Menu Logic
const menuBtn = document.getElementById('menu-toggle');
const menuOverlay = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
let isMenuOpen = false;

function toggleMenu() {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
        // Open state
        menuOverlay.classList.remove('-translate-y-full', 'opacity-0', 'invisible');
        menuOverlay.classList.add('translate-y-0', 'opacity-100', 'visible');
        // Change icon to X
        menuBtn.innerHTML = '<i data-lucide="x" width="24" height="24"></i>';
    } else {
        // Closed state
        menuOverlay.classList.add('-translate-y-full', 'opacity-0', 'invisible');
        menuOverlay.classList.remove('translate-y-0', 'opacity-100', 'visible');
        // Change icon to Menu
        menuBtn.innerHTML = '<i data-lucide="menu" width="24" height="24"></i>';
    }
    lucide.createIcons();
}

menuBtn.addEventListener('click', toggleMenu);

// Smooth Scroll & Close Menu
function scrollToSection(e, id) {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
        // Directly close menu if open, without animation delay for the toggle itself
        if (isMenuOpen) {
            toggleMenu();
        }
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Active Link Highlighter on Scroll
window.addEventListener('scroll', () => {
    const sections = ['hero', 'services', 'projects', 'contact'];
    const scrollPosition = window.scrollY + 150;

    sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
            const offsetTop = element.offsetTop;
            const offsetHeight = element.offsetHeight;

            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                updateActiveNav(section);
            }
        }
    });
});

function updateActiveNav(activeId) {
    // Helper to reset classes
    const resetLink = (el) => {
        el.classList.remove('text-violet-400', 'font-bold', 'text-violet-500', 'bg-white/5', 'border-l-2', 'border-violet-500', 'rounded-l-none', 'bg-violet-600', 'border-violet-500');
        el.classList.add('text-slate-300');
    };

    // Desktop Links
    document.querySelectorAll('.nav-link').forEach(link => {
        resetLink(link);
        if (link.dataset.target === activeId) {
            link.classList.remove('text-slate-300');
            link.classList.add('text-violet-400', 'font-bold');
        }
    });

    // Desktop CTA
    const ctaBtn = document.getElementById('nav-cta-desktop');
    if(ctaBtn) {
        ctaBtn.classList.remove('bg-violet-600', 'text-white', 'border-violet-500');
        ctaBtn.classList.add('bg-white/10', 'text-white');
        if (activeId === portfolioData.nav.ctaLink) {
                ctaBtn.classList.remove('bg-white/10');
                ctaBtn.classList.add('bg-violet-600', 'border-violet-500');
        }
    }

    // Mobile Links
    document.querySelectorAll('.mobile-link, .mobile-cta').forEach(link => {
            resetLink(link);
            // Special check because CTA mobile is an <a> tag now directly in HTML with class mobile-cta
            const target = link.dataset.target || (link.getAttribute('href') ? link.getAttribute('href').substring(1) : '');
            if (target === activeId) {
            link.classList.remove('text-slate-300');
            link.classList.add('text-violet-500', 'font-bold', 'bg-white/5', 'border-l-2', 'border-violet-500', 'rounded-l-none');
            }
    });
}

// Intersection Observer for Fade In
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '50px' });

// Ensure newly injected elements are observed
// Delay slighty to ensure DOM is updated
setTimeout(() => {
    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
}, 100);

// --- PROJECT CAROUSEL LOGIC ---

let activeProjectId = null;
let visibleProjectIndex = 0;

function updateDots() {
    const dots = document.querySelectorAll('.project-dot');
    dots.forEach((dot, idx) => {
        const project = portfolioData.projects[idx];
        let isActive = false;

        if (activeProjectId !== null) {
            isActive = (activeProjectId === project.id);
        } else {
            isActive = (idx === visibleProjectIndex);
        }

        if (isActive) {
            dot.classList.remove('bg-slate-700', 'hover:bg-slate-600');
            dot.classList.add('bg-violet-500', 'scale-125');
        } else {
            dot.classList.add('bg-slate-700', 'hover:bg-slate-600');
            dot.classList.remove('bg-violet-500', 'scale-125');
        }
    });
}

// Scroll Handler untuk Carousel
projectsCarousel.addEventListener('scroll', () => {
    const scrollLeft = projectsCarousel.scrollLeft;
    const itemWidth = projectsCarousel.scrollWidth / portfolioData.projects.length;
    const newIndex = Math.round(scrollLeft / itemWidth);

    if (visibleProjectIndex !== newIndex) {
        visibleProjectIndex = newIndex;
        updateDots(); 
    }
});

function handleProjectClick(id) {
    const project = portfolioData.projects.find(p => p.id === id);
    const container = document.getElementById('project-details-container');
    const cards = document.querySelectorAll('.project-card');
    
    // Toggle Logic
    if (activeProjectId === id) {
        // Close Logic (Reset)
        container.classList.remove('open');
        activeProjectId = null;

        cards.forEach(c => {
            // Visual Reset
            c.classList.remove('border-violet-500', 'ring-4', 'ring-violet-500/20', 'scale-[1.02]');
            c.classList.add('border-white/10', 'hover:border-white/30');

            // Show Content & Gradient back
            const gradient = c.querySelector('.card-gradient');
            const content = c.querySelector('.card-content');
            if (gradient) gradient.classList.remove('opacity-0');
            if (content) content.classList.remove('opacity-0');

            // Reset Images Opacity
            const imgDefault = c.querySelector('.img-default');
            const imgSelected = c.querySelector('.img-selected');
            
            if(imgDefault) {
                imgDefault.classList.remove('opacity-0');
                imgDefault.classList.add('opacity-100');
            }
            if(imgSelected) {
                imgSelected.classList.remove('opacity-100');
                imgSelected.classList.add('opacity-0');
            }
        });

    } else {
        // Open Logic (Active)
        activeProjectId = id;

        // Update Detail Content
        document.getElementById('detail-title').textContent = project.title;
        document.getElementById('detail-link').href = project.webLink;
        document.getElementById('detail-category').textContent = project.category; 
        document.getElementById('detail-desc').textContent = project.description;
        document.getElementById('detail-result').textContent = project.result;

        const stackContainer = document.getElementById('detail-stack');
        stackContainer.innerHTML = '';
        project.stack.forEach(tech => {
            const span = document.createElement('span');
            span.className = "px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300";
            span.textContent = tech;
            stackContainer.appendChild(span);
        });

        container.classList.add('open');

        // Styling Active Card
        cards.forEach(c => {
            const gradient = c.querySelector('.card-gradient');
            const content = c.querySelector('.card-content');
            const imgDefault = c.querySelector('.img-default');
            const imgSelected = c.querySelector('.img-selected');
            const pId = Number(c.dataset.id);

            if (pId === id) {
                // Active Style
                c.classList.remove('border-white/10', 'hover:border-white/30');
                c.classList.add('border-violet-500', 'ring-4', 'ring-violet-500/20', 'scale-[1.02]');
                
                // HIDE overlay and content on active
                if (gradient) gradient.classList.add('opacity-0');
                if (content) content.classList.add('opacity-0');
                
                // Show Selected Image, Hide Default
                if(imgDefault) {
                    imgDefault.classList.remove('opacity-100');
                    imgDefault.classList.add('opacity-0');
                }
                if(imgSelected) {
                    imgSelected.classList.remove('opacity-0');
                    imgSelected.classList.add('opacity-100');
                }
            } else {
                // Inactive Style
                c.classList.add('border-white/10', 'hover:border-white/30');
                c.classList.remove('border-violet-500', 'ring-4', 'ring-violet-500/20', 'scale-[1.02]');

                // Show overlay and content on inactive
                if (gradient) gradient.classList.remove('opacity-0');
                if (content) content.classList.remove('opacity-0');
                
                // Reset Images
                if(imgDefault) {
                    imgDefault.classList.remove('opacity-0');
                    imgDefault.classList.add('opacity-100');
                }
                if(imgSelected) {
                    imgSelected.classList.remove('opacity-100');
                    imgSelected.classList.add('opacity-0');
                }
            }
        });
    }
    updateDots();
}

function scrollToProject(index) {
    const itemWidth = projectsCarousel.scrollWidth / portfolioData.projects.length;
    projectsCarousel.scrollTo({
        left: itemWidth * index,
        behavior: 'smooth'
    });
}

updateDots();
