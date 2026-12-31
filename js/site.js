(function () {
  var home = window.location.protocol + "//" + window.location.host + "/";
  document.querySelectorAll("a.brand").forEach(function (link) {
    link.setAttribute("href", home);
    link.addEventListener("click", function (event) {
      event.preventDefault();
      window.location.assign(home);
    });
  });

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
})();
