


(function renderHeroSection(){
    const heroImgTags = document.getElementsByClassName("hero-img")
    const heroNameTags = document.getElementsByClassName("hero-name")
    const heroPositionTags = document.getElementsByClassName("hero-position")
    const heroDescriptionTags = document.getElementsByClassName("hero-description")
    
    for(let i = 0; i < heroNameTags.length; i++){
        heroImgTags[i].src = portfolioData.hero.img
        heroNameTags[i].textContent = portfolioData.hero.fullName.replace(" ", "\n")
        heroPositionTags[i].textContent = portfolioData.hero.position
    }
    heroDescriptionTags[0].textContent = portfolioData.hero.description
})()


// Helper function to get template and clone
function createFromTemplate(templateId) {
    const template = document.getElementById(templateId);
    return template ? template.content.cloneNode(true) : null;
}

// 1. Render Nav Links
const desktopNav = document.getElementById('desktop-nav');
const mobileNav = document.getElementById('mobile-menu');
// CTA Buttons (Pre-existing in HTML now, attach event listeners)
document.getElementById('nav-cta-desktop').onclick = (e) => scrollToSection(e, portfolioData.nav.ctaLink);
document.getElementById('nav-cta-mobile').onclick = (e) => scrollToSection(e, portfolioData.nav.ctaLink);

portfolioData.nav.links.forEach(link => {
    // Desktop
    const desktopNode = createFromTemplate('template-nav-desktop');
    const dLink = desktopNode.querySelector('a');
    dLink.href = `#${link.href}`;
    dLink.textContent = link.name;
    dLink.dataset.target = link.href;
    dLink.onclick = (e) => scrollToSection(e, link.href);
    
    // Insert before CTA button
    desktopNav.insertBefore(desktopNode, desktopNav.lastElementChild);

    // Mobile
    const mobileNode = createFromTemplate('template-nav-mobile');
    const mLink = mobileNode.querySelector('a');
    mLink.href = `#${link.href}`;
    mLink.textContent = link.name;
    mLink.dataset.target = link.href;
    mLink.onclick = (e) => scrollToSection(e, link.href);

    // Insert before CTA button
    mobileNav.insertBefore(mobileNode, mobileNav.lastElementChild);
});

// 2. Render Skills Marquee
function renderSkills(containerId, customList = null) {
    const container = document.getElementById(containerId);
    if (!container) return; 

    const list = customList || portfolioData.skills;
    const multiplier = customList ? 4 : 2;
    let marqueeContent = [];
    for(let i=0; i<multiplier; i++) {
        marqueeContent = [...marqueeContent, ...list];
    }
    
    marqueeContent.forEach(skill => {
        const node = createFromTemplate('template-skill-badge');
        const icon = node.querySelector('.icon-lucide');
        const text = node.querySelector('.skill-name');
        
        icon.setAttribute('data-lucide', skill.icon);
        text.textContent = skill.name;
        
        container.appendChild(node);
    });
}

renderSkills('expertise-skill-marquee-desktop');

const half = Math.ceil(portfolioData.skills.length / 2);
const skillsPart1 = portfolioData.skills.slice(0, half);
const skillsPart2 = portfolioData.skills.slice(half);

renderSkills('expertise-skill-marquee-mobile-1', skillsPart1);
renderSkills('expertise-skill-marquee-mobile-2', skillsPart2);


// 3. Render Services
const servicesList = document.getElementById('services-list');
portfolioData.services.forEach((service, idx) => {
    const node = createFromTemplate('template-service-card');
    
    // Set delay directly on the wrapper div
    const wrapper = node.querySelector('.reveal-on-scroll');
    wrapper.style.transitionDelay = `${idx * 150}ms`;

    node.querySelector('.icon-lucide').setAttribute('data-lucide', service.icon);
    node.querySelector('.card-title').textContent = service.title;
    node.querySelector('.card-desc').textContent = service.desc;

    servicesList.appendChild(node);
});

// 4. Render Projects
const projectsCarousel = document.getElementById('projects-carousel');
const projectDots = document.getElementById('project-dots');

portfolioData.projects.forEach((project, idx) => {
    // Card
    const cardNode = createFromTemplate('template-project-card');
    const cardRoot = cardNode.querySelector('.project-card');
    
    cardRoot.dataset.id = project.id;
    cardRoot.onclick = () => handleProjectClick(project.id);

    const imgDefault = cardNode.querySelector('.img-default');
    imgDefault.src = project.img;
    imgDefault.alt = project.title;

    const imgSelected = cardNode.querySelector('.img-selected');
    imgSelected.src = project.imgSelected;
    imgSelected.alt = `${project.title} Detail`;

    cardNode.querySelector('.project-category').textContent = project.category;
    cardNode.querySelector('.project-title').textContent = project.title;

    projectsCarousel.appendChild(cardNode);

    // Add spacer if last item
    if (idx === portfolioData.projects.length - 1) {
        const spacer = document.createElement('div');
        spacer.className = "shrink-0 w-6";
        projectsCarousel.appendChild(spacer);
    }

    // Dot
    const dotNode = createFromTemplate('template-project-dot');
    const dotBtn = dotNode.querySelector('button');
    dotBtn.onclick = () => scrollToProject(idx);
    dotBtn.setAttribute('aria-label', `View project ${project.title}`);
    dotBtn.dataset.index = idx;
    
    projectDots.appendChild(dotNode);
});

// 5. Render Contact Data
const { contact } = portfolioData;
const titleParts = contact.title.split('\n');

// Helper to set title HTML safely
const setTitleHtml = (elementId) => {
    const el = document.getElementById(elementId);
    if(el) {
        // Clear existing
        el.textContent = ""; 
        // Reconstruct safely
        const part1 = document.createTextNode(titleParts[0] + " ");
        const br = document.createElement('br');
        const span = document.createElement('span');
        span.className = "text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400";
        span.textContent = titleParts[1];
        
        el.appendChild(part1);
        el.appendChild(br);
        el.appendChild(span);
    }
};

// Populate Mobile Contact
setTitleHtml('contact-title-mobile');
document.getElementById('contact-subtitle-mobile').textContent = contact.subtitle;
document.getElementById('contact-email-text').textContent = contact.email;
document.getElementById('contact-email-btn').href = `mailto:${contact.email}`;

// Populate Desktop Contact
setTitleHtml('contact-title-desktop');
document.getElementById('contact-subtitle-desktop').textContent = contact.subtitle;
// Desktop Form logic is static in HTML

// Render Socials (Helper function for both containers)
function renderSocials(containerId) {
    const container = document.getElementById(containerId);
    if(!container) return;

    contact.socials.forEach(social => {
        const node = createFromTemplate('template-social-link');
        const link = node.querySelector('a');
        link.href = social.url;
        
        const icons = node.querySelectorAll('.icon-lucide, .icon-lucide-mobile');
        icons.forEach(i => i.setAttribute('data-lucide', social.icon));
        
        node.querySelector('.social-name').textContent = social.name;
        container.appendChild(node);
    });
}

renderSocials('contact-socials-mobile');
renderSocials('contact-socials-desktop');

// Footer
document.getElementById('footer-container').textContent = contact.copyright;


