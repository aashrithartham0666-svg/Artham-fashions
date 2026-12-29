let customer = null;
try {
  customer = JSON.parse(sessionStorage.getItem("aureaCustomer"));
} catch (error) {
  customer = null;
}

if (!customer) {
  window.location.replace("login.html");
} else {
  const displayName = customer.name
    .split(" ")
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  document.getElementById("customerName").textContent = displayName;
  document.getElementById("customerEmail").textContent = customer.email;
  document.getElementById("displayName").value = displayName;
  document.getElementById("detailEmail").value = customer.email;
}

function openSection(sectionName) {
  document.querySelectorAll(".account-menu button").forEach(button => {
    button.classList.toggle("active", button.dataset.section === sectionName);
  });
  document.querySelectorAll(".account-section").forEach(section => {
    section.classList.toggle("active", section.id === sectionName);
  });
}

document.querySelectorAll(".account-menu button").forEach(button => {
  button.addEventListener("click", () => openSection(button.dataset.section));
});

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => openSection(button.dataset.open));
});

document.getElementById("signOutButton").addEventListener("click", () => {
  sessionStorage.removeItem("aureaCustomer");
  window.location.replace("login.html");
});

document.getElementById("detailsForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("displayName").value.trim();
  const email = document.getElementById("detailEmail").value.trim();
  if (!name || !email) return;

  customer = { name, email };
  sessionStorage.setItem("aureaCustomer", JSON.stringify(customer));
  document.getElementById("customerName").textContent = name;
  document.getElementById("customerEmail").textContent = email;

  const toast = document.getElementById("profileToast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
});
