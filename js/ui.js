
const productList = document.getElementById("product-list");

function loadProducts() {
    products.forEach(p => {
        const div = document.createElement("div");
        div.className = "bg-white shadow rounded p-4";

        div.innerHTML = `
            <img src="${p.image}" class="w-full h-40 object-cover rounded">
            <h3 class="text-xl font-bold mt-3">${p.name}</h3>
            <p class="text-gray-600">${p.description}</p>
            <p class="text-lg font-bold mt-2">$${p.price}</p>
            <button 
                class="bg-blue-500 text-white px-4 py-2 rounded mt-3"
                onclick="addToCart(${p.id})"
            >
                Add to Cart
            </button>
        `;
        productList.appendChild(div);
    });
}


const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
document.getElementById("clear-cart").onclick = clearCart;

function loadCart() {
    cartItems.innerHTML = "";

    cart.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td class="p-2">${item.name}</td>
            <td class="p-2">
                <input 
                    type="number" 
                    min="1"
                    value="${item.qty}" 
                    onchange="updateQty(${item.id}, this.value)"
                    class="border p-1 w-16"
                >
            </td>
            <td class="p-2">$${item.price * item.qty}</td>
            <td class="p-2">
                <button onclick="removeItem(${item.id})" class="text-red-500">Remove</button>
            </td>
        `;
        cartItems.appendChild(row);
    });

    total.innerText = getTotal();
}

function updateUI() {
    loadCart();
}

loadProducts();
