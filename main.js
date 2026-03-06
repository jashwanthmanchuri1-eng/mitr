/* ========================================
   KadalMitr – Interactive JavaScript
   ======================================== */

// --- Scroll Animations via IntersectionObserver ---
const animateElements = document.querySelectorAll(".animate-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
);

animateElements.forEach((el) => observer.observe(el));

// --- Navbar scroll effect ---
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// --- Mobile hamburger menu ---
const hamburger = document.getElementById("nav-hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const spans = hamburger.querySelectorAll("span");
  if (navLinks.classList.contains("open")) {
    spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
  } else {
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  }
});

// Close mobile menu when clicking a link
navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    const spans = hamburger.querySelectorAll("span");
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  });
});

// --- Phone App Tab Switching ---
const appTabs = document.querySelectorAll(".app-tab");
const appScreens = document.querySelectorAll(".phone-app-screen");

appTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.target;

    appTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    appScreens.forEach((screen) => {
      screen.classList.remove("active");
      if (screen.dataset.screen === target) {
        screen.classList.add("active");
      }
    });
  });
});

// --- Counter Animation ---
const counters = document.querySelectorAll(".counter");
let countersAnimated = false;

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        counters.forEach((counter) => {
          const target = parseInt(counter.dataset.target);
          const duration = 2000;
          const start = performance.now();

          const animate = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            counter.textContent = current.toLocaleString("en-IN");

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              counter.textContent = target.toLocaleString("en-IN");
            }
          };

          requestAnimationFrame(animate);
        });
      }
    });
  },
  { threshold: 0.3 },
);

const marketSection = document.getElementById("market");
if (marketSection) counterObserver.observe(marketSection);

// --- Safety System Simulation ---
const safetyTrigger = document.getElementById("safety-trigger-btn");
const safetySteps = document.querySelectorAll(".safety-step");

safetyTrigger?.addEventListener("click", () => {
  safetyTrigger.disabled = true;
  safetyTrigger.textContent = "⏳ Running...";

  safetySteps.forEach((step, index) => {
    setTimeout(
      () => {
        step.classList.add("completed");
        step.querySelector(".safety-check").textContent = "✅";

        if (index === safetySteps.length - 1) {
          safetyTrigger.textContent = "✅ Simulation Complete";
          setTimeout(() => {
            safetySteps.forEach((s) => {
              s.classList.remove("completed");
              s.querySelector(".safety-check").textContent = "⏳";
            });
            safetyTrigger.disabled = false;
            safetyTrigger.textContent = "▶ Run Simulation";
          }, 3000);
        }
      },
      (index + 1) * 1200,
    );
  });
});

// --- Interactive Demo (Fishing Trip Simulation) ---
const demoSteps = document.querySelectorAll(".demo-step");
const demoDots = document.querySelectorAll(".demo-progress-dot");
const demoNextBtns = document.querySelectorAll(".demo-next-btn");

function goToStep(stepIndex) {
  demoSteps.forEach((s) => s.classList.remove("active"));
  demoDots.forEach((d) => d.classList.remove("active"));

  const targetStep = document.getElementById(`demo-step-${stepIndex}`);
  if (targetStep) {
    targetStep.classList.add("active");
  }

  demoDots.forEach((dot) => {
    if (parseInt(dot.dataset.step) === stepIndex) {
      dot.classList.add("active");
    }
  });
}

demoNextBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = parseInt(btn.dataset.next);
    goToStep(next);
  });
});

demoDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    goToStep(parseInt(dot.dataset.step));
  });
});

// --- Smooth scroll for anchor links ---
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (targetId === "#") return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// --- Parallax on hero (subtle) ---
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero-bg img");
  if (hero && window.scrollY < window.innerHeight) {
    hero.style.transform = `translateY(${window.scrollY * 0.3}px) scale(1.1)`;
  }
});

// --- Story horizontal scroll via mouse wheel ---
const storyContainer = document.querySelector(".story-scroll-container");
if (storyContainer) {
  storyContainer.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        storyContainer.scrollLeft += e.deltaY;
      }
    },
    { passive: false },
  );
}

// --- SOS button demo effect in app demo ---
const sosDemoBtn = document.getElementById("sos-demo-btn");
let sosTimeout;
sosDemoBtn?.addEventListener("mousedown", () => {
  sosDemoBtn.style.transform = "scale(0.9)";
  sosTimeout = setTimeout(() => {
    sosDemoBtn.style.background = "linear-gradient(135deg, #ff3333, #ff6666)";
    sosDemoBtn.querySelector(".sos-text").textContent = "!!!";
    setTimeout(() => {
      sosDemoBtn.style.background = "";
      sosDemoBtn.style.transform = "";
      sosDemoBtn.querySelector(".sos-text").textContent = "SOS";
    }, 2000);
  }, 1000);
});
sosDemoBtn?.addEventListener("mouseup", () => {
  clearTimeout(sosTimeout);
  sosDemoBtn.style.transform = "";
});

// --- Journey steps staggered animation ---
const journeySteps = document.querySelectorAll(".journey-step");
const journeyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateX(0)";
        }, index * 200);
        journeyObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);

journeySteps.forEach((step) => {
  step.style.opacity = "0";
  step.style.transform = "translateX(-30px)";
  step.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  journeyObserver.observe(step);
});

// --- Product card tilt effect ---
document.querySelectorAll(".product-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-8px) perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

console.log("🌊 KadalMitr – Ocean Friend | Loaded");
