let cartCount = 0;
const cartCountElement = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-cart");

addButtons.forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    cartCountElement.textContent = cartCount;
    alert("Icyicuruzwa cyongewe mu gcart!");
  });
});