// ================= NAVBAR TOGGLE =================
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("active-navbar");
});

// ================= CART FUNCTIONALITY =================
const cartIcon = document.querySelector(".cart-icon");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItemsList = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartBadge = document.querySelector(".cart-badge");
const addToCartBtns = document.querySelectorAll(".add-to-cart");

let cart = [];

// Open cart
cartIcon.addEventListener("click", () => {
  cartModal.style.display = "flex";
});

// Close cart
closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});

// Add item to cart
addToCartBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    const coffeeBox = btn.closest(".coffees-box");
    const name = coffeeBox.querySelector("h4").textContent.trim();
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

// Update cart UI
function updateCart() {
  cartItemsList.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name} (${item.qty}) - $${(item.price * item.qty).toFixed(2)}</span>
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

// Change item quantity
function changeQty(name, change) {
  const item = cart.find((i) => i.name === name);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.name !== name);
  }
  updateCart();
}

// ================= HOME CAROUSEL =================
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".carousel-slide");
  const indicators = document.querySelectorAll(".indicator");
  if (!slides.length || !indicators.length) return;

  let currentSlide = 0;
  const totalSlides = slides.length;

  function showSlide(index) {
    slides.forEach((s) => s.classList.remove("active"));
    indicators.forEach((i) => i.classList.remove("active"));
    slides[index].classList.add("active");
    indicators[index].classList.add("active");
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
  }

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => showSlide(index));
  });

  setInterval(nextSlide, 5000); // auto-slide every 5s
});
