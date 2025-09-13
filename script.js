// ==========================
// 9ja Station Blog - script.js
// Handles mobile navbar toggle
// ==========================
// Select elements
const menuBtn = document.querySelector("#menu-btn");
const navLinks = document.querySelector("#nav-links");
// Toggle menu on click
menuBtn.addEventListener("click", () => {
navLinks.classList.toggle("hidden");
});