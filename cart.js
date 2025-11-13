// Cart Page JavaScript
let currentStep = 1;
let promoCode = null;
let discountAmount = 0;

// DOM Elements
const emptyCart = document.getElementById('empty-cart');
const cartContent = document.getElementById('cart-content');
const cartItemsList = document.getElementById('cart-items-list');
const subtotalElement = document.getElementById('subtotal');
const summarySubtotal = document.getElementById('summary-subtotal');
const shippingFee = document.getElementById('shipping-fee');
const discountElement = document.getElementById('discount');
const totalAmount = document.getElementById('total-amount');
const promoCodeInput = document.getElementById('promo-code');
const applyPromoBtn = document.getElementById('apply-promo');
const proceedCheckoutBtn = document.getElementById('proceed-checkout');

// Checkout Modal Elements
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout');
const prevStepBtn = document.getElementById('prev-step');
const nextStepBtn = document.getElementById('next-step');
const shippingForm = document.getElementById('shipping-form');
const successModal = document.getElementById('success-modal');
const continueShoppingBtn = document.getElementById('continue-shopping');

// Initialize Cart Page
document.addEventListener('DOMContentLoaded', function() {
    initializeCartPage();
});

function initializeCartPage() {
    setupEventListeners();
    loadCartItems();
    updateCartDisplay();
}

function setupEventListeners() {
    // Promo code
    applyPromoBtn.addEventListener('click', applyPromoCode);
    promoCodeInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            applyPromoCode();
        }
    });
    
    // Checkout
    proceedCheckoutBtn.addEventListener('click', openCheckoutModal);
    closeCheckoutBtn.addEventListener('click', closeCheckoutModal);
    
    // Checkout steps
    prevStepBtn.addEventListener('click', previousStep);
    nextStepBtn.addEventListener('click', nextStep);
    
    // Success modal
    continueShoppingBtn.addEventListener('click', function() {
        successModal.classList.add('hidden');
        window.location.href = 'products.html';
    });
    
    // Cart button
    const cartBtn = document.getElementById('cart-btn');
    cartBtn.addEventListener('click', function() {
        window.location.href = 'cart.html';
    });
}

function loadCartItems() {
    if (cart.length === 0) {
        showEmptyCart();
        return;
    }
    
    showCartContent();
    renderCartItems();
    updateOrderSummary();
}

function showEmptyCart() {
    emptyCart.classList.remove('hidden');
    cartContent.classList.add('hidden');
}

function showCartContent() {
    emptyCart.classList.add('hidden');
    cartContent.classList.remove('hidden');
}

function renderCartItems() {
    cartItemsList.innerHTML = '';
    
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item flex items-center space-x-4 p-4 border border-gray-200 rounded-lg';
        
        const itemTotal = item.price * item.quantity;
        
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
            
            <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900 mb-1">${item.name}</h3>
                <p class="text-sm text-gray-600 mb-2">${formatPrice(item.price)}/${item.unit}</p>
                <div class="flex items-center space-x-3">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" 
                            class="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center text-sm font-semibold transition-colors">
                        -
                    </button>
                    <span class="text-lg font-medium w-8 text-center">${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" 
                            class="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center text-sm font-semibold transition-colors"
                            ${item.quantity >= item.stock ? 'disabled' : ''}>
                        +
                    </button>
                </div>
            </div>
            
            <div class="text-right">
                <p class="text-lg font-bold text-green-600 mb-2">${formatPrice(itemTotal)}</p>
                <button onclick="removeCartItem(${item.id})" 
                        class="text-red-500 hover:text-red-700 text-sm font-medium transition-colors">
                    🗑️ Xóa
                </button>
            </div>
        `;
        
        cartItemsList.appendChild(cartItem);
        
        // Animate item
        anime({
            targets: cartItem,
            translateX: [50, 0],
            opacity: [0, 1],
            delay: index * 100,
            duration: 500,
            easing: 'easeOutQuart'
        });
    });
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (!item || !product) return;
    
    if (newQuantity <= 0) {
        removeCartItem(productId);
        return;
    }
    
    if (newQuantity <= product.stock) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update display
        renderCartItems();
        updateOrderSummary();
        updateCartCount();
        
        showNotification('Cập nhật số lượng thành công!', 'success');
    } else {
        showNotification('Số lượng vượt quá tồn kho!', 'error');
    }
}

function removeCartItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    if (cart.length === 0) {
        showEmptyCart();
    } else {
        renderCartItems();
        updateOrderSummary();
    }
    
    updateCartCount();
    showNotification('Đã xóa sản phẩm khỏi giỏ hàng!', 'info');
}

function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 200000 ? 0 : 15000; // Free shipping for orders over 200k
    const total = subtotal + shipping - discountAmount;
    
    subtotalElement.textContent = formatPrice(subtotal);
    summarySubtotal.textContent = formatPrice(subtotal);
    shippingFee.textContent = shipping === 0 ? 'Miễn phí' : formatPrice(shipping);
    discountElement.textContent = `-${formatPrice(discountAmount)}`;
    totalAmount.textContent = formatPrice(total);
    
    // Update shipping fee styling
    if (shipping === 0) {
        shippingFee.className = 'font-medium text-green-600';
    } else {
        shippingFee.className = 'font-medium text-gray-900';
    }
    
    // Update discount styling
    if (discountAmount > 0) {
        discountElement.className = 'font-medium text-red-600';
    } else {
        discountElement.className = 'font-medium text-gray-900';
    }
}

function applyPromoCode() {
    const code = promoCodeInput.value.trim().toUpperCase();
    
    // Promo codes data
    const promoCodes = {
        'WELCOME10': { discount: 0.1, minOrder: 100000, description: 'Giảm 10% cho đơn hàng đầu tiên' },
        'FREESHIP': { discount: 15000, minOrder: 50000, description: 'Miễn phí vận chuyển' },
        'SAVE20': { discount: 0.2, minOrder: 300000, description: 'Giảm 20% cho đơn hàng trên 300k' },
        'TET2024': { discount: 50000, minOrder: 200000, description: 'Giảm 50k cho đơn hàng Tết' }
    };
    
    if (!code) {
        showNotification('Vui lòng nhập mã giảm giá!', 'error');
        return;
    }
    
    const promo = promoCodes[code];
    
    if (!promo) {
        showNotification('Mã giảm giá không hợp lệ!', 'error');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (subtotal < promo.minOrder) {
        showNotification(`Đơn hàng tối thiểu ${formatPrice(promo.minOrder)} để áp dụng mã này!`, 'error');
        return;
    }
    
    // Apply discount
    if (typeof promo.discount === 'number' && promo.discount < 1) {
        // Percentage discount
        discountAmount = Math.floor(subtotal * promo.discount);
    } else {
        // Fixed amount discount
        discountAmount = promo.discount;
    }
    
    promoCode = code;
    promoCodeInput.disabled = true;
    applyPromoBtn.textContent = 'Đã áp dụng';
    applyPromoBtn.disabled = true;
    
    updateOrderSummary();
    showNotification(`Áp dụng mã giảm giá thành công! ${promo.description}`, 'success');
}

function openCheckoutModal() {
    if (cart.length === 0) {
        showNotification('Giỏ hàng trống!', 'error');
        return;
    }
    
    checkoutModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // Animate modal
    anime({
        targets: checkoutModal.querySelector('.bg-white'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
}

function closeCheckoutModal() {
    anime({
        targets: checkoutModal.querySelector('.bg-white'),
        scale: [1, 0.8],
        opacity: [1, 0],
        duration: 200,
        easing: 'easeInQuart',
        complete: () => {
            checkoutModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
            resetCheckout();
        }
    });
}

function resetCheckout() {
    currentStep = 1;
    updateCheckoutSteps();
    
    // Reset form
    if (shippingForm) {
        shippingForm.reset();
    }
}

function nextStep() {
    if (currentStep === 1) {
        // Validate shipping form
        if (!shippingForm.checkValidity()) {
            shippingForm.reportValidity();
            return;
        }
    }
    
    if (currentStep < 3) {
        currentStep++;
        updateCheckoutSteps();
        
        if (currentStep === 3) {
            loadOrderSummary();
        }
    } else {
        // Complete order
        completeOrder();
    }
}

function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        updateCheckoutSteps();
    }
}

function updateCheckoutSteps() {
    // Update step indicators
    const steps = document.querySelectorAll('.checkout-step');
    const contents = document.querySelectorAll('.checkout-content');
    
    steps.forEach((step, index) => {
        if (index + 1 <= currentStep) {
            step.classList.add('active', 'bg-green-600', 'text-white');
            step.classList.remove('bg-gray-300', 'text-gray-600');
        } else {
            step.classList.remove('active', 'bg-green-600', 'text-white');
            step.classList.add('bg-gray-300', 'text-gray-600');
        }
    });
    
    // Show/hide content
    contents.forEach((content, index) => {
        if (index + 1 === currentStep) {
            content.classList.remove('hidden');
        } else {
            content.classList.add('hidden');
        }
    });
    
    // Update navigation buttons
    if (currentStep === 1) {
        prevStepBtn.classList.add('hidden');
    } else {
        prevStepBtn.classList.remove('hidden');
    }
    
    if (currentStep === 3) {
        nextStepBtn.textContent = 'Xác nhận đặt hàng';
    } else {
        nextStepBtn.textContent = 'Tiếp theo';
    }
    
    // Animate step transition
    const activeContent = document.querySelector(`#step-${currentStep}`);
    if (activeContent) {
        anime({
            targets: activeContent,
            translateX: [30, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
    }
}

function loadOrderSummary() {
    const orderSummary = document.getElementById('order-summary');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 200000 ? 0 : 15000;
    const total = subtotal + shipping - discountAmount;
    
    orderSummary.innerHTML = `
        <div class="flex justify-between text-sm">
            <span>Tạm tính (${cart.length} sản phẩm):</span>
            <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="flex justify-between text-sm">
            <span>Phí giao hàng:</span>
            <span>${shipping === 0 ? 'Miễn phí' : formatPrice(shipping)}</span>
        </div>
        ${discountAmount > 0 ? `
        <div class="flex justify-between text-sm text-red-600">
            <span>Giảm giá${promoCode ? ` (${promoCode})` : ''}:</span>
            <span>-${formatPrice(discountAmount)}</span>
        </div>
        ` : ''}
        <div class="flex justify-between font-semibold text-lg border-t pt-2">
            <span>Tổng cộng:</span>
            <span class="text-green-600">${formatPrice(total)}</span>
        </div>
    `;
}

function completeOrder() {
    // Simulate order processing
    nextStepBtn.disabled = true;
    nextStepBtn.textContent = 'Đang xử lý...';
    
    setTimeout(() => {
        // Clear cart
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Close checkout modal
        checkoutModal.classList.add('hidden');
        
        // Show success modal
        successModal.classList.remove('hidden');
        
        // Reset button
        nextStepBtn.disabled = false;
        nextStepBtn.textContent = 'Xác nhận đặt hàng';
        
        // Update cart display
        updateCartCount();
        showEmptyCart();
        
        document.body.style.overflow = 'auto';
    }, 2000);
}

// Initialize cart display on load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateCartDisplay();
});