// STATE

let cart = JSON.parse(localStorage.getItem(`cart`)) || [];

// DOM ELEMENTS
const cartContainer = document.getElementById(`cart-page-items`);
const cartTotal = document.getElementById(`cart-page-total`);
const prosBtn = document.getElementById(`proccedBtn`);

// RENDER

const renderCartPage = () => {
    cartContainer.innerHTML = ``;

    let total = 0;

    if(cart.length === 0) {
        cartContainer.innerHTML = `
        <p>Your Cart is Empty</p>
        `;
        cartTotal.textContent = `0`;
        return
    }

    cart.forEach((item, index) => {
        const div = document.createElement(`div`);

        const subtotal = item.price * item.quantity;

        total += subtotal;

        div.innerHTML = `
        <h3>${item.name}</h3>
        
        <p>Price: Rp ${item.price.toLocaleString(`id-ID`)}</p>
        
        <div>
            <button class="decrease" data-index="${index}">-</button>

            <span>${item.quantity}</span>
            
            <button class="increase" data-index="${index}">+</button>
        </div>

            <p>Subtotal: Rp ${subtotal.toLocaleString(`id-ID`)}</p>

            <button class="remove" data-index="${index}">
                Remove
            </button>

            `;
        
        cartContainer.appendChild(div);
    });

    cartTotal.textContent = total.toLocaleString(`id-ID`);
};

// EVENT LISTENERS

prosBtn.addEventListener(`click`, (e) => {
    if (cart.length === 0) {

        e.preventDefault();
        alert(`Sorry Your Cart is Empty`);
        return;
    }
})

cartContainer.addEventListener(`click`, (e) => {
    const index = e.target.dataset.index;

    if (e.target.classList.contains(`increase`)) {
        cart[index].quantity++;
    }

    if (e.target.classList.contains(`decrease`)) {
        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index,1);
        }
    }

    if (e.target.classList.contains(`remove`)) {
        cart.splice(index,1);
    }

    localStorage.setItem(`cart`, JSON.stringify(cart));

    renderCartPage();
});

// INIT APP

renderCartPage();
