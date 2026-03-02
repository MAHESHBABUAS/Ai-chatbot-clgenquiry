let faqData = {};
let failCount = 0;

// Load JSON data
fetch('faq.json')
  .then(response => response.json())
  .then(data => faqData = data)
  .catch(err => console.error("Error loading FAQ:", err));

// DOM elements
const userInput = document.getElementById('userInput');
const chatbox = document.getElementById('chatbox');
const sendBtn = document.getElementById('sendBtn');
const micBtn = document.getElementById('micBtn');
const toggleMode = document.getElementById('toggleMode');
const downloadBtn = document.getElementById('downloadBtn');
const clearChatBtn = document.getElementById('clearChat');
const suggestions = document.querySelectorAll('.suggestion');

const synth = window.speechSynthesis;

// Functions
function addMessage(message, sender = "bot") {
  const div = document.createElement("div");
  div.className = sender === "user" ? "user-message" : "bot-message";
  
  // Use innerHTML instead of textContent to allow links in messages
  div.innerHTML = message;

  chatbox.appendChild(div);
  chatbox.scrollTop = chatbox.scrollHeight;
  saveToLocalStorage();
  if (sender === "bot") speak(message);
}

function speak(text) {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(text);
    synth.speak(utter);
  }
}

function saveToLocalStorage() {
  localStorage.setItem("chatHistory", chatbox.innerHTML);
}

function loadChatHistory() {
  const saved = localStorage.getItem("chatHistory");
  if (saved) chatbox.innerHTML = saved;
}

function clearChat() {
  chatbox.innerHTML = '';
  localStorage.removeItem("chatHistory");
}

function generateResponse(input) {
  input = input.toLowerCase();
  for (const key in faqData) {
    if (input.includes(key.toLowerCase())) {
      failCount = 0;
      return faqData[key];
    }
  }
  failCount++;
  if (failCount >= 3) {
    failCount = 0;
    return `I'm having trouble answering your query. Please contact a human representative for help:
    📧 Email: <a href="mailto:avulamahesh709@gmail.com">dsbamail@gmail.com</a>
    📱 WhatsApp: <a href="https://wa.me/919148379798" target="_blank">Chat on WhatsApp</a>`;
  }
  return "Sorry, I didn’t understand that. Can you rephrase?";
}

// Typing effect
function showTyping(callback) {
  const typing = document.createElement('div');
  typing.className = 'typing-indicator';
  typing.innerHTML = '<span></span><span></span><span></span>';
  chatbox.appendChild(typing);
  chatbox.scrollTop = chatbox.scrollHeight;
  setTimeout(() => {
    typing.remove();
    callback();
  }, 1000);
}

// Events
sendBtn.addEventListener("click", () => {
  const input = userInput.value.trim();
  if (!input) return;
  addMessage(input, "user");
  userInput.value = "";
  showTyping(() => {
    const response = generateResponse(input);
    addMessage(response, "bot");
  });
});

userInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendBtn.click();
});

micBtn.addEventListener("click", () => {
  if (!('webkitSpeechRecognition' in window)) {
    alert("Speech Recognition not supported.");
    return;
  }
  const recognition = new webkitSpeechRecognition();
  recognition.lang = "en-US";
  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    userInput.value = transcript;
    sendBtn.click();
  };
  recognition.start();
});

toggleMode.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggleMode.textContent = document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

downloadBtn.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  let content = "";
  chatbox.querySelectorAll(".user-message, .bot-message").forEach(msg => {
    content += msg.textContent + "\n\n";
  });
  doc.text(content, 10, 10);
  doc.save("chat_history.pdf");
});

clearChatBtn.addEventListener("click", clearChat);

suggestions.forEach(btn => {
  btn.addEventListener("click", () => {
    userInput.value = btn.textContent;
    sendBtn.click();
  });
});

// Load history
loadChatHistory();
