// Premium Dry Fruit E-Commerce Website - Main JavaScript
// Comprehensive functionality for cart, filters, search, and animations

// ===== PRODUCT DATA =====
const products = [
    {
        id: 1,
        name: "Premium California Almonds",
        category: "almonds",
        price: { 250: 12.99, 500: 24.99, 1000: 47.99 },
        image: "https://kimi-web-img.moonshot.cn/img/i.etsystatic.com/466d0df6eff3ca92c4e98ab37dec9c666d3ad15e.jpg",
        description: "Handpicked California almonds, rich in vitamin E and magnesium. Perfect for heart health and brain function.",
        benefits: ["Rich in Vitamin E", "Supports Heart Health", "Boosts Brain Function", "High in Protein"],
        nutrition: { calories: 576, protein: 21, fat: 49, fiber: 12 },
        rating: 4.8,
        inStock: true,
        isNew: false
    },
    {
        id: 2,
        name: "Premium Cashew W180",
        category: "cashews",
        price: { 250: 15.99, 500: 30.99, 1000: 59.99 },
        image: "https://kimi-web-img.moonshot.cn/img/agrifarmcoltd.com/0b7d8366b642cbf121881a5b0753f175dfe47209.jpg",
        description: "Premium W180 grade cashews with creamy texture, rich in iron and healthy fats.",
        benefits: ["Supports Bone Health", "Rich in Iron", "Healthy Fats", "Energy Booster"],
        nutrition: { calories: 553, protein: 18, fat: 44, fiber: 3.3 },
        rating: 4.7,
        inStock: true,
        isNew: true
    },
    {
        id: 3,
        name: "Iranian Pistachios",
        category: "pistachios",
        price: { 250: 18.99, 500: 36.99, 1000: 71.99 },
        image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/0fe26417320b31bd0868147b1f92b8f093e8d6cb.jpg",
        description: "Premium Iranian pistachios, high in protein and fiber. Perfect for weight management.",
        benefits: ["High Protein", "Weight Management", "Improves Digestion", "Rich in Antioxidants"],
        nutrition: { calories: 562, protein: 20, fat: 45, fiber: 10 },
        rating: 4.9,
        inStock: true,
        isNew: false
    },
    {
        id: 4,
        name: "Kashmiri Walnuts",
        category: "walnuts",
        price: { 250: 16.99, 500: 32.99, 1000: 63.99 },
        image: "https://kimi-web-img.moonshot.cn/img/post.healthline.com/01ebefab49297bf755fb04a645e021073083c7a4.jpg",
        description: "Premium Kashmiri walnuts rich in omega-3 fatty acids, perfect for brain health.",
        benefits: ["Omega-3 Rich", "Brain Health", "Reduces Inflammation", "Heart Healthy"],
        nutrition: { calories: 654, protein: 15, fat: 65, fiber: 7 },
        rating: 4.8,
        inStock: true,
        isNew: false
    },
    {
        id: 5,
        name: "Golden Raisins",
        category: "raisins",
        price: { 250: 8.99, 500: 16.99, 1000: 31.99 },
        image: "https://kimi-web-img.moonshot.cn/img/www.gourmetfoodworld.com/efc4f923991e6fd791d3e2bbad96b10b3b9d0216.jpg",
        description: "Premium golden raisins, naturally sweet and rich in iron and antioxidants.",
        benefits: ["Natural Sweetener", "Rich in Iron", "Aids Digestion", "Energy Booster"],
        nutrition: { calories: 299, protein: 3.1, fat: 0.5, fiber: 3.7 },
        rating: 4.6,
        inStock: true,
        isNew: true
    },
    {
        id: 6,
        name: "Premium Mix Dry Fruits",
        category: "mixed",
        price: { 250: 19.99, 500: 38.99, 1000: 74.99 },
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/4265db5bd90197d41148fb3128da284835756116.jpg",
        description: "Perfect blend of premium almonds, cashews, pistachios, and raisins.",
        benefits: ["Complete Nutrition", "Energy Boost", "Heart Healthy", "Convenient Snack"],
        nutrition: { calories: 520, protein: 18, fat: 42, fiber: 8 },
        rating: 4.9,
        inStock: true,
        isNew: false
    },
    {
        id: 7,
        name: "Medjool Dates",
        category: "dates",
        price: { 250: 14.99, 500: 28.99, 1000: 55.99 },
        image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/130f32501d0bf8a38063090ecae9e1ce1527aeb5.jpg",
        description: "Premium Medjool dates, natural sweetener rich in fiber and potassium.",
        benefits: ["Natural Energy", "Rich in Fiber", "Supports Bone Health", "Natural Sweetener"],
        nutrition: { calories: 277, protein: 1.8, fat: 0.2, fiber: 7 },
        rating: 4.7,
        inStock: true,
        isNew: true
    },
    {
        id: 8,
        name: "Dried Figs (Anjeer)",
        category: "figs",
        price: { 250: 13.99, 500: 26.99, 1000: 51.99 },
        image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/3bd4b015cc5e67d1f9a4e63f8f24896777d1fc94.jpg",
        description: "Premium dried figs, rich in calcium and iron. Perfect for digestive health.",
        benefits: ["Rich in Calcium", "Digestive Health", "Natural Sweetener", "High in Fiber"],
        nutrition: { calories: 249, protein: 3.3, fat: 0.9, fiber: 9.8 },
        rating: 4.5,
        inStock: true,
        isNew: false
    },
    {
        id: 9,
        name: "Brazil Nuts",
        category: "brazil",
        price: { 250: 22.99, 500: 44.99, 1000: 87.99 },
        image: "https://kimi-web-img.moonshot.cn/img/blog.nuts.com/2e32066710ede27d4a80049b2274acf573b90ead.jpg",
        description: "Premium Brazil nuts, exceptionally rich in selenium and healthy fats.",
        benefits: ["Rich in Selenium", "Antioxidant Properties", "Heart Healthy", "Supports Thyroid"],
        nutrition: { calories: 656, protein: 14, fat: 66, fiber: 8 },
        rating: 4.6,
        inStock: true,
        isNew: true
    },
    {
        id: 10,
        name: "Premium Gift Pack",
        category: "gifts",
        price: { 1000: 89.99 },
        image: "https://kimi-web-img.moonshot.cn/img/wowbouquet.com/bcf0d4d864db165214fc4401a24c709396ca406c.webp",
        description: "Luxurious gift pack containing premium assortment of dry fruits in elegant packaging.",
        benefits: ["Perfect Gift", "Premium Packaging", "Assorted Varieties", "Special Occasions"],
        nutrition: { calories: 550, protein: 17, fat: 45, fiber: 8 },
        rating: 4.9,
        inStock: true,
        isNew: true
    },
    {
        id: 11,
        name: "Roasted Almonds",
        category: "almonds",
        price: { 250: 13.99, 500: 26.99, 1000: 51.99 },
        image: "https://kimi-web-img.moonshot.cn/img/arigafoods.com/43fa5d8d5273d6f5da7f179c4879347df671888c.jpg",
        description: "Premium roasted almonds with natural seasoning, perfect crunchy snack.",
        benefits: ["Crunchy Texture", "Natural Seasoning", "Protein Rich", "Energy Boost"],
        nutrition: { calories: 589, protein: 22, fat: 51, fiber: 11 },
        rating: 4.7,
        inStock: true,
        isNew: false
    },
    {
        id: 12,
        name: "Salted Pistachios",
        category: "pistachios",
        price: { 250: 17.99, 500: 34.99, 1000: 67.99 },
        image: "https://kimi-web-img.moonshot.cn/img/nutspick.co.uk/0b7ef337efef1d3513a2be0e78bccb983436d53c.webp",
        description: "Premium salted pistachios, lightly roasted with natural sea salt.",
        benefits: ["Lightly Salted", "Roasted Perfection", "High Protein", "Fiber Rich"],
        nutrition: { calories: 568, protein: 21, fat: 46, fiber: 9 },
        rating: 4.8,
        inStock: true,
        isNew: false
    },
    {
        id: 13,
        name: "Honey Glazed Cashews",
        category: "cashews",
        price: { 250: 17.99, 500: 34.99, 1000: 67.99 },
        image: "https://kimi-web-img.moonshot.cn/img/i.etsystatic.com/2eb2d19c6b7b2d118dbd3c0938ddf173ab72a9a4.jpg",
        description: "Premium cashews glazed with natural honey, perfect sweet and savory balance.",
        benefits: ["Honey Glazed", "Sweet & Savory", "Natural Sweetener", "Energy Boost"],
        nutrition: { calories: 582, protein: 16, fat: 46, fiber: 3 },
        rating: 4.6,
        inStock: true,
        isNew: true
    },
    {
        id: 14,
        name: "Organic Walnuts",
        category: "walnuts",
        price: { 250: 18.99, 500: 36.99, 1000: 71.99 },
        image: "https://kimi-web-img.moonshot.cn/img/www.eatingwell.com/fbdbf8331475374d9637ba71ad31d6bf88c7bec9.jpg",
        description: "Certified organic walnuts, grown without pesticides or chemicals.",
        benefits: ["Certified Organic", "No Chemicals", "Omega-3 Rich", "Brain Health"],
        nutrition: { calories: 654, protein: 15, fat: 65, fiber: 7 },
        rating: 4.9,
        inStock: true,
        isNew: false
    },
    {
        id: 15,
        name: "Black Raisins",
        category: "raisins",
        price: { 250: 9.99, 500: 18.99, 1000: 35.99 },
        image: "https://kimi-web-img.moonshot.cn/img/batesnutfarm.biz/8aaa97f44643bc367cad8f80f92adad92d75cc2c.jpg",
        description: "Premium black raisins, naturally dried with intense sweet flavor.",
        benefits: ["Natural Sweetness", "Rich in Iron", "Antioxidants", "Digestive Health"],
        nutrition: { calories: 299, protein: 3.1, fat: 0.5, fiber: 3.7 },
        rating: 4.5,
        inStock: true,
        isNew: false
    },
    {
        id: 16,
        name: "Premium Dry Fruit Collection",
        category: "gifts",
        price: { 1500: 129.99 },
        image: "https://kimi-web-img.moonshot.cn/img/wowbouquet.com/c1e77cc42dc7b62e20727e700623f20d6646198d.webp",
        description: "Ultimate premium collection featuring our finest dry fruits in luxury packaging.",
        benefits: ["Luxury Collection", "Premium Packaging", "Perfect Gift", "Assorted Premium Varieties"],
        nutrition: { calories: 545, protein: 18, fat: 44, fiber: 8 },
        rating: 5.0,
        inStock: true,
        isNew: true
    },
    {
        id: 17,
        name: "Mamra Almonds",
        category: "almonds",
        price: { 250: 24.99, 500: 48.99, 1000: 94.99 },
        image: "https://kimi-web-img.moonshot.cn/img/tassyam.com/30353cf7d176b8aa2dd78ab59b770aa6dbd3555d.jpg",
        description: "Premium Mamra almonds from Iran, known for their superior quality and taste.",
        benefits: ["Premium Quality", "Iranian Origin", "Superior Taste", "High Nutrition"],
        nutrition: { calories: 598, protein: 23, fat: 52, fiber: 12 },
        rating: 4.9,
        inStock: true,
        isNew: false
    },
    {
        id: 18,
        name: "Premium Mix Nuts",
        category: "mixed",
        price: { 250: 21.99, 500: 42.99, 1000: 82.99 },
        image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/560e1dad0c0512f4b1d941c3bafe260cabe1cfe3.jpg",
        description: "Premium mix of almonds, cashews, pistachios, and walnuts with perfect balance.",
        benefits: ["Perfect Balance", "Premium Mix", "Complete Nutrition", "Gourmet Quality"],
        nutrition: { calories: 585, protein: 19, fat: 48, fiber: 9 },
        rating: 4.8,
        inStock: true,
        isNew: true
    },
    {
        id: 19,
        name: "Dried Apricots",
        category: "apricots",
        price: { 250: 11.99, 500: 22.99, 1000: 43.99 },
        image: "https://kimi-web-img.moonshot.cn/img/cdn10.bigcommerce.com/210ecdbd0f89bf68e37f8bee2ef6b145f8cf3920.jpg",
        description: "Premium dried apricots, naturally sweet and rich in vitamin A and fiber.",
        benefits: ["Rich in Vitamin A", "Natural Sweetness", "High Fiber", "Antioxidants"],
        nutrition: { calories: 241, protein: 3.4, fat: 0.5, fiber: 7 },
        rating: 4.6,
        inStock: true,
        isNew: false
    },
    {
        id: 20,
        name: "Pine Nuts",
        category: "pine",
        price: { 100: 18.99, 250: 44.99 },
        image: "https://kimi-web-img.moonshot.cn/img/static3.webx.pk/4fe872fe8c7c40f93109e74615940b66d814fc70.jpg",
        description: "Premium pine nuts, perfect for cooking and rich in healthy fats.",
        benefits: ["Culinary Use", "Healthy Fats", "Protein Rich", "Energy Boost"],
        nutrition: { calories: 673, protein: 14, fat: 68, fiber: 4 },
        rating: 4.7,
        inStock: true,
        isNew: true
    }
];

// ===== GLOBAL STATE =====
let cart = JSON.parse(localStorage.getItem('dryFruitCart')) || [];
let currentProduct = null;
let filteredProducts = [...products];

// ===== UTILITY FUNCTIONS =====
function saveCartToStorage() {
    localStorage.setItem('dryFruitCart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = cartCount;
        element.style.display = cartCount > 0 ? 'block' : 'none';
    });
}

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#8B9A7A' : '#e74c3c'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== SHOPPING CART FUNCTIONS =====
function addToCart(productId, weight, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId && item.weight === weight);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price[weight],
            weight: weight,
            quantity: quantity,
            image: product.image
        });
    }
    
    saveCartToStorage();
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
    
    // Animate cart icon
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.style.animation = 'bounce 0.5s ease';
        setTimeout(() => cartIcon.style.animation = '', 500);
    }
}

function removeFromCart(productId, weight) {
    cart = cart.filter(item => !(item.id === productId && item.weight === weight));
    saveCartToStorage();
    updateCartCount();
    renderCart();
}

function updateQuantity(productId, weight, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId, weight);
        return;
    }
    
    const item = cart.find(item => item.id === productId && item.weight === weight);
    if (item) {
        item.quantity = newQuantity;
        saveCartToStorage();
        updateCartCount();
        renderCart();
    }
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// ===== PRODUCT FILTERING & SEARCH =====
function filterProducts(category = 'all', priceRange = [0, 100], searchTerm = '') {
    filteredProducts = products.filter(product => {
        const matchesCategory = category === 'all' || product.category === category;
        const minPrice = Math.min(...Object.values(product.price));
        const matchesPrice = minPrice >= priceRange[0] && minPrice <= priceRange[1];
        const matchesSearch = searchTerm === '' || 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase());
        
        return matchesCategory && matchesPrice && matchesSearch;
    });
    
    renderProducts();
}

function sortProducts(sortBy) {
    switch (sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => Math.min(...Object.values(a.price)) - Math.min(...Object.values(b.price)));
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => Math.max(...Object.values(b.price)) - Math.max(...Object.values(a.price)));
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.isNew - a.isNew);
            break;
        default:
            filteredProducts.sort((a, b) => a.id - b.id);
    }
    renderProducts();
}

// ===== RENDERING FUNCTIONS =====
function renderProducts() {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    productGrid.innerHTML = filteredProducts.map(product => {
        const minPrice = Math.min(...Object.values(product.price));
        const maxPrice = Math.max(...Object.values(product.price));
        const priceDisplay = minPrice === maxPrice ? 
            formatPrice(minPrice) : 
            `${formatPrice(minPrice)} - ${formatPrice(maxPrice)}`;
        
        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    ${product.isNew ? '<span class="new-badge">New</span>' : ''}
                    <div class="product-overlay">
                        <button class="quick-view-btn" onclick="quickViewProduct(${product.id})">
                            Quick View
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        ${generateStars(product.rating)}
                        <span class="rating-text">(${product.rating})</span>
                    </div>
                    <p class="product-price">${priceDisplay}</p>
                    <div class="weight-options">
                        ${Object.keys(product.price).map(weight => `
                            <button class="weight-btn" onclick="selectWeight(${product.id}, ${weight})">
                                ${weight}g
                            </button>
                        `).join('')}
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id}, ${Object.keys(product.price)[0]})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    // Add hover animations
    addProductHoverEffects();
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItems || !cartTotal) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = formatPrice(0);
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-weight">${item.weight}g</p>
                <p class="cart-item-price">${formatPrice(item.price)}</p>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.weight}, ${item.quantity - 1})">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.weight}, ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id}, ${item.weight})">×</button>
        </div>
    `).join('');
    
    cartTotal.textContent = formatPrice(getCartTotal());
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star filled">★</span>';
    }
    if (hasHalfStar) {
        stars += '<span class="star half">★</span>';
    }
    for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
        stars += '<span class="star">★</span>';
    }
    
    return stars;
}

// ===== ANIMATION & INTERACTION FUNCTIONS =====
function addProductHoverEffects() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            anime({
                targets: card,
                scale: 1.02,
                boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            anime({
                targets: card,
                scale: 1,
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
    });
}

function initializeAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [20, 0],
                    duration: 600,
                    easing: 'easeOutCubic',
                    delay: anime.stagger(100)
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

function initializeHeroAnimations() {
    // Typewriter effect for hero text
    const heroText = document.querySelector('.hero-text');
    if (heroText && typeof Typed !== 'undefined') {
        new Typed('.hero-text', {
            strings: [
                'Pure, Premium & Healthy Dry Fruits',
                'Nature\'s Finest Nutrition Delivered Fresh',
                'Premium Quality, Unmatched Taste'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// ===== EVENT LISTENERS & INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize cart count
    updateCartCount();
    
    // Initialize animations
    initializeAnimations();
    initializeHeroAnimations();
    
    // Initialize product grid if on products page
    if (document.getElementById('product-grid')) {
        renderProducts();
    }
    
    // Initialize cart if on cart page
    if (document.getElementById('cart-items')) {
        renderCart();
    }
    
    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value;
            filterProducts('all', [0, 100], searchTerm);
        });
    }
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.dataset.category;
            filterProducts(category);
        });
    });
    
    // Sort dropdown
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            sortProducts(e.target.value);
        });
    }
});

// ===== GLOBAL FUNCTIONS (called from HTML) =====
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.selectWeight = function(productId, weight) {
    // Update selected weight button
    const productCard = document.querySelector(`[data-product-id="${productId}"]`);
    if (productCard) {
        const weightButtons = productCard.querySelectorAll('.weight-btn');
        weightButtons.forEach(btn => {
            btn.classList.remove('selected');
            if (btn.textContent.trim() === `${weight}g`) {
                btn.classList.add('selected');
            }
        });
    }
};

window.quickViewProduct = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Create and show modal (simplified version)
    showNotification(`Viewing ${product.name} - Full details available on product page`);
};

// ===== CSS ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes bounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
    
    .notification {
        animation: slideIn 0.3s ease;
    }
    
    .product-card {
        transition: all 0.3s ease;
    }
    
    .weight-btn.selected {
        background-color: #8B9A7A;
        color: white;
    }
`;
document.head.appendChild(style);