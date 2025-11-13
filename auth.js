// Authentication JavaScript

// Demo users data
const demoUsers = {
    'customer@demo.com': {
        password: '123456',
        name: 'Nguyễn Văn Khách',
        role: 'customer',
        phone: '0901234567',
        address: '123 Đường ABC, TP.HCM'
    },
    'admin@demo.com': {
        password: 'admin123',
        name: 'Trần Quản Trị',
        role: 'admin',
        phone: '0909876543',
        address: '456 Đường XYZ, TP.HCM'
    }
};

// Initialize auth page
document.addEventListener('DOMContentLoaded', function() {
    initializeAuthPage();
});

function initializeAuthPage() {
    // Check if user is already logged in
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        if (user.role === 'admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'index.html';
        }
    }
    
    setupEventListeners();
    animateAuthCard();
}

function setupEventListeners() {
    // Form submissions
    const loginForm = document.querySelector('#login-form form');
    const registerForm = document.querySelector('#register-form form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

function animateAuthCard() {
    const authCard = document.querySelector('.auth-card');
    
    anime({
        targets: authCard,
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 800,
        easing: 'easeOutQuart'
    });
}

function showLogin() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    // Animate out register form
    anime({
        targets: registerForm,
        opacity: [1, 0],
        translateX: [0, 50],
        duration: 300,
        easing: 'easeInQuart',
        complete: () => {
            registerForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
            
            // Animate in login form
            anime({
                targets: loginForm,
                opacity: [0, 1],
                translateX: [-50, 0],
                duration: 300,
                easing: 'easeOutQuart'
            });
        }
    });
}

function showRegister() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    // Animate out login form
    anime({
        targets: loginForm,
        opacity: [1, 0],
        translateX: [0, -50],
        duration: 300,
        easing: 'easeInQuart',
        complete: () => {
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
            
            // Animate in register form
            anime({
                targets: registerForm,
                opacity: [0, 1],
                translateX: [50, 0],
                duration: 300,
                easing: 'easeOutQuart'
            });
        }
    });
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('svg');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.innerHTML = `
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"></path>
        `;
    } else {
        input.type = 'password';
        icon.innerHTML = `
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
        `;
    }
    
    // Animate toggle
    anime({
        targets: button,
        scale: [1, 1.2, 1],
        duration: 200,
        easing: 'easeOutQuart'
    });
}

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    
    if (!username || !password) {
        showNotification('Vui lòng nhập đầy đủ thông tin!', 'error');
        return;
    }
    
    // Check demo accounts
    const user = demoUsers[username];
    
    if (!user || user.password !== password) {
        showNotification('Email/SĐT hoặc mật khẩu không đúng!', 'error');
        return;
    }
    
    // Simulate login process
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Đang đăng nhập...';
    submitBtn.classList.add('opacity-75');
    
    setTimeout(() => {
        // Save user to localStorage
        const userData = {
            email: username,
            name: user.name,
            role: user.role,
            phone: user.phone,
            address: user.address,
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(userData));
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.classList.remove('opacity-75');
        
        // Show success message
        showNotification(`Đăng nhập thành công! Xin chào ${user.name}`, 'success');
        
        // Redirect based on role
        setTimeout(() => {
            if (user.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'index.html';
            }
        }, 1000);
        
    }, 1500);
}

function handleRegister(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('register-firstname').value.trim();
    const lastName = document.getElementById('register-lastname').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const phone = document.getElementById('register-phone').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    const terms = document.getElementById('terms').checked;
    
    // Validation
    if (!firstName || !lastName || !email || !phone || !password) {
        showNotification('Vui lòng nhập đầy đủ thông tin!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Mật khẩu phải có ít nhất 6 ký tự!', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Mật khẩu xác nhận không khớp!', 'error');
        return;
    }
    
    if (!terms) {
        showNotification('Bạn phải đồng ý với điều khoản sử dụng!', 'error');
        return;
    }
    
    // Check if email already exists
    if (demoUsers[email]) {
        showNotification('Email này đã được sử dụng!', 'error');
        return;
    }
    
    // Simulate registration process
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Đang đăng ký...';
    submitBtn.classList.add('opacity-75');
    
    setTimeout(() => {
        // Add new user to demo data
        demoUsers[email] = {
            password: password,
            name: `${firstName} ${lastName}`,
            role: 'customer',
            phone: phone,
            address: ''
        };
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.classList.remove('opacity-75');
        
        // Show success message
        showNotification('Đăng ký thành công! Vui lòng đăng nhập.', 'success');
        
        // Switch to login form with pre-filled data
        showLogin();
        document.getElementById('login-username').value = email;
        document.getElementById('login-password').focus();
        
    }, 1500);
}

function loginAsDemo(role) {
    const demoAccount = role === 'admin' ? 'admin@demo.com' : 'customer@demo.com';
    const password = role === 'admin' ? 'admin123' : '123456';
    
    // Pre-fill form
    document.getElementById('login-username').value = demoAccount;
    document.getElementById('login-password').value = password;
    
    // Auto submit
    const loginForm = document.querySelector('#login-form form');
    const event = new Event('submit');
    loginForm.dispatchEvent(event);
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

// Utility function to check if user is logged in
function isUserLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

// Utility function to get current user
function getCurrentUser() {
    const userData = localStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
}

// Utility function to logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
}

// Export functions for use in other pages
window.authUtils = {
    isUserLoggedIn,
    getCurrentUser,
    logout,
    showNotification
};