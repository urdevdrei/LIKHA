const CART_KEY = "brewAndCoCart";

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
        return Array.isArray(cart) ? cart : [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function money(value) {
    return "₱" + Number(value || 0).toFixed(2);
}

function renderCart() {
    const cart = getCart();
    const content = document.getElementById("cartContent");
    const subtotalElement = document.getElementById("cartSubtotal");
    const totalElement = document.getElementById("cartTotal");
    const checkoutButton = document.getElementById("checkoutButton");

    let subtotal = 0;
    let itemCount = 0;

    cart.forEach(item => {
        const price = Number(item.price) || 0;
        const quantity = Math.max(0, Number(item.quantity) || 0);
        subtotal += price * quantity;
        itemCount += quantity;
    });

    document.getElementById("cartCount").textContent = itemCount;
    subtotalElement.textContent = money(subtotal);
    totalElement.textContent = money(subtotal);

    if (cart.length === 0) {
        content.innerHTML = `
            <div class="empty-cart">
                <i class="bi bi-bag"></i>
                <h3 class="mt-3">Your bag is empty.</h3>
                <p class="text-muted-custom">Looks like you haven't added anything yet.</p>
                <a href="menu.html" class="btn btn-coffee mt-2">Explore Our Menu</a>
            </div>
        `;
        checkoutButton.classList.add("disabled");
        checkoutButton.setAttribute("aria-disabled", "true");
        return;
    }

    checkoutButton.classList.remove("disabled");
    checkoutButton.removeAttribute("aria-disabled");

    content.innerHTML = `
        <div class="table-responsive">
            <table class="table cart-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    ${cart.map((item, index) => {
                        const price = Number(item.price) || 0;
                        const quantity = Math.max(1, Number(item.quantity) || 1);
                        return `
                            <tr>
                                <td class="cart-product">${item.name}</td>
                                <td>${money(price)}</td>
                                <td>
                                    <div class="quantity-control">
                                        <button type="button" data-action="decrease" data-index="${index}" aria-label="Decrease quantity">−</button>
                                        <span>${quantity}</span>
                                        <button type="button" data-action="increase" data-index="${index}" aria-label="Increase quantity">+</button>
                                    </div>
                                </td>
                                <td>${money(price * quantity)}</td>
                                <td>
                                    <button type="button" class="btn btn-sm btn-outline-danger" data-action="remove" data-index="${index}" aria-label="Remove ${item.name}">
                                        <i class="bi bi-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        `;
                    }).join("")}
                </tbody>
            </table>
        </div>
    `;

    content.querySelectorAll("[data-action]").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);
            const action = button.dataset.action;
            const updatedCart = getCart();

            if (!updatedCart[index]) return;

            if (action === "increase") {
                updatedCart[index].quantity = (Number(updatedCart[index].quantity) || 0) + 1;
            } else if (action === "decrease") {
                updatedCart[index].quantity = Math.max(1, (Number(updatedCart[index].quantity) || 1) - 1);
            } else if (action === "remove") {
                updatedCart.splice(index, 1);
            }

            saveCart(updatedCart);
            renderCart();
        });
    });
}

document.addEventListener("DOMContentLoaded", renderCart);