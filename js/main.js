console.log("JS loaded");

document.addEventListener("DOMContentLoaded", function () {

  /* Book a Demo */
  const demoButtons = document.querySelectorAll(".btn-primary");
  demoButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      alert("Thank you for your interest. Our team will contact you to schedule a demo.");
    });
  });

  /* Get Started */
  const getStartedButtons = document.querySelectorAll(".btn-secondary");
  getStartedButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.location.href = "pricing.html";
    });
  });

});
