// Navbar scroll effect
const navbar = document.getElementById('navbar');
const updateNavbar = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
};
window.addEventListener('scroll', updateNavbar);
updateNavbar();

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const closeMenu = () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
};
navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Smooth scroll for same-page anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Fade up animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.fade-up').forEach(el => {
    observer.observe(el);
});

// Counter animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.stat-number[data-target]');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                updateCounter();
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.social-proof').forEach(section => {
    counterObserver.observe(section);
});

// Before/After Comparison Slider
function initComparisonSlider(slider) {
    const beforeImage = slider.querySelector('.comparison-before');
    const handle = slider.querySelector('.comparison-handle');
    let isDragging = false;

    function updateSliderPosition(x) {
        const rect = slider.getBoundingClientRect();
        let percentage = ((x - rect.left) / rect.width) * 100;
        percentage = Math.max(0, Math.min(100, percentage));

        beforeImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
        handle.style.left = `${percentage}%`;
    }

    function startDrag() {
        isDragging = true;
        slider.style.cursor = 'grabbing';
    }

    function endDrag() {
        isDragging = false;
        slider.style.cursor = 'ew-resize';
    }

    function drag(e) {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        updateSliderPosition(x);
    }

    // Mouse events
    slider.addEventListener('mousedown', (e) => {
        startDrag();
        updateSliderPosition(e.clientX);
    });
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);

    // Touch events
    slider.addEventListener('touchstart', (e) => {
        startDrag();
        updateSliderPosition(e.touches[0].clientX);
    }, { passive: true });
    slider.addEventListener('touchmove', (e) => {
        if (isDragging) {
            updateSliderPosition(e.touches[0].clientX);
        }
    }, { passive: true });
    slider.addEventListener('touchend', endDrag);

    // Click to move slider
    slider.addEventListener('click', (e) => {
        updateSliderPosition(e.clientX);
    });
}

document.querySelectorAll('.comparison-slider').forEach(initComparisonSlider);

// Gallery Carousel
function initCarousel(carousel) {
    const carouselTrack = carousel.querySelector('.carousel-track');
    const carouselSlides = carousel.querySelectorAll('.carousel-slide');
    const carouselPrev = carousel.querySelector('.carousel-prev');
    const carouselNext = carousel.querySelector('.carousel-next');
    const carouselDotsContainer = carousel.querySelector('.carousel-dots');
    const carouselContainer = carousel.querySelector('.carousel-container');

    if (!carouselTrack || carouselSlides.length === 0) return;

    let currentIndex = 0;
    let slidesPerView = 3;
    const totalSlides = carouselSlides.length;

    // Determine slides per view based on screen width
    function updateSlidesPerView() {
        if (window.innerWidth <= 600) {
            slidesPerView = 1;
        } else if (window.innerWidth <= 900) {
            slidesPerView = 2;
        } else {
            slidesPerView = 3;
        }
    }

    function getMaxIndex() {
        return Math.max(0, totalSlides - slidesPerView);
    }

    function createDots() {
        carouselDotsContainer.innerHTML = '';
        const numDots = getMaxIndex() + 1;
        for (let i = 0; i < numDots; i++) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            dot.setAttribute('aria-label', `Aller à la photo ${i + 1}`);
            if (i === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            carouselDotsContainer.appendChild(dot);
        }
    }

    function updateCarousel() {
        const slideWidth = 100 / slidesPerView;
        carouselTrack.style.transform = `translateX(-${currentIndex * slideWidth}%)`;

        const dots = carouselDotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = Math.max(0, Math.min(index, getMaxIndex()));
        updateCarousel();
    }

    function nextSlide() {
        currentIndex = currentIndex < getMaxIndex() ? currentIndex + 1 : 0;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = currentIndex > 0 ? currentIndex - 1 : getMaxIndex();
        updateCarousel();
    }

    updateSlidesPerView();
    createDots();

    carouselNext.addEventListener('click', nextSlide);
    carouselPrev.addEventListener('click', prevSlide);

    // Auto-play carousel, paused on hover
    let autoPlayInterval = setInterval(nextSlide, 4000);
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });
    carouselContainer.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(nextSlide, 4000);
    });

    window.addEventListener('resize', () => {
        updateSlidesPerView();
        currentIndex = Math.min(currentIndex, getMaxIndex());
        createDots();
        updateCarousel();
    });

    // Touch swipe support
    let touchStartX = 0;
    carouselTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    carouselTrack.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) {
            nextSlide();
        } else if (touchEndX - touchStartX > 50) {
            prevSlide();
        }
    }, { passive: true });
}

document.querySelectorAll('.gallery-carousel').forEach(initCarousel);

// FAQ Accordion (one open item per list)
document.querySelectorAll('.faq-question').forEach(function(btn) {
    btn.addEventListener('click', function() {
        const answer = this.nextElementSibling;
        const isOpen = this.getAttribute('aria-expanded') === 'true';

        this.closest('.faq-list').querySelectorAll('.faq-question').forEach(function(otherBtn) {
            if (otherBtn !== btn) {
                otherBtn.setAttribute('aria-expanded', 'false');
                otherBtn.nextElementSibling.style.maxHeight = null;
            }
        });

        if (isOpen) {
            this.setAttribute('aria-expanded', 'false');
            answer.style.maxHeight = null;
        } else {
            this.setAttribute('aria-expanded', 'true');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

// Show More Testimonials
document.querySelectorAll('.btn-show-more').forEach(function(btn) {
    const visible = parseInt(btn.dataset.visible || '3');
    btn.addEventListener('click', function() {
        const testimonials = this.closest('.testimonials-section').querySelectorAll('.testimonial-card');
        const isExpanded = this.classList.toggle('active');
        testimonials.forEach((testimonial, index) => {
            testimonial.classList.toggle('testimonial-hidden', !isExpanded && index >= visible);
        });
        this.querySelector('span').textContent = isExpanded ? 'Afficher moins' : 'Afficher plus d\'avis';
    });
});

// Timeline animation
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelector('.timeline-line').classList.add('animate');
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.processus-timeline').forEach(timeline => {
    timelineObserver.observe(timeline);
});

// Modal Devis
const devisModal = document.getElementById('devisModal');
const devisForm = document.getElementById('devisForm');
const devisSubmitBtn = document.getElementById('devisBtnSubmit');

const openModal = () => {
    devisModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    closeMenu();
    // Reset form state
    devisForm.style.display = '';
    document.getElementById('devisSuccess').style.display = 'none';
    devisForm.reset();
    devisSubmitBtn.disabled = false;
    devisSubmitBtn.textContent = 'Envoyer ma demande';
};

const closeModal = () => {
    devisModal.classList.remove('active');
    document.body.style.overflow = '';
};

document.querySelectorAll('.open-devis-modal').forEach(btn => {
    btn.addEventListener('click', openModal);
});

document.getElementById('closeDevisModal').addEventListener('click', closeModal);

devisModal.addEventListener('click', (e) => {
    if (e.target === devisModal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && devisModal.classList.contains('active')) closeModal();
});

// Form submission via Web3Forms
async function submitToWeb3Forms(form) {
    const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
}

devisForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    devisSubmitBtn.disabled = true;
    devisSubmitBtn.textContent = 'Envoi en cours...';

    try {
        await submitToWeb3Forms(devisForm);
        devisForm.style.display = 'none';
        document.getElementById('devisSuccess').style.display = 'flex';
    } catch (err) {
        devisSubmitBtn.disabled = false;
        devisSubmitBtn.textContent = 'Envoyer ma demande';
        alert('Une erreur est survenue. Veuillez réessayer ou nous appeler directement.');
    }
});

// Contact form with success message
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const submitBtn = this.querySelector('button[type="submit"]');
        const submitBtnHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';

        try {
            await submitToWeb3Forms(this);
            contactForm.style.display = 'none';
            contactSuccess.style.display = 'flex';
        } catch (err) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = submitBtnHtml;
            alert('Une erreur est survenue. Veuillez réessayer ou nous appeler directement.');
        }
    });
}
