/* ==============================
   VELVET TEA - WEBSITE LOGIC
================================ */

// MENU PRODUCTS

const products = [
    {
        id: 1,
        name: "Classic Pearl Milk Tea",
        description: "Our signature milk tea with chewy tapioca pearls.",
        price: 99,
        image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 2,
        name: "Brown Sugar Bliss",
        description: "Creamy milk with rich brown sugar syrup.",
        price: 119,
        image: "https://images.unsplash.com/photo-1558857563-b7f8a9c1e0a1?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 3,
        name: "Matcha Velvet",
        description: "Smooth Japanese-inspired matcha and milk.",
        price: 129,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 4,
        name: "Okinawa Milk Tea",
        description: "Deep roasted brown sugar flavor.",
        price: 109,
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 5,
        name: "Strawberry Milk",
        description: "Sweet strawberry with creamy milk.",
        price: 115,
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 6,
        name: "Taro Cream",
        description: "A creamy, sweet and comforting taro drink.",
        price: 119,
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80"
    }
];


// CART

let cart = [];


// DISPLAY MENU

function displayProducts() {

    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => {

        return `
            <div class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.src='https://placehold.co/600x400/f0e7d8/493326?text=Velvet+Tea'"
                >

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <div class="product-bottom">

                        <span class="price">
                            ₱${product.price}
                        </span>

                        <button
                            type="button"
                            class="add-button"
                            data-product-id="${product.id}"
                        >
                            + Add
                        </button>

                    </div>

                </div>

            </div>
        `;

    }).join("");

    // CONNECT ADD BUTTONS

    productList.querySelectorAll(".add-button").forEach(button => {

        button.addEventListener("click", function () {

            const productId = Number(this.dataset.productId);

            addToCart(productId);

        });

    });

}


// ADD TO CART WITH NOTIFICATION

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    showToast(product.name + " added to your cart!");

}


// SHOW NOTIFICATION

let toastTimer;

function showToast(message) {

    let toast = document.getElementById("toast");

    // Create notification automatically if missing
    if (!toast) {

        toast = document.createElement("div");

        toast.id = "toast";
        toast.className = "toast";

        toast.innerHTML = `
            <span class="toast-icon">✓</span>

            <div>
                <strong>Added to cart!</strong>
                <p id="toast-message"></p>
            </div>
        `;

        document.body.appendChild(toast);
    }

    const toastMessage = document.getElementById("toast-message");

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// UPDATE CART

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <strong>${item.name}</strong>
                    <p>₱${item.price} × ${item.quantity}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

            </div>
        `;

    });

    cartCount.textContent = count;

    cartTotal.textContent = "₱" + total.toLocaleString("en-PH");

}


// CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    updateCart();

}


// OPEN / CLOSE CART

function toggleCart() {

    document.getElementById("cart-drawer")
        .classList.toggle("active");

    document.getElementById("cart-overlay")
        .classList.toggle("active");

}


// OPEN CHECKOUT

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    document.getElementById("checkout-total").textContent =
        "₱" + total.toLocaleString("en-PH");

    document.getElementById("checkout-modal")
        .classList.add("active");

}


// CLOSE CHECKOUT

function closeCheckout() {

    document.getElementById("checkout-modal")
        .classList.remove("active");

}


// PAYMENT METHOD

document.getElementById("payment-method")
    .addEventListener("change", function () {

        const instructions =
            document.getElementById("gcash-instructions");

        instructions.hidden = this.value !== "GCash";

        document.getElementById("gcash-reference").required =
            this.value === "GCash";

    });


// SUBMIT ORDER - TEMPORARY PREVIEW

function submitOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    const order = {
        customer: document.getElementById("customer-name").value,
        phone: document.getElementById("customer-phone").value,
        orderType: document.getElementById("order-type").value,
        payment: document.getElementById("payment-method").value,
        reference: document.getElementById("gcash-reference").value,
        items: [...cart],
        total: cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        )
    };

    console.log("Order preview:", order);

    alert(
        "Checkout form completed!\n\n" +
        "Customer: " + order.customer +
        "\nTotal: ₱" + order.total +
        "\nPayment: " + order.payment +
        "\n\nNext step: Connect Firebase to save this order."
    );

}


// START WEBSITE

displayProducts();

updateCart();