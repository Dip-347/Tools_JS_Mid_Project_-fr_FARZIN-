// ==========================
// FARZINSHOP – MAIN SCRIPT
// ==========================



// --- VARIABLES ---
const API_URL = "https://fakestoreapi.com/products";
let products = [];
let cart = [];
let bannerTexts = ["Focus On Study Bitch", "Make Your CG High Like Me", "Stay Motivated, Shop Smart"];
let currentSlide = 0;

// --- FETCH PRODUCTS ---
async function fetchProducts() {
  try {
    const response = await fetch(API_URL);
    products = await response.json();
    displayProducts();
    createBanner();
  } catch (error) {
    console.error("Error fetching products:", error);
  }
}

// --- CREATE BANNER WITH TEXT ---
function createBanner() {
  const banner = document.getElementById("banner");
  banner.innerHTML = "";

  bannerTexts.forEach((text) => {
    const slide = document.createElement("div");
    slide.className = "slide";
    slide.style.backgroundImage = `url('https://source.unsplash.com/1600x400/?motivational,success')`;
    slide.innerHTML = `<h2>${text}</h2>`;
    banner.appendChild(slide);
  });

  startBannerSlider();
}

// --- BANNER SLIDER FUNCTIONALITY ---
function startBannerSlider() {
  const banner = document.getElementById("banner");
  const nextBtn = document.getElementById("next");
  const prevBtn = document.getElementById("prev");
  const totalSlides = banner.children.length;

  function showSlide(index) {
    if (index >= totalSlides) currentSlide = 0;
    else if (index < 0) currentSlide = totalSlides - 1;
    else currentSlide = index;
    banner.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));
  prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
  setInterval(() => showSlide(currentSlide + 1), 4000); // Auto-slide
}

// --- DISPLAY PRODUCTS ---
function displayProducts() {
  const productSection = document.getElementById("product-section");
  productSection.innerHTML = "";
  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "bg-white shadow-md rounded-xl p-4 text-center hover:shadow-lg transition";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" class="h-48 mx-auto mb-3 object-contain">
      <h3 class="font-semibold text-gray-800 text-sm mb-1">${product.title.slice(0, 40)}...</h3>
      <p class="text-gray-600 text-sm mb-2">$${product.price}</p>
      <button class="add-to-cart bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700" data-id="${product.id}">
        Add to Cart
      </button>
    `;
    productSection.appendChild(card);
  });

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", (e) => addToCart(e.target.dataset.id));
  });
}

// --- ADD TO CART ---
function addToCart(id) {
  const product = products.find((p) => p.id == id);
  const existing = cart.find((item) => item.id == id);
  if (existing) existing.qty++;
  else cart.push({ ...product, qty: 1 });
  updateCart();
}

// --- UPDATE CART ---
function updateCart() {
  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.qty;
    const div = document.createElement("div");
    div.className = "flex items-center justify-between border-b pb-2";
    div.innerHTML = `
      <div class="flex items-center space-x-3">
        <img src="${item.image}" class="w-14 h-14 object-contain">
        <div>
          <h4 class="text-sm font-medium">${item.title.slice(0, 25)}...</h4>
          <p class="text-xs text-gray-500">$${item.price} × ${item.qty}</p>
        </div>
      </div>
      <button class="text-red-500 text-sm hover:text-red-700" onclick="removeFromCart(${item.id})">
        <i class="fas fa-trash"></i>
      </button>
    `;
    cartItems.appendChild(div);
  });
  cartTotal.textContent = total.toFixed(2);
}

// --- REMOVE FROM CART ---
function removeFromCart(id) {
  cart = cart.filter((item) => item.id != id);
  updateCart();
}

// --- CART MODAL HANDLING ---
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
cartBtn.addEventListener("click", () => cartModal.classList.remove("hidden"));
closeCart.addEventListener("click", () => cartModal.classList.add("hidden"));

// --- INIT ---
fetchProducts();

// const overlay = document.getElementById("overlay");
// const iframe = document.getElementById("myVideo");

// overlay.addEventListener("click", () => {
//   // Unmute and play using YouTube API
//   iframe.contentWindow.postMessage('{"event":"command","func":"unMute","args":""}', '*');
//   iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
//   overlay.style.display = "none"; // remove overlay
// });