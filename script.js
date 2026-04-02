const addButton = document.getElementById("addButton");
const nameInput = document.getElementById("nameInput");
const priceInput = document.getElementById("priceInput");
const products = document.getElementById("products");
const plus = document.querySelector(".plus");

function createCard(name, price) {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
        <div class="product-card__title">${name}</div>
        <div class="product-card__price">${price}<span> р. </span></div>
        <button class="product-card__delete">Удалить</button>
    `;

    products.prepend(card);

    card.querySelector(".product-card__delete").addEventListener("click", () => {
        card.remove();
    });
}

addButton.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const price = priceInput.value.trim();
    if (!name || !price) return alert("Пожалуйста, заполните оба поля!");

    createCard(name, price);

    nameInput.value = "";
    priceInput.value = "";
});

plus.addEventListener("click", () => {
    createCard("Товар", "100");
});

products.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    if (!card) return;
    if (e.target.classList.contains("product-card__delete")) return;

    card.classList.toggle("product-card--active");
});

const cursor = document.createElement("img");
cursor.src = "imgs/pngwing.com.png";
cursor.style.cssText = `
    position: fixed;
    width: 40px;
    height: 40px;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
`;
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});