
let cart = [];


function addToCart(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.qty += 1;
    } else {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, qty: 1 });
    }

    updateUI();
}


function updateQty(id, qty) {
    if (qty <= 0) return alert("Quantity cannot be zero or negative!");

    const item = cart.find(p => p.id === id);
    item.qty = qty;
    updateUI();
}


function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    updateUI();
}


function clearCart() {
    cart = [];
    updateUI();
}


function getTotal() {
    return cart.reduce((sum, item) => sum + item.qty * item.price, 0);
}

