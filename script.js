document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('accommodation-grid');
    const countNum = document.getElementById('count-num');
    const searchInput = document.getElementById('search-input');
    const priceFilter = document.getElementById('price-filter');
    const distanceFilter = document.getElementById('distance-filter');
    const ratingFilter = document.getElementById('rating-filter');
    const sortSelect = document.getElementById('sort-select');

    function renderCards(data) {
        grid.innerHTML = '';
        if (data.length === 0) {
            grid.innerHTML = '<div class="no-results">No properties match your refined criteria.</div>';
            countNum.textContent = '0';
            return;
        }

        countNum.textContent = data.length;

        data.forEach((item, index) => {
            const card = document.createElement('article');
            card.className = 'card';
            card.style.animationDelay = `${index * 0.05}s`;

            // Parse images string if it's a string representation of a list
            let imageList = [];
            try {
                if (typeof item.images === 'string') {
                    // Replace single quotes with double quotes for valid JSON if needed, 
                    // but these look like Python-style lists.
                    const formattedImages = item.images.replace(/'/g, '"');
                    imageList = JSON.parse(formattedImages);
                } else if (Array.isArray(item.images)) {
                    imageList = item.images;
                }
            } catch (e) {
                imageList = [item.image_url];
            }

            if (!imageList.length) imageList = [item.image_url];

            // Handle rating stars
            let starsHtml = '';
            for (let i = 0; i < 5; i++) {
                starsHtml += `<span class="star">${i < Math.floor(item.Stars_Clean || 0) ? '★' : '☆'}</span>`;
            }

            card.innerHTML = `
                <div class="card-image-wrapper">
                    <div class="image-carousel" id="carousel-${index}">
                        ${imageList.map((img, i) => `
                            <img src="${img}" 
                                 alt="${item.name} view ${i + 1}" 
                                 class="card-image ${i === 0 ? 'active' : ''}" 
                                 onerror="this.src='https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'">
                        `).join('')}
                    </div>
                    <div class="card-badge">${item.Source}</div>
                    ${imageList.length > 1 ? `
                        <div class="carousel-nav">
                            <button class="nav-btn prev" onclick="changeImage(${index}, -1)">❮</button>
                            <button class="nav-btn next" onclick="changeImage(${index}, 1)">❯</button>
                        </div>
                        <div class="carousel-dots">
                            ${imageList.map((_, i) => `<span class="dot ${i === 0 ? 'active' : ''}" onclick="setImage(${index}, ${i})"></span>`).join('')}
                        </div>
                    ` : ''}
                </div>
                <div class="card-content">
                    <h3 class="card-name" title="${item.name}">${item.name}</h3>
                    <div class="card-meta">
                        <div class="rating">${starsHtml} <span>(${item.Rating_Clean || 'N/A'})</span></div>
                        <div class="distance">${item.Distance_KM} km from center</div>
                    </div>
                    <div class="card-price">$${item.Price_Clean}<span> / night</span></div>
                    <div class="card-footer">
                        <a href="#" class="btn btn-primary">Book Now</a>
                        <a href="#" class="btn btn-outline" onclick="alert('Address: ${item.address.replace(/'/g, "\\'")}'); return false;">Details</a>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Global carousel functions
    window.changeImage = (cardIndex, direction) => {
        const carousel = document.getElementById(`carousel-${cardIndex}`);
        const images = carousel.querySelectorAll('.card-image');
        const dots = carousel.parentElement.querySelectorAll('.dot');
        let activeIdx = Array.from(images).findIndex(img => img.classList.contains('active'));

        images[activeIdx].classList.remove('active');
        dots[activeIdx].classList.remove('active');

        activeIdx = (activeIdx + direction + images.length) % images.length;

        images[activeIdx].classList.add('active');
        dots[activeIdx].classList.add('active');
    };

    window.setImage = (cardIndex, targetIdx) => {
        const carousel = document.getElementById(`carousel-${cardIndex}`);
        const images = carousel.querySelectorAll('.card-image');
        const dots = carousel.parentElement.querySelectorAll('.dot');

        images.forEach(img => img.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        images[targetIdx].classList.add('active');
        dots[targetIdx].classList.add('active');
    };

    function filterAndSort() {
        const query = searchInput.value.toLowerCase();
        const maxPrice = parseFloat(priceFilter.value) || Infinity;
        const maxDist = parseFloat(distanceFilter.value) || Infinity;
        const minRating = parseFloat(ratingFilter.value) || 0;
        const sortBy = sortSelect.value;

        let filtered = ACCOMMODATIONS.filter(item => {
            const matchesQuery = item.name.toLowerCase().includes(query) ||
                item.address.toLowerCase().includes(query);
            const matchesPrice = (item.Price_Clean || 0) <= maxPrice;
            const matchesDist = (item.Distance_KM || 0) <= maxDist;
            const matchesRating = (item.Rating_Clean || 0) >= minRating;

            return matchesQuery && matchesPrice && matchesDist && matchesRating;
        });

        // Sorting
        if (sortBy === 'price-asc') {
            filtered.sort((a, b) => (a.Price_Clean || 0) - (b.Price_Clean || 0));
        } else if (sortBy === 'price-desc') {
            filtered.sort((a, b) => (b.Price_Clean || 0) - (a.Price_Clean || 0));
        } else if (sortBy === 'rating-desc') {
            filtered.sort((a, b) => (b.Rating_Clean || 0) - (a.Rating_Clean || 0));
        }

        renderCards(filtered);
    }

    // Event Listeners
    [searchInput, priceFilter, distanceFilter, ratingFilter, sortSelect].forEach(el => {
        el.addEventListener('input', filterAndSort);
        if (el.tagName === 'SELECT') {
            el.addEventListener('change', filterAndSort);
        }
    });

    // Initial Render
    filterAndSort();
});
