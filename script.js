/* =========================================
   VÉRANO - URBAN LUXURY
   JAVASCRIPT
========================================= */


// =========================================
// PRODUCTOS
// =========================================

const products = [

    {
        id: 1,
        name: "Camiseta Medellín Oversize",
        price: 89900,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 2,
        name: "Hoodie Comuna Premium",
        price: 179900,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 3,
        name: "Cargo Urban Black",
        price: 159900,
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 4,
        name: "Camiseta Essential Black",
        price: 79900,
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 5,
        name: "Denim Medellín Blue",
        price: 149900,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 6,
        name: "Gorra Signature",
        price: 69900,
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85"
    }

];


// =========================================
// VARIABLES
// =========================================

let cart = [];

const cartBtn = document.getElementById("cartBtn");

const cartElement = document.getElementById("cart");

const cartOverlay = document.getElementById("cartOverlay");

const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");

const cartCount = document.getElementById("cartCount");

const continueShopping = document.getElementById("continueShopping");

const checkoutBtn = document.getElementById("checkoutBtn");

const toast = document.getElementById("toast");


// =========================================
// FORMATO DE PESOS COLOMBIANOS
// =========================================

function formatPrice(price) {

    return price.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });

}


// =========================================
// ABRIR CARRITO
// =========================================

function openCart() {

    cartElement.classList.add("active");

    cartOverlay.classList.add("active");

    document.body.classList.add("no-scroll");

}


// =========================================
// CERRAR CARRITO
// =========================================

function closeCartFunction() {

    cartElement.classList.remove("active");

    cartOverlay.classList.remove("active");

    document.body.classList.remove("no-scroll");

}


cartBtn.addEventListener("click", openCart);

closeCart.addEventListener("click", closeCartFunction);

cartOverlay.addEventListener("click", closeCartFunction);

continueShopping.addEventListener("click", closeCartFunction);


// =========================================
// AGREGAR PRODUCTO
// =========================================

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;


    const existingProduct = cart.find(item => item.id === id);


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }


    updateCart();

    showToast(`${product.name} agregado`);

}


// =========================================
// ELIMINAR PRODUCTO
// =========================================

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// =========================================
// CAMBIAR CANTIDAD
// =========================================

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        removeFromCart(id);

        return;
    }


    updateCart();

}


// =========================================
// ACTUALIZAR CARRITO
// =========================================

function updateCart() {

    renderCart();

    updateCartCount();

    updateCartTotal();

}


// =========================================
// MOSTRAR PRODUCTOS DEL CARRITO
// =========================================

function renderCart() {

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <span>🛍</span>

                <h3>Tu carrito está vacío</h3>

                <p>
                    Agrega algunas piezas para comenzar.
                </p>

                <button id="continueShopping">
                    VER COLECCIÓN
                </button>

            </div>

        `;


        document
            .getElementById("continueShopping")
            .addEventListener("click", closeCartFunction);


        return;
    }


    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>${formatPrice(item.price)}</p>

                <div class="quantity">

                    <button
                        onclick="changeQuantity(${item.id}, -1)"
                    >
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        onclick="changeQuantity(${item.id}, 1)"
                    >
                        +
                    </button>

                </div>

            </div>

            <button
                class="remove-item"
                onclick="removeFromCart(${item.id})"
            >
                ✕
            </button>

        </div>

    `).join("");

}


// =========================================
// CONTADOR
// =========================================

function updateCartCount() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

}


// =========================================
// TOTAL
// =========================================

function updateCartTotal() {

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartTotal.textContent = formatPrice(total);

}


// =========================================
// BOTONES AGREGAR
// =========================================

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const id = Number(button.dataset.id);

        addToCart(id);

    });

});


document.querySelectorAll(".quick-add").forEach(button => {

    button.addEventListener("click", () => {

        const id = Number(button.dataset.id);

        addToCart(id);

    });

});


// =========================================
// TOAST
// =========================================

let toastTimeout;


function showToast(message) {

    toast.querySelector("p").textContent = message;

    toast.classList.add("show");


    clearTimeout(toastTimeout);


    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// =========================================
// FILTROS
// =========================================

const filters = document.querySelectorAll(".filter");

const productCards = document.querySelectorAll(".product-card");


filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(button => {

            button.classList.remove("active");

        });


        filter.classList.add("active");


        const category = filter.dataset.filter;


        productCards.forEach(card => {

            const cardCategory = card.dataset.category;


            if (
                category === "todos" ||
                cardCategory === category
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// =========================================
// MENÚ MÓVIL
// =========================================

const menuBtn = document.getElementById("menuBtn");

const nav = document.getElementById("nav");


menuBtn.addEventListener("click", () => {

    nav.classList.toggle("active");

});


document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});


// =========================================
// BUSCADOR
// =========================================

const searchBtn = document.getElementById("searchBtn");

const searchPanel = document.getElementById("searchPanel");

const closeSearch = document.getElementById("closeSearch");

const searchInput = document.getElementById("searchInput");


searchBtn.addEventListener("click", () => {

    searchPanel.classList.add("active");

    setTimeout(() => {

        searchInput.focus();

    }, 300);

});


closeSearch.addEventListener("click", () => {

    searchPanel.classList.remove("active");

    searchInput.value = "";

    productCards.forEach(card => {

        card.classList.remove("hidden");

    });

});


searchInput.addEventListener("input", () => {

    const search = searchInput.value
        .toLowerCase()
        .trim();


    productCards.forEach(card => {

        const name = card.dataset.name.toLowerCase();


        if (name.includes(search)) {

            card.classList.remove("hidden");

        } else {

            card.classList.add("hidden");

        }

    });

});


// =========================================
// NEWSLETTER
// =========================================

const newsletterForm =
    document.getElementById("newsletterForm");

const newsletterMessage =
    document.getElementById("newsletterMessage");


newsletterForm.addEventListener("submit", event => {

    event.preventDefault();


    const email =
        document.getElementById("email").value;


    if (!email) return;


    newsletterMessage.textContent =
        "✓ ¡Listo! Te has unido a VÉRANO.";


    newsletterForm.reset();

});


// =========================================
// FINALIZAR PEDIDO
// =========================================

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Tu carrito está vacío");

        return;
    }


    const total = cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );


    const message =
        `Hola VÉRANO 👋\n\n` +
        `Quiero realizar el siguiente pedido:\n\n` +

        cart.map(item =>
            `• ${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`
        ).join("\n") +

        `\n\nTOTAL: ${formatPrice(total)}`;


    const whatsappNumber = "573001234567";


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


    window.open(
        whatsappURL,
        "_blank"
    );

});


// =========================================
// ESCAPE PARA CERRAR
// =========================================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeCartFunction();

        searchPanel.classList.remove("active");

    }

});


// =========================================
// INICIALIZACIÓN
// =========================================

updateCart();