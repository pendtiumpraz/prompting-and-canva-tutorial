// AI Image Generation - Materi 2 JavaScript

// Slide Management Class
class ImageGenerationSlideManager {
    constructor() {
        this.currentSlide = 1;
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.slideCounter = document.getElementById('slideCounter');
        this.slideCounterNav = document.getElementById('slideCounterNav');
        this.progressBar = document.getElementById('progressBar');
        this.isTransitioning = false;
        
        console.log('slideCounter found:', !!this.slideCounter);
        console.log('slideCounterNav found:', !!this.slideCounterNav);
        
        console.log('ImageGenerationSlideManager initialized with', this.totalSlides, 'slides');
        console.log('Starting at slide:', this.currentSlide);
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
        this.trackLearningProgress();
        
        // Force display of first slide
        setTimeout(() => {
            this.updateSlideDisplay();
        }, 100);
    }
    
    bindEvents() {
        console.log('Binding events...');
        this.prevBtn.addEventListener('click', () => {
            console.log('Previous button clicked, isTransitioning:', this.isTransitioning);
            if (this.isTransitioning) return;
            this.previousSlide();
        });
        this.nextBtn.addEventListener('click', () => {
            console.log('Next button clicked, isTransitioning:', this.isTransitioning);
            if (this.isTransitioning) return;
            this.nextSlide();
        });
        
        // Auto-save progress
        window.addEventListener('beforeunload', () => {
            this.saveProgress();
        });
        
        // Load saved progress
        // this.loadProgress(); // Commented out to prevent auto-loading last slide
        
        // Clear any existing progress to ensure clean start
        localStorage.removeItem('imageGenerationProgress');
        localStorage.removeItem('slideViews');
        localStorage.removeItem('imageGenerationInteractions');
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
                case 'Escape':
                    this.toggleFullscreen();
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
        console.log('nextSlide called:', {
            currentSlide: this.currentSlide,
            totalSlides: this.totalSlides,
            isTransitioning: this.isTransitioning,
            canGoNext: this.currentSlide < this.totalSlides && !this.isTransitioning
        });
        
        if (this.currentSlide < this.totalSlides && !this.isTransitioning) {
            this.isTransitioning = true;
            this.currentSlide++;
            console.log('Moving to slide:', this.currentSlide);
            this.updateSlideDisplay('next');
            this.trackSlideView();
        } else {
            console.log('Cannot go to next slide - blocked by conditions');
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 1 && !this.isTransitioning) {
            this.isTransitioning = true;
            this.currentSlide--;
            this.updateSlideDisplay('prev');
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides && !this.isTransitioning) {
            this.isTransitioning = true;
            this.currentSlide = slideNumber;
            this.updateSlideDisplay();
            this.trackSlideView();
        }
    }
    
    updateSlideDisplay(direction = null) {
        console.log('updateSlideDisplay called for slide:', this.currentSlide, 'direction:', direction);
        
        // Hide all slides with proper cleanup
        this.slides.forEach(slide => {
            slide.classList.remove('active', 'slide-in-left', 'slide-in-right');
            slide.style.display = 'none';
            slide.style.opacity = '0';
        });
        
        // Show current slide immediately
        const currentSlideElement = document.getElementById(`slide${this.currentSlide}`);
        if (currentSlideElement) {
            currentSlideElement.style.display = 'flex';
            currentSlideElement.style.opacity = '1';
            currentSlideElement.classList.add('active');
            
            // Add animation based on direction
            if (direction === 'next') {
                currentSlideElement.classList.add('slide-in-right');
            } else if (direction === 'prev') {
                currentSlideElement.classList.add('slide-in-left');
            }
        } else {
            console.error('Slide not found:', `slide${this.currentSlide}`);
        }
        
        // Reset transition flag after animation completes
        setTimeout(() => {
            this.isTransitioning = false;
        }, 300); // Reduced from 400ms for better responsiveness
        
        // Update counters
        const counterText = `${this.currentSlide} / ${this.totalSlides}`;
        
        if (this.slideCounter) {
            this.slideCounter.textContent = counterText;
        } else {
            console.error('slideCounter element not found!');
        }
        
        if (this.slideCounterNav) {
            this.slideCounterNav.textContent = counterText;
        } else {
            console.error('slideCounterNav element not found!');
        }
        
        console.log('Updated slide counters to:', counterText);
        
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
        
        // Reset transition flag after animation completes
        setTimeout(() => {
            this.isTransitioning = false;
        }, 500);
    }
    
    handleSlideSpecificActions() {
        switch(this.currentSlide) {
            case 5: // Platform comparison chart slide
                setTimeout(() => this.createPlatformChart(), 300);
                break;
            case 13: // Worksheet slide
                this.highlightWorksheetButton();
                break;
            case 14: // Final slide
                this.showCompletionCelebration();
                break;
        }
    }
    
    createPlatformChart() {
        const canvas = document.getElementById('platformChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Chart data - Platform comparison
        const platforms = ['DALL-E 3', 'Midjourney', 'Stable Diffusion', 'Leonardo AI'];
        const metrics = ['Quality', 'Ease of Use', 'Price', 'Speed', 'Features'];
        const data = {
            'DALL-E 3': [95, 95, 60, 80, 85],
            'Midjourney': [98, 70, 65, 75, 90],
            'Stable Diffusion': [85, 40, 95, 70, 95],
            'Leonardo AI': [80, 85, 80, 85, 75]
        };
        
        const colors = {
            'DALL-E 3': '#10b981', // Green
            'Midjourney': '#8b5cf6', // Purple
            'Stable Diffusion': '#3b82f6', // Blue
            'Leonardo AI': '#f59e0b' // Orange
        };
        
        // Chart dimensions
        const margin = 80;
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
        for (let i = 0; i <= metrics.length; i++) {
            const x = margin + (i * chartWidth / metrics.length);
            ctx.beginPath();
            ctx.moveTo(x, margin);
            ctx.lineTo(x, height - margin);
            ctx.stroke();
        }
        
        // Draw axes labels
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        
        // X-axis labels (metrics)
        metrics.forEach((metric, i) => {
            const x = margin + (i + 0.5) * chartWidth / metrics.length;
            ctx.fillText(metric, x, height - margin + 25);
        });
        
        // Y-axis labels (scores)
        ctx.textAlign = 'right';
        for (let i = 0; i <= 10; i++) {
            const y = margin + (10 - i) * chartHeight / 10;
            ctx.fillText((i * 10).toString(), margin - 15, y + 4);
        }
        
        // Draw data lines for each platform
        platforms.forEach((platform, platformIndex) => {
            const platformData = data[platform];
            const color = colors[platform];
            
            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            ctx.lineWidth = 3;
            
            // Draw line
            ctx.beginPath();
            platformData.forEach((value, i) => {
                const x = margin + (i + 0.5) * chartWidth / metrics.length;
                const y = margin + (100 - value) * chartHeight / 100;
                
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            ctx.stroke();
            
            // Draw points
            platformData.forEach((value, i) => {
                const x = margin + (i + 0.5) * chartWidth / metrics.length;
                const y = margin + (100 - value) * chartHeight / 100;
                
                ctx.beginPath();
                ctx.arc(x, y, 5, 0, 2 * Math.PI);
                ctx.fill();
                
                // Add value labels
                ctx.fillStyle = 'white';
                ctx.font = 'bold 10px Inter';
                ctx.textAlign = 'center';
                ctx.fillText(value.toString(), x, y - 12);
                ctx.fillStyle = color;
            });
        });
        
        // Add legend
        const legendY = 40;
        platforms.forEach((platform, i) => {
            const x = margin + i * 150;
            const color = colors[platform];
            
            // Legend color box
            ctx.fillStyle = color;
            ctx.fillRect(x, legendY, 15, 15);
            
            // Legend text
            ctx.fillStyle = 'white';
            ctx.font = '12px Inter';
            ctx.textAlign = 'left';
            ctx.fillText(platform, x + 20, legendY + 12);
        });
        
        // Add chart title
        ctx.fillStyle = 'white';
        ctx.font = 'bold 16px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('Platform Comparison - AI Image Generation', width / 2, 25);
        
        // Add animation effect
        this.animateChart(canvas);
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
        const animationDuration = 1500; // 1.5 seconds
        const startTime = Date.now();
        
        const animate = () => {
            const currentTime = Date.now();
            animationProgress = Math.min((currentTime - startTime) / animationDuration, 1);
            
            // Apply easing function
            const easedProgress = this.easeOutCubic(animationProgress);
            
            // Redraw chart with animation
            canvas.style.opacity = easedProgress;
            canvas.style.transform = `scale(${0.8 + (easedProgress * 0.2)})`;
            
            if (animationProgress < 1) {
                requestAnimationFrame(animate);
            } else {
                canvas.style.transform = 'scale(1)';
            }
        };
        
        canvas.style.opacity = '0';
        requestAnimationFrame(animate);
    }
    
    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
    
    highlightWorksheetButton() {
        const worksheetBtn = document.querySelector('a[href*="Worksheet"]');
        if (worksheetBtn) {
            worksheetBtn.classList.add('animate-pulse');
            worksheetBtn.style.boxShadow = '0 0 30px rgba(168, 85, 247, 0.6)';
            setTimeout(() => {
                worksheetBtn.classList.remove('animate-pulse');
                worksheetBtn.style.boxShadow = '';
            }, 3000);
        }
    }
    
    showCompletionCelebration() {
        // Create celebration effect
        this.createConfetti();
        
        // Update completion status
        const completionData = {
            module: 'AI Image Generation',
            completedAt: new Date().toISOString(),
            totalSlides: this.totalSlides,
            timeSpent: this.calculateTotalTime()
        };
        
        localStorage.setItem('imageGenerationCompletion', JSON.stringify(completionData));
    }
    
    createConfetti() {
        const colors = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-10px';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = '50%';
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '9999';
                confetti.style.animation = `confettiFall ${2 + Math.random() * 3}s linear forwards`;
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 5000);
            }, i * 100);
        }
    }
    
    trackSlideView() {
        try {
            const viewData = {
                slide: this.currentSlide,
                timestamp: new Date().toISOString(),
                module: 'AI Image Generation'
            };
            
            let slideViews = JSON.parse(localStorage.getItem('slideViews') || '[]');
            slideViews.push(viewData);
            
            // Keep only last 50 entries to prevent quota exceeded
            if (slideViews.length > 50) {
                slideViews = slideViews.slice(-50);
            }
            
            localStorage.setItem('slideViews', JSON.stringify(slideViews));
        } catch (e) {
            // If localStorage is full, clear old data and try again
            if (e.name === 'QuotaExceededError') {
                localStorage.removeItem('slideViews');
                console.warn('localStorage quota exceeded, cleared slideViews data');
            }
        }
    }
    
    trackLearningProgress() {
        const startTime = Date.now();
        localStorage.setItem('imageGenerationStartTime', startTime.toString());
    }
    
    calculateTotalTime() {
        const startTime = localStorage.getItem('imageGenerationStartTime');
        if (startTime) {
            return Date.now() - parseInt(startTime);
        }
        return 0;
    }
    
    saveProgress() {
        const progressData = {
            currentSlide: this.currentSlide,
            totalSlides: this.totalSlides,
            module: 'AI Image Generation',
            lastAccessed: new Date().toISOString(),
            completionPercentage: Math.round((this.currentSlide / this.totalSlides) * 100)
        };
        
        localStorage.setItem('imageGenerationProgress', JSON.stringify(progressData));
    }
    
    loadProgress() {
        // Commented out auto-load to prevent jumping to last slide
        // Users can manually load progress if needed
        /*
        const savedProgress = localStorage.getItem('imageGenerationProgress');
        if (savedProgress) {
            const progress = JSON.parse(savedProgress);
            if (progress.currentSlide && progress.currentSlide <= this.totalSlides) {
                this.currentSlide = progress.currentSlide;
                this.updateSlideDisplay();
            }
        }
        */
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Error attempting to enable fullscreen:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }
    
    exportProgress() {
        const allProgress = {
            imageGeneration: JSON.parse(localStorage.getItem('imageGenerationProgress') || '{}'),
            slideViews: JSON.parse(localStorage.getItem('slideViews') || '[]'),
            completion: JSON.parse(localStorage.getItem('imageGenerationCompletion') || '{}'),
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(allProgress, null, 2)], {
            type: 'application/json'
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ai-image-generation-progress.json';
        a.click();
        
        URL.revokeObjectURL(url);
    }
}

// Utility Functions
class ImageGenerationUtils {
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
    
    static generatePromptTemplate(style, subject, setting, details, atmosphere, lens) {
        return `${style} ${subject} ${setting}, ${details}, ${atmosphere}, ${lens}, high quality, detailed`;
    }
    
    static validatePrompt(prompt) {
        const minLength = 10;
        const maxLength = 500;
        const hasStyle = /\b(photorealistic|artistic|cartoon|anime|oil painting|watercolor|digital art)\b/i.test(prompt);
        const hasSubject = prompt.length > minLength;
        
        return {
            isValid: prompt.length >= minLength && prompt.length <= maxLength && hasStyle && hasSubject,
            feedback: {
                length: prompt.length >= minLength && prompt.length <= maxLength,
                hasStyle: hasStyle,
                hasSubject: hasSubject
            }
        };
    }
    
    static copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showNotification('Copied to clipboard!', 'success');
        }).catch(err => {
            console.error('Failed to copy:', err);
            this.showNotification('Failed to copy', 'error');
        });
    }
    
    static showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white z-50 transition-all duration-300 transform translate-x-full`;
        
        switch(type) {
            case 'success':
                notification.classList.add('bg-green-600');
                break;
            case 'error':
                notification.classList.add('bg-red-600');
                break;
            default:
                notification.classList.add('bg-blue-600');
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Animate out
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
}

// Performance Monitor
class ImageGenerationPerformanceMonitor {
    constructor() {
        this.startTime = Date.now();
        this.interactions = 0;
        this.slideViews = {};
        this.promptGenerations = 0;
    }
    
    trackSlideView(slideNumber) {
        if (!this.slideViews[slideNumber]) {
            this.slideViews[slideNumber] = 0;
        }
        this.slideViews[slideNumber]++;
    }
    
    trackInteraction(type = 'click') {
        this.interactions++;
        
        try {
            const interactionData = {
                type: type,
                timestamp: Date.now(),
                slide: document.querySelector('.slide.active')?.id || 'unknown'
            };
            
            let interactions = JSON.parse(localStorage.getItem('imageGenerationInteractions') || '[]');
            interactions.push(interactionData);
            
            // Keep only last 100 entries to prevent quota exceeded
            if (interactions.length > 100) {
                interactions = interactions.slice(-100);
            }
            
            localStorage.setItem('imageGenerationInteractions', JSON.stringify(interactions));
        } catch (e) {
            // If localStorage is full, clear old data and try again
            if (e.name === 'QuotaExceededError') {
                localStorage.removeItem('imageGenerationInteractions');
                console.warn('localStorage quota exceeded, cleared interactions data');
            }
        }
    }
    
    trackPromptGeneration() {
        this.promptGenerations++;
    }
    
    getStats() {
        return {
            totalTime: Date.now() - this.startTime,
            interactions: this.interactions,
            slideViews: this.slideViews,
            promptGenerations: this.promptGenerations,
            averageTimePerSlide: (Date.now() - this.startTime) / Object.keys(this.slideViews).length
        };
    }
    
    exportStats() {
        const stats = this.getStats();
        const blob = new Blob([JSON.stringify(stats, null, 2)], {
            type: 'application/json'
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'image-generation-stats.json';
        a.click();
        
        URL.revokeObjectURL(url);
    }
}

// Add confetti animation CSS
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    // Initialize managers
    const slideManager = new ImageGenerationSlideManager();
    const performanceMonitor = new ImageGenerationPerformanceMonitor();
    
    // Track interactions
    document.addEventListener('click', (e) => {
        performanceMonitor.trackInteraction('click');
    });
    
    document.addEventListener('keydown', (e) => {
        performanceMonitor.trackInteraction('keyboard');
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
            const loading = document.createElement('span');
            loading.className = 'loading ml-2';
            this.appendChild(loading);
            
            setTimeout(() => {
                loading.remove();
            }, 2000);
        });
    });
    
    // Add copy functionality to code blocks
    document.querySelectorAll('code, .font-mono').forEach(codeBlock => {
        codeBlock.style.cursor = 'pointer';
        codeBlock.title = 'Click to copy';
        
        codeBlock.addEventListener('click', function() {
            ImageGenerationUtils.copyToClipboard(this.textContent);
            performanceMonitor.trackInteraction('copy');
        });
    });
    
    // Add progress export functionality
    const exportBtn = document.createElement('button');
    exportBtn.textContent = '📊 Export Progress';
    exportBtn.className = 'fixed bottom-4 right-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300 text-sm z-40';
    exportBtn.addEventListener('click', () => {
        slideManager.exportProgress();
        performanceMonitor.trackInteraction('export');
    });
    document.body.appendChild(exportBtn);
    
    // Add fullscreen toggle
    const fullscreenBtn = document.createElement('button');
    fullscreenBtn.textContent = '⛶';
    fullscreenBtn.className = 'fixed bottom-4 right-36 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300 z-40';
    fullscreenBtn.addEventListener('click', () => {
        slideManager.toggleFullscreen();
        performanceMonitor.trackInteraction('fullscreen');
    });
    document.body.appendChild(fullscreenBtn);
    
    // Add stats export button
    const statsBtn = document.createElement('button');
    statsBtn.textContent = '📈';
    statsBtn.className = 'fixed bottom-4 right-52 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 z-40';
    statsBtn.addEventListener('click', () => {
        performanceMonitor.exportStats();
    });
    document.body.appendChild(statsBtn);
    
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
    
    // Add prompt generator functionality
    window.generatePrompt = (style, subject, setting, details, atmosphere, lens) => {
        const prompt = ImageGenerationUtils.generatePromptTemplate(style, subject, setting, details, atmosphere, lens);
        performanceMonitor.trackPromptGeneration();
        return prompt;
    };
    
    // Add prompt validation
    window.validatePrompt = (prompt) => {
        return ImageGenerationUtils.validatePrompt(prompt);
    };
    
    console.log('AI Image Generation presentation loaded successfully!');
    console.log('Available functions: generatePrompt(), validatePrompt()');
});

// Export for external use
window.ImageGenerationSlideManager = ImageGenerationSlideManager;
window.ImageGenerationUtils = ImageGenerationUtils;
window.ImageGenerationPerformanceMonitor = ImageGenerationPerformanceMonitor;