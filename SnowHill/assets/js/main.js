// SnowHill HVAC Solutions - Main JavaScript

// Translation data
const translations = {
    en: {
        // Navigation
        home: "Home",
        about: "About", 
        projects: "Projects",
        services: "Services",
        installation: "Installation",
        maintenance: "Maintenance",
        repair: "Repair",
        emergency_service: "Emergency Service",
        
        // Home page
        hero_title: "Comfort. Efficiency. Reliability.",
        hero_subtitle: "HVAC solutions for homes & businesses. Installation, maintenance, and emergency repair from licensed technicians.",
        call_button: "Call (555) 123-4567",
        our_services: "Our Services",
        services_subtitle: "Comprehensive HVAC solutions for all your heating and cooling needs",
        service_installation_title: "Installation",
        service_installation_desc: "Professional design and installation of energy-efficient HVAC systems for residential and commercial buildings.",
        service_maintenance_title: "Maintenance",
        service_maintenance_desc: "Regular maintenance services to keep your HVAC system running efficiently and extend its lifespan.",
        service_emergency_title: "Emergency Repair",
        service_emergency_desc: "24/7 emergency repair services to restore comfort when your HVAC system fails unexpectedly.",
        service_air_quality_title: "Indoor Air Quality",
        service_air_quality_desc: "Advanced air purification and filtration systems to improve your indoor air quality and health.",
        why_choose_us: "Why Choose SnowHill HVAC?",
        why_choose_subtitle: "Trusted by homeowners and businesses for over 15 years",
        licensed_technicians: "Licensed Technicians",
        licensed_desc: "All our technicians are fully licensed, certified, and continuously trained on the latest HVAC technology.",
        support_24_7: "24/7 Support",
        support_desc: "Round-the-clock emergency service to restore comfort when you need it most, day or night.",
        warranty_protection: "Warranty Protection",
        warranty_desc: "Comprehensive warranty coverage on all installations and repairs for your peace of mind.",
        energy_efficient: "Energy Efficient",
        energy_desc: "We specialize in energy-efficient solutions that reduce your utility bills and environmental impact.",
        what_clients_say: "What Our Clients Say",
        clients_subtitle: "Trusted by satisfied customers across the region",
        ready_to_start: "Ready to Get Started?",
        contact_today: "Contact us today for a free consultation and quote",
        
        // About page
        about_title: "About SnowHill HVAC Solutions",
        about_subtitle: "Trusted HVAC professionals serving the community over years with quality, reliability, and exceptional service.",
        our_story: "Our Story",
        mission_values: "Our Mission & Values",
        mission_subtitle: "We're committed to providing exceptional HVAC services while maintaining the highest standards of integrity and professionalism.",
        quality_first: "Quality First",
        quality_desc: "We never compromise on quality. Every installation, repair, and maintenance service is performed to the highest standards using premium materials and proven techniques.",
        customer_care: "Customer Care",
        customer_desc: "Your comfort and satisfaction are our top priorities. We listen to your needs, provide honest recommendations, and ensure you're completely satisfied with our work.",
        reliability: "Reliability",
        reliability_desc: "When you need us, we're there. Our 24/7 emergency service ensures your comfort is restored quickly, no matter when problems arise.",
        certifications: "Certifications & Licenses",
        cert_subtitle: "Fully licensed, insured, and certified to serve you safely and professionally",
        licensed_contractor: "Licensed HVAC Contractor",
        fully_insured: "Fully Insured",
        certified: "Certified",
        excellence: "Excellence",
        ready_experience: "Ready to Experience the SnowHill Difference?",
        contact_trust: "Contact us today for professional HVAC services you can trust",
        
        // Projects page
        our_projects: "Our Projects",
        projects_subtitle: "Recent successful HVAC installations and upgrades across residential, commercial, and industrial properties.",
        all_projects: "All Projects",
        commercial: "Commercial",
        residential: "Residential",
        industrial: "Industrial",
        ready_start_project: "Ready to Start Your Project?",
        contact_project: "Contact us today for a free consultation and quote on your HVAC project",
        
        // Footer
        quick_links: "Quick Links",
        contact_info: "Contact Info",
        all_rights: "All rights reserved.",
        privacy_policy: "Privacy Policy",
        terms_service: "Terms of Service"
    },
    ar: {
        // Navigation
        home: "الرئيسية",
        about: "من نحن",
        projects: "المشاريع",
        services: "الخدمات",
        installation: "التركيب",
        maintenance: "الصيانة",
        repair: "الإصلاح",
        emergency_service: "خدمة الطوارئ",
        
        // Home page
        hero_title: "الراحة. الكفاءة. الموثوقية.",
        hero_subtitle: "حلول التدفئة والتهوية وتكييف الهواء للمنازل والشركات. التركيب والصيانة وإصلاح الطوارئ من فنيين مرخصين.",
        call_button: "اتصل (555) 123-4567",
        our_services: "خدماتنا",
        services_subtitle: "حلول شاملة للتدفئة والتهوية وتكييف الهواء لجميع احتياجاتك",
        service_installation_title: "التركيب",
        service_installation_desc: "تصميم وتركيب احترافي لأنظمة التدفئة والتهوية وتكييف الهواء الموفرة للطاقة للمباني السكنية والتجارية.",
        service_maintenance_title: "الصيانة",
        service_maintenance_desc: "خدمات صيانة منتظمة للحفاظ على نظام التدفئة والتهوية وتكييف الهواء يعمل بكفاءة وإطالة عمره.",
        service_emergency_title: "إصلاح الطوارئ",
        service_emergency_desc: "خدمات إصلاح الطوارئ على مدار الساعة لاستعادة الراحة عندما يتعطل نظام التدفئة والتهوية وتكييف الهواء بشكل غير متوقع.",
        service_air_quality_title: "جودة الهواء الداخلي",
        service_air_quality_desc: "أنظمة تنقية وترشيح هواء متقدمة لتحسين جودة الهواء الداخلي وصحتك.",
        why_choose_us: "لماذا تختار سنوهيل للتدفئة والتهوية؟",
        why_choose_subtitle: "موثوق من أصحاب المنازل والشركات لأكثر من 15 عاماً",
        licensed_technicians: "فنيون مرخصون",
        licensed_desc: "جميع فنيينا مرخصون بالكامل ومعتمدون ومتدربون باستمرار على أحدث تقنيات التدفئة والتهوية وتكييف الهواء.",
        support_24_7: "دعم على مدار الساعة",
        support_desc: "خدمة طوارئ على مدار الساعة لاستعادة الراحة عندما تحتاجها أكثر، نهاراً أو ليلاً.",
        warranty_protection: "حماية الضمان",
        warranty_desc: "تغطية ضمان شاملة على جميع التركيبات والإصلاحات لراحة بالك.",
        energy_efficient: "كفاءة الطاقة",
        energy_desc: "نتخصص في الحلول الموفرة للطاقة التي تقلل من فواتير المرافق وتأثيرك البيئي.",
        what_clients_say: "ما يقوله عملاؤنا",
        clients_subtitle: "موثوق من العملاء الراضين في جميع أنحاء المنطقة",
        ready_to_start: "مستعد للبدء؟",
        contact_today: "اتصل بنا اليوم للحصول على استشارة مجانية وعرض أسعار",
        
        // About page
        about_title: "حول سنوهيل لحلول التدفئة والتهوية وتكييف الهواء",
        about_subtitle: "فنيو التدفئة والتهوية وتكييف الهواء الموثوقون يخدمون المجتمع لسنوات عديدة بالجودة والموثوقية والخدمة الاستثنائية.",
        our_story: "قصتنا",
        mission_values: "مهمتنا وقيمنا",
        mission_subtitle: "نحن ملتزمون بتقديم خدمات استثنائية للتدفئة والتهوية وتكييف الهواء مع الحفاظ على أعلى معايير النزاهة والاحترافية.",
        quality_first: "الجودة أولاً",
        quality_desc: "نحن لا نتنازل أبداً عن الجودة. كل تركيب وإصلاح وخدمة صيانة يتم تنفيذها بأعلى المعايير باستخدام مواد عالية الجودة وتقنيات مثبتة.",
        customer_care: "رعاية العملاء",
        customer_desc: "راحتك ورضاك هما أولويتنا القصوى. نستمع لاحتياجاتك ونقدم توصيات صادقة ونتأكد من رضاك التام عن عملنا.",
        reliability: "الموثوقية",
        reliability_desc: "عندما تحتاجنا، نحن هنا. خدمة الطوارئ على مدار الساعة تضمن استعادة راحتك بسرعة، مهما كان الوقت.",
        certifications: "الشهادات والتراخيص",
        cert_subtitle: "مرخص بالكامل ومؤمن ومعتمد لخدمتك بأمان واحترافية",
        licensed_contractor: "مقاول مرخص للتدفئة والتهوية وتكييف الهواء",
        fully_insured: "مؤمن بالكامل",
        certified: "معتمد",
        excellence: "التميز",
        ready_experience: "مستعد لتجربة الفرق في سنوهيل؟",
        contact_trust: "اتصل بنا اليوم للحصول على خدمات التدفئة والتهوية وتكييف الهواء التي يمكنك الوثوق بها",
        
        // Projects page
        our_projects: "مشاريعنا",
        projects_subtitle: "تركيبات وترقيات ناجحة حديثة للتدفئة والتهوية وتكييف الهواء عبر العقارات السكنية والتجارية والصناعية.",
        all_projects: "جميع المشاريع",
        commercial: "تجاري",
        residential: "سكني",
        industrial: "صناعي",
        ready_start_project: "مستعد لبدء مشروعك؟",
        contact_project: "اتصل بنا اليوم للحصول على استشارة مجانية وعرض أسعار لمشروع التدفئة والتهوية وتكييف الهواء الخاص بك",
        
        // Footer
        quick_links: "روابط سريعة",
        contact_info: "معلومات الاتصال",
        all_rights: "جميع الحقوق محفوظة.",
        privacy_policy: "سياسة الخصوصية",
        terms_service: "شروط الخدمة"
    }
};

// Current language state
let currentLanguage = localStorage.getItem('language') || 'en';

// Language switching functions
function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Update document direction
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // Update language toggle buttons
    const langButtons = document.querySelectorAll('#current-lang, #mobile-current-lang');
    langButtons.forEach(btn => {
        btn.textContent = lang === 'ar' ? 'AR' : 'EN';
    });
    
    // Translate all elements with data-translate attribute
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update page title and meta description
    updatePageMeta(lang);
}

function updatePageMeta(lang) {
    const titles = {
        en: {
            index: "SnowHill HVAC Solutions - Professional HVAC Services",
            about: "About SnowHill HVAC Solutions - Licensed HVAC Professionals", 
            projects: "HVAC Projects - Recent Installations & Upgrades | SnowHill HVAC"
        },
        ar: {
            index: "سنوهيل لحلول التدفئة والتهوية وتكييف الهواء - خدمات مهنية",
            about: "حول سنوهيل لحلول التدفئة والتهوية وتكييف الهواء - فنيون مرخصون",
            projects: "مشاريع التدفئة والتهوية وتكييف الهواء - تركيبات وترقيات حديثة | سنوهيل"
        }
    };
    
    const currentPage = window.location.pathname.includes('about') ? 'about' : 
                      window.location.pathname.includes('projects') ? 'projects' : 'index';
    
    if (titles[lang] && titles[lang][currentPage]) {
        document.title = titles[lang][currentPage];
    }
}

// Initialize language on page load
function initializeLanguage() {
    switchLanguage(currentLanguage);
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialize language
    initializeLanguage();
    
    // Language toggle functionality
    const languageToggle = document.getElementById('language-toggle');
    const mobileLanguageToggle = document.getElementById('mobile-language-toggle');
    
    if (languageToggle) {
        languageToggle.addEventListener('click', function() {
            const newLang = currentLanguage === 'en' ? 'ar' : 'en';
            switchLanguage(newLang);
        });
    }
    
    if (mobileLanguageToggle) {
        mobileLanguageToggle.addEventListener('click', function() {
            const newLang = currentLanguage === 'en' ? 'ar' : 'en';
            switchLanguage(newLang);
        });
    }
    
    // Mobile menu functionality
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            
            // Update aria-expanded for accessibility
            const isExpanded = !mobileMenu.classList.contains('hidden');
            mobileMenuButton.setAttribute('aria-expanded', isExpanded);
        });
    }
    
    // Close mobile menu when clicking on a link
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            mobileMenuButton.setAttribute('aria-expanded', 'false');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!mobileMenuButton.contains(event.target) && !mobileMenu.contains(event.target)) {
            mobileMenu.classList.add('hidden');
            mobileMenuButton.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Lazy loading for images
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        images.forEach(img => {
            img.classList.add('loaded');
        });
    }
    
    // Form validation and submission
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Basic validation
            const requiredFields = ['name', 'email', 'phone', 'message'];
            let isValid = true;
            
            requiredFields.forEach(field => {
                const input = contactForm.querySelector(`[name="${field}"]`);
                if (input && !input.value.trim()) {
                    showFieldError(input, 'This field is required');
                    isValid = false;
                } else if (input) {
                    clearFieldError(input);
                }
            });
            
            // Email validation
            const emailInput = contactForm.querySelector('[name="email"]');
            if (emailInput && emailInput.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(emailInput.value)) {
                    showFieldError(emailInput, 'Please enter a valid email address');
                    isValid = false;
                }
            }
            
            // Phone validation
            const phoneInput = contactForm.querySelector('[name="phone"]');
            if (phoneInput && phoneInput.value) {
                const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
                if (!phoneRegex.test(phoneInput.value.replace(/[\s\-\(\)]/g, ''))) {
                    showFieldError(phoneInput, 'Please enter a valid phone number');
                    isValid = false;
                }
            }
            
            if (isValid) {
                submitForm(formObject);
            }
        });
    }
    
    // Project filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => {
                    btn.classList.remove('active', 'bg-brand', 'text-white');
                    btn.classList.add('bg-white', 'text-gray-700');
                });
                this.classList.add('active', 'bg-brand', 'text-white');
                this.classList.remove('bg-white', 'text-gray-700');
                
                // Filter projects with animation
                projectCards.forEach((card, index) => {
                    if (filter === 'all' || card.classList.contains(filter)) {
                        card.style.display = 'block';
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        
                        setTimeout(() => {
                            card.style.transition = 'all 0.3s ease';
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 50);
                    } else {
                        card.style.transition = 'all 0.3s ease';
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(-20px)';
                        
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // Testimonial carousel (if needed)
    const testimonialCarousel = document.querySelector('.testimonial-carousel');
    if (testimonialCarousel) {
        let currentSlide = 0;
        const slides = testimonialCarousel.querySelectorAll('.testimonial-slide');
        const totalSlides = slides.length;
        
        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.style.display = i === index ? 'block' : 'none';
            });
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(currentSlide);
        }
        
        // Auto-advance slides
        setInterval(nextSlide, 5000);
        
        // Initialize
        showSlide(0);
    }
    
    // Header scroll effect
    const header = document.querySelector('header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('shadow-lg');
        } else {
            header.classList.remove('shadow-lg');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Back to top button
    const backToTopButton = document.querySelector('.back-to-top');
    if (backToTopButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.remove('hidden');
            } else {
                backToTopButton.classList.add('hidden');
            }
        });
        
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Cookie consent (if needed)
    const cookieConsent = document.querySelector('.cookie-consent');
    if (cookieConsent) {
        const acceptButton = cookieConsent.querySelector('.accept-cookies');
        const declineButton = cookieConsent.querySelector('.decline-cookies');
        
        if (acceptButton) {
            acceptButton.addEventListener('click', function() {
                localStorage.setItem('cookieConsent', 'accepted');
                cookieConsent.style.display = 'none';
            });
        }
        
        if (declineButton) {
            declineButton.addEventListener('click', function() {
                localStorage.setItem('cookieConsent', 'declined');
                cookieConsent.style.display = 'none';
            });
        }
        
        // Check if consent was already given
        if (localStorage.getItem('cookieConsent')) {
            cookieConsent.style.display = 'none';
        }
    }
});

// Utility functions
function showFieldError(input, message) {
    clearFieldError(input);
    input.classList.add('error');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    
    input.parentNode.appendChild(errorDiv);
}

function clearFieldError(input) {
    input.classList.remove('error');
    const errorMessage = input.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function submitForm(formData) {
    // Show loading state
    const submitButton = document.querySelector('#contact-form button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission (replace with actual form handling)
    setTimeout(() => {
        // Success message
        showSuccessMessage('Thank you for your message! We will contact you soon.');
        
        // Reset form
        document.querySelector('#contact-form').reset();
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
}

function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4';
    successDiv.textContent = message;
    
    const form = document.querySelector('#contact-form');
    form.insertBefore(successDiv, form.firstChild);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Service Worker registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}

// Accessibility improvements
function improveAccessibility() {
    // Add skip link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content ID
    const mainContent = document.querySelector('main') || document.querySelector('.main-content');
    if (mainContent) {
        mainContent.id = 'main-content';
    }
    
    // Improve focus management
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])');
    focusableElements.forEach(element => {
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                if (this.tagName === 'A' || this.tagName === 'BUTTON') {
                    e.preventDefault();
                    this.click();
                }
            }
        });
    });
}

// Initialize accessibility improvements
document.addEventListener('DOMContentLoaded', improveAccessibility);
