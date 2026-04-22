/* ===========================
   NOVA STORE — JavaScript
   Full E-commerce Ecosystem
   =========================== */

// === PRODUCT DATABASE === //
const PRODUCTS = [
    { id:1,  name:'Sony WH-1000XM5',        brand:'Sony',           category:'electronics', price:279, originalPrice:349, discount:20, rating:4.9, reviews:3241, badge:'bestseller', img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', isNew:false, isSale:true,  colors:['#000','#8B7355'], sizes:[] },
    { id:2,  name:'Air Max Pulse',           brand:'Nike',           category:'footwear',    price:129, originalPrice:170, discount:24, rating:4.7, reviews:912,  badge:'new',        img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', isNew:true,  isSale:false, colors:['#fff','#000','#e8002d'], sizes:['US 7','US 8','US 9','US 10','US 11'] },
    { id:3,  name:'Apple Watch Series 10',   brand:'Apple',          category:'electronics', price:399, originalPrice:429, discount:7,  rating:4.9, reviews:5108, badge:'hot',        img:'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80', isNew:false, isSale:true,  colors:['#c0c0c0','#000','#d4af37'], sizes:['41mm','45mm'] },
    { id:4,  name:'Leather Biker Jacket',    brand:'Premium Co.',    category:'fashion',     price:199, originalPrice:280, discount:29, rating:4.6, reviews:428,  badge:'sale',       img:'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80', isNew:false, isSale:true,  colors:['#000','#3B1F0D'], sizes:['S','M','L','XL','XXL'] },
    { id:5,  name:'Ray-Ban Aviator Classic', brand:'Ray-Ban',        category:'accessories', price:149, originalPrice:189, discount:21, rating:4.8, reviews:1567, badge:'bestseller', img:'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80', isNew:false, isSale:true,  colors:['#d4af37','#C0C0C0'], sizes:[] },
    { id:6,  name:'Vitamin C Brightening Serum', brand:'Glow Lab',  category:'skincare',    price:49,  originalPrice:79,  discount:38, rating:4.7, reviews:2891, badge:'hot',        img:'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80', isNew:false, isSale:true,  colors:[], sizes:[] },
    { id:7,  name:'Sennheiser Momentum 4',   brand:'Sennheiser',     category:'electronics', price:249, originalPrice:280, discount:11, rating:4.8, reviews:774,  badge:'new',        img:'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80', isNew:true,  isSale:false, colors:['#000','#F5F5F0'], sizes:[] },
    { id:8,  name:'Chunky Platform Boots',   brand:'Dr. Martens',    category:'footwear',    price:159, originalPrice:200, discount:20, rating:4.5, reviews:349,  badge:'new',        img:'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&q=80', isNew:true,  isSale:false, colors:['#000','#3B1F0D'], sizes:['UK 5','UK 6','UK 7','UK 8','UK 9'] },
    { id:9,  name:'Oversized Linen Blazer',  brand:'Zara',           category:'fashion',     price:89,  originalPrice:120, discount:26, rating:4.4, reviews:621,  badge:'sale',       img:'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80', isNew:false, isSale:true,  colors:['#000','#1a237e','#B0956F'], sizes:['XS','S','M','L','XL'] },
    { id:10, name:'Hydro Flask 32oz',        brand:'Hydro Flask',    category:'accessories', price:44,  originalPrice:55,  discount:20, rating:4.8, reviews:4120, badge:'bestseller', img:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80', isNew:false, isSale:true,  colors:['#000','#fff','#e8002d','#28a745'], sizes:[] },
    { id:11, name:'iPad Pro M4 11"',          brand:'Apple',          category:'electronics', price:999, originalPrice:1099,discount:9,  rating:4.9, reviews:2230, badge:'new',        img:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=80', isNew:true,  isSale:false, colors:['#C0C0C0','#808080'], sizes:['11"','13"'] },
    { id:12, name:'Retinol Night Cream',     brand:'CeraVe',         category:'skincare',    price:24,  originalPrice:35,  discount:31, rating:4.6, reviews:5441, badge:'hot',        img:'https://images.unsplash.com/photo-1556228852-80b6e5eeff06?w=500&q=80', isNew:false, isSale:true,  colors:[], sizes:[] },
    { id:13, name:'Cargo Linen Trousers',    brand:'& Other Stories', category:'fashion',    price:69,  originalPrice:89,  discount:22, rating:4.5, reviews:287,  badge:'new',        img:'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=80', isNew:true,  isSale:false, colors:['#F5DEB3','#808080','#000'], sizes:['XS','S','M','L','XL'] },
    { id:14, name:'Fossil Gen 6 Smartwatch', brand:'Fossil',         category:'accessories', price:195, originalPrice:245, discount:20, rating:4.4, reviews:519,  badge:'sale',       img:'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&q=80', isNew:false, isSale:true,  colors:['#C0C0C0','#d4af37'], sizes:[] },
    { id:15, name:'New Balance 990v6',       brand:'New Balance',    category:'footwear',    price:175, originalPrice:200, discount:13, rating:4.7, reviews:861,  badge:'hot',        img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&q=80', isNew:false, isSale:true,  colors:['#808080','#000'], sizes:['US 7','US 8','US 9','US 10'] },
    { id:16, name:'SPF 50 Sunscreen Serum',  brand:'ISDIN',          category:'skincare',    price:32,  originalPrice:42,  discount:24, rating:4.9, reviews:7823, badge:'bestseller', img:'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=500&q=80', isNew:false, isSale:true,  colors:[], sizes:[] },
];

const FLASH_PRODUCTS = [
    { id:'f1', name:'Beats Studio Pro',      img:'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&q=80', currentPrice:179, oldPrice:349, discount:49, stockPercent:35 },
    { id:'f2', name:'Jordan 1 High Retro',   img:'https://images.unsplash.com/photo-1556906781-9a412961d28e?w=400&q=80', currentPrice:89,  oldPrice:190, discount:53, stockPercent:20 },
    { id:'f3', name:'Samsung Galaxy Tab S9', img:'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&q=80', currentPrice:299, oldPrice:599, discount:50, stockPercent:60 },
    { id:'f4', name:'Classic Bomber Jacket', img:'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=400&q=80', currentPrice:59,  oldPrice:145, discount:59, stockPercent:15 },
];

// === STATE === //
let cart = JSON.parse(localStorage.getItem('nova_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('nova_wish') || '[]');
let currentCategory = 'all';
let currentSort = 'default';
let currentView = 'grid';
let currentSearch = '';
let heroSlide = 0;
const totalSlides = document.querySelectorAll('.hero-slide').length;

// === INIT === //
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderFlashProducts();
    renderCartUI();
    renderWishlistUI();
    startCarousel();
    buildDots();
    startCountdown();
    initScroll();
});

// === RENDER PRODUCTS === //
function getFilteredProducts() {
    let products = [...PRODUCTS];
    if (currentCategory !== 'all') {
        products = products.filter(p => p.category === currentCategory);
    }
    if (currentSearch.length > 1) {
        const q = currentSearch.toLowerCase();
        products = products.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
    }
    const sort = currentSort;
    if (sort === 'price-low') products.sort((a,b) => a.price - b.price);
    else if (sort === 'price-high') products.sort((a,b) => b.price - a.price);
    else if (sort === 'rating') products.sort((a,b) => b.rating - a.rating);
    else if (sort === 'newest') products = products.filter(p => p.isNew).concat(products.filter(p => !p.isNew));
    return products;
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');
    const count = document.getElementById('productCount');
    const products = getFilteredProducts();

    if (products.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        count.textContent = '';
        return;
    }
    noResults.style.display = 'none';
    count.textContent = `${products.length} product${products.length !== 1 ? 's' : ''} found`;

    if (currentCategory !== 'all' || currentSearch) {
        document.getElementById('sectionTitle').textContent =
            currentSearch ? `Results for "${currentSearch}"` :
            currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1);
    } else {
        document.getElementById('sectionTitle').textContent = 'Featured Products';
    }

    grid.innerHTML = products.map(p => productCard(p)).join('');
    grid.className = `products-grid${currentView === 'list' ? ' list-view' : ''}`;
}

function productCard(p) {
    const isWished = wishlist.some(w => w.id === p.id);
    const badgeColor = {sale:'badge-sale',new:'badge-new',hot:'badge-hot',bestseller:'badge-bestseller'}[p.badge] || '';
    return `
    <div class="product-card" data-id="${p.id}">
        <div class="product-image" onclick="openQuickView(${p.id})">
            <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
            <div class="img-fallback" style="display:none;width:100%;height:100%;align-items:center;justify-content:center;font-size:3rem;background:#f3f4f6;">📦</div>
            <div class="product-badge ${badgeColor}">${p.badge === 'bestseller' ? '★ Best Seller' : p.badge.toUpperCase()}</div>
            <div class="product-actions">
                <button class="action-icon ${isWished ? 'wishlisted' : ''}" onclick="event.stopPropagation();toggleWishlistItem(${p.id})" title="Wishlist">
                    <i class="${isWished ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <button class="action-icon" onclick="event.stopPropagation();openQuickView(${p.id})" title="Quick View">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
            <button class="quick-view-btn" onclick="openQuickView(${p.id})">Quick View</button>
        </div>
        <div class="product-info">
            <div class="product-brand">${p.brand}</div>
            <div class="product-name">${p.name}</div>
            <div class="product-rating">
                <div class="stars">${renderStars(p.rating)}</div>
                <span class="rating-count">(${p.reviews.toLocaleString()})</span>
            </div>
            <div class="product-price">
                <span class="price-current">$${p.price}</span>
                ${p.originalPrice ? `<span class="price-original">$${p.originalPrice}</span><span class="price-discount">-${p.discount}%</span>` : ''}
            </div>
            <button class="btn btn-primary btn-add btn-sm" onclick="addToCart(${p.id})">
                <i class="fas fa-bag-shopping"></i> Add to Cart
            </button>
        </div>
    </div>`;
}

function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let s = '';
    for (let i = 0; i < full; i++) s += '★';
    if (half) s += '½';
    return s;
}

// === QUICK VIEW === //
function openQuickView(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const modal = document.getElementById('quickViewModal');
    const overlay = document.getElementById('modalOverlay');
    const sizeOptions = p.sizes.length ? `
        <div class="size-selector">
            <div class="selector-label">Size</div>
            <div class="size-options">${p.sizes.map(s => `<div class="size-option">${s}</div>`).join('')}</div>
        </div>` : '';
    const colorOptions = p.colors.length ? `
        <div class="color-selector">
            <div class="selector-label">Color</div>
            <div class="color-options">${p.colors.map(c => `<div class="color-option" style="background:${c}"></div>`).join('')}</div>
        </div>` : '';
    document.getElementById('modalContent').innerHTML = `
        <div class="modal-image"><img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;border-radius:16px 0 0 16px;"></div>
        <div class="modal-details">
            <div class="product-brand">${p.brand}</div>
            <h2>${p.name}</h2>
            <div class="product-rating">
                <div class="stars">${renderStars(p.rating)}</div>
                <span class="rating-count">${p.rating} · ${p.reviews.toLocaleString()} reviews</span>
            </div>
            <div class="modal-price product-price">
                <span class="price-current">$${p.price}</span>
                ${p.originalPrice ? `<span class="price-original">$${p.originalPrice}</span><span class="price-discount">-${p.discount}% OFF</span>` : ''}
            </div>
            <p class="modal-description">Premium quality ${p.name} from ${p.brand}. Crafted for the modern lifestyle with exceptional materials and design. 30-day returns, free worldwide shipping over $50.</p>
            ${sizeOptions}
            ${colorOptions}
            <button class="btn btn-primary btn-full modal-add-to-cart" onclick="addToCart(${p.id});closeModal();">
                <i class="fas fa-bag-shopping"></i> Add to Cart — $${p.price}
            </button>
        </div>`;
    // Size selection
    modal.querySelectorAll('.size-option').forEach(opt => {
        opt.addEventListener('click', () => {
            modal.querySelectorAll('.size-option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
        });
    });
    modal.querySelectorAll('.color-option').forEach(opt => {
        opt.addEventListener('click', () => {
            modal.querySelectorAll('.color-option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
        });
    });
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

// === CART === //
function addToCart(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const existing = cart.find(c => c.id === id);
    if (existing) { existing.qty++; }
    else { cart.push({ id, name: p.name, brand: p.brand, price: p.price, img: p.img, qty: 1 }); }
    saveCart();
    renderCartUI();
    showToast('🛍️', 'Added to cart!', p.name);
    animateCartIcon();
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveCart();
    renderCartUI();
}

function updateQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else { saveCart(); renderCartUI(); }
}

function saveCart() {
    localStorage.setItem('nova_cart', JSON.stringify(cart));
}

function renderCartUI() {
    const total = cart.reduce((sum, c) => sum + c.qty, 0);
    const badge = document.getElementById('cartBadge');
    const count = document.getElementById('cartCount');
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
    count.textContent = total;

    const itemsEl = document.getElementById('cartItems');
    const emptyEl = document.getElementById('cartEmpty');
    const footerEl = document.getElementById('cartFooter');

    if (cart.length === 0) {
        emptyEl.style.display = 'flex';
        footerEl.style.display = 'none';
        itemsEl.innerHTML = '';
        itemsEl.appendChild(emptyEl);
        return;
    }
    emptyEl.style.display = 'none';
    footerEl.style.display = 'block';

    const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
    document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cartTotal').textContent = `$${subtotal.toFixed(2)}`;

    itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-img"><img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;"></div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                <div class="qty-control">
                    <button class="qty-btn" onclick="updateQty(${item.id},-1)">−</button>
                    <span class="qty-num">${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id},1)">+</button>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </div>`).join('');
}

function openCart() {
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeCart() {
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('overlay').classList.remove('active');
    document.body.style.overflow = '';
}

function animateCartIcon() {
    const btn = document.querySelector('.cart-toggle');
    btn.style.transform = 'scale(1.3)';
    setTimeout(() => btn.style.transform = '', 300);
}

// === WISHLIST === //
function toggleWishlistItem(id) {
    const p = PRODUCTS.find(x => x.id === id);
    const idx = wishlist.findIndex(w => w.id === id);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        showToast('💔', 'Removed from wishlist', p.name);
    } else {
        wishlist.push({ id, name: p.name, brand: p.brand, price: p.price, img: p.img });
        showToast('❤️', 'Added to wishlist!', p.name);
    }
    localStorage.setItem('nova_wish', JSON.stringify(wishlist));
    renderWishlistUI();
    renderProducts(); // update heart icons
}

function renderWishlistUI() {
    const total = wishlist.length;
    const badge = document.getElementById('wishBadge');
    const count = document.getElementById('wishCount');
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
    count.textContent = total;

    const itemsEl = document.getElementById('wishItems');
    const emptyEl = document.getElementById('wishEmpty');
    if (wishlist.length === 0) {
        emptyEl.style.display = 'flex';
        itemsEl.innerHTML = '';
        itemsEl.appendChild(emptyEl);
        return;
    }
    emptyEl.style.display = 'none';
    itemsEl.innerHTML = wishlist.map(item => `
        <div class="cart-item">
            <div class="cart-item-img"><img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;"></div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
                <div class="qty-control">
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${item.id})">Add to Cart</button>
                    <button class="cart-item-remove" onclick="toggleWishlistItem(${item.id})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </div>`).join('');
}

function toggleWishlist() {
    document.getElementById('wishDrawer').classList.toggle('open');
    document.getElementById('wishOverlay').classList.toggle('active');
    document.body.style.overflow = document.getElementById('wishDrawer').classList.contains('open') ? 'hidden' : '';
}
function closeWishlist() {
    document.getElementById('wishDrawer').classList.remove('open');
    document.getElementById('wishOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

// === FILTERS === //
function filterByCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('.cat-link').forEach(l => l.classList.toggle('active', l.dataset.cat === cat));
    const sec = document.getElementById('products');
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    renderProducts();
}

function filterProducts() {
    currentSearch = document.getElementById('searchInput').value.trim();
    renderProducts();
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    currentSearch = '';
    renderProducts();
}

function sortProducts() {
    currentSort = document.getElementById('sortSelect').value;
    renderProducts();
}

function clearFilters() {
    currentCategory = 'all';
    currentSearch = '';
    currentSort = 'default';
    document.getElementById('searchInput').value = '';
    document.getElementById('sortSelect').value = 'default';
    document.querySelectorAll('.cat-link').forEach(l => l.classList.toggle('active', l.dataset.cat === 'all'));
    renderProducts();
}

function setView(view) {
    currentView = view;
    document.getElementById('gridViewBtn').classList.toggle('active', view === 'grid');
    document.getElementById('listViewBtn').classList.toggle('active', view === 'list');
    renderProducts();
}

// === FLASH PRODUCTS === //
function renderFlashProducts() {
    document.getElementById('flashProducts').innerHTML = FLASH_PRODUCTS.map(p => `
        <div class="flash-card">
            <div class="flash-img"><img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;border-radius:12px 12px 0 0;"></div>
            <div class="flash-body">
            <div class="flash-name">${p.name}</div>
            <div class="flash-prices">
                <span class="flash-price-current">$${p.currentPrice}</span>
                <span class="flash-price-old">$${p.oldPrice}</span>
            </div>
            <div class="flash-progress"><div class="flash-bar" style="width:${p.stockPercent}%"></div></div>
            <div class="flash-stock">Only ${p.stockPercent}% left — selling fast!</div>
            <button class="btn btn-primary btn-sm" onclick="showToast('🔥','Added!','${p.name} added to cart')">
                <i class="fas fa-bolt"></i> Grab Deal
            </button>
            </div>
        </div>`).join('');
}

// === CAROUSEL === //
let carouselTimer;
function buildDots() {
    const dotsEl = document.getElementById('carouselDots');
    dotsEl.innerHTML = Array.from({length: totalSlides}, (_,i) =>
        `<button class="dot${i===0?' active':''}" onclick="goToSlide(${i})"></button>`).join('');
}
function goToSlide(n) {
    document.querySelectorAll('.hero-slide').forEach((s,i) => s.classList.toggle('active', i===n));
    document.querySelectorAll('.dot').forEach((d,i) => d.classList.toggle('active', i===n));
    heroSlide = n;
}
function nextSlide() { goToSlide((heroSlide+1) % totalSlides); }
function prevSlide() { goToSlide((heroSlide - 1 + totalSlides) % totalSlides); }
function startCarousel() {
    carouselTimer = setInterval(nextSlide, 4500);
    document.querySelector('.hero-section').addEventListener('mouseenter', () => clearInterval(carouselTimer));
    document.querySelector('.hero-section').addEventListener('mouseleave', () => { carouselTimer = setInterval(nextSlide, 4500); });
}

// === COUNTDOWN === //
function startCountdown() {
    let end = new Date();
    end.setHours(end.getHours() + 11, end.getMinutes() + 37, end.getSeconds() + 20);
    function tick() {
        const diff = end - new Date();
        if (diff <= 0) { end = new Date(); end.setHours(end.getHours() + 23); }
        const h = String(Math.floor(diff/3600000)).padStart(2,'0');
        const m = String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
        const s = String(Math.floor((diff%60000)/1000)).padStart(2,'0');
        document.getElementById('countH').textContent = h;
        document.getElementById('countM').textContent = m;
        document.getElementById('countS').textContent = s;
    }
    tick();
    setInterval(tick, 1000);
}

// === TOAST === //
function showToast(emoji, title, msg) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-emoji">${emoji}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-msg">${msg}</div>
        </div>
        <button class="toast-close" onclick="removeToast(this.parentElement)">×</button>`;
    container.appendChild(toast);
    setTimeout(() => removeToast(toast), 3500);
}
function removeToast(t) {
    if (!t || !t.parentElement) return;
    t.classList.add('removing');
    setTimeout(() => t.remove(), 300);
}

// === NEWSLETTER === //
function subscribeNewsletter(e) {
    e.preventDefault();
    const input = e.target.querySelector('input');
    showToast('🎉','Subscribed!', `${input.value} — check your inbox for your 20% code!`);
    input.value = '';
}

// === SCROLL EFFECTS === //
function initScroll() {
    const header = document.getElementById('header');
    const btt = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
        btt.classList.toggle('visible', window.scrollY > 400);
    });
}

// === MOBILE MENU === //
function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
}

// Mobile menu outside click
document.addEventListener('click', e => {
    const menu = document.getElementById('mobileMenu');
    const hamburger = document.getElementById('hamburger');
    if (menu.classList.contains('open') && !menu.contains(e.target) && !hamburger.contains(e.target)) {
        menu.classList.remove('open');
    }
});

// === KEYBOARD SUPPORT === //
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeCart(); closeModal(); closeWishlist();
        document.getElementById('mobileMenu').classList.remove('open');
    }
    if (e.key === 'ArrowRight' && document.querySelector('.hero-section:hover')) nextSlide();
    if (e.key === 'ArrowLeft' && document.querySelector('.hero-section:hover')) prevSlide();
});
