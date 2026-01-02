// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartCount = document.getElementById('cart-count');

function updateCartCount() {
    cartCount.textContent = cart.length;
}

function addToCart(productId) {
    const productCard = document.querySelector(`[data-id="${productId}"]`);
    const productName = productCard.querySelector('h3').textContent;
    const productPrice = productCard.querySelector('.price').textContent;
    const productImage = productCard.querySelector('img').src;

    const product = {
        id: productId,
        name: productName,
        price: productPrice,
        image: productImage
    };

    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Animation for add to cart
    const button = productCard.querySelector('.add-to-cart');
    button.textContent = 'Added!';
    button.style.background = 'linear-gradient(45deg, #e74c3c, #c0392b)';
    setTimeout(() => {
        button.textContent = 'Add to Cart';
        button.style.background = 'linear-gradient(45deg, #27ae60, #2ecc71)';
    }, 1000);
}

// Search functionality
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

function searchProducts() {
    const query = searchInput.value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        const productName = card.querySelector('h3').textContent.toLowerCase();
        const productDescription = card.querySelector('.description').textContent.toLowerCase();

        if (productName.includes(query) || productDescription.includes(query)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

searchBtn.addEventListener('click', searchProducts);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchProducts();
    }
});

// 3D animations on scroll
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.category-card, .product-card, .deal-card');

    elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (isVisible) {
            element.style.animation = 'fadeInUp 0.8s ease-out forwards';
        }
    });
}

// Smooth scrolling for navigation
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax effect for background
function parallaxEffect() {
    const scrolled = window.pageYOffset;
    const background = document.body;

    background.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
}

// 3D cube rotation speed control
let cubeRotationSpeed = 10; // seconds for full rotation

function changeCubeSpeed() {
    const cube = document.querySelector('.cube');
    if (cube) {
        cube.style.animationDuration = cubeRotationSpeed + 's';
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();

    // Add event listeners to add-to-cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.parentElement.getAttribute('data-id');
            addToCart(productId);
        });
    });

    // Initialize scroll animations
    handleScrollAnimations();
    window.addEventListener('scroll', handleScrollAnimations);

    // Initialize parallax
    window.addEventListener('scroll', parallaxEffect);

    // Initialize cube speed
    changeCubeSpeed();

    // Add hover effects for 3D elements
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateX(5deg) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0) scale(1)';
        });
    });

    // Add loading animation
    const body = document.body;
    body.style.opacity = '0';
    setTimeout(() => {
        body.style.transition = 'opacity 1s ease-in';
        body.style.opacity = '1';
    }, 100);
});

// Performance optimization: throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

window.addEventListener('scroll', throttle(handleScrollAnimations, 16));
window.addEventListener('scroll', throttle(parallaxEffect, 16));
