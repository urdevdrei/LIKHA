
/* =====================================
   BREW & CO. - MAIN JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // FOOTER YEAR
    // =================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =================================
    // CART CONFIGURATION
    // =================================

    const CART_KEY = "brewAndCoCart";


    // Get cart from LocalStorage

    const getCart = () => {

        try {
            const cart = JSON.parse(
                localStorage.getItem(CART_KEY) || "[]"
            );

            return Array.isArray(cart) ? cart : [];

        } catch (error) {

            console.error("Unable to read cart:", error);

            return [];

        }

    };


    // Save cart to LocalStorage

    const saveCart = (cart) => {

        localStorage.setItem(
            CART_KEY,
            JSON.stringify(cart)
        );

    };


    // =================================
    // CART COUNTER
    // =================================

    const cartCount = document.getElementById("cartCount");


    const updateCartCount = () => {

        const cart = getCart();

        const count = cart.reduce((sum, item) => {

            return sum + item.quantity;

        }, 0);


        if (cartCount) {

            cartCount.textContent = count;

        }

    };


    // =================================
    // ADD TO CART
    // =================================

    const addToCartButtons = document.querySelectorAll(".btn-add");


    addToCartButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const name = button.dataset.product;

            const price = Number(button.dataset.price);


            // Validate product data

            if (!name || !Number.isFinite(price) || price < 0) {

                console.error("Invalid product information.");

                return;

            }


            // Get existing cart

            const cart = getCart();


            // Check if product already exists

            const existingProduct = cart.find((item) => {

                return item.name === name;

            });


            if (existingProduct) {

                existingProduct.quantity += 1;

            } else {

                cart.push({

                    name: name,

                    price: price,

                    quantity: 1

                });

            }


            // Save updated cart

            saveCart(cart);


            // Update cart counter

            updateCartCount();


            // Show notification

            showCartNotification(name);

        });

    });


    // =================================
    // BOOTSTRAP TOAST NOTIFICATION
    // =================================

    const showCartNotification = (productName) => {

        const message = document.getElementById("toastMessage");

        const toastElement = document.getElementById("cartToast");


        if (message) {

            message.textContent =
                `${productName} added to your order.`;

        }


        if (toastElement && window.bootstrap) {

            const toast = bootstrap.Toast.getOrCreateInstance(
                toastElement
            );

            toast.show();

        }

    };


    // =================================
    // INITIALIZE CART
    // =================================

    updateCartCount();

});
