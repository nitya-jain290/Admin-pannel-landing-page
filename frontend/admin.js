const API_URL = "http://127.0.0.1:5000";

// PROJECT FORM
document.getElementById("projectForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("pname").value,
    image: document.getElementById("pimage").value,
    description: document.getElementById("pdesc").value
  };

  const res = await fetch(`${API_URL}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  alert(result.message);

  this.reset();
});


// CLIENT FORM
document.getElementById("clientForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("cname").value,
    image: document.getElementById("cimage").value,
    description: document.getElementById("cdesc").value,
    designation: document.getElementById("cdesig").value
  };

  const res = await fetch(`${API_URL}/clients`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  alert(result.message);

  this.reset();
});
