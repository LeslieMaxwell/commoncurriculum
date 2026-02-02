// Time Travelers - Main Application Logic

document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('inventions-grid');
    const featured = document.getElementById('featured-invention');
    const surpriseBtn = document.getElementById('surprise-btn');
    const closeBtn = document.getElementById('close-featured');
    const categoryBtns = document.querySelectorAll('.category-btn');

    let currentCategory = 'all';

    // Generate mind-blown rating display
    function getMindBlownEmoji(rating) {
        const emojis = {
            1: '🤔',
            2: '😮',
            3: '😲',
            4: '🤯',
            5: '🤯🤯'
        };
        return emojis[rating] || '🤔';
    }

    // Create a card for an invention
    function createCard(invention) {
        const card = document.createElement('div');
        card.className = 'invention-card';
        card.dataset.category = invention.category;
        card.dataset.id = invention.id;

        card.innerHTML = `
            <span class="emoji">${invention.emoji}</span>
            <h3>${invention.name}</h3>
            <p class="year">Invented: ${invention.year}</p>
            <p class="preview">${invention.preview}</p>
            <p class="click-hint">Click to learn more!</p>
        `;

        card.addEventListener('click', () => showFeatured(invention));
        return card;
    }

    // Render all cards
    function renderCards(category = 'all') {
        grid.innerHTML = '';

        const filtered = category === 'all'
            ? inventions
            : inventions.filter(inv => inv.category === category);

        filtered.forEach(invention => {
            grid.appendChild(createCard(invention));
        });

        // Add entrance animation
        const cards = grid.querySelectorAll('.invention-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'all 0.4s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }

    // Show featured invention modal
    function showFeatured(invention) {
        document.getElementById('mind-blown-rating').textContent = getMindBlownEmoji(invention.mindBlown);
        document.getElementById('featured-title').textContent = `${invention.emoji} ${invention.name}`;
        document.getElementById('featured-year').textContent = `Invented: ${invention.year}`;
        document.getElementById('featured-before').textContent = invention.before;

        const factsList = document.getElementById('featured-facts');
        factsList.innerHTML = '';
        invention.funFacts.forEach(fact => {
            const li = document.createElement('li');
            li.textContent = fact;
            factsList.appendChild(li);
        });

        document.getElementById('featured-think').textContent = invention.thinkAbout;

        featured.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    // Close featured modal
    function closeFeatured() {
        featured.classList.add('hidden');
        document.body.style.overflow = '';
    }

    // Surprise me - random invention
    function surpriseMe() {
        const randomIndex = Math.floor(Math.random() * inventions.length);
        showFeatured(inventions[randomIndex]);

        // Add fun animation to button
        surpriseBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            surpriseBtn.style.transform = 'scale(1)';
        }, 100);
    }

    // Filter by category
    function filterCategory(category) {
        currentCategory = category;

        // Update active button
        categoryBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });

        renderCards(category);
    }

    // Event listeners
    surpriseBtn.addEventListener('click', surpriseMe);
    closeBtn.addEventListener('click', closeFeatured);

    featured.addEventListener('click', (e) => {
        if (e.target === featured) {
            closeFeatured();
        }
    });

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => filterCategory(btn.dataset.category));
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeFeatured();
        }
    });

    // Initial render
    renderCards();

    // Fun console message for curious kids!
    console.log('%c🕰️ Welcome, Time Traveler! 🕰️', 'font-size: 20px; color: #6c5ce7;');
    console.log('%cDid you know? This very console you\'re looking at didn\'t exist before computers were invented in the 1940s!', 'font-size: 14px; color: #00cec9;');
});
