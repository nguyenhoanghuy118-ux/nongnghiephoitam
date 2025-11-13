// Products Page JavaScript
let filteredProducts = [...products];
let currentPage = 1;
const productsPerPage = 9;

// DOM Elements
const searchInput = document.getElementById('search-input');
const mobileSearchInput = document.getElementById('mobile-search-input');
const productsGrid = document.getElementById('products-grid');
const resultsCount = document.getElementById('results-count');
const sortSelect = document.getElementById('sort-select');
const loadMoreBtn = document.getElementById('load-more-btn');
const clearFiltersBtn = document.getElementById('clear-filters');
const mobileFilterBtn = document.getElementById('mobile-filter-btn');
const mobileFilterOverlay = document.getElementById('mobile-filter-overlay');
const filterSidebar = document.getElementById('filter-sidebar');

// Filter Elements
const categoryFilters = document.querySelectorAll('.category-filter');
const priceFilters = document.querySelectorAll('.price-filter');
const stockFilters = document.querySelectorAll('.stock-filter');
const farmFilters = document.querySelectorAll('.farm-filter');

// Initialize Products Page
document.addEventListener('DOMContentLoaded', function() {
    initializeProductsPage();
});

function initializeProductsPage() {
    setupEventListeners();
    loadProducts();
    handleURLParams();
}

function setupEventListeners() {
    // Search functionality
    searchInput?.addEventListener('input', debounce(handleSearch, 300));
    mobileSearchInput?.addEventListener('input', debounce(handleSearch, 300));
    
    // Sort functionality
    sortSelect?.addEventListener('change', handleSort);
    
    // Filter functionality
    categoryFilters.forEach(filter => {
        filter.addEventListener('change', handleFilters);
    });
    
    priceFilters.forEach(filter => {
        filter.addEventListener('change', handleFilters);
    });
    
    stockFilters.forEach(filter => {
        filter.addEventListener('change', handleFilters);
    });
    
    farmFilters.forEach(filter => {
        filter.addEventListener('change', handleFilters);
    });
    
    // Clear filters
    clearFiltersBtn?.addEventListener('click', clearAllFilters);
    
    // Load more
    loadMoreBtn?.addEventListener('click', loadMoreProducts);
    
    // Mobile filter toggle
    mobileFilterBtn?.addEventListener('click', toggleMobileFilter);
    mobileFilterOverlay?.addEventListener('click', toggleMobileFilter);
    
    // Cart functionality (reuse from main.js)
    setupCartEventListeners();
}

function setupCartEventListeners() {
    const cartBtn = document.getElementById('cart-btn');
    const closeCart = document.getElementById('close-cart');
    const cartOverlay = document.getElementById('cart-overlay');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    cartBtn?.addEventListener('click', toggleCart);
    closeCart?.addEventListener('click', toggleCart);
    cartOverlay?.addEventListener('click', toggleCart);
    
    checkoutBtn?.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('Giỏ hàng trống!', 'error');
            return;
        }
        window.location.href = 'cart.html';
    });
}

function handleURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category && category !== 'all') {
        // Uncheck "all" option
        document.querySelector('.category-filter[value="all"]').checked = false;
        
        // Check specific category
        const categoryFilter = document.querySelector(`.category-filter[value="${category}"]`);
        if (categoryFilter) {
            categoryFilter.checked = true;
        }
        
        handleFilters();
    }
}

function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.farm.toLowerCase().includes(searchTerm)
        );
    }
    
    applyFilters();
    currentPage = 1;
    loadProducts();
}

function handleFilters() {
    applyFilters();
    currentPage = 1;
    loadProducts();
}

function applyFilters() {
    let filtered = [...products];
    
    // Apply search filter first
    const searchTerm = searchInput?.value.toLowerCase().trim() || mobileSearchInput?.value.toLowerCase().trim() || '';
    if (searchTerm) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.farm.toLowerCase().includes(searchTerm)
        );
    }
    
    // Category filter
    const selectedCategories = Array.from(categoryFilters)
        .filter(filter => filter.checked)
        .map(filter => filter.value);
    
    if (!selectedCategories.includes('all') && selectedCategories.length > 0) {
        filtered = filtered.filter(product => selectedCategories.includes(product.category));
    }
    
    // Price filter
    const selectedPrice = Array.from(priceFilters).find(filter => filter.checked)?.value;
    
    if (selectedPrice && selectedPrice !== 'all') {
        filtered = filtered.filter(product => {
            const price = product.price;
            switch (selectedPrice) {
                case '0-30000':
                    return price < 30000;
                case '30000-50000':
                    return price >= 30000 && price <= 50000;
                case '50000-100000':
                    return price >= 50000 && price <= 100000;
                case '100000+':
                    return price > 100000;
                default:
                    return true;
            }
        });
    }
    
    // Stock filter
    const selectedStock = Array.from(stockFilters)
        .filter(filter => filter.checked)
        .map(filter => filter.value);
    
    if (selectedStock.length > 0 && !selectedStock.includes('available') && !selectedStock.includes('out-of-stock')) {
        filtered = filtered.filter(product => {
            if (selectedStock.includes('available') && product.stock > 0) return true;
            if (selectedStock.includes('out-of-stock') && product.stock === 0) return true;
            return false;
        });
    } else if (selectedStock.includes('available')) {
        filtered = filtered.filter(product => product.stock > 0);
    }
    
    // Farm filter
    const selectedFarms = Array.from(farmFilters)
        .filter(filter => filter.checked)
        .map(filter => filter.value);
    
    if (!selectedFarms.includes('all') && selectedFarms.length > 0) {
        filtered = filtered.filter(product => selectedFarms.includes(product.farm));
    }
    
    filteredProducts = filtered;
}

function handleSort() {
    const sortValue = sortSelect.value;
    
    switch (sortValue) {
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'popular':
            filteredProducts.sort((a, b) => (b.stock > 0 ? 1 : 0) - (a.stock > 0 ? 1 : 0));
            break;
        case 'new':
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
    }
    
    loadProducts();
}

function loadProducts() {
    const startIndex = 0;
    const endIndex = currentPage * productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    productsGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="col-span-full text-center py-12">
                <svg class="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.291-1.007-5.824-2.562M15 6.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"></path>
                </svg>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
                <p class="text-gray-600">Vui lòng thử lại với từ khóa hoặc bộ lọc khác</p>
            </div>
        `;
        resultsCount.textContent = 0;
        loadMoreBtn.style.display = 'none';
        return;
    }
    
    productsToShow.forEach((product, index) => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
        
        // Stagger animation
        anime({
            targets: productCard,
            translateY: [50, 0],
            opacity: [0, 1],
            delay: index * 50,
            duration: 600,
            easing: 'easeOutQuart'
        });
    });
    
    resultsCount.textContent = filteredProducts.length;
    
    // Show/hide load more button
    if (endIndex < filteredProducts.length) {
        loadMoreBtn.style.display = 'block';
    } else {
        loadMoreBtn.style.display = 'none';
    }
}

function loadMoreProducts() {
    currentPage++;
    loadProducts();
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card bg-white rounded-xl shadow-lg overflow-hidden';
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    card.innerHTML = `
        <div class="relative">
            <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
            <div class="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                -${discount}%
            </div>
            <div class="absolute top-2 left-2 ${product.stock > 0 ? 'bg-green-600' : 'bg-red-600'} text-white px-2 py-1 rounded-full text-sm">
                ${product.stock > 0 ? 'Còn hàng' : 'Hết hàng'}
            </div>
        </div>
        
        <div class="p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">${product.name}</h3>
            <p class="text-gray-600 text-sm mb-3">${product.description}</p>
            <p class="text-xs text-gray-500 mb-3">📍 ${product.farm}</p>
            
            <div class="flex items-center justify-between mb-4">
                <div>
                    <span class="text-2xl font-bold text-green-600">${formatPrice(product.price)}</span>
                    <span class="text-sm text-gray-500 line-through ml-2">${formatPrice(product.originalPrice)}</span>
                </div>
                <span class="text-sm text-gray-500">/${product.unit}</span>
            </div>
            
            <div class="flex items-center justify-between">
                <button onclick="quickView(${product.id})" class="text-green-600 hover:text-green-700 font-semibold text-sm">
                    👁️ Xem nhanh
                </button>
                <button onclick="addToCart(${product.id})" 
                        class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}"
                        ${product.stock === 0 ? 'disabled' : ''}>
                    🛒 Thêm giỏ
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function clearAllFilters() {
    // Reset search
    if (searchInput) searchInput.value = '';
    if (mobileSearchInput) mobileSearchInput.value = '';
    
    // Reset categories
    categoryFilters.forEach(filter => {
        filter.checked = filter.value === 'all';
    });
    
    // Reset price
    priceFilters.forEach(filter => {
        filter.checked = filter.value === 'all';
    });
    
    // Reset stock
    stockFilters.forEach(filter => {
        filter.checked = filter.value === 'available';
    });
    
    // Reset farm
    farmFilters.forEach(filter => {
        filter.checked = filter.value === 'all';
    });
    
    // Reset sort
    if (sortSelect) sortSelect.value = 'name';
    
    // Apply filters
    filteredProducts = [...products];
    currentPage = 1;
    loadProducts();
    
    showNotification('Đã xóa tất cả bộ lọc', 'info');
}

function toggleMobileFilter() {
    filterSidebar.classList.toggle('translate-x-full');
    mobileFilterOverlay.classList.toggle('hidden');
}

// Utility function for debouncing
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

// Cart functions (reused from main.js)
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    cartSidebar.classList.toggle('translate-x-full');
    cartOverlay.classList.toggle('hidden');
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItems || !cartTotal) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center text-gray-500 py-12">
                <svg class="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9m-9 0V19a2 2 0 002 2h7a2 2 0 002-2v-4"></path>
                </svg>
                <p>Giỏ hàng trống</p>
            </div>
        `;
        cartTotal.textContent = '0đ';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'flex items-center space-x-4 p-4 border-b';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
            <div class="flex-1">
                <h4 class="font-semibold text-gray-900">${item.name}</h4>
                <p class="text-sm text-gray-600">${formatPrice(item.price)}/${item.unit}</p>
                <div class="flex items-center space-x-2 mt-2">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" class="bg-gray-200 hover:bg-gray-300 w-6 h-6 rounded text-sm">-</button>
                    <span class="text-sm font-medium">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" class="bg-gray-200 hover:bg-gray-300 w-6 h-6 rounded text-sm">+</button>
                </div>
            </div>
            <div class="text-right">
                <p class="font-semibold text-gray-900">${formatPrice(itemTotal)}</p>
                <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 text-sm">Xóa</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = formatPrice(total);
}

// Update cart count on load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateCartDisplay();
});