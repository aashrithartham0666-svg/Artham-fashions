let order = null;
try {
  order = JSON.parse(sessionStorage.getItem("aureaLastOrder"));
} catch (error) {
  order = null;
}

if (!order) {
  order = {
    id: "AU00000000",
    total: 0,
    date: new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }),
    payment: "card",
    items: []
  };
}

{
  const paymentNames = {
    card: "Credit / Debit card",
    paypal: "PayPal",
    apple: "Apple Pay"
  };

  document.getElementById("orderId").textContent = order.id;
  document.getElementById("orderDate").textContent = order.date;
  document.getElementById("orderPayment").textContent = paymentNames[order.payment] || "Card";
  document.getElementById("orderTotal").textContent = `$${order.total}`;
  document.getElementById("receiptItems").innerHTML = order.items.map(item => `
    <div class="receipt-item">
      <div><strong>${item.name}</strong><p>Qty ${item.quantity}</p></div>
      <strong>$${item.price * item.quantity}</strong>
    </div>
  `).join("");
}
