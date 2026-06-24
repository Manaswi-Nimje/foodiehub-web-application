let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    $("#cart-count").text(cart.length);
}

// Add to Cart (Menu + Offers dono ke liye)
$(document).on("click", ".add-cart", function () {

    let name, price;

    // Offers Page
    if ($(this).data("price")) {

        name = $(this).data("name");
        price = parseInt($(this).data("price"));

    } else {

        // Menu Page
        name = $(this).siblings("h5").text();

        price = parseInt(
            $(this).siblings("p").text().replace("₹", "").trim()
        );
    }

    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            name: name,
            price: price,
            qty: 1
        });
    }

    saveCart();
    updateCartCount();

    alert("Item added to cart");
});

// Render Cart
function renderCart() {

    let html = "";
    let total = 0;

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.qty;
        total += itemTotal;

        html += `
        <tr>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <button class="btn btn-sm btn-secondary minus" data-index="${index}">-</button>
                ${item.qty}
                <button class="btn btn-sm btn-secondary plus" data-index="${index}">+</button>
            </td>
            <td>₹${itemTotal}</td>
            <td>
                <button class="btn btn-danger remove" data-index="${index}">
                    Remove
                </button>
            </td>
        </tr>
        `;
    });

    $("#cart-items").html(html);
    $("#grand-total").text(total);
}

// Increase Quantity
$(document).on("click", ".plus", function () {
    let i = $(this).data("index");
    cart[i].qty++;
    saveCart();
    renderCart();
});

// Decrease Quantity
$(document).on("click", ".minus", function () {
    let i = $(this).data("index");

    if (cart[i].qty > 1) {
        cart[i].qty--;
    }

    saveCart();
    renderCart();
});

// Remove Item
$(document).on("click", ".remove", function () {
    let i = $(this).data("index");

    cart.splice(i, 1);

    saveCart();
    renderCart();
});

$(document).ready(function () {
    updateCartCount();
    renderCart();
});

// Logout
$(document).on("click", "#logout-btn", function () {
    localStorage.removeItem("loggedIn");
    alert("Logged out");
    location.reload();
});