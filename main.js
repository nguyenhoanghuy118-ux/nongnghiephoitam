// Product Data
const products = [
    {
        id: 1,
        name: "Rau Xà Lách Xanh",
        category: "vegetables",
        price: 25000,
        originalPrice: 30000,
        image: "https://kimi-web-img.moonshot.cn/img/contenthandler.azureedge.net/82f8c437261e1212133d10c3679bbf7b7555b6f4.jpg",
        description: "Rau xà lách tươi ngon, giàu vitamin",
        stock: 50,
        unit: "bó",
        farm: "Nông Trại Xanh"
    },
    {
        id: 2,
        name: "Cà Chua Cherry",
        category: "vegetables",
        price: 35000,
        originalPrice: 40000,
        image: "https://kimi-web-img.moonshot.cn/img/www.melissas.com/05e2579bc6c12273f78b5367c4846f8f04184cc0.jpg",
        description: "Cà chua cherry ngọt mát, thích hợp ăn trực tiếp",
        stock: 30,
        unit: "kg",
        farm: "Nông Trại Đỏ"
    },
    {
        id: 3,
        name: "Cà Rốt Hữu Cơ",
        category: "root-vegetables",
        price: 20000,
        originalPrice: 25000,
        image: "https://kimi-web-img.moonshot.cn/img/www.westernagresearch.com/ef722fbe129a0b2f27c5b90a5115e732776dc77c.jpg",
        description: "Cà rốt tự nhiên, giàu beta-carotene",
        stock: 40,
        unit: "kg",
        farm: "Nông Trại Cam"
    },
    {
        id: 4,
        name: "Ớt Chuông Đỏ",
        category: "vegetables",
        price: 45000,
        originalPrice: 50000,
        image: "https://kimi-web-img.moonshot.cn/img/thegardeningcook.com/818b5f386f0baf105f74e99161fbb18b94e12828.jpg",
        description: "Ớt chuông ngọt, giàu vitamin C",
        stock: 25,
        unit: "kg",
        farm: "Nông Trại Xanh"
    },
    {
        id: 5,
        name: "Rau Bina Hữu Cơ",
        category: "vegetables",
        price: 30000,
        originalPrice: 35000,
        image: "https://kimi-web-img.moonshot.cn/img/i5.walmartimages.com/6ab67c83fa00bfc18c8b3fc7a20036b21e739d73.jpeg",
        description: "Rau bina giàu sắt và khoáng chất",
        stock: 35,
        unit: "bó",
        farm: "Nông Trại Xanh"
    },
    {
        id: 6,
        name: "Húng Quế Tươi",
        category: "herbs",
        price: 15000,
        originalPrice: 20000,
        image: "https://kimi-web-img.moonshot.cn/img/farm-fresh.net/7b81bab692ceaa1df4a7e327c4123747d279c94a.png",
        description: "Húng quế thơm ngon, thích hợp nấu ăn",
        stock: 60,
        unit: "bó",
        farm: "Nông Trại Thảo Mộc"
    },
    {
        id: 7,
        name: "Khoai Tây Hữu Cơ",
        category: "root-vegetables",
        price: 25000,
        originalPrice: 30000,
        image: "https://kimi-web-img.moonshot.cn/img/www.calloways.com/f120cfd5110c8822f92e35cd8008224dd85c7e61.jpg",
        description: "Khoai tây tự nhiên, ngon bổ dưỡng",
        stock: 45,
        unit: "kg",
        farm: "Nông Trại Cam"
    },
    {
        id: 8,
        name: "Táo Xanh Hữu Cơ",
        category: "fruits",
        price: 55000,
        originalPrice: 60000,
        image: "https://kimi-web-img.moonshot.cn/img/www.melissas.com/05e2579bc6c12273f78b5367c4846f8f04184cc0.jpg",
        description: "Táo xanh giòn ngọt, giàu chất xơ",
        stock: 20,
        unit: "kg",
        farm: "Vườn Trái Cây Xanh"
    }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const cartCount = document.getElementById('cart-count');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    checkUserAuth();
});

// Check user authentication
function checkUserAuth() {
    const currentUser = localStorage.getItem('currentUser');
    const user = currentUser ? JSON.parse(currentUser) : null;
    
    // Update header based on login status
    updateHeaderForAuth(user);
}

function updateHeaderForAuth(user) {
    const userMenu = document.getElementById('user-menu');
    const authButtons = document.getElementById('auth-buttons');
    
    if (user) {
        // Show user menu
        userMenu.classList.remove('hidden');
        authButtons.classList.add('hidden');
        
        // Update user info
        document.getElementById('user-avatar').textContent = user.name.charAt(0).toUpperCase();
        document.getElementById('user-name').textContent = user.name;
    } else {
        // Show auth buttons
        userMenu.classList.add('hidden');
        authButtons.classList.remove('hidden');
    }
}

function initializeApp() {
    updateCartCount();
    loadFeaturedProducts();
    initializeTypedText();
    initializeAnimations();
    setupEventListeners();
}

// Typed Text Animation
function initializeTypedText() {
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: ['Nông Sản Sạch', 'Tự Nhiên', 'Hữu Cơ', 'Tươi Ngọn'],
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Load Featured Products
function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    const featuredProducts = products.slice(0, 8);
    container.innerHTML = '';

    featuredProducts.forEach((product, index) => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
        
        // Stagger animation
        anime({
            targets: productCard,
            translateY: [50, 0],
            opacity: [0, 1],
            delay: index * 100,
            duration: 800,
            easing: 'easeOutQuart'
        });
    });
}

// Create Product Card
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
            <div class="absolute top-2 left-2 bg-green-600 text-white px-2 py-1 rounded-full text-sm">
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

// Quick View Modal
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-2xl w-full max-h-screen overflow-y-auto">
            <div class="p-6">
                <div class="flex justify-between items-center mb-4">
                    <h2 class="text-2xl font-bold text-gray-900">${product.name}</h2>
                    <button onclick="closeModal(this)" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover rounded-lg">
                    </div>
                    
                    <div>
                        <p class="text-gray-600 mb-4">${product.description}</p>
                        <p class="text-sm text-gray-500 mb-4">📍 Nguồn gốc: ${product.farm}</p>
                        <p class="text-sm text-gray-500 mb-4">📦 Tình trạng: ${product.stock > 0 ? 'Còn hàng' : 'Hết hàng'} (${product.stock} ${product.unit})</p>
                        
                        <div class="mb-4">
                            <span class="text-3xl font-bold text-green-600">${formatPrice(product.price)}</span>
                            <span class="text-lg text-gray-500 line-through ml-2">${formatPrice(product.originalPrice)}</span>
                            <span class="text-sm text-gray-500 ml-2">/${product.unit}</span>
                        </div>
                        
                        <div class="flex items-center space-x-4 mb-6">
                            <label class="text-sm font-medium text-gray-700">Số lượng:</label>
                            <div class="flex items-center">
                                <button onclick="decreaseQuantity(${product.id})" class="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-l-lg">-</button>
                                <input type="number" id="quantity-${product.id}" value="1" min="1" max="${product.stock}" class="w-16 text-center border-t border-b px-2 py-1">
                                <button onclick="increaseQuantity(${product.id})" class="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-r-lg">+</button>
                            </div>
                        </div>
                        
                        <button onclick="addToCartFromModal(${product.id})" 
                                class="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}"
                                ${product.stock === 0 ? 'disabled' : ''}>
                            🛒 Thêm vào giỏ hàng
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate modal
    anime({
        targets: modal.querySelector('.bg-white'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
}

// Close Modal
function closeModal(button) {
    const modal = button.closest('.fixed');
    anime({
        targets: modal.querySelector('.bg-white'),
        scale: [1, 0.8],
        opacity: [1, 0],
        duration: 200,
        easing: 'easeInQuart',
        complete: () => modal.remove()
    });
}

// Quantity Controls
function increaseQuantity(productId) {
    const input = document.getElementById(`quantity-${productId}`);
    const max = parseInt(input.max);
    if (parseInt(input.value) < max) {
        input.value = parseInt(input.value) + 1;
    }
}

function decreaseQuantity(productId) {
    const input = document.getElementById(`quantity-${productId}`);
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock === 0) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity += 1;
        } else {
            showNotification('Số lượng vượt quá tồn kho!', 'error');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            unit: product.unit,
            stock: product.stock
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    showNotification('Đã thêm vào giỏ hàng!', 'success');
    
    // Animation feedback
    anime({
        targets: `button[onclick="addToCart(${productId})"]`,
        scale: [1, 1.1, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
}

function addToCartFromModal(productId) {
    const quantity = parseInt(document.getElementById(`quantity-${productId}`).value);
    const product = products.find(p => p.id === productId);
    
    if (!product || product.stock === 0) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity + quantity <= product.stock) {
            existingItem.quantity += quantity;
        } else {
            showNotification('Số lượng vượt quá tồn kho!', 'error');
            return;
        }
    } else {
        if (quantity <= product.stock) {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity,
                unit: product.unit,
                stock: product.stock
            });
        } else {
            showNotification('Số lượng vượt quá tồn kho!', 'error');
            return;
        }
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    showNotification('Đã thêm vào giỏ hàng!', 'success');
    
    // Close modal
    document.querySelector('.fixed').remove();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    showNotification('Đã xóa khỏi giỏ hàng!', 'info');
}

function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (!item || !product) return;
    
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity <= product.stock) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
    } else {
        showNotification('Số lượng vượt quá tồn kho!', 'error');
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartDisplay() {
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

// Cart Sidebar Toggle
function toggleCart() {
    cartSidebar.classList.toggle('translate-x-full');
    cartOverlay.classList.toggle('hidden');
    updateCartDisplay();
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart toggle
    cartBtn.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);
    
    // Checkout
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('Giỏ hàng trống!', 'error');
            return;
        }
        window.location.href = 'cart.html';
    });
    
    // Mobile menu (if exists)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Initialize Animations
function initializeAnimations() {
    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                if (element.classList.contains('category-card')) {
                    anime({
                        targets: element,
                        translateY: [30, 0],
                        opacity: [0, 1],
                        duration: 600,
                        easing: 'easeOutQuart'
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe category cards
    document.querySelectorAll('.category-card').forEach(card => {
        observer.observe(card);
    });
}

// Utility Functions
function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg text-white max-w-sm ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 
        type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    // Auto remove
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeInQuart',
            complete: () => notification.remove()
        });
    }, 3000);
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
}

// Export for other pages
window.products = products;
window.cart = cart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.formatPrice = formatPrice;
window.showNotification = showNotification;
window.logout = logout;