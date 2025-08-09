// main.js  — simple tab switcher

document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("main section");
  const navButtons = document.querySelectorAll("nav button");
  const allButtons = document.querySelectorAll("nav button, .quick-links [data-target]");

  // show only the section that matches the given id
  function showSection(id) {
    sections.forEach(function (sec) {
      sec.style.display = (sec.id === id) ? "block" : "none";
    });

    // mark the active nav button (optional highlight)
    navButtons.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.target === id);
    });
  }

  // when any button with data-target is clicked, show that section
  allButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-target");
      if (target) {
        showSection(target);
        window.scrollTo(0, 0); // simple jump to top
      }
    });
  });

  // start on Home
  showSection("home");
});
