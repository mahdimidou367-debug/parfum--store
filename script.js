let cart = [];


// ========================================
// ADD TO CART
// ========================================

function addToCart(name, price) {

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}


// ========================================
// UPDATE CART
// ========================================

function updateCart() {

    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <div class="cart-item-name">
                        ${item.name}
                    </div>

                    <div class="cart-item-price">
                        ${itemTotal} DZ
                    </div>
                </div>

                <div class="quantity-controls">

                    <button onclick="decreaseQuantity(${index})">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="increaseQuantity(${index})">
                        +
                    </button>

                </div>

                <button
                    class="remove-item"
                    onclick="removeFromCart(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    cartTotal.textContent = total + " DZ";
}


// ========================================
// QUANTITY
// ========================================

function increaseQuantity(index) {

    cart[index].quantity++;

    updateCart();
}


function decreaseQuantity(index) {

    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}


function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


// ========================================
// CART MODAL
// ========================================

function openCart() {

    document.getElementById("cart-modal").style.display = "flex";

    updateCart();
}


function closeCart() {

    document.getElementById("cart-modal").style.display = "none";
}


// ========================================
// CHECKOUT
// ========================================

function openCheckout() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }

    closeCart();

    const checkoutItems =
        document.getElementById("checkout-items");

    const checkoutTotal =
        document.getElementById("checkout-total");

    checkoutItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;

        checkoutItems.innerHTML += `
            <div class="checkout-item">

                <div>

                    <div class="checkout-item-name">
                        ${item.name}
                    </div>

                    <div class="checkout-item-quantity">
                        Quantity: ${item.quantity}
                    </div>

                </div>

                <div class="checkout-item-price">
                    ${itemTotal} DZ
                </div>

            </div>
        `;
    });

    checkoutTotal.textContent =
        total + " DZ";

    document
        .getElementById("checkout-modal")
        .style.display = "flex";
}


function closeCheckout() {

    document
        .getElementById("checkout-modal")
        .style.display = "none";
}


// ========================================
// PLACE ORDER
// WHATSAPP + DELIVERY
// ========================================

document
    .getElementById("checkout-form")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        // Customer information

        const name =
            document
                .getElementById("customer-name")
                .value
                .trim();

        const phone =
            document
                .getElementById("customer-phone")
                .value
                .trim();

        const wilaya =
            document
                .getElementById("customer-wilaya")
                .value;

        const city =
            document
                .getElementById("customer-city")
                .value
                .trim();

        const address =
            document
                .getElementById("customer-address")
                .value
                .trim();


        // Check information

        if (
            !name ||
            !phone ||
            !wilaya ||
            !city ||
            !address
        ) {

            alert("Please complete all fields.");

            return;
        }


        // Check cart

        if (cart.length === 0) {

            alert("Your cart is empty.");

            return;
        }


        // ========================================
        // DELIVERY FEE
        // ========================================

        const deliveryFee = 500;


        // ========================================
        // PRODUCTS TOTAL
        // ========================================

        let productsTotal = 0;

        let productsMessage = "";


        cart.forEach(item => {

            const itemTotal =
                item.price * item.quantity;

            productsTotal += itemTotal;


            productsMessage +=
                "• " +
                item.name +
                " × " +
                item.quantity +
                " = " +
                itemTotal +
                " DZ\n";
        });


        // ========================================
        // FINAL TOTAL
        // ========================================

        const finalTotal =
            productsTotal + deliveryFee;


        // ========================================
        // WHATSAPP MESSAGE
        // ========================================

        const message =

            "🛍️ *NEW ORDER - LUXE SCENT*\n\n" +

            "👤 *Customer:*\n" +
            name +
            "\n\n" +

            "📞 *Phone:*\n" +
            phone +
            "\n\n" +

            "📍 *Wilaya:*\n" +
            wilaya +
            "\n\n" +

            "🏘️ *City / Commune:*\n" +
            city +
            "\n\n" +

            "🏠 *Delivery Address:*\n" +
            address +
            "\n\n" +

            "🧴 *Products:*\n" +
            productsMessage +
            "\n" +

            "💰 *Products Total: " +
            productsTotal +
            " DZ*\n" +

            "🚚 *Delivery: " +
            deliveryFee +
            " DZ*\n" +

            "━━━━━━━━━━━━━━\n" +

            "💵 *FINAL TOTAL: " +
            finalTotal +
            " DZ*\n\n" +

            "✨ *LUXE SCENT*";


        // ========================================
        // WHATSAPP
        // ========================================

        const whatsappNumber =
            "213773046723";


        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(message);


        window.open(
            whatsappURL,
            "_blank"
        );


        // ========================================
        // CLEAR CART
        // ========================================

        cart = [];

        updateCart();

        closeCheckout();

        this.reset();

    });