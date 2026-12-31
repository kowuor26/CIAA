
// CIAA Agent Pro
document.addEventListener("DOMContentLoaded", function () {
  console.log("CIAA Agent Pro is ready!");

  const app = document.getElementById("app");

  if (app) {
    app.innerHTML = `
      <h1>CIAA AGENT PRO</h1>
      <h3>Coast Insurance Agents Association</h3>
      <p>United Agents. Stronger Businesses.</p>
      <button onclick="alert('Welcome to CIAA Agent Pro!')">
        Get Started
      </button>
    `;
  }
});