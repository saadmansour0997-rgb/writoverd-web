// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProjectsFromStorage();
    loadClientsFromStorage();
    setupNavigation();
    setupStorageListener();
    setupProjectFilters();
    setupSPANavigation();
    
    // Get initial section from URL or hash
    const initialSection = window.location.hash.substring(1) || 'home';
    navigateToSection(initialSection);
    
    // Poll for changes every 1 second
    setInterval(checkForProjectUpdates, 1000);
    setInterval(checkForClientUpdates, 1000);
});

// Setup Single Page Application Navigation
function setupSPANavigation() {
    // Logo click - navigate to projects
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('projects');
            window.history.pushState({ section: 'projects' }, '', '#projects');
        });
        logo.style.cursor = 'pointer';
    }
    
    // Nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            navigateToSection(section);
            
            // Update URL
            window.history.pushState({ section }, '', `#${section}`);
            
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            const hamburger = document.querySelector('.hamburger');
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Dropdown category links
    const dropdownLinks = document.querySelectorAll('.dropdown-menu a[data-category]');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.getAttribute('data-category');
            navigateToSection('projects');
            filterProjectsByCategory(category);
            window.history.pushState({ section: 'projects' }, '', '#projects');
        });
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', (e) => {
        const section = e.state?.section || 'home';
        navigateToSection(section);
    });
}

// Navigate to a specific section
function navigateToSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('hidden');
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        targetSection.classList.add('active');
        
        // Scroll to top smoothly
        setTimeout(() => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }, 100);
    }
    
    // Update active nav link
    updateActiveNavLink(sectionId);
}

// Update active navigation link
function updateActiveNavLink(sectionId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });
}

// Setup project category filters
function setupProjectFilters() {
    const dropdownLinks = document.querySelectorAll('.dropdown-menu a[data-category]');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.getAttribute('data-category');
            filterProjectsByCategory(category);
        });
    });
}

// Filter projects by category
function filterProjectsByCategory(category) {
    const projects = JSON.parse(localStorage.getItem('projects')) || getDefaultProjects();
    const categoriesContainer = document.getElementById('projects-categories');
    
    if (!categoriesContainer) return;
    
    let filteredProjects = projects;
    
    if (category !== 'all') {
        filteredProjects = projects.filter(p => p.category === category);
    }
    
    // Define all categories
    const categories = [
        { id: 'montage', label: 'المونتاج والفيديو', icon: 'fas fa-film' },
        { id: 'design', label: 'التصميم', icon: 'fas fa-palette' },
        { id: 'education', label: 'المنصات التعليمية', icon: 'fas fa-book' },
        { id: 'social', label: 'إدارة السوشيال ميديا', icon: 'fab fa-facebook' },
        { id: 'seo', label: 'تحسين محركات البحث', icon: 'fas fa-search' }
    ];
    
    let html = '';
    
    categories.forEach(cat => {
        const categoryProjects = filteredProjects.filter(p => p.category === cat.id);
        
        if (categoryProjects.length > 0) {
            html += `
                <div class="category-section">
                    <div class="category-header">
                        <i class="${cat.icon}"></i>
                        <h3>${cat.label}</h3>
                    </div>
                    <div class="projects-grid">
                        ${categoryProjects.map(project => `
                            <div class="project-card" onclick="openProjectModal(${JSON.stringify(project).replace(/"/g, '&quot;')})">
                                <div class="project-image">
                                    ${project.coverImage ? `<img src="${project.coverImage}" alt="${project.title}">` : `<span class="project-image-emoji">${project.icon}</span>`}
                                </div>
                                <h3>${project.title}</h3>
                                <p>${project.description}</p>
                                <div class="project-meta">
                                    ${project.images && project.images.length > 0 ? `<span class="meta-badge"><i class="fas fa-images"></i> ${project.images.length} صور</span>` : ''}
                                    ${project.video ? `<span class="meta-badge"><i class="fas fa-video"></i> فيديو</span>` : ''}
                                </div>
                                <span class="tech-tag">${project.category}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
    });
    
    categoriesContainer.innerHTML = html;
}

// Get default projects
function getDefaultProjects() {
    return [
        {
            id: 1,
            title: 'منصة التجارة الإلكترونية',
            description: 'تطوير منصة تجارة إلكترونية متكاملة مع نظام دفع آمن',
            category: 'montage',
            icon: '🛒',
            coverImage: ''
        },
        {
            id: 2,
            title: 'لوحة تحليل البيانات',
            description: 'نظام تحليل بيانات متقدم مع تقارير فورية وشاملة',
            category: 'design',
            icon: '📊',
            coverImage: ''
        },
        {
            id: 3,
            title: 'تطبيق إدارة الفريق',
            description: 'تطبيق متكامل لإدارة المشاريع والفريق بكفاءة',
            category: 'education',
            icon: '👥',
            coverImage: ''
        }
    ];
}

// Listen to storage changes from other tabs/windows
function setupStorageListener() {
    window.addEventListener('storage', (e) => {
        if (e.key === 'projects') {
            loadProjectsFromStorage();
            showUpdateNotification();
        }
    });
}

// Check for project updates via polling
let lastProjectsHash = '';
let lastClientsHash = '';

function checkForProjectUpdates() {
    const defaultProjects = getDefaultProjects();

    const currentProjects = JSON.parse(localStorage.getItem('projects')) || defaultProjects;
    const currentHash = JSON.stringify(currentProjects);
    
    if (currentHash !== lastProjectsHash) {
        lastProjectsHash = currentHash;
        loadProjectsFromStorage();
        showUpdateNotification();
    }
}

// Check for client updates via polling
function checkForClientUpdates() {
    const defaultClients = [
        { id: 1, name: 'شركة تقنية رائدة', logo: '' },
        { id: 2, name: 'متجر إلكتروني معروف', logo: '' },
        { id: 3, name: 'شركة استشارات', logo: '' },
        { id: 4, name: 'شركة تسويق رقمي', logo: '' }
    ];

    const currentClients = JSON.parse(localStorage.getItem('clients')) || defaultClients;
    const currentHash = JSON.stringify(currentClients);
    
    if (currentHash !== lastClientsHash) {
        lastClientsHash = currentHash;
        loadClientsFromStorage();
        showUpdateNotification();
    }
}

// Load projects from localStorage
function loadProjectsFromStorage() {
    const defaultProjects = getDefaultProjects();
    const projects = JSON.parse(localStorage.getItem('projects')) || defaultProjects;
    displayProjectsByCategories(projects);
}

// Display projects organized by categories
function displayProjectsByCategories(projects) {
    const categoriesContainer = document.getElementById('projects-categories');
    
    if (!categoriesContainer) return;
    
    // Define all categories
    const categories = [
        { id: 'montage', label: 'المونتاج والفيديو', icon: 'fas fa-film' },
        { id: 'design', label: 'التصميم', icon: 'fas fa-palette' },
        { id: 'education', label: 'المنصات التعليمية', icon: 'fas fa-book' },
        { id: 'social', label: 'إدارة السوشيال ميديا', icon: 'fab fa-facebook' },
        { id: 'seo', label: 'تحسين محركات البحث', icon: 'fas fa-search' }
    ];
    
    let html = '';
    
    categories.forEach(category => {
        const categoryProjects = projects.filter(p => p.category === category.id);
        
        if (categoryProjects.length > 0) {
            html += `
                <div class="category-section">
                    <div class="category-header">
                        <i class="${category.icon}"></i>
                        <h3>${category.label}</h3>
                    </div>
                    <div class="projects-grid">
                        ${categoryProjects.map(project => {
                            let projectContent = '';
                            
                            // إذا كان هناك صورة غلاف
                            if (project.coverImage && project.coverImage.startsWith('data:')) {
                                projectContent = `<img src="${project.coverImage}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">`;
                            } else if (project.coverImage) {
                                projectContent = `<img src="${project.coverImage}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">`;
                            } else {
                                projectContent = `<span class="project-image-emoji">${project.icon}</span>`;
                            }
                            
                            return `
                                <div class="project-card" onclick="openProjectModal(${JSON.stringify(project).replace(/"/g, '&quot;')})">
                                    <div class="project-image">
                                        ${projectContent}
                                    </div>
                                    <h3>${project.title}</h3>
                                    <p>${project.description}</p>
                                    <div class="project-meta">
                                        ${project.images && project.images.length > 0 ? `<span class="meta-badge"><i class="fas fa-images"></i> ${project.images.length} صور</span>` : ''}
                                        ${project.video ? `<span class="meta-badge"><i class="fas fa-video"></i> فيديو</span>` : ''}
                                    </div>
                                    <span class="tech-tag">${project.category}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
    });
    
    categoriesContainer.innerHTML = html;
}

// Check for client updates via polling
function checkForClientUpdates() {
    const defaultClients = [
        { id: 1, name: 'شركة تقنية رائدة', logo: '' },
        { id: 2, name: 'متجر إلكتروني معروف', logo: '' },
        { id: 3, name: 'شركة استشارات', logo: '' },
        { id: 4, name: 'شركة تسويق رقمي', logo: '' },
        { id: 5, name: 'شركة توزيع', logo: '' },
        { id: 6, name: 'شركة خدمات', logo: '' }
    ];

    const currentClients = JSON.parse(localStorage.getItem('clients')) || defaultClients;
    const currentHash = JSON.stringify(currentClients);
    
    if (currentHash !== lastClientsHash) {
        lastClientsHash = currentHash;
        loadClientsFromStorage();
        showUpdateNotification();
    }
}

// Load clients from localStorage
function loadClientsFromStorage() {
    const defaultClients = [
        { id: 1, name: 'شركة تقنية رائدة', logo: '' },
        { id: 2, name: 'متجر إلكتروني معروف', logo: '' },
        { id: 3, name: 'شركة استشارات', logo: '' },
        { id: 4, name: 'شركة تسويق رقمي', logo: '' },
        { id: 5, name: 'شركة توزيع', logo: '' },
        { id: 6, name: 'شركة خدمات', logo: '' }
    ];

    const clients = JSON.parse(localStorage.getItem('clients')) || defaultClients;
    const clientsContainer = document.getElementById('clients-container');
    
    if (clientsContainer) {
        // Duplicate clients for infinite scroll effect
        const clientsHTML = clients.map(client => `
            <div class="client-item">
                ${client.logo ? `<img src="${client.logo}" alt="${client.name}" class="client-logo-img">` : ''}
                <span>${client.name}</span>
            </div>
        `).join('');
        
        clientsContainer.innerHTML = clientsHTML + clientsHTML;
    }
}

// Show update notification
function showUpdateNotification() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #5a005a, #8b2d8b);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(90, 0, 90, 0.3);
        z-index: 2000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    notification.innerHTML = '✅ تم تحديث المشاريع من لوحة التحكم';
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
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
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
if (!document.head.querySelector('style[data-animations]')) {
    style.setAttribute('data-animations', 'true');
    document.head.appendChild(style);
}

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when link is clicked
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    }
});

// Form submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // Show success message
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'تم إرسال الرسالة بنجاح!';
        submitBtn.style.background = '#10b981';
        
        // Reset form
        contactForm.reset();
        
        // Restore button after 3 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
        }, 3000);
    });
}

// Scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards and other elements
document.querySelectorAll('.service-card, .project-card, .stat, .info-box').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Counter animation
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Trigger counter animation when stats are visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const h3 = entry.target.querySelector('h3');
            if (h3 && !h3.dataset.animated) {
                const number = parseInt(h3.textContent);
                animateCounter(h3, number);
                h3.dataset.animated = 'true';
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-box, .stat').forEach(el => {
    statsObserver.observe(el);
});

// Add active class to navigation based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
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

        setTimeout(() => ripple.remove(), 600);
    });
});

// Initialize tooltips if needed
document.querySelectorAll('[title]').forEach(el => {
    el.addEventListener('mouseenter', () => {
        // Simple tooltip implementation
    });
});

// ============== Project Modal Functions ==============

// فتح نافذة تفاصيل المشروع
function openProjectModal(project) {
    const modal = document.getElementById('projectModal');
    
    // تعبئة البيانات
    document.getElementById('modal-project-title').textContent = project.title;
    document.getElementById('modal-project-description').textContent = project.description;
    document.getElementById('modal-project-category').textContent = getCategoryLabel(project.category);
    document.getElementById('modal-project-images-count').textContent = project.images?.length || 0;
    document.getElementById('modal-project-video-status').textContent = project.video ? '✅ متوفر' : '❌ غير متوفر';
    
    // عرض الـ Gallery
    displayProjectGallery(project);
    
    // فتح النافذة
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// إغلاق نافذة المشروع
function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// وظيفة للتنقل في الصور المصغرة
function scrollGallery(amount) {
    const thumbnails = document.getElementById('gallery-thumbnails');
    if (thumbnails) {
        thumbnails.scrollBy({
            left: amount,
            behavior: 'smooth'
        });
    }
}

// عرض معرض الصور والفيديو
function displayProjectGallery(project) {
    const mainImage = document.getElementById('gallery-main-image');
    const mainVideo = document.getElementById('gallery-main-video');
    const thumbnails = document.getElementById('gallery-thumbnails');
    
    // مسح المحتوى السابق
    thumbnails.innerHTML = '';
    
    // إذا كان هناك فيديو، عرضه أولاً
    if (project.video) {
        mainImage.style.display = 'none';
        mainVideo.style.display = 'block';
        mainVideo.src = project.video;
        mainVideo.style.cursor = 'pointer';
        mainVideo.onclick = () => openVideoLightbox(project.video, 'فيديو المشروع');
        
        const videoThumb = document.createElement('div');
        videoThumb.className = 'thumbnail-item active';
        videoThumb.innerHTML = '<i class="fas fa-play"></i>';
        videoThumb.style.cursor = 'pointer';
        videoThumb.style.position = 'relative';
        videoThumb.style.background = 'linear-gradient(135deg, #5a005a 0%, #8b2d8b 100%)';
        videoThumb.onclick = () => {
            mainImage.style.display = 'none';
            mainVideo.style.display = 'block';
            mainVideo.src = project.video;
            mainVideo.onclick = () => openVideoLightbox(project.video, 'فيديو المشروع');
            document.querySelectorAll('.thumbnail-item').forEach(t => t.classList.remove('active'));
            videoThumb.classList.add('active');
        };
        thumbnails.appendChild(videoThumb);
    }
    
    // عرض صورة الغلاف أولاً إذا لم يكن هناك فيديو
    if (project.coverImage && !project.video) {
        mainImage.style.display = 'block';
        mainVideo.style.display = 'none';
        mainImage.src = project.coverImage;
        mainImage.style.cursor = 'pointer';
        mainImage.onclick = () => openLightbox(project.coverImage, 'صورة غلاف المشروع');
    } else if (project.coverImage) {
        // إضافة صورة الغلاف كأول صورة مصغرة
        const coverThumb = document.createElement('div');
        coverThumb.className = 'thumbnail-item active';
        coverThumb.innerHTML = `<img src="${project.coverImage}" alt="الغلاف" style="cursor: pointer;">`;
        coverThumb.style.cursor = 'pointer';
        coverThumb.onclick = () => {
            mainImage.style.display = 'block';
            mainVideo.style.display = 'none';
            mainImage.src = project.coverImage;
            mainImage.style.cursor = 'pointer';
            mainImage.onclick = () => openLightbox(project.coverImage, 'صورة غلاف المشروع');
            document.querySelectorAll('.thumbnail-item').forEach(t => t.classList.remove('active'));
            coverThumb.classList.add('active');
        };
        thumbnails.appendChild(coverThumb);
    }
    
    // عرض الصور الإضافية
    if (project.images && project.images.length > 0) {
        project.images.forEach((image, index) => {
            const thumb = document.createElement('div');
            thumb.className = 'thumbnail-item';
            thumb.innerHTML = `<img src="${image}" alt="صورة ${index + 1}" style="cursor: pointer;">`;
            thumb.style.cursor = 'pointer';
            thumb.onclick = () => {
                mainImage.style.display = 'block';
                mainVideo.style.display = 'none';
                mainImage.src = image;
                mainImage.style.cursor = 'pointer';
                mainImage.onclick = () => openLightbox(image, `صورة ${index + 1}`);
                document.querySelectorAll('.thumbnail-item').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            };
            thumbnails.appendChild(thumb);
        });
    }
    
    // إذا لم يكن هناك محتوى، عرض الأيقونة
    if (!project.coverImage && !project.images && !project.video) {
        mainImage.style.display = 'block';
        mainVideo.style.display = 'none';
        mainImage.innerHTML = `<span style="font-size: 5rem; display: flex; align-items: center; justify-content: center; height: 100%;">${project.icon}</span>`;
    }
}

// الحصول على اسم الفئة
function getCategoryLabel(categoryId) {
    const categories = {
        'montage': 'المونتاج والفيديو',
        'design': 'التصميم',
        'education': 'المنصات التعليمية',
        'social': 'إدارة السوشيال ميديا',
        'seo': 'تحسين محركات البحث'
    };
    return categories[categoryId] || categoryId;
}

// إغلاق النافذة عند الضغط على الخلفية
document.addEventListener('click', (e) => {
    const modal = document.getElementById('projectModal');
    if (modal && e.target === modal) {
        closeProjectModal();
    }
});

// ============== Lightbox Functions ==============

// فتح الصورة في Lightbox
function openLightbox(imageSrc, imageInfo = 'صورة المشروع') {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxVideo = document.getElementById('lightbox-video');
    const lightboxInfo = document.getElementById('lightbox-info-text');
    
    lightboxImage.style.display = 'block';
    lightboxVideo.style.display = 'none';
    lightboxImage.src = imageSrc;
    lightboxInfo.textContent = imageInfo;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// فتح الفيديو في Lightbox
function openVideoLightbox(videoSrc, videoInfo = 'فيديو المشروع') {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxVideo = document.getElementById('lightbox-video');
    const lightboxInfo = document.getElementById('lightbox-info-text');
    const videoSource = lightboxVideo.querySelector('source');
    
    lightboxImage.style.display = 'none';
    lightboxVideo.style.display = 'block';
    videoSource.src = videoSrc;
    lightboxVideo.load();
    lightboxInfo.textContent = videoInfo;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// إغلاق Lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// إغلاق Lightbox عند الضغط على الخلفية
document.addEventListener('click', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox && e.target === lightbox) {
        closeLightbox();
    }
});

// إغلاق Lightbox بـ Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});