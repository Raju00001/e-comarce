/* =============================================
   VOLTEDGE — Premium Electronics Store
   script.js — Full Interactivity
   ============================================= */

// ============ PRODUCTS DATA ============
const PRODUCTS = [
  { id: 1, name: "Samsung Galaxy S25 Ultra", brand: "Samsung", category: "smartphones", price: 149999, oldPrice: 179999, emoji: "📱", rating: 4.9, reviews: 2847, badge: "hot", specs: { Display: "6.9\" Dynamic AMOLED", Processor: "Snapdragon 8 Elite", RAM: "12GB", Storage: "256GB", Battery: "5000mAh", Camera: "200MP + 50MP + 10MP" }, desc: "The ultimate Samsung flagship with AI-powered features, S Pen, and a stunning camera system." },
  { id: 2, name: "Apple iPhone 16 Pro Max", brand: "Apple", category: "smartphones", price: 174999, oldPrice: 199999, emoji: "🍎", rating: 4.8, reviews: 3521, badge: "new", specs: { Display: "6.9\" Super Retina XDR", Processor: "A18 Pro Chip", RAM: "8GB", Storage: "256GB", Battery: "4422mAh", Camera: "48MP Main + 12MP" }, desc: "Apple's most powerful iPhone ever with titanium design and pro camera capabilities." },
  { id: 3, name: "MacBook Pro M4 Pro", brand: "Apple", category: "laptops", price: 299999, oldPrice: 349999, emoji: "💻", rating: 4.9, reviews: 1234, badge: "new", specs: { Display: "14\" Liquid Retina XDR", Processor: "Apple M4 Pro", RAM: "24GB", Storage: "512GB SSD", Battery: "Up to 22hrs", GPU: "20-core GPU" }, desc: "The most powerful MacBook Pro ever built, with the M4 Pro chip for extraordinary performance." },
  { id: 4, name: "Sony WH-1000XM6", brand: "Sony", category: "audio", price: 39999, oldPrice: 49999, emoji: "🎧", rating: 4.8, reviews: 4201, badge: "sale", specs: { Type: "Over-Ear", ANC: "Industry Leading", Battery: "30hrs", Driver: "30mm", Frequency: "4Hz-40kHz", Connectivity: "Bluetooth 5.3" }, desc: "Best-in-class noise cancellation with 30-hour battery and exceptional sound quality." },
  { id: 5, name: "Apple Watch Ultra 3", brand: "Apple", category: "wearables", price: 129999, oldPrice: 149999, emoji: "⌚", rating: 4.7, reviews: 987, badge: "new", specs: { Display: "49mm LTPO OLED", GPS: "L1 + L5 Dual", Battery: "Up to 60hrs", Water: "100m Depth", Sensors: "ECG, Blood Oxygen", Build: "Titanium" }, desc: "Built for extreme adventure with the most capable GPS, longest battery, and loudest speaker." },
  { id: 6, name: "PlayStation 5 Pro", brand: "Sony", category: "gaming", price: 89999, oldPrice: 99999, emoji: "🕹️", rating: 4.8, reviews: 6521, badge: "hot", specs: { CPU: "AMD Zen 4", GPU: "AMD RDNA 4", RAM: "16GB GDDR6", Storage: "2TB NVMe SSD", Resolution: "8K capable", FPS: "Up to 120fps" }, desc: "Experience gaming at its finest with PlayStation 5 Pro's upgraded GPU and faster SSD." },
  { id: 7, name: "Dell XPS 15 OLED", brand: "Dell", category: "laptops", price: 189999, oldPrice: 219999, emoji: "🖥️", rating: 4.6, reviews: 876, badge: "sale", specs: { Display: "15.6\" 3.5K OLED", Processor: "Intel Core Ultra 9", RAM: "32GB DDR5", Storage: "1TB SSD", GPU: "RTX 4070", Battery: "86Whr" }, desc: "Stunning OLED display meets incredible power in this ultra-premium laptop." },
  { id: 8, name: "Canon EOS R5 Mark II", brand: "Canon", category: "cameras", price: 299999, oldPrice: 329999, emoji: "📷", rating: 4.9, reviews: 432, badge: "new", specs: { Sensor: "45MP Full-Frame", AF: "Dual Pixel AF II", Video: "8K RAW 60fps", ISO: "100-51200", Body: "Magnesium Alloy", Connectivity: "WiFi 6 + BT 5" }, desc: "Professional mirrorless camera with 45MP sensor and industry-leading autofocus." },
  { id: 9, name: "AirPods Pro 3rd Gen", brand: "Apple", category: "audio", price: 29999, oldPrice: 34999, emoji: "🎵", rating: 4.7, reviews: 8921, badge: "new", specs: { Type: "In-Ear TWS", ANC: "Active Noise Cancel", Battery: "9hrs + 30hrs case", Driver: "Custom Driver", Chip: "H3", Features: "Lossless Audio" }, desc: "The ultimate earbuds with adaptive audio, personalized spatial audio, and lossless quality." },
  { id: 10, name: "Google Pixel 9 Pro", brand: "Google", category: "smartphones", price: 99999, oldPrice: 114999, emoji: "🤖", rating: 4.6, reviews: 2109, badge: "sale", specs: { Display: "6.3\" LTPO OLED", Processor: "Google Tensor G4", RAM: "16GB", Storage: "256GB", Camera: "50MP Triple", Battery: "5050mAh" }, desc: "Google's best camera phone with advanced AI capabilities and 7 years of updates." },
  { id: 11, name: "Samsung Galaxy Tab S10 Ultra", brand: "Samsung", category: "wearables", price: 134999, oldPrice: 154999, emoji: "📟", rating: 4.7, reviews: 765, badge: "new", specs: { Display: "14.6\" Dynamic AMOLED", Processor: "Snapdragon 8 Gen 3", RAM: "12GB", Storage: "256GB", Battery: "11200mAh", Stylus: "S Pen included" }, desc: "The ultimate Android tablet with a massive AMOLED display and S Pen." },
  { id: 12, name: "Logitech G Pro X 2", brand: "Logitech", category: "gaming", price: 19999, oldPrice: 24999, emoji: "🖱️", rating: 4.8, reviews: 3421, badge: "hot", specs: { Sensor: "HERO 25K", DPI: "100-25600", Polling: "2000Hz", Battery: "95hrs", Weight: "60g", Switches: "Optical LIGHTFORCE" }, desc: "The world's best wireless gaming mouse, trusted by pro esports players worldwide." },
];

// ============ STATE ============
let cart = JSON.parse(localStorage.getItem('voltedge_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('voltedge_wishlist') || '[]');
let activeFilter = 'all';

// ============ LOADER ============
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
    setTimeout(() => document.getElementById('loader').remove(), 500);
  }, 1800);
});

// ============ CUSTOM CURSOR ============
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// ============ NAVBAR ============
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('backToTop').classList.toggle('show', window.scrollY > 400);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ============ SEARCH ============
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');

searchToggle.addEventListener('click', () => {
  searchBar.classList.toggle('open');
  if (searchBar.classList.contains('open')) searchInput.focus();
});

searchInput.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  if (!q) { renderProducts(activeFilter); return; }
  const filtered = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );
  renderProductList(filtered);
});

// ============ CART ============
function saveCart() { localStorage.setItem('voltedge_cart', JSON.stringify(cart)); updateCartUI(); }
function saveWishlist() { localStorage.setItem('voltedge_wishlist', JSON.stringify(wishlist)); updateWishlistUI(); }

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty += 1; }
  else { cart.push({ ...product, qty: 1 }); }
  saveCart();
  showToast(`✅ ${product.name} added to cart!`, 'success');
  const btn = document.querySelector(`[data-add-cart="${id}"]`);
  if (btn) { btn.textContent = 'Added!'; setTimeout(() => { btn.innerHTML = '<i class="fas fa-shopping-bag"></i> Add to Cart'; }, 1500); }
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else saveCart();
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (cart.length === 0) {
    container.innerHTML = '<div class="empty-cart"><i class="fas fa-shopping-bag"></i><p>Your cart is empty</p></div>';
    footer.style.display = 'none';
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="price">৳${item.price.toLocaleString()}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
      </div>
    `).join('');
    const totalAmt = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    document.getElementById('cartTotal').textContent = `৳${totalAmt.toLocaleString()}`;
    footer.style.display = 'block';
  }
}

// ============ WISHLIST ============
function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  const product = PRODUCTS.find(p => p.id === id);
  if (idx === -1) {
    wishlist.push(id);
    showToast(`❤️ ${product.name} added to wishlist!`, 'success');
  } else {
    wishlist.splice(idx, 1);
    showToast(`💔 Removed from wishlist`, '');
  }
  saveWishlist();
  document.querySelectorAll(`[data-wish="${id}"]`).forEach(btn => btn.classList.toggle('active', wishlist.includes(id)));
}

function updateWishlistUI() {
  const total = wishlist.length;
  document.getElementById('wishlistCount').textContent = total;
  PRODUCTS.forEach(p => {
    document.querySelectorAll(`[data-wish="${p.id}"]`).forEach(btn => btn.classList.toggle('active', wishlist.includes(p.id)));
  });
}

// ============ SIDEBAR ============
const overlay = document.getElementById('overlay');
const cartSidebar = document.getElementById('cartSidebar');

document.getElementById('cartBtn').addEventListener('click', () => { cartSidebar.classList.add('open'); overlay.classList.add('show'); });
document.getElementById('closeCart').addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);
function closeSidebar() { cartSidebar.classList.remove('open'); overlay.classList.remove('show'); }

// Wishlist button just shows count for now
document.getElementById('wishlistBtn').addEventListener('click', () => showToast(`❤️ You have ${wishlist.length} items in wishlist`, ''));

// ============ PRODUCTS RENDER ============
function renderProducts(filter = 'all') {
  activeFilter = filter;
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  renderProductList(list);
}

function renderProductList(list) {
  const grid = document.getElementById('productsGrid');
  if (list.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text3);font-size:1.1rem;">No products found 😞</div>';
    return;
  }
  grid.innerHTML = list.map(p => {
    const off = p.oldPrice ? Math.round((1 - p.price/p.oldPrice)*100) : 0;
    const isWished = wishlist.includes(p.id);
    return `
      <div class="product-card" data-aos>
        ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge.toUpperCase()}</span>` : ''}
        <button class="product-wishlist ${isWished?'active':''}" data-wish="${p.id}" onclick="toggleWishlist(${p.id})">
          <i class="fas fa-heart"></i>
        </button>
        <div class="product-img" onclick="openModal(${p.id})">${p.emoji}</div>
        <div class="product-info">
          <div class="product-brand">${p.brand}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-rating">
            <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
            <span class="review-count">(${p.reviews.toLocaleString()})</span>
          </div>
          <div class="product-price">
            <span class="price-current">৳${p.price.toLocaleString()}</span>
            ${p.oldPrice ? `<span class="price-old">৳${p.oldPrice.toLocaleString()}</span>` : ''}
            ${off > 0 ? `<span class="price-off">-${off}%</span>` : ''}
          </div>
          <div class="product-actions">
            <button class="btn-add-cart" data-add-cart="${p.id}" onclick="addToCart(${p.id})">
              <i class="fas fa-shopping-bag"></i> Add to Cart
            </button>
            <button class="btn-quick-view" onclick="openModal(${p.id})" title="Quick View">
              <i class="fas fa-eye"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  animateCards();
}

// ============ FILTER TABS ============
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.filter);
  });
});

// ============ CATEGORY CARDS ============
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    const cat = card.dataset.cat;
    document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === cat);
      });
      renderProducts(cat);
    }, 500);
  });
});

// ============ PRODUCT MODAL ============
function openModal(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;
  const off = p.oldPrice ? Math.round((1 - p.price/p.oldPrice)*100) : 0;
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-img">${p.emoji}</div>
    <div class="modal-info">
      <div class="modal-brand">${p.brand}</div>
      <div class="modal-name">${p.name}</div>
      <div class="modal-rating">
        <span class="stars" style="font-size:1rem">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
        <span style="font-size:0.8rem;color:var(--text3)">${p.rating} · ${p.reviews.toLocaleString()} reviews</span>
      </div>
      <div style="display:flex;align-items:center;gap:12px">
        <div class="modal-price">৳${p.price.toLocaleString()}</div>
        ${p.oldPrice ? `<span style="color:var(--text3);text-decoration:line-through;font-size:0.9rem">৳${p.oldPrice.toLocaleString()}</span>` : ''}
        ${off > 0 ? `<span class="price-off">-${off}%</span>` : ''}
      </div>
      <div class="modal-desc">${p.desc}</div>
      <div class="modal-specs">
        ${Object.entries(p.specs).map(([k,v]) => `<div class="spec-row"><span>${k}</span><span>${v}</span></div>`).join('')}
      </div>
      <div class="modal-btns">
        <button class="btn-add-cart" style="flex:1;padding:12px;font-size:0.9rem" onclick="addToCart(${p.id});closeModal()">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
        <button class="product-wishlist ${wishlist.includes(p.id)?'active':''}" data-wish="${p.id}" onclick="toggleWishlist(${p.id})" style="width:46px;height:46px;position:static;border-radius:8px">
          <i class="fas fa-heart"></i>
        </button>
      </div>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});

// ============ COUNTDOWN TIMER ============
function startCountdown() {
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  function tick() {
    const now = new Date();
    let diff = end - now;
    if (diff < 0) { end.setDate(end.getDate() + 1); diff = end - now; }
    const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    document.getElementById('hours').textContent = h;
    document.getElementById('minutes').textContent = m;
    document.getElementById('seconds').textContent = s;
  }
  tick();
  setInterval(tick, 1000);
}

// ============ TOAST ============
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => toast.className = 'toast', 3000);
}

// ============ NEWSLETTER ============
document.getElementById('nlForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = e.target.querySelector('input').value;
  showToast(`🎉 Subscribed with ${email}!`, 'success');
  e.target.reset();
});

// ============ CONTACT FORM ============
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('✅ Message sent successfully! We\'ll reply within 24hrs.', 'success');
  e.target.reset();
});

// ============ BACK TO TOP ============
document.getElementById('backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ============ SCROLL ANIMATIONS ============
function animateCards() {
  const cards = document.querySelectorAll('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
  });
}

// Observe all sections
function observeSections() {
  const sections = document.querySelectorAll('.cat-card, .feature, .deal-card');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0) scale(1)';
        }, i * 80);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  sections.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(24px) scale(0.97)';
    s.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    obs.observe(s);
  });
}

// ============ SMOOTH SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============ KEYBOARD SHORTCUTS ============
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeModal(); closeSidebar(); }
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); searchToggle.click(); }
});

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  updateWishlistUI();
  startCountdown();
  observeSections();
});