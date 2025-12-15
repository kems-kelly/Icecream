const mobileNav = document.querySelector(".nav-mobile");
const openMenu = document.getElementById("open-menu");
const closeMenu = document.getElementById("close-menu");

openMenu.addEventListener("click", () => mobileNav.classList.add("open"));
closeMenu.addEventListener("click", () => mobileNav.classList.remove("open"));

const nameInput = document.getElementById("customer-name");
const addressInput = document.getElementById("customer-address");
const orderItemsContainer = document.getElementById("order-items");
const emptyState = document.getElementById("empty-state");
const totalPriceEl = document.getElementById("total-price");
const placeOrderBtn = document.getElementById("place-order");
const infoText = document.getElementById("info-text");

const creamCards = document.querySelectorAll(".creamCard");

const cart = {};

const updateSummary = () => {
  orderItemsContainer.innerHTML = "";
  let total = 0;
  let hasItems = false;

  if (nameInput.value && addressInput.value) {
    orderItemsContainer.insertAdjacentHTML(
      "beforeend",
      `
      <div class="customer-summary">
        <strong>Name:</strong> ${nameInput.value}<br />
        <strong>Address:</strong> ${addressInput.value}
        <hr />
      </div>
    `
    );
  }

  for (const [name, data] of Object.entries(cart)) {
    if (data.qty > 0) {
      hasItems = true;
      const itemTotal = data.qty * data.price;
      total += itemTotal;

      orderItemsContainer.insertAdjacentHTML(
        "beforeend",
        `
        <div class="order-item">
          <span>${name} x ${data.qty}</span>
          <span>$${itemTotal.toFixed(2)}</span>
        </div>
      `
      );
    }
  }

  emptyState.style.display = hasItems ? "none" : "block";
  totalPriceEl.textContent = `$${total.toFixed(2)}`;

  const ready = nameInput.value && addressInput.value && hasItems;

  placeOrderBtn.disabled = !ready;
  placeOrderBtn.classList.toggle("disabled", !ready);
  infoText.style.display = ready ? "none" : "block";
};

creamCards.forEach((card) => {
  const [minusBtn, plusBtn] = card.querySelectorAll(".qty-btn");
  const countBtn = card.querySelector(".carbtn");

  const name =
    card.dataset.name || card.querySelector(".creamname h4").textContent;

  const price = Number(
    card.dataset.price ||
      card.querySelector(".creamname h3").textContent.replace("$", "")
  );

  cart[name] = { qty: 0, price };

  plusBtn.addEventListener("click", () => {
    cart[name].qty += 1;
    countBtn.textContent = cart[name].qty;
    updateSummary();
  });

  minusBtn.addEventListener("click", () => {
    if (cart[name].qty > 0) {
      cart[name].qty -= 1;
      countBtn.textContent = cart[name].qty;
      updateSummary();
    }
  });
});

[nameInput, addressInput].forEach((input) =>
  input.addEventListener("input", updateSummary)
);

placeOrderBtn.addEventListener("click", () => {
  alert(
    `Order Placed Successfully!\n\nName: ${nameInput.value}\nAddress: ${addressInput.value}\nTotal: ${totalPriceEl.textContent}`
  );
});
