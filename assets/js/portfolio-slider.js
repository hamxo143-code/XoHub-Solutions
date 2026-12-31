/**
 * XoHub Solutions — Portfolio Slider v1.0
 * Horizontal slider for Our Portfolio section
 * Architecture mirrors services-slider.js
 */

(function () {
    'use strict';

    const PortfolioSlider = {
        track: null,
        prevBtn: null,
        nextBtn: null,
        pagination: null,
        wrapper: null,

        cards: [],
        originalCards: [],
        currentIndex: 0,
        realIndex: 0,
        slidesPerView: 3,
        totalSlides: 0,
        isAnimating: false,

        touchStartX: 0,
        touchEndX: 0,

        autoplayTimer: null,
        autoplayDelay: 5000,
        isPaused: false,

        cloneCount: 0,
        gap: 24,

        init() {
            this.track      = document.getElementById('xo-portfolio-track');
            this.prevBtn    = document.getElementById('xo-portfolio-prev');
            this.nextBtn    = document.getElementById('xo-portfolio-next');
            this.pagination = document.getElementById('xo-portfolio-pagination');
            this.wrapper    = document.querySelector('.xo-portfolio-slider-wrapper');

            if (!this.track || !this.prevBtn || !this.nextBtn || !this.pagination) return;

            this.originalCards = Array.from(this.track.querySelectorAll('.portfolio-card'));
            this.totalSlides   = this.originalCards.length;
            if (this.totalSlides === 0) return;

            // Force visibility so scroll-animation cannot hide the cards
            this.forceVisibility();
            this.calculateSlidesPerView();
            this.setupClones();
            this.setupEvents();
            this.createPagination();
            this.updateSlider(false);
            this.startAutoplay();
        },

        forceVisibility() {
            this.originalCards.forEach(card => {
                card.style.opacity     = '1';
                card.style.visibility  = 'visible';
                card.style.transform   = 'none';
                card.style.display     = 'flex';
            });
        },

        calculateSlidesPerView() {
            const w = window.innerWidth;
            if (w <= 480) {
                this.slidesPerView = 1;
                this.gap = 12;
            } else if (w <= 768) {
                this.slidesPerView = 1.5;
                this.gap = 16;
            } else if (w <= 1024) {
                this.slidesPerView = 2;
                this.gap = 24;
            } else {
                this.slidesPerView = 3;
                this.gap = 24;
            }
        },

        setupClones() {
            this.track.innerHTML = '';
            this.cloneCount = Math.max(Math.ceil(this.slidesPerView) * 2, this.totalSlides);

            // Leading clones
            for (let i = this.totalSlides - this.cloneCount; i < this.totalSlides; i++) {
                const idx   = (i + this.totalSlides) % this.totalSlides;
                const clone = this.originalCards[idx].cloneNode(true);
                clone.classList.add('xo-portfolio-clone');
                this._forceCardVisible(clone);
                this.track.appendChild(clone);
            }

            // Original cards
            this.originalCards.forEach(card => {
                const c = card.cloneNode(true);
                this._forceCardVisible(c);
                this.track.appendChild(c);
            });

            // Trailing clones
            for (let i = 0; i < this.cloneCount; i++) {
                const clone = this.originalCards[i % this.totalSlides].cloneNode(true);
                clone.classList.add('xo-portfolio-clone');
                this._forceCardVisible(clone);
                this.track.appendChild(clone);
            }

            this.cards        = Array.from(this.track.querySelectorAll('.portfolio-card'));
            this.currentIndex = this.cloneCount;
            this.realIndex    = 0;
        },

        _forceCardVisible(el) {
            el.style.opacity    = '1';
            el.style.visibility = 'visible';
            el.style.display    = 'flex';
        },

        updateSlider(animate = true) {
            if (!this.cards.length) return;

            const totalGaps   = (this.slidesPerView - 1) * this.gap;
            const cardWidth   = (this.wrapper.offsetWidth - totalGaps) / this.slidesPerView;
            const offset      = -(this.currentIndex * (cardWidth + this.gap));

            if (animate) {
                this.track.style.transition = 'transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            } else {
                this.track.style.transition = 'none';
            }

            this.track.style.transform = `translateX(${offset}px)`;

            this.updatePagination();
            if (animate) setTimeout(() => this.checkLoop(), 600);
        },

        checkLoop() {
            const loopEnd   = this.cloneCount + this.totalSlides;
            const loopStart = this.cloneCount;

            if (this.currentIndex >= loopEnd) {
                this.currentIndex = loopStart;
                this.realIndex    = 0;
                this.updateSlider(false);
            } else if (this.currentIndex < loopStart) {
                this.currentIndex = loopEnd - 1;
                this.realIndex    = this.totalSlides - 1;
                this.updateSlider(false);
            } else {
                this.realIndex = this.currentIndex - loopStart;
            }

            this.updatePagination();
        },

        createPagination() {
            this.pagination.innerHTML = '';
            const pages = Math.ceil(this.totalSlides / this.slidesPerView);
            for (let i = 0; i < pages; i++) {
                const dot = document.createElement('button');
                dot.className = 'xo-portfolio-dot';
                dot.setAttribute('aria-label', `Go to portfolio page ${i + 1}`);
                dot.addEventListener('click', () => {
                    this.goToPage(i);
                    this.resetAutoplay();
                });
                this.pagination.appendChild(dot);
            }
        },

        updatePagination() {
            const dots        = this.pagination.querySelectorAll('.xo-portfolio-dot');
            const currentPage = Math.floor(this.realIndex / this.slidesPerView);
            dots.forEach((dot, i) => dot.classList.toggle('xo-portfolio-dot--active', i === currentPage));
        },

        goToPage(pageIndex) {
            if (this.isAnimating) return;
            this.isAnimating  = true;
            this.realIndex    = Math.min(pageIndex * this.slidesPerView, this.totalSlides - 1);
            this.currentIndex = this.cloneCount + this.realIndex;
            this.updateSlider(true);
            setTimeout(() => { this.isAnimating = false; }, 650);
        },

        prev() {
            if (this.isAnimating) return;
            this.isAnimating = true;
            this.currentIndex--;
            this.updateSlider(true);
            setTimeout(() => { this.isAnimating = false; }, 650);
        },

        next() {
            if (this.isAnimating) return;
            this.isAnimating = true;
            this.currentIndex++;
            this.updateSlider(true);
            setTimeout(() => { this.isAnimating = false; }, 650);
        },

        startAutoplay() {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            if (this.autoplayTimer) clearInterval(this.autoplayTimer);
            this.isPaused    = false;
            this.autoplayTimer = setInterval(() => {
                if (!this.isPaused && !document.hidden) this.next();
            }, this.autoplayDelay);
        },

        stopAutoplay() {
            if (this.autoplayTimer) {
                clearInterval(this.autoplayTimer);
                this.autoplayTimer = null;
            }
        },

        resetAutoplay() {
            this.stopAutoplay();
            this.startAutoplay();
        },

        handleSwipe() {
            const diff = this.touchStartX - this.touchEndX;
            if (Math.abs(diff) > 50) {
                diff > 0 ? this.next() : this.prev();
                this.resetAutoplay();
            }
        },

        handleResize() {
            const prev = this.slidesPerView;
            this.calculateSlidesPerView();
            if (prev !== this.slidesPerView) {
                this.setupClones();
                this.createPagination();
            }
            this.updateSlider(false);
        },

        setupEvents() {
            this.prevBtn.addEventListener('click', () => { this.prev(); this.resetAutoplay(); });
            this.nextBtn.addEventListener('click', () => { this.next(); this.resetAutoplay(); });

            if (this.wrapper) {
                this.wrapper.addEventListener('mouseenter', () => { this.isPaused = true; });
                this.wrapper.addEventListener('mouseleave', () => { this.isPaused = false; });

                this.wrapper.addEventListener('touchstart', e => {
                    this.touchStartX = e.changedTouches[0].screenX;
                    this.isPaused    = true;
                }, { passive: true });

                this.wrapper.addEventListener('touchend', e => {
                    this.touchEndX = e.changedTouches[0].screenX;
                    this.handleSwipe();
                    setTimeout(() => { this.isPaused = false; }, 1000);
                }, { passive: true });
            }

            let resizeTimer;
            window.addEventListener('resize', () => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(() => this.handleResize(), 250);
            });

            document.addEventListener('visibilitychange', () => {
                this.isPaused = document.hidden;
            });
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => PortfolioSlider.init());
    } else {
        PortfolioSlider.init();
    }

})();
