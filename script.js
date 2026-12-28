// CIAA Agent Pro
// CIAA AGENT PRO

document.addEventListener("DOMContentLoaded", function () {

  const app = document.getElementById("app");

  if (!app) return;

  app.innerHTML = `
    <div class="ciaa-dashboard">
      <h1>CIAA AGENT PRO</h1>
      <p>United Agents. Stronger Businesses.</p>

      <h2>Agent Dashboard</h2>

      <div class="ciaa-menu">
        <button onclick="showSection('progress')">My Progress</button>
        <button onclick="showSection('targets')">My Targets</button>
        <button onclick="showSection('leads')">My Leads</button>
        <button onclick="showSection('products')">Compare Products</button>
        <button onclick="showSection('appointments')">Appointments</button>
      </div>

      <div id="ciaa-content">
        <h3>Welcome to CIAA Agent Pro</h3>
        <p>Your insurance business management platform.</p>
      </div>
    </div>
  `;
});

function showSection(section) {
  const content = document.getElementById("ciaa-content");

  const sections = {
    progress: "Track your insurance business progress.",
    targets: "Set and monitor your sales targets.",
    leads: "Create and manage your client leads.",
    products: "Compare insurance products from different companies.",
    appointments: "Manage your client appointments and reminders."
  };

  content.innerHTML = `
    <h3>${section.toUpperCase()}</h3>
    <p>${sections[section]}</p>
    <button onclick="location.reload()">Back to Dashboard</button>
  `;
}
// CIAA Agent Pro Dashboard
function showDashboard() {
  const app = document.getElementById("app");

  if (!app) return;

  app.innerHTML = `
    <h2>CIAA Agent Pro</h2>
    <p>United Agents. Stronger Businesses.</p>

    <h3>Agent Dashboard</h3>
    <button onclick="showTargets()">My Targets</button>
    <button onclick="showLeads()">My Leads</button>
    <button onclick="showReminders()">Reminders</button>
    <button onclick="showProgress()">My Progress</button>
  `;
}

function showTargets() {
  alert("CIAA Agent Pro: Your sales targets");
}

function showLeads() {
  alert("CIAA Agent Pro: Manage your leads");
}

function showReminders() {
  alert("CIAA Agent Pro: Your appointment reminders");
}

function showProgress() {
  alert("CIAA Agent Pro: Track your progress");
}
// CIAA Agent Pro
console.log("CIAA Agent Pro is running!");
console.log("CIAA Agent Pro is running successfully!");
console.log("CIAA Agent Pro is running successfully!");
