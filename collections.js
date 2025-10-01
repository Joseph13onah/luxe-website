// Sample collections data
const collections = [
    {
        id: 1,
        name: "Summer Essentials",
        description: "Light and breezy pieces for the perfect summer look",
        image: "media/summer-collection.jpg",
        season: "summer",
        category: "casual",
        tags: ["summer", "casual", "essentials"]
    },
    {
        id: 2,
        name: "Business Professional",
        description: "Sophisticated ensembles for the modern workplace",
        image: "media/formal-collection.jpg",
        season: "all",
        category: "formal",
        tags: ["formal", "business", "professional"]
    },
    {
        id: 3,
        name: "Active Life",
        description: "Performance wear for your active lifestyle",
        image: "media/athletic-collection.jpg",
        season: "all",
        category: "athletic",
        tags: ["athletic", "sports", "active"]
    }
];

// DOM Elements
const collectionsGrid = document.querySelector('.collections-grid');
const seasonFilter = document.getElementById('seasonFilter');
const categoryFilter = document.getElementById('categoryFilter');

// Filter collections based on selected filters
function filterCollections() {
    const selectedSeason = seasonFilter.value;
    const selectedCategory = categoryFilter.value;

    const filteredCollections = collections.filter(collection => {
        const seasonMatch = selectedSeason === 'all' || collection.season === selectedSeason;
        const categoryMatch = selectedCategory === 'all' || collection.category === selectedCategory;
        return seasonMatch && categoryMatch;
    });

    displayCollections(filteredCollections);
}

// Display collections in the grid
function displayCollections(collectionsToShow) {
    collectionsGrid.innerHTML = '';

    collectionsToShow.forEach(collection => {
        const collectionElement = document.createElement('div');
        collectionElement.className = 'collection-item';
        collectionElement.setAttribute('data-aos', 'fade-up');

        collectionElement.innerHTML = `
            <img src="${collection.image}" alt="${collection.name}" class="collection-image">
            <div class="collection-info">
                <h3>${collection.name}</h3>
                <p>${collection.description}</p>
                <div class="collection-tags">
                    ${collection.tags.map(tag => `<span class="collection-tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;

        collectionsGrid.appendChild(collectionElement);
    });
}

// Event listeners
seasonFilter.addEventListener('change', filterCollections);
categoryFilter.addEventListener('change', filterCollections);

// Initial display
displayCollections(collections);