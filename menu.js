// ---------------- MENU ITEMS ----------------
const menuItems = [
    { name: "Veg Burger", price: 120, img: "https://ik.imagekit.io/ifskfgz8xb/assets/download.jfif?updatedAt=1759566402349" },
    { name: "Idly", price: 20, img: "https://ik.imagekit.io/ifskfgz8xb/assets/sliced%20bread%20on%20green%20table.jpg?updatedAt=1759565100968" },
    { name: "Pasta Alfredo", price: 220, img: "https://ik.imagekit.io/ifskfgz8xb/assets/pasta.jfif?updatedAt=1759565577138" },
    { name: "Chicken Biryani", price: 180, img: "https://ik.imagekit.io/ifskfgz8xb/assets/briyani.avif?updatedAt=1759565289282" },
    { name: "Veg Noodles", price: 90, img: "https://ik.imagekit.io/ifskfgz8xb/assets/Veg-Hakka-Noodles.webp?updatedAt=1759565345316" },
    { name: "Chocolate Cake", price: 150, img: "https://ik.imagekit.io/ifskfgz8xb/assets/easy_chocolate_cake_slice.webp?updatedAt=1759565551811" },
    { name: "Grilled Sandwich", price: 130, img: "https://ik.imagekit.io/ifskfgz8xb/assets/sandwich.cms?updatedAt=1759565525707" },
    { name: "Paneer Tikka", price: 110, img: "https://ik.imagekit.io/ifskfgz8xb/assets/a%20white%20plate%20topped%20with%20f....jpg?updatedAt=1759564985890" },
];

// ---------------- DISPLAY MENU ----------------
const container = document.getElementById("menu-container");
menuItems.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow hover:shadow-lg transition p-4 text-center";
    card.innerHTML = `
    <img src="${item.img}" alt="${item.name}" class="w-full h-40 object-cover rounded-md mb-3">
    <h4 class="text-lg font-semibold text-gray-800">${item.name}</h4>
    <p class="text-purple-600 font-bold mt-1">₹${item.price}</p>
    <button class="order-btn mt-3 bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition">Order Now</button>
  `;
    container.appendChild(card);
});

// ---------------- CART FUNCTIONALITY ----------------
let cart = [];
const header = document.getElementById("cart-area");

// Create cart button
const cartButton = document.createElement("button");
cartButton.innerHTML = `🛒 <span id="cart-count">0</span>`;
cartButton.className = "relative bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition";
header.appendChild(cartButton);

// Modal elements
const cartModal = document.getElementById("cart-modal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const closeCartBtn = document.getElementById("close-cart");

// Update cart display
function updateCartDisplay() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").innerText = totalCount;

    cartItemsContainer.innerHTML = "";
    let totalPrice = 0;

    cart.forEach(item => {
        const itemEl = document.createElement("div");
        itemEl.className = "flex justify-between text-gray-800";
        itemEl.innerHTML = `<span>${item.name} x${item.quantity}</span><span>₹${item.price * item.quantity}</span>`;
        cartItemsContainer.appendChild(itemEl);
        totalPrice += item.price * item.quantity;
    });

    cartTotalEl.innerText = totalPrice;
}

// Order buttons
document.querySelectorAll(".order-btn").forEach((btn, index) => {
    btn.addEventListener("click", () => {
        const item = menuItems[index];
        const existing = cart.find(i => i.name === item.name);

        if (existing) existing.quantity += 1;
        else cart.push({ name: item.name, price: item.price, quantity: 1 });

        updateCartDisplay();
    });
});

// Cart modal show/hide
cartButton.addEventListener("click", () => {
    cartModal.classList.remove("hidden");
    cartModal.classList.add("flex");
});

closeCartBtn.addEventListener("click", () => {
    cartModal.classList.add("hidden");
    cartModal.classList.remove("flex");
});

cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
        cartModal.classList.add("hidden");
        cartModal.classList.remove("flex");
    }
});

// Offer popup
document.addEventListener("DOMContentLoaded", () => {
    const offerCards = document.querySelectorAll("section.bg-purple-50 div.bg-white");
    offerCards.forEach(card => {
        card.addEventListener("click", () => {
            alert(card.querySelector("h4").innerText + "\n\n" + card.querySelector("p").innerText);
        });
    });

    // Contact form validation
    const form = document.getElementById("contact-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !message) {
            alert("Please fill in all fields.");
            return;
        }
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Thank you, " + name + "! Your message has been sent.");
        form.reset();
    });
});

// Scroll animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("opacity-100", "translate-y-0");
    });
}, { threshold: 0.1 });

document.querySelectorAll("#menu-container > div").forEach(card => {
    card.classList.add("opacity-0", "translate-y-4", "transition", "duration-700");
    observer.observe(card);
});

// Scroll to top button
const topBtn = document.createElement("button");
topBtn.textContent = "⬆";
topBtn.className = "fixed bottom-5 right-5 bg-purple-500 text-white rounded-full p-3 hidden";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) topBtn.classList.remove("hidden");
    else topBtn.classList
})