document.addEventListener("DOMContentLoaded", () => {
  // --- Dark Mode Toggle ---
  const toggleBtn = document.getElementById('darkModeToggle');
  const body = document.body;

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️";
  }

  toggleBtn.addEventListener('click', () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    toggleBtn.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
    toggleBtn.classList.add("clicked");
    setTimeout(() => toggleBtn.classList.remove("clicked"), 150);
  });

  // --- Typing Effect ---
  const typingText = document.getElementById("typing-text");
  const titles = ["Creative Designer", "Web Developer", "Editor", "Freelancer", "Entrepreneur"];
  let titleIndex = 0,
    charIndex = 0,
    isDeleting = false;

  function typeEffect() {
    const currentTitle = titles[titleIndex];
    const currentChar = currentTitle.substring(0, charIndex);
    typingText.textContent = currentChar;

    if (!isDeleting && charIndex < currentTitle.length) {
      charIndex++;
      setTimeout(typeEffect, 100);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(typeEffect, 50);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) titleIndex = (titleIndex + 1) % titles.length;
      setTimeout(typeEffect, 1000);
    }
  }
  typeEffect();

  // --- Progress Bar Animation (Intersection Observer) ---
  const progressObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.progress');
        bar.style.width = bar.getAttribute('data-value');
        progressObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5 // Trigger when 50% of the element is visible
  });

  document.querySelectorAll('.skill-card').forEach(card => {
    progressObserver.observe(card);
  });

  // --- Design Filter Buttons ---
  const filterButtons = document.querySelectorAll(".filter-btn");
  const designCards = document.querySelectorAll(".design-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.getAttribute("data-filter");

      designCards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || filter === category) {
          card.style.display = "block";
          card.classList.remove("hidden-design");
        } else {
          card.style.display = "none";
          card.classList.add("hidden-design");
        }
      });
    });
  });

  // --- GLightbox Initialization ---
  const lightbox = GLightbox({ selector: '.glightbox' });
});

document.addEventListener("DOMContentLoaded", () => {
    // ... (your existing code for dark mode, typing effect, etc.) ...

    // --- Hamburger Menu Functionality ---
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');

    hamburger.addEventListener('click', () => {
        navbar.classList.toggle('open');
    });

    // Close the menu when a link is clicked (for better UX)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
        });
    });
});