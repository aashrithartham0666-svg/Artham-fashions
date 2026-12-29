const products = [
  { id: 1, name: "Linen Blazer", detail: "Natural / Tailored fit", price: 189, thumb: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=300&q=80" },
  { id: 2, name: "Leather Tote", detail: "Espresso / Italian leather", price: 240, thumb: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&q=80" },
  { id: 3, name: "Silk Column Dress", detail: "Onyx / Silk blend", price: 210, thumb: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=300&q=80" },
  { id: 4, name: "Relaxed Cotton Shirt", detail: "Chalk / Organic cotton", price: 98, thumb: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=300&q=80" }
];

let cart = [];
try {
  cart = JSON.parse(sessionStorage.getItem("aureaCart")) || [];
  if (!Array.isArray(cart)) cart = [];
} catch (error) {
  cart = [];
}
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const drawerCount = document.getElementById("drawerCount");
const subtotal = document.getElementById("subtotal");
const checkoutModal = document.getElementById("checkoutModal");

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...products.find(item => item.id === id), quantity: 1 });
  renderCart();
  openCart();
  showToast("Added to your bag");
}

function changeQuantity(id, delta) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  renderCart();
}

function cartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function cartQuantity() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function renderCart() {
  const count = cartQuantity();
  sessionStorage.setItem("aureaCart", JSON.stringify(cart));
  cartCount.textContent = count;
  drawerCount.textContent = `(${count})`;
  subtotal.textContent = `$${cartTotal()}`;
  document.getElementById("checkoutButton").disabled = count === 0;
  const summaryBar = document.getElementById("cartSummaryBar");
  summaryBar.classList.toggle("visible", count > 0);
  document.getElementById("summaryBarCount").textContent = `${count} ${count === 1 ? "item" : "items"}`;
  document.getElementById("summaryBarTotal").textContent = `$${cartTotal()}`;

  if (!cart.length) {
    cartItems.innerHTML = `<div class="empty-cart"><p>Your bag is empty</p><span>Discover our latest collection.</span></div>`;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-thumb" style="background-image:url('${item.thumb}')"></div>
        <div>
          <h3>${item.name}</h3>
          <p>${item.detail}</p>
          <div class="quantity">
            <button type="button" onclick="changeQuantity(${item.id}, -1)" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button type="button" onclick="changeQuantity(${item.id}, 1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <strong>$${item.price * item.quantity}</strong>
      </div>
    `).join("");
  }
  renderSummary();
}

function renderSummary() {
  const total = cartTotal();
  const summarySubtotal = document.getElementById("summarySubtotal");
  const summaryTotal = document.getElementById("summaryTotal");
  const payAmount = document.getElementById("payAmount");
  const summaryItems = document.getElementById("summaryItems");
  if (summarySubtotal) summarySubtotal.textContent = `$${total}`;
  if (summaryTotal) summaryTotal.textContent = `$${total}`;
  if (payAmount) payAmount.textContent = `$${total}`;
  if (summaryItems) summaryItems.innerHTML = cart.map(item => `
    <div class="summary-item">
      <div class="summary-thumb" style="background-image:url('${item.thumb}')"></div>
      <div><h4>${item.name}</h4><p>Qty ${item.quantity}</p></div>
      <strong>$${item.price * item.quantity}</strong>
    </div>
  `).join("");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

document.querySelectorAll(".quick-add").forEach(button => {
  button.addEventListener("click", () => addToCart(Number(button.dataset.id)));
});
document.querySelectorAll(".wishlist").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
    button.textContent = button.classList.contains("active") ? "♥" : "♡";
  });
});
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("accountButton").addEventListener("click", () => {
  const customer = sessionStorage.getItem("aureaCustomer");
  window.location.href = customer ? "profile.html" : "login.html";
});
document.getElementById("summaryViewCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartDrawer.addEventListener("click", event => {
  if (event.target === cartDrawer) closeCart();
});
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) return;
  closeCart();
  checkoutModal.classList.add("open");
  checkoutModal.setAttribute("aria-hidden", "false");
  renderSummary();
});
document.getElementById("summaryCheckout").addEventListener("click", () => {
  if (!cart.length) return;
  closeCart();
  checkoutModal.classList.add("open");
  checkoutModal.setAttribute("aria-hidden", "false");
  renderSummary();
});
document.getElementById("closeCheckout").addEventListener("click", () => {
  checkoutModal.classList.remove("open");
  checkoutModal.setAttribute("aria-hidden", "true");
});
checkoutModal.addEventListener("click", event => {
  if (event.target === checkoutModal) {
    checkoutModal.classList.remove("open");
    checkoutModal.setAttribute("aria-hidden", "true");
  }
});

document.querySelectorAll(".payment-option").forEach(option => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".payment-option").forEach(item => item.classList.remove("active"));
    option.classList.add("active");
    const payment = option.querySelector("input").value;
    const cardFields = document.getElementById("cardFields");
    cardFields.style.display = payment === "card" ? "block" : "none";
    cardFields.querySelectorAll("input").forEach(input => {
      input.required = payment === "card";
    });
  });

  const cardNumberInput = document.getElementById("cardNumber");
  cardNumberInput.addEventListener("input", () => {
    const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 16);
    cardNumberInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  });

  const cardExpiryInput = document.getElementById("cardExpiry");
  cardExpiryInput.addEventListener("input", () => {
    const digits = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
    cardExpiryInput.value = digits.length > 2
      ? `${digits.slice(0, 2)} / ${digits.slice(2)}`
      : digits;
  });
});

document.getElementById("paymentForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!event.currentTarget.checkValidity()) {
    event.currentTarget.reportValidity();
    return;
  }

  const selectedPayment = event.currentTarget.elements.payment.value;
  const payButton = event.currentTarget.querySelector(".pay-button");
  payButton.disabled = true;
  payButton.textContent = "Processing...";
  setTimeout(() => {
    const order = {
      id: `AU${Date.now().toString().slice(-8)}`,
      total: cartTotal(),
      items: cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      payment: selectedPayment,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    };
    sessionStorage.setItem("aureaLastOrder", JSON.stringify(order));
    cart = [];
    renderCart();
    window.location.href = "confirmation.html";
  }, 900);
});

renderCart();
