const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const productSearch = document.getElementById("productSearch");
const modal = document.getElementById("productModal");
const productForm = document.getElementById("productForm");
const modalTitle = document.getElementById("modalTitle");
const modalEyebrow = document.getElementById("modalEyebrow");
const saveProduct = document.getElementById("saveProduct");

const field = {
    id: document.getElementById("productId"),
    name: document.getElementById("productName"),
    price: document.getElementById("productPrice"),
    category: document.getElementById("productCategory"),
    image: document.getElementById("productImage"),
    description: document.getElementById("productDescription")
};

let products = [
    {
        id: 1,
        name: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
        price: 109.95,
        category: "men's clothing",
        image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
        description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop up to 15 inches in the padded sleeve."
    },
    {
        id: 2,
        name: "Mens Casual Premium Slim Fit T-Shirts",
        price: 22.30,
        category: "men's clothing",
        image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
        description: "Slim-fitting style, contrast raglan long sleeve, three-button henley placket and soft fabric."
    },
    {
        id: 3,
        name: "Mens Cotton Jacket",
        price: 55.99,
        category: "men's clothing",
        image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
        description: "Great outerwear jackets for spring, autumn, winter, suitable for many occasions, such as working or hiking."
    },
    {
        id: 4,
        name: "Mens Casual Slim Fit",
        price: 15.99,
        category: "men's clothing",
        image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg",
        description: "The color could be slightly different between the screen and in practice. Please note that body builds vary."
    }
];

const extraProducts = [
    ["John Hardy Women's Legends Bracelet", 695, "jewelery", "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg"],
    ["Solid Gold Petite Micropave", 168, "jewelery", "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg"],
    ["White Gold Plated Princess", 9.99, "jewelery", "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg"],
    ["Pierced Owl Rose Gold", 10.99, "jewelery", "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_.jpg"],
    ["WD 2TB Elements Portable Drive", 64, "electronics", "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg"],
    ["SanDisk SSD PLUS 1TB", 109, "electronics", "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg"],
    ["Silicon Power 256GB SSD", 109, "electronics", "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_.jpg"],
    ["Acer 21.5-inch Full HD Monitor", 599, "electronics", "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_.jpg"],
    ["Samsung 49-inch Curved Monitor", 999.99, "electronics", "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_.jpg"],
    ["BIYLACLESEN Women's 3-in-1 Jacket", 56.99, "women's clothing", "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg"],
    ["Lock and Love Women's Leather Jacket", 29.95, "women's clothing", "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2.jpg"],
    ["Rain Jacket Women Windbreaker", 39.99, "women's clothing", "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2.jpg"],
    ["MBJ Women's Solid Short Sleeve", 9.85, "women's clothing", "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_.jpg"],
    ["Opna Women's Moisture Tee", 7.95, "women's clothing", "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_.jpg"],
    ["DANVOUY Women's Casual T-Shirt", 12.99, "women's clothing", "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_.jpg"],
    ["Men's Essential Cotton Shirt", 24.50, "men's clothing", "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg"]
];

extraProducts.forEach((item, index) => {
    products.push({
        id: index + 5,
        name: item[0],
        price: item[1],
        category: item[2],
        image: item[3],
        description: "A quality catalog item selected for the NavyMart store inventory."
    });
});

function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
}

function renderProducts(items = products) {
    productGrid.innerHTML = items.map(product => `
        <article class="product-card">
            <div class="product-image">
                ${product.image
                    ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'image-fallback',textContent:'N'}))">`
                    : `<span class="image-fallback">N</span>`}
            </div>
            <div class="product-body">
                <span class="category">${escapeHtml(product.category)}</span>
                <h2 class="product-name">${escapeHtml(product.name)}</h2>
                <p class="product-price">$${Number(product.price).toFixed(2)}</p>
                <p class="product-description">${escapeHtml(product.description)}</p>
                <div class="card-actions">
                    <button class="edit-button" type="button" data-action="edit" data-id="${product.id}">
                        <span>✎</span>
                        <span>Edit</span>
                    </button>
                    <button class="delete-button" type="button" data-action="delete" data-id="${product.id}" aria-label="Delete ${escapeHtml(product.name)}">🗑</button>
                </div>
            </div>
        </article>
    `).join("");

    productCount.textContent = items.length;
}

function openModal(product = null) {
    productForm.reset();
    field.id.value = product ? product.id : "";

    if (product) {
        modalEyebrow.textContent = "PRODUCT EDITOR";
        modalTitle.textContent = "Update product";
        saveProduct.textContent = "Save changes";
        field.name.value = product.name;
        field.price.value = product.price;
        field.category.value = product.category;
        field.image.value = product.image || "";
        field.description.value = product.description;
    } else {
        modalEyebrow.textContent = "NEW INVENTORY";
        modalTitle.textContent = "Add product";
        saveProduct.textContent = "Add product";
    }

    modal.hidden = false;
    field.name.focus();
}

function closeModal() {
    modal.hidden = true;
}

document.getElementById("addProductButton").addEventListener("click", () => openModal());
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
});

productForm.addEventListener("submit", event => {
    event.preventDefault();

    const productData = {
        name: field.name.value.trim(),
        price: Number(field.price.value),
        category: field.category.value,
        image: field.image.value.trim(),
        description: field.description.value.trim()
    };

    const id = Number(field.id.value);
    if (id) {
        products = products.map(product => product.id === id
            ? { ...product, ...productData }
            : product);
    } else {
        products.unshift({
            id: products.length ? Math.max(...products.map(product => product.id)) + 1 : 1,
            ...productData
        });
    }

    closeModal();
    renderProducts(products);
});

productGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);
    if (button.dataset.action === "edit") {
        openModal(products.find(product => product.id === id));
    }

    if (button.dataset.action === "delete") {
        products = products.filter(product => product.id !== id);
        renderProducts(products);
    }
});

productSearch.addEventListener("input", event => {
    const query = event.target.value.trim().toLowerCase();
    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
    );
    renderProducts(filtered);
});

document.querySelector(".menu-button").addEventListener("click", () => {
    document.querySelector(".sidebar").classList.toggle("open");
});

renderProducts();
