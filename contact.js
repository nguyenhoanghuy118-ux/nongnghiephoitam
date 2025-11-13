// Contact Page JavaScript

// Initialize Contact Page
document.addEventListener('DOMContentLoaded', function() {
    initializeContactPage();
});

function initializeContactPage() {
    setupEventListeners();
    initializeMap();
    animateContactCards();
}

function setupEventListeners() {
    // Contact form
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', handleContactForm);
    
    // Cart button
    const cartBtn = document.getElementById('cart-btn');
    cartBtn.addEventListener('click', function() {
        window.location.href = 'cart.html';
    });
}

function initializeMap() {
    // Initialize Leaflet map
    const map = L.map('map').setView([10.7769, 106.7009], 15);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Add custom marker
    const customIcon = L.divIcon({
        className: 'custom-marker',
        html: '<div style="background-color: #2D5016; color: white; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-size: 16px; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">🌱</div>',
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
    
    // Add marker to map
    const marker = L.marker([10.7769, 106.7009], { icon: customIcon }).addTo(map);
    marker.bindPopup(`
        <div style="text-align: center; padding: 10px;">
            <h3 style="color: #2D5016; margin-bottom: 8px; font-weight: bold;">Nông Sản Sạch</h3>
            <p style="margin: 4px 0; color: #666;">123 Nông Trại Xanh</p>
            <p style="margin: 4px 0; color: #666;">Phường 5, Quận 8</p>
            <p style="margin: 4px 0; color: #666;">TP. Hồ Chí Minh</p>
            <p style="margin: 8px 0 0 0; color: #2D5016; font-weight: bold;">📞 0901 234 567</p>
        </div>
    `);
    
    // Animate marker
    setTimeout(() => {
        marker.openPopup();
    }, 1000);
}

function animateContactCards() {
    const cards = document.querySelectorAll('.contact-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    translateY: [50, 0],
                    opacity: [0, 1],
                    delay: index * 200,
                    duration: 600,
                    easing: 'easeOutQuart'
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        observer.observe(card);
    });
}

function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Đang gửi...';
    submitBtn.classList.add('opacity-75');
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.classList.remove('opacity-75');
        
        // Show success message
        showSuccessMessage();
        
        // Reset form
        e.target.reset();
        
        // Animate success
        anime({
            targets: e.target,
            scale: [1, 1.02, 1],
            duration: 400,
            easing: 'easeOutQuart'
        });
    }, 2000);
}

function showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'fixed top-20 right-4 z-50 bg-green-600 text-white p-4 rounded-lg shadow-lg max-w-sm';
    message.innerHTML = `
        <div class="flex items-center">
            <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <div>
                <h4 class="font-semibold">Gửi tin nhắn thành công!</h4>
                <p class="text-sm opacity-90">Chúng tôi sẽ phản hồi bạn trong thờ gian sớm nhất.</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(message);
    
    // Animate in
    anime({
        targets: message,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    // Auto remove
    setTimeout(() => {
        anime({
            targets: message,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeInQuart',
            complete: () => message.remove()
        });
    }, 4000);
}

function toggleFAQ(button) {
    const faqItem = button.closest('.faq-item');
    const answer = faqItem.querySelector('.faq-answer');
    const icon = button.querySelector('svg');
    
    // Close all other FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            const otherAnswer = item.querySelector('.faq-answer');
            const otherIcon = item.querySelector('svg');
            otherAnswer.classList.add('hidden');
            otherIcon.style.transform = 'rotate(0deg)';
        }
    });
    
    // Toggle current FAQ
    if (answer.classList.contains('hidden')) {
        answer.classList.remove('hidden');
        icon.style.transform = 'rotate(180deg)';
        
        // Animate answer
        anime({
            targets: answer,
            maxHeight: [0, answer.scrollHeight],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
    } else {
        answer.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
    }
}

// Update cart count on load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateCartDisplay();
});

// Utility functions from main.js
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function updateCartDisplay() {
    // This function is used in other pages, empty implementation for contact page
}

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