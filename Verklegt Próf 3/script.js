const items = ["Bíómiði", "Poppkorn", "Gos"];
const products = document.getElementById("productList")
const form = document.getElementById("orderForm");
const priceInput = document.getElementById("priceInput");
const countInput = document.getElementById("countInput");
const output = document.getElementById("output")

for (const item of items) {
    const product = document.createElement("li");
    product.textContent = item;
    products.appendChild(product);
}

function calculateTotal(price, count) {
    return price * count;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const price = Number(priceInput.value);
    const count = Number(countInput.value);

    output.textContent = "Heildarerð: " + calculateTotal(price, count) + "kr.";
});