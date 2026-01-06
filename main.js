// Main JavaScript for Opus Learning

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Initialize any page-specific functionality
    initializePage();
});

function initializePage() {
    const path = window.location.pathname;
    
    if (path.includes('courses.html')) {
        initializeCoursesPage();
    } else if (path.includes('lesson.html')) {
        initializeLessonPage();
    } else if (path.includes('practice.html')) {
        initializePracticePage();
    } else if (path.includes('dashboard.html')) {
        initializeDashboardPage();
    }
}

function initializeCoursesPage() {
    console.log('Courses page initialized');
}

function initializeLessonPage() {
    console.log('Lesson page initialized');
}

function initializePracticePage() {
    console.log('Practice page initialized');
}

function initializeDashboardPage() {
    console.log('Dashboard page initialized');
}

// Utility functions
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

function setUrlParameter(name, value) {
    const url = new URL(window.location);
    url.searchParams.set(name, value);
    window.history.pushState({}, '', url);
}