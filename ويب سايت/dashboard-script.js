// Projects Management
let currentEditId = null;

// Default projects
const defaultProjects = [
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

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    loadClients();
    loadServices();
    setupMenuNavigation();
    setupProjectForm();
    setupEditForm();
    setupClientForm();
    setupEditClientForm();
    setupTabsNavigation();
    loadSavedSettings();
    updateStatistics();
});

// Setup tabs navigation
function setupTabsNavigation() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.getAttribute('data-tab');
            
            // Hide all tabs
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Remove active from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // Show selected tab
            document.getElementById(tab).classList.add('active');
            btn.classList.add('active');
        });
    });
}

// Load saved settings
function loadSavedSettings() {
    const settings = JSON.parse(localStorage.getItem('siteSettings')) || {};
    
    // Company settings
    if (settings.company) {
        document.getElementById('company-name').value = settings.company.name || 'Writoverd';
        document.getElementById('company-email').value = settings.company.email || 'hello@writoverd.com';
        document.getElementById('company-phone').value = settings.company.phone || '+962 7 9629 0998';
        document.getElementById('company-address').value = settings.company.address || 'شارع الابتكار 123، مدينة التقنية';
    }
    
    // Hero settings
    if (settings.hero) {
        document.getElementById('hero-title').value = settings.hero.title || 'Writoverd - إدارة كاملة لوجودك الرقمي';
        document.getElementById('hero-description').value = settings.hero.description || 'متخصصون في إدارة صفحات السوشيال ميديا وقنوات اليوتيوب وإنشاء المنصات التعليمية';
    }
    
    // About settings
    if (settings.about) {
        document.getElementById('about-main-text').value = settings.about.mainText || '';
        document.getElementById('about-years').value = settings.about.years || '10';
        document.getElementById('about-projects').value = settings.about.projects || '500';
        document.getElementById('about-team').value = settings.about.team || '50';
    }
    
    // Contact settings
    if (settings.contact) {
        document.getElementById('contact-whatsapp').value = settings.contact.whatsapp || '';
        document.getElementById('contact-facebook').value = settings.contact.facebook || '';
        document.getElementById('contact-instagram').value = settings.contact.instagram || '';
        document.getElementById('contact-linkedin').value = settings.contact.linkedin || '';
    }
}

// Load projects from localStorage
function loadProjects() {
    const projects = JSON.parse(localStorage.getItem('projects')) || defaultProjects;
    displayProjects(projects);
}

// Display projects
function displayProjects(projects) {
    const projectsList = document.getElementById('projects-list');
    
    if (projects.length === 0) {
        projectsList.innerHTML = '<p style="text-align: center; color: #64748b; grid-column: 1/-1;">لا توجد مشاريع حالياً. أضف مشروعاً جديداً!</p>';
        return;
    }

    projectsList.innerHTML = projects.map(project => `
        <div class="project-item">
            <div class="project-icon">${project.icon}</div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <span class="project-category">${project.category}</span>
            <div class="project-actions">
                <button class="btn-edit" onclick="openEditModal(${project.id})">
                    <i class="fas fa-edit"></i> تعديل
                </button>
                <button class="btn-delete" onclick="deleteProject(${project.id})">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </div>
        </div>
    `).join('');
}

// Open project modal
function openProjectModal() {
    document.getElementById('projectForm').reset();
    document.getElementById('projectModal').classList.add('show');
}

// Close project modal
function closeProjectModal() {
    document.getElementById('projectModal').classList.remove('show');
    document.getElementById('projectForm').reset();
}

// Setup project form
function setupProjectForm() {
    const form = document.getElementById('projectForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const projects = JSON.parse(localStorage.getItem('projects')) || defaultProjects;
        
        // قراءة ملف الغلاف
        const coverFile = document.getElementById('project-cover').files[0];
        let coverImage = '';
        
        if (coverFile) {
            coverImage = await fileToBase64(coverFile);
        }
        
        // قراءة ملفات الصور
        const imagesFiles = Array.from(document.getElementById('project-images').files || []);
        let images = [];
        
        for (const file of imagesFiles) {
            const base64 = await fileToBase64(file);
            images.push(base64);
        }
        
        // قراءة ملف الفيديو
        const videoFile = document.getElementById('project-video').files[0];
        let video = '';
        
        if (videoFile) {
            video = await fileToBase64(videoFile);
        }
        
        const newProject = {
            id: Date.now(),
            title: document.getElementById('project-title').value,
            description: document.getElementById('project-description').value,
            category: document.getElementById('project-category').value,
            icon: document.getElementById('project-icon').value || '📱',
            coverSize: document.getElementById('cover-size').value || 'medium',
            coverImage: coverImage,
            images: images,
            video: video
        };
        
        projects.push(newProject);
        localStorage.setItem('projects', JSON.stringify(projects));
        
        displayProjects(projects);
        updateStatistics();
        closeProjectModal();
        showNotification('✅ تم إضافة المشروع بنجاح! سيظهر في الموقع الرئيسي الآن');
        
        // Trigger storage event for other windows
        window.dispatchEvent(new StorageEvent('storage', {
            key: 'projects',
            newValue: JSON.stringify(projects)
        }));
    });
}

// تحويل الملف إلى Base64
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

// عرض معاينة صورة الغلاف
function displayCoverPreview() {
    const coverInput = document.getElementById('project-cover');
    const coverPreview = document.getElementById('cover-preview');
    const coverImg = document.getElementById('cover-preview-img');
    
    if (coverInput.files && coverInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
            coverImg.src = e.target.result;
            coverPreview.style.display = 'block';
        };
        reader.readAsDataURL(coverInput.files[0]);
    }
}

// عرض معاينة صور المشروع
function displayImagesPreview() {
    const imagesInput = document.getElementById('project-images');
    const imagesPreview = document.getElementById('images-preview');
    imagesPreview.innerHTML = '';
    
    if (imagesInput.files) {
        Array.from(imagesInput.files).forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = document.createElement('img');
                img.src = e.target.result;
                img.className = 'preview-thumbnail';
                imagesPreview.appendChild(img);
            };
            reader.readAsDataURL(file);
        });
    }
}

// عرض معاينة الفيديو
function displayVideoPreview() {
    const videoInput = document.getElementById('project-video');
    const videoPreview = document.getElementById('video-preview');
    const videoPlayer = document.getElementById('video-preview-player');
    
    if (videoInput.files && videoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
            videoPlayer.src = e.target.result;
            videoPreview.style.display = 'block';
        };
        reader.readAsDataURL(videoInput.files[0]);
    }
}

// Open edit modal
function openEditModal(id) {
    currentEditId = id;
    const projects = JSON.parse(localStorage.getItem('projects')) || defaultProjects;
    const project = projects.find(p => p.id === id);
    
    if (project) {
        document.getElementById('edit-project-title').value = project.title;
        document.getElementById('edit-project-description').value = project.description;
        document.getElementById('edit-project-category').value = project.category;
        document.getElementById('edit-project-icon').value = project.icon;
        document.getElementById('editModal').classList.add('show');
    }
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editModal').classList.remove('show');
    currentEditId = null;
}

// Setup edit form
function setupEditForm() {
    const form = document.getElementById('editForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const projects = JSON.parse(localStorage.getItem('projects')) || defaultProjects;
        const projectIndex = projects.findIndex(p => p.id === currentEditId);
        
        if (projectIndex !== -1) {
            projects[projectIndex] = {
                ...projects[projectIndex],
                title: document.getElementById('edit-project-title').value,
                description: document.getElementById('edit-project-description').value,
                category: document.getElementById('edit-project-category').value,
                icon: document.getElementById('edit-project-icon').value
            };
            
            localStorage.setItem('projects', JSON.stringify(projects));
            displayProjects(projects);
            updateStatistics();
            closeEditModal();
            showNotification('✅ تم تحديث المشروع بنجاح! التغييرات مرئية الآن في الموقع');
            
            // Trigger storage event for other windows
            window.dispatchEvent(new StorageEvent('storage', {
                key: 'projects',
                newValue: JSON.stringify(projects)
            }));
        }
    });
}

// Delete project
function deleteProject(id) {
    if (confirm('هل أنت متأكد من حذف هذا المشروع؟')) {
        const projects = JSON.parse(localStorage.getItem('projects')) || defaultProjects;
        const filteredProjects = projects.filter(p => p.id !== id);
        localStorage.setItem('projects', JSON.stringify(filteredProjects));
        
        displayProjects(filteredProjects);
        updateStatistics();
        showNotification('✅ تم حذف المشروع بنجاح!');
        
        // Trigger storage event for other windows
        window.dispatchEvent(new StorageEvent('storage', {
            key: 'projects',
            newValue: JSON.stringify(filteredProjects)
        }));
    }
}

// Load clients
function loadClients() {
    const clients = JSON.parse(localStorage.getItem('clients')) || [];
    displayClients(clients);
}

// Display clients
function displayClients(clients) {
    const clientsList = document.getElementById('clients-list');
    
    if (clients.length === 0) {
        clientsList.innerHTML = '<p style="text-align: center; color: #64748b; grid-column: 1/-1;">لا توجد عملاء حالياً. أضف عميلاً جديداً!</p>';
        return;
    }

    clientsList.innerHTML = clients.map(client => `
        <div class="client-card">
            ${client.logo ? `<img src="${client.logo}" alt="${client.name}" style="height: 60px; object-fit: contain; margin-bottom: 10px;">` : `<div style="height: 60px; display: flex; align-items: center; justify-content: center; font-weight: bold; color: #5a005a;">${client.name}</div>`}
            <h3>${client.name}</h3>
            ${client.email ? `<p><i class="fas fa-envelope"></i> ${client.email}</p>` : ''}
            ${client.phone ? `<p><i class="fas fa-phone"></i> ${client.phone}</p>` : ''}
            <div class="project-actions">
                <button class="btn-edit" onclick="openEditClientModal(${client.id})">
                    <i class="fas fa-edit"></i> تعديل
                </button>
                <button class="btn-delete" onclick="deleteClient(${client.id})">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </div>
        </div>
    `).join('');
}

// Open client modal
function openClientModal() {
    document.getElementById('clientModal').classList.add('show');
}

// Close client modal
function closeClientModal() {
    document.getElementById('clientModal').classList.remove('show');
    document.getElementById('clientForm').reset();
}

// Setup client form
function setupClientForm() {
    const form = document.getElementById('clientForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const clients = JSON.parse(localStorage.getItem('clients')) || [];
        const newClient = {
            id: Date.now(),
            name: document.getElementById('client-name').value,
            logo: document.getElementById('client-logo').value,
            email: document.getElementById('client-email').value,
            phone: document.getElementById('client-phone').value
        };
        
        clients.push(newClient);
        localStorage.setItem('clients', JSON.stringify(clients));
        
        displayClients(clients);
        closeClientModal();
        showNotification('✅ تم إضافة العميل بنجاح! سيظهر في الموقع الرئيسي الآن');
        
        // Trigger storage event
        window.dispatchEvent(new StorageEvent('storage', {
            key: 'clients',
            newValue: JSON.stringify(clients)
        }));
    });
}

let currentEditClientId = null;

// Open edit client modal
function openEditClientModal(id) {
    currentEditClientId = id;
    const clients = JSON.parse(localStorage.getItem('clients')) || [];
    const client = clients.find(c => c.id === id);
    
    if (client) {
        document.getElementById('edit-client-name').value = client.name;
        document.getElementById('edit-client-logo').value = client.logo || '';
        document.getElementById('edit-client-email').value = client.email || '';
        document.getElementById('edit-client-phone').value = client.phone || '';
        document.getElementById('editClientModal').classList.add('show');
    }
}

// Close edit client modal
function closeEditClientModal() {
    document.getElementById('editClientModal').classList.remove('show');
    currentEditClientId = null;
}

// Setup edit client form
function setupEditClientForm() {
    const form = document.getElementById('editClientForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const clients = JSON.parse(localStorage.getItem('clients')) || [];
        const clientIndex = clients.findIndex(c => c.id === currentEditClientId);
        
        if (clientIndex !== -1) {
            clients[clientIndex] = {
                ...clients[clientIndex],
                name: document.getElementById('edit-client-name').value,
                logo: document.getElementById('edit-client-logo').value,
                email: document.getElementById('edit-client-email').value,
                phone: document.getElementById('edit-client-phone').value
            };
            
            localStorage.setItem('clients', JSON.stringify(clients));
            displayClients(clients);
            closeEditClientModal();
            showNotification('✅ تم تحديث العميل بنجاح!');
            
            // Trigger storage event
            window.dispatchEvent(new StorageEvent('storage', {
                key: 'clients',
                newValue: JSON.stringify(clients)
            }));
        }
    });
}

// Delete client
function deleteClient(id) {
    if (confirm('هل أنت متأكد من حذف هذا العميل؟')) {
        const clients = JSON.parse(localStorage.getItem('clients')) || [];
        const filteredClients = clients.filter(c => c.id !== id);
        localStorage.setItem('clients', JSON.stringify(filteredClients));
        
        displayClients(filteredClients);
        showNotification('✅ تم حذف العميل بنجاح!');
        
        // Trigger storage event
        window.dispatchEvent(new StorageEvent('storage', {
            key: 'clients',
            newValue: JSON.stringify(filteredClients)
        }));
    }
}
function loadServices() {
    const services = [
        { icon: '📱', title: 'إدارة السوشيال ميديا', description: 'إدارة احترافية لصفحات فيسبوك وانستاجرام وتويتر وغيرها' },
        { icon: '▶️', title: 'إدارة قنوات اليوتيوب', description: 'نشر محتوى احترافي وتحسين الترتيب والمشاهدات' },
        { icon: '📚', title: 'المنصات التعليمية', description: 'إنشاء وإدارة منصات تعليمية متقدمة وفعالة' },
        { icon: '🎨', title: 'التصميم الجرافيكي', description: 'تصميمات احترافية جاذبة لهويتك البصرية' },
        { icon: '🎬', title: 'المونتاج والفيديو', description: 'محتوى فيديو احترافي وجذاب لجمهورك' },
        { icon: '🔍', title: 'تحسين SEO', description: 'تحسين محركات البحث لزيادة الظهور الرقمي' }
    ];

    const servicesList = document.getElementById('services-list');
    servicesList.innerHTML = services.map(service => `
        <div class="service-item">
            <div class="service-icon">${service.icon}</div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        </div>
    `).join('');
}

// Setup menu navigation
function setupMenuNavigation() {
    document.querySelectorAll('.menu-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active from all links
            document.querySelectorAll('.menu-link').forEach(l => l.classList.remove('active'));
            
            // Add active to clicked link
            link.classList.add('active');
            
            // Hide all sections
            document.querySelectorAll('.section-content').forEach(section => {
                section.classList.remove('active');
            });
            
            // Show selected section
            const section = link.getAttribute('data-section');
            const targetSection = document.getElementById(section);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
}

// Update statistics
function updateStatistics() {
    const projects = JSON.parse(localStorage.getItem('projects')) || defaultProjects;
    document.getElementById('projects-count').textContent = projects.length;
}

// Save settings
function saveSettings(tab) {
    const settings = JSON.parse(localStorage.getItem('siteSettings')) || {};
    
    if (tab === 'company' || !tab) {
        settings.company = {
            name: document.getElementById('company-name').value,
            email: document.getElementById('company-email').value,
            phone: document.getElementById('company-phone').value,
            address: document.getElementById('company-address').value
        };
    }
    
    if (tab === 'hero') {
        settings.hero = {
            title: document.getElementById('hero-title').value,
            description: document.getElementById('hero-description').value
        };
    }
    
    if (tab === 'about') {
        settings.about = {
            mainText: document.getElementById('about-main-text').value,
            years: document.getElementById('about-years').value,
            projects: document.getElementById('about-projects').value,
            team: document.getElementById('about-team').value
        };
    }
    
    if (tab === 'contact') {
        settings.contact = {
            whatsapp: document.getElementById('contact-whatsapp').value,
            facebook: document.getElementById('contact-facebook').value,
            instagram: document.getElementById('contact-instagram').value,
            linkedin: document.getElementById('contact-linkedin').value
        };
    }

    localStorage.setItem('siteSettings', JSON.stringify(settings));
    showNotification('تم حفظ ' + (tab === 'company' ? 'بيانات الشركة' : tab === 'hero' ? 'قسم البطل' : tab === 'about' ? 'قسم عننا' : 'بيانات التواصل') + ' بنجاح!');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #5a005a;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(90, 0, 90, 0.3);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const projectModal = document.getElementById('projectModal');
    const editModal = document.getElementById('editModal');
    
    if (e.target === projectModal) {
        closeProjectModal();
    }
    if (e.target === editModal) {
        closeEditModal();
    }
});

// Add CSS animations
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
document.head.appendChild(style);