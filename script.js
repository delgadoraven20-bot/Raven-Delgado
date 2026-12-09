
let cart = [];
let total = 0;

// SHOW LOGIN
function showLogin() {
    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("shopPage").classList.add("hidden");
}

// SHOW REGISTER
function showRegister() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.remove("hidden");
    document.getElementById("shopPage").classList.add("hidden");
}

// REGISTER ACCOUNT
function register() {
    let name = document.getElementById("registerName").value.trim();
    let email = document.getElementById("registerEmail").value.trim().toLowerCase();
    let password = document.getElementById("registerPassword").value;
    let confirm = document.getElementById("confirmPassword").value;

    if (!name || !email || !password || !confirm) {
        alert("Please complete all fields!");
        return;
    }

    if (password.length < 8) {
        alert("Password must be at least 8 characters!");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    let existing = accounts.find(user => user.email === email);

    if (existing) {
        alert("Email is already registered!");
        return;
    }

    accounts.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("accounts", JSON.stringify(accounts));

    alert("Registration successful! Please login.");

    document.getElementById("registerName").value = "";
    document.getElementById("registerEmail").value = "";
    document.getElementById("registerPassword").value = "";
    document.getElementById("confirmPassword").value = "";

    showLogin();
}

// LOGIN ACCOUNT
function login() {
    let email = document.getElementById("loginEmail").value.trim().toLowerCase();
    let password = document.getElementById("loginPassword").value;

    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    let user = accounts.find(account =>
        account.email === email && account.password === password
    );

    if (user) {
        sessionStorage.setItem("loggedIn", "true");
        sessionStorage.setItem("currentUser", user.name);

        openDashboard();
    } else {
        alert("Invalid email or password!");
    }
}

// OPEN DASHBOARD
function openDashboard() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("shopPage").classList.remove("hidden");

    let name = sessionStorage.getItem("currentUser");

    document.getElementById("welcomeMessage").textContent =
        "Hello, " + name + "! Enjoy shopping.";

    updateCart();
}

// LOGOUT
function logout() {
    sessionStorage.removeItem("loggedIn");
    sessionStorage.removeItem("currentUser");

    cart = [];
    total = 0;

    showLogin();

    document.getElementById("loginEmail").value = "";
    document.getElementById("loginPassword").value = "";

    alert("You have logged out.");
}

// ADD TO CART
function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    updateCart();
}

// UPDATE CART
function updateCart() {
    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";
    total = 0;

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - ₱" + item.price;
        cartItems.appendChild(li);

        total += item.price;
    });

    document.getElementById("total").textContent = total;
}

// CHECKOUT
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping at DELGADO ONLINE SHOP! Total: ₱" + total);

    cart = [];
    updateCart();
}

// CHECK LOGIN WHEN PAGE OPENS
window.onload = function() {
    if (sessionStorage.getItem("loggedIn") === "true") {
        openDashboard();
    } else {
        showLogin();
    }
};
