document.getElementById("track-form")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const id = document.getElementById("order-id").value;
  const result = document.getElementById("track-result");
  
  // Simulated tracking response
  if (id === "123456") {
    result.innerText = "Status: Your order is out for delivery.";
  } else {
    result.innerText = "Order not found. Please try again.";
  }
});
