(function () {
  var toggle = document.querySelector(".sf-nav-toggle");
  var nav = document.querySelector(".sf-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("sf-mobile-open");
    });
  }

  document.querySelectorAll(".sf-nav > li").forEach(function (li) {
    var sub = li.querySelector(":scope > .sf-submenu");
    if (!sub) return;
    var a = li.querySelector(":scope > a");
    if (!a) return;
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (window.innerWidth <= 767) {
        li.classList.toggle("sf-open");
      }
    });
  });

  var searchBtn = document.querySelector(".sf-search-toggle");
  var backdrop = document.querySelector(".sf-search-backdrop");
  var closeBtn = document.querySelector(".sf-search-close");
  if (searchBtn && backdrop) {
    searchBtn.addEventListener("click", function () {
      backdrop.classList.add("sf-active");
      var input = backdrop.querySelector('input[type="search"]');
      if (input) input.focus();
    });
  }
  if (closeBtn && backdrop) {
    closeBtn.addEventListener("click", function () {
      backdrop.classList.remove("sf-active");
    });
  }
  if (backdrop) {
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) backdrop.classList.remove("sf-active");
    });
  }
})();
