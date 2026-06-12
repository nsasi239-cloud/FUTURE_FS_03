document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initMenuFilter();
  initTestimonials();
  initFormValidation();
  initScrollAnimations();
});

/* --- HEADER CONTROL --- */
function initHeader() {
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    highlightNav();
  });

  // Highlight navigation link on scroll
  function highlightNav() {
    let scrollPosition = window.scrollY + 120; // offset

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
}

/* --- MOBILE NAVIGATION --- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const navLinksList = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    toggleBtn.classList.toggle('open');
    navLinksList.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.classList.remove('open');
      navLinksList.classList.remove('open');
    });
  });
}

/* --- MENU CATEGORY FILTER --- */
const menuData = [
  // COFFEE
  { name: "Signature Espresso", price: "$4.00", category: "coffee", desc: "Our house blend double shot, extracted to perfection with tasting notes of milk chocolate and caramel.", img: "assets/images/coffee.png" },
  { name: "Sasi Flat White", price: "$4.50", category: "coffee", desc: "Velvety micro-foamed milk poured over our signature double shot espresso.", img: "assets/images/coffee.png" },
  { name: "Lavender Oat Latte", price: "$5.25", category: "coffee", desc: "House-made organic lavender syrup infused with rich espresso and creamy oat milk.", img: "assets/images/coffee.png" },
  { name: "Cold Brew Tonic", price: "$5.00", category: "coffee", desc: "Slow-steeped cold brew layered over crisp tonic water and finished with a citrus wheel.", img: "assets/images/coffee.png" },
  
  // BREAD
  { name: "Classic Country Sourdough", price: "$8.50", category: "bread", desc: "Our 36-hour slow fermented wild yeast sourdough with a dark, blistered crust.", img: "assets/images/sourdough.png" },
  { name: "Olive & Rosemary Loaf", price: "$9.50", category: "bread", desc: "Fragrant fresh rosemary and kalamata olives folded into our traditional sourdough.", img: "assets/images/sourdough.png" },
  { name: "Fluffy Japanese Shokupan", price: "$7.50", category: "bread", desc: "Ultra-soft, milk-fermented artisan sandwich bread with a melt-in-your-mouth crumb.", img: "assets/images/sourdough.png" },
  
  // PASTRIES
  { name: "Butter Croissant", price: "$4.25", category: "pastries", desc: "Traditional French laminated pastry, crisp on the outside, light and buttery inside.", img: "assets/images/pastries.png" },
  { name: "Pistachio Rose Danish", price: "$5.50", category: "pastries", desc: "Flaky puff pastry filled with creamy cardamom pistachio frangipane and rose glaze.", img: "assets/images/pastries.png" },
  { name: "Pain au Chocolat", price: "$4.75", category: "pastries", desc: "Leaven-laminated pastry rolled around two bars of premium Belgian dark chocolate.", img: "assets/images/pastries.png" },
  
  // BRUNCH
  { name: "Avocado Sourdough Toast", price: "$14.00", category: "brunch", desc: "Smashed avocado, heirloom cherry tomatoes, goat cheese, and chili flakes on thick sourdough.", img: "assets/images/sourdough.png" },
  { name: "Artisan Shakshuka", price: "$15.50", category: "brunch", desc: "Poached farm eggs in a spiced tomato and bell pepper sauce, topped with feta and served with warm sourdough.", img: "assets/images/sourdough.png" },
  { name: "French Toast Brioche", price: "$14.50", category: "brunch", desc: "Thick-cut house brioche soaked in custard, served with fresh berries, maple syrup, and vanilla bean cream.", img: "assets/images/pastries.png" }
];

function initMenuFilter() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const menuGrid = document.querySelector('.menu-grid');

  if (!menuGrid) return;

  // Render initial menu (all)
  renderMenu('all');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      // Fade out
      menuGrid.style.opacity = '0';
      menuGrid.style.transform = 'translateY(15px)';

      setTimeout(() => {
        renderMenu(filter);
        // Fade in
        menuGrid.style.opacity = '1';
        menuGrid.style.transform = 'translateY(0)';
      }, 300);
    });
  });

  function renderMenu(filter) {
    menuGrid.innerHTML = '';
    const filteredData = filter === 'all' ? menuData : menuData.filter(item => item.category === filter);

    filteredData.forEach(item => {
      const card = document.createElement('div');
      card.className = 'menu-item';
      card.innerHTML = `
        <img src="${item.img}" alt="${item.name}" class="menu-item-img">
        <div class="menu-item-info">
          <div class="menu-item-header">
            <h4 class="menu-item-name">${item.name}</h4>
            <span class="menu-item-price">${item.price}</span>
          </div>
          <p class="menu-item-desc">${item.desc}</p>
        </div>
      `;
      menuGrid.appendChild(card);
    });
  }
}

/* --- TESTIMONIALS SLIDER --- */
function initTestimonials() {
  const track = document.querySelector('.carousel-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const dotsContainer = document.querySelector('.carousel-dots');

  if (!track || cards.length === 0) return;

  let currentIndex = 0;
  let autoPlayTimer;

  // Create dot indicators
  cards.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = `dot ${index === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    dotsContainer.appendChild(dot);

    dot.addEventListener('click', () => {
      goToSlide(index);
      resetAutoPlay();
    });
  });

  const dots = document.querySelectorAll('.dot');

  function goToSlide(index) {
    currentIndex = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });
  }

  function nextSlide() {
    let nextIndex = currentIndex + 1;
    if (nextIndex >= cards.length) {
      nextIndex = 0;
    }
    goToSlide(nextIndex);
  }

  function startAutoPlay() {
    autoPlayTimer = setInterval(nextSlide, 5000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  }

  startAutoPlay();
}

/* --- FORM VALIDATIONS & TOAST SYSTEM --- */
function initFormValidation() {
  const bookingForm = document.getElementById('bookingForm');
  const contactForm = document.getElementById('contactForm');
  const newsletterForm = document.getElementById('newsletterForm');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('bkName').value.trim();
      const email = document.getElementById('bkEmail').value.trim();
      const phone = document.getElementById('bkPhone').value.trim();
      const guests = document.getElementById('bkGuests').value;
      const date = document.getElementById('bkDate').value;
      const time = document.getElementById('bkTime').value;

      if (!name || !email || !phone || !guests || !date || !time) {
        showToast('Please fill out all fields correctly.', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      // Successful simulation
      showToast(`Thank you, ${name}! Your table for ${guests} on ${date} at ${time} is reserved. Check your email for confirmation!`, 'success');
      bookingForm.reset();
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('ctName').value.trim();
      const email = document.getElementById('ctEmail').value.trim();
      const message = document.getElementById('ctMessage').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all contact fields.', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      showToast(`Thank you, ${name}! Your message has been sent. We'll get back to you shortly.`, 'success');
      contactForm.reset();
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input');
      const email = emailInput.value.trim();

      if (!email || !validateEmail(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      showToast(`Welcome aboard! You have successfully subscribed with ${email}.`, 'success');
      emailInput.value = '';
    });
  }
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

// Custom Toast notification system
function showToast(message, type = 'success') {
  // Create container if it doesn't exist
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  // Create toast
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  // Icon based on type
  const icon = type === 'success' ? '✓' : '⚠';
  
  toast.innerHTML = `
    <span>${icon}</span>
    <p>${message}</p>
  `;

  container.appendChild(toast);

  // Auto remove toast
  setTimeout(() => {
    toast.classList.add('hide');
    // Wait for slideOut animation to finish
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 4000);
}

/* --- SCROLL ANIMATIONS (IntersectionObserver) --- */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // only animate once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: immediately show all elements if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('active'));
  }
}