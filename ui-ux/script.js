const mockData = {
    services: [
        {
            id: 1,
            title: "UX Araştırması",
            description: "Kullanıcı ihtiyaçlarını derinlemesine analiz ederek, veri odaklı tasarım kararları alıyoruz.",
            icon: "🔍",
            features: ["Kullanıcı Görüşmeleri", "Anket ve Testler", "Persona Oluşturma", "Kullanılabilirlik Testleri"]
        },
        {
            id: 2,
            title: "UI Tasarımı",
            description: "Modern ve kullanıcı dostu arayüzler tasarlayarak, markanızı dijital dünyada öne çıkarıyoruz.",
            icon: "🎨",
            features: ["Görsel Tasarım", "Stil Kılavuzu", "Responsive Tasarım", "Prototipleme"]
        },
        {
            id: 3,
            title: "Mobil Uygulama Tasarımı",
            description: "iOS ve Android platformları için optimize edilmiş, şık mobil deneyimler yaratıyoruz.",
            icon: "📱",
            features: ["iOS Tasarımı", "Android Tasarımı", "App Icon Tasarımı", "Etkileşim Tasarımı"]
        },
        {
            id: 4,
            title: "Web Tasarımı",
            description: "Dönüşüm odaklı, SEO uyumlu ve hızlı web siteleri tasarlayarak, dijital hedeflerinize ulaşmanızı sağlıyoruz.",
            icon: "💻",
            features: ["Landing Page", "Kurumsal Web", "E-ticaret", "Dashboard Tasarımı"]
        },
        {
            id: 5,
            title: "Tasarım Sistemi",
            description: "Tutarlı ve ölçeklenebilir tasarım sistemleri oluşturarak, ürün geliştirme sürecinizi hızlandırıyoruz.",
            icon: "📚",
            features: ["Component Library", "Design Tokens", "Dokümantasyon", "Versiyon Kontrolü"]
        },
        {
            id: 6,
            title: "Marka Kimliği",
            description: "Güçlü marka kimlikleri yaratarak, işletmenizin görsel dilini oluşturuyoruz.",
            icon: "✨",
            features: ["Logo Tasarımı", "Kurumsal Kimlik", "Marka Stratejisi", "Görsel Dil"]
        }
    ],
    
    portfolio: [
        {
            id: 1,
            title: "FinTech Dashboard",
            category: "Web Tasarımı",
            description: "Modern finans yönetim platformu için tasarlanan kullanıcı dostu dashboard arayüzü.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
            tags: ["Dashboard", "Fintech", "Web"],
            year: "2024"
        },
        {
            id: 2,
            title: "Sağlık Uygulaması",
            category: "Mobil Uygulama",
            description: "Kullanıcıların sağlık verilerini takip edebileceği, sezgisel mobil uygulama tasarımı.",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
            tags: ["Healthcare", "iOS", "Android"],
            year: "2024"
        },
        {
            id: 3,
            title: "E-Ticaret Platformu",
            category: "Web Tasarımı",
            description: "Moda sektörü için tasarlanan, dönüşüm odaklı e-ticaret platformu arayüzü.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
            tags: ["E-commerce", "Fashion", "Responsive"],
            year: "2024"
        },
        {
            id: 4,
            title: "Eğitim Platformu",
            category: "Web Tasarımı",
            description: "Online eğitim platformu için interaktif ve kullanıcı dostu arayüz tasarımı.",
            image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
            tags: ["Education", "Platform", "Interactive"],
            year: "2023"
        },
        {
            id: 5,
            title: "Sosyal Medya Uygulaması",
            category: "Mobil Uygulama",
            description: "Yeni nesil sosyal medya uygulaması için modern ve etkileyici UI tasarımı.",
            image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
            tags: ["Social Media", "Mobile", "Modern"],
            year: "2023"
        },
        {
            id: 6,
            title: "SaaS Dashboard",
            category: "Web Tasarımı",
            description: "Kurumsal SaaS ürünü için tasarlanan kapsamlı yönetim paneli arayüzü.",
            image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80",
            tags: ["SaaS", "Enterprise", "Dashboard"],
            year: "2023"
        }
    ],
    
    testimonials: [
        {
            id: 1,
            name: "Ahmet Şahin",
            role: "CEO, TechStart",
            content: "Ekibin profesyonelliği ve yaratıcı yaklaşımı sayesinde uygulamamız kullanıcılardan harika geri dönüşler aldı. Kesinlikle tavsiye ediyorum!",
            rating: 5
        },
        {
            id: 2,
            name: "Elif Arslan",
            role: "Ürün Müdürü, FinanceApp",
            content: "UX araştırması ve tasarım süreci mükemmeldi. Kullanıcı memnuniyetimiz %40 arttı. Harika bir iş çıkardılar!",
            rating: 5
        },
        {
            id: 3,
            name: "Burak Yıldız",
            role: "Kurucu, EduPlatform",
            content: "Tasarım ekibi, ihtiyaçlarımızı mükemmel şekilde anladı ve beklentilerimizin ötesinde bir sonuç ortaya çıkardı.",
            rating: 5
        }
    ],
    
    team: [
        {
            id: 1,
            name: "Ayşe Yılmaz",
            role: "Baş Tasarımcı",
            bio: "10 yıllık deneyimiyle UI/UX alanında öncü projeler gerçekleştiriyor.",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80"
        },
        {
            id: 2,
            name: "Mehmet Kaya",
            role: "UX Araştırmacısı",
            bio: "Kullanıcı deneyimi araştırmaları ve veri analizi konusunda uzman.",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
        },
        {
            id: 3,
            name: "Zeynep Demir",
            role: "UI Tasarımcı",
            bio: "Görsel tasarım ve marka kimliği konusunda yaratıcı çözümler üretiyor.",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80"
        },
        {
            id: 4,
            name: "Can Öztürk",
            role: "Etkileşim Tasarımcısı",
            bio: "Animasyon ve micro-interaction tasarımlarıyla kullanıcı deneyimini zenginleştiriyor.",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80"
        }
    ]
};

// Current filter state
let currentFilter = 'All';

// Page Navigation
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageName).classList.add('active');
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`[data-page="${pageName}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    // Close mobile menu if open
    closeMobileMenu();
    
    // Initialize page content if needed
    if (pageName === 'portfolio') {
        renderPortfolio();
    }
}

// Mobile Menu
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.remove('active');
}

// Render Functions
function renderHomeServices() {
    const container = document.getElementById('homeServices');
    if (!container) return;
    
    container.innerHTML = mockData.services.slice(0, 6).map(service => `
        <div class="service-card">
            <div class="service-icon">${service.icon}</div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        </div>
    `).join('');
}

function renderHomePortfolio() {
    const container = document.getElementById('homePortfolio');
    if (!container) return;
    
    container.innerHTML = mockData.portfolio.slice(0, 3).map(project => `
        <div class="portfolio-item">
            <div class="portfolio-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="portfolio-content">
                <div class="portfolio-meta">
                    <span class="portfolio-category">${project.category}</span>
                    <span class="portfolio-year">${project.year}</span>
                </div>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="portfolio-tags">
                    ${project.tags.map(tag => `<span class="portfolio-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

function renderTestimonials() {
    const container = document.getElementById('testimonials');
    if (!container) return;
    
    container.innerHTML = mockData.testimonials.map(testimonial => `
        <div class="testimonial-card">
            <div class="testimonial-rating">${'★'.repeat(testimonial.rating)}</div>
            <p class="testimonial-content">"${testimonial.content}"</p>
            <div class="testimonial-author">${testimonial.name}</div>
            <div class="testimonial-role">${testimonial.role}</div>
        </div>
    `).join('');
}

function renderServicesDetail() {
    const container = document.getElementById('servicesDetail');
    if (!container) return;
    
    container.innerHTML = mockData.services.map(service => `
        <div class="service-detail-card">
            <div class="service-detail-header">
                <div class="service-detail-icon">${service.icon}</div>
                <div class="service-number">0${service.id}</div>
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            <ul class="service-features">
                ${service.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}

function renderPortfolio(filter = 'All') {
    const container = document.getElementById('portfolioGrid');
    if (!container) return;
    
    const filteredProjects = filter === 'All' 
        ? mockData.portfolio 
        : mockData.portfolio.filter(project => project.category === filter);
    
    if (filteredProjects.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 3rem;">Bu kategoride proje bulunamadı.</p>';
        return;
    }
    
    container.innerHTML = filteredProjects.map(project => `
        <div class="portfolio-item">
            <div class="portfolio-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="portfolio-content">
                <div class="portfolio-meta">
                    <span class="portfolio-category">${project.category}</span>
                    <span class="portfolio-year">${project.year}</span>
                </div>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="portfolio-tags">
                    ${project.tags.map(tag => `<span class="portfolio-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

function filterPortfolio(category, element) {
    currentFilter = category;
    renderPortfolio(category);
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (element) {
        element.classList.add('active');
    }
}

function renderTeam() {
    const container = document.getElementById('teamGrid');
    if (!container) return;
    
    container.innerHTML = mockData.team.map(member => `
        <div class="team-member">
            <div class="team-image">
                <img src="${member.image}" alt="${member.name}">
            </div>
            <h3>${member.name}</h3>
            <div class="team-role">${member.role}</div>
            <p class="team-bio">${member.bio}</p>
        </div>
    `).join('');
}

// Contact Form
function handleContactForm(event) {
    event.preventDefault();
    
    // Show success toast
    showToast('Mesajınız gönderildi!<br>En kısa sürede sizinle iletişime geçeceğiz.');
    
    // Reset form
    event.target.reset();
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.innerHTML = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Render initial content
    renderHomeServices();
    renderHomePortfolio();
    renderTestimonials();
    renderServicesDetail();
    renderPortfolio();
    renderTeam();
    
    // Setup contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Show home page by default
    showPage('home');
});