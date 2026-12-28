// ============================================
// Project Detail Page
// ============================================

const ui = {
    en: {
        back: "← Back to Portfolio",
        about: "About the project",
        features: "Key features",
        links: "Project links",
        liveDemo: "Live demo",
        openSite: "Open the site",
        footer: "© 2026 Fatma Kmiha. All rights reserved.",
        toggleTheme: "Toggle dark mode"
    },
    fr: {
        back: "← Retour au portfolio",
        about: "À propos du projet",
        features: "Fonctionnalités clés",
        links: "Liens du projet",
        liveDemo: "Aperçu du site",
        openSite: "Ouvrir le site",
        footer: "© 2026 Fatma Kmiha. Tous droits réservés.",
        toggleTheme: "Basculer le mode sombre"
    }
};

const projects = {
    "travel-agency": {
        en: {
            type: "Academic Project",
            title: "Travel Agency",
            date: "Oct. 2025 – Dec. 2025",
            summary: [
                "A mobile application for searching, comparing and booking hotels and personalized travel offers.",
                "It includes an advanced filtering system and an administration interface for content management."
            ],
            features: [
                "Search, comparison and booking of hotels and personalized travel offers.",
                "Advanced filtering system based on price, amenities and ratings.",
                "Admin interface for content management.",
                "Real-time data synchronization and secure authentication via Firebase."
            ],
            tech: ["Flutter", "Firebase", "Material Design"],
            links: [
                { label: "GitHub repository", url: "https://github.com/fatmakmiha/travelagency" }
            ]
        },
        fr: {
            type: "Projet académique",
            title: "Travel Agency",
            date: "Oct. 2025 – Déc. 2025",
            summary: [
                "Application mobile permettant la recherche, la comparaison et la réservation d'hôtels et d'offres de voyage personnalisées.",
                "Elle comprend un système de filtrage avancé et une interface d'administration pour la gestion des contenus."
            ],
            features: [
                "Recherche, comparaison et réservation d'hôtels et d'offres de voyage personnalisées.",
                "Système de filtrage avancé basé sur le prix, les équipements et les notes.",
                "Interface d'administration pour la gestion des contenus.",
                "Synchronisation en temps réel des données et authentification sécurisée via Firebase."
            ],
            tech: ["Flutter", "Firebase", "Material Design"],
            links: [
                { label: "Dépôt GitHub", url: "https://github.com/fatmakmiha/travelagency" }
            ]
        },
        siteUrl: "" // TODO: remplacer par l'URL Netlify du site (ex: https://travel-agency.netlify.app)
    },
    memorycraft: {
        en: {
            type: "Academic Project",
            title: "MemoryCraft",
            date: "Nov. 2025 – Dec. 2025",
            summary: [
                "A showcase website for an immersive VR 4D memories platform.",
                "It presents an innovative concept for capturing and replaying memories in virtual reality."
            ],
            features: [
                "Concept based on 360° films, binaural sound and 4D immersion.",
                "Content structured around the concept, the 5-step process, pricing offers and customer testimonials."
            ],
            tech: ["React"],
            links: [
                { label: "GitHub repository", url: "https://github.com/fatmakmiha/MemoryCraft" }
            ]
        },
        fr: {
            type: "Projet académique",
            title: "MemoryCraft",
            date: "Nov. 2025 – Déc. 2025",
            summary: [
                "Site vitrine d'une plateforme de souvenirs immersifs VR 4D.",
                "Il présente un concept innovant de captation et restitution de souvenirs en réalité virtuelle."
            ],
            features: [
                "Concept basé sur les films 360°, le son binaural et l'immersion 4D.",
                "Contenu structuré autour du concept, du processus en 5 étapes, des offres tarifaires et des témoignages clients."
            ],
            tech: ["React"],
            links: [
                { label: "Dépôt GitHub", url: "https://github.com/fatmakmiha/MemoryCraft" }
            ]
        },
        siteUrl: "https://memory-craft.netlify.app/"
    },
    "wedding-app": {
        en: {
            type: "Academic Project",
            title: "Wedding App",
            date: "Mar. 2025 – May 2025",
            summary: [
                "A web platform dedicated to wedding planning and organization.",
                "It helps manage guests, attendance, tasks, timeline, and event data."
            ],
            features: [
                "Guest management, attendance list, tasks and timeline.",
                "Dashboard with data visualization.",
                "Chatbot to assist users."
            ],
            tech: ["React.js", "Next.js", "MySQL", "Bootstrap", "Django"],
            links: [
                { label: "GitHub repository", url: "https://github.com/fatmakmiha/Projet-Wedding-App" }
            ]
        },
        fr: {
            type: "Projet académique",
            title: "Wedding App",
            date: "Mars 2025 – Mai 2025",
            summary: [
                "Plateforme web dédiée à la planification et à l'organisation de mariages.",
                "Elle permet de gérer les invités, la liste de présence, les tâches, la timeline et les données de l'événement."
            ],
            features: [
                "Gestion des invités, liste de présence, tâches et timeline.",
                "Dashboard avec visualisation des données.",
                "Chatbot destiné à accompagner les utilisateurs."
            ],
            tech: ["React.js", "Next.js", "MySQL", "Bootstrap", "Django"],
            links: [
                { label: "Dépôt GitHub", url: "https://github.com/fatmakmiha/Projet-Wedding-App" }
            ]
        },
        siteUrl: "" // TODO: remplacer par l'URL Netlify du site
    }
};

const projectKey = new URLSearchParams(window.location.search).get('project') || 'tqm';
const project = projects[projectKey] || projects.tqm;
const detailElement = document.getElementById('projectDetail');
const footerText = document.getElementById('footerText');
const backTop = document.getElementById('backTop');
const themeToggle = document.getElementById('themeToggle');
const languageButtons = document.querySelectorAll('.language-btn');

let currentLang = localStorage.getItem('language') === 'fr' ? 'fr' : 'en';

function render() {
    const data = project[currentLang];
    const common = ui[currentLang];

    document.documentElement.lang = currentLang;
    document.title = `${data.title} | Fatma Kmiha`;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.content = currentLang === 'fr'
            ? `${data.title} - Projet de Fatma Kmiha`
            : `${data.title} - Project by Fatma Kmiha`;
    }

    backTop.textContent = common.back;
    footerText.textContent = common.footer;
    themeToggle.setAttribute('aria-label', common.toggleTheme);

    detailElement.innerHTML = `
        <section class="detail-hero">
            <div class="container">
                <div class="detail-header">
                    <p class="detail-company">${data.type}</p>
                    <h1 class="detail-role">${data.title}</h1>
                    ${data.date ? `<p class="detail-date">${data.date}</p>` : ''}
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
                <h2>${common.features}</h2>
                <ul class="detail-list">
                    ${data.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        </section>

        ${project.siteUrl ? `
        <section class="detail-block">
            <div class="container">
                <h2>${common.liveDemo}</h2>
                <div class="site-preview">
                    <iframe src="${project.siteUrl}" title="${data.title}" loading="lazy"></iframe>
                </div>
                <p class="detail-text">
                    <a href="${project.siteUrl}" target="_blank" rel="noopener noreferrer" class="detail-link">
                        🔗 ${common.openSite}
                    </a>
                </p>
            </div>
        </section>
        ` : ''}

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
