// Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
menuToggle?.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("is-open");
  menuToggle.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Account page interactions (login/register)
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginFeedback = document.getElementById("loginFeedback");
const registerFeedback = document.getElementById("registerFeedback");

function showAuthFeedback(target, message, type) {
  if (!target) return;
  target.textContent = message;
  target.classList.remove("is-success", "is-error");
  if (type) {
    target.classList.add(type === "success" ? "is-success" : "is-error");
  }
}

function getStoredAccounts() {
  try {
    const raw = localStorage.getItem("rm_accounts");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStoredAccounts(accounts) {
  localStorage.setItem("rm_accounts", JSON.stringify(accounts));
}

document.querySelectorAll(".password-field .eye-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.parentElement?.querySelector("input");
    if (!input) return;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
});

registerForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("registerUser")?.value.trim() ?? "";
  const email = document.getElementById("registerEmail")?.value.trim().toLowerCase() ?? "";
  const password = document.getElementById("registerPassword")?.value ?? "";

  if (!username || !email || !password) {
    showAuthFeedback(registerFeedback, "Please fill all required fields.", "error");
    return;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    showAuthFeedback(registerFeedback, "Please enter a valid email address.", "error");
    return;
  }

  const accounts = getStoredAccounts();
  const exists = accounts.some(
    (account) => account.email === email || account.username.toLowerCase() === username.toLowerCase()
  );
  if (exists) {
    showAuthFeedback(registerFeedback, "Account already exists. Please login.", "error");
    return;
  }

  accounts.push({ username, email, password });
  saveStoredAccounts(accounts);
  registerForm.reset();
  showAuthFeedback(registerFeedback, "Registration successful. You can login now.", "success");
});

loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const userOrEmail = document.getElementById("loginUser")?.value.trim().toLowerCase() ?? "";
  const password = document.getElementById("loginPassword")?.value ?? "";

  if (!userOrEmail || !password) {
    showAuthFeedback(loginFeedback, "Please enter username/email and password.", "error");
    return;
  }

  const accounts = getStoredAccounts();
  const account = accounts.find(
    (item) => item.email === userOrEmail || item.username.toLowerCase() === userOrEmail
  );

  if (!account || account.password !== password) {
    showAuthFeedback(loginFeedback, "Invalid credentials. Please try again.", "error");
    return;
  }

  showAuthFeedback(loginFeedback, `Welcome back, ${account.username}!`, "success");
});

// Global product search overlay
const searchButtons = document.querySelectorAll('button[aria-label="Search"]');
const searchCatalog = [
  {
    name: "Anwar Ratol Mango",
    subtitle: "Royal Multani premium mango",
    href: "product-anwar-ratol.html",
    keywords: "mango anwar ratol premium fruit"
  },
  {
    name: "Chaunsa Azeem Mango",
    subtitle: "Royal Multani premium mango",
    href: "product-chaunsa-azeem.html",
    keywords: "mango chaunsa azeem premium fruit"
  },
  {
    name: "Chaunsa White Mango",
    subtitle: "Royal Multani premium mango",
    href: "product-chaunsa-white.html",
    keywords: "mango chaunsa white premium fruit"
  },
  {
    name: "Chaunsa SB Mango",
    subtitle: "Royal Multani premium mango",
    href: "product-chaunsa-sb.html",
    keywords: "mango chaunsa sb premium fruit"
  },
  {
    name: "Sindhri Mango",
    subtitle: "Royal Multani premium mango",
    href: "product-sindhri.html",
    keywords: "mango sindhri premium fruit"
  },
  {
    name: "Dussehri Mango",
    subtitle: "Royal Multani premium mango",
    href: "product-dussehri.html",
    keywords: "mango dussehri premium fruit"
  }
];

const searchOverlay = document.createElement("div");
searchOverlay.className = "search-overlay";
searchOverlay.setAttribute("aria-hidden", "true");
searchOverlay.innerHTML = `
  <div class="search-overlay__backdrop" data-search-close></div>
  <section class="search-overlay__panel" role="dialog" aria-modal="true" aria-labelledby="searchOverlayTitle">
    <button type="button" class="search-overlay__close" data-search-close aria-label="Close search">&times;</button>
    <h2 id="searchOverlayTitle" class="search-overlay__title">Search for products</h2>
    <p class="search-overlay__hint" id="searchOverlayHint">Start typing to see products you are looking for.</p>
    <input
      type="search"
      class="search-overlay__input"
      id="searchOverlayInput"
      placeholder="Search mango products..."
      autocomplete="off"
      aria-describedby="searchOverlayHint"
    >
    <ul class="search-overlay__results" id="searchOverlayResults" aria-live="polite"></ul>
  </section>
`;
document.body.appendChild(searchOverlay);

const searchInput = document.getElementById("searchOverlayInput");
const searchResults = document.getElementById("searchOverlayResults");

function renderSearchResults(query) {
  if (!searchResults) return;
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    searchResults.innerHTML = "";
    return;
  }

  const filtered = searchCatalog.filter((item) =>
    `${item.name} ${item.subtitle} ${item.keywords}`.toLowerCase().includes(normalizedQuery)
  );

  if (filtered.length === 0) {
    searchResults.innerHTML = '<li class="search-overlay__empty">No mango products found.</li>';
    return;
  }

  searchResults.innerHTML = filtered
    .map(
      (item) => `
      <li>
        <a class="search-overlay__result" href="${item.href}">
          <span class="search-overlay__result-name">${item.name}</span>
          <span class="search-overlay__result-sub">${item.subtitle}</span>
        </a>
      </li>
    `
    )
    .join("");
}

function openSearchOverlay() {
  searchOverlay.classList.add("is-open");
  searchOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  searchInput?.focus();
}

function closeSearchOverlay() {
  if (!searchOverlay.classList.contains("is-open")) return;
  searchOverlay.classList.remove("is-open");
  searchOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (searchInput) {
    searchInput.value = "";
  }
  renderSearchResults("");
}

searchButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openSearchOverlay();
  });
});

searchOverlay.querySelectorAll("[data-search-close]").forEach((node) => {
  node.addEventListener("click", closeSearchOverlay);
});

searchInput?.addEventListener("input", (event) => {
  renderSearchResults(event.target.value);
});

// Target market popup details
const marketModal = document.getElementById("marketModal");
const marketModalClose = document.getElementById("marketModalClose");
const marketModalTitle = document.getElementById("marketModalTitle");
const marketModalDescription = document.getElementById("marketModalDescription");
const marketModalImage = document.getElementById("marketModalImage");

const marketData = {
  freshcart: {
    title: "FreshCart",
    description:
      "Royal Multani delivers premium mangoes that elevate your retail offering. Our carefully selected fruit, paired with elegant packaging, draws attention and drives sales during peak season. Partner with us to position your store as a destination for exceptional quality and unforgettable taste.",
    image: "assests/9.jpg",
    imageAlt: "FreshCart premium mango presentation"
  },
  giftcore: {
    title: " Corporate & Diplomatic Gifting",
    description:
      "Pakistan's signature diplomatic gift-redefined by Royal Multani. Our mangoes are a symbol of prestige, widely recognized as a premium corporate gift locally and internationally. With customized packaging and branding, we help you create lasting impressions and strengthen valuable business relationships.",
    image: "assests/9.jpg",
    imageAlt: "GiftCore corporate gifting mango presentation"
  },
  processing: {
    title: " Corporate & Diplomatic Gifting",
    description:
      "Reliable premium mango supply for food, beverage, and hospitality industries. We provide high-grade mangoes in fresh, frozen, pulp, and puree forms-ideal for juices, desserts, and culinary applications. Consistent quality, rich flavor, and responsibly sourced produce ensure superior results in every use.",
    image: "assests/9.jpg",
    imageAlt: "Processing industry gifting mango presentation"
  },
  celebrate: {
    title: " Celebrations & Special Moments",
    description:
      "Turn every occasion into a memorable experience with Royal Multani mangoes. From birthdays to festive gatherings and mango-themed events, our beautifully packaged mangoes make thoughtful, unique gifts. Share the sweetness of nature and create moments that leave a lasting impression.",
    image: "assests/9.jpg",
    imageAlt: "Celebrate special moments mango gift presentation"
  }
};

function openMarketModal(marketKey) {
  if (!marketModal || !marketData[marketKey]) return;

  const item = marketData[marketKey];
  marketModalTitle.textContent = item.title;
  marketModalDescription.textContent = item.description;
  marketModalImage.src = item.image;
  marketModalImage.alt = item.imageAlt;
  marketModal.classList.add("is-open");
  marketModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeMarketModal() {
  if (!marketModal) return;
  marketModal.classList.remove("is-open");
  marketModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-market]").forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    openMarketModal(btn.dataset.market);
  });
});

marketModalClose?.addEventListener("click", closeMarketModal);
marketModal?.querySelector("[data-modal-close]")?.addEventListener("click", closeMarketModal);

const videoLightbox = document.getElementById("videoLightbox");
const videoLightboxStage = document.getElementById("videoLightboxStage");
const videoLightboxClose = document.getElementById("videoLightboxClose");
const dpVideo = document.getElementById("digitalPlatformVideo");
const dpPlay = document.querySelector(".digital-platform__play");
const dpSlot = document.querySelector(".digital-platform__video-slot");

function closeVideoLightbox() {
  if (!videoLightbox || !videoLightbox.classList.contains("is-open") || !dpVideo || !dpSlot) return;
  dpVideo.pause();
  dpVideo.controls = false;
  dpVideo.currentTime = 0;
  dpSlot.appendChild(dpVideo);
  dpSlot.classList.remove("is-detached");
  videoLightbox.classList.remove("is-open");
  videoLightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openVideoLightbox() {
  if (!videoLightbox || !videoLightboxStage || !dpVideo || videoLightbox.classList.contains("is-open")) return;
  videoLightboxStage.appendChild(dpVideo);
  dpSlot?.classList.add("is-detached");
  dpVideo.controls = true;
  videoLightbox.classList.add("is-open");
  videoLightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  dpVideo.play().catch(() => {});
  videoLightboxClose?.focus();
}

if (dpVideo && dpPlay && dpSlot && videoLightbox && videoLightboxStage) {
  dpPlay.addEventListener("click", () => openVideoLightbox());
  videoLightboxClose?.addEventListener("click", closeVideoLightbox);
  videoLightbox.querySelectorAll("[data-video-lightbox-close]").forEach((node) => {
    node.addEventListener("click", closeVideoLightbox);
  });
}

const contactModal = document.getElementById("contactModal");
const contactModalClose = document.getElementById("contactModalClose");
const openContactModalBtn = document.getElementById("openContactModal");
const openContactModalTriggers = document.querySelectorAll("[data-open-contact-modal]");
const contactModalForm = document.getElementById("contactModalForm");

function resetContactModalValidation() {
  ["contactModalNameErr", "contactModalEmailErr", "contactModalMessageErr"].forEach((id) => {
    document.getElementById(id)?.setAttribute("hidden", "");
  });
  ["contactModalName", "contactModalEmail", "contactModalMessage"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.removeAttribute("aria-invalid");
    }
  });
}

function closeContactModal() {
  if (!contactModal?.classList.contains("is-open")) return;
  contactModal.classList.remove("is-open");
  contactModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  resetContactModalValidation();
}

function openContactModal() {
  if (!contactModal || contactModal.classList.contains("is-open")) return;
  resetContactModalValidation();
  contactModal.classList.add("is-open");
  contactModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("contactModalName")?.focus();
}

openContactModalBtn?.addEventListener("click", () => openContactModal());
openContactModalTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => openContactModal());
});
contactModalClose?.addEventListener("click", closeContactModal);
contactModal?.querySelectorAll("[data-contact-modal-close]").forEach((node) => {
  node.addEventListener("click", closeContactModal);
});

contactModalForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  resetContactModalValidation();

  const nameEl = document.getElementById("contactModalName");
  const emailEl = document.getElementById("contactModalEmail");
  const messageEl = document.getElementById("contactModalMessage");

  let ok = true;

  if (!nameEl?.value.trim()) {
    ok = false;
    document.getElementById("contactModalNameErr")?.removeAttribute("hidden");
    nameEl?.setAttribute("aria-invalid", "true");
  }

  const emailVal = emailEl?.value.trim() ?? "";
  const emailLooksOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
  if (!emailVal || !emailLooksOk) {
    ok = false;
    document.getElementById("contactModalEmailErr")?.removeAttribute("hidden");
    emailEl?.setAttribute("aria-invalid", "true");
  }

  if (!messageEl?.value.trim()) {
    ok = false;
    document.getElementById("contactModalMessageErr")?.removeAttribute("hidden");
    messageEl?.setAttribute("aria-invalid", "true");
  }

  if (!ok) {
    return;
  }

  contactModalForm.reset();
  closeContactModal();
});

["contactModalName", "contactModalEmail", "contactModalMessage"].forEach((id) => {
  document.getElementById(id)?.addEventListener("input", () => {
    const errMap = {
      contactModalName: "contactModalNameErr",
      contactModalEmail: "contactModalEmailErr",
      contactModalMessage: "contactModalMessageErr"
    };
    const errId = errMap[id];
    if (errId) document.getElementById(errId)?.setAttribute("hidden", "");
    document.getElementById(id)?.removeAttribute("aria-invalid");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (searchOverlay.classList.contains("is-open")) {
    closeSearchOverlay();
    return;
  }
  if (videoLightbox?.classList.contains("is-open")) {
    closeVideoLightbox();
    return;
  }
  if (contactModal?.classList.contains("is-open")) {
    closeContactModal();
    return;
  }
  closeMarketModal();
});

// Staggered reveal animation on load and while scrolling
const revealElements = document.querySelectorAll(".reveal-up");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.22 }
);

revealElements.forEach((el, index) => {
  el.style.animationDelay = `${Math.min(index * 0.11, 0.55)}s`;
  revealObserver.observe(el);
});

// About stats card counters (0 -> target once)
const statsCounters = document.querySelectorAll("[data-counter-target]");
if (statsCounters.length > 0) {
  const statsCard = document.querySelector(".about-stats-card");
  const durationMs = 1800;

  function runStatsCounterAnimation() {
    const state = Array.from(statsCounters, (node) => ({
      node,
      target: Number.parseInt(node.dataset.counterTarget || "0", 10) || 0
    }));

    let animationStart = null;
    function tick(now) {
      if (animationStart === null) animationStart = now;
      const progress = Math.min((now - animationStart) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      state.forEach((item) => {
        const value = Math.round(item.target * eased);
        item.node.textContent = value.toLocaleString("en-US");
      });

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    }

    window.requestAnimationFrame(tick);
  }

  if (statsCard) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runStatsCounterAnimation();
            statsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    statsObserver.observe(statsCard);
  } else {
    runStatsCounterAnimation();
  }
}

// Headline text reveal (word-by-word)
const heroTitle = document.getElementById("heroTitle");
if (heroTitle) {
  const words = heroTitle.textContent.trim().split(/\s+/);
  heroTitle.innerHTML = words
    .map((word, i) => `<span class="word" style="animation-delay:${i * 0.06}s">${word}&nbsp;</span>`)
    .join("");
}

// Mouse parallax effect
const parallaxLayers = document.querySelectorAll("[data-parallax-layer]");
window.addEventListener("mousemove", (event) => {
  const xRatio = (event.clientX / window.innerWidth - 0.5) * 2;
  const yRatio = (event.clientY / window.innerHeight - 0.5) * 2;

  parallaxLayers.forEach((layer) => {
    const depth = parseFloat(layer.getAttribute("data-parallax-layer")) || 0.1;
    const moveX = -(xRatio * 22 * depth);
    const moveY = -(yRatio * 18 * depth);
    layer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
  });
});

// Particle background canvas
const canvas = document.getElementById("particles-canvas");
const context = canvas?.getContext("2d");
const particles = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  if (!canvas) return;
  particles.length = 0;
  const count = Math.max(24, Math.floor((window.innerWidth * window.innerHeight) / 38000));

  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: random(0, canvas.width),
      y: random(0, canvas.height),
      size: random(0.8, 2.6),
      speedX: random(-0.18, 0.18),
      speedY: random(-0.14, 0.14),
      alpha: random(0.2, 0.65)
    });
  }
}

function drawParticles() {
  if (!canvas || !context) return;
  context.clearRect(0, 0, canvas.width, canvas.height);

  const dotColor = "255, 163, 10";

  particles.forEach((particle) => {
    particle.x += particle.speedX;
    particle.y += particle.speedY;

    if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
    if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;

    context.beginPath();
    context.fillStyle = `rgba(${dotColor}, ${particle.alpha})`;
    context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    context.fill();
  });

  for (let i = 0; i < particles.length; i += 1) {
    for (let j = i + 1; j < particles.length; j += 1) {
      const a = particles[i];
      const b = particles[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 110) {
        const opacity = 0.11 * (1 - distance / 110);
        context.strokeStyle = `rgba(${dotColor}, ${opacity})`;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
    }
  }

  window.requestAnimationFrame(drawParticles);
}

if (canvas && context) {
  resizeCanvas();
  createParticles();
  drawParticles();
  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
}

// Premium footer interactions
const footer = document.getElementById("footer");
const backToTopBtn = document.getElementById("backToTop");
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterFeedback = document.getElementById("newsletterFeedback");

if (footer) {
  const footerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          footer.classList.add("is-visible");
          footerObserver.unobserve(footer);
        }
      });
    },
    { threshold: 0.18 }
  );
  footerObserver.observe(footer);
}

function toggleBackToTop() {
  if (!backToTopBtn) return;
  if (window.scrollY > 280) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
}

window.addEventListener("scroll", toggleBackToTop, { passive: true });
toggleBackToTop();

backToTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = newsletterEmail?.value.trim() ?? "";
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!newsletterFeedback) return;

  if (!valid) {
    newsletterFeedback.textContent = "Please enter a valid email address.";
    newsletterFeedback.style.color = "#ffb3a9";
    return;
  }

  newsletterFeedback.textContent = "Thank you! You are subscribed to Mangoastic export updates.";
  newsletterFeedback.style.color = "#ffd979";
  newsletterForm.reset();
});
