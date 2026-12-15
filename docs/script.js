// CIAA AGENT PRO
// Main JavaScript functionality

document.addEventListener("DOMContentLoaded", function () {

  console.log("CIAA Agent Pro loaded successfully.");

  // Welcome message
  const welcome = document.querySelector(".hero");

  if (welcome) {
    welcome.setAttribute("aria-label", "Welcome to CIAA Agent Pro");
  }

  // Navigation links
  const links = document.querySelectorAll("nav a");

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      console.log("CIAA navigation:", link.textContent);
    });
  });

});

// Platform information
const CIAA = {
  name: "CIAA Agent Pro",
  organisation: "Coast Insurance Agents Association",
  headquarters: "Malindi, Kilifi County, Kenya",
  slogan: "United Agents. Stronger Businesses. Financially Empowered Futures."
};

console.log(CIAA.name);