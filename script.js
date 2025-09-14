console.log("My Netflix!");

// --- Basic Trending Slider Functionality ---
const trendingSlider = document.querySelector('.trending-slider');
let scrollPosition = 0;
const scrollAmount = 300; // Adjust as needed
const scrollIntervalTime = 3000; // Time between auto-scroll in milliseconds
let autoScrollInterval;

function scrollLeft() {
    if (trendingSlider) {
        trendingSlider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
}

function scrollRight() {
    if (trendingSlider) {
        trendingSlider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

function startAutoScroll() {
    if (trendingSlider) {
        autoScrollInterval = setInterval(scrollRight, scrollIntervalTime);
    }
}

function stopAutoScroll() {
    clearInterval(autoScrollInterval);
}

// Basic auto-scroll on load (you might want to refine this)
window.addEventListener('load', startAutoScroll);

// Stop auto-scroll on hover, resume on mouse leave
if (trendingSlider) {
    trendingSlider.addEventListener('mouseenter', stopAutoScroll);
    trendingSlider.addEventListener('mouseleave', startAutoScroll);
}

// --- Basic "More Reasons" Animation ---
const reasonItems = document.querySelectorAll('.reason-item');

reasonItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'scale(1.05)';
        item.style.transition = 'transform 0.3s ease-in-out';
        item.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)';
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'scale(1)';
        item.style.transition = 'transform 0.3s ease-in-out';
        item.style.boxShadow = 'none';
    });
});

// --- Placeholder for Dynamic Data Fetching (Illustrative) ---
async function fetchTrendingMovies() {
    try {
        // In a real application, you would fetch data from an API endpoint here
        // const response = await fetch('/api/trending');
        // const data = await response.json();

        // Simulate fetching data
        const simulatedData = [
            { title: "Deva", image: "assests/img/deva bg lap.webp", rank: 1 },
            { title: "Dragon", image: "assests/img/drg-bg.webp", rank: 2 },
            { title: "Khakee", image: "assests/img/khakee web.webp", rank: 3 },
            { title: "Dabba Cartel", image: "assests/img/police bg.webp", rank: 4 },
            { title: "Pushpa 2", image: "assests/img/pushpa-2 bg.webp", rank: 5 },
            { title: "Squid game 2", image: "assests/img/squid game bg.webp", rank: 6 },
            { title: "Repeat", image: "assests/img/deva bg lap.webp", rank: 7 },
            // ... more items
        ];

        const trendingSlider = document.querySelector('.trending-slider');
        if (trendingSlider) {
            trendingSlider.innerHTML = ''; // Clear existing content
            simulatedData.forEach(movie => {
                const item = document.createElement('div');
                item.classList.add('trending-item');
                item.innerHTML = `
                    <img src="${movie.image}" alt="${movie.title}">
                    <div class="rank">${movie.rank}</div>
                `;
                trendingSlider.appendChild(item);
            });

            // Restart auto-scroll after data is loaded (optional)
            stopAutoScroll();
            startAutoScroll();
        }

    } catch (error) {
        console.error("Error fetching trending movies:", error);
        // Handle error (e.g., display a message to the user)
    }
}

// Call the fetch function when the page loads (or at an appropriate time)
window.addEventListener('load', fetchTrendingMovies);

// --- More Advanced Animations (Illustrative - Requires CSS and potentially libraries) ---
const heroContent = document.querySelector('.hero-content');
const mainHeader = document.querySelector('.main-header');

// Fade in hero content on load
if (heroContent) {
    heroContent.style.opacity = 0;
    setTimeout(() => {
        heroContent.style.opacity = 1;
        heroContent.style.transition = 'opacity 1s ease-in-out';
    }, 500);
}

// Slide down header on load (subtle effect)
if (mainHeader) {
    mainHeader.style.transform = 'translateY(-50px)';
    mainHeader.style.opacity = 0;
    setTimeout(() => {
        mainHeader.style.transform = 'translateY(0)';
        mainHeader.style.opacity = 1;
        mainHeader.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
    }, 800);
}

// --- "Show More" Functionality (Placeholder - Needs more HTML if implemented) ---
// const showMoreButton = document.querySelector('.show-more-button');
// const hiddenReasons = document.querySelectorAll('.reason-item.hidden'); // Example class

// if (showMoreButton) {
//     showMoreButton.addEventListener('click', () => {
//         hiddenReasons.forEach(reason => {
//             reason.classList.remove('hidden');
//             reason.style.display = 'block'; // Or the appropriate display style
//         });
//         showMoreButton.style.display = 'none'; // Hide the button
//     });
// }

// --- Further Enhancements ---
// - Implement smooth scrolling for navigation links (if you add them)
// - Add more interactive elements and animations on hover/click
// - Use a JavaScript animation library (like GreenSock - GSAP or Anime.js) for more complex and performant animations.
// - Implement responsive design using JavaScript to adjust animations and layouts for different screen sizes.