// Slide Management
class SlideManager {
    constructor() {
        this.currentSlide = 1;
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.slideCounter = document.getElementById('slideCounter');
        this.progressBar = document.getElementById('progressBar');
        
        console.log('SlideManager initialized with', this.totalSlides, 'slides');
        this.init();
    }
    
    init() {
        // Ensure first slide is visible
        this.updateSlideDisplay();
        this.bindEvents();
        this.createPerformanceChart();
        this.addKeyboardNavigation();
        this.addTouchNavigation();
        this.preloadSlides();
        
        // Force display of first slide
        setTimeout(() => {
            this.updateSlideDisplay();
        }, 100);
    }
    
    bindEvents() {
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Auto-save progress
        window.addEventListener('beforeunload', () => {
            localStorage.setItem('currentSlide', this.currentSlide);
        });
        
        // Load saved progress
        const savedSlide = localStorage.getItem('currentSlide');
        if (savedSlide) {
            this.currentSlide = parseInt(savedSlide);
            this.updateSlideDisplay();
        }
    }
    
    addKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'ArrowRight':
                case 'ArrowDown':
                case ' ': // Spacebar
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(1);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides);
                    break;
            }
        });
    }
    
    addTouchNavigation() {
        let startX = 0;
        let startY = 0;
        
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchend', (e) => {
            if (!startX || !startY) return;
            
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            
            const diffX = startX - endX;
            const diffY = startY - endY;
            
            // Horizontal swipe detection
            if (Math.abs(diffX) > Math.abs(diffY)) {
                if (Math.abs(diffX) > 50) { // Minimum swipe distance
                    if (diffX > 0) {
                        this.nextSlide(); // Swipe left = next
                    } else {
                        this.previousSlide(); // Swipe right = previous
                    }
                }
            }
            
            startX = 0;
            startY = 0;
        });
    }
    
    preloadSlides() {
        // Preload next and previous slides for smooth transitions
        const preloadSlide = (slideNum) => {
            const slide = document.getElementById(`slide${slideNum}`);
            if (slide) {
                slide.style.display = 'block';
                slide.style.visibility = 'hidden';
                setTimeout(() => {
                    slide.style.display = 'none';
                    slide.style.visibility = 'visible';
                }, 100);
            }
        };
        
        // Preload adjacent slides
        if (this.currentSlide > 1) preloadSlide(this.currentSlide - 1);
        if (this.currentSlide < this.totalSlides) preloadSlide(this.currentSlide + 1);
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateSlideDisplay('next');
            this.trackProgress();
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateSlideDisplay('prev');
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides) {
            this.currentSlide = slideNumber;
            this.updateSlideDisplay();
        }
    }
    
    updateSlideDisplay(direction = null) {
        // Hide all slides
        this.slides.forEach(slide => {
            slide.classList.remove('active', 'slide-in-left', 'slide-in-right');
            slide.style.display = 'none';
        });
        
        // Show current slide with animation
        const currentSlideElement = document.getElementById(`slide${this.currentSlide}`);
        if (currentSlideElement) {
            currentSlideElement.style.display = 'block';
            currentSlideElement.classList.add('active');
            
            if (direction === 'next') {
                currentSlideElement.classList.add('slide-in-right');
            } else if (direction === 'prev') {
                currentSlideElement.classList.add('slide-in-left');
            }
        } else {
            console.error('Slide not found:', `slide${this.currentSlide}`);
        }
        
        // Update counter
        this.slideCounter.textContent = `${this.currentSlide} / ${this.totalSlides}`;
        
        // Update progress bar
        const progress = (this.currentSlide / this.totalSlides) * 100;
        this.progressBar.style.width = `${progress}%`;
        
        // Update button states
        this.prevBtn.disabled = this.currentSlide === 1;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides;
        
        // Update button text for last slide
        if (this.currentSlide === this.totalSlides) {
            this.nextBtn.textContent = 'Finish';
        } else {
            this.nextBtn.textContent = 'Next →';
        }
        
        // Trigger slide-specific actions
        this.handleSlideSpecificActions();
        
        // Preload adjacent slides
        this.preloadSlides();
    }
    
    handleSlideSpecificActions() {
        switch(this.currentSlide) {
            case 5: // Performance chart slide
                setTimeout(() => this.createPerformanceChart(), 300);
                break;
            case 12: // Worksheet slide
                this.highlightWorksheetButton();
                break;
        }
    }
    
    highlightWorksheetButton() {
        const worksheetBtn = document.querySelector('a[href*="Worksheet"]');
        if (worksheetBtn) {
            worksheetBtn.classList.add('animate-pulse');
            setTimeout(() => {
                worksheetBtn.classList.remove('animate-pulse');
            }, 3000);
        }
    }
    
    trackProgress() {
        // Track learning progress
        const progress = {
            slideNumber: this.currentSlide,
            timestamp: new Date().toISOString(),
            timeSpent: this.calculateTimeSpent()
        };
        
        // Save to localStorage
        let learningHistory = JSON.parse(localStorage.getItem('learningHistory') || '[]');
        learningHistory.push(progress);
        localStorage.setItem('learningHistory', JSON.stringify(learningHistory));
    }
    
    calculateTimeSpent() {
        const startTime = localStorage.getItem('slideStartTime');
        if (startTime) {
            const timeSpent = Date.now() - parseInt(startTime);
            localStorage.setItem('slideStartTime', Date.now());
            return timeSpent;
        } else {
            localStorage.setItem('slideStartTime', Date.now());
            return 0;
        }
    }
    
    createPerformanceChart() {
        const canvas = document.getElementById('performanceChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Chart data
        const models = ['GPT-4', 'Claude 3', 'Gemini Pro', 'GPT-3.5'];
        const categories = ['Reasoning', 'Creativity', 'Coding', 'Language', 'Speed'];
        const data = {
            'GPT-4': [95, 90, 92, 88, 75],
            'Claude 3': [92, 95, 88, 90, 80],
            'Gemini Pro': [88, 85, 85, 95, 90],
            'GPT-3.5': [80, 82, 78, 85, 95]
        };
        
        const colors = {
            'GPT-4': '#3b82f6',
            'Claude 3': '#8b5cf6',
            'Gemini Pro': '#10b981',
            'GPT-3.5': '#f59e0b'
        };
        
        // Chart dimensions
        const margin = 60;
        const chartWidth = width - 2 * margin;
        const chartHeight = height - 2 * margin;
        
        // Draw background grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        
        // Horizontal grid lines
        for (let i = 0; i <= 10; i++) {
            const y = margin + (i * chartHeight / 10);
            ctx.beginPath();
            ctx.moveTo(margin, y);
            ctx.lineTo(width - margin, y);
            ctx.stroke();
        }
        
        // Vertical grid lines
        for (let i = 0; i <= categories.length; i++) {
            const x = margin + (i * chartWidth / categories.length);
            ctx.beginPath();
            ctx.moveTo(x, margin);
            ctx.lineTo(x, height - margin);
            ctx.stroke();
        }
        
        // Draw axes labels
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        
        // X-axis labels (categories)
        categories.forEach((category, i) => {
            const x = margin + (i + 0.5) * chartWidth / categories.length;
            ctx.fillText(category, x, height - margin + 20);
        });
        
        // Y-axis labels (scores)
        ctx.textAlign = 'right';
        for (let i = 0; i <= 10; i++) {
            const y = margin + (10 - i) * chartHeight / 10;
            ctx.fillText((i * 10).toString(), margin - 10, y + 4);
        }
        
        // Draw data lines
        models.forEach((model, modelIndex) => {
            const modelData = data[model];
            const color = colors[model];
            
            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            ctx.lineWidth = 3;
            
            // Draw line
            ctx.beginPath();
            modelData.forEach((value, i) => {
                const x = margin + (i + 0.5) * chartWidth / categories.length;
                const y = margin + (100 - value) * chartHeight / 100;
                
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            ctx.stroke();
            
            // Draw points
            modelData.forEach((value, i) => {
                const x = margin + (i + 0.5) * chartWidth / categories.length;
                const y = margin + (100 - value) * chartHeight / 100;
                
                ctx.beginPath();
                ctx.arc(x, y, 4, 0, 2 * Math.PI);
                ctx.fill();
                
                // Add value labels
                ctx.fillStyle = 'white';
                ctx.font = '10px Inter';
                ctx.textAlign = 'center';
                ctx.fillText(value.toString(), x, y - 10);
                ctx.fillStyle = color;
            });
        });
        
        // Add chart title
        ctx.fillStyle = 'white';
        ctx.font = 'bold 16px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('AI Model Performance Comparison', width / 2, 30);
        
        // Add animation effect
        this.animateChart(canvas);
    }
    
    animateChart(canvas) {
        const ctx = canvas.getContext('2d');
        let animationProgress = 0;
        const animationDuration = 1000; // 1 second
        const startTime = Date.now();
        
        const animate = () => {
            const currentTime = Date.now();
            animationProgress = Math.min((currentTime - startTime) / animationDuration, 1);
            
            // Apply easing function
            const easedProgress = this.easeOutCubic(animationProgress);
            
            // Redraw chart with animation
            canvas.style.opacity = easedProgress;
            
            if (animationProgress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        canvas.style.opacity = '0';
        requestAnimationFrame(animate);
    }
    
    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
}

// Utility Functions
class Utils {
    static formatTime(milliseconds) {
        const seconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        
        if (hours > 0) {
            return `${hours}h ${minutes % 60}m`;
        } else if (minutes > 0) {
            return `${minutes}m ${seconds % 60}s`;
        } else {
            return `${seconds}s`;
        }
    }
    
    static saveProgress(data) {
        localStorage.setItem('learningProgress', JSON.stringify(data));
    }
    
    static loadProgress() {
        const saved = localStorage.getItem('learningProgress');
        return saved ? JSON.parse(saved) : null;
    }
    
    static exportProgress() {
        const progress = this.loadProgress();
        const history = JSON.parse(localStorage.getItem('learningHistory') || '[]');
        
        const exportData = {
            progress,
            history,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], {
            type: 'application/json'
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ai-learning-progress.json';
        a.click();
        
        URL.revokeObjectURL(url);
    }
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.startTime = Date.now();
        this.interactions = 0;
        this.slideViews = {};
    }
    
    trackSlideView(slideNumber) {
        if (!this.slideViews[slideNumber]) {
            this.slideViews[slideNumber] = 0;
        }
        this.slideViews[slideNumber]++;
    }
    
    trackInteraction() {
        this.interactions++;
    }
    
    getStats() {
        return {
            totalTime: Date.now() - this.startTime,
            interactions: this.interactions,
            slideViews: this.slideViews,
            averageTimePerSlide: (Date.now() - this.startTime) / Object.keys(this.slideViews).length
        };
    }
}

// Accessibility Features
class AccessibilityManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.addAriaLabels();
        this.addFocusManagement();
        this.addScreenReaderSupport();
    }
    
    addAriaLabels() {
        const slides = document.querySelectorAll('.slide');
        slides.forEach((slide, index) => {
            slide.setAttribute('aria-label', `Slide ${index + 1} of ${slides.length}`);
            slide.setAttribute('role', 'region');
        });
        
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (prevBtn) prevBtn.setAttribute('aria-label', 'Previous slide');
        if (nextBtn) nextBtn.setAttribute('aria-label', 'Next slide');
    }
    
    addFocusManagement() {
        // Ensure proper focus management for keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                const focusableElements = document.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey && document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        });
    }
    
    addScreenReaderSupport() {
        // Announce slide changes to screen readers
        const slideCounter = document.getElementById('slideCounter');
        if (slideCounter) {
            slideCounter.setAttribute('aria-live', 'polite');
            slideCounter.setAttribute('aria-atomic', 'true');
        }
    }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    // Initialize managers
    const slideManager = new SlideManager();
    const performanceMonitor = new PerformanceMonitor();
    const accessibilityManager = new AccessibilityManager();
    
    // Track interactions
    document.addEventListener('click', () => {
        performanceMonitor.trackInteraction();
    });
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add loading states for external links
    document.querySelectorAll('a[href^="http"]').forEach(link => {
        link.addEventListener('click', function() {
            this.innerHTML += ' <span class="loading"></span>';
        });
    });
    
    // Add copy to clipboard functionality
    document.querySelectorAll('code').forEach(codeBlock => {
        codeBlock.addEventListener('click', function() {
            navigator.clipboard.writeText(this.textContent).then(() => {
                // Show success feedback
                const originalText = this.textContent;
                this.textContent = 'Copied!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 1000);
            });
        });
    });
    
    // Add progress export functionality
    const exportBtn = document.createElement('button');
    exportBtn.textContent = 'Export Progress';
    exportBtn.className = 'fixed bottom-4 right-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300 text-sm';
    exportBtn.addEventListener('click', () => Utils.exportProgress());
    document.body.appendChild(exportBtn);
    
    // Add fullscreen toggle
    const fullscreenBtn = document.createElement('button');
    fullscreenBtn.textContent = '⛶';
    fullscreenBtn.className = 'fixed bottom-4 right-20 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300';
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    });
    document.body.appendChild(fullscreenBtn);
    
    // Performance optimization: Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Add service worker for offline support
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(err => {
            console.log('Service worker registration failed:', err);
        });
    }
    
    console.log('AI & LLM Fundamentals presentation loaded successfully!');
});

// Export for external use
window.SlideManager = SlideManager;
window.Utils = Utils;
window.PerformanceMonitor = PerformanceMonitor;