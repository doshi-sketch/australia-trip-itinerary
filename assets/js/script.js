// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Smooth Scrolling Function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const offsetTop = element.offsetTop - 80; // Account for fixed header
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Enhanced smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Itinerary Filter Functionality
const filterBtns = document.querySelectorAll('.filter-btn');
const itineraryItems = document.querySelectorAll('.itinerary-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        // Add filtering animation
        itineraryItems.forEach(item => {
            item.classList.add('filtering');
        });
        
        // Filter items after short delay for animation
        setTimeout(() => {
            itineraryItems.forEach(item => {
                const city = item.getAttribute('data-city');
                
                if (filter === 'all' || city === filter) {
                    item.style.display = 'flex';
                    item.classList.remove('filtering');
                    item.classList.add('fade-in');
                } else {
                    item.style.display = 'none';
                    item.classList.remove('filtering', 'fade-in');
                }
            });
        }, 150);
    });
});

// Additional itinerary data for "Load More" functionality
const additionalDays = [
    {
        day: 6,
        city: 'melbourne',
        title: 'Great Ocean Road Day Trip',
        activities: [
            { icon: 'fas fa-car', text: 'Early morning departure for Great Ocean Road' },
            { icon: 'fas fa-binoculars', text: 'Stop at Twelve Apostles lookout' },
            { icon: 'fas fa-tree', text: 'Explore Otway Rainforest' },
            { icon: 'fas fa-moon', text: 'Return to Melbourne for evening' }
        ]
    },
    {
        day: 7,
        city: 'cairns',
        title: 'Travel to Cairns',
        activities: [
            { icon: 'fas fa-plane', text: 'Morning flight to Cairns' },
            { icon: 'fas fa-hotel', text: 'Check into tropical resort' },
            { icon: 'fas fa-swimming-pool', text: 'Relax by the lagoon' },
            { icon: 'fas fa-fish', text: 'Visit Cairns Aquarium' }
        ]
    },
    {
        day: 8,
        city: 'cairns',
        title: 'Great Barrier Reef Adventure',
        activities: [
            { icon: 'fas fa-ship', text: 'Full day reef tour by catamaran' },
            { icon: 'fas fa-mask', text: 'Snorkeling at multiple reef sites' },
            { icon: 'fas fa-camera', text: 'Underwater photography session' },
            { icon: 'fas fa-utensils', text: 'Lunch on the boat' }
        ]
    },
    {
        day: 9,
        city: 'cairns',
        title: 'Daintree Rainforest',
        activities: [
            { icon: 'fas fa-leaf', text: 'Guided tour of Daintree National Park' },
            { icon: 'fas fa-water', text: 'Cape Tribulation beach visit' },
            { icon: 'fas fa-eye', text: 'Wildlife spotting tour' },
            { icon: 'fas fa-bed', text: 'Overnight in rainforest lodge' }
        ]
    },
    {
        day: 10,
        city: 'uluru',
        title: 'Journey to Uluru',
        activities: [
            { icon: 'fas fa-plane', text: 'Flight from Cairns to Ayers Rock Airport' },
            { icon: 'fas fa-hotel', text: 'Check into desert resort' },
            { icon: 'fas fa-sun', text: 'Uluru sunset viewing with drinks' },
            { icon: 'fas fa-utensils', text: 'Dinner under the stars' }
        ]
    },
    {
        day: 11,
        city: 'uluru',
        title: 'Uluru Cultural Experience',
        activities: [
            { icon: 'fas fa-sun', text: 'Sunrise walk around Uluru base' },
            { icon: 'fas fa-users', text: 'Aboriginal cultural center visit' },
            { icon: 'fas fa-mountain', text: 'Kata Tjuta (Olgas) exploration' },
            { icon: 'fas fa-paint-brush', text: 'Traditional art workshop' }
        ]
    },
    {
        day: 12,
        city: 'sydney',
        title: 'Return to Sydney',
        activities: [
            { icon: 'fas fa-plane', text: 'Flight back to Sydney' },
            { icon: 'fas fa-shopping-bag', text: 'Shopping at Pitt Street Mall' },
            { icon: 'fas fa-ship', text: 'Sunset harbour cruise' },
            { icon: 'fas fa-wine-glass', text: 'Farewell dinner in The Rocks' }
        ]
    },
    {
        day: 13,
        city: 'sydney',
        title: 'Blue Mountains Excursion',
        activities: [
            { icon: 'fas fa-train', text: 'Scenic train ride to Blue Mountains' },
            { icon: 'fas fa-eye', text: 'Three Sisters rock formation' },
            { icon: 'fas fa-cable-car', text: 'Scenic railway and skyway' },
            { icon: 'fas fa-leaf', text: 'Bushwalking in Jamison Valley' }
        ]
    },
    {
        day: 14,
        city: 'sydney',
        title: 'Departure Day',
        activities: [
            { icon: 'fas fa-coffee', text: 'Final Australian coffee' },
            { icon: 'fas fa-gift', text: 'Last-minute souvenir shopping' },
            { icon: 'fas fa-suitcase', text: 'Pack and check out of hotel' },
            { icon: 'fas fa-plane-departure', text: 'Departure from Sydney Airport' }
        ]
    }
];

// Load More Days Functionality
let currentLoadedDays = 5; // Initially showing 5 days
const loadMoreBtn = document.querySelector('.load-more-btn');
const itineraryTimeline = document.querySelector('.itinerary-timeline');

function loadMoreDays() {
    const daysToShow = 3; // Load 3 more days at a time
    const endIndex = Math.min(currentLoadedDays + daysToShow, additionalDays.length);
    
    for (let i = currentLoadedDays; i < endIndex; i++) {
        const dayData = additionalDays[i - 5]; // Adjust index for additionalDays array
        if (dayData) {
            const itineraryItem = createItineraryItem(dayData);
            itineraryTimeline.appendChild(itineraryItem);
        }
    }
    
    currentLoadedDays = endIndex + 5; // Add 5 for the initially loaded days
    
    // Hide button if all days are loaded
    if (currentLoadedDays >= additionalDays.length + 5) {
        loadMoreBtn.style.display = 'none';
    }
    
    // Update the filter functionality for new items
    updateFilterItems();
}

function createItineraryItem(dayData) {
    const item = document.createElement('div');
    item.className = 'itinerary-item fade-in';
    item.setAttribute('data-city', dayData.city);
    
    const activitiesHTML = dayData.activities.map(activity => 
        `<li><i class="${activity.icon}"></i> ${activity.text}</li>`
    ).join('');
    
    item.innerHTML = `
        <div class="day-number">Day ${dayData.day}</div>
        <div class="itinerary-content">
            <h3>${dayData.title}</h3>
            <ul>
                ${activitiesHTML}
            </ul>
        </div>
    `;
    
    return item;
}

function updateFilterItems() {
    // Update the itineraryItems NodeList to include new items
    const allItems = document.querySelectorAll('.itinerary-item');
    
    // Re-apply current filter
    const activeFilter = document.querySelector('.filter-btn.active');
    if (activeFilter) {
        const filter = activeFilter.getAttribute('data-filter');
        
        allItems.forEach(item => {
            const city = item.getAttribute('data-city');
            if (filter === 'all' || city === filter) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }
}

// Intersection Observer for Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.destination-card, .tip-card, .itinerary-item');
    elementsToAnimate.forEach(el => observer.observe(el));
});

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll-to-top button functionality
window.addEventListener('scroll', () => {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    }
});

// Add dynamic stats counter (example functionality)
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const count = +counter.innerText;
        const increment = target / 200;
        
        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(animateCounters, 1);
        } else {
            counter.innerText = target;
        }
    });
}

// Weather widget functionality (placeholder)
function updateWeatherInfo() {
    // This would typically connect to a weather API
    const weatherElements = document.querySelectorAll('.weather-info');
    weatherElements.forEach(element => {
        // Placeholder weather data
        element.innerHTML = `
            <i class="fas fa-sun"></i>
            <span>25°C Sunny</span>
        `;
    });
}

// Search functionality for destinations (if search input exists)
function searchDestinations() {
    const searchInput = document.getElementById('destination-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const destinationCards = document.querySelectorAll('.destination-card');
            
            destinationCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.classList.add('fade-in');
                } else {
                    card.style.display = 'none';
                    card.classList.remove('fade-in');
                }
            });
        });
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize search functionality
    searchDestinations();
    
    // Initialize weather updates
    updateWeatherInfo();
    
    // Add loading states to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.classList.contains('loading')) {
                this.classList.add('loading');
                setTimeout(() => {
                    this.classList.remove('loading');
                }, 1000);
            }
        });
    });
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('.destination-card, .tip-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    const scrollTop = window.pageYOffset;
    const navbar = document.querySelector('.navbar');
    
    // Add/remove navbar background on scroll
    if (navbar) {
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(102, 126, 234, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.backdropFilter = 'none';
        }
    }
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// Export functions for global access
window.scrollToSection = scrollToSection;
window.loadMoreDays = loadMoreDays;
window.scrollToTop = scrollToTop;