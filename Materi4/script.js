// Code Generation Slide Manager
class CodeGenerationSlideManager {
    constructor() {
        this.currentSlide = 1;
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.slideCounter = document.getElementById('slideCounter');
        this.slideCounterNav = document.getElementById('slideCounterNav');
        this.progressBar = document.getElementById('progressBar');
        this.slideViewTimes = {};
        this.slideStartTime = Date.now();
        
        console.log('CodeGenerationSlideManager initialized with', this.totalSlides, 'slides');
        this.init();
    }

    init() {
        // Ensure first slide is visible
        this.updateSlideCounter();
        this.updateNavigationButtons();
        this.addEventListeners();
        this.preloadImages();
        this.trackSlideView(1);
        
        // Initialize slide-specific features
        setTimeout(() => {
            this.initializeSlideFeatures();
        }, 500);
        
        // Force display of first slide
        setTimeout(() => {
            this.updateSlideDisplay();
        }, 100);
    }

    addEventListeners() {
        console.log('Setting up event listeners for Materi 4:', { prevBtn: this.prevBtn, nextBtn: this.nextBtn });
        
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', (e) => {
                console.log('Previous button clicked in Materi 4');
                e.preventDefault();
                this.previousSlide();
            });
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', (e) => {
                console.log('Next button clicked in Materi 4');
                e.preventDefault();
                this.nextSlide();
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.previousSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
            if (e.key === 'Home') this.goToSlide(1);
            if (e.key === 'End') this.goToSlide(this.totalSlides);
        });

        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
    }

    handleSwipe(startX, endX) {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.previousSlide();
            }
        }
    }

    nextSlide() {
        console.log('nextSlide called in Materi 4:', {
            currentSlide: this.currentSlide,
            totalSlides: this.totalSlides,
            canGoNext: this.currentSlide < this.totalSlides
        });
        
        if (this.currentSlide < this.totalSlides) {
            this.trackSlideTime();
            this.goToSlide(this.currentSlide + 1);
        } else {
            console.log('Cannot go to next slide in Materi 4 - at last slide');
        }
    }

    previousSlide() {
        if (this.currentSlide > 1) {
            this.trackSlideTime();
            this.goToSlide(this.currentSlide - 1);
        }
    }

    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides) {
            const direction = slideNumber > this.currentSlide ? 'next' : 'prev';
            this.currentSlide = slideNumber;
            
            this.updateSlideDisplay(direction);
            this.initializeSlideFeatures();
            this.trackSlideView(slideNumber);
            this.slideStartTime = Date.now();
        }
    }

    updateSlideDisplay(direction = null) {
        // Hide all slides
        this.slides.forEach(slide => {
            slide.classList.remove('active', 'slide-in-left', 'slide-in-right');
        });
        
        // Show current slide with animation
        const currentSlideElement = document.getElementById(`slide${this.currentSlide}`);
        if (currentSlideElement) {
            currentSlideElement.classList.add('active');
            
            if (direction === 'next') {
                currentSlideElement.classList.add('slide-in-right');
            } else if (direction === 'prev') {
                currentSlideElement.classList.add('slide-in-left');
            }
        } else {
            console.error('Slide not found:', `slide${this.currentSlide}`);
        }
        
        // Update UI elements
        this.updateSlideCounter();
        this.updateNavigationButtons();
        
        // Update progress bar
        if (this.progressBar) {
            const progress = (this.currentSlide / this.totalSlides) * 100;
            this.progressBar.style.width = `${progress}%`;
        }
    }

    updateSlideCounter() {
        const counterText = `${this.currentSlide} / ${this.totalSlides}`;
        if (this.slideCounter) {
            this.slideCounter.textContent = counterText;
        }
        if (this.slideCounterNav) {
            this.slideCounterNav.textContent = counterText;
        }
    }

    updateNavigationButtons() {
        this.prevBtn.disabled = this.currentSlide === 1;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides;
    }

    trackSlideView(slideNumber) {
        if (!this.slideViewTimes[slideNumber]) {
            this.slideViewTimes[slideNumber] = 0;
        }
    }

    trackSlideTime() {
        const timeSpent = Date.now() - this.slideStartTime;
        if (!this.slideViewTimes[this.currentSlide]) {
            this.slideViewTimes[this.currentSlide] = 0;
        }
        this.slideViewTimes[this.currentSlide] += timeSpent;
    }

    initializeSlideFeatures() {
        // Initialize chart for slide 4
        if (this.currentSlide === 4) {
            this.createPlatformChart();
        }
        
        // Add confetti for final slide
        if (this.currentSlide === 13) {
            this.addConfetti();
        }
    }

    createPlatformChart() {
        const canvas = document.getElementById('platformChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        canvas.width = 800;
        canvas.height = 400;
        
        // Chart data
        const platforms = ['GitHub Copilot', 'ChatGPT', 'Claude', 'Cursor', 'Replit'];
        const metrics = {
            'Code Quality': [9, 8, 9, 8, 7],
            'Speed': [9, 7, 7, 9, 8],
            'Learning Curve': [8, 9, 8, 7, 9],
            'Integration': [10, 6, 6, 9, 8],
            'Price Value': [7, 8, 8, 7, 9]
        };
        
        const colors = ['#6b7280', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'];
        const barWidth = 120;
        const barSpacing = 20;
        const startX = 50;
        const startY = 350;
        const maxHeight = 300;
        
        // Clear canvas
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw bars
        platforms.forEach((platform, index) => {
            const x = startX + (barWidth + barSpacing) * index;
            const avgScore = Object.values(metrics).reduce((sum, scores) => sum + scores[index], 0) / Object.keys(metrics).length;
            const height = (avgScore / 10) * maxHeight;
            
            // Draw bar
            ctx.fillStyle = colors[index];
            ctx.fillRect(x, startY - height, barWidth, height);
            
            // Draw platform name
            ctx.fillStyle = '#ffffff';
            ctx.font = '12px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(platform, x + barWidth / 2, startY + 20);
            
            // Draw score
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 14px Inter';
            ctx.fillText(avgScore.toFixed(1), x + barWidth / 2, startY - height - 10);
        });
        
        // Draw title
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 18px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('Platform Performance Comparison (Average Score)', canvas.width / 2, 30);
        
        // Draw Y-axis labels
        ctx.fillStyle = '#d1d5db';
        ctx.font = '12px Inter';
        ctx.textAlign = 'right';
        for (let i = 0; i <= 10; i += 2) {
            const y = startY - (i / 10) * maxHeight;
            ctx.fillText(i.toString(), startX - 10, y + 4);
        }
    }

    addConfetti() {
        // Simple confetti animation
        const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'];
        const confettiContainer = document.createElement('div');
        confettiContainer.style.position = 'fixed';
        confettiContainer.style.top = '0';
        confettiContainer.style.left = '0';
        confettiContainer.style.width = '100%';
        confettiContainer.style.height = '100%';
        confettiContainer.style.pointerEvents = 'none';
        confettiContainer.style.zIndex = '1000';
        document.body.appendChild(confettiContainer);
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'absolute';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-10px';
                confetti.style.borderRadius = '50%';
                confetti.style.animation = 'fall 3s linear forwards';
                confettiContainer.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }, i * 100);
        }
        
        // Add fall animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Remove confetti container after animation
        setTimeout(() => {
            confettiContainer.remove();
            style.remove();
        }, 5000);
    }

    preloadImages() {
        // Preload any images that might be used
        const imageUrls = [];
        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }

    getProgress() {
        return {
            currentSlide: this.currentSlide,
            totalSlides: this.totalSlides,
            timeSpent: Date.now() - this.startTime,
            slideViewTimes: this.slideViewTimes,
            completionPercentage: (this.currentSlide / this.totalSlides) * 100
        };
    }
}

// Utility Functions for Code Generation
class CodeGenerationUtils {
    static formatTime(milliseconds) {
        const seconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        
        if (hours > 0) {
            return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
        } else if (minutes > 0) {
            return `${minutes}m ${seconds % 60}s`;
        } else {
            return `${seconds}s`;
        }
    }

    static generatePrompt(type, context = '') {
        const templates = {
            function: `# Context:\n${context || 'Describe your project and tech stack'}\n\n# Objective:\nCreate a function that [describe what the function should do]\n\n# Details:\n- Input: [specify input parameters]\n- Output: [specify return value]\n- Error handling: [specify error cases]\n- Performance: [any performance requirements]\n\n# Example:\n[provide example usage]`,
            
            class: `# Context:\n${context || 'Describe your project and framework'}\n\n# Objective:\nCreate a class/component that [describe the class purpose]\n\n# Details:\n- Properties: [list required properties]\n- Methods: [list required methods]\n- Events: [list events to handle]\n- Styling: [specify styling requirements]\n\n# Example:\n[provide example instantiation]`,
            
            debug: `# Context:\n${context || 'Describe the issue you\'re facing'}\n\n# Objective:\nDebug and fix the following code issue\n\n# Details:\n- Error message: [paste error message]\n- Expected behavior: [what should happen]\n- Current behavior: [what actually happens]\n- Code snippet: [paste relevant code]\n\n# Example:\n[provide minimal reproduction case]`,
            
            optimize: `# Context:\n${context || 'Describe your performance requirements'}\n\n# Objective:\nOptimize the following code for better performance\n\n# Details:\n- Current performance: [describe current metrics]\n- Target performance: [specify goals]\n- Constraints: [any limitations]\n- Code to optimize: [paste code]\n\n# Example:\n[provide performance test case]`
        };
        
        return templates[type] || templates.function;
    }

    static validatePrompt(prompt) {
        const requiredSections = ['Context', 'Objective', 'Details', 'Example'];
        const missingSections = requiredSections.filter(section => 
            !prompt.includes(`# ${section}:`)
        );
        
        return {
            isValid: missingSections.length === 0,
            missingSections,
            suggestions: missingSections.length > 0 ? 
                `Missing sections: ${missingSections.join(', ')}. Add these for better results.` : 
                'Prompt looks good! All required sections are present.'
        };
    }

    static copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                this.showNotification('Copied to clipboard!', 'success');
            }).catch(() => {
                this.fallbackCopyToClipboard(text);
            });
        } else {
            this.fallbackCopyToClipboard(text);
        }
    }

    static fallbackCopyToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            this.showNotification('Copied to clipboard!', 'success');
        } catch (err) {
            this.showNotification('Failed to copy to clipboard', 'error');
        }
        
        document.body.removeChild(textArea);
    }

    static showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white font-medium z-50 transform transition-all duration-300 translate-x-full`;
        
        const colors = {
            success: 'bg-green-500',
            error: 'bg-red-500',
            info: 'bg-blue-500',
            warning: 'bg-yellow-500'
        };
        
        notification.classList.add(colors[type] || colors.info);
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    static saveProgress(progress) {
        try {
            localStorage.setItem('codeGeneration_progress', JSON.stringify(progress));
        } catch (error) {
            console.warn('Could not save progress to localStorage:', error);
        }
    }

    static loadProgress() {
        try {
            const saved = localStorage.getItem('codeGeneration_progress');
            return saved ? JSON.parse(saved) : null;
        } catch (error) {
            console.warn('Could not load progress from localStorage:', error);
            return null;
        }
    }

    static exportProgress(progress) {
        const data = {
            ...progress,
            exportDate: new Date().toISOString(),
            module: 'Code Generation dengan AI'
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `code-generation-progress-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification('Progress exported successfully!', 'success');
    }
}

// Performance Monitor for Code Generation
class CodeGenerationPerformanceMonitor {
    constructor() {
        this.metrics = {
            startTime: Date.now(),
            interactions: 0,
            slideViews: {},
            promptGenerations: 0,
            timeSpentCoding: 0
        };
        
        this.init();
    }

    init() {
        this.trackInteractions();
        this.trackPerformance();
    }

    trackInteractions() {
        document.addEventListener('click', () => {
            this.metrics.interactions++;
        });
        
        document.addEventListener('keydown', () => {
            this.metrics.interactions++;
        });
    }

    trackPerformance() {
        // Track page load performance
        if (window.performance && window.performance.timing) {
            const timing = window.performance.timing;
            this.metrics.loadTime = timing.loadEventEnd - timing.navigationStart;
        }
    }

    trackSlideView(slideNumber, duration) {
        if (!this.metrics.slideViews[slideNumber]) {
            this.metrics.slideViews[slideNumber] = {
                views: 0,
                totalTime: 0
            };
        }
        
        this.metrics.slideViews[slideNumber].views++;
        this.metrics.slideViews[slideNumber].totalTime += duration;
    }

    trackPromptGeneration() {
        this.metrics.promptGenerations++;
    }

    getMetrics() {
        return {
            ...this.metrics,
            totalTime: Date.now() - this.metrics.startTime,
            averageSlideTime: this.calculateAverageSlideTime()
        };
    }

    calculateAverageSlideTime() {
        const slideViews = Object.values(this.metrics.slideViews);
        if (slideViews.length === 0) return 0;
        
        const totalTime = slideViews.reduce((sum, slide) => sum + slide.totalTime, 0);
        const totalViews = slideViews.reduce((sum, slide) => sum + slide.views, 0);
        
        return totalViews > 0 ? totalTime / totalViews : 0;
    }

    exportMetrics() {
        const metrics = this.getMetrics();
        const blob = new Blob([JSON.stringify(metrics, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `code-generation-metrics-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize slide manager
    const slideManager = new CodeGenerationSlideManager();
    const performanceMonitor = new CodeGenerationPerformanceMonitor();
    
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
            this.style.opacity = '0.7';
            this.style.pointerEvents = 'none';
            
            setTimeout(() => {
                this.style.opacity = '1';
                this.style.pointerEvents = 'auto';
            }, 2000);
        });
    });
    
    // Add copy-to-clipboard functionality for code blocks
    document.querySelectorAll('pre, .bg-black\/30').forEach(codeBlock => {
        const copyBtn = document.createElement('button');
        copyBtn.innerHTML = '📋';
        copyBtn.className = 'absolute top-2 right-2 px-2 py-1 bg-gray-700 text-white rounded text-sm hover:bg-gray-600 transition-colors';
        copyBtn.style.position = 'absolute';
        copyBtn.style.top = '8px';
        copyBtn.style.right = '8px';
        
        codeBlock.style.position = 'relative';
        codeBlock.appendChild(copyBtn);
        
        copyBtn.addEventListener('click', () => {
            const text = codeBlock.textContent.replace('📋', '').trim();
            CodeGenerationUtils.copyToClipboard(text);
        });
    });
    
    // Add export progress button
    const exportBtn = document.createElement('button');
    exportBtn.innerHTML = '💾 Export Progress';
    exportBtn.className = 'fixed top-4 left-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors z-50';
    exportBtn.addEventListener('click', () => {
        const progress = slideManager.getProgress();
        CodeGenerationUtils.exportProgress(progress);
    });
    document.body.appendChild(exportBtn);
    
    // Add performance metrics export button
    const metricsBtn = document.createElement('button');
    metricsBtn.innerHTML = '📊 Export Metrics';
    metricsBtn.className = 'fixed top-4 left-48 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors z-50';
    metricsBtn.addEventListener('click', () => {
        performanceMonitor.exportMetrics();
    });
    document.body.appendChild(metricsBtn);
    
    // Add fullscreen toggle
    const fullscreenBtn = document.createElement('button');
    fullscreenBtn.innerHTML = '⛶';
    fullscreenBtn.className = 'fixed top-4 right-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors z-50';
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    });
    document.body.appendChild(fullscreenBtn);
    
    // Save progress periodically
    setInterval(() => {
        const progress = slideManager.getProgress();
        CodeGenerationUtils.saveProgress(progress);
    }, 30000); // Save every 30 seconds
    
    // Load saved progress
    const savedProgress = CodeGenerationUtils.loadProgress();
    if (savedProgress && savedProgress.currentSlide > 1) {
        const shouldResume = confirm(`Resume from slide ${savedProgress.currentSlide}?`);
        if (shouldResume) {
            slideManager.goToSlide(savedProgress.currentSlide);
        }
    }
    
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
    
    // Register service worker for offline support
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(err => {
            console.log('Service worker registration failed:', err);
        });
    }
});