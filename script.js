
const foods = [
    {id: 1, name: "Chicken Biryani", price: 150, category: "Meals", emoji: "🍗"},
    {id: 2, name: "Veg Meals", price: 100, category: "Meals", emoji: "🍛"},
    {id: 3, name: "Pizza", price: 120, category: "Snacks", emoji: "🍕"},
    {id: 4, name: "Burger", price: 80, category: "Snacks", emoji: "🍔"},
    {id: 5, name: "Sandwich", price: 60, category: "Snacks", emoji: "🥪"},
    {id: 6, name: "Cold Coffee", price: 50, category: "Drinks", emoji: "🥤"},
    {id: 7, name: "Fresh Juice", price: 40, category: "Drinks", emoji: "🧃"}
];

let cart = [];
let selectedCategory = "All";

function displayFoods() {
    const list = document.getElementById("food-list");
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = foods.filter(food =>
        (selectedCategory === "All" || food.category === selectedCategory) &&
        food.name.toLowerCase().includes(search)
    );

    list.innerHTML = filtered.length
        ? filtered.map(food => `
            <div class="food-card">
                <div class="emoji">${food.emoji}</div>
                <h3>${food.name}</h3>
                <p>₹${food.price}</p>
                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>
            </div>
        `).join("")
        : "<p>No food items found.</p>";
}

function filterFood(category) {
    selectedCategory = category;
    displayFoods();
}

function addToCart(id) {
    const item = cart.find(food => food.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            ...foods.find(food => food.id === id),
            quantity: 1
        });
    }

    updateCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    updateCart();
}

function updateCart() {
    const container = document.getElementById("cart-items");

    container.innerHTML = cart.length
        ? cart.map(item => `
            <div class="cart-item">
                ${item.name} - ₹${item.price}
                <br>
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
        `).join("")
        : "<p>Your cart is empty.</p>";

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("total").textContent = total;

    document.getElementById("count").textContent =
        cart.reduce((sum, item) => sum + item.quantity, 0);
}

function showCart() {
    document.getElementById("cart-section")
        .scrollIntoView({behavior: "smooth"});
}

function checkout() {
    if (cart.length === 0) {
        alert("Please add food items to your cart first!");
        return;
    }

    const customer = prompt("Enter your name:");

    if (!customer || !customer.trim()) {
        alert("Please enter your name.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    alert(
        "Thank you, " + customer +
        "! Your demo order total is ₹" + total +
        ". No real order has been placed."
    );

    cart = [];
    updateCart();
}

displayFoods();
updateCart();
