// Check login
if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}

let cart = [];
let total = 0;

function addToCart(item, price) {
    cart.push(item);
    total += price;

    let li = document.createElement("li");
    li.textContent = item + " - ₹" + price;
    document.getElementById("cart").appendChild(li);

    document.getElementById("total").textContent = "Total: ₹" + total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Cart empty!");
    } else {
        alert("Order placed!");
        location.reload();
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}