class PresentationApp {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 16;
        this.slides = [];
        this.slideData = [
            { title: "Title Slide", subtitle: "Kisan-Mitra Project" },
            { title: "Problem Statement", subtitle: "Agricultural Challenges" },
            { title: "Project Objectives", subtitle: "Core Goals & Features" },
            { title: "Technology Stack", subtitle: "Frontend, Backend & ML" },
            { title: "System Architecture", subtitle: "High-level Design" },
            { title: "Module Breakdown 1", subtitle: "Auth, Weather, ML, Marketplace" },
            { title: "Module Breakdown 2", subtitle: "Pest, Schemes, Chat, Admin" },
            { title: "ML Implementation", subtitle: "Crop Prediction Model" },
            { title: "User Interface", subtitle: "Design & Mockups" },
            { title: "Testing & Validation", subtitle: "Quality Assurance" },
            { title: "Results & Achievements", subtitle: "Project Outcomes" },
            { title: "Challenges & Solutions", subtitle: "Problem Solving" },
            { title: "Future Enhancements", subtitle: "Roadmap & Plans" },
            { title: "Project Impact", subtitle: "Social & Technical Impact" },
            { title: "Conclusion", subtitle: "Project Summary" },
            { title: "Thank You", subtitle: "Questions & Discussion" }
        ];

        this.init();
    }

    init() {
        if (!this.cacheElements()) {
            console.error('Failed to cache elements. Retrying...');
            setTimeout(() => this.init(), 100);
            return;
        }
        
        this.bindEvents();
        this.generateSlideMenu();
        this.updateUI();
        this.addKeyboardNavigation();
        this.addTouchSupport();
    }

    cacheElements() {
        try {
            this.prevBtn = document.getElementById('prevBtn');
            this.nextBtn = document.getElementById('nextBtn');
            this.slideCounter = document.getElementById('slideCounter');
            this.progressBar = document.getElementById('progressBar');
            this.menuBtn = document.getElementById('menuBtn');
            this.slideModal = document.getElementById('slideModal');
            this.closeModal = document.getElementById('closeModal');
            this.slideGrid = document.getElementById('slideGrid');
            this.slidesContainer = document.getElementById('slidesContainer');
            this.slides = Array.from(document.querySelectorAll('.slide'));

            // Check if all required elements exist
            const requiredElements = [
                this.prevBtn, this.nextBtn, this.slideCounter, this.progressBar,
                this.menuBtn, this.slideModal, this.closeModal, this.slideGrid, this.slidesContainer
            ];

            if (requiredElements.some(el => !el)) {
                console.error('Some required elements not found');
                return false;
            }

            if (this.slides.length !== this.totalSlides) {
                console.error(`Expected ${this.totalSlides} slides, found ${this.slides.length}`);
                return false;
            }

            return true;
        } catch (error) {
            console.error('Error caching elements:', error);
            return false;
        }
    }

    bindEvents() {
        try {
            // Navigation buttons
            this.prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.goToPrevSlide();
            });
            
            this.nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.goToNextSlide();
            });
            
            // Menu button
            this.menuBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.openSlideMenu();
            });
            
            // Modal close
            this.closeModal.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeSlideMenu();
            });
            
            // Close modal when clicking outside
            this.slideModal.addEventListener('click', (e) => {
                if (e.target === this.slideModal) {
                    this.closeSlideMenu();
                }
            });

            // Handle browser back/forward buttons
            window.addEventListener('popstate', (e) => {
                if (e.state && e.state.slide) {
                    this.goToSlide(e.state.slide, false);
                }
            });

            console.log('Event listeners bound successfully');
        } catch (error) {
            console.error('Error binding events:', error);
        }
    }

    addKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Don't interfere if user is typing in an input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            switch (e.key) {
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    this.goToPrevSlide();
                    break;
                case 'ArrowRight':
                case 'ArrowDown':
                case ' ': // Spacebar
                    e.preventDefault();
                    this.goToNextSlide();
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
                    if (!this.slideModal.classList.contains('hidden')) {
                        this.closeSlideMenu();
                    }
                    break;
            }
        });
    }

    generateSlideMenu() {
        if (!this.slideGrid) {
            console.error('Slide grid element not found');
            return;
        }

        this.slideGrid.innerHTML = '';
        
        this.slideData.forEach((slide, index) => {
            const slideNumber = index + 1;
            const slideItem = document.createElement('div');
            slideItem.className = 'slide-nav-item';
            slideItem.setAttribute('tabindex', '0');
            slideItem.innerHTML = `
                <span class="slide-nav-number">Slide ${slideNumber}</span>
                <span class="slide-nav-title">${slide.title}</span>
            `;
            
            const navigateToSlide = () => {
                this.goToSlide(slideNumber);
                this.closeSlideMenu();
            };

            slideItem.addEventListener('click', navigateToSlide);
            slideItem.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigateToSlide();
                }
            });
            
            this.slideGrid.appendChild(slideItem);
        });
    }

    updateSlideMenuActive() {
        if (!this.slideGrid) return;

        const slideItems = this.slideGrid.querySelectorAll('.slide-nav-item');
        slideItems.forEach((item, index) => {
            if (index + 1 === this.currentSlide) {
                item.classList.add('active-slide');
            } else {
                item.classList.remove('active-slide');
            }
        });
    }

    goToPrevSlide() {
        if (this.currentSlide > 1) {
            this.goToSlide(this.currentSlide - 1);
        }
    }

    goToNextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.goToSlide(this.currentSlide + 1);
        }
    }

    goToSlide(slideNumber, updateHistory = true) {
        if (slideNumber < 1 || slideNumber > this.totalSlides || slideNumber === this.currentSlide) {
            return;
        }

        try {
            // Remove active class from current slide
            const currentSlideElement = this.slides[this.currentSlide - 1];
            if (currentSlideElement) {
                currentSlideElement.classList.remove('active');
                
                // Add transition class based on direction
                if (slideNumber > this.currentSlide) {
                    currentSlideElement.classList.add('prev');
                }
            }

            // Update current slide
            this.currentSlide = slideNumber;

            // Add active class to new slide
            const newSlideElement = this.slides[this.currentSlide - 1];
            if (newSlideElement) {
                // Remove any existing transition classes
                this.slides.forEach(slide => {
                    slide.classList.remove('prev');
                });
                
                newSlideElement.classList.add('active');
            }

            // Update browser history
            if (updateHistory) {
                const url = new URL(window.location);
                url.searchParams.set('slide', slideNumber);
                history.pushState({ slide: slideNumber }, '', url);
            }

            this.updateUI();
            this.announceSlideChange();
        } catch (error) {
            console.error('Error navigating to slide:', error);
        }
    }

    updateUI() {
        try {
            // Update slide counter
            if (this.slideCounter) {
                this.slideCounter.textContent = `Slide ${this.currentSlide} of ${this.totalSlides}`;
            }
            
            // Update progress bar
            if (this.progressBar) {
                const progress = (this.currentSlide / this.totalSlides) * 100;
                this.progressBar.style.width = `${progress}%`;
            }
            
            // Update navigation buttons
            if (this.prevBtn) {
                this.prevBtn.disabled = this.currentSlide === 1;
                this.prevBtn.classList.toggle('disabled', this.currentSlide === 1);
            }
            
            if (this.nextBtn) {
                this.nextBtn.disabled = this.currentSlide === this.totalSlides;
                this.nextBtn.classList.toggle('disabled', this.currentSlide === this.totalSlides);
                
                // Update button text for last slide
                if (this.currentSlide === this.totalSlides) {
                    this.nextBtn.textContent = 'Finished';
                } else {
                    this.nextBtn.textContent = 'Next →';
                }
            }

            // Update slide menu active state
            this.updateSlideMenuActive();
        } catch (error) {
            console.error('Error updating UI:', error);
        }
    }

    announceSlideChange() {
        // Create announcement for screen readers
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = `Now viewing slide ${this.currentSlide} of ${this.totalSlides}: ${this.slideData[this.currentSlide - 1].title}`;
        
        document.body.appendChild(announcement);
        
        // Remove the announcement after a short delay
        setTimeout(() => {
            if (document.body.contains(announcement)) {
                document.body.removeChild(announcement);
            }
        }, 1000);
    }

    openSlideMenu() {
        if (this.slideModal) {
            this.slideModal.classList.remove('hidden');
            this.updateSlideMenuActive();
            
            // Focus management
            setTimeout(() => {
                const activeSlide = this.slideGrid.querySelector('.active-slide');
                if (activeSlide) {
                    activeSlide.focus();
                }
            }, 100);
        }
    }

    closeSlideMenu() {
        if (this.slideModal) {
            this.slideModal.classList.add('hidden');
            if (this.menuBtn) {
                this.menuBtn.focus();
            }
        }
    }

    // Initialize from URL parameters
    initFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        const slideParam = urlParams.get('slide');
        
        if (slideParam) {
            const slideNumber = parseInt(slideParam, 10);
            if (slideNumber >= 1 && slideNumber <= this.totalSlides) {
                this.goToSlide(slideNumber, false);
                return;
            }
        }
        
        // Default to first slide
        this.goToSlide(1, false);
    }

    // Touch/swipe support for mobile
    addTouchSupport() {
        if (!this.slidesContainer) return;

        let startX = null;
        let startY = null;
        
        this.slidesContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });
        
        this.slidesContainer.addEventListener('touchend', (e) => {
            if (!startX || !startY) return;
            
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            
            const deltaX = startX - endX;
            const deltaY = startY - endY;
            
            // Only trigger if horizontal swipe is more significant than vertical
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    // Swiped left - next slide
                    this.goToNextSlide();
                } else {
                    // Swiped right - previous slide
                    this.goToPrevSlide();
                }
            }
            
            startX = null;
            startY = null;
        }, { passive: true });
    }

    // Auto-advance functionality (optional)
    startAutoAdvance(intervalMs = 30000) {
        this.autoAdvanceInterval = setInterval(() => {
            if (this.currentSlide < this.totalSlides) {
                this.goToNextSlide();
            } else {
                this.stopAutoAdvance();
            }
        }, intervalMs);
    }

    stopAutoAdvance() {
        if (this.autoAdvanceInterval) {
            clearInterval(this.autoAdvanceInterval);
            this.autoAdvanceInterval = null;
        }
    }

    // Presentation mode (fullscreen)
    togglePresentationMode() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.warn('Could not enter fullscreen mode:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }

    // Export presentation data
    exportSlideData() {
        return {
            currentSlide: this.currentSlide,
            totalSlides: this.totalSlides,
            slideData: this.slideData,
            timestamp: new Date().toISOString()
        };
    }
}

// Initialize the presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing presentation...');
    
    try {
        const presentation = new PresentationApp();
        
        // Initialize from URL
        presentation.initFromURL();
        
        // Handle print events
        window.addEventListener('beforeprint', () => {
            // Show all slides for printing
            const slides = document.querySelectorAll('.slide');
            slides.forEach(slide => {
                slide.classList.add('active');
                slide.style.position = 'relative';
                slide.style.transform = 'none';
                slide.style.opacity = '1';
            });
            
            // Hide navigation
            const header = document.querySelector('.presentation-header');
            const footer = document.querySelector('.presentation-footer');
            if (header) header.style.display = 'none';
            if (footer) footer.style.display = 'none';
        });
        
        window.addEventListener('afterprint', () => {
            // Restore normal slide view
            const slides = document.querySelectorAll('.slide');
            slides.forEach((slide, index) => {
                if (index + 1 !== presentation.currentSlide) {
                    slide.classList.remove('active');
                    slide.style.position = '';
                    slide.style.transform = '';
                    slide.style.opacity = '';
                }
            });
            
            // Show navigation
            const header = document.querySelector('.presentation-header');
            const footer = document.querySelector('.presentation-footer');
            if (header) header.style.display = '';
            if (footer) footer.style.display = '';
        });
        
        // Handle fullscreen changes
        document.addEventListener('fullscreenchange', () => {
            document.body.classList.toggle('presentation-mode', !!document.fullscreenElement);
        });
        
        // Add keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            if (e.key === 'F11' || (e.ctrlKey && e.key === 'Enter')) {
                e.preventDefault();
                presentation.togglePresentationMode();
            }
            
            if (e.ctrlKey && e.key === 'p') {
                e.preventDefault();
                window.print();
            }

            if (e.key === '?' && !e.ctrlKey && !e.altKey) {
                const helpText = `
Keyboard Shortcuts:
• Arrow Keys / Space: Navigate slides
• Home: First slide
• End: Last slide
• F11 / Ctrl+Enter: Fullscreen
• Ctrl+P: Print
• Escape: Close menu/Exit fullscreen
                `;
                console.log(helpText);
            }
        });

        // Add accessibility improvements
        const improveAccessibility = () => {
            // Add ARIA labels to navigation buttons
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            if (prevBtn) {
                prevBtn.setAttribute('aria-label', 'Go to previous slide');
            }
            
            if (nextBtn) {
                nextBtn.setAttribute('aria-label', 'Go to next slide');
            }
            
            // Add role and aria-live to slide container
            const slidesContainer = document.getElementById('slidesContainer');
            if (slidesContainer) {
                slidesContainer.setAttribute('role', 'main');
                slidesContainer.setAttribute('aria-live', 'polite');
            }
        };
        
        improveAccessibility();
        
        // Make presentation object globally accessible for debugging
        window.presentation = presentation;
        
        // Clean up on page unload
        window.addEventListener('beforeunload', () => {
            presentation.stopAutoAdvance();
        });
        
        console.log('Kisan-Mitra Presentation loaded successfully!');
        console.log('Press "?" for keyboard shortcuts');
        
    } catch (error) {
        console.error('Failed to initialize presentation:', error);
    }
});