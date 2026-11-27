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

function showToast(message, title) {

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

    const toastTitle = document.getElementById("toast-title");
    if (toastTitle) toastTitle.textContent = title || "Added to cart!";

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

    if (!currentUser) {
        toggleCart();
        openAuth("login", "Log in or create an account to place your order. Your cart is saved.");
        return;
    }

    const nameInput = document.getElementById("customer-name");
    if (!nameInput.value && currentUser.displayName) {
        nameInput.value = currentUser.displayName;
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


// SHOW / HIDE ADDRESS FIELD

document.getElementById("order-type")
    .addEventListener("change", function () {

        const isDelivery = this.value === "Delivery";

        document.getElementById("address-box").hidden = !isDelivery;
        document.getElementById("customer-address").required = isDelivery;

    });


// SUBMIT ORDER - SAVES TO FIREBASE

let isSubmitting = false;

async function submitOrder(event) {

    event.preventDefault();

    if (isSubmitting) return;

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    if (!currentUser) {
        closeCheckout();
        openAuth("login", "Please log in to place your order.");
        return;
    }

    if (typeof db === "undefined") {
        alert("Ordering is not available right now. Please try again later.");
        return;
    }

    const submitButton = event.target.querySelector("button[type=submit]");

    const order = {
        uid: currentUser.uid,
        email: currentUser.email,
        customer: document.getElementById("customer-name").value.trim(),
        phone: document.getElementById("customer-phone").value.trim(),
        orderType: document.getElementById("order-type").value,
        address: document.getElementById("customer-address").value.trim(),
        payment: document.getElementById("payment-method").value,
        reference: document.getElementById("gcash-reference").value.trim(),
        items: cart.map(item => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        total: cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        ),
        status: "New",
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    isSubmitting = true;
    submitButton.disabled = true;
    submitButton.textContent = "Placing order...";

    try {

        const doc = await db.collection("orders").add(order);

        // Order number = first 6 characters of the ID
        const orderNumber = doc.id.slice(0, 6).toUpperCase();

        cart = [];
        updateCart();
        closeCheckout();
        toggleCart();
        document.getElementById("checkout-form").reset();
        document.getElementById("gcash-instructions").hidden = true;
        document.getElementById("address-box").hidden = true;

        showToast("Order #" + orderNumber + " received. Track it in My Orders.", "Order placed!");
        openMyOrders();

    } catch (error) {

        console.error("Order failed:", error);
        alert("Sorry, your order could not be sent. Please check your connection and try again.");

    } finally {

        isSubmitting = false;
        submitButton.disabled = false;
        submitButton.textContent = "Place Order";

    }

}



// ==============================
// CUSTOMER ACCOUNT
// ==============================

let currentUser = null;
let authMode = "login";
let myOrders = [];
let myOrdersUnsub = null;

const STATUS_STEPS = ["New", "Preparing", "Ready", "Completed"];
const STEP_LABELS = ["Received", "Preparing", "Ready", "Completed"];

function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value == null ? "" : String(value);
    return div.innerHTML;
}

function statusMessage(order) {
    switch (order.status) {
        case "New": return "We received your order.";
        case "Preparing": return "Your drinks are being made.";
        case "Ready": return order.orderType === "Delivery"
            ? "Your order is ready for delivery."
            : "Your order is ready for pickup!";
        case "Completed": return "Order completed. Enjoy!";
        case "Cancelled": return "This order was cancelled.";
        default: return "";
    }
}

function statusLabel(status) {
    return {
        New: "Received",
        Preparing: "Preparing",
        Ready: "Ready",
        Completed: "Completed",
        Cancelled: "Cancelled"
    }[status] || status;
}

if (typeof auth !== "undefined") {

    auth.onAuthStateChanged(user => {

        currentUser = user;

        if (myOrdersUnsub) {
            myOrdersUnsub();
            myOrdersUnsub = null;
        }

        myOrders = [];

        updateAccountUI();
        renderMyOrders();

        if (user) listenToMyOrders(user);

    });

}

function updateAccountUI() {

    document.getElementById("account-button").textContent =
        currentUser ? "My Orders" : "Log in";

    document.getElementById("orders-user-name").textContent =
        currentUser ? (currentUser.displayName || currentUser.email) : "";

}

function accountClick() {

    if (currentUser) {
        openMyOrders();
    } else {
        openAuth("login");
    }

}

// LIVE ORDER TRACKING

function listenToMyOrders(user) {

    let firstSnapshot = true;

    myOrdersUnsub = db.collection("orders")
        .where("uid", "==", user.uid)
        .onSnapshot(snapshot => {

            if (!firstSnapshot) {
                snapshot.docChanges().forEach(change => {
                    if (change.type === "modified" && !change.doc.metadata.hasPendingWrites) {
                        const data = change.doc.data();
                        showToast(
                            "#" + change.doc.id.slice(0, 6).toUpperCase() + ": " + statusMessage(data),
                            "Order update"
                        );
                    }
                });
            }

            firstSnapshot = false;

            myOrders = snapshot.docs
                .map(doc => ({ id: doc.id, ...doc.data() }))
                .sort((a, b) => {
                    const timeA = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : Date.now();
                    const timeB = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : Date.now();
                    return timeB - timeA;
                });

            renderMyOrders();

        }, error => {
            console.error("Could not load orders:", error);
        });

}

function renderMyOrders() {

    const box = document.getElementById("my-orders");

    if (!currentUser) {
        box.innerHTML = "";
        return;
    }

    if (myOrders.length === 0) {
        box.innerHTML = `<p class="orders-empty">You have no orders yet. Pick a drink from the menu to get started.</p>`;
        return;
    }

    box.innerHTML = myOrders.map(order => {

        const when = order.createdAt && order.createdAt.toDate
            ? order.createdAt.toDate().toLocaleString("en-PH", {
                month: "short", day: "numeric", hour: "numeric", minute: "2-digit"
            })
            : "Just now";

        const stepIndex = STATUS_STEPS.indexOf(order.status);

        const steps = order.status === "Cancelled" ? "" : `
            <div class="steps">
                ${STEP_LABELS.map((label, i) =>
                    `<div class="step ${i <= stepIndex ? "done" : ""}">${label}</div>`
                ).join("")}
            </div>`;

        const items = (order.items || []).map(item =>
            `<div><span>${escapeHtml(item.quantity)} × ${escapeHtml(item.name)}</span><span>₱${(item.price * item.quantity).toLocaleString("en-PH")}</span></div>`
        ).join("");

        return `
            <div class="order-card s-${escapeHtml(order.status)}">
                <div class="order-top">
                    <span class="order-num">#${escapeHtml(order.id.slice(0, 6).toUpperCase())}</span>
                    <span class="order-status">${escapeHtml(statusLabel(order.status))}</span>
                </div>
                <div class="order-time">${when} · ${escapeHtml(order.orderType)}</div>
                <div class="order-message">${escapeHtml(statusMessage(order))}</div>
                ${steps}
                <div class="order-items">${items}</div>
                <div class="order-total"><span>Total</span><span>₱${Number(order.total).toLocaleString("en-PH")}</span></div>
            </div>
        `;

    }).join("");

}

function openMyOrders() {
    document.getElementById("orders-modal").classList.add("active");
}

function closeMyOrders() {
    document.getElementById("orders-modal").classList.remove("active");
}

// LOGIN / SIGN UP

function setAuthMode(mode) {

    authMode = mode;

    const signup = mode === "signup";

    document.getElementById("auth-title").textContent = signup ? "Create account" : "Log in";
    document.getElementById("auth-submit").textContent = signup ? "Create account" : "Log in";
    document.getElementById("auth-name-box").hidden = !signup;
    document.getElementById("auth-name").required = signup;
    document.getElementById("auth-switch-text").textContent = signup ? "Already have an account?" : "New here?";
    document.getElementById("auth-switch-btn").textContent = signup ? "Log in" : "Create an account";
    document.getElementById("forgot-btn").hidden = signup;
    document.getElementById("auth-password").autocomplete = signup ? "new-password" : "current-password";
    document.getElementById("auth-error").textContent = "";

}

function toggleAuthMode() {
    setAuthMode(authMode === "login" ? "signup" : "login");
}

function openAuth(mode, notice) {

    setAuthMode(mode || "login");

    const noticeBox = document.getElementById("auth-notice");
    noticeBox.textContent = notice || "";
    noticeBox.hidden = !notice;

    document.getElementById("auth-modal").classList.add("active");

}

function closeAuth() {
    document.getElementById("auth-modal").classList.remove("active");
}

function authErrorMessage(error) {

    switch (error.code) {
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
            return "Wrong email or password. Please try again.";
        case "auth/email-already-in-use":
            return "This email already has an account. Try logging in instead.";
        case "auth/weak-password":
            return "Password must be at least 6 characters.";
        case "auth/invalid-email":
            return "Enter a valid email address.";
        case "auth/too-many-requests":
            return "Too many attempts. Please wait a few minutes and try again.";
        case "auth/network-request-failed":
            return "No internet connection. Please try again.";
        default:
            return "Something went wrong. Please try again.";
    }

}

async function submitAuth(event) {

    event.preventDefault();

    const email = document.getElementById("auth-email").value.trim();
    const password = document.getElementById("auth-password").value;
    const name = document.getElementById("auth-name").value.trim();
    const errorBox = document.getElementById("auth-error");
    const button = document.getElementById("auth-submit");
    const label = button.textContent;

    errorBox.textContent = "";
    button.disabled = true;
    button.textContent = "Please wait...";

    try {

        if (authMode === "signup") {
            const result = await auth.createUserWithEmailAndPassword(email, password);
            await result.user.updateProfile({ displayName: name });
            currentUser = auth.currentUser;
            updateAccountUI();
        } else {
            await auth.signInWithEmailAndPassword(email, password);
        }

        document.getElementById("auth-form").reset();
        closeAuth();

        // If they came from checkout, continue to checkout
        if (cart.length > 0 && document.getElementById("cart-drawer").classList.contains("active") === false
            && document.getElementById("auth-notice").textContent.includes("place your order")) {
            toggleCart();
        }

    } catch (error) {

        console.error(error);
        errorBox.textContent = authErrorMessage(error);

    } finally {

        button.disabled = false;
        button.textContent = label;

    }

}

async function resetPassword() {

    const email = document.getElementById("auth-email").value.trim();
    const errorBox = document.getElementById("auth-error");

    if (!email) {
        errorBox.textContent = "Enter your email above first, then tap Forgot password.";
        return;
    }

    try {
        await auth.sendPasswordResetEmail(email);
        errorBox.style.color = "#3f7a5a";
        errorBox.textContent = "Check your email for a link to reset your password.";
    } catch (error) {
        errorBox.style.color = "";
        errorBox.textContent = authErrorMessage(error);
    }

}

async function logout() {
    await auth.signOut();
    closeMyOrders();
    showToast("You have been logged out.", "Logged out");
}


// START WEBSITE

displayProducts();

updateCart();