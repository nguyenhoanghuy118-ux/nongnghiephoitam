// Admin Dashboard JavaScript

// Initialize Admin Dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminDashboard();
});

function initializeAdminDashboard() {
    checkAdminAuth();
    setupEventListeners();
    loadDashboardData();
    initializeCharts();
}

function checkAdminAuth() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'auth.html';
        return;
    }
    
    const user = JSON.parse(currentUser);
    if (user.role !== 'admin') {
        showNotification('Bạn không có quyền truy cập trang này!', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        return;
    }
    
    // Update user info
    document.getElementById('user-name').textContent = user.name;
    document.getElementById('user-avatar').textContent = user.name.charAt(0).toUpperCase();
}

function setupEventListeners() {
    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        sidebarOverlay.classList.toggle('hidden');
    });
    
    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.add('collapsed');
        sidebarOverlay.classList.add('hidden');
    });
    
    // Navigation items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (e.target.onclick) return; // Don't interfere with existing onclick handlers
            
            // Remove active class from all nav items
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            e.currentTarget.classList.add('active');
        });
    });
    
    // Product search and filter
    const productSearch = document.getElementById('product-search');
    const productCategoryFilter = document.getElementById('product-category-filter');
    
    if (productSearch) {
        productSearch.addEventListener('input', filterProducts);
    }
    if (productCategoryFilter) {
        productCategoryFilter.addEventListener('change', filterProducts);
    }
    
    // Order status filter
    const orderStatusFilter = document.getElementById('order-status-filter');
    if (orderStatusFilter) {
        orderStatusFilter.addEventListener('change', filterOrders);
    }
    
    // User search
    const userSearch = document.getElementById('user-search');
    if (userSearch) {
        userSearch.addEventListener('input', filterUsers);
    }
    
    // Add product form
    const addProductForm = document.getElementById('add-product-form');
    if (addProductForm) {
        addProductForm.addEventListener('submit', handleAddProduct);
    }
}

function loadDashboardData() {
    loadRecentOrders();
    loadProductsTable();
    loadOrdersTable();
    loadUsersTable();
}

function showDashboard() {
    hideAllContent();
    document.getElementById('dashboard-content').classList.remove('hidden');
    document.getElementById('page-title').textContent = 'Tổng Quan';
    updateActiveNavItem('dashboard');
    
    // Reinitialize charts
    setTimeout(() => {
        initializeCharts();
    }, 100);
}

function showProducts() {
    hideAllContent();
    document.getElementById('products-content').classList.remove('hidden');
    document.getElementById('page-title').textContent = 'Quản Lý Sản Phẩm';
    updateActiveNavItem('products');
}

function showOrders() {
    hideAllContent();
    document.getElementById('orders-content').classList.remove('hidden');
    document.getElementById('page-title').textContent = 'Quản Lý Đơn Hàng';
    updateActiveNavItem('orders');
}

function showUsers() {
    hideAllContent();
    document.getElementById('users-content').classList.remove('hidden');
    document.getElementById('page-title').textContent = 'Quản Lý Ngườ Dùng';
    updateActiveNavItem('users');
}

function showAnalytics() {
    hideAllContent();
    document.getElementById('analytics-content').classList.remove('hidden');
    document.getElementById('page-title').textContent = 'Thống Kê Chi Tiết';
    updateActiveNavItem('analytics');
    
    // Initialize analytics charts
    setTimeout(() => {
        initializeAnalyticsCharts();
    }, 100);
}

function hideAllContent() {
    const contents = ['dashboard-content', 'products-content', 'orders-content', 'users-content', 'analytics-content'];
    contents.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.classList.add('hidden');
    });
}

function updateActiveNavItem(section) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const navItems = {
        'dashboard': 0,
        'products': 1,
        'orders': 2,
        'users': 3,
        'analytics': 4
    };
    
    const index = navItems[section];
    if (index !== undefined) {
        document.querySelectorAll('.nav-item')[index].classList.add('active');
    }
}

function loadRecentOrders() {
    const recentOrders = document.getElementById('recent-orders');
    if (!recentOrders) return;
    
    const orders = [
        { id: 'DH001', customer: 'Nguyễn Văn A', total: 125000, status: 'pending', date: '2024-11-12' },
        { id: 'DH002', customer: 'Trần Thị B', total: 89000, status: 'processing', date: '2024-11-12' },
        { id: 'DH003', customer: 'Lê Văn C', total: 234000, status: 'shipped', date: '2024-11-11' },
        { id: 'DH004', customer: 'Phạm Thị D', total: 156000, status: 'delivered', date: '2024-11-11' },
        { id: 'DH005', customer: 'Hoàng Văn E', total: 198000, status: 'pending', date: '2024-11-10' }
    ];
    
    recentOrders.innerHTML = orders.map(order => `
        <tr class="border-b hover:bg-gray-50">
            <td class="py-3 px-4 text-sm font-medium text-gray-900">${order.id}</td>
            <td class="py-3 px-4 text-sm text-gray-700">${order.customer}</td>
            <td class="py-3 px-4 text-sm font-semibold text-green-600">${formatPrice(order.total)}</td>
            <td class="py-3 px-4">
                <span class="px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}">
                    ${getStatusText(order.status)}
                </span>
            </td>
            <td class="py-3 px-4 text-sm text-gray-700">${order.date}</td>
            <td class="py-3 px-4">
                <button onclick="viewOrder('${order.id}')" class="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    👁️ Xem
                </button>
            </td>
        </tr>
    `).join('');
}

function loadProductsTable() {
    const productsTable = document.getElementById('products-table');
    if (!productsTable) return;
    
    productsTable.innerHTML = products.map(product => `
        <tr class="border-b hover:bg-gray-50">
            <td class="py-3 px-6 text-sm font-medium text-gray-900">${product.id}</td>
            <td class="py-3 px-6">
                <img src="${product.image}" alt="${product.name}" class="w-12 h-12 object-cover rounded-lg">
            </td>
            <td class="py-3 px-6">
                <div>
                    <p class="text-sm font-medium text-gray-900">${product.name}</p>
                    <p class="text-xs text-gray-500">${product.description}</p>
                </div>
            </td>
            <td class="py-3 px-6 text-sm text-gray-700">${getCategoryText(product.category)}</td>
            <td class="py-3 px-6 text-sm font-semibold text-green-600">${formatPrice(product.price)}</td>
            <td class="py-3 px-6 text-sm text-gray-700">${product.stock} ${product.unit}</td>
            <td class="py-3 px-6">
                <span class="px-2 py-1 text-xs rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${product.stock > 0 ? 'Còn hàng' : 'Hết hàng'}
                </span>
            </td>
            <td class="py-3 px-6">
                <div class="flex space-x-2">
                    <button onclick="editProduct(${product.id})" class="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        ✏️
                    </button>
                    <button onclick="deleteProduct(${product.id})" class="text-red-600 hover:text-red-700 text-sm font-medium">
                        🗑️
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadOrdersTable() {
    const ordersTable = document.getElementById('orders-table');
    if (!ordersTable) return;
    
    const orders = [
        { id: 'DH001', customer: 'Nguyễn Văn A', products: 'Rau Xà Lách, Cà Chua Cherry', total: 125000, status: 'pending', date: '2024-11-12 10:30' },
        { id: 'DH002', customer: 'Trần Thị B', products: 'Cà Rốt Hữu Cơ, Ớt Chuông', total: 89000, status: 'processing', date: '2024-11-12 09:15' },
        { id: 'DH003', customer: 'Lê Văn C', products: 'Rau Bina Hữu Cơ, Khoai Tây', total: 234000, status: 'shipped', date: '2024-11-11 14:20' },
        { id: 'DH004', customer: 'Phạm Thị D', products: 'Húng Quế Tươi, Táo Xanh', total: 156000, status: 'delivered', date: '2024-11-11 16:45' },
        { id: 'DH005', customer: 'Hoàng Văn E', products: 'Cà Chua Cherry, Ớt Chuông', total: 198000, status: 'pending', date: '2024-11-10 11:30' }
    ];
    
    ordersTable.innerHTML = orders.map(order => `
        <tr class="border-b hover:bg-gray-50">
            <td class="py-3 px-6 text-sm font-medium text-gray-900">${order.id}</td>
            <td class="py-3 px-6 text-sm text-gray-700">${order.customer}</td>
            <td class="py-3 px-6 text-sm text-gray-700">${order.products}</td>
            <td class="py-3 px-6 text-sm font-semibold text-green-600">${formatPrice(order.total)}</td>
            <td class="py-3 px-6">
                <span class="px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}">
                    ${getStatusText(order.status)}
                </span>
            </td>
            <td class="py-3 px-6 text-sm text-gray-700">${order.date}</td>
            <td class="py-3 px-6">
                <div class="flex space-x-2">
                    <button onclick="viewOrder('${order.id}')" class="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        👁️
                    </button>
                    <button onclick="updateOrderStatus('${order.id}')" class="text-green-600 hover:text-green-700 text-sm font-medium">
                        🔄
                    </button>
                    <button onclick="cancelOrder('${order.id}')" class="text-red-600 hover:text-red-700 text-sm font-medium">
                        ❌
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadUsersTable() {
    const usersTable = document.getElementById('users-table');
    if (!usersTable) return;
    
    const customers = [
        { 
            id: 1, 
            name: 'Nguyễn Văn A', 
            email: 'customer1@email.com', 
            phone: '0901234567', 
            type: 'vip', 
            status: 'active', 
            totalSpent: 2500000,
            orders: 15,
            created: '2024-01-15' 
        },
        { 
            id: 2, 
            name: 'Trần Thị B', 
            email: 'customer2@email.com', 
            phone: '0902345678', 
            type: 'returning', 
            status: 'active', 
            totalSpent: 1200000,
            orders: 8,
            created: '2024-02-20' 
        },
        { 
            id: 3, 
            name: 'Lê Văn C', 
            email: 'customer3@email.com', 
            phone: '0903456789', 
            type: 'new', 
            status: 'active', 
            totalSpent: 350000,
            orders: 2,
            created: '2024-03-10' 
        },
        { 
            id: 4, 
            name: 'Phạm Thị D', 
            email: 'customer4@email.com', 
            phone: '0904567890', 
            type: 'returning', 
            status: 'active', 
            totalSpent: 1800000,
            orders: 12,
            created: '2024-04-05' 
        },
        { 
            id: 5, 
            name: 'Hoàng Văn E', 
            email: 'customer5@email.com', 
            phone: '0905678901', 
            type: 'new', 
            status: 'active', 
            totalSpent: 680000,
            orders: 4,
            created: '2024-05-12' 
        }
    ];
    
    usersTable.innerHTML = customers.map(customer => `
        <tr class="border-b hover:bg-gray-50">
            <td class="py-3 px-6 text-sm font-medium text-gray-900">${customer.id}</td>
            <td class="py-3 px-6 text-sm text-gray-700">
                <div class="flex items-center">
                    <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-2">
                        <span class="text-sm font-bold text-green-600">${customer.name.charAt(0)}</span>
                    </div>
                    ${customer.name}
                </div>
            </td>
            <td class="py-3 px-6 text-sm text-gray-700">${customer.email}</td>
            <td class="py-3 px-6 text-sm text-gray-700">${customer.phone}</td>
            <td class="py-3 px-6">
                <span class="px-2 py-1 text-xs rounded-full ${getCustomerTypeColor(customer.type)}">
                    ${getCustomerTypeText(customer.type)}
                </span>
            </td>
            <td class="py-3 px-6 text-sm font-semibold text-green-600">${formatPrice(customer.totalSpent)}</td>
            <td class="py-3 px-6 text-sm text-gray-700">${customer.orders} đơn</td>
            <td class="py-3 px-6">
                <span class="px-2 py-1 text-xs rounded-full ${customer.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}">
                    ${customer.status === 'active' ? 'Hoạt Động' : 'Không Hoạt Động'}
                </span>
            </td>
            <td class="py-3 px-6 text-sm text-gray-700">${customer.created}</td>
            <td class="py-3 px-6">
                <div class="flex space-x-2">
                    <button onclick="viewCustomerDetails(${customer.id})" class="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        👁️
                    </button>
                    <button onclick="editCustomer(${customer.id})" class="text-green-600 hover:text-green-700 text-sm font-medium">
                        ✏️
                    </button>
                    <button onclick="toggleCustomerStatus(${customer.id})" class="text-orange-600 hover:text-orange-700 text-sm font-medium">
                        ${customer.status === 'active' ? '🔒' : '🔓'}
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function initializeCharts() {
    initializeRevenueChart();
    initializeOrderStatusChart();
}

function initializeRevenueChart() {
    const chartElement = document.getElementById('revenue-chart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'axis'
        },
        xAxis: {
            type: 'category',
            data: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12']
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                formatter: '{value}M'
            }
        },
        series: [{
            data: [45.2, 52.8, 48.9, 61.2, 58.7, 67.3, 72.1, 69.8, 75.4, 82.6, 78.9, 85.2],
            type: 'line',
            smooth: true,
            lineStyle: {
                color: '#2D5016'
            },
            itemStyle: {
                color: '#2D5016'
            },
            areaStyle: {
                color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [{
                        offset: 0, color: 'rgba(45, 80, 22, 0.3)'
                    }, {
                        offset: 1, color: 'rgba(45, 80, 22, 0.05)'
                    }]
                }
            }
        }]
    };
    
    chart.setOption(option);
    
    // Resize chart on window resize
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

function initializeOrderStatusChart() {
    const chartElement = document.getElementById('order-status-chart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'item'
        },
        series: [{
            type: 'pie',
            radius: '70%',
            data: [
                { value: 35, name: 'Chờ xử lý', itemStyle: { color: '#F59E0B' } },
                { value: 28, name: 'Đang xử lý', itemStyle: { color: '#3B82F6' } },
                { value: 22, name: 'Đã gửi', itemStyle: { color: '#8B5CF6' } },
                { value: 12, name: 'Đã giao', itemStyle: { color: '#10B981' } },
                { value: 3, name: 'Đã hủy', itemStyle: { color: '#EF4444' } }
            ],
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            }
        }]
    };
    
    chart.setOption(option);
    
    // Resize chart on window resize
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

function initializeAnalyticsCharts() {
    initializeCategoryChart();
    initializeTopProductsChart();
    initializeCustomerChart();
}

function initializeCategoryChart() {
    const chartElement = document.getElementById('category-chart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'item'
        },
        series: [{
            type: 'pie',
            radius: '70%',
            data: [
                { value: 45, name: 'Rau Tươi', itemStyle: { color: '#10B981' } },
                { value: 25, name: 'Củ Quả', itemStyle: { color: '#F59E0B' } },
                { value: 20, name: 'Trái Cây', itemStyle: { color: '#EF4444' } },
                { value: 10, name: 'Thảo Mộc', itemStyle: { color: '#8B5CF6' } }
            ]
        }]
    };
    
    chart.setOption(option);
    
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

function initializeTopProductsChart() {
    const chartElement = document.getElementById('top-products-chart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        xAxis: {
            type: 'value'
        },
        yAxis: {
            type: 'category',
            data: ['Húng Quế', 'Rau Bina', 'Cà Chua', 'Cà Rốt', 'Xà Lách']
        },
        series: [{
            type: 'bar',
            data: [234, 187, 165, 143, 128],
            itemStyle: {
                color: '#2D5016'
            }
        }]
    };
    
    chart.setOption(option);
    
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

function initializeCustomerChart() {
    const chartElement = document.getElementById('customer-chart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            data: ['Khách hàng mới', 'Khách hàng quay lại', 'Tổng doanh thu']
        },
        xAxis: {
            type: 'category',
            data: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6']
        },
        yAxis: [
            {
                type: 'value',
                name: 'Số lượng',
                position: 'left'
            },
            {
                type: 'value',
                name: 'Doanh thu (triệu)',
                position: 'right'
            }
        ],
        series: [
            {
                name: 'Khách hàng mới',
                type: 'bar',
                data: [45, 38, 52, 61, 48, 55],
                itemStyle: { color: '#3B82F6' }
            },
            {
                name: 'Khách hàng quay lại',
                type: 'bar',
                data: [28, 35, 41, 33, 39, 42],
                itemStyle: { color: '#10B981' }
            },
            {
                name: 'Tổng doanh thu',
                type: 'line',
                yAxisIndex: 1,
                data: [45.2, 52.8, 48.9, 61.2, 58.7, 67.3],
                itemStyle: { color: '#2D5016' }
            }
        ]
    };
    
    chart.setOption(option);
    
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

// Product Management Functions
function showAddProductModal() {
    document.getElementById('add-product-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeAddProductModal() {
    document.getElementById('add-product-modal').classList.add('hidden');
    document.body.style.overflow = 'auto';
    document.getElementById('add-product-form').reset();
}

function handleAddProduct(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const productData = Object.fromEntries(formData);
    
    // Simulate adding product
    showNotification('Sản phẩm đã được thêm thành công!', 'success');
    closeAddProductModal();
    
    // Reload products table
    loadProductsTable();
}

function editProduct(productId) {
    showNotification('Chức năng chỉnh sửa sản phẩm đang được phát triển!', 'info');
}

function deleteProduct(productId) {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
        showNotification('Sản phẩm đã được xóa thành công!', 'success');
        loadProductsTable();
    }
}

function filterProducts() {
    const searchTerm = document.getElementById('product-search').value.toLowerCase();
    const categoryFilter = document.getElementById('product-category-filter').value;
    
    // Filter logic would be implemented here
    showNotification('Đã lọc sản phẩm!', 'info');
}

function exportProducts() {
    showNotification('Đang xuất file Excel...', 'info');
    setTimeout(() => {
        showNotification('Đã xuất file Excel thành công!', 'success');
    }, 1500);
}

// Order Management Functions
function viewOrder(orderId) {
    showNotification(`Xem chi tiết đơn hàng ${orderId}`, 'info');
}

function updateOrderStatus(orderId) {
    showNotification(`Cập nhật trạng thái đơn hàng ${orderId}`, 'info');
}

function cancelOrder(orderId) {
    if (confirm('Bạn có chắc chắn muốn hủy đơn hàng này?')) {
        showNotification(`Đã hủy đơn hàng ${orderId}`, 'success');
        loadOrdersTable();
    }
}

function filterOrders() {
    showNotification('Đã lọc đơn hàng!', 'info');
}

function exportOrders() {
    showNotification('Đang xuất file Excel...', 'info');
    setTimeout(() => {
        showNotification('Đã xuất file Excel thành công!', 'success');
    }, 1500);
}

// User Management Functions
function showAddUserModal() {
    showNotification('Chức năng thêm ngườ dùng đang được phát triển!', 'info');
}

function editUser(userId) {
    showNotification(`Chỉnh sửa ngườ dùng ${userId}`, 'info');
}

function toggleUserStatus(userId) {
    showNotification(`Thay đổi trạng thái ngườ dùng ${userId}`, 'info');
}

function filterUsers() {
    showNotification('Đã lọc ngườ dùng!', 'info');
}

function viewCustomerDetails(customerId) {
    showNotification(`Xem chi tiết khách hàng ${customerId}`, 'info');
    // Có thể mở modal chi tiết khách hàng ở đây
}

function editCustomer(customerId) {
    showNotification(`Chỉnh sửa thông tin khách hàng ${customerId}`, 'info');
}

function toggleCustomerStatus(customerId) {
    showNotification(`Thay đổi trạng thái khách hàng ${customerId}`, 'info');
}

function exportCustomerData() {
    showNotification('Đang xuất dữ liệu khách hàng...', 'info');
    setTimeout(() => {
        showNotification('Đã xuất dữ liệu khách hàng thành công!', 'success');
    }, 1500);
}

// Utility Functions
function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price);
}

function getStatusColor(status) {
    const colors = {
        'pending': 'bg-yellow-100 text-yellow-800',
        'processing': 'bg-blue-100 text-blue-800',
        'shipped': 'bg-purple-100 text-purple-800',
        'delivered': 'bg-green-100 text-green-800',
        'cancelled': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
}

function getStatusText(status) {
    const texts = {
        'pending': 'Chờ xử lý',
        'processing': 'Đang xử lý',
        'shipped': 'Đã gửi',
        'delivered': 'Đã giao',
        'cancelled': 'Đã hủy'
    };
    return texts[status] || status;
}

function getCustomerTypeColor(type) {
    const colors = {
        'new': 'bg-blue-100 text-blue-800',
        'returning': 'bg-green-100 text-green-800',
        'vip': 'bg-purple-100 text-purple-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
}

function getCustomerTypeText(type) {
    const texts = {
        'new': 'Mới',
        'returning': 'Quay Lại',
        'vip': 'VIP'
    };
    return texts[type] || type;
}

function getCategoryText(category) {
    const texts = {
        'vegetables': 'Rau Tươi',
        'root-vegetables': 'Củ Quả',
        'fruits': 'Trái Cây',
        'herbs': 'Thảo Mộc'
    };
    return texts[category] || category;
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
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