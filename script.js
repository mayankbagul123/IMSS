// ===== Toggle Mode Functionality =====
const modeToggle = document.getElementById('modeToggle');
const modeStatus = document.getElementById('modeStatus');

modeToggle.addEventListener('change', function() {
    if (this.checked) {
        modeStatus.textContent = 'Currently in Absorption Mode';
        modeStatus.style.color = '#FF6B35';
        updateMetrics('absorption');
    } else {
        modeStatus.textContent = 'Currently in Reflection Mode';
        modeStatus.style.color = '#2ecc71';
        updateMetrics('reflection');
    }
});

// ===== Dynamic Metrics Update =====
function updateMetrics(mode) {
    const sunlightElement = document.getElementById('sunlightLevel');
    const energyElement = document.getElementById('energyStorage');
    
    if (mode === 'reflection') {
        sunlightElement.textContent = '92%';
        energyElement.textContent = '78%';
    } else {
        sunlightElement.textContent = '87%';
        energyElement.textContent = '85%';
    }
}

// ===== Animated Metrics Counter =====
function animateMetrics() {
    const metricValues = document.querySelectorAll('.metric-value');
    
    metricValues.forEach(el => {
        if (el.textContent.includes('%')) {
            const value = parseInt(el.textContent);
            let current = 0;
            const increment = value / 30;
            
            const counter = setInterval(() => {
                current += increment;
                if (current >= value) {
                    current = value;
                    clearInterval(counter);
                }
                el.textContent = Math.round(current) + '%';
            }, 50);
        }
    });
}

// ===== Scroll Animation for Cards =====
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.metric-card, .mode-card, .benefit-category, .problem-card').forEach(el => {
        observer.observe(el);
    });
}

// ===== Add Animations to CSS =====
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== Station Hover Effects =====
function initializeStationMap() {
    const stations = document.querySelectorAll('.station');
    
    stations.forEach((station, index) => {
        station.style.cursor = 'pointer';
        station.addEventListener('mouseenter', function() {
            this.style.filter = 'drop-shadow(0 0 12px rgba(255, 215, 0, 0.8))';
            this.style.r = '12';
        });
        
        station.addEventListener('mouseleave', function() {
            this.style.filter = 'none';
            this.style.r = '8';
        });
    });
}

// ===== Smooth Scroll for Navigation =====
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ===== Music Player Auto-play Prevention =====
function setupMusicPlayer() {
    const audio = document.getElementById('music');
    if (audio) {
        audio.addEventListener('loadedmetadata', () => {
            console.log('Music player ready');
        });
    }
}

// ===== Monitor Live Sunlight Levels =====
function updateSunlightSimulation() {
    const sunlightElement = document.getElementById('sunlightLevel');
    const energyElement = document.getElementById('energyStorage');
    
    setInterval(() => {
        // Simulate realistic fluctuations
        const currentSunlight = parseInt(sunlightElement.textContent);
        const currentEnergy = parseInt(energyElement.textContent);
        
        const randomFluctuation = (Math.random() - 0.5) * 8;
        
        let newSunlight = currentSunlight + randomFluctuation;
        newSunlight = Math.max(50, Math.min(98, newSunlight));
        
        sunlightElement.textContent = Math.round(newSunlight) + '%';
        
        // Update progress bar
        const progressBars = document.querySelectorAll('.progress-fill');
        if (progressBars.length > 0) {
            progressBars[0].style.width = Math.round(newSunlight) + '%';
        }
    }, 5000);
}

// ===== Parallax Effect on Scroll =====
function parallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-background, .sun-animation');
        
        parallaxElements.forEach(el => {
            el.style.transform = `translateY(${scrolled * 0.5}px)`;
        });
    });
}

// ===== Station Connection Animation =====
function animateConnections() {
    const connections = document.querySelectorAll('.connections line');
    
    connections.forEach((line, index) => {
        const length = line.getTotalLength();
        line.style.strokeDasharray = length;
        line.style.strokeDashoffset = length;
        line.style.animation = `drawLine 2s ease forwards ${index * 0.2}s`;
    });
}

// ===== Add Line Drawing Animation =====
function addLineAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes drawLine {
            to {
                stroke-dashoffset: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== Counter Animation for Statistics =====
function animateCounters() {
    const counters = document.querySelectorAll('.metric-value');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = entry.target;
                const value = parseInt(target.textContent);
                
                if (value) {
                    let current = 0;
                    const increment = value / 40;
                    
                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= value) {
                            current = value;
                            clearInterval(counter);
                        }
                        target.textContent = value >= 100 ? Math.round(current) : Math.round(current) + '%';
                    }, 25);
                    
                    target.classList.add('animated');
                }
                observer.unobserve(entry);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// ===== Table Row Animations =====
function animateTableRows() {
    const rows = document.querySelectorAll('.aim-table tr');
    
    rows.forEach((row, index) => {
        row.style.animation = `slideInLeft 0.6s ease forwards ${index * 0.1}s`;
        row.style.opacity = '0';
    });
}

// ===== Add Slide-in Animation =====
function addSlideAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInLeft {
            from {
                opacity: 0;
                transform: translateX(-50px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== Responsive Design Adjustments =====
function handleResponsive() {
    const width = window.innerWidth;
    const modeSelector = document.querySelector('.mode-selector');
    
    if (width < 768) {
        // Mobile adjustments
        document.body.style.fontSize = '14px';
    }
}

// ===== Modal/Popup for Station Details =====
function setupStationInfo() {
    const stations = document.querySelectorAll('.station');
    const stationNames = [
        'Ladakh Mirror Station', 'Spiti Valley Station', 'Arunachal Pradesh North',
        'Himachal Pradesh West', 'Uttarkashi Station', 'Sikkim East Station',
        'Mizoram South Station', 'Tripura Station', 'Meghalaya Station'
    ];
    
    stations.forEach((station, index) => {
        station.addEventListener('click', () => {
            showStationInfo(stationNames[index % stationNames.length], index + 1);
        });
    });
}

function showStationInfo(name, id) {
    console.log(`Station ${id}: ${name} - Active and operational at full capacity`);
    // You can expand this to show actual modals if needed
}

// ===== Keyboard Navigation =====
function setupKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close any modals if implemented
        }
    });
}

// ===== Window Resize Handler =====
window.addEventListener('resize', () => {
    handleResponsive();
});

// ===== Initialize All Functions on Page Load =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('SuryaNet Dashboard Initializing...');
    
    addAnimationStyles();
    addLineAnimation();
    addSlideAnimation();
    setupSmoothScroll();
    setupMusicPlayer();
    initializeStationMap();
    animateConnections();
    observeElements();
    animateMetrics();
    updateSunlightSimulation();
    parallaxEffect();
    animateCounters();
    animateTableRows();
    setupStationInfo();
    setupKeyboardNav();
    handleResponsive();
    
    console.log('SuryaNet Dashboard Ready! 🌞');
});

// ===== Loading Animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ===== Theme Toggle Support (Optional Future Feature) =====
function setupThemeToggle() {
    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    if (currentTheme === 'dark') {
        enableDarkTheme();
    }
}

function enableDarkTheme() {
    document.body.style.backgroundColor = '#1a1a1a';
    // Add more dark theme styles as needed
    localStorage.setItem('theme', 'dark');
}

// ===== Performance Optimization =====
if ('IntersectionObserver' in window) {
    // Use Intersection Observer instead of scroll listeners for lazy loading
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // Lazy load images if needed
                imageObserver.unobserve(img);
            }
        });
    });
}

// ===== Error Handling =====
window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
});

// ===== Utility Functions =====
function getActiveStationCount() {
    return document.querySelectorAll('.station.active').length;
}

function toggleStationVisibility(visible) {
    const stations = document.querySelectorAll('.station');
    stations.forEach(station => {
        station.style.display = visible ? 'block' : 'none';
    });
}

// ===== Export Functions for Console Access =====
window.SuryaNet = {
    getActiveStations: getActiveStationCount,
    toggleStations: toggleStationVisibility,
    updateMode: (mode) => modeToggle.checked = mode === 'absorption'
};

// Log system readiness
console.log('SuryaNet Smart Solar Mirror Network Ready');
console.log('Access controls via window.SuryaNet');
