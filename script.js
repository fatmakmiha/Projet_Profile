// ============================================
// DOM Elements
// ============================================

// Navigation
const navbar = document.querySelector('.navbar');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const languageButtons = document.querySelectorAll('.language-btn');

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');

// Back to Top Button
const backToTop = document.getElementById('backToTop');

// Sections for animations
const sections = document.querySelectorAll('.section');

// Contact Form
const contactForm = document.getElementById('contactForm');

// Quiz Elements
const quizStart = document.getElementById('quizStart');
const quizQuestion = document.getElementById('quizQuestion');
const quizResult = document.getElementById('quizResult');
const startQuizBtn = document.getElementById('startQuizBtn');
const nextQuestionBtn = document.getElementById('nextQuestionBtn');
const restartQuizBtn = document.getElementById('restartQuizBtn');
const questionText = document.getElementById('questionText');
const answersList = document.getElementById('answersList');
const progressFill = document.getElementById('progressFill');
const questionCounter = document.getElementById('questionCounter');
const finalScore = document.getElementById('finalScore');
const finalPercentage = document.getElementById('finalPercentage');
const resultMessage = document.getElementById('resultMessage');
const resultIcon = document.getElementById('resultIcon');
const timerFill = document.getElementById('timerFill');
const quizTimerText = document.getElementById('quizTimerText');

// ============================================
// Quiz Data - Class Quiz "Who Knows Our Class Best?"
// ============================================

const quizQuestions = {
    en: [
        {
            question: "Among your friends, who has the cult expression « خلّوني في الإطار »?",
            answers: ["Balkis Hajlewi", "Ahmed Trabelsi", "amir Gammar", "Mariem Fakhfekh"],
            correct: 0
        },
        {
            question: "Who often says « Ya monsieur, bich ta3tina +1 ? »",
            answers: ["Aymen Trabelsi", "Yasmine Ellouze", "Youssef Ketata", "Farah Mkaouer"],
            correct: 1
        },
        {
            question: "Who arrives first at IIT?",
            answers: ["Chedi chakroun", "Fatma kmiha", "Abderrahmen Ben Amar", "Youssef Meftah"],
            correct: 1
        },
        {
            question: "Who skipped class the most? 😂",
            answers: ["Tasnim Yaich", "Farah Mkaouer", "Mohamed Ozghan Kaya", "Yasmine Ellouze"],
            correct: 2
        },
        {
            question: "Who played the role of « Nader on screen »?",
            answers: ["Balkis Hajlewi", "Mohamed Ozghan Kaya", "Chedi", "Tasnim Yaich"],
            correct: 1
        },
        {
            question: "Who is the quietest boy in class?",
            answers: ["fatma kmiha", "Chedi", "Farah Mkaouer", "Yasmine Ellouze"],
            correct: 1
        },
        {
            question: "Who is the quietest girl in class?",
            answers: ["Balkis Hajlewi", "Tasnim Yaich", "fatma kmiha", "Farah Mkaouer"],
            correct: 1
        },
        {
            question: "Who gets stressed the most in class? 😂",
            answers: ["Mohamed Ozghan Kaya", "fatma kmiha", "Chedi", "Balkis Hajlewi"],
            correct: 1
        },
        {
            question: "Who always wants to organize programs to go eat? 🍕",
            answers: ["Yasmine Ellouze", "Tasnim", "Farah", "fatma kmiha"],
            correct: 2
        },
        {
            question: "In your opinion, which is the hardest teacher? 😂",
            answers: ["The math teacher", "The computer science teacher", "The physics teacher", "Another teacher"],
            correct: 0,
            poll: true
        }
    ],
    fr: [
        {
            question: "Parmi vos amis, qui a l'expression culte « خلّوني في الإطار » ?",
            answers: ["Balkis Hajlewi", "Yasmine Ellouze", "fatma kmiha", "Chedi"],
            correct: 0
        },
        {
            question: "Qui dit souvent « Ya monsieur, bich ta3tina +1 ? »",
            answers: ["fatma kmiha", "Yasmine Ellouze", "Tasnim Yaich", "Farah Mkaouer"],
            correct: 1
        },
        {
            question: "Qui arrive le premier à l'IIT ?",
            answers: ["Chedi ", "fatma kmiha", "Balkis Hajlewi", "Mohamed Ozghan Kaya"],
            correct: 1
        },
        {
            question: "Chkoun akther we7id chmeyti fil classe ? 😂",
            answers: ["Tasnim Yaich", "Farah Mkaouer", "Mohamed Ozghan Kaya", "Yasmine Ellouze"],
            correct: 2
        },
        {
            question: "Qui a joué le rôle de « Nader à l'écran » ?",
            answers: ["Balkis Hajlewi", "Mohamed Ozghan Kaya", "Chedi", "Tasnim Yaich"],
            correct: 1
        },
        {
            question: "Qui est le garçon le plus silencieux de la classe ?",
            answers: ["fatma kmiha", "Chedi", "Farah Mkaouer", "Yasmine Ellouze"],
            correct: 1
        },
        {
            question: "Qui est la fille la plus silencieuse de la classe ?",
            answers: ["Balkis Hajlewi", "Tasnim Yaich", "fatma kmiha", "Farah Mkaouer"],
            correct: 1
        },
        {
            question: "Chkoun akther we7id yetnerviza fil classe ? 😂",
            answers: ["Mohamed Ozghan Kaya", "fatma kmiha", "Chedi", "Balkis Hajlewi"],
            correct: 1
        },
        {
            question: "Qui veut toujours organiser des programmes pour aller manger ? 🍕",
            answers: ["Yasmine Ellouze", "Tasnim Yaich", "Farah Mkaouar", "fatma kmiha"],
            correct: 2
        },
        {
            question: "Selon vous, quel est le professeur le plus difficile parmi les enseignants ? 😂",
            answers: ["Le professeur de mathématiques", "Le professeur d'informatique", "Le professeur de physique", "Un autre professeur"],
            correct: 0,
            poll: true
        }
    ]
};

// ============================================
// Quiz State Variables
// ============================================

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let timerInterval = null;
let questionStartTime = 0;

const QUIZ_TIME_LIMIT = 20;   // seconds per question
const QUIZ_MAX_POINTS = 1000; // points for an instant correct answer
const QUIZ_MIN_POINTS = 100;  // minimum points for a correct answer
const QUIZ_POLL_POINTS = 500; // flat points for the anonymous poll

// ============================================
// Translations
// ============================================

const translations = {
    en: {
        meta: {
            title: "Fatma Kmiha | Portfolio",
            description: "Fatma Kmiha - Computer Engineering Student & Junior Full Stack Developer Portfolio"
        },
        common: {
            language: "Language",
            toggleTheme: "Toggle dark mode",
            toggleMenu: "Toggle menu",
            backToTop: "Back to top"
        },
        nav: {
            home: "Home",
            about: "About",
            skills: "Skills",
            projects: "Projects",
            education: "Education",
            experience: "Experience",
            certificates: "Certificates",
            quiz: "Quiz",
            contact: "Contact"
        },
        hero: {
            greeting: "Hi, I'm",
            title: "Computer Engineering Student & Junior Developer",
            description: "Engineering student in Computer Engineering, specializing in Information Systems Development. Passionate about Web Development, Mobile Applications, and Full Stack Development.",
            downloadCv: "Download CV",
            contactMe: "Contact Me",
            profileCaption: "Computer Engineering Student"
        },
        about: {
            title: "About Me",
            p1: "I am a Computer Engineering student at the International Institute of Technology (IIT), holding a Bachelor's degree in Information Technology with a specialization in Information Systems Development from ISET Sfax.",
            p2: "My academic journey has equipped me with a strong foundation in programming, software development, and system design. I am deeply passionate about technology and continuously expanding my knowledge in various domains including Web Development, Mobile Application Development, Full Stack Development, UI/UX Design, Power BI, Big Data, and Artificial Intelligence.",
            p3: "Currently, I am actively seeking an internship opportunity to apply my technical skills in a real-world environment, gain professional experience, and contribute to innovative projects while learning from experienced professionals.",
            interestsTitle: "Areas of Interest"
        },
        interests: {
            web: "Web Development",
            mobile: "Mobile Development",
            uiux: "UI/UX Design",
            powerbi: "Power BI & Big Data",
            ai: "AI & Automation",
            fullstack: "Full Stack Dev"
        },
        skills: {
            title: "Technical Skills",
            programmingLanguages: "Programming Languages",
            webDevelopment: "Web Development",
            mobileDevelopment: "Mobile Development",
            databases: "Databases & Data",
            tools: "Tools & Design"
        },
        projects: {
            title: "Projects",
            tqmTitle: "TQM Performance",
            tqmDescription: "A mobile application designed to manage quality management processes, including audits, risks, suppliers and performance indicators.",
            travelAgencyTitle: "Travel Agency",
            travelAgencyDescription: "Mobile travel management app for searching, comparing and booking hotels and personalized travel offers, with advanced filtering, admin dashboard, real-time sync and Firebase authentication.",
            memoryCraftTitle: "MemoryCraft",
            memoryCraftDescription: "Immersive VR 4D memories platform showcase site presenting a concept for capturing and replaying memories in virtual reality: 360° films, binaural sound and 4D immersion, built with React.",
            weddingTitle: "Wedding App",
            weddingDescription: "Web platform for wedding planning and organization: guest management, attendance list, tasks, timeline, data dashboard and chatbot, built with React.js, Next.js, MySQL, Bootstrap and Django.",
            viewProject: "View Project →"
        },
        education: {
            title: "Education",
            engineeringTitle: "Engineering Degree in Computer Engineering",
            engineeringInstitution: "International Institute of Technology (IIT)",
            engineeringDate: "2026 – Present",
            bachelorTitle: "Bachelor's Degree in Information Technology",
            bachelorInstitution: "Information Systems Development – ISET Sfax",
            bachelorDate: "Completed",
            bacTitle: "Baccalaureate in Mathematics",
            bacInstitution: "High School",
            bacDate: "2023"
        },
        experience: {
            title: "Professional Experience",
            karrayTitle: "Mobile Developer (Final-Year Project Internship)",
            karrayDate: "January 2026 – May 2026",
            karrayBullet1: "Designed and developed the TQM Performance mobile application, providing access to quality management features including audit, corrective actions, alerts, agenda, and dashboards, with offline mode integration.",
            karrayBullet2: "Technologies used: React Native, REST API, AsyncStorage, reverse engineering, Agile methodology (XP).",
            mobileTitle: "Mobile Development Internship",
            mobileBullet: "Designed a mobile application serving as an optimized gateway to the agency website, with a complete mobile interface and secure authentication system integration.",
            mobileDate: "January 2025 – February 2025",
            webTitle: "Web Development Internship",
            webBullet: "Created a static presentation website for a student association with HTML, CSS, and PHP.",
            webDate: "January 2024 – February 2024",
            viewDetails: "View Details →"
        },
        certificates: {
            title: "Certificates & Workshops",
            responsive: "Responsive Web Design",
            jsAlgorithms: "JavaScript Algorithms and Data Structures",
            pythonPowerBI: "Python and Power BI",
            powerBI: "Power BI",
            uiuxFigma: "UI/UX Design with Figma",
            iot: "IoT Workshop",
            cyber: "Cyber Security Workshop",
            cloud: "Cloud Learning Badges"
        },
        quiz: {
            title: "Who Knows Our Class Best? Quiz 😂🎓",
            introTitle: "Who Knows Our Class Best?",
            introText: "10 questions about your classmates — who knows them best?",
            start: "Start Quiz",
            next: "Next Question",
            completedTitle: "Quiz Completed!",
            yourScore: "Your Score:",
            percentage: "Percentage:",
            points: "points",
            questionCounter: "Question {current} of {total}",
            restart: "Play Again",
            resultExcellent: "Amazing! You know your class inside out!",
            resultGood: "Great job! You know your classmates pretty well.",
            resultAverage: "Not bad! A little more attention next time.",
            resultKeepPracticing: "Keep practicing — you'll get to know them better!"
        },
        contact: {
            title: "Contact Me",
            getInTouch: "Get in Touch",
            intro: "I'm currently looking for internship opportunities. Feel free to reach out!",
            email: "fatma.kmiha.ing@gmail.com",
            linkedin: "https://www.linkedin.com/in/fatma-kmiha/",
            github: "https://github.com/fatmakmiha",
            name: "Name",
            emailLabel: "Email",
            message: "Message",
            send: "Send Message",
            errors: {
                name: "Please enter your name",
                emailEmpty: "Please enter your email",
                emailInvalid: "Please enter a valid email address",
                message: "Please enter your message",
                success: "Thank you for your message! I will get back to you soon."
            }
        },
        footer: {
            rights: "© 2026 Fatma Kmiha. All rights reserved."
        }
    },
    fr: {
        meta: {
            title: "Fatma Kmiha | Portfolio",
            description: "Fatma Kmiha - Étudiante en informatique & développeuse full stack junior - Portfolio"
        },
        common: {
            language: "Langue",
            toggleTheme: "Basculer le mode sombre",
            toggleMenu: "Afficher le menu",
            backToTop: "Retour en haut"
        },
        nav: {
            home: "Accueil",
            about: "À propos",
            skills: "Compétences",
            projects: "Projets",
            education: "Formation",
            experience: "Expérience",
            certificates: "Certificats",
            quiz: "Quiz",
            contact: "Contact"
        },
        hero: {
            greeting: "Bonjour, je suis",
            title: "Étudiante en informatique & développeuse junior",
            description: "Étudiante en cycle d'ingénieur en informatique, spécialisée en développement de systèmes d'information. Passionnée par le développement web, les applications mobiles et le développement full stack.",
            downloadCv: "Télécharger le CV",
            contactMe: "Me contacter",
            profileCaption: "Étudiante en informatique"
        },
        about: {
            title: "À propos de moi",
            p1: "Je suis étudiante en cycle d'ingénieur en informatique à l'International Institute of Technology (IIT), titulaire d'une licence en technologies de l'information avec une spécialisation en développement de systèmes d'information à l'ISET Sfax.",
            p2: "Mon parcours académique m'a permis d'acquérir une solide base en programmation, en développement logiciel et en conception de systèmes. Je suis passionnée par la technologie et j'élargis continuellement mes connaissances dans plusieurs domaines, notamment le développement web, le développement d'applications mobiles, le développement full stack, le design UI/UX, Power BI, le Big Data et l'intelligence artificielle.",
            p3: "Actuellement, je recherche activement une opportunité de stage pour mettre mes compétences techniques en pratique dans un environnement réel, acquérir de l'expérience professionnelle et contribuer à des projets innovants tout en apprenant auprès de professionnels expérimentés.",
            interestsTitle: "Domaines d'intérêt"
        },
        interests: {
            web: "Développement Web",
            mobile: "Développement Mobile",
            uiux: "Design UI/UX",
            powerbi: "Power BI & Big Data",
            ai: "IA & Automatisation",
            fullstack: "Full Stack"
        },
        skills: {
            title: "Compétences techniques",
            programmingLanguages: "Langages de programmation",
            webDevelopment: "Développement Web",
            mobileDevelopment: "Développement Mobile",
            databases: "Bases de données & Données",
            tools: "Outils & Design"
        },
        projects: {
            title: "Projets",
            tqmTitle: "TQM Performance",
            tqmDescription: "Une application mobile conçue pour gérer les processus de management de la qualité, notamment les audits, les risques, les fournisseurs et les indicateurs de performance.",
            travelAgencyTitle: "Travel Agency",
            travelAgencyDescription: "Application mobile de gestion de voyages pour rechercher, comparer et réserver des hôtels et des offres de voyage personnalisées, avec filtrage avancé, administration, synchronisation en temps réel et authentification Firebase.",
            memoryCraftTitle: "MemoryCraft",
            memoryCraftDescription: "Site vitrine d'une plateforme de souvenirs immersifs VR 4D présentant un concept innovant de captation et restitution de souvenirs en réalité virtuelle : films 360°, son binaural et immersion 4D, développé avec React.",
            weddingTitle: "Wedding App",
            weddingDescription: "Plateforme web dédiée à la planification et à l'organisation de mariages : gestion des invités, liste de présence, tâches, timeline, dashboard de données et chatbot, développée avec React.js, Next.js, MySQL, Bootstrap et Django.",
            viewProject: "Voir le projet →"
        },
        education: {
            title: "Formation",
            engineeringTitle: "Diplôme d'ingénieur en informatique",
            engineeringInstitution: "International Institute of Technology (IIT)",
            engineeringDate: "2026 – Aujourd'hui",
            bachelorTitle: "Licence en technologies de l'information",
            bachelorInstitution: "Développement de systèmes d'information – ISET Sfax",
            bachelorDate: "Terminée",
            bacTitle: "Baccalauréat en mathématiques",
            bacInstitution: "Lycée",
            bacDate: "2023"
        },
        experience: {
            title: "Expérience professionnelle",
            karrayTitle: "Développeuse Mobile (Stage de Projet Fin d'Études)",
            karrayDate: "Janvier 2026 – Mai 2026",
            karrayBullet1: "Conception et développement de l'application mobile TQM Performance facilitant l'accès aux fonctionnalités de gestion de la qualité, comprenant les modules : audit, actions correctives, alertes, agenda et tableaux de bord, avec intégration du mode hors ligne.",
            karrayBullet2: "Technologies utilisées : React Native, API REST, AsyncStorage, rétro-ingénierie, méthode Agile (XP).",
            mobileTitle: "Stage en développement mobile",
            mobileBullet: "Conception d’une application mobile servant de passerelle optimisée vers le site web de l’agence avec une interface mobile complète et intégration d’un système d’authentification sécurisé.",
            mobileDate: "Janvier 2025 – Février 2025",
            webTitle: "Stage en développement web",
            webBullet: "Création d’un site web statique de présentation pour une amicale avec HTML, CSS et PHP.",
            webDate: "Janvier 2024 – Février 2024",
            viewDetails: "Voir les détails →"
        },
        certificates: {
            title: "Certificats & Ateliers",
            responsive: "Conception de sites web responsives",
            jsAlgorithms: "Algorithmes et structures de données JavaScript",
            pythonPowerBI: "Python et Power BI",
            powerBI: "Power BI",
            uiuxFigma: "Conception UI/UX avec Figma",
            iot: "Atelier IoT",
            cyber: "Atelier de cybersécurité",
            cloud: "Badges Cloud"
        },
        quiz: {
            title: "Qui connaît le mieux notre classe ? 😂🎓",
            introTitle: "Qui connaît le mieux notre classe ?",
            introText: "10 questions sur vos camarades de classe — qui les connaît le mieux ?",
            start: "Commencer le quiz",
            next: "Question suivante",
            completedTitle: "Quiz terminé !",
            yourScore: "Votre score :",
            percentage: "Pourcentage :",
            points: "points",
            questionCounter: "Question {current} sur {total}",
            restart: "Rejouer",
            resultExcellent: "Incroyable ! Vous connaissez votre classe par cœur !",
            resultGood: "Beau travail ! Vous connaissez bien vos camarades.",
            resultAverage: "Pas mal ! Un peu plus d'attention la prochaine fois.",
            resultKeepPracticing: "Continuez à pratiquer — vous les connaîtrez mieux !"
        },
        contact: {
            title: "Contactez-moi",
            getInTouch: "Restons en contact",
            intro: "Je recherche actuellement des opportunités de stage. N'hésitez pas à me contacter !",
            email: "your.email@example.com",
            linkedin: "Profil LinkedIn",
            github: "Profil GitHub",
            name: "Nom",
            emailLabel: "E-mail",
            message: "Message",
            send: "Envoyer le message",
            errors: {
                name: "Veuillez entrer votre nom",
                emailEmpty: "Veuillez entrer votre e-mail",
                emailInvalid: "Veuillez entrer une adresse e-mail valide",
                message: "Veuillez entrer votre message",
                success: "Merci pour votre message ! Je vous répondrai bientôt."
            }
        },
        footer: {
            rights: "© 2026 Fatma Kmiha. Tous droits réservés."
        }
    }
};

let currentLanguage = 'en';

function getTranslation(key) {
    return key.split('.').reduce((value, part) => value && value[part], translations[currentLanguage]);
}

function getQuizQuestions() {
    return quizQuestions[currentLanguage] || quizQuestions.en;
}

function applyLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const translation = getTranslation(element.dataset.i18n);
        if (translation !== undefined) {
            element.textContent = translation;
        }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
        const translation = getTranslation(element.dataset.i18nAriaLabel);
        if (translation !== undefined) {
            element.setAttribute('aria-label', translation);
        }
    });

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.content = getTranslation('meta.description');
    }
    document.title = getTranslation('meta.title');

    languageButtons.forEach(button => {
        button.classList.toggle('active', button.dataset.lang === language);
    });

    localStorage.setItem('language', language);

    if (!quizQuestion.classList.contains('hidden')) {
        loadQuestion();
    } else if (!quizResult.classList.contains('hidden')) {
        showResults();
    }
}

// ============================================
// Navigation & Smooth Scrolling
// ============================================

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// ============================================
// Mobile Menu Toggle
// ============================================

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ============================================
// Language Toggle
// ============================================

// Check for saved language preference or default to English
const savedLanguage = localStorage.getItem('language') === 'fr' ? 'fr' : 'en';

languageButtons.forEach(button => {
    button.addEventListener('click', () => {
        applyLanguage(button.dataset.lang);
    });
});

// ============================================
// Dark/Light Mode Toggle
// ============================================

// Check for saved theme preference or default to light
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Save theme preference
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

// ============================================
// Back to Top Button
// ============================================

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// Section Fade-in Animations
// ============================================

// Use Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// ============================================
// Contact Form Validation
// ============================================

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Reset error messages
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('messageError').textContent = '';
    
    let isValid = true;
    
    // Validate name
    if (name === '') {
        document.getElementById('nameError').textContent = getTranslation('contact.errors.name');
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        document.getElementById('emailError').textContent = getTranslation('contact.errors.emailEmpty');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = getTranslation('contact.errors.emailInvalid');
        isValid = false;
    }
    
    // Validate message
    if (message === '') {
        document.getElementById('messageError').textContent = getTranslation('contact.errors.message');
        isValid = false;
    }
    
    // If valid, show success message (in real app, send to server)
    if (isValid) {
        alert(getTranslation('contact.errors.success'));
        contactForm.reset();
    }
});

// ============================================
// Quiz Functions
// ============================================

// Start Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    stopTimer();
    
    quizStart.classList.add('hidden');
    quizQuestion.classList.remove('hidden');
    quizResult.classList.add('hidden');
    
    loadQuestion();
}

// Load Current Question
function loadQuestion() {
    const questions = getQuizQuestions();
    const currentQuestion = questions[currentQuestionIndex];
    
    // Update question text
    questionText.textContent = currentQuestion.question;
    
    // Update progress
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressFill.style.width = progress + '%';
    questionCounter.textContent = getTranslation('quiz.questionCounter')
        .replace('{current}', currentQuestionIndex + 1)
        .replace('{total}', questions.length);
    
    // Clear previous answers
    answersList.innerHTML = '';
    selectedAnswer = null;
    nextQuestionBtn.disabled = true;
    
    // Create answer options
    currentQuestion.answers.forEach((answer, index) => {
        const answerOption = document.createElement('button');
        answerOption.classList.add('answer-option', 'option-' + (index + 1));
        answerOption.textContent = answer;
        answerOption.dataset.index = index;
        
        answerOption.addEventListener('click', () => selectAnswer(index));
        
        answersList.appendChild(answerOption);
    });
    
    // Start the question timer
    questionStartTime = Date.now();
    timerFill.classList.remove('low');
    startTimer();
}

// ============================================
// Quiz Timer (Kahoot-style countdown)
// ============================================

function startTimer() {
    stopTimer();
    updateTimer();
    timerInterval = setInterval(updateTimer, 100);
}

function updateTimer() {
    const elapsed = (Date.now() - questionStartTime) / 1000;
    const remaining = Math.max(0, QUIZ_TIME_LIMIT - elapsed);
    const percent = (remaining / QUIZ_TIME_LIMIT) * 100;
    
    timerFill.style.width = percent + '%';
    quizTimerText.textContent = Math.ceil(remaining);
    timerFill.classList.toggle('low', remaining <= 5);
    
    if (remaining <= 0) {
        stopTimer();
        nextQuestion();
    }
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Select Answer
function selectAnswer(index) {
    selectedAnswer = index;
    
    // Update visual selection
    const options = answersList.querySelectorAll('.answer-option');
    options.forEach((option, i) => {
        if (i === index) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
    
    // Enable next button
    nextQuestionBtn.disabled = false;
}

// Next Question
function nextQuestion() {
    const questions = getQuizQuestions();
    if (currentQuestionIndex >= questions.length) return;
    
    const currentQuestion = questions[currentQuestionIndex];
    nextQuestionBtn.disabled = true;
    stopTimer();
    
    if (selectedAnswer !== null) {
        if (currentQuestion.poll) {
            // Anonymous poll: flat participation points
            score += QUIZ_POLL_POINTS;
        } else if (selectedAnswer === currentQuestion.correct) {
            // Faster correct answers earn more points (1000 -> 100)
            const elapsed = (Date.now() - questionStartTime) / 1000;
            const speedRatio = Math.max(0, 1 - elapsed / QUIZ_TIME_LIMIT);
            score += Math.round(QUIZ_MIN_POINTS + (QUIZ_MAX_POINTS - QUIZ_MIN_POINTS) * speedRatio);
        }
    }
    
    // Move to next question or show results
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Show Results
function showResults() {
    quizQuestion.classList.add('hidden');
    quizResult.classList.remove('hidden');
    stopTimer();
    
    // Percentage of maximum possible points
    const questions = getQuizQuestions();
    const maxScore = questions.reduce((sum, q) => sum + (q.poll ? QUIZ_POLL_POINTS : QUIZ_MAX_POINTS), 0);
    const percentage = Math.round((score / maxScore) * 100);
    
    // Update result display
    finalScore.textContent = score;
    finalPercentage.textContent = percentage;
    
    // Set icon and message based on score
    if (percentage >= 80) {
        resultIcon.textContent = '🎉';
        resultMessage.textContent = getTranslation('quiz.resultExcellent');
    } else if (percentage >= 60) {
        resultIcon.textContent = '👍';
        resultMessage.textContent = getTranslation('quiz.resultGood');
    } else if (percentage >= 40) {
        resultIcon.textContent = '📚';
        resultMessage.textContent = getTranslation('quiz.resultAverage');
    } else {
        resultIcon.textContent = '💪';
        resultMessage.textContent = getTranslation('quiz.resultKeepPracticing');
    }
    
    // Update progress bar to 100%
    progressFill.style.width = '100%';
}

// Restart Quiz
function restartQuiz() {
    startQuiz();
}

// ============================================
// Quiz Event Listeners
// ============================================

startQuizBtn.addEventListener('click', startQuiz);
nextQuestionBtn.addEventListener('click', nextQuestion);
restartQuizBtn.addEventListener('click', restartQuiz);

// ============================================
// Initialize
// ============================================

// Run when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Apply saved language and theme
    applyLanguage(savedLanguage);
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
    
    // Make hero section visible immediately
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }
});
