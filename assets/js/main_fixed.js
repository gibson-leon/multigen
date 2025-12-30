// Search Functionality
function openSearch() {
    const overlay = document.getElementById('searchOverlay');
    const input = document.getElementById('searchInput');

    if (overlay && input) {
        overlay.classList.add('active');
        setTimeout(() => input.focus(), 400);
    }
}

function closeSearch() {
    const overlay = document.getElementById('searchOverlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}



// Initialize search functionality
document.addEventListener('DOMContentLoaded', function () {
    const searchToggle = document.getElementById('searchToggle');
    if (searchToggle) {
        searchToggle.addEventListener('click', openSearch);
    }
});

// Close search on ESC key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeSearch();
    }
});

// ===== RESIDENT FILTER FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function () {
    console.log('Initializing Resident Filter...');

    // Filter state
    const activeFilters = {
        status: null,
        config: null,
        budget: null,
        type: null
    };

    // Get all dropdown items
    const statusItems = document.querySelectorAll('[aria-labelledby="statusDropdown"] .dropdown-item');
    const configItems = document.querySelectorAll('[aria-labelledby="configDropdown"] .dropdown-item');
    const budgetItems = document.querySelectorAll('[aria-labelledby="budgetDropdown"] .dropdown-item');
    const typeItems = document.querySelectorAll('[aria-labelledby="typeDropdown"] .dropdown-item');

    const cardItems = document.querySelectorAll('.card-item');
    const removeFilterBtn = document.getElementById('removeFilterBtn');
    const activeFiltersDiv = document.getElementById('activeFilters');

    console.log('Found cards:', cardItems.length);

    // Attach listeners to all filter items
    attachFilterListeners('status', statusItems);
    attachFilterListeners('config', configItems);
    attachFilterListeners('budget', budgetItems);
    attachFilterListeners('type', typeItems);

    function attachFilterListeners(filterType, items) {
        items.forEach(item => {
            item.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();

                const filterValue = this.getAttribute(`data-${filterType}`);
                const dropdownMenu = this.closest('.dropdown-menu');
                const dropdownBtn = dropdownMenu.previousElementSibling;

                if (filterValue === 'clear') {
                    activeFilters[filterType] = null;
                    // Reset button text to default
                    dropdownBtn.innerHTML = filterType.charAt(0).toUpperCase() + filterType.slice(1);
                } else {
                    activeFilters[filterType] = filterValue;
                    // Update button with selected value
                    const selectedText = this.textContent.trim();
                    dropdownBtn.innerHTML = selectedText;
                }

                applyFilters();
                updateActiveFilters();
                updateRemoveButton();

                // Close the dropdown
                if (dropdownMenu) {
                    dropdownMenu.classList.remove('show');
                }
            });
        });
    }

    function applyFilters() {
        let visibleCount = 0;

        cardItems.forEach(card => {
            let show = true;

            // Check all active filters
            for (const [filterType, filterValue] of Object.entries(activeFilters)) {
                if (filterValue !== null) {
                    const cardValue = card.getAttribute(`data-${filterType}`);
                    if (cardValue !== filterValue) {
                        show = false;
                        break;
                    }
                }
            }

            if (show) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        console.log('Visible cards:', visibleCount);

        // Show/hide no results message
        let noResultsDiv = document.querySelector('.no-results');
        const hasActiveFilters = Object.values(activeFilters).some(v => v !== null);

        if (visibleCount === 0 && hasActiveFilters) {
            if (!noResultsDiv) {
                noResultsDiv = document.createElement('div');
                noResultsDiv.className = 'no-results';
                noResultsDiv.innerHTML = '<p>No projects match your filters</p>';
                document.getElementById('cardsContainer').appendChild(noResultsDiv);
            }
        } else {
            if (noResultsDiv) noResultsDiv.remove();
        }
    }

    function updateActiveFilters() {
        if (!activeFiltersDiv) return;

        activeFiltersDiv.innerHTML = '';

        const filterLabels = {
            status: { '44': 'Ready-to-move-in', '45': 'Ongoing' },
            config: { '1': '1 BHK', '2': '2 BHK', '3': '3 BHK', '4': '4 BHK' },
            budget: { '1': 'Under 1Cr', '2': '1-2 Cr', '3': '2-3 Cr', '4': 'Above 3Cr' },
            type: { 'house': 'House', 'apartment': 'Apartment', 'villa': 'Villa', 'condo': 'Condo' }
        };

        Object.entries(activeFilters).forEach(([filterType, filterValue]) => {
            if (filterValue !== null) {
                const displayValue = filterLabels[filterType][filterValue] || filterValue;
                const badge = document.createElement('div');
                badge.className = 'badge';
                badge.innerHTML = `${displayValue} <span class="remove-filter" data-filter="${filterType}">×</span>`;
                activeFiltersDiv.appendChild(badge);

                badge.querySelector('.remove-filter').addEventListener('click', function () {
                    activeFilters[filterType] = null;
                    applyFilters();
                    updateActiveFilters();
                    updateRemoveButton();
                });
            }
        });
    }

    function updateRemoveButton() {
        if (!removeFilterBtn) return;

        const hasActiveFilters = Object.values(activeFilters).some(v => v !== null);
        removeFilterBtn.style.display = hasActiveFilters ? 'block' : 'none';
    }

    // Remove all filters button
    if (removeFilterBtn) {
        removeFilterBtn.addEventListener('click', function () {
            Object.keys(activeFilters).forEach(key => {
                activeFilters[key] = null;
            });
            applyFilters();
            updateActiveFilters();
            updateRemoveButton();
        });
    }

    // Initial setup
    applyFilters();
    updateRemoveButton();
});
// ===== END RESIDENT FILTER FUNCTIONALITY =====
// ===== END RESIDENT FILTER FUNCTIONALITY =====
// Close search on overlay click
document.addEventListener('DOMContentLoaded', function () {
    const searchOverlay = document.getElementById('searchOverlay');
    if (searchOverlay) {
        searchOverlay.addEventListener('click', function (e) {
            if (e.target === this) {
                closeSearch();
            }
        });
    }


    // ------career-filter----------

    const filterState = {
        department: null,
        experience: null,
        job: null,
        employeeType: null
    };

    const filterLabels = {
        department: 'Department',
        experience: 'Experience',
        job: 'Position',
        employeeType: 'Employment Type'
    };

    // Toggle dropdown
    document.querySelectorAll('.career-filter .filter-button').forEach(button => {
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            const dropdown = this.nextElementSibling;
            const allDropdowns = document.querySelectorAll('.career-filter .dropdown-menu-custom');

            // Check if the dropdown is already open
            const isOpen = dropdown.classList.contains('show');

            // Close all dropdowns first
            allDropdowns.forEach(d => {
                d.classList.remove('show');
            });

            // If it wasn't open, open it
            if (!isOpen) {
                dropdown.classList.add('show');
            }
        });
    });

    // Select filter item
    document.querySelectorAll('.career-filter .dropdown-item-custom').forEach(item => {
        item.addEventListener('click', function () {
            const filterType = this.closest('.filter-dropdown').dataset.filter;
            const value = this.dataset.value;
            const text = this.textContent;

            // Update filter state
            filterState[filterType] = { value, text };

            // Update UI
            const button = this.closest('.filter-dropdown').querySelector('.filter-button');
            button.classList.add('active');

            // Mark as selected
            this.closest('.dropdown-menu-custom').querySelectorAll('.dropdown-item-custom').forEach(i => {
                i.classList.remove('selected');
            });
            this.classList.add('selected');

            // Close dropdown
            this.closest('.dropdown-menu-custom').classList.remove('show');

            // Update badges and filter jobs
            updateBadges();
            filterJobs();
        });
    });

    function filterJobs() {
        const jobCards = document.querySelectorAll('.job-card');
        let visibleCount = 0;

        jobCards.forEach(card => {
            let show = true;

            // Check each active filter
            if (filterState.department && card.dataset.department !== filterState.department.value) {
                show = false;
            }
            if (filterState.experience && card.dataset.experience !== filterState.experience.value) {
                show = false;
            }
            if (filterState.job && card.dataset.job !== filterState.job.value) {
                show = false;
            }
            if (filterState.employeeType && card.dataset.employeeType !== filterState.employeeType.value) {
                show = false;
            }

            if (show) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        // Update results count
        document.getElementById('visible-count').textContent = visibleCount;
        document.getElementById('total-count').textContent = jobCards.length;

        // Show/hide no results message
        if (visibleCount === 0) {
            document.getElementById('no-results').style.display = 'block';
            document.querySelector('.job-listings').style.display = 'none';
        } else {
            document.getElementById('no-results').style.display = 'none';
            document.querySelector('.job-listings').style.display = 'block';
        }
    }

    function updateBadges() {
        const badgesContainer = document.querySelector('.career-filter .filter-badges');
        const activeFiltersSection = document.querySelector('.career-filter .active-filters');

        badgesContainer.innerHTML = '';

        let hasActiveFilters = false;

        Object.keys(filterState).forEach(key => {
            if (filterState[key]) {
                hasActiveFilters = true;
                const badge = document.createElement('span');
                badge.className = 'filter-badge';
                badge.innerHTML = `
                        <span class="filter-badge-label">${filterLabels[key]}:</span>
                        <span>${filterState[key].text}</span>
                        <button class="filter-badge-remove" data-filter="${key}">
                            <i class="fas fa-times"></i>
                        </button>
                    `;
                badgesContainer.appendChild(badge);
            }
        });

        if (hasActiveFilters) {
            const clearBtn = document.createElement('button');
            clearBtn.className = 'clear-all-btn';
            clearBtn.textContent = 'Clear All';
            clearBtn.addEventListener('click', clearAllFilters);
            badgesContainer.appendChild(clearBtn);
            activeFiltersSection.classList.add('show');
        } else {
            activeFiltersSection.classList.remove('show');
        }

        // Add remove listeners
        document.querySelectorAll('.career-filter .filter-badge-remove').forEach(btn => {
            btn.addEventListener('click', function () {
                const filterType = this.dataset.filter;
                removeFilter(filterType);
            });
        });
    }

    function removeFilter(filterType) {
        filterState[filterType] = null;

        const filterDropdown = document.querySelector('.career-filter [data-filter="' + filterType + '"]');
        filterDropdown.querySelector('.filter-button').classList.remove('active');
        filterDropdown.querySelectorAll('.dropdown-item-custom').forEach(item => {
            item.classList.remove('selected');
        });

        updateBadges();
        filterJobs();
    }

    function clearAllFilters() {
        Object.keys(filterState).forEach(key => {
            filterState[key] = null;
        });

        document.querySelectorAll('.career-filter .filter-button').forEach(btn => {
            btn.classList.remove('active');
        });

        document.querySelectorAll('.career-filter .dropdown-item-custom').forEach(item => {
            item.classList.remove('selected');
        });

        updateBadges();
        filterJobs();
    }

    // Close dropdowns when clicking outside
    document.addEventListener('click', function (e) {
        // Only close dropdowns if the click is not on a filter button or inside a dropdown
        const isFilterButton = e.target.closest('.filter-button');
        const isDropdownMenu = e.target.closest('.dropdown-menu-custom');

        if (!isFilterButton && !isDropdownMenu) {
            document.querySelectorAll('.career-filter .dropdown-menu-custom').forEach(dropdown => {
                dropdown.classList.remove('show');
            });
        }
    });

    // Initialize - show all jobs by default
    filterJobs()



});

// Background Lazy Loading
if (!('IntersectionObserver' in window)) {
    // Fallback: load all backgrounds immediately
    const lazyBackgrounds = document.querySelectorAll("[data-bg]");
    lazyBackgrounds.forEach(el => {
        const bg = el.getAttribute("data-bg");
        if (bg) {
            el.style.backgroundImage = `url('${bg}')`;
            el.classList.add('bg-loaded', 'fallback');
            el.removeAttribute("data-bg");
        }
    });
} else {
    document.addEventListener("DOMContentLoaded", function () {
        const lazyBackgrounds = document.querySelectorAll(".hero[data-bg], .career-listing-hero[data-bg], .testimonial-hero[data-bg], .media-asset-hero[data-bg], .csr-hero[data-bg], .media-asset-apart[data-bg], .land-hero[data-bg], .payment-refund[data-bg], .payment-hero[data-bg], .land-enquery-form[data-bg], .career-hero[data-bg], .press-get-touch[data-bg], .media-get-touch[data-bg], .leadership-hero[data-bg], .resident[data-bg], .column-1[data-bg], .column-11[data-bg], .column-22[data-bg], .column-33[data-bg], .press-image[data-bg], .feature-press-content[data-bg], .blog-hero[data-bg], .filter-image[data-bg], .column-2[data-bg], .column-3[data-bg], .club-banner[data-bg], .vision[data-bg], .press[data-bg], .about[data-bg], .contact[data-bg],  .clubhouse-hero[data-bg], .building-image[data-bg]  ");

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const bg = el.getAttribute("data-bg");
                    if (bg) {
                        el.style.backgroundImage = bg;
                        el.removeAttribute("data-bg");
                    }
                    obs.unobserve(el);
                }
            });
        });

        lazyBackgrounds.forEach(bg => observer.observe(bg));
    });
}

// Scroll effect for navbar background
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('mainNavbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
}, { passive: true });

// Menu Toggle Functionality
document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('menuToggle');
    const menuModal = document.getElementById('menuModal');
    const menuClose = document.getElementById('menuClose');
    const menuOverlay = document.getElementById('menuOverlay');

    // Check if elements exist before adding event listeners
    if (!menuToggle || !menuModal || !menuClose || !menuOverlay) {
        console.warn('Menu elements not found in DOM');
        return;
    }

    // Open slide menu
    menuToggle.addEventListener('click', function () {
        menuModal.classList.add('active');
        menuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scsrolling
    });

    // Close menu function
    function closeMenu() {
        menuModal.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }

    // Close menu button
    menuClose.addEventListener('click', closeMenu);

    // Close menu when clicking on overlay
    menuOverlay.addEventListener('click', closeMenu);

    // Close menu with ESC key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menuModal.classList.contains('active')) {
            closeMenu();
        }
    });

    // Menu item click handling
    document.querySelectorAll('.menu-items a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            console.log('Navigating to:', target);
            closeMenu();
            // Add your navigation logic here
        });
    });

    // Book a Call button handling
    const bookCallBtn = document.querySelector('.book-call-btn');
    if (bookCallBtn) {
        bookCallBtn.addEventListener('click', function (e) {
            e.preventDefault();
            alert('Book a Call clicked! Add your booking logic here.');
        });
    }

    // Logo click handling
    const logo = document.getElementById('logo');
    if (logo) {
        logo.addEventListener('click', function (e) {
            e.preventDefault();
            console.log('Logo clicked - navigate to home');
        });
    }
});

// Smooth scroll setup
document.addEventListener('DOMContentLoaded', function () {
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
});

// Swiper Initialization
document.addEventListener('DOMContentLoaded', function () {
    // Check if Swiper is available
    if (typeof Swiper === 'undefined') {
        console.error('Swiper library not loaded');
        return;
    }

    // Initialize Swiper
    const swiper = new Swiper('.projectSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        autoplay: {
            delay: 6000,
            disableOnInteraction: false,
        },
        loop: true,
        effect: 'slide',
        speed: 330,
        on: {
            init: function () {
                updateBackground(this);
            },
            slideChange: function () {
                updateBackground(this);
            }
        }
    });

    // Enhanced background change function with error handling
    function updateBackground(swiper) {
        try {
            const activeSlide = swiper.slides[swiper.activeIndex];
            const backgroundUrl = activeSlide.getAttribute('data-bg');
            const backgroundOverlay = document.getElementById('backgroundOverlay');

            if (backgroundUrl && backgroundOverlay) {
                // Add changing class for smooth transition
                backgroundOverlay.classList.add('changing');

                // Change background image with smooth transition
                setTimeout(() => {
                    backgroundOverlay.style.backgroundImage = `url(${backgroundUrl})`;

                    // Remove changing class to return to normal state
                    setTimeout(() => {
                        backgroundOverlay.classList.remove('changing');
                    }, 100);
                }, 60);
            }
        } catch (error) {
            console.error('Error updating background:', error);
        }
    }
});

// Enhanced mobile performance optimizations
document.addEventListener('DOMContentLoaded', function () {
    // Detect mobile devices
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobile) {
        // Reduce animation duration for mobile
        const style = document.createElement('style');
        style.textContent = `
            .background-overlay {
                transition-duration: 0.4s !important;
            }
            .search-overlay, .menu-modal {
                transition-duration: 0.25s !important;
            }
        `;
        document.head.appendChild(style);

        // Optimize scroll listener for mobile
        let scrollTimeout;
        const originalScrollHandler = window.onscroll;

        window.addEventListener('scroll', function () {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                const navbar = document.getElementById('mainNavbar');
                if (navbar) {
                    if (window.scrollY > 100) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                }
            }, 10);
        }, { passive: true });
    }
});

// Search input functionality
document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            const query = e.target.value.toLowerCase();
            // Add your search logic here
            console.log('Searching for:', query);

            // Example: Filter visible content based on search
            if (query.length > 2) {
                // Implement search functionality
                performSearch(query);
            }
        });

        searchInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                const query = e.target.value.toLowerCase();
                console.log('Search executed:', query);
                closeSearch();
            }
        });
    }
});

// Example search function
function performSearch(query) {
    // This is a placeholder for search functionality
    // You can implement actual search logic here
    const projects = document.querySelectorAll('.project-slide');
    projects.forEach(project => {
        const content = project.textContent.toLowerCase();
        if (content.includes(query)) {
            console.log('Found match in project:', project);
        }
    });
}
// 
// Error handling for missing elements
function checkRequiredElements() {
    const requiredElements = [
        'searchOverlay',
        'searchInput',
        'mainNavbar',
        'menuToggle',
        'menuModal',
        'menuClose',
        'menuOverlay',
        'backgroundOverlay'
    ];

    const missingElements = requiredElements.filter(id => !document.getElementById(id));

    if (missingElements.length > 0) {
        console.warn('Missing required elements:', missingElements);
    }

    return missingElements.length === 0;
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM loaded, initializing components...');

    // Check if all required elements are present
    if (checkRequiredElements()) {
        console.log('All required elements found, initialization complete');
    } else {
        console.warn('Some elements are missing, some features may not work properly');
    }

    // Initialize GSAP ScrollTrigger pin effect
    initScrollPinEffect();
});

// GSAP ScrollTrigger Pin Effect
function initScrollPinEffect() {
    // Check if GSAP and ScrollTrigger are available
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('GSAP or ScrollTrigger not loaded - pin effect disabled');
        return;
    }

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    const masks = document.querySelectorAll('.mask');

    masks.forEach(mask => {
        let image = mask.querySelectorAll('.slideimg');

        let tl = gsap.timeline({
            scrollTrigger: {
                trigger: mask,
                toggleActions: "restart none none reset",

            }
        });

        tl.set(mask, { autoAlpha: 1 });

        tl.from(mask, 1.5, {
            xPercent: -100,
            ease: Power2.out
        });
        tl.from(image, 1.5, {
            xPercent: 100,
            scale: 1,
            delay: -1.5,
            ease: Power2.out
        });
    })




    // Pin the banner section while the next section scrolls over it
    ScrollTrigger.create({
        trigger: "#banner-pin",
        start: "top top",
        end: "bottom top",
        pin: true,
        pinSpacing: false,
        onUpdate: (self) => {
            // Optional: Add parallax or fade effects during pin
            const progress = self.progress;
            const bannerContent = document.querySelector('#banner-pin .heading');
            if (bannerContent) {
                gsap.to(bannerContent, {
                    opacity: 1 - progress * 0.5,
                    y: progress * -50,
                    duration: 0.1,
                    ease: "none"
                });
            }
        },
        onEnter: () => {
            console.log('Pin effect activated');
        },
        onLeave: () => {
            console.log('Pin effect completed');
        }
    });

    // Add smooth reveal animation for the pin-effect section
    ScrollTrigger.create({
        trigger: ".pin-effect",
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => {
            gsap.fromTo(".pin-effect",
                {
                    y: 50,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power2.out"
                }
            );
        }
    });


    gsap.from(".zoom-element", {
        scale: 0.5,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: ".zoom-element",
            start: "top 120%",
            end: "top 30%",
            scrub: 1
        }
    });


    // Refresh ScrollTrigger after images load
    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
    });

    // Add zoom animation for zoom-img class
    const zoomImg = document.querySelector('.zoom-img');
    if (zoomImg) {
        // Set initial scale to 10%
        gsap.set(zoomImg, { scale: 0.2, transformOrigin: "center center" });

        // Create scroll-triggered animation
        gsap.to(zoomImg, {
            scale: 1.03,
            autoAlpha: 1,
            scrollTrigger: {
                trigger: ".vision",
                start: "top 130%",
                end: "bottom 30%",
                scrub: 0.7, // Smooth scrubbing effect
                ease: "linear"
            }
        });
    }

    // Add scroll animation for core value box icons
    const coreValueIcons = document.querySelectorAll('.core-value-box .icon img');
    if (coreValueIcons.length > 0) {
        coreValueIcons.forEach((icon, index) => {
            // Set initial state
            gsap.set(icon, {
                scale: 0.5,
                opacity: 0,
                rotation: -15
            });

            // Create scroll-triggered animation
            gsap.to(icon, {
                scale: 1,
                opacity: 1,
                rotation: 0,
                duration: 1,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: icon.closest('.core-value-box'),
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            });
        });
    }

    // Add square expand animation for chair-img
    const chairImg = document.querySelector('.chair-img');
    const chairText = document.querySelector('.chair-img-txt');

    if (chairImg) {
        // Wrap the image in a container for the square effect
        const parent = chairImg.parentNode;
        const squareContainer = document.createElement('div');
        squareContainer.className = 'chair-img-square-container';
        squareContainer.style.cssText = `
            width: 100px;
            height: 100px;
            overflow: hidden;
            position: relative;
            margin: 0 auto;
            opacity: 0;
        `;

        // Move the image into the container
        parent.insertBefore(squareContainer, chairImg);
        squareContainer.appendChild(chairImg);

        // Style the image for the square animation
        chairImg.style.cssText = `
            width: 100%;
            height: 100%;
            object-fit: cover;
            position: absolute;
            top: 0;
            left: 0;
        `;

        // Set initial state for the container
        gsap.set(squareContainer, {
            width: 0,
            height: 0,
            opacity: 0
        });

        // Create the expand animation
        gsap.to(squareContainer, {
            width: "100%",
            height: "100%",
            opacity: 1,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".chair-msg",
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        });
    }

    // Animate the text content after the image expands
    if (chairText) {
        // Set initial state for text container
        gsap.set(chairText, {
            opacity: 0,
            y: 30
        });

        // Animate text container with delay to sync with image animation
        gsap.to(chairText, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            delay: 0.8,
            scrollTrigger: {
                trigger: ".chair-msg",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    }
}



document.addEventListener('DOMContentLoaded', function () {


    const mobswiper = new Swiper('.mobSwiper', {
        // Optional parameters
        slidesPerView: 1,
        spaceBetween: 2,
        loop: true,
        centeredSlides: true,
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
        },
        // Responsive breakpoints
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 0,
            },


        },



        // Effects
        speed: 600,

        // Grab cursor
        grabCursor: true,
    });


    const swiper = new Swiper('.propertySwiper', {
        // Optional parameters
        slidesPerView: 1,
        spaceBetween: 2,
        loop: true,
        centeredSlides: false,

        // Responsive breakpoints
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30,
            }
        },

        // Navigation arrows
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // Pagination
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            enabled: false,
        },

        // Effects
        speed: 600,

        // Grab cursor
        grabCursor: true,
    });

    const careerSwiper = new Swiper('.careerSwiperOne', {
        // Optional parameters
        slidesPerView: 'auto',
        spaceBetween: 0,
        loop: true,
        centeredSlides: true,

        // Responsive breakpoints
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 60,
            }
        },

        // Navigation arrows
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // Pagination
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            enabled: false,
        },

        // Effects
        speed: 600,

        // Grab cursor
        grabCursor: true,


    });

    const clubhouseSwiper = new Swiper('.clubhouseSwiper', {
        // Optional parameters
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        loop: true,
        slidesPerView: "auto",
        coverflowEffect: {
            rotate: 0,
            stretch: 0,
            depth: 150,
            modifier: 2.5,
            slideShadows: true,
        },
        autoplay: {

            delay: 35500,
            disableOnInteraction: false,
        },
        // Navigation arrows
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // Pagination
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            enabled: false,
        },

        // Effects
        speed: 600,

        // Grab cursor
        grabCursor: true,

    });

    const careerSwiperTwo = new Swiper('.careerSwiperTwo', {
        // Optional parameters
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        centeredSlides: false,

        // Responsive breakpoints
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 1,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 1,
                spaceBetween: 60,
            }
        },

        // Navigation arrows
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // Pagination
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            enabled: false,
        },

        // Effects
        speed: 600,

        // Grab cursor
        grabCursor: true,


    });



    const pressSwiper = new Swiper('.pressSwiper', {
        // Optional parameters
        slidesPerView: 1,
        spaceBetween: 2,
        loop: true,
        centeredSlides: false,

        // Responsive breakpoints
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 1.8,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 2.5,
                spaceBetween: 20,
            }
        },

        // Navigation arrows
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // Pagination
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            enabled: false,
        },

        // Effects
        speed: 600,
        effect: 'slide',

        // Add trending slide transition
        on: {
            slideChangeTransitionStart: function () {
                const slides = this.slides;
                slides.forEach(slide => {
                    slide.style.transform = 'scale(0.9)';
                    slide.style.opacity = '0.7';
                    slide.style.transition = 'all 0.3s ease';
                });
            },
            slideChangeTransitionEnd: function () {
                const activeSlide = this.slides[this.activeIndex];
                if (activeSlide) {
                    activeSlide.style.transform = 'scale(1)';
                    activeSlide.style.opacity = '1';

                    // Also enhance nearby slides for better visual hierarchy
                    const prevSlide = this.slides[this.activeIndex - 1];
                    const nextSlide = this.slides[this.activeIndex + 1];

                    if (prevSlide) {
                        prevSlide.style.transform = 'scale(0.95)';
                        prevSlide.style.opacity = '0.85';
                    }

                    if (nextSlide) {
                        nextSlide.style.transform = 'scale(0.95)';
                        nextSlide.style.opacity = '0.85';
                    }
                }
            }
        },

        // Grab cursor
        grabCursor: true,
    });

    const swiperContact = new Swiper('.indianSalesSwiper', {
        // Optional parameters
        slidesPerView: 1,
        spaceBetween: 2,
        loop: true,
        centeredSlides: false,

        // Responsive breakpoints
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30,
            }
        },

        // Navigation arrows
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // Pagination
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            enabled: false,
        },

        // Effects
        speed: 600,

        // Grab cursor
        grabCursor: true,
    });
    const swiperMap = new Swiper('.mapSwiper', {
        // Optional parameters
        slidesPerView: 1,
        spaceBetween: 2,
        loop: true,
        centeredSlides: false,

        // Responsive breakpoints
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 1,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 1,
                spaceBetween: 30,
            }
        },

        // Navigation arrows
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // Pagination
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            enabled: false,
        },

        // Effects
        speed: 600,

        // Grab cursor
        grabCursor: true,
    });
});

document.addEventListener('DOMContentLoaded', function () {
    $('#footerToggle').click(function () {
        $('.mul-ft-text').slideToggle(300, function () {
            // Check if footer is visible after toggle
            if ($('.mul-ft-text').is(':visible')) {
                $('#footerToggle').html('<img src="assets/img/icon/up-arrow.svg" alt="">');
            } else {
                $('#footerToggle').html('<img src="assets/img/icon/down-arrow.svg" alt="">');
            }
        });
    });
    // Club toggle functionality - close others when one is opened
    function closeAllClubContents() {
        $('.club-text, .club-text1, .club-text2, .club-text3').slideUp(300);
        $('#clubToggle, #clubToggle1, #clubToggle2, #clubToggle3').each(function () {
            $(this).html('<img src="assets/img/icon/down-arrow.svg" alt="">');
        });
    }

    function toggleClubContent(toggleId, contentClass) {
        const $toggle = $(toggleId);
        const $content = $(contentClass);

        if ($content.is(':visible')) {
            // Close this content
            $content.slideUp(300);
            $toggle.html('<img src="assets/img/icon/down-arrow.svg" alt="">');
        } else {
            // Close all, then open this one
            closeAllClubContents();
            $content.slideDown(300);
            $toggle.html('<img src="assets/img/icon/up-arrow.svg" alt="">');
        }
    }

    $('#clubToggle').click(function () {
        toggleClubContent('#clubToggle', '.club-text');
    });

    $('#clubToggle1').click(function () {
        toggleClubContent('#clubToggle1', '.club-text1');
    });

    $('#clubToggle2').click(function () {
        toggleClubContent('#clubToggle2', '.club-text2');
    });

    $('#clubToggle3').click(function () {
        toggleClubContent('#clubToggle3', '.club-text3');
    });

    // Hide register text by default
    $('.register-text').hide();
    $('#registerToggle').html('<img src="assets/img/icon/down-arrow.svg" alt="">');

    $('#registerToggle').click(function () {
        $('.register-text').slideToggle(300, function () {
            // Check if footer is visible after toggle
            if ($('.register-text').is(':visible')) {
                $('#registerToggle').html('<img src="assets/img/icon/up-arrow.svg" alt="">');
            } else {
                $('#registerToggle').html('<img src="assets/img/icon/down-arrow.svg" alt="">');
            }
        });
    });

    $('#aboutToggleOne').click(function () {
        $('.abtImgOne').slideToggle(300, function () {
            // Check if footer is visible after toggle
            if ($('.abtImgOne').is(':visible')) {
                $('#aboutToggleOne').html('<img src="assets/img/icon/up-arrow.svg" alt="">');
            } else {
                $('#aboutToggleOne').html('<img src="assets/img/icon/down-arrow.svg" alt="">');
            }
        });
    });

    $('#aboutToggleTwo').click(function () {
        $('.abtImgTwo').slideToggle(300, function () {
            // Check if footer is visible after toggle
            if ($('.abtImgTwo').is(':visible')) {
                $('#aboutToggleTwo').html('<img src="assets/img/icon/up-arrow.svg" alt="">');
            } else {
                $('#aboutToggleTwo').html('<img src="assets/img/icon/down-arrow.svg" alt="">');
            }
        });
    });
    // Hide by default
    $('.leadText').hide();

    $('#leaderToggle').click(function () {
        $('.leadText').slideToggle(300, function () {
            // Check if footer is visible after toggle
            if ($('.leadText').is(':hidden')) {
                // Example: change button text when hidden
                $('#leaderToggle');
            } else {
                // Example: change button text when visible
                $('#leaderToggle');
            }
        });
    });



});


// -----------whatsapp-----------------

function closeButton(event) {
    event.preventDefault();
    event.stopPropagation();

    const container = document.querySelector('.whatsapp-container');

    // Fade out animation
    container.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    container.style.transform = 'scale(0.8)';
    container.style.opacity = '0';

    setTimeout(() => {
        container.style.display = 'none';
    }, 300);
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function () {
    const container = document.querySelector('.whatsapp-container');
    container.style.display = 'none'; // Hide initially

    // Show WhatsApp button after 15 seconds
    setTimeout(() => {
        container.style.display = 'block';
        container.style.opacity = '0';
        container.style.transform = 'scale(0.8)';
        container.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

        // Trigger fade-in
        setTimeout(() => {
            container.style.opacity = '1';
            container.style.transform = 'scale(1)';
        }, 50); // Slight delay to allow transition to apply

        // Add pulse animation
        const button = document.getElementById('whatsappBtn');
        button.classList.add('pulse');

        // Remove pulse after 6 seconds
        setTimeout(() => {
            button.classList.remove('pulse');
        }, 6000);
    }, 15000); // 15 seconds delay

    // WhatsApp button click handler
    document.getElementById('whatsappBtn').addEventListener('click', function (e) {
        if (e.target.classList.contains('close-button')) {
            return;
        }

        const phoneNumber = '+91234567890'; // Replace with your phone number
        const message = encodeURIComponent('Hello! I would like to get in touch with you. Multigen - Developers');
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

        window.open(whatsappUrl, '_blank');
    });
});


document.addEventListener('DOMContentLoaded', function () {
    var btn = $('.back-to-top');
    $(window).scroll(function () {
        if ($(window).scrollTop() > 300) {
            btn.addClass('show');
        } else {
            btn.removeClass('show');
        }
    });

    btn.on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, '300');
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('mainContent');

    setTimeout(() => {
        preloader.classList.add('slide-up');

        setTimeout(() => {
            mainContent.classList.add('show');

            setTimeout(() => {
                preloader.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 800);
        }, 400);
    }, 1200);
});


// Toggle location dropdown
// Toggle location dropdown
function toggleLocationDropdown() {
    const dropdown = document.getElementById('locationDropdown');
    dropdown.classList.toggle('show');
}

// Filter locations based on search input
function filterLocations() {
    const input = document.getElementById('locationSearch');
    const dropdown = document.getElementById('locationDropdown');
    const items = dropdown.querySelectorAll('.location-item');
    const searchValue = input.value.toLowerCase();

    items.forEach(item => {
        const text = item.querySelector('span').textContent.toLowerCase();
        if (text.includes(searchValue)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });

    dropdown.classList.add('show');
}

// Select location from dropdown
function selectLocation(location) {
    document.getElementById('locationSearch').value = location;
    document.getElementById('locationDropdown').classList.remove('show');
    toggleSubtext();
}

// Toggle property type dropdown
function togglePropertyDropdown() {
    const dropdown = document.getElementById('propertyDropdown');
    dropdown.classList.toggle('show');
}

// Select property type from dropdown
function selectProperty(property) {
    document.getElementById('propertyType').value = property;
    document.getElementById('propertyDropdown').classList.remove('show');
    toggleSubtext();
}

// Toggle bedrooms dropdown
function toggleBedroomsDropdown() {
    const dropdown = document.getElementById('bedroomsDropdown');
    dropdown.classList.toggle('show');
}

// Select bedrooms from dropdown
function selectBedrooms(bedrooms) {
    document.getElementById('bedrooms').value = bedrooms;
    document.getElementById('bedroomsDropdown').classList.remove('show');
    toggleSubtext();
}

// Toggle price dropdown
function togglePriceDropdown() {
    const dropdown = document.getElementById('priceDropdown');
    dropdown.classList.toggle('show');
}

// Select price from dropdown
function selectPrice(price) {
    document.getElementById('priceRange').value = price;
    document.getElementById('priceDropdown').classList.remove('show');
    toggleSubtext();
}

// Close dropdown when clicking outside
document.addEventListener('click', function (event) {
    const dropdowns = ['locationDropdown', 'propertyDropdown', 'bedroomsDropdown', 'priceDropdown'];
    const inputs = ['locationSearch', 'propertyType', 'bedrooms', 'priceRange'];

    dropdowns.forEach((dropdownId, index) => {
        const dropdown = document.getElementById(dropdownId);
        const input = document.getElementById(inputs[index]);

        if (!input.contains(event.target) && !dropdown.contains(event.target)) {
            dropdown.classList.remove('show');
        }
    });
});

// Search properties function
function searchProperties() {
    const location = document.getElementById('locationSearch').value;
    const propertyType = document.getElementById('propertyType').value;
    const bedrooms = document.getElementById('bedrooms').value;
    const priceRange = document.getElementById('priceRange').value;

    console.log('Search Parameters:', {
        location,
        propertyType,
        bedrooms,
        priceRange
    });

    // Add your search logic here
    alert('Searching properties with the selected filters...');
}

// Close panel function
function closePanel() {
    const panel = document.getElementById('propertySearchPanel');
    panel.style.transform = 'scale(0)';
    panel.style.opacity = '0';

    setTimeout(() => {
        panel.style.display = 'none';
    }, 300);
}

// Show panel function (can be called from outside)
function showPropertySearch() {
    const panel = document.getElementById('propertySearchPanel');
    panel.style.display = 'block';
    panel.style.transform = 'scale(1)';
    panel.style.opacity = '1';
}

// jQuery toggle function for subtext and form elements padding (only first time)
let isToggled = false;
function toggleSubtext() {
    if (!isToggled) {
        $('.property-subtext').hide();
        $('.property-search .form-control, .property-search .form-select').addClass('hide-subtext');
        isToggled = true;
    }
}

// Press Release Filter Functionality
document.addEventListener('DOMContentLoaded', function () {
    // Month and Year filter variables
    let selectedMonth = null;
    let selectedYear = null;

    // Get DOM elements
    const monthDropdown = document.getElementById('monthDropdown');

    const yearDropdown = document.getElementById('yearDropdown');
    const removeFilterBtn = document.getElementById('removeFilterBtn');
    const monthMenuItems = document.querySelectorAll('#monthMenu .dropdown-item');
    const yearMenuItems = document.querySelectorAll('#yearMenu .dropdown-item');
    const cardItems = document.querySelectorAll('.card-item');
    const activeFiltersDiv = document.getElementById('activeFilters');

    // Function to update the displayed cards based on filters
    function updateCards() {
        // Show all cards initially
        cardItems.forEach(card => {
            card.style.display = 'block';
        });

        // Apply month filter if selected
        if (selectedMonth !== null && selectedMonth !== 'clear') {
            cardItems.forEach(card => {
                const cardMonth = card.getAttribute('data-month');
                if (cardMonth !== selectedMonth) {
                    card.style.display = 'none';
                }
            });
        }

        // Apply year filter if selected
        if (selectedYear !== null && selectedYear !== 'clear') {
            cardItems.forEach(card => {
                const cardYear = card.getAttribute('data-year');
                if (cardYear !== selectedYear) {
                    card.style.display = 'none';
                }
            });
        }



        // Update active filters display
        updateActiveFiltersDisplay();
    }

    // Function to update active filters display
    function updateActiveFiltersDisplay() {
        // Clear active filters display
        activeFiltersDiv.innerHTML = '';

        // Check if any filters are active
        if ((selectedMonth !== null && selectedMonth !== 'clear') ||
            (selectedYear !== null && selectedYear !== 'clear')) {

            // Show remove button
            removeFilterBtn.style.display = 'block';

            // Create active filters display
            const filterTags = [];

            if (selectedMonth !== null && selectedMonth !== 'clear') {
                const monthNames = [
                    'January', 'February', 'March', 'April', 'May', 'June',
                    'July', 'August', 'September', 'October', 'November', 'December'
                ];
                filterTags.push(`Month: ${monthNames[selectedMonth - 1]}`);
            }

            if (selectedYear !== null && selectedYear !== 'clear') {
                filterTags.push(`Year: ${selectedYear}`);
            }

            // Add filter tags to display
            filterTags.forEach(tag => {
                const tagElement = document.createElement('span');
                tagElement.className = 'badge bg-primary me-2';
                tagElement.textContent = tag;
                activeFiltersDiv.appendChild(tagElement);
            });
        } else {
            // Hide remove button if no filters are active
            removeFilterBtn.style.display = 'none';
        }
    }

    // Add event listeners to month dropdown items
    monthMenuItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const monthValue = this.getAttribute('data-month');

            if (monthValue === 'clear') {
                selectedMonth = null;
                monthDropdown.textContent = 'Month';
            } else {
                selectedMonth = monthValue;
                monthDropdown.textContent = this.textContent;
            }

            updateCards();
        });
    });

    // Add event listeners to year dropdown items
    yearMenuItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const yearValue = this.getAttribute('data-year');

            if (yearValue === 'clear') {
                selectedYear = null;
                yearDropdown.textContent = 'Year';
            } else {
                selectedYear = yearValue;
                yearDropdown.textContent = this.textContent;
            }

            updateCards();
        });
    });

    // Add event listener to remove filter button
    if (removeFilterBtn) {
        removeFilterBtn.addEventListener('click', function () {
            // Reset filters
            selectedMonth = null;
            selectedYear = null;

            // Reset dropdown button texts
            monthDropdown.textContent = 'Month';
            yearDropdown.textContent = 'Year';

            // Hide remove button
            removeFilterBtn.style.display = 'none';

            // Show all cards
            cardItems.forEach(card => {
                card.style.display = 'block';
            });

            // Clear active filters display
            activeFiltersDiv.innerHTML = '';
        });
    }

    // Add click event to dropdown buttons to make them behave like inputs
    if (monthDropdown) {
        monthDropdown.addEventListener('click', function () {
            // Toggle the dropdown menu
            const dropdownMenu = document.getElementById('monthMenu');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            dropdownMenu.classList.toggle('show', !isExpanded);
        });
    }

    if (yearDropdown) {
        yearDropdown.addEventListener('click', function () {
            // Toggle the dropdown menu
            const dropdownMenu = document.getElementById('yearMenu');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            dropdownMenu.classList.toggle('show', !isExpanded);
        });
    }

    // Close dropdowns when clicking outside
    document.addEventListener('click', function (e) {
        if (monthDropdown && !monthDropdown.contains(e.target)) {
            const monthMenu = document.getElementById('monthMenu');
            if (monthMenu && monthMenu.classList.contains('show')) {
                monthMenu.classList.remove('show');
                monthDropdown.setAttribute('aria-expanded', 'false');
            }
        }

        if (yearDropdown && !yearDropdown.contains(e.target)) {
            const yearMenu = document.getElementById('yearMenu');
            if (yearMenu && yearMenu.classList.contains('show')) {
                yearMenu.classList.remove('show');
                yearDropdown.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// Location search field focus handling for transparent background and white icon
document.addEventListener('DOMContentLoaded', function () {
    const locationSearch = document.getElementById('locationSearch');
    if (locationSearch) {
        // Focus event - make background transparent and icon white
        locationSearch.addEventListener('focus', function () {
            this.style.background = 'transparent';
            this.style.boxShadow = 'none';
            this.style.outline = 'none';

            // Make the property-subicon white
            const parentDiv = this.closest('.position-relative');
            const subicon = parentDiv.querySelector('.property-subicon');
            const subiconI = parentDiv.querySelector('.property-subicon i');
            if (subicon) {
                subicon.style.color = 'white';
            }
            if (subiconI) {
                subiconI.style.color = 'white';
            }
        });

        // Click event - ensure icon stays white on click
        locationSearch.addEventListener('click', function () {
            this.style.background = 'transparent';

            // Make the property-subicon white
            const parentDiv = this.closest('.position-relative');
            const subicon = parentDiv.querySelector('.property-subicon');
            const subiconI = parentDiv.querySelector('.property-subicon i');
            if (subicon) {
                subicon.style.color = 'white';
            }
            if (subiconI) {
                subiconI.style.color = 'white';
            }
        });

        // Blur event - restore original background if needed
        locationSearch.addEventListener('blur', function () {
            // Keep transparent background even after blur
            this.style.background = 'transparent';

            // Keep icon white even after blur
            const parentDiv = this.closest('.position-relative');
            const subicon = parentDiv.querySelector('.property-subicon');
            const subiconI = parentDiv.querySelector('.property-subicon i');
            if (subicon) {
                subicon.style.color = 'white';
            }
            if (subiconI) {
                subiconI.style.color = 'white';
            }
        });

        // Input event - ensure placeholder color stays and icon remains white
        locationSearch.addEventListener('input', function () {
            this.style.background = 'transparent';

            // Keep icon white during input
            const parentDiv = this.closest('.position-relative');
            const subicon = parentDiv.querySelector('.property-subicon');
            const subiconI = parentDiv.querySelector('.property-subicon i');
            if (subicon) {
                subicon.style.color = 'white';
            }
            if (subiconI) {
                subiconI.style.color = 'white';
            }
        });
    }
});


const smoother = ScrollSmoother.create({
    content: "#scrollsmoother-container",
    smooth: 3,
    normalizeScroll: true,
    ignoreMobileResize: true,
    effects: true,
    //preventDefault: true,
    //ease: 'power4.out',
    //smoothTouch: 0.1, 
});

smoother.effects("img", { speed: "auto" });

// Handle h-img input to hide/show targetImage
document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM loaded, initializing h-img functionality');

    // Handle re.html specific elements
    const searchInputRe = document.getElementById('searchInput');
    const searchIconRe = document.getElementById('searchIcon');

    if (searchInputRe && searchIconRe) {
        console.log('Found re.html search input and icon');

        // Hide search icon when typing in the input field
        searchInputRe.addEventListener('input', function () {
            console.log('Input event triggered on re.html');
            if (this.value.length > 0) {
                searchIconRe.style.display = 'none';
                console.log('Hiding searchIcon due to input');
            } else {
                searchIconRe.style.display = '';
                console.log('Showing searchIcon due to empty input');
            }
        });

        // Hide search icon when clicking on the input field
        searchInputRe.addEventListener('click', function () {
            console.log('Click event triggered on re.html');
            searchIconRe.style.display = 'none';
            console.log('Hiding searchIcon due to click');
        });

        // Show search icon when input is empty and user clicks away
        searchInputRe.addEventListener('blur', function () {
            console.log('Blur event triggered on re.html');
            if (this.value.length === 0) {
                searchIconRe.style.display = '';
                console.log('Showing searchIcon due to blur with empty input');
            }
        });
    }

    // Handle press-release.html specific elements
    const searchInputPress = document.getElementById('searchInput');
    const searchIconPress = document.getElementById('targetImage');

    // Only initialize if we're on press-release.html (where targetImage exists)
    if (searchInputPress && searchIconPress && window.location.pathname.includes('press-release')) {
        console.log('Found press-release.html search input and icon');

        // Hide search icon when typing in the input field
        searchInputPress.addEventListener('input', function () {
            console.log('Input event triggered on press-release.html');
            if (this.value.length > 0) {
                searchIconPress.style.display = 'none';
                console.log('Hiding targetImage due to input');
            } else {
                searchIconPress.style.display = '';
                console.log('Showing targetImage due to empty input');
            }
        });

        // Hide search icon when clicking on the input field
        searchInputPress.addEventListener('click', function () {
            console.log('Click event triggered on press-release.html');
            searchIconPress.style.display = 'none';
            console.log('Hiding targetImage due to click');
        });

        // Show search icon when input is empty and user clicks away
        searchInputPress.addEventListener('blur', function () {
            console.log('Blur event triggered on press-release.html');
            if (this.value.length === 0) {
                searchIconPress.style.display = '';
                console.log('Showing targetImage due to blur with empty input');
            }
        });
    }

    // Handle any other h-img elements with a more general approach
    const allHImgElements = document.querySelectorAll('.h-img');
    allHImgElements.forEach(function (input) {
        // Skip if already handled above
        if (input === searchInputRe || input === searchInputPress) {
            return;
        }

        // For other h-img elements, try to find a sibling search icon
        const searchBox = input.closest('.search-box');
        if (searchBox) {
            const searchIcon = searchBox.querySelector('img'); // Get the first img in the search box
            if (searchIcon) {
                console.log('Found general h-img element and associated icon');

                input.addEventListener('input', function () {
                    if (this.value.length > 0) {
                        searchIcon.style.display = 'none';
                    } else {
                        searchIcon.style.display = '';
                    }
                });

                input.addEventListener('click', function () {
                    searchIcon.style.display = 'none';
                });

                input.addEventListener('blur', function () {
                    if (this.value.length === 0) {
                        searchIcon.style.display = '';
                    }
                });
            }
        }
    });
});

// Simple solution for h-img functionality
document.addEventListener('DOMContentLoaded', function () {
    // Target the specific input field in re.html
    const searchInput = document.getElementById('searchInput');
    const searchIcon = document.getElementById('searchIcon');

    if (searchInput && searchIcon) {
        // Hide icon on click
        searchInput.addEventListener('click', function () {
            searchIcon.style.display = 'none';
        });

        // Hide icon when typing
        searchInput.addEventListener('input', function () {
            if (this.value.length > 0) {
                searchIcon.style.display = 'none';
            } else {
                searchIcon.style.display = '';
            }
        });

        // Show icon when clicking away and input is empty
        searchInput.addEventListener('blur', function () {
            if (this.value.length === 0) {
                searchIcon.style.display = '';
            }
        });
    }






});


// ------openVideo-------

// Function to open the video modal with a specific video URL
function openVideoModal2(videoUrl) {
    console.log('Opening video modal with URL:', videoUrl);
    const modal = document.getElementById('videoModal2');
    if (!modal) {
        console.error('Video modal not found');
        return;
    }
    modal.style.display = 'block';
    console.log('Modal display style set to block');

    // Ensure the video starts playing when the modal opens
    const iframe = modal.querySelector('iframe');
    if (!iframe) {
        console.error('Iframe not found in modal');
        return;
    }
    // Add autoplay parameter correctly whether URL already has parameters or not
    const separator = videoUrl.includes('?') ? '&' : '?';
    const videoSrc = videoUrl + separator + 'autoplay=1';
    console.log('Video source URL:', videoSrc);
    // Small delay to ensure the display is set before loading the video
    setTimeout(() => {
        iframe.src = videoSrc;
        console.log('Iframe source set');
    }, 100);
}

// Function to close the video modal
function closeVideoModal2() {
    console.log('Closing video modal');
    const modal = document.getElementById('videoModal2');
    if (!modal) {
        console.error('Video modal not found');
        return;
    }
    modal.style.display = 'none';

    // Stop the video when closing the modal
    const iframe = modal.querySelector('iframe');
    if (iframe) {
        iframe.src = '';
    }
    console.log('Video stopped');
}

// Set up event listeners for modal interactions
const closeBtn = document.querySelector('#videoModal2 .modal-close');
if (closeBtn) {
    closeBtn.addEventListener('click', closeVideoModal2);
}

// Close modal when clicking outside the video content
const modal = document.getElementById('videoModal2');
if (modal) {
    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            closeVideoModal2();
        }
    });
}

// Close modal when pressing the escape key
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('videoModal2');
        if (modal && modal.style.display === 'block') {
            closeVideoModal2();
        }
    }
});



// Function called when the user clicks the <button>
function openFileManager() {
    // Programmatically trigger the click event of the hidden input field
    document.getElementById('fileInput').click();
}

// Function called when a file is selected in the file manager
function handleResumeUpload(files) {
    const fileNameDisplay = document.getElementById('fileNameDisplay');
    const uploadButton = document.getElementById('customUploadButton');

    if (files.length > 0) {
        fileNameDisplay.textContent = 'Selected: ' + files.name;
        uploadButton.textContent = 'Change File';
    } else {
        fileNameDisplay.textContent = 'No file selected';
        uploadButton.textContent = 'Upload Resume';
    }
}

// ===== CAREER APPLICATION MODAL FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function () {
    // File upload display
    const resumeUpload = document.getElementById('resumeUpload');
    const fileName = document.getElementById('fileName');
    const applicationForm = document.getElementById('applicationForm');

    // Only add event listeners if elements exist
    if (resumeUpload && fileName) {
        resumeUpload.addEventListener('change', function (e) {
            const selectedFileName = e.target.files[0]?.name || '';
            fileName.textContent = selectedFileName ? `Selected: ${selectedFileName}` : '';
        });
    }

    // Form submission
    if (applicationForm) {
        applicationForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const emailAddress = document.getElementById('emailAddress');
            const yearsExperience = document.getElementById('yearsExperience');
            const countryCode = document.getElementById('countryCode');
            const contactNumber = document.getElementById('contactNumber');
            const resumeUpload = document.getElementById('resumeUpload');

            // Check if all required elements exist
            if (!emailAddress || !yearsExperience || !contactNumber || !resumeUpload) {
                console.error('Required form elements not found');
                return;
            }

            const email = emailAddress.value;
            const experience = yearsExperience.value;
            const country = countryCode ? countryCode.value : '+91';
            const contact = contactNumber.value;
            const resume = resumeUpload.files[0];

            // Basic validation
            if (!email || !experience || !contact || !resume) {
                alert('Please fill all fields and upload your resume');
                return;
            }

            // Here you would typically send the data to your server
            console.log('Form submitted:', {
                email,
                experience,
                phone: country + contact,
                resume: resume.name
            });

            // Close application modal
            const applyModalElement = document.getElementById('applyModal');
            if (applyModalElement && typeof bootstrap !== 'undefined') {
                const applyModal = bootstrap.Modal.getInstance(applyModalElement);
                if (applyModal) {
                    applyModal.hide();
                }
            }

            // Show success modal after a brief delay
            setTimeout(() => {
                const successModalElement = document.getElementById('successModal');
                if (successModalElement && typeof bootstrap !== 'undefined') {
                    const successModal = new bootstrap.Modal(successModalElement);
                    successModal.show();
                }
            }, 300);

            // Reset form
            this.reset();
            if (fileName) {
                fileName.textContent = '';
            }
        });
    }
});
// ===== END CAREER APPLICATION MODAL FUNCTIONALITY =====