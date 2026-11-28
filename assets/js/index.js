"use strict";

window.onload = function () {
  initTheme();
  initMobileMenu();
  initActiveNav();
  initPortfolioTabs();
  initCarousel();
  initSidebar();
  initScrollToTop();
  initCustomSelects();
  initContactForm();
};

function initTheme() {
  var themeBtn = document.getElementById("theme-toggle-button");
  var savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else if (savedTheme === "light") {
    document.documentElement.classList.remove("dark");
  }

  themeBtn.addEventListener("click", function () {
    if (document.documentElement.classList.contains("dark")) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  });
}

function initMobileMenu() {
  var menuBtn = document.getElementById("mobile-menu-button");
  var navLinks = document.getElementById("nav-links");
  var menuIcon = menuBtn.querySelector("i");

  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    var isOpen = navLinks.classList.contains("active");

    if (isOpen) {
      menuIcon.classList.remove("fa-bars");
      menuIcon.classList.add("fa-times");
    } else {
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars");
    }
  });

  var links = navLinks.querySelectorAll("a");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      navLinks.classList.remove("active");
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars");
    });
  }
}

function initActiveNav() {
  var links = document.querySelectorAll('#nav-links a[href^="#"]');
  var sections = document.querySelectorAll("section");

  window.addEventListener("scroll", function () {
    var scrollPos = window.scrollY + 150;
    var currentId = "";

    for (var i = 0; i < sections.length; i++) {
      if (scrollPos >= sections[i].offsetTop) {
        currentId = sections[i].getAttribute("id");
      }
    }

    for (var j = 0; j < links.length; j++) {
      links[j].classList.remove("active");
      var href = links[j].getAttribute("href");
      if (href === "#" + currentId) {
        links[j].classList.add("active");
      }
    }
  });
}

function initPortfolioTabs() {
  var buttons = document.querySelectorAll(".portfolio-filter");
  var items = document.querySelectorAll(".portfolio-item");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      var filter = this.getAttribute("data-filter");

      for (var j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white",
        );
        buttons[j].classList.add(
          "bg-white",
          "text-slate-600",
          "border",
          "border-slate-300",
        );
      }

      this.classList.remove(
        "bg-white",
        "text-slate-600",
        "border",
        "border-slate-300",
      );
      this.classList.add(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );

      for (var k = 0; k < items.length; k++) {
        var category = items[k].getAttribute("data-category");
        if (filter === "all" || filter === category) {
          items[k].style.display = "block";
        } else {
          items[k].style.display = "none";
        }
      }
    });
  }
}

function initCarousel() {
  var track = document.getElementById("testimonials-carousel");
  var nextBtn = document.getElementById("next-testimonial");
  var prevBtn = document.getElementById("prev-testimonial");
  var cards = document.querySelectorAll(".testimonial-card");
  var dotsContainer = document.querySelector('#testimonials [role="tablist"]');

  var currentIndex = 0;
  var cardsPerView = 1;
  var maxIndex = 0;

  function updateLayout() {
    if (window.innerWidth >= 1024) {
      cardsPerView = 3;
    } else if (window.innerWidth >= 640) {
      cardsPerView = 2;
    } else {
      cardsPerView = 1;
    }

    maxIndex = cards.length - cardsPerView;
    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }

    createDots();
    updateCarousel();
  }

  function createDots() {
    dotsContainer.innerHTML = "";
    for (var i = 0; i <= maxIndex; i++) {
      var dot = document.createElement("button");
      dot.className =
        "w-3 h-3 rounded-full bg-slate-400 transition-all duration-300 hover:scale-125";
      dot.setAttribute("data-index", i);

      dot.addEventListener("click", function () {
        currentIndex = parseInt(this.getAttribute("data-index"));
        updateCarousel();
      });

      dotsContainer.appendChild(dot);
    }
  }

  function updateCarousel() {
    track.style.transform =
      "translateX(" + currentIndex * (100 / cardsPerView) + "%)";

    var dots = dotsContainer.querySelectorAll("button");
    for (var i = 0; i < dots.length; i++) {
      if (i === currentIndex) {
        dots[i].classList.add("bg-accent", "w-8");
        dots[i].classList.remove("bg-slate-400", "w-3");
      } else {
        dots[i].classList.remove("bg-accent", "w-8");
        dots[i].classList.add("bg-slate-400", "w-3");
      }
    }
  }

  nextBtn.addEventListener("click", function () {
    if (currentIndex < maxIndex) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateCarousel();
  });

  prevBtn.addEventListener("click", function () {
    if (currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = maxIndex;
    }
    updateCarousel();
  });

  window.addEventListener("resize", updateLayout);
  updateLayout();
}

function initSidebar() {
  var gearBtn = document.getElementById("settings-toggle");
  var sidebar = document.getElementById("settings-sidebar");
  var closeBtn = document.getElementById("close-settings");
  var resetBtn = document.getElementById("reset-settings");
  var colorsContainer = document.getElementById("theme-colors-grid");
  var fontBtns = document.querySelectorAll(".font-option");

  var colors = [
    { p: "#6366f1", s: "#8b5cf6", a: "#a855f7" },
    { p: "#ec4899", s: "#f97316", a: "#fb923c" },
    { p: "#10b981", s: "#059669", a: "#34d399" },
    { p: "#3b82f6", s: "#06b6d4", a: "#22d3ee" },
    { p: "#ef4444", s: "#f43f5e", a: "#fb7185" },
    { p: "#f59e0b", s: "#ea580c", a: "#fbbf24" },
  ];

  gearBtn.addEventListener("click", function () {
    sidebar.classList.toggle("translate-x-full");
  });

  closeBtn.addEventListener("click", function () {
    sidebar.classList.add("translate-x-full");
  });

  function changeFont(fontName) {
    document.body.className = document.body.className.replace(/font-\w+/g, "");
    document.body.classList.add("font-" + fontName);
    localStorage.setItem("font", fontName);

    for (var i = 0; i < fontBtns.length; i++) {
      fontBtns[i].classList.remove("border-primary", "bg-primary/10");
      if (fontBtns[i].getAttribute("data-font") === fontName) {
        fontBtns[i].classList.add("border-primary", "bg-primary/10");
      }
    }
  }

  for (var i = 0; i < fontBtns.length; i++) {
    fontBtns[i].addEventListener("click", function () {
      changeFont(this.getAttribute("data-font"));
    });
  }

  for (var j = 0; j < colors.length; j++) {
    var btn = document.createElement("button");
    btn.className =
      "w-full h-10 rounded-lg relative flex items-center justify-center border-2 border-transparent transition-all";
    btn.style.background =
      "linear-gradient(135deg, " + colors[j].p + ", " + colors[j].s + ")";
    btn.innerHTML =
      '<i class="fa-solid fa-check text-white" style="display: none;"></i>';
    btn.setAttribute("data-index", j);

    btn.addEventListener("click", function () {
      var index = parseInt(this.getAttribute("data-index"));
      var selectedColor = colors[index];

      document.documentElement.style.setProperty(
        "--color-primary",
        selectedColor.p,
      );
      document.documentElement.style.setProperty(
        "--color-secondary",
        selectedColor.s,
      );
      document.documentElement.style.setProperty(
        "--color-accent",
        selectedColor.a,
      );

      var allBtns = colorsContainer.querySelectorAll("button");
      for (var k = 0; k < allBtns.length; k++) {
        allBtns[k].querySelector("i").style.display = "none";
        allBtns[k].style.borderColor = "transparent";
      }

      this.querySelector("i").style.display = "block";
      this.style.borderColor = "#fff";

      localStorage.setItem("colorIndex", index);
    });

    colorsContainer.appendChild(btn);
  }

  resetBtn.addEventListener("click", function () {
    localStorage.clear();
    window.location.reload();
  });

  var savedFont = localStorage.getItem("font");
  if (savedFont) {
    changeFont(savedFont);
  } else {
    changeFont("tajawal");
  }

  var savedColor = localStorage.getItem("colorIndex");
  if (savedColor !== null) {
    colorsContainer.children[savedColor].click();
  } else {
    colorsContainer.children[0].click();
  }
}

function initScrollToTop() {
  var btn = document.getElementById("scroll-to-top");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      btn.classList.remove("opacity-0", "invisible");
    } else {
      btn.classList.add("opacity-0", "invisible");
    }
  });

  btn.addEventListener("click", function () {
    window.scrollTo(0, 0);
  });
}

function initCustomSelects() {
  var selects = document.querySelectorAll(".custom-select");

  for (var i = 0; i < selects.length; i++) {
    selects[i].addEventListener("click", function () {
      var options = this.nextElementSibling;
      if (options.classList.contains("hidden")) {
        options.classList.remove("hidden");
      } else {
        options.classList.add("hidden");
      }
    });
  }

  var optionsList = document.querySelectorAll(".custom-option");
  for (var j = 0; j < optionsList.length; j++) {
    optionsList[j].addEventListener("click", function () {
      var text = this.innerHTML;
      var selectBox = this.parentElement.previousElementSibling;

      selectBox.querySelector(".selected-text").innerHTML = text;
      selectBox
        .querySelector(".selected-text")
        .classList.remove("text-slate-500");

      this.parentElement.classList.add("hidden");
    });
  }
}

function initContactForm() {
  var form = document.querySelector("#contact form");
  var status = document.getElementById("form-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.hidden = false;
  });
}
