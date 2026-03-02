// Simple username/password (can be improved later)
const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    localStorage.setItem("adminLoggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("loginStatus").textContent = "Invalid credentials!";
  }
}

function logout() {
  localStorage.removeItem("adminLoggedIn");
  window.location.href = "login.html";
}

function saveFAQ() {
  const data = document.getElementById("faqEditor").value;
  try {
    JSON.parse(data); // Validate JSON
    localStorage.setItem("faqData", data);
    document.getElementById("saveStatus").textContent = "FAQ saved locally!";
  } catch {
    document.getElementById("saveStatus").textContent = "Invalid JSON format!";
  }
}

function loadFAQ() {
  const stored = localStorage.getItem("faqData");
  fetch('../faq.json')
    .then(res => res.json())
    .then(data => {
      document.getElementById("faqEditor").value = JSON.stringify(
        stored ? JSON.parse(stored) : data,
        null,
        2
      );
    });
}

// Only run on dashboard
if (window.location.pathname.includes("dashboard.html")) {
  if (localStorage.getItem("adminLoggedIn") !== "true") {
    window.location.href = "login.html";
  } else {
    loadFAQ();
  }
}
