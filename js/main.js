

document.addEventListener("DOMContentLoaded", function () {


  const sections = document.querySelectorAll("main section");
  const navButtons = document.querySelectorAll("nav button");
  const allButtons = document.querySelectorAll("nav button, .quick-links [data-target]");


 
  function showSection(id) {
    sections.forEach(function (sec) {

      sec.style.display = (sec.id === id) ? "block" : "none";
    });

   
    navButtons.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.target === id);
    });
  }

  
  allButtons.forEach(function (btn) {

    btn.addEventListener("click", function () {

      const target = btn.getAttribute("data-target");
      if (target) {
        showSection(target);
        window.scrollTo(0, 0);

      }
    });
  });

 
  showSection("home");
});
