// Traducciones
const translations = {
  es: {
    "nav-about": "Sobre mí",
    "nav-education": "Educación",
    "nav-knowledge": "Conocimientos",
    "nav-skills": "Habilidades",
    "nav-projects": "Proyectos",
    "nav-certifications": "Certificaciones",
    "nav-contact": "Contacto",
    "hero-subtitle": "Ingeniero de Desarrollo",
    "hero-download-cv": "Descargar CV",
    "about-title": "Sobre Mí",
    "about-text": "Como estudiante de Ingeniería de Desarrollo de Software y apasionado por la tecnología, cuento con formación en el desarrollo de aplicaciones web modernas, abarcando tanto el front-end como el back-end. Esta área me ha permitido desarrollar una mentalidad analítica, habilidades para la resolución de problemas y una visión de procesos organizacionales. Además tengo un fuerte interés por el desarrollo de aplicaciones móviles, así como el QA Testing y el marketing, áreas que complementan mi perfil al permitir crear productos atractivos y funcionales. Me caracterizo por ser una persona proactiva, con una sólida capacidad de adaptabilidad y aprendizaje continuo.",
    "education-title": "Educación",
    "education-degree-1": "Técnico profesional en Programación de Software",
    "education-university-1": "CIAF Educación Superior",
    "education-date-1": "2023-2025",
    "education-degree-2": "Tecnólogo en Desarrollo de Software",
    "education-university-2": "CIAF Educación Superior",
    "education-date-2": "2025-2026",
    "education-degree-3": "Bachiller Académico",
    "education-university-3": "Instituto Pedagógico Harvard",
    "education-date-3": "2021",
    "services-title": "Conocimientos",
    "services-web-title": "Desarrollo Web",
    "services-web-desc": "Creación de aplicaciones web modernas y responsivas, desarrollo de interfaces de usuario interactivas y experiencias de usuario optimizadas.",
    "services-db-title": "Bases de Datos",
    "services-db-desc": "Diseño e implementación de bases de datos relacionales. Optimización de consultas y gestión de datos para aplicaciones escalables y de alto rendimiento.",
    "services-eng-title": "Ingeniería de Software",
    "services-eng-desc": "Aplicación de metodologías ágiles, diseño de arquitecturas de software, documentación, gestión de proyectos y buenas prácticas de desarrollo. Análisis y diseño de sistemas.",
    "skills-title": "Habilidades",
    "skills-technical": "Técnicas",
    "skills-soft": "Blandas",
    "soft-teamwork": "Trabajo en Equipo",
    "soft-communication": "Comunicación Efectiva",
    "soft-problem-solving": "Resolución de Problemas",
    "soft-time-management": "Gestión del Tiempo",
    "soft-continuous-learning": "Aprendizaje Continuo",
    "soft-adaptability": "Adaptabilidad",
    "soft-critical-thinking": "Pensamiento Crítico",
    "soft-leadership": "Liderazgo",
    "projects-title": "Proyectos",
    "projects-subtitle": "Estos son algunos proyectos que he creado recientemente...",
    "projects-more": "Ver más proyectos",
    "project-1": "Netflix",
    "project-2": "Poke",
    "project-3": "Buscador",
    "project-4": "Proyecto",
    "project-5": "Proyecto",
    "project-6": "Proyecto",
    "certifications-title": "Certificaciones",
    "cert-1-text": "Introducción al Desarrollo de front-end.",
    "cert-1-title": "Desarrollo front-end",
    "cert-1-platform": "Meta",
    "cert-2-text": "Cómo resolver problemas y tomar decisiones con eficacia",
    "cert-2-title": "Resolución de Problemas",
    "cert-2-platform": "University of California",
    "cert-3-text": " Técnico Profesional en Programación de Software",
    "cert-3-title": "Técnico Profesional en Programación de Software",
    "cert-3-platform": "CIAF Educación superior",
    "cert-4-text": "SEMINARIO EN MANEJO DE BASE DE DATOS ORACLE Y PL-SQL",
    "cert-4-title": "Seminario de grado",
    "cert-4-platform": "CIAF Educación superior",
    "cert-5-text": "Simulador práctico en WhatsApp",
    "cert-5-title": "Ciberseguridad",
    "cert-5-platform": "Platzi",
    "cert-view-btn": "Ver Certificación",
    "carousel-prev": "Anterior",
    "carousel-next": "Siguiente",
    "contact-title": "¡Hablemos!",
    "contact-description": "Contáctame para iniciar tu proyecto tecnologíco y haré que tu visión se vuelva realidad.",
    "contact-button": "Contacto",
    "footer-text": "Aprendo y creo todos los días.<br>Creemos un proyecto juntos.",
    "footer-copyright": "Copyright &#169; 2025 Todos los derechos reservados."
  },
  en: {
    "nav-about": "About Me",
    "nav-education": "Education",
    "nav-knowledge": "Knowledge",
    "nav-skills": "Skills",
    "nav-projects": "Projects",
    "nav-certifications": "Certifications",
    "nav-contact": "Contact",
    "hero-subtitle": "Development Engineer",
    "hero-download-cv": "Download CV",
    "about-title": "About Me",
    "about-text": "As a Software Development Engineering student and technology enthusiast, I have training in developing modern web applications, covering both front-end and back-end. This area has allowed me to develop an analytical mindset, problem-solving skills, and a vision of organizational processes. I also have a strong interest in mobile application development, as well as QA Testing and marketing, areas that complement my profile by allowing me to create attractive and functional products. I am characterized by being a proactive person, with a solid capacity for adaptability and continuous learning.",
    "education-title": "Education",
    "education-degree-1": "Professional Technician in Software Programming",
    "education-university-1": "CIAF Higher Education",
    "education-date-1": "2023-2025",
    "education-degree-2": "Software Development Technologist",
    "education-university-2": "CIAF Higher Education",
    "education-date-2": "2025-2026",
    "education-degree-3": "Academic Bachelor",
    "education-university-3": "Harvard Pedagogical Institute",
    "education-date-3": "2021",
    "services-title": "Knowledge",
    "services-web-title": "Web Development",
    "services-web-desc": "Creation of modern and responsive web applications, development of interactive user interfaces and optimized user experiences.",
    "services-db-title": "Databases",
    "services-db-desc": "Design and implementation of relational databases. Query optimization and data management for scalable and high-performance applications.",
    "services-eng-title": "Software Engineering",
    "services-eng-desc": "Application of agile methodologies, software architecture design, documentation, project management and development best practices. System analysis and design.",
    "skills-title": "Skills",
    "skills-technical": "Technical",
    "skills-soft": "Soft",
    "soft-teamwork": "Teamwork",
    "soft-communication": "Effective Communication",
    "soft-problem-solving": "Problem Solving",
    "soft-time-management": "Time Management",
    "soft-continuous-learning": "Continuous Learning",
    "soft-adaptability": "Adaptability",
    "soft-critical-thinking": "Critical Thinking",
    "soft-leadership": "Leadership",
    "projects-title": "Projects",
    "projects-subtitle": "These are some projects I have created recently...",
    "projects-more": "See more projects",
    "project-1": "Netflix",
    "project-2": "Poke",
    "project-3": "Search",
    "project-4": "Project",
    "project-5": "Project",
    "project-6": "Project",
    "certifications-title": "Certifications",
    "cert-1-text": "Introduction to Front-end Development.",
    "cert-1-title": "Front-end Development",
    "cert-1-platform": "Meta",
    "cert-2-text": "How to solve problems and make decisions effectively",
    "cert-2-title": "Problem Solving",
    "cert-2-platform": "University of California",
    "cert-3-text": " Professional Technician in Software Programming",
    "cert-3-title": "Professional Technician in Software Programming",
    "cert-3-platform": "CIAF Higher Education",
    "cert-4-text": "SEMINAR ON ORACLE DATABASE AND PL-SQL MANAGEMENT",
    "cert-4-title": "Degree Seminar",
    "cert-4-platform": "CIAF Higher Education",
    "cert-5-text": "Practical simulator on WhatsApp",
    "cert-5-title": "Cybersecurity",
    "cert-5-platform": "Platzi",
    "cert-view-btn": "View Certification",
    "carousel-prev": "Previous",
    "carousel-next": "Next",
    "contact-title": "Let's Talk!",
    "contact-description": "Contact me to start your technological project and I will make your vision come true.",
    "contact-button": "Contact",
    "footer-text": "I learn and create every day.<br>Let's create a project together.",
    "footer-copyright": "Copyright &#169; 2025 All rights reserved."
  }
};

// Función para cambiar el idioma
function changeLanguage(lang) {
  // Guardar el idioma seleccionado en localStorage
  localStorage.setItem('selectedLanguage', lang);
  
  // Actualizar el atributo lang del HTML
  document.documentElement.lang = lang;
  
  // Actualizar el texto del idioma actual
  const currentLangElement = document.getElementById('current-lang');
  if (currentLangElement) {
    currentLangElement.textContent = lang.toUpperCase();
  }
  
  // Actualizar los elementos con data-i18n
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });
  
  // Actualizar los elementos con data-i18n-html (para contenido HTML)
  document.querySelectorAll('[data-i18n-html]').forEach(element => {
    const key = element.getAttribute('data-i18n-html');
    if (translations[lang] && translations[lang][key]) {
      element.innerHTML = translations[lang][key];
    }
  });
  
  // Actualizar la clase active en los botones de idioma
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    }
  });
}

// Cargar el idioma guardado al cargar la página
document.addEventListener('DOMContentLoaded', function() {
  const savedLanguage = localStorage.getItem('selectedLanguage') || 'es';
  changeLanguage(savedLanguage);
  
  // Agregar event listeners a los botones de idioma
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const lang = this.getAttribute('data-lang');
      if (lang) {
        changeLanguage(lang);
        // Cerrar el dropdown de Bootstrap
        const dropdown = bootstrap.Dropdown.getInstance(document.getElementById('languageDropdown'));
        if (dropdown) {
          dropdown.hide();
        }
      }
    });
  });
});
