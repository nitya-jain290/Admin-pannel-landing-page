
console.log("script.js loaded");

// ---------------- CONTACT FORM ----------------
document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("mobile").value,
    city: document.getElementById("city").value
  };

  const res = await fetch("http://127.0.0.1:5000/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  alert(result.message);

  this.reset();
});

// ---------------- NEWSLETTER ----------------
document.getElementById("newsletterForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const email = document.getElementById("newsEmail").value;

  const res = await fetch("http://127.0.0.1:5000/newsletter", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email })
  });

  const result = await res.json();
  alert(result.message);

  this.reset();
});
