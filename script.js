// script.js

// Get the menu icon and the navbar
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

// Toggle the navbar when the menu icon is clicked
menuIcon.onclick = () => {
  navbar.classList.toggle("active-navbar");
};


// code for add items or remove items from cart
// Elements
const cartIcon = document.querySelector(".cart-icon");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItemsList = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartBadge = document.querySelector(".cart-badge");
const addToCartBtns = document.querySelectorAll(".add-to-cart");

let cart = [];

// **********************************Open cart *****************************************
cartIcon.addEventListener("click", () => {
  cartModal.style.display = "flex";
});

// Close cart modal
closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});

// Add items to cart
addToCartBtns.forEach((btn, index) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const coffeeBox = btn.closest(".coffees-box");
    const name = coffeeBox.querySelector("h4").textContent;
    const price = parseFloat(
      coffeeBox.querySelector(".price").textContent.replace("$", "")
    );

    const existingItem = cart.find((item) => item.name === name);
    if (existingItem) {
      existingItem.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    updateCart();
  });
});

// **********************************Update cart UI**********************************
function updateCart() {
  cartItemsList.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name} (${item.qty}) - $${(item.price * item.qty).toFixed(
      2
    )}</span>
      <div>
        <button onclick="changeQty('${item.name}', 1)">+</button>
        <button onclick="changeQty('${item.name}', -1)">-</button>
      </div>
    `;
    cartItemsList.appendChild(li);
  });

  cartTotal.textContent = `$${total.toFixed(2)}`;
  cartBadge.textContent = cart.reduce((acc, item) => acc + item.qty, 0);
}

// Change quantity
function changeQty(name, change) {
  const item = cart.find((i) => i.name === name);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.name !== name);
  }
  updateCart();
}




// ********************Home Carousel Functionality**************************
document.addEventListener('DOMContentLoaded', function() {
  const homeCarousel = document.querySelector('.home-carousel');
  if (!homeCarousel) return;
  
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  const indicators = document.querySelectorAll('.indicator');
  
  let currentSlide = 0;
  const totalSlides = slides.length;
  let slideInterval;
  
  // Function to show slide
  function showSlide(index) {
    // Remove active class from all slides and indicators
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Add active class to current slide and indicator
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
    
    currentSlide = index;
  }
  
  // Next slide function
  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
  }
  
  // Previous slide function
  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
  }
  
  // Event listeners for buttons
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  
  // Event listeners for indicators
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      showSlide(index);
    });
  });
  
  // Auto slide every 5 seconds
  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 5000);
  }
  
  function stopAutoSlide() {
    clearInterval(slideInterval);
  }
  
  // Start auto-slide
  startAutoSlide();
  
  // Pause auto-slide on hover
  homeCarousel.addEventListener('mouseenter', stopAutoSlide);
  homeCarousel.addEventListener('mouseleave', startAutoSlide);
  
  // Touch swipe support for mobile
  let startX = 0;
  let endX = 0;
  
  homeCarousel.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    stopAutoSlide();
  });
  
  homeCarousel.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
    startAutoSlide();
  });
  
  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = startX - endX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide(); // Swipe left
      } else {
        prevSlide(); // Swipe right
      }
    }
  }
});