document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const status = document.getElementById("formStatus");

  if (name && email && message) {
    status.textContent = "✅ Thanks for your message, " + name + "!";
    this.reset();
  } else {
    status.textContent = "❌ Please fill out all fields.";
  }
});
