function addToCart(id, name, price, image, quantity) {
    let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItemIndex = cartItems.findIndex(item => item.id === id);
    if (existingItemIndex!== -1) {
        cartItems[existingItemIndex].quantity = quantity;
    } else {
        cartItems.push({ id, name, price, image, quantity });
    }

    localStorage.setItem("cart", JSON.stringify(cartItems));

    window.location.href = "cart.html";
}

function renderCartItems() {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    const cartItemsContainer = document.getElementById("cart-item");

    if (!cartItemsContainer) {
        console.error("Cart items container not found!");
        return;
    }

    cartItemsContainer.innerHTML = "";

    cartItems.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><button class="remove-button" data-id="${item.id}">Remove</button></td>
            <td><img src="${item.image}" alt="${item.name}" class="product-image"></td>
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td>${item.quantity}</td>
            <td>${(item.price * item.quantity).toFixed(2)}</td>
        `;
        cartItemsContainer.appendChild(row);
    });

    const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    document.getElementById("total").textContent = `$${totalPrice.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", function () {
    renderCartItems();

    document.getElementById("cart-item").addEventListener("click", function (event) {
        if (event.target.classList.contains("remove-button")) {
            const itemId = event.target.dataset.id;

            let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
            cartItems = cartItems.filter(item => item.id !== itemId);
            localStorage.setItem("cart", JSON.stringify(cartItems));

            renderCartItems();
        }
    });

    const addToCartButtons = document.querySelectorAll(".add-to-cart-button");
    addToCartButtons.forEach(button => {
        button.addEventListener("click", function () {
            const id = button.parentElement.getAttribute("data-id");
            const name = button.parentElement.getAttribute("data-name");
            const price = button.parentElement.getAttribute("data-price");
            const image = button.parentElement.getAttribute("data-image");

            addToCart(1, "Green and White combination suit", 78.85, "product-1.jpg");
            addToCart(2, "Women's leather cargo pants", 99.99, "product-2.jpg");
            addToCart(3, "Women's 3 Piece Tank Tops", 79.99, "product-3.jpg");
        });
    });
})

