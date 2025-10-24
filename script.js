// Sample book data
const booksData = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 12.99,
        originalPrice: 15.99,
        rating: 4.5,
        reviews: 1234,
        category: "fiction",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop",
        badge: "Bestseller",
        description: "A classic American novel set in the Jazz Age."
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        price: 14.99,
        originalPrice: 18.99,
        rating: 4.8,
        reviews: 2156,
        category: "fiction",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
        badge: "Classic",
        description: "A gripping tale of racial injustice and childhood innocence."
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        price: 13.99,
        originalPrice: 16.99,
        rating: 4.6,
        reviews: 1890,
        category: "sci-fi",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
        badge: "New",
        description: "A dystopian social science fiction novel."
    },
    {
        id: 4,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        price: 11.99,
        originalPrice: 14.99,
        rating: 4.7,
        reviews: 1678,
        category: "romance",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop",
        badge: "Sale",
        description: "A romantic novel of manners written by Jane Austen."
    },
    {
        id: 5,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        price: 13.49,
        originalPrice: 15.99,
        rating: 4.3,
        reviews: 1456,
        category: "fiction",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
        badge: "Bestseller",
        description: "A controversial novel about teenage rebellion."
    },
    {
        id: 6,
        title: "The Da Vinci Code",
        author: "Dan Brown",
        price: 15.99,
        originalPrice: 19.99,
        rating: 4.2,
        reviews: 2345,
        category: "mystery",
        image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop",
        badge: "Bestseller",
        description: "A mystery thriller novel by Dan Brown."
    },
    {
        id: 7,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        price: 16.99,
        originalPrice: 21.99,
        rating: 4.9,
        reviews: 3456,
        category: "non-fiction",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
        badge: "New",
        description: "A brief history of humankind."
    },
    {
        id: 8,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        price: 14.49,
        originalPrice: 17.99,
        rating: 4.4,
        reviews: 1876,
        category: "mystery",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
        badge: "Sale",
        description: "A psychological thriller about a woman who refuses to speak."
    },
    {
        id: 9,
        title: "Becoming",
        author: "Michelle Obama",
        price: 18.99,
        originalPrice: 24.99,
        rating: 4.8,
        reviews: 4567,
        category: "biography",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop",
        badge: "Bestseller",
        description: "An intimate memoir by the former First Lady."
    },
    {
        id: 10,
        title: "Dune",
        author: "Frank Herbert",
        price: 17.99,
        originalPrice: 22.99,
        rating: 4.6,
        reviews: 2134,
        category: "sci-fi",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
        badge: "Classic",
        description: "An epic science fiction novel set in the distant future."
    },
    {
        id: 11,
        title: "The Seven Husbands of Evelyn Hugo",
        author: "Taylor Jenkins Reid",
        price: 15.49,
        originalPrice: 18.99,
        rating: 4.5,
        reviews: 2789,
        category: "romance",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop",
        badge: "New",
        description: "A captivating story about a reclusive Hollywood icon."
    },
    {
        id: 12,
        title: "Educated",
        author: "Tara Westover",
        price: 16.49,
        originalPrice: 19.99,
        rating: 4.7,
        reviews: 3456,
        category: "biography",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
        badge: "Bestseller",
        description: "A memoir about education, family, and the struggle for self-invention."
    }
];

// Global variables
let currentBooks = [...booksData];
let cart = [];
let currentFilter = 'all';
let booksPerPage = 8;
let currentPage = 1;

// DOM elements
const booksGrid = document.getElementById('books-grid');
const searchInput = document.getElementById('search-input');
const cartCount = document.getElementById('cart-count');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const closeCart = document.getElementById('close-cart');
const cartContainer = document.querySelector('.cart-container');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const filterButtons = document.querySelectorAll('.filter-btn');
const categoryCards = document.querySelectorAll('.category-card');
const loadMoreBtn = document.getElementById('load-more-btn');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderBooks();
    setupEventListeners();
    updateCartCount();
});

// Event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Cart functionality
    cartContainer.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
    
    // Mobile menu
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => handleFilter(btn.dataset.filter));
    });
    
    // Category cards
    categoryCards.forEach(card => {
        card.addEventListener('click', () => handleCategoryFilter(card.dataset.category));
    });
    
    // Load more button
    loadMoreBtn.addEventListener('click', loadMoreBooks);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Render books
function renderBooks() {
    const startIndex = (currentPage - 1) * booksPerPage;
    const endIndex = startIndex + booksPerPage;
    const booksToShow = currentBooks.slice(0, endIndex);
    
    booksGrid.innerHTML = '';
    
    if (booksToShow.length === 0) {
        booksGrid.innerHTML = '<div class="no-books">No books found matching your criteria.</div>';
        return;
    }
    
    booksToShow.forEach(book => {
        const bookCard = createBookCard(book);
        booksGrid.appendChild(bookCard);
    });
    
    // Show/hide load more button
    loadMoreBtn.style.display = endIndex >= currentBooks.length ? 'none' : 'block';
}

// Create book card element
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
        <div class="book-image">
            <img src="${book.image}" alt="${book.title}" onerror="this.style.display='none'">
            ${book.badge ? `<div class="book-badge">${book.badge}</div>` : ''}
        </div>
        <div class="book-info">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">by ${book.author}</p>
            <div class="book-rating">
                <div class="stars">${generateStars(book.rating)}</div>
                <span class="rating-text">(${book.reviews})</span>
            </div>
            <div class="book-price">
                <span class="price">$${book.price}</span>
                ${book.originalPrice > book.price ? `<span class="original-price">$${book.originalPrice}</span>` : ''}
            </div>
            <button class="add-to-cart" onclick="addToCart(${book.id})">
                Add to Cart
            </button>
        </div>
    `;
    return card;
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    currentBooks = booksData.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.category.toLowerCase().includes(searchTerm)
    );
    currentPage = 1;
    renderBooks();
}

// Filter functionality
function handleFilter(filter) {
    currentFilter = filter;
    currentPage = 1;
    
    // Update active filter button
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        }
    });
    
    // Apply filter
    switch (filter) {
        case 'bestseller':
            currentBooks = booksData.filter(book => book.badge === 'Bestseller');
            break;
        case 'new':
            currentBooks = booksData.filter(book => book.badge === 'New');
            break;
        case 'sale':
            currentBooks = booksData.filter(book => book.badge === 'Sale');
            break;
        default:
            currentBooks = [...booksData];
    }
    
    renderBooks();
}

// Category filter
function handleCategoryFilter(category) {
    currentBooks = booksData.filter(book => book.category === category);
    currentPage = 1;
    renderBooks();
    
    // Scroll to books section
    document.getElementById('books').scrollIntoView({ behavior: 'smooth' });
}

// Load more books
function loadMoreBooks() {
    currentPage++;
    renderBooks();
}

// Cart functionality
function addToCart(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (!book) return;
    
    const existingItem = cart.find(item => item.id === bookId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...book, quantity: 1 });
    }
    
    updateCartCount();
    updateCartDisplay();
    showCartNotification();
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    updateCartCount();
    updateCartDisplay();
}

function updateQuantity(bookId, change) {
    const item = cart.find(item => item.id === bookId);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(bookId);
    } else {
        updateCartCount();
        updateCartDisplay();
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartDisplay() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}" onerror="this.style.display='none'">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-author">by ${item.author}</div>
                <div class="cart-item-price">$${item.price}</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
        total += item.price * item.quantity;
    });
    
    cartTotal.textContent = total.toFixed(2);
}

function toggleCart() {
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('open') ? 'hidden' : 'auto';
}

function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showCartNotification() {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = '<i class="fas fa-check"></i> Added to cart!';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1002;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Mobile menu functionality
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .empty-cart {
        text-align: center;
        color: #666;
        padding: 2rem;
        font-style: italic;
    }
    
    .no-books {
        grid-column: 1 / -1;
        text-align: center;
        padding: 3rem;
        color: #666;
        font-size: 1.2rem;
    }
    
    .cart-item-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 5px;
    }
`;
document.head.appendChild(style);

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe book cards for animation
document.addEventListener('DOMContentLoaded', () => {
    const bookCards = document.querySelectorAll('.book-card');
    bookCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Lazy loading for images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

// Add lazy loading to book images
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
});

// Search suggestions (optional enhancement)
function showSearchSuggestions() {
    const searchContainer = document.querySelector('.search-container');
    const suggestions = document.createElement('div');
    suggestions.className = 'search-suggestions';
    suggestions.innerHTML = `
        <div class="suggestion">Fiction</div>
        <div class="suggestion">Mystery</div>
        <div class="suggestion">Romance</div>
        <div class="suggestion">Science Fiction</div>
    `;
    searchContainer.appendChild(suggestions);
}

// Initialize search suggestions
document.addEventListener('DOMContentLoaded', () => {
    showSearchSuggestions();
});

// Add CSS for search suggestions
const suggestionStyle = document.createElement('style');
suggestionStyle.textContent = `
    .search-suggestions {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border-radius: 0 0 10px 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        z-index: 1000;
        display: none;
    }
    
    .suggestion {
        padding: 0.8rem 1rem;
        cursor: pointer;
        transition: background 0.3s ease;
    }
    
    .suggestion:hover {
        background: #f8f9fa;
    }
    
    .search-container:focus-within .search-suggestions {
        display: block;
    }
`;
document.head.appendChild(suggestionStyle);