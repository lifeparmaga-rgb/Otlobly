
// Temporary product data
// Later, products will come from our Backend API.

const DEFAULT_PRODUCTS = [
    {
        id: 1,
        name: "تيشيرت رجالي",
        price: 350,
        category: "clothes",
        description: "تيشيرت رجالي بتصميم عصري ومريح للاستخدام اليومي.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
            { name: "أسود", value: "#222222" },
            { name: "أبيض", value: "#ffffff" },
            { name: "أزرق", value: "#2563eb" }
        ]
    },
    {
        id: 2,
        name: "حذاء رياضي",
        price: 650,
        category: "shoes",
        description: "حذاء رياضي مناسب للاستخدام اليومي.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
        sizes: ["40", "41", "42", "43", "44"],
        colors: [
            { name: "أحمر", value: "#dc2626" },
            { name: "أسود", value: "#222222" },
            { name: "أبيض", value: "#ffffff" }
        ]
    },
    {
        id: 3,
        name: "شنطة ظهر",
        price: 450,
        category: "bags",
        description: "شنطة عملية بتصميم أنيق ومساحة تخزين مناسبة.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
        sizes: [],
        colors: [
            { name: "أسود", value: "#222222" },
            { name: "بني", value: "#8b5e3c" }
        ]
    },
    {
        id: 4,
        name: "ساعة أنيقة",
        price: 900,
        category: "accessories",
        description: "ساعة بتصميم أنيق تناسب الاستخدام اليومي.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
        sizes: [],
        colors: [
            { name: "فضي", value: "#c0c0c0" },
            { name: "ذهبي", value: "#d4af37" },
            { name: "أسود", value: "#222222" }
        ]
    },
    {
        id: 5,
        name: "قميص كاجوال",
        price: 500,
        category: "clothes",
        description: "قميص كاجوال مناسب للخروجات اليومية.",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700",
        sizes: ["S", "M", "L", "XL"],
        colors: [
            { name: "أبيض", value: "#ffffff" },
            { name: "أزرق", value: "#2563eb" }
        ]
    },
    {
        id: 6,
        name: "حذاء كلاسيك",
        price: 750,
        category: "shoes",
        description: "حذاء كلاسيك بتصميم أنيق.",
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700",
        sizes: ["40", "41", "42", "43", "44"],
        colors: [
            { name: "أسود", value: "#222222" },
            { name: "بني", value: "#8b5e3c" }
        ]
    },
    {
        id: 7,
        name: "حقيبة يد",
        price: 600,
        category: "bags",
        description: "حقيبة يد بتصميم عصري.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
        sizes: [],
        colors: [
            { name: "أسود", value: "#222222" },
            { name: "بني", value: "#8b5e3c" }
        ]
    },
    {
        id: 8,
        name: "نظارة شمسية",
        price: 250,
        category: "accessories",
        description: "نظارة شمسية بتصميم عصري.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
        sizes: [],
        colors: [
            { name: "أسود", value: "#222222" },
            { name: "بني", value: "#8b5e3c" }
        ]
    }
 ];

// Products are shared between the storefront and merchant dashboard in this frontend prototype.
const PRODUCTS_STORAGE_KEY = "fashionHouseProducts";
function loadProducts() {
    try {
        const saved = JSON.parse(localStorage.getItem(PRODUCTS_STORAGE_KEY));
        return Array.isArray(saved) ? saved : DEFAULT_PRODUCTS;
    } catch {
        return DEFAULT_PRODUCTS;
    }
}
let products = loadProducts();
if (!localStorage.getItem(PRODUCTS_STORAGE_KEY)) {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS));
}

// Application state
let cart = [];
let selectedCategory = "all";

// DOM elements
const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartOverlay = document.getElementById("cartOverlay");
const emptyMessage = document.getElementById("emptyMessage");

// Categories
const categoryList = document.getElementById("categoryList");
let categories = loadCategories(products);

function renderCategoryButtons() {
    if (selectedCategory !== "all" && !categories.some(c => c.id === selectedCategory)) {
        selectedCategory = "all";
    }
    categoryList.replaceChildren(...[{ id: "all", name: "الكل" }, ...categories].map(({ id, name }) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = id === selectedCategory ? "category active" : "category";
        button.dataset.category = id;
        button.textContent = name;
        return button;
    }));
}

// Refresh when the dashboard saves in another tab.
window.addEventListener("storage", event => {
    if (![PRODUCTS_STORAGE_KEY, CATEGORIES_KEY].includes(event.key)) return;
    products = loadProducts();
    categories = loadCategories(products);
    renderCategoryButtons();
    renderProducts();
});

// Display products

function renderProducts() {

    const searchTerm = searchInput.value.trim().toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    productsGrid.innerHTML = "";

    emptyMessage.hidden = filteredProducts.length !== 0;

    filteredProducts.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">
                <h3>${product.name}</h3>

                <p class="product-price">
                    ${product.price} جنيه
                </p>

                <button
                    class="add-button"
                    data-product-id="${product.id}">
                    عرض التفاصيل
                </button>
            </div>
        `;

        productsGrid.appendChild(card);
    });
}


const productModal = document.getElementById("productModal");
const productDetails = document.getElementById("productDetails");

let selectedProduct = null;
let selectedSize = "";
let selectedColor = "";

function openProductDetails(productId) {

    selectedProduct = products.find(
        product => product.id === productId
    );

    if (!selectedProduct) return;

    selectedSize = "";
    selectedColor = "";

    const product = selectedProduct;

    const sizesHTML = product.sizes.length > 0
        ? `
            <div class="variant-section">
                <span class="variant-title">اختار المقاس:</span>

                <div class="size-options">
                    ${product.sizes.map(size => `
                        <button
                            type="button"
                            class="size-option"
                            data-size="${size}">
                            ${size}
                        </button>
                    `).join("")}
                </div>
            </div>
        `
        : "";

    const colorsHTML = product.colors.length > 0
        ? `
            <div class="variant-section">
                <span class="variant-title">اختار اللون:</span>

                <div class="color-options">
                    ${product.colors.map((color, index) => `
                        <button
                            type="button"
                            class="color-option"
                            data-color-index="${index}"
                            style="background:${color.value}"
                            title="${color.name}"
                            aria-label="${color.name}">
                        </button>
                    `).join("")}
                </div>

                <span class="selected-color-name" id="selectedColorName">
                    لم يتم اختيار لون
                </span>
            </div>
        `
        : "";

    productDetails.innerHTML = `
        <div class="product-details-layout">

            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-details-image">

            <div class="product-details-info">

                <h2>${product.name}</h2>

                <h3 class="product-price">
                    ${product.price} جنيه
                </h3>

                <p class="product-details-description">
                    ${product.description}
                </p>

                ${sizesHTML}

                ${colorsHTML}

                <div class="product-quantity">

                    <label for="detailsQuantity">
                        الكمية:
                    </label>

                    <input
                        type="number"
                        id="detailsQuantity"
                        value="1"
                        min="1"
                        max="99">

                </div>

                <button
                    class="details-add-button"
                    id="detailsAddButton">
                    أضف للسلة
                </button>

            </div>

        </div>
    `;

    productModal.classList.add("open");
}

// Select size
productDetails.addEventListener("click", event => {

    const sizeButton = event.target.closest(".size-option");

    if (sizeButton) {

        productDetails.querySelectorAll(".size-option")
            .forEach(button => button.classList.remove("selected"));

        sizeButton.classList.add("selected");

        selectedSize = sizeButton.dataset.size;
    }

    // Select color
    const colorButton = event.target.closest(".color-option");

    if (colorButton) {

        productDetails.querySelectorAll(".color-option")
            .forEach(button => button.classList.remove("selected"));

        colorButton.classList.add("selected");

        const colorIndex = Number(colorButton.dataset.colorIndex);

        selectedColor = selectedProduct.colors[colorIndex].name;

        document.getElementById("selectedColorName").textContent =
            `اللون المختار: ${selectedColor}`;
    }

});

// Add selected product to cart
productDetails.addEventListener("click", event => {

    if (event.target.id !== "detailsAddButton") return;

    const product = selectedProduct;

    if (product.sizes.length > 0 && !selectedSize) {
        alert("من فضلك اختار المقاس.");
        return;
    }

    if (product.colors.length > 0 && !selectedColor) {
        alert("من فضلك اختار اللون.");
        return;
    }

    const quantity = Number(
        document.getElementById("detailsQuantity").value
    );

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        alert("الكمية يجب أن تكون من 1 إلى 99.");
        return;
    }

    addToCart(product.id, selectedSize, selectedColor, quantity);

    productModal.classList.remove("open");

});


// Add product to cart

function addToCart(productId, size = "", color = "", quantity = 1) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    // Each combination of product, size and color
    // represents a separate cart item.
    const existingItem = cart.find(item =>
        item.id === productId &&
        item.size === size &&
        item.color === color
    );

    if (existingItem) {

        if (existingItem.quantity + quantity > 99) {
            alert("الحد الأقصى للكمية هو 99.");
            return;
        }

        existingItem.quantity += quantity;

    } else {

        cart.push({
            ...product,
            size,
            color,
            quantity
        });

    }

    renderCart();
}


// Update cart

function renderCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        const element = document.createElement("div");

        element.className = "cart-item";

        const variantDetails = [
            item.size ? `المقاس: ${item.size}` : "",
            item.color ? `اللون: ${item.color}` : ""
        ].filter(Boolean).join(" | ");

        element.innerHTML = `
            <div class="cart-item-info">

                <strong>${item.name}</strong>

                <br>

                <small>${variantDetails}</small>

                <br>

                <small>${item.price} جنيه</small>

            </div>

            <div class="quantity-controls">

                <button
                    data-action="increase"
                    data-id="${item.id}"
                    data-size="${item.size}"
                    data-color="${item.color}">
                    +
                </button>

                <span>${item.quantity}</span>

                <button
                    data-action="decrease"
                    data-id="${item.id}"
                    data-size="${item.size}"
                    data-color="${item.color}">
                    -
                </button>

            </div>
        `;

        cartItems.appendChild(element);
    });

    cartCount.textContent = count;

    cartTotal.textContent = `${total} جنيه`;

    if (cart.length === 0) {
        cartItems.textContent = "السلة فارغة حاليًا";
    }
}


// Change product quantity

function changeQuantity(productId, action, size = "", color = "") {

    const item = cart.find(product =>
        product.id === productId &&
        product.size === size &&
        product.color === color
    );

    if (!item) return;

    if (action === "increase") {

        if (item.quantity >= 99) return;

        item.quantity++;

    }

    if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(product =>
                !(product.id === productId &&
                  product.size === size &&
                  product.color === color)
            );

        }
    }

    renderCart();
}


// Category filtering
document.getElementById("categoryList").addEventListener("click", event => {

    const button = event.target.closest(".category");

    if (!button) return;

    document.querySelectorAll(".category").forEach(category => {
        category.classList.remove("active");
    });

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    renderProducts();
});

// Search
searchInput.addEventListener("input", renderProducts);

// Add to cart

productsGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-button");

    if (!button) return;

    openProductDetails(Number(button.dataset.productId));

});
// Cart controls
document.getElementById("openCart").addEventListener("click", () => {
    cartOverlay.classList.add("open");
});

document.getElementById("closeCart").addEventListener("click", () => {
    cartOverlay.classList.remove("open");
});

cartItems.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    changeQuantity(
        Number(button.dataset.id),
        button.dataset.action,
        button.dataset.size || "",
        button.dataset.color || ""
    );

});

// Additional Phone Numbers

const additionalPhones = document.getElementById("additionalPhones");
const addPhoneButton = document.getElementById("addPhoneButton");

let phoneCounter = 0;

// Add a new optional phone field
function addPhoneField() {

    phoneCounter++;

    const phoneGroup = document.createElement("div");

    phoneGroup.className = "phone-input-group";

    const input = document.createElement("input");

    input.type = "tel";
    input.name = "additionalPhones";
    input.className = "additional-phone";
    input.placeholder = `رقم إضافي ${phoneCounter}`;
    input.maxLength = 11;

    const removeButton = document.createElement("button");

    removeButton.type = "button";
    removeButton.className = "remove-phone-button";
    removeButton.textContent = "حذف";
    removeButton.setAttribute("aria-label", "حذف رقم الهاتف");

    removeButton.addEventListener("click", () => {
        phoneGroup.remove();
    });

    phoneGroup.append(input, removeButton);

    additionalPhones.appendChild(phoneGroup);

    input.focus();
}

// Add phone when button is clicked
addPhoneButton.addEventListener("click", addPhoneField);

// Validate Egyptian phone number
function isValidEgyptianPhone(phone) {

    const normalizedPhone = phone.replace(/\s+/g, "");

    return /^01[0125]\d{8}$/.test(normalizedPhone);
}

// Merchant ordering settings (temporary localStorage storage for the frontend prototype)
const MERCHANT_SETTINGS_KEY = "fashionHouseOrderSettings";
const DEFAULT_MERCHANT_SETTINGS = {
    orderMode: "whatsapp",
    whatsappNumbers: ["01066782126"],
    messengerPageUrl: ""
};

function loadMerchantSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(MERCHANT_SETTINGS_KEY));
        const settings = { ...DEFAULT_MERCHANT_SETTINGS, ...(saved || {}) };
        // Migrate the previous username setting to a full Facebook Page URL.
        if (!settings.messengerPageUrl && settings.messengerUsername) {
            const legacyUsername = String(settings.messengerUsername).trim().replace(/^@/, "");
            settings.messengerPageUrl = /^https?:\/\//i.test(legacyUsername)
                ? legacyUsername
                : `https://www.facebook.com/${legacyUsername}`;
        }
        // Migrate a previously saved single number to the new multi-number format.
        if (!Array.isArray(settings.whatsappNumbers) || settings.whatsappNumbers.length === 0) {
            settings.whatsappNumbers = settings.whatsappNumber ? [settings.whatsappNumber] : [...DEFAULT_MERCHANT_SETTINGS.whatsappNumbers];
        }
        return settings;
    } catch {
        return { ...DEFAULT_MERCHANT_SETTINGS };
    }
}

let merchantSettings = loadMerchantSettings();

const merchantSettingsModal = document.getElementById("merchantSettingsModal");
const merchantOrderMode = document.getElementById("merchantOrderMode");
const merchantWhatsappNumbersList = document.getElementById("merchantWhatsappNumbersList");
const addMerchantWhatsappNumber = document.getElementById("addMerchantWhatsappNumber");
const merchantMessengerPageUrl = document.getElementById("merchantMessengerPageUrl");
const merchantWhatsappSettings = document.getElementById("merchantWhatsappSettings");
const merchantMessengerSettings = document.getElementById("merchantMessengerSettings");
const orderChannelChooser = document.getElementById("orderChannelChooser");
const orderChannelSelect = document.getElementById("orderChannelSelect");
const merchantWhatsappChooser = document.getElementById("merchantWhatsappChooser");
const checkoutWhatsappNumber = document.getElementById("checkoutWhatsappNumber");
const checkoutButton = document.getElementById("checkoutButton");

function normalizeEgyptianPhone(phone) {
    const digits = phone.replace(/[\s()-]/g, "");
    if (/^01[0125]\d{8}$/.test(digits)) return `2${digits}`;
    if (/^201[0125]\d{8}$/.test(digits)) return digits;
    return null;
}

function normalizeFacebookPageUrl(value) {
    const rawValue = String(value || "").trim();
    if (!rawValue) return "";

    try {
        const url = new URL(rawValue);
        const allowedHosts = ["facebook.com", "www.facebook.com", "m.facebook.com", "mbasic.facebook.com", "fb.com", "www.fb.com"];
        if (url.protocol !== "https:" || !allowedHosts.includes(url.hostname.toLowerCase())) return "";

        // Keep the page's identifying path/query, but discard tracking parameters and fragments.
        url.hash = "";
        for (const key of [...url.searchParams.keys()]) {
            if (key.toLowerCase() !== "id") url.searchParams.delete(key);
        }
        return url.toString().replace(/\/$/, "");
    } catch {
        return "";
    }
}

function getFacebookPageIdentifier(pageUrl) {
    const normalizedUrl = normalizeFacebookPageUrl(pageUrl);
    if (!normalizedUrl) return "";

    try {
        const url = new URL(normalizedUrl);
        const profileId = url.searchParams.get("id");
        if (profileId && /^\d+$/.test(profileId)) return profileId;

        const parts = url.pathname.split("/").filter(Boolean);
        if (!parts.length) return "";
        // Facebook's legacy profile.php URL is handled through its numeric id above.
        if (parts[0].toLowerCase() === "profile.php") return "";
        return parts[0];
    } catch {
        return "";
    }
}

function updateMerchantSettingsFields() {
    const mode = merchantOrderMode.value;
    merchantWhatsappSettings.hidden = mode === "messenger";
    merchantMessengerSettings.hidden = mode === "whatsapp";
}

function updateCheckoutChannelUI() {
    const mode = merchantSettings.orderMode;
    orderChannelChooser.hidden = mode !== "both";
    const whatsappAvailable = mode === "whatsapp" || mode === "both";
    merchantWhatsappChooser.hidden = !whatsappAvailable ||
        (mode === "both" && orderChannelSelect.value !== "whatsapp") ||
        merchantSettings.whatsappNumbers.length < 2;
    checkoutWhatsappNumber.innerHTML = "";
    merchantSettings.whatsappNumbers.forEach((number, index) => {
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = `${index === 0 ? "الأساسي" : `رقم ${index + 1}`} - ${number}`;
        checkoutWhatsappNumber.appendChild(option);
    });
    if (mode === "both") {
        checkoutButton.textContent = "إرسال الطلب";
    } else if (mode === "messenger") {
        checkoutButton.textContent = "اطلب عبر Messenger";
    } else {
        checkoutButton.textContent = "اطلب عبر WhatsApp";
    }
}

function renderMerchantWhatsappNumberFields() {
    merchantWhatsappNumbersList.innerHTML = "";
    const numbers = merchantSettings.whatsappNumbers.length ? merchantSettings.whatsappNumbers : [""];
    numbers.forEach((number, index) => {
        const group = document.createElement("div");
        group.className = "merchant-number-row";
        const input = document.createElement("input");
        input.type = "tel";
        input.className = "merchant-whatsapp-number";
        input.placeholder = index === 0 ? "رقم WhatsApp الأساسي 010xxxxxxxx" : `رقم WhatsApp إضافي ${index}`;
        input.maxLength = 13;
        input.value = number;
        input.setAttribute("aria-label", index === 0 ? "رقم WhatsApp الأساسي" : `رقم WhatsApp إضافي ${index}`);
        group.appendChild(input);
        if (index > 0) {
            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "remove-phone-button";
            remove.textContent = "حذف";
            remove.addEventListener("click", () => {
                group.remove();
                if (!merchantWhatsappNumbersList.querySelector(".merchant-whatsapp-number")) {
                    addMerchantWhatsappNumberField();
                }
            });
            group.appendChild(remove);
        }
        merchantWhatsappNumbersList.appendChild(group);
    });
}

function addMerchantWhatsappNumberField() {
    const group = document.createElement("div");
    group.className = "merchant-number-row";
    const input = document.createElement("input");
    input.type = "tel";
    input.className = "merchant-whatsapp-number";
    input.placeholder = "رقم WhatsApp إضافي";
    input.maxLength = 13;
    input.setAttribute("aria-label", "رقم WhatsApp إضافي");
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-phone-button";
    remove.textContent = "حذف";
    remove.addEventListener("click", () => group.remove());
    group.append(input, remove);
    merchantWhatsappNumbersList.appendChild(group);
    input.focus();
}

addMerchantWhatsappNumber.addEventListener("click", addMerchantWhatsappNumberField);

function openMerchantSettings() {
    merchantOrderMode.value = merchantSettings.orderMode;
    merchantMessengerPageUrl.value = merchantSettings.messengerPageUrl || "";
    renderMerchantWhatsappNumberFields();
    updateMerchantSettingsFields();
    merchantSettingsModal.classList.add("open");
    merchantSettingsModal.setAttribute("aria-hidden", "false");
}

function closeMerchantSettings() {
    merchantSettingsModal.classList.remove("open");
    merchantSettingsModal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeMerchantSettings").addEventListener("click", closeMerchantSettings);
document.getElementById("cancelMerchantSettings").addEventListener("click", closeMerchantSettings);
merchantSettingsModal.addEventListener("click", event => {
    if (event.target === merchantSettingsModal) closeMerchantSettings();
});
merchantOrderMode.addEventListener("change", updateMerchantSettingsFields);

orderChannelSelect.addEventListener("change", updateCheckoutChannelUI);

document.getElementById("saveMerchantSettings").addEventListener("click", () => {
    const mode = merchantOrderMode.value;
    const rawWhatsappNumbers = [...merchantWhatsappNumbersList.querySelectorAll(".merchant-whatsapp-number")]
        .map(input => input.value.trim()).filter(Boolean);
    const messengerPageUrl = normalizeFacebookPageUrl(merchantMessengerPageUrl.value);

    if (!["whatsapp", "messenger", "both"].includes(mode)) {
        alert("اختار طريقة استقبال طلبات صحيحة.");
        return;
    }

    let normalizedWhatsappNumbers = [];
    if (mode !== "messenger") {
        if (rawWhatsappNumbers.length === 0) {
            alert("أضف رقم WhatsApp أساسيًا للمحل.");
            return;
        }
        normalizedWhatsappNumbers = rawWhatsappNumbers.map(normalizeEgyptianPhone);
        if (normalizedWhatsappNumbers.some(number => !number)) {
            alert("يوجد رقم WhatsApp غير صحيح. استخدم أرقامًا مصرية مثل 010xxxxxxxx.");
            return;
        }
        if (new Set(normalizedWhatsappNumbers).size !== normalizedWhatsappNumbers.length) {
            alert("يوجد رقم WhatsApp مكرر. احذف الأرقام المكررة.");
            return;
        }
    }

    if (mode !== "whatsapp" && !messengerPageUrl) {
        alert("الصق رابط صفحة Facebook صحيحًا، مثل https://www.facebook.com/YourStorePage");
        return;
    }

    merchantSettings = {
        orderMode: mode,
        whatsappNumbers: normalizedWhatsappNumbers.length ? normalizedWhatsappNumbers : merchantSettings.whatsappNumbers,
        messengerPageUrl
    };

    localStorage.setItem(MERCHANT_SETTINGS_KEY, JSON.stringify(merchantSettings));
    if (mode === "both") orderChannelSelect.value = "whatsapp";
    updateCheckoutChannelUI();
    closeMerchantSettings();
    alert("تم حفظ إعدادات استقبال الطلبات.");
});

function collectAndValidateOrder() {
    const customerName = document.getElementById("customerName").value.trim();
    const customerPhone = document.getElementById("customerPhone").value.trim();
    const additionalPhoneNumbers = [...document.querySelectorAll(".additional-phone")]
        .map(input => input.value.trim())
        .filter(Boolean);
    const customerAddress = document.getElementById("customerAddress").value.trim();
    const orderNotes = document.getElementById("orderNotes").value.trim();

    if (cart.length === 0) {
        alert("السلة فارغة!");
        return null;
    }
    if (!customerName || !customerPhone || !customerAddress) {
        alert("من فضلك أكمل بيانات التوصيل.");
        return null;
    }
    if (!isValidEgyptianPhone(customerPhone)) {
        alert("رقم الموبايل الأساسي غير صحيح.");
        return null;
    }
    const invalidPhone = additionalPhoneNumbers.find(phone => !isValidEgyptianPhone(phone));
    if (invalidPhone) {
        alert(`رقم الموبايل الإضافي غير صحيح: ${invalidPhone}`);
        return null;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    let message = `طلب جديد من Fashion House\n\n`;
    message += `بيانات العميل:\nالاسم: ${customerName}\nالموبايل: ${customerPhone}\n`;
    if (additionalPhoneNumbers.length) {
        message += "أرقام إضافية للتواصل:\n";
        additionalPhoneNumbers.forEach((phone, index) => {
            message += `${index + 1}. ${phone}\n`;
        });
    }
    message += `العنوان: ${customerAddress}\n\nتفاصيل الطلب:\n`;
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}\n`;
        if (item.size) message += `المقاس: ${item.size}\n`;
        if (item.color) message += `اللون: ${item.color}\n`;
        message += `الكمية: ${item.quantity}\nالسعر: ${item.price} جنيه\nإجمالي الصنف: ${item.price * item.quantity} جنيه\n\n`;
    });
    message += `إجمالي الطلب: ${total} جنيه`;
    if (orderNotes) message += `\nملاحظات العميل: ${orderNotes}`;
    return message;
}

checkoutButton.addEventListener("click", async () => {
    const message = collectAndValidateOrder();
    if (!message) return;

    const selectedChannel = merchantSettings.orderMode === "both"
        ? orderChannelSelect.value
        : merchantSettings.orderMode;

    if (selectedChannel === "whatsapp") {
        const chosenIndex = Number(checkoutWhatsappNumber.value || 0);
        const whatsappNumber = normalizeEgyptianPhone(merchantSettings.whatsappNumbers[chosenIndex] || merchantSettings.whatsappNumbers[0] || "");
        if (!whatsappNumber) {
            alert("رقم WhatsApp للمحل غير مضبوط. راجع إعدادات المحل.");
            return;
        }
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
        return;
    }

    if (selectedChannel === "messenger") {
        const pageIdentifier = getFacebookPageIdentifier(merchantSettings.messengerPageUrl);
        if (!pageIdentifier) {
            alert("رابط صفحة Facebook للمحل غير مضبوط. راجع إعدادات المحل.");
            return;
        }

        // Open the Messenger conversation for the exact page identified by its URL.
        window.open(`https://m.me/${encodeURIComponent(pageIdentifier)}`, "_blank", "noopener");
        try {
            await navigator.clipboard.writeText(message);
            alert("تم نسخ تفاصيل الطلب. الصقها في محادثة Messenger المفتوحة لإرسالها للمحل.");
        } catch {
            window.prompt("انسخ تفاصيل الطلب التالية ثم الصقها في محادثة Messenger:", message);
        }
    }
});

// Keep the customer's phone validation separate from merchant contact settings.
function isValidEgyptianPhone(phone) {
    return /^01[0125]\d{8}$/.test(phone.replace(/\s+/g, ""));
}

// Initial rendering
renderCategoryButtons();
renderProducts();
renderCart();
updateCheckoutChannelUI();



document.getElementById("closeProductModal")
    .addEventListener("click", () => {

        productModal.classList.remove("open");

    });

productModal.addEventListener("click", event => {

    if (event.target === productModal) {
        productModal.classList.remove("open");
    }

});
