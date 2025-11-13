# Thiết Kế Giao Diện - App Bán Nông Sản Sạch

## Tổng Quan Thiết Kế

### Màu Sắc Chủ Đạo
- Màu chính: Xanh lá cây tự nhiên (#2D5016, #4A7C59) - thể hiện sự tươi mát và hữu cơ
- Màu phụ: Cam đất (#E67E22, #D35400) - tạo sự ấm áp và thân thiện
- Màu nền: Trắng kem (#FDFEFE, #F8F9FA) - sạch sẽ và dễ nhìn
- Màu văn bản: Xám đậm (#2C3E50, #34495E) - dễ đọc

### Typography
- Font chính: 'Inter' - hiện đại, sạch sẽ, dễ đọc
- Font tiêu đề: 'Playfair Display' - sang trọng cho phần hero
- Font size: 
  - Hero title: 3.5rem
  - Section title: 2.5rem
  - Product title: 1.25rem
  - Body text: 1rem

### Phong Cách Thiết Kế
- Clean & Minimalist - tập trung vào sản phẩm
- Natural & Organic - phản ánh chất lượng nông sản sạch
- Modern E-commerce - chuyên nghiệp và đáng tin cậy
- User-friendly - dễ sử dụng cho mọi lứa tuổi

## Layout & Structure

### Header
- Logo nông sản sạch với biểu tượng lá xanh
- Navigation: Trang chủ, Sản phẩm, Giỏ hàng, Liên hệ
- Search bar nổi bật
- Giỏ hàng với số lượng sản phẩm

### Hero Section
- Background: Hình ảnh nông trại hoặc rau củ tươi
- Heading: "Nông Sản Sạch - Từ Nông Trại Đến Bàn Ăn"
- Subheading: Cam kết chất lượng hữu cơ 100%
- CTA button: "Khám Phá Sản Phẩm"

### Product Sections
- Grid layout 4x4 cho sản phẩm nổi bật
- Card design với hình ảnh lớn, tên sản phẩm, giá
- Filter sidebar: Danh mục, giá, nguồn gốc
- Sort options: Giá, phổ biến, mới nhất

### Interactive Components
- Product quick view modal
- Shopping cart slide-in
- Filter dropdown menus
- Image gallery with zoom
- Quantity selector with animation

### Footer
- Thông tin liên hệ nông trại
- Chính sách và cam kết chất lượng
- Social media links
- Newsletter signup

## Visual Effects & Animation

### Libraries Used
- Anime.js: Hover effects, card animations
- Splide.js: Product image carousel
- ECharts.js: Statistics visualization
- Typed.js: Hero text animation
- GLFX.js: Image processing effects

### Animation Effects
- Stagger animation cho product grid
- Smooth hover transitions
- Parallax scrolling cho hero section
- Loading animations cho images
- Cart add-to-cart feedback

### Hover Effects
- Product card lift và shadow
- Image zoom và overlay
- Button color transitions
- Icon animations

## Mobile Responsive
- Mobile-first design approach
- Touch-friendly interface
- Optimized images for mobile
- Simplified navigation menu
- One-thumb operation friendly