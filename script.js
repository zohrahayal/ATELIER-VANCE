/* =========================================
   1. CURATED DATA (SHOP & ARCHITECTURE)
========================================= */
const products = [
  {
    id: 1,
    name: "Monolith Lounge Chair",
    category: "seating",
    material: "Smoked European Oak & Bouclé",
    price: 2450,
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Vesper Alabaster Sconce",
    category: "lighting",
    material: "Spanish Alabaster & Raw Brass",
    price: 890,
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Tivoli Travertine Plinth",
    category: "tables",
    material: "Honed Roman Silver Travertine",
    price: 3200,
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "Kyoto Low Daybed",
    category: "seating",
    material: "Charred Cedar & Belgian Linen",
    price: 4100,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Solis Pendant Lamp",
    category: "lighting",
    material: "Hand-spun Patinated Bronze",
    price: 1150,
    image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    name: "Brutalist Vessel No. 04",
    category: "tables",
    material: "Hand-cast Basalt Stoneware",
    price: 420,
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=80"
  }
];

const architecturalProjects = [
  {
    name: "Casa Monolith",
    location: "Mallorca, Spain",
    type: "Architecture",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Katsura Timber Pavilion",
    location: "Kyoto, Japan",
    type: "Architecture",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Mercer Street Penthouse",
    location: "New York, USA",
    type: "Interior Design",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Thermal Stone Residence",
    location: "Vals, Switzerland",
    type: "Architecture",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80"
  }
];

/* =========================================
   2. STATE MANAGEMENT
========================================= */
let cart = JSON.parse(localStorage.getItem("atelier_vance_cart")) || [];

/* =========================================
   3. DOM ELEMENTS
========================================= */
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const productGrid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

const cartToggle = document.getElementById("cartToggle");
const closeCart = document.getElementById("closeCart");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsContainer = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

const searchToggle = document.getElementById("searchToggle");
const closeSearch = document.getElementById("closeSearch");
const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

const toast = document.getElementById("toast");

/* =========================================
   4. NAVIGATION & SCROLL ANIMATIONS
========================================= */
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Intersection Observer for luxury fade-up reveals
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* =========================================
   5. RENDER SHOP PRODUCTS & FILTERING
========================================= */
function renderProducts(category = "all") {
  const filtered = category === "all"
    ? products
    : products.filter((item) => item.category === category);

  productGrid.innerHTML = filtered
    .map(
      (product) => `
      <div class="product-card">
        <div class="product-img-box">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <button class="add-to-cart-overlay" onclick="addToCart(${product.id})">
            + Acquire Object
          </button>
        </div>
        <div class="product-info">
          <div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-material">${product.material}</p>
          </div>
          <span class="product-price">$${product.price.toLocaleString()}</span>
        </div>
      </div>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

/* =========================================
   6. SHOPPING CART SYSTEM
========================================= */
function openCart() {
  cartDrawer.classList.add("active");
  cartBackdrop.classList.add("active");
}

function hideCart() {
  cartDrawer.classList.remove("active");
  cartBackdrop.classList.remove("active");
}

cartToggle.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
cartBackdrop.addEventListener("click", hideCart);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

window.addToCart = function (productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveAndRenderCart();
  showToast(`Added "${product.name}" to bag`);
};

window.updateQty = function (productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveAndRenderCart();
};

window.removeFromCart = function (productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveAndRenderCart();
};

function saveAndRenderCart() {
  localStorage.setItem("atelier_vance_cart", JSON.stringify(cart));

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = `$${totalPrice.toLocaleString()}`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Your acquisition bag is currently empty.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p class="cart-item-price">$${item.price.toLocaleString()}</p>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your bag is empty");
    return;
  }
  alert("Thank you for your acquisition inquiry. A private client advisor will contact you shortly.");
  cart = [];
  saveAndRenderCart();
  hideCart();
});

/* =========================================
   7. LIVE SEARCH SYSTEM (PROJECTS + SHOP)
========================================= */
searchToggle.addEventListener("click", () => {
  searchOverlay.classList.add("active");
  setTimeout(() => searchInput.focus(), 100);
});

function closeSearchOverlay() {
  searchOverlay.classList.remove("active");
  searchInput.value = "";
  searchResults.innerHTML = "";
}

closeSearch.addEventListener("click", closeSearchOverlay);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeSearchOverlay();
    hideCart();
  }
});

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim().toLowerCase();
  if (!query) {
    searchResults.innerHTML = "";
    return;
  }

  const matchedProducts = products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.material.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    )
    .map((p) => ({
      title: p.name,
      subtitle: `${p.material} — $${p.price.toLocaleString()}`,
      badge: "Object Edition",
      image: p.image,
      action: () => {
        closeSearchOverlay();
        addToCart(p.id);
        openCart();
      }
    }));

  const matchedProjects = architecturalProjects
    .filter(
      (proj) =>
        proj.name.toLowerCase().includes(query) ||
        proj.location.toLowerCase().includes(query)
    )
    .map((proj) => ({
      title: proj.name,
      subtitle: proj.location,
      badge: proj.type,
      image: proj.image,
      action: () => {
        closeSearchOverlay();
        document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
      }
    }));

  const combined = [...matchedProducts, ...matchedProjects];

  if (combined.length === 0) {
    searchResults.innerHTML = `<p style="color: var(--text-muted);">No architectural works or objects found matching "${e.target.value}".</p>`;
    return;
  }

  searchResults.innerHTML = combined
    .map(
      (item, idx) => `
      <div class="search-result-item" data-index="${idx}" style="cursor:pointer;">
        <div class="search-item-left">
          <img src="${item.image}" alt="${item.title}">
          <div>
            <span class="search-badge">${item.badge}</span>
            <h4>${item.title}</h4>
            <p style="font-size:0.82rem; color:var(--text-muted);">${item.subtitle}</p>
          </div>
        </div>
        <span>&rarr;</span>
      </div>
    `
    )
    .join("");

  document.querySelectorAll(".search-result-item").forEach((el, idx) => {
    el.addEventListener("click", combined[idx].action);
  });
});

/* =========================================
   8. INITIALIZE APP
========================================= */
renderProducts();
saveAndRenderCart();
