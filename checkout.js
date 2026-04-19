// STATE
let cart = JSON.parse(localStorage.getItem(`cart`)) || [];

// DOM ELEMENTS
const orderSummary = document.getElementById(`order-summary`);
const checkoutTotal = document.getElementById(`checkout-total`);
const checkoutForm = document.getElementById(`checkout-form`);
const conBtn = document.getElementById(`continueBtn`);

// RENDER
const renderCheckout = () => {
    orderSummary.innerHTML = ``;

    if (cart.length === 0) {
        orderSummary.innerHTML = `<p>Your Cart is Empty</p>`;
        checkoutTotal.textContent = `0`;
        return;
    }

    let total = 0;

    cart.forEach(item => {
         const div = document.createElement(`div`);

         div.innerHTML = `
            <p>${item.name} x ${item.quantity}</p>
            <p>Rp ${(item.price * item.quantity).toLocaleString(`id-ID`)}</p>
         `;

        total += item.price * item.quantity;
         orderSummary.appendChild(div);
    });
         checkoutTotal.textContent = total.toLocaleString(`id-ID`);
};

// BUSINESS LOGIC

const showOrderModal = () => {
    const modal = document.getElementById(`orderModal`);
    const summary = document.getElementById(`orderSummary`);
    const orderTotal = document.getElementById(`orderTotal`);

    summary.innerHTML = ``;

    let total = 0;

    cart.forEach((item) => {
        const li = document.createElement(`li`);

        const subtotal = item.price * item.quantity;

        total += subtotal;

        li.textContent = `
        ${item.name} - ${item.quantity} x Rp ${item.price}`;

        summary.appendChild(li);
    });

    orderTotal.textContent = `Total: Rp` + total;
    modal.style.display = `flex`;
};

// EVENT LISTENERS

checkoutForm.addEventListener(`submit`, (e) => {
    e.preventDefault();

    showOrderModal();
    
    cart = [];
    localStorage.removeItem(`cart`);
    
    renderCheckout();
});

conBtn.addEventListener(`click`, () => {
    window.location.href = `index.html`
})

// INIT APP
renderCheckout();
