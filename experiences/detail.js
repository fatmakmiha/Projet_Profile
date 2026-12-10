// ============================================
// Experience Detail Page
// ============================================

const ui = {
    en: {
        back: "← Back to Portfolio",
        about: "About the internship",
        missions: "Key missions",
        links: "Project links",
        github: "GitHub repository",
        footer: "© 2026 Fatma Kmiha. All rights reserved.",
        toggleTheme: "Toggle dark mode"
    },
    fr: {
        back: "← Retour au portfolio",
        about: "À propos du stage",
        missions: "Missions principales",
        links: "Liens du projet",
        github: "Dépôt GitHub",
        footer: "© 2026 Fatma Kmiha. Tous droits réservés.",
        toggleTheme: "Basculer le mode sombre"
    }
};

const stages = {
    karray: {
        en: {
            company: "KARRAY GROUP",
            role: "Mobile Developer (Final-Year Project Internship)",
            date: "January 2026 – May 2026",
            summary: [
                "End-of-studies project internship at KARRAY GROUP focused on the TQM Performance mobile application.",
                "Designed and developed the app to provide access to quality management features, including audit, corrective actions, alerts, agenda, and dashboards, with offline mode integration."
            ],
            bullets: [
                "Designed and developed the TQM Performance mobile application.",
                "Implemented quality management modules: audit, corrective actions, alerts, agenda, and dashboards.",
                "Integrated offline mode for use without continuous network access.",
                "Worked with React Native, REST API, AsyncStorage, reverse engineering, and Agile methodology (XP)."
            ],
            tech: ["React Native", "REST API", "AsyncStorage", "Agile (XP)"],
            links: [
                { label: "GitHub repository", url: "https://github.com/yourprofile/tqm-performance" }
            ]
        },
        fr: {
            company: "KARRAY GROUP",
            role: "Développeuse Mobile (Stage de Projet Fin d'Études)",
            date: "Janvier 2026 – Mai 2026",
            summary: [
                "Stage de projet fin d'études chez KARRAY GROUP centré sur l'application mobile TQM Performance.",
                "Conception et développement de l'application pour faciliter l'accès aux fonctionnalités de gestion de la qualité, notamment les modules : audit, actions correctives, alertes, agenda et tableaux de bord, avec intégration du mode hors ligne."
            ],
            bullets: [
                "Conception et développement de l'application mobile TQM Performance.",
                "Implémentation des modules de gestion de la qualité : audit, actions correctives, alertes, agenda et tableaux de bord.",
                "Intégration du mode hors ligne pour une utilisation sans connexion continue.",
                "Travail avec React Native, API REST, AsyncStorage, rétro-ingénierie et méthode Agile (XP)."
            ],
            tech: ["React Native", "API REST", "AsyncStorage", "Agile (XP)"],
            links: [
                { label: "Dépôt GitHub", url: "https://github.com/yourprofile/tqm-performance" }
            ]
        }
    },
    "3t-mobile": {
        en: {
            company: "3T",
            role: "Mobile Development Internship",
            date: "January 2025 – February 2025",
            summary: [
                "Mobile development internship at 3T.",
                "Designed a mobile application serving as an optimized gateway to the agency website, with a complete mobile interface and secure authentication system integration."
            ],
            bullets: [
                "Designed a mobile application serving as an optimized gateway to the agency website.",
                "Built a complete mobile interface with React Native CLI.",
                "Integrated secure authentication with Firebase Authentication.",
                "Used Firebase Firestore for real-time data and EmailJS for email notifications."
            ],
            tech: ["React Native CLI", "Firebase Authentication", "Firestore", "EmailJS"],
            links: [
                { label: "GitHub repository", url: "https://github.com/yourprofile/3t-mobile-app" }
            ]
        },
        fr: {
            company: "3T",
            role: "Stage en développement mobile",
            date: "Janvier 2025 – Février 2025",
            summary: [
                "Stage en développement mobile chez 3T.",
                "Conception d’une application mobile servant de passerelle optimisée vers le site web de l’agence, avec une interface mobile complète et une intégration d’un système d’authentification sécurisé."
            ],
            bullets: [
                "Conception d’une application mobile servant de passerelle optimisée vers le site web de l’agence.",
                "Développement d’une interface mobile complète avec React Native CLI.",
                "Intégration d’un système d’authentification sécurisé avec Firebase Authentication.",
                "Utilisation de Firebase Firestore pour les données temps réel et d’EmailJS pour les notifications par e-mail."
            ],
            tech: ["React Native CLI", "Firebase Authentication", "Firestore", "EmailJS"],
            links: [
                { label: "Dépôt GitHub", url: "https://github.com/yourprofile/3t-mobile-app" }
            ]
        }
    },
    "3t-web": {
        en: {
            company: "3T",
            role: "Web Development Internship",
            date: "January 2024 – February 2024",
            summary: [
                "Web development internship at 3T.",
                "Created a static presentation website for a student association using HTML, CSS, and PHP."
            ],
            bullets: [
                "Created a static presentation website for a student association.",
                "Built responsive pages with HTML and CSS.",
                "Integrated PHP for server-side logic and form handling."
            ],
            tech: ["HTML", "CSS", "PHP"],
            links: [
                { label: "GitHub repository", url: "https://github.com/yourprofile/3t-web-project" }
            ]
        },
        fr: {
            company: "3T",
            role: "Stage en développement web",
            date: "Janvier 2024 – Février 2024",
            summary: [
                "Stage en développement web chez 3T.",
                "Création d’un site web statique de présentation pour une amicale avec HTML, CSS et PHP."
            ],
            bullets: [
                "Création d’un site web statique de présentation pour une amicale.",
                "Développement de pages responsives avec HTML et CSS.",
                "Intégration de PHP pour la logique côté serveur et la gestion des formulaires."
            ],
            tech: ["HTML", "CSS", "PHP"],
            links: [
                { label: "Dépôt GitHub", url: "https://github.com/yourprofile/3t-web-project" }
            ]
        }
    }
};

const stageKey = new URLSearchParams(window.location.search).get('stage') || 'karray';
const stage = stages[stageKey] || stages.karray;
const detailElement = document.getElementById('stageDetail');
const footerText = document.getElementById('footerText');
const backTop = document.getElementById('backTop');
const themeToggle = document.getElementById('themeToggle');
const languageButtons = document.querySelectorAll('.language-btn');

let currentLang = localStorage.getItem('language') === 'fr' ? 'fr' : 'en';

function render() {
    const data = stage[currentLang];
    const common = ui[currentLang];

    document.documentElement.lang = currentLang;
    document.title = `${data.role} | ${data.company} | Fatma Kmiha`;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.content = currentLang === 'fr'
            ? `${data.role} chez ${data.company} - Fatma Kmiha`
            : `${data.role} at ${data.company} - Fatma Kmiha`;
    }

    backTop.textContent = common.back;
    footerText.textContent = common.footer;
    themeToggle.setAttribute('aria-label', common.toggleTheme);

    detailElement.innerHTML = `
        <section class="detail-hero">
            <div class="container">
                <div class="detail-header">
                    <p class="detail-company">${data.company}</p>
                    <h1 class="detail-role">${data.role}</h1>
                    <p class="detail-date">${data.date}</p>
                    <div class="detail-tags">
                        ${data.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
            </div>
        </section>

        <section class="detail-block">
            <div class="container">
                <h2>${common.about}</h2>
                ${data.summary.map(text => `<p class="detail-text">${text}</p>`).join('')}
            </div>
        </section>

        <section class="detail-block">
            <div class="container">
                <h2>${common.missions}</h2>
                <ul class="detail-list">
                    ${data.bullets.map(bullet => `<li>${bullet}</li>`).join('')}
                </ul>
            </div>
        </section>

        <section class="detail-block">
            <div class="container">
                <h2>${common.links}</h2>
                <ul class="detail-list detail-links">
                    ${data.links.map(link => `
                        <li>
                            <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="detail-link">
                                🐙 ${link.label}
                            </a>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </section>

        <section class="detail-actions">
            <div class="container">
                <a href="../index.html" class="btn btn-primary detail-back-btn">${common.back}</a>
            </div>
        </section>
    `;

    updateLanguageButtons();
}

function updateLanguageButtons() {
    languageButtons.forEach(button => {
        button.classList.toggle('active', button.dataset.lang === currentLang);
    });
}

languageButtons.forEach(button => {
    button.addEventListener('click', () => {
        currentLang = button.dataset.lang;
        localStorage.setItem('language', currentLang);
        render();
    });
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

render();
