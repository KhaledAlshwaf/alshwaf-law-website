// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}

// Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

// Back to Top Button
const createBackToTop = () => {
    const backToTop = document.createElement('div');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
};

createBackToTop();

// Counter Animation for Stats
const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 20);
};

// Observe stats sections
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = entry.target.querySelectorAll('.stat h3[data-target]');
            stats.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                if (target > 0 && stat.textContent === '0+') {
                    animateCounter(stat, target);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

// Observe all stats containers
document.querySelectorAll('.stats').forEach(stats => {
    statsObserver.observe(stats);
});

// Form Validation
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = 'red';
            } else {
                input.style.borderColor = '';
            }
        });
        if (isValid) {
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Topbar (social, auth, language)
const createTopbar = () => {
    const header = document.getElementById('header');
    if (!header) return;

    const topbar = document.createElement('div');
    topbar.className = 'topbar';
    topbar.innerHTML = `
        <div class="container">
            <div class="top-left">
                <a class="sm" href="https://www.instagram.com/alshwaf_law" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                <a class="sm" href="https://www.linkedin.com/in/ahmed-fathy-alshwaf" target="_blank" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                <a class="sm" href="https://www.facebook.com/AlshwafLawFirm" target="_blank" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                <span class="split">|</span>
                <span class="top-links">
                    <a href="login.html">Login</a>
                    <span class="split">/</span>
                    <a href="signup.html">Sign Up</a>
                </span>
                <span class="split">|</span>
                <div class="lang-select">
                    <select id="lang-select">
                        <option value="en">🇺🇸 English</option>
                        <option value="ar">🇪🇬 العربية</option>
                        <option value="fr">🇫🇷 Français</option>
                        <option value="de">🇩🇪 Deutsch</option>
                        <option value="tr">🇹🇷 Türkçe</option>
                    </select>
                </div>
            </div>
        </div>
    `;

    header.prepend(topbar);

    // Language handling (simple demo)
    const select = topbar.querySelector('#lang-select');
    const saved = localStorage.getItem('lang') || 'en';
    select.value = saved;
    applyLanguage(saved);
    select.addEventListener('change', () => {
        const val = select.value;
        localStorage.setItem('lang', val);
        applyLanguage(val);
    });
};

// defer topbar creation until translations are ready

// Key-based i18n to avoid corrupting content
const i18n = {
    en: {
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.practice': 'Practice Areas',
        'nav.cases': 'Cases',
        'nav.attorneys': 'Attorneys',
        'nav.blog': 'Blog',
        'nav.contact': 'Contact',
        'top.login': 'Login',
        'top.signup': 'Sign Up',
        'about.title': 'About Alshwaf Law Firm',
        'about.intro': 'The Alshwaf Law Firm is a family-owned and operated legal practice with a rich history of providing exceptional legal services. Founded by Ahmed Fathy Al-Husseini Al-Shwaf, Vice President of the State Council, our firm combines traditional legal wisdom with modern approaches to meet the evolving needs of our clients. Our founder has distinguished himself through notable judicial service, including presiding over significant Administrative Court cases such as the appeal against the decision to seize land in Ramla Bolak (Case Nos. 55949, 55909, 55875, 55784 for judicial year 66, 2012), where the court ruled on August 21, 2013, to accept the lawsuits formally, suspend execution of the appealed decision, and refer the cases for further legal review.',
        'about.team': 'Our team includes dedicated professionals from the Alshwaf family:',
        'about.commitment': 'With a commitment to integrity, professionalism, and personalized service, we strive to achieve the best outcomes for our clients in all areas of law.'
    },
    ar: {
        'nav.home': 'الرئيسية',
        'nav.about': 'من نحن',
        'nav.practice': 'مجالات الممارسة',
        'nav.cases': 'القضايا',
        'nav.attorneys': 'المحامون',
        'nav.blog': 'المدونة',
        'nav.contact': 'اتصل بنا',
        'top.login': 'تسجيل الدخول',
        'top.signup': 'إنشاء حساب',
        'about.title': 'عن مكتب الشواف للمحاماة',
        'about.intro': 'يعد مكتب الشواف للمحاماة مؤسسة قانونية عائلية ذات تاريخ حافل بتقديم خدمات قانونية متميزة. تأسس على يد المستشار أحمد فتحي الحسيني الشواف، نائب رئيس مجلس الدولة، حيث يجمع مكتبنا بين الحكمة القانونية التقليدية والأساليب الحديثة لتلبية الاحتياجات المتطورة لعملائنا. وقد تميز مؤسس المكتب بخدمة قضائية مرموقة، من بينها رئاسته لقضايا هامة أمام محكمة القضاء الإداري مثل الطعن على قرار الاستيلاء على أراضي رملة بولاق (أرقام 55949، 55909، 55875، 55784 لسنة 66 قضائية، 2012)، حيث قضت المحكمة في 21/8/2013 بقبول الدعاوى شكلاً، ووقف تنفيذ القرار المطعون فيه، وإحالة القضايا لاستكمال الرأي القانوني.',
        'about.team': 'يضم فريقنا محترفين مخلصين من عائلة الشواف:',
        'about.commitment': 'بالتزامنا بالنزاهة والاحترافية والخدمة الشخصية، نسعى إلى تحقيق أفضل النتائج لعملائنا في جميع مجالات القانون.'
    }
};

// Mark elements with i18n keys (one-time)
function registerI18nKeys() {
    // Nav by hrefs
    const navMap = [
        ['a[href="index.html"]', 'nav.home'],
        ['a[href="about.html"]', 'nav.about'],
        ['a[href="practice-areas.html"]', 'nav.practice'],
        ['a[href="cases.html"]', 'nav.cases'],
        ['a[href="attorneys.html"]', 'nav.attorneys'],
        ['a[href="blog.html"]', 'nav.blog'],
        ['a[href="contact.html"]', 'nav.contact']
    ];
    navMap.forEach(([sel, key]) => {
        document.querySelectorAll(sel).forEach(el => el.dataset.i18n = key);
    });

    // About page specific
    if (location.pathname.endsWith('about.html')) {
        const container = document.querySelector('.main-content .container');
        if (container) {
            const ps = container.querySelectorAll('p');
            const h2 = container.querySelector('h2');
            if (h2) h2.dataset.i18n = 'about.title';
            if (ps[0]) ps[0].dataset.i18n = 'about.intro';
            if (ps[1]) ps[1].dataset.i18n = 'about.team';
            if (ps[3] || ps[2]) {
                const last = ps[3] || ps[2];
                last.dataset.i18n = 'about.commitment';
            }
        }
    }
}

function renderLanguage(lang) {
    const isArabic = lang === 'ar';
    document.documentElement.lang = isArabic ? 'ar' : 'en';
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.body.classList.toggle('rtl', isArabic);

    const dict = i18n[lang] || i18n.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
    });

    // Inputs placeholders (ids only)
    const inputs = document.querySelectorAll('input::placeholder');
    // Not directly accessible; set placeholders explicitly if IDs exist
    const name = document.getElementById('full-name') || document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    if (name) name.placeholder = isArabic ? 'الاسم الكامل' : 'Full Name';
    if (email) email.placeholder = isArabic ? 'البريد الإلكتروني' : 'Your Email';
    if (subject) subject.placeholder = isArabic ? 'الموضوع' : 'Subject';
    if (message) message.placeholder = isArabic ? 'رسالتك' : 'Your Message';
}

function applyLanguage(lang) {
    registerI18nKeys();
    renderLanguage(lang);
}

// Now create the topbar after i18n is defined
createTopbar();
