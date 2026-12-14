
// GET ELEMENTS

const categoryButtons = [
    ...document.querySelectorAll('.category-btn')
];

const productCards = [
    ...document.querySelectorAll('.product-card')
];

const searchInput = document.getElementById('searchInput');

const priceRange = document.getElementById('priceRange');

const maxPriceLabel = document.getElementById('maxPriceLabel');

const selectedPrice = document.getElementById('selectedPrice');

const sortSelect = document.getElementById('sortSelect');

const resultsCount = document.getElementById('resultsCount');

const emptyState = document.getElementById('emptyState');

const productGrid = document.getElementById('productGrid');

const cartToast = document.getElementById('cartToast');


// ACTIVE CATEGORY

let activeCategory = 'All products';

let toastTimer;


// FILTER PRODUCTS FUNCTION

function applyFilters() {

    const query = searchInput.value.trim().toLowerCase();

    const maxPrice = Number(priceRange.value);

    // FILTER BY CATEGORY, SEARCH AND PRICE

    let visibleCards = productCards.filter(card => {

        const matchesCategory =
            activeCategory === 'All products' ||
            card.dataset.category === activeCategory;

        const matchesSearch =
            card.dataset.name.toLowerCase().includes(query);

        const matchesPrice =
            Number(card.dataset.price) <= maxPrice;

        return matchesCategory && matchesSearch && matchesPrice;

    });


    // SORT PRODUCTS

    const sortValue = sortSelect.value;

    visibleCards.sort((a, b) => {

        if (sortValue === 'price-low') {
            return Number(a.dataset.price) - Number(b.dataset.price);
        }

        if (sortValue === 'price-high') {
            return Number(b.dataset.price) - Number(a.dataset.price);
        }

        if (sortValue === 'rating') {
            return Number(b.dataset.rale) - Number(a.dataset.rale);
        }

        if (sortValue === 'name') {
            return a.dataset.name.localeCompare(b.dataset.name);
        }

        return productCards.indexOf(a) - productCards.indexOf(b);

    });


    // HIDE ALL PRODUCTS

    productCards.forEach(card => {
        card.hidden = true;
    });


    // SHOW FILTERED PRODUCTS

    visibleCards.forEach(card => {

        card.hidden = false;

        productGrid.appendChild(card);

    });


    // UPDATE PRODUCTS COUNT

    resultsCount.textContent =
        `Showing ${visibleCards.length} ${
            visibleCards.length === 1 ? 'product' : 'products'
        }`;


    // EMPTY MESSAGE

    emptyState.hidden = visibleCards.length !== 0;

}


// CATEGORY FILTER

categoryButtons.forEach(button => {

    button.addEventListener('click', () => {

        // REMOVE ACTIVE CLASS

        categoryButtons.forEach(item => {
            item.classList.remove('active');
        });

        // ADD ACTIVE CLASS

        button.classList.add('active');

        // GET CATEGORY

        activeCategory = button.dataset.category;

        // FILTER PRODUCTS

        applyFilters();

    });

});


// SEARCH FILTER

searchInput.addEventListener('input', () => {

    applyFilters();

});


// MAX PRICE FILTER

priceRange.addEventListener('input', () => {

    const value = `$${priceRange.value}`;

    maxPriceLabel.textContent = value;

    selectedPrice.textContent = value;

    applyFilters();

});


// SORT PRODUCTS

sortSelect.addEventListener('change', () => {

    applyFilters();

});


// SHOW CART MESSAGE

function showToast(message) {

    cartToast.textContent = message;

    cartToast.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        cartToast.classList.remove('show');

    }, 1800);

}


// PRODUCT BUTTONS

productGrid.addEventListener('click', event => {

    const card = event.target.closest('.product-card');

    if (!card) return;


    // ADD TO CART

    if (event.target.closest('.add-cart')) {

        showToast(
            `${card.dataset.name} added to cart`
        );

    }


    // VIEW PRODUCT

    if (event.target.closest('.view-product')) {

        showToast(
            `${card.dataset.name} · $${card.dataset.price} · ★ ${card.dataset.rale}`
        );

    }

});


// INITIAL DISPLAY

applyFilters();
