// STATE

let modalQuantity = 1;

let cart = [];

// DOM ELEMENTS

const productContainer = document.getElementById(`product-container`);
const cartCount = document.getElementById(`cart-count`);
const searchInput = document.getElementById(`search-input`);
const categoryFilter = document.getElementById(`category-filter`);
const productModal = document.getElementById(`product-modal`);
const modalImage = document.getElementById(`modal-image`);
const modalName = document.getElementById(`modal-name`);
const modalPrice = document.getElementById(`modal-price`);
const modalAddBtn = document.getElementById(`modal-add`);
const closeModal = document.getElementById(`close-modal`);
const sortFilter = document.getElementById(`sort-filter`);
const checkoutBtn = document.getElementById(`checkoutBtn`)
const qtyNumber = document.getElementById(`qtyNumber`);
const plusBtn = document.getElementById(`plusBtn`);
const minBtn = document.getElementById(`minusBtn`);
const cartItems = document.getElementById(`cart-items`)
const cartTotal = document.getElementById(`cart-total`)
const cartSidebar = document.getElementById('cart-sidebar');
const cartLogo = document.getElementById('cart-logo');



// UTILITIES 

const saveToLocalStorage = () => {
    localStorage.setItem(`cart`, JSON.stringify(cart));
};

const loadLocalStorage = () => {
    const storedCart = localStorage.getItem(`cart`);

    if (storedCart) {
        cart = JSON.parse(storedCart);
        updateCartCount();
        renderCart()
    }
}

// RENDER FUNCTION

const renderProducts = (productArray) => {
    productContainer.innerHTML = ``;

    productArray.forEach((product) => {
        const productCard = document.createElement(`div`);
        productCard.classList.add(`product-card`);

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Rp ${product.price.toLocaleString(`id-ID`)}</p>
            <button data-id="${product.id}">Add to cart</button>
        `;

        productContainer.appendChild(productCard);
    });
};

const renderCart = () => {
    cartItems.innerHTML = ``;

    cart.forEach((item, index) => {

        const cartItem = document.createElement(`div`);
        cartItem.classList.add(`cart-item`);

        cartItem.innerHTML =`
            <p>${item.name}</p>
            <p>${item.price.toLocaleString(`id-ID`)}</p>

            <div class='qty-control'>
                <button class='decrease' data-index='${index}'>-</button>
                <span>${item.quantity}</span>
                <button class='increase' data-index='${index}'>+</button>
            </div>

            <p>
                Rp ${(item.price * item.quantity).toLocaleString(`id-ID`)}
            </p>
            <button class='remove' data-index ='${index}'>Remove</button>
            `;

            cartItems.appendChild(cartItem);
    });
    updateCartTotal();
};

const updateCartTotal = () => {
    const total = cart.reduce((acc, item) => {
        return acc + (item.price * item.quantity);
    }, 0)

    cartTotal.textContent = total.toLocaleString(`id-ID`);
};

// BUSINESS LOGIC

const addToCart = (product , qty = 1) => {
    const existingProduct = cart.find(
        (item) => item.id === product.id 
    );

    if (existingProduct) {
        existingProduct.quantity += qty;
    }else {
        cart.push({...product, quantity: qty});
    }

    updateCartCount();
    renderCart();
    saveToLocalStorage()
};

const updateCartCount = () => {
    const totalQuantity = cart.reduce((acc, item) => {
        return acc + item.quantity;
    }, 0);

    cartCount.textContent = totalQuantity;
};

const openModal = (product) => {

    modalQuantity = 1;
    qtyNumber.textContent = 1;

    modalImage.src = product.image;
    modalName.textContent = product.name;
    modalPrice.textContent = `Rp ${product.price.toLocaleString(`id-ID`)}`;

    modalAddBtn.onclick = () => {
        addToCart(product , modalQuantity);
        productModal.classList.add(`hidden`);
    };

    productModal.classList.remove(`hidden`);
};

const removeFromCart = (index) => {
    cart.splice(index, 1); // hapus item berdasarkan index
    saveToLocalStorage();
    renderCart();
    updateCartCount();
}

// SEARCH AND FILTER

const sortProduct = (productArray) => {
    const sorted = [...productArray];

    switch (sortFilter.value) {
        case `low-high`:
            sorted.sort((a,b) => a.price - b.price);
            break;

        case `high-low`:
            sorted.sort((a,b) => b.price - a.price);
            break;
        
        case `a-z`: 
            sorted.sort((a,b) => 
                a.name.localeCompare(b.name)
            );
            break;
    }
    return sorted;
}

const filterProducts = () => {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = products.filter((product) => {
        const matchSearch = product.name
        .toLowerCase()
        .includes(searchValue);

        const matchCategory =
        selectedCategory === `all` ||
        product.category === selectedCategory;

        return matchSearch && matchCategory;
    });

    const finalResult = sortProduct(filtered)

    renderProducts(finalResult)
}

// EVENT LISTENERS

cartLogo.addEventListener('click', () => {
    cartSidebar.classList.toggle('active');
});

productContainer.addEventListener(`click`, (e) => {
    const card = e.target.closest(`.product-card`);

    if (!card) return;

    const button = card.querySelector(`button`);
    
    const productId = parseInt(button.dataset.id);

    const selectedProduct = products.find(
        (product) => product.id === productId
    );

    openModal(selectedProduct);
});

plusBtn.addEventListener(`click`, () => {
    modalQuantity++;

    qtyNumber.textContent = modalQuantity;
});

minBtn.addEventListener(`click`, () => {
    if(modalQuantity > 1) {
        modalQuantity--;

        qtyNumber.textContent = modalQuantity;
    }
});

closeModal.addEventListener(`click`, () => {
    productModal.classList.add(`hidden`);
});

productModal.addEventListener(`click`, (e) => {
    if (e.target === productModal) {
        productModal.classList.add(`hidden`);
    }
});

cartItems.addEventListener(`click`, (e) => {
        const index = e.target.dataset.index ;
        if (e.target.classList.contains(`increase`)) {
            cart[index].quantity += 1;
        }
        if (e.target.classList.contains(`decrease`)) {
            cart[index].quantity -= 1;

            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
        }

        if (e.target.classList.contains(`remove`)) {
            cart.splice(index, 1);
        }

        updateCartCount();
        saveToLocalStorage();
        renderCart();
    })

    sortFilter.addEventListener(`change`, filterProducts);
    searchInput.addEventListener(`input`, filterProducts);
    categoryFilter.addEventListener(`change`, filterProducts);

//Close Modal 

// INIT APP

renderProducts(products);
loadLocalStorage();