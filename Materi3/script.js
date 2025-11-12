// Video & Audio Generation Slide Manager
class VideoAudioSlideManager {
    constructor() {
        this.currentSlide = 1;
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        this.isTransitioning = false;
        this.progressData = this.loadProgress();
        this.performanceMonitor = new VideoAudioPerformanceMonitor();
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.slideCounter = document.getElementById('slideCounter');
        this.progressBar = document.getElementById('progressBar');
        
        console.log('VideoAudioSlideManager initialized with', this.totalSlides, 'slides');
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateSlideDisplay();
        this.updateProgress();
        this.preloadImages();
        this.setupKeyboardControls();
        this.setupTouchControls();
        this.addAccessibilityFeatures();
        this.performanceMonitor.startSession();
        
        // Prevent flash of unstyled content
        this.initializeLoadingState();
    }
    
    initializeLoadingState() {
        // Add loaded class after DOM and CSS are ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(() => {
                    document.body.classList.add('loaded');
                }, 100);
            });
        } else {
            setTimeout(() => {
                document.body.classList.add('loaded');
            }, 100);
        }
    }

    setupEventListeners() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        console.log('Setting up event listeners:', { prevBtn, nextBtn });
        
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                console.log('Previous button clicked');
                e.preventDefault();
                this.previousSlide();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                console.log('Next button clicked, isTransitioning:', this.isTransitioning);
                e.preventDefault();
                this.nextSlide();
            });
        }

        // Auto-save progress
        window.addEventListener('beforeunload', () => {
            this.saveProgress();
        });
    }

    setupKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            if (this.isTransitioning) return;

            switch(e.key) {
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'ArrowRight':
                case 'ArrowDown':
                case ' ':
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
                case 'Escape':
                    this.exitFullscreen();
                    break;
            }
        });
    }

    setupTouchControls() {
        let startX = 0;
        let startY = 0;

        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });

        document.addEventListener('touchend', (e) => {
            if (this.isTransitioning) return;

            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            const diffX = startX - endX;
            const diffY = startY - endY;

            // Minimum swipe distance
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    this.nextSlide();
                } else {
                    this.previousSlide();
                }
            }
        });
    }

    nextSlide() {
        console.log('nextSlide called:', {
            currentSlide: this.currentSlide,
            totalSlides: this.totalSlides,
            isTransitioning: this.isTransitioning,
            canGoNext: this.currentSlide < this.totalSlides && !this.isTransitioning
        });
        
        if (this.currentSlide < this.totalSlides && !this.isTransitioning) {
            this.goToSlide(this.currentSlide + 1);
        } else {
            console.log('Cannot go to next slide - blocked by conditions');
        }
    }

    previousSlide() {
        if (this.currentSlide > 1 && !this.isTransitioning) {
            this.goToSlide(this.currentSlide - 1);
        }
    }

    goToSlide(slideNumber) {
        if (slideNumber < 1 || slideNumber > this.totalSlides || this.isTransitioning) {
            return;
        }

        this.isTransitioning = true;
        
        // Hide current slide
        const currentSlideEl = document.getElementById(`slide${this.currentSlide}`);
        if (currentSlideEl) {
            currentSlideEl.classList.remove('active');
        }

        // Show new slide immediately
        this.currentSlide = slideNumber;
        const newSlideEl = document.getElementById(`slide${this.currentSlide}`);
        if (newSlideEl) {
            newSlideEl.classList.add('active');
            this.executeSlideActions(this.currentSlide);
        }
        
        this.updateSlideDisplay();
        this.updateProgress();
        this.performanceMonitor.trackSlideView(this.currentSlide);
        
        // Reset transition flag after animation
        setTimeout(() => {
            this.isTransitioning = false;
        }, 100);
    }

    executeSlideActions(slideNumber) {
        switch(slideNumber) {
            case 5:
                this.createPlatformChart();
                break;
            case 16:
                this.showConfetti();
                break;
        }
    }

    createPlatformChart() {
        const canvas = document.getElementById('platformChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = 400;
        canvas.height = 300;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Chart data
        const platforms = [
            { name: 'Runway ML', score: 9.2, color: '#8b5cf6' },
            { name: 'Pika Labs', score: 8.8, color: '#ec4899' },
            { name: 'Luma Dream', score: 8.5, color: '#06b6d4' },
            { name: 'ElevenLabs', score: 9.5, color: '#10b981' },
            { name: 'Suno AI', score: 9.0, color: '#f59e0b' }
        ];

        const barWidth = 60;
        const barSpacing = 20;
        const maxHeight = 200;
        const startX = 50;
        const startY = 250;

        // Draw bars
        platforms.forEach((platform, index) => {
            const barHeight = (platform.score / 10) * maxHeight;
            const x = startX + (barWidth + barSpacing) * index;
            const y = startY - barHeight;

            // Draw bar
            ctx.fillStyle = platform.color;
            ctx.fillRect(x, y, barWidth, barHeight);

            // Draw score text
            ctx.fillStyle = '#ffffff';
            ctx.font = '14px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(platform.score.toString(), x + barWidth/2, y - 10);

            // Draw platform name
            ctx.save();
            ctx.translate(x + barWidth/2, startY + 20);
            ctx.rotate(-Math.PI/6);
            ctx.font = '12px Inter';
            ctx.fillText(platform.name, 0, 0);
            ctx.restore();
        });

        // Draw title
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('Platform Performance Comparison', canvas.width/2, 30);
    }

    showConfetti() {
        // Create confetti effect
        const colors = ['#8b5cf6', '#ec4899', '#06b6d4', '#10b981', '#f59e0b'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                this.createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
            }, i * 50);
        }
    }

    createConfettiPiece(color) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${color};
            left: ${Math.random() * 100}vw;
            top: -10px;
            z-index: 1000;
            pointer-events: none;
            border-radius: 2px;
        `;
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 3000 + Math.random() * 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        animation.onfinish = () => confetti.remove();
    }

    updateSlideDisplay(direction = null) {
        // Hide all slides
        this.slides.forEach((slide, index) => {
            slide.classList.remove('active', 'slide-in-left', 'slide-in-right');
        });
        
        // Show current slide
        const currentSlideElement = document.getElementById(`slide${this.currentSlide}`);
        
        if (currentSlideElement) {
            // Force reflow to ensure CSS changes are applied
            currentSlideElement.offsetHeight;
            
            currentSlideElement.classList.add('active');
            
            if (direction === 'next') {
                currentSlideElement.classList.add('slide-in-right');
            } else if (direction === 'prev') {
                currentSlideElement.classList.add('slide-in-left');
            }
        }

        const slideCounter = document.getElementById('slideCounter');
        if (slideCounter) {
            slideCounter.textContent = `${this.currentSlide} / ${this.totalSlides}`;
        }

        // Update navigation buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (prevBtn) {
            prevBtn.disabled = this.currentSlide === 1;
        }
        
        if (nextBtn) {
            nextBtn.textContent = this.currentSlide === this.totalSlides ? 'Finish' : 'Next →';
        }
        
        // Update progress bar
        const progressBar = document.getElementById('progressBar');
        if (progressBar) {
            const progress = (this.currentSlide / this.totalSlides) * 100;
            progressBar.style.width = `${progress}%`;
        }
    }

    updateProgress() {
        const progress = (this.currentSlide / this.totalSlides) * 100;
        this.progressData.currentSlide = this.currentSlide;
        this.progressData.progress = progress;
        this.progressData.lastAccessed = new Date().toISOString();
        
        // Update progress bar if exists
        const progressBar = document.querySelector('.progress-fill');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
    }

    preloadImages() {
        // Preload images for better performance
        const imageUrls = [
            // Add any image URLs that need preloading
        ];
        
        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }

    addAccessibilityFeatures() {
        // Add ARIA labels and roles
        const slides = document.querySelectorAll('.slide');
        slides.forEach((slide, index) => {
            slide.setAttribute('role', 'tabpanel');
            slide.setAttribute('aria-label', `Slide ${index + 1} of ${this.totalSlides}`);
        });

        // Add screen reader announcements
        const announcer = document.createElement('div');
        announcer.setAttribute('aria-live', 'polite');
        announcer.setAttribute('aria-atomic', 'true');
        announcer.className = 'sr-only';
        announcer.id = 'slide-announcer';
        document.body.appendChild(announcer);
    }

    announceSlideChange() {
        const announcer = document.getElementById('slide-announcer');
        if (announcer) {
            announcer.textContent = `Now viewing slide ${this.currentSlide} of ${this.totalSlides}`;
        }
    }

    saveProgress() {
        localStorage.setItem('videoAudioSlideProgress', JSON.stringify(this.progressData));
    }

    loadProgress() {
        const saved = localStorage.getItem('videoAudioSlideProgress');
        return saved ? JSON.parse(saved) : {
            currentSlide: 1,
            progress: 0,
            completedSlides: [],
            timeSpent: 0,
            lastAccessed: new Date().toISOString()
        };
    }

    exportProgress() {
        const data = {
            ...this.progressData,
            performanceStats: this.performanceMonitor.getStats(),
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'video-audio-generation-progress.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    enterFullscreen() {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        }
    }

    exitFullscreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// Video & Audio Generation Utilities
class VideoAudioUtils {
    static formatTime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);
        
        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }

    static generateVideoPrompt(context, intent, narrative, emotion, medium, audience) {
        return `Context: ${context}\nIntent: ${intent}\nNarrative: ${narrative}\nEmotion: ${emotion}\nMedium: ${medium}\nAudience: ${audience}`;
    }

    static generateAudioPrompt(type, mood, duration, style) {
        return `Type: ${type}\nMood: ${mood}\nDuration: ${duration}\nStyle: ${style}`;
    }

    static validatePrompt(prompt) {
        const minLength = 10;
        const maxLength = 500;
        
        if (prompt.length < minLength) {
            return { valid: false, message: 'Prompt too short. Minimum 10 characters.' };
        }
        
        if (prompt.length > maxLength) {
            return { valid: false, message: 'Prompt too long. Maximum 500 characters.' };
        }
        
        return { valid: true, message: 'Prompt is valid.' };
    }

    static copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showNotification('Copied to clipboard!', 'success');
        }).catch(() => {
            this.showNotification('Failed to copy to clipboard', 'error');
        });
    }

    static showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideInRight 0.3s ease;
        `;
        
        switch(type) {
            case 'success':
                notification.style.background = 'linear-gradient(45deg, #10b981, #059669)';
                break;
            case 'error':
                notification.style.background = 'linear-gradient(45deg, #ef4444, #dc2626)';
                break;
            default:
                notification.style.background = 'linear-gradient(45deg, #8b5cf6, #7c3aed)';
        }
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Performance Monitor for Video & Audio Generation
class VideoAudioPerformanceMonitor {
    constructor() {
        this.startTime = Date.now();
        this.interactions = [];
        this.slideViews = {};
        this.promptGenerations = 0;
    }

    startSession() {
        this.startTime = Date.now();
        this.trackInteraction('session_start');
    }

    trackInteraction(type, data = {}) {
        this.interactions.push({
            type,
            timestamp: Date.now(),
            data
        });
    }

    trackSlideView(slideNumber) {
        if (!this.slideViews[slideNumber]) {
            this.slideViews[slideNumber] = 0;
        }
        this.slideViews[slideNumber]++;
        this.trackInteraction('slide_view', { slideNumber });
    }

    trackPromptGeneration() {
        this.promptGenerations++;
        this.trackInteraction('prompt_generation');
    }

    getStats() {
        const totalTime = Date.now() - this.startTime;
        return {
            totalTimeSpent: totalTime,
            totalInteractions: this.interactions.length,
            slideViews: this.slideViews,
            promptGenerations: this.promptGenerations,
            averageTimePerSlide: totalTime / Object.keys(this.slideViews).length
        };
    }

    exportStats() {
        const stats = this.getStats();
        const blob = new Blob([JSON.stringify(stats, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'video-audio-performance-stats.json';
        a.click();
        URL.revokeObjectURL(url);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const slideManager = new VideoAudioSlideManager();
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Add loading states for external links
    document.querySelectorAll('a[href^="http"]').forEach(link => {
        link.addEventListener('click', function() {
            this.style.opacity = '0.7';
            this.innerHTML += ' <span class="loading"></span>';
        });
    });
    
    // Add copy-to-clipboard functionality for code blocks
    document.querySelectorAll('pre code').forEach(block => {
        const button = document.createElement('button');
        button.className = 'copy-btn';
        button.textContent = 'Copy';
        button.style.cssText = `
            position: absolute;
            top: 8px;
            right: 8px;
            padding: 4px 8px;
            background: rgba(139, 92, 246, 0.8);
            color: white;
            border: none;
            border-radius: 4px;
            font-size: 12px;
            cursor: pointer;
        `;
        
        button.addEventListener('click', () => {
            VideoAudioUtils.copyToClipboard(block.textContent);
            button.textContent = 'Copied!';
            setTimeout(() => button.textContent = 'Copy', 2000);
        });
        
        block.parentElement.style.position = 'relative';
        block.parentElement.appendChild(button);
    });
    
    // Add export progress button
    const exportBtn = document.createElement('button');
    exportBtn.textContent = '📊 Export Progress';
    exportBtn.className = 'btn-primary';
    exportBtn.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        z-index: 1000;
        font-size: 14px;
        padding: 8px 16px;
    `;
    exportBtn.addEventListener('click', () => slideManager.exportProgress());
    document.body.appendChild(exportBtn);
    
    // Add fullscreen toggle
    const fullscreenBtn = document.createElement('button');
    fullscreenBtn.textContent = '⛶ Fullscreen';
    fullscreenBtn.className = 'btn-primary';
    fullscreenBtn.style.cssText = `
        position: fixed;
        top: 20px;
        left: 180px;
        z-index: 1000;
        font-size: 14px;
        padding: 8px 16px;
    `;
    fullscreenBtn.addEventListener('click', () => slideManager.enterFullscreen());
    document.body.appendChild(fullscreenBtn);
    
    // Performance optimization: Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Register service worker for offline support
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            console.log('Service worker registration failed');
        });
    }
});

// Export for global access
window.VideoAudioSlideManager = VideoAudioSlideManager;
window.VideoAudioUtils = VideoAudioUtils;
window.VideoAudioPerformanceMonitor = VideoAudioPerformanceMonitor;