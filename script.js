// ===== Pizza Data =====
const pizzas = [
    {
        id: 1,
        name: 'Маргарита',
        description: 'Класична піца з томатами, моцарелою та базиліком',
        price: 189,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        category: 'classic'
    },
    {
        id: 2,
        name: 'Пепероні',
        description: 'Гостра піца з пепероні та сиром',
        price: 219,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        category: 'classic'
    },
    {
        id: 3,
        name: 'Вегетаріанська',
        description: 'Свіжі овочі з моцарелою',
        price: 199,
        image: 'https://images.unsplash.com/photo-1617343251257-b5d709934ddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        category: 'vegetarian'
    },
    {
        id: 4,
        name: 'М\'ясна',
        description: 'Багато м\'яса: салямі, курка, шинка',
        price: 259,
        image: 'https://images.unsplash.com/photo-1700760934249-93efbb574d23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        category: 'meat'
    },
    {
        id: 5,
        name: 'Гавайська',
        description: 'Шинка, ананас та сир',
        price: 229,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        category: 'classic'
    },
    {
        id: 6,
        name: 'Чотири сири',
        description: 'Моцарела, пармезан, горгонзола, рікотта',
        price: 269,
        image: 'https://images.unsplash.com/photo-1595378833483-c995dbe4d74f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
        category: 'classic'
    }
];

// ===== State Management =====
let cart = [];
let currentCategory = 'all';

// ===== DOM Elements =====
const elements = {
    header: document.getElementById('header'),
    themeToggle: document.getElementById('themeToggle'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle'),
    navMenu: document.getElementById('navMenu'),
    cartBtn: document.getElementById('cartBtn'),
    cartBadge: document.getElementById('cartBadge'),
    cartModal: document.getElementById('cartModal'),
    cartOverlay: document.getElementById('cartOverlay'),
    closeCart: document.getElementById('closeCart'),
    cartItems: document.getElementById('cartItems'),
    cartFooter: document.getElementById('cartFooter'),
    totalPrice: document.getElementById('totalPrice'),
    bookingBtn: document.getElementById('bookingBtn'),
    bookingModal: document.getElementById('bookingModal'),
    bookingOverlay: document.getElementById('bookingOverlay'),
    closeBooking: document.getElementById('closeBooking'),
    bookingForm: document.getElementById('bookingForm'),
    pizzaGrid: document.getElementById('pizzaGrid'),
    filterBtns: document.querySelectorAll('.filter-btn')
};

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Load saved theme
    loadTheme();
    
    // Render pizzas
    renderPizzas();
    
    // Initialize map
    initMap();
    
    // Add event listeners
    addEventListeners();
    
    // Load cart from localStorage
    loadCart();
}

// ===== Event Listeners =====
function addEventListeners() {
    // Header scroll effect
    window.addEventListener('scroll', handleScroll);
    
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Mobile menu
    elements.mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    
    // Cart
    elements.cartBtn.addEventListener('click', openCart);
    elements.closeCart.addEventListener('click', closeCart);
    elements.cartOverlay.addEventListener('click', closeCart);
    
    // Booking
    elements.bookingBtn.addEventListener('click', openBooking);
    elements.closeBooking.addEventListener('click', closeBooking);
    elements.bookingOverlay.addEventListener('click', closeBooking);
    elements.bookingForm.addEventListener('submit', handleBookingSubmit);
    
    // Category filters
    elements.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentCategory = btn.dataset.category;
            updateActiveFilter(btn);
            renderPizzas();
        });
    });
    
    // Phone mask
    const phoneInput = document.getElementById('bookingPhone');
    phoneInput.addEventListener('input', handlePhoneInput);
    
    // Set minimum date for booking
    const dateInput = document.getElementById('bookingDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                elements.navMenu.classList.remove('active');
            }
        });
    });
}

// ===== Header Scroll =====
function handleScroll() {
    if (window.scrollY > 50) {
        elements.header.classList.add('scrolled');
    } else {
        elements.header.classList.remove('scrolled');
    }
}

// ===== Theme Toggle =====
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

// ===== Mobile Menu =====
function toggleMobileMenu() {
    elements.navMenu.classList.toggle('active');
}

// ===== Pizza Rendering =====
function renderPizzas() {
    const filteredPizzas = currentCategory === 'all' 
        ? pizzas 
        : pizzas.filter(p => p.category === currentCategory);
    
    elements.pizzaGrid.innerHTML = '';
    
    filteredPizzas.forEach((pizza, index) => {
        const card = createPizzaCard(pizza, index);
        elements.pizzaGrid.appendChild(card);
    });
}

function createPizzaCard(pizza, index) {
    const card = document.createElement('div');
    card.className = 'pizza-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="pizza-image">
            <img src="${pizza.image}" alt="${pizza.name}" loading="lazy">
            <div class="pizza-price-badge">${pizza.price} ₴</div>
        </div>
        <div class="pizza-info">
            <h3 class="pizza-name">${pizza.name}</h3>
            <p class="pizza-description">${pizza.description}</p>
            <button class="add-to-cart-btn" data-id="${pizza.id}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Додати в кошик
            </button>
        </div>
    `;
    
    const addBtn = card.querySelector('.add-to-cart-btn');
    addBtn.addEventListener('click', () => addToCart(pizza.id));
    
    return card;
}

function updateActiveFilter(activeBtn) {
    elements.filterBtns.forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
}

// ===== Cart Management =====
function addToCart(pizzaId) {
    const pizza = pizzas.find(p => p.id === pizzaId);
    if (!pizza) return;
    
    const existingItem = cart.find(item => item.id === pizzaId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...pizza, quantity: 1 });
    }
    
    updateCart();
    saveCart();
    showNotification('Піца додана в кошик!');
}

function removeFromCart(pizzaId) {
    cart = cart.filter(item => item.id !== pizzaId);
    updateCart();
    saveCart();
}

function updateQuantity(pizzaId, delta) {
    const item = cart.find(item => item.id === pizzaId);
    if (!item) return;
    
    item.quantity += delta;
    
    if (item.quantity <= 0) {
        removeFromCart(pizzaId);
    } else {
        updateCart();
        saveCart();
    }
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    elements.cartBadge.textContent = totalItems;
    elements.totalPrice.textContent = `${totalPrice} ₴`;
    
    if (cart.length === 0) {
        elements.cartItems.innerHTML = `
            <div class="empty-cart">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="9" cy="21" r="1"/>
                    <circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                <p>Ваш кошик порожній</p>
            </div>
        `;
        elements.cartFooter.style.display = 'none';
    } else {
        renderCartItems();
        elements.cartFooter.style.display = 'block';
    }
}

function renderCartItems() {
    elements.cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} ₴</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                </button>
                <span class="cart-item-quantity">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"/>
                        <line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                </button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>
        </div>
    `).join('');
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

function openCart() {
    elements.cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    elements.cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Booking Modal =====
function openBooking() {
    elements.bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBooking() {
    elements.bookingModal.classList.remove('active');
    document.body.style.overflow = '';
}

function handleBookingSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('bookingName').value,
        phone: document.getElementById('bookingPhone').value,
        date: document.getElementById('bookingDate').value,
        time: document.getElementById('bookingTime').value,
        guests: document.getElementById('bookingGuests').value
    };
    
    // Format date for display
    const date = new Date(formData.date);
    const dateFormatted = date.toLocaleDateString('uk-UA', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    });
    
    showNotification(
        `Дякуємо, ${formData.name}! Ваше бронювання на ${formData.guests} осіб прийнято на ${dateFormatted} о ${formData.time}. Ми зв'яжемося з вами за номером ${formData.phone}`,
        'success'
    );
    
    closeBooking();
    elements.bookingForm.reset();
}

// ===== Phone Mask =====
function handlePhoneInput(e) {
    const input = e.target;
    let value = input.value.replace(/\D/g, '');
    
    // Remove leading zeros or other digits before 380
    if (value.startsWith('380')) {
        value = value.substring(3);
    } else if (value.startsWith('80')) {
        value = value.substring(2);
    } else if (value.startsWith('0')) {
        value = value.substring(1);
    }
    
    // Limit to 9 digits
    value = value.substring(0, 9);
    
    // Format the number
    let formatted = '+380';
    if (value.length > 0) {
        formatted += ' (' + value.substring(0, 2);
        if (value.length >= 3) {
            formatted += ') ' + value.substring(2, 5);
        }
        if (value.length >= 6) {
            formatted += '-' + value.substring(5, 7);
        }
        if (value.length >= 8) {
            formatted += '-' + value.substring(7, 9);
        }
    }
    
    input.value = formatted;
}

// ===== Notification =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ea580c'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out, slideOutRight 0.3s ease-out 2.7s;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add notification animations to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Map Initialization =====
function initMap() {
    try {
        const map = L.map('map').setView([50.4501, 30.5234], 15);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        const marker = L.marker([50.4501, 30.5234]).addTo(map);
        marker.bindPopup('<b>La Bella Pizza</b><br>вул. Хрещатик, 1').openPopup();
    } catch (error) {
        console.error('Error initializing map:', error);
    }
}

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
});

// ===== Make functions globally available =====
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;

// ===== Service Worker Registration (Optional) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// ===== Console Art =====
console.log('%c🍕 La Bella Pizza', 'font-size: 20px; font-weight: bold; color: #ea580c;');
console.log('%cСтворено з ❤️ для курсової роботи', 'font-size: 12px; color: #6b7280;');
