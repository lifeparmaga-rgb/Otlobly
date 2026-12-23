const PRODUCTS_KEY = "fashionHouseProducts";
const SETTINGS_KEY = "fashionHouseOrderSettings";
const DEFAULT_SETTINGS = { orderMode: "whatsapp", whatsappNumbers: ["01066782126"], messengerPageUrl: "" };
const FALLBACK_COLORS = ["#222222", "#ffffff", "#2563eb", "#dc2626", "#8b5e3c", "#d4af37", "#16a34a", "#a855f7"];
const INITIAL_PRODUCTS = [
  { id: 1, name: "تيشيرت رجالي", price: 350, category: "clothes", description: "تيشيرت رجالي بتصميم عصري ومريح للاستخدام اليومي.", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700", sizes: ["S", "M", "L", "XL", "XXL"], colors: [{ name: "أسود", value: "#222222" }, { name: "أبيض", value: "#ffffff" }, { name: "أزرق", value: "#2563eb" }] },
  { id: 2, name: "حذاء رياضي", price: 650, category: "shoes", description: "حذاء رياضي مناسب للاستخدام اليومي.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700", sizes: ["40", "41", "42", "43", "44"], colors: [{ name: "أحمر", value: "#dc2626" }, { name: "أسود", value: "#222222" }, { name: "أبيض", value: "#ffffff" }] },
  { id: 3, name: "شنطة ظهر", price: 450, category: "bags", description: "شنطة عملية بتصميم أنيق ومساحة تخزين مناسبة.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700", sizes: [], colors: [{ name: "أسود", value: "#222222" }, { name: "بني", value: "#8b5e3c" }] },
  { id: 4, name: "ساعة أنيقة", price: 900, category: "accessories", description: "ساعة بتصميم أنيق تناسب الاستخدام اليومي.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700", sizes: [], colors: [{ name: "فضي", value: "#c0c0c0" }, { name: "ذهبي", value: "#d4af37" }, { name: "أسود", value: "#222222" }] },
  { id: 5, name: "قميص كاجوال", price: 500, category: "clothes", description: "قميص كاجوال مناسب للخروجات اليومية.", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700", sizes: ["S", "M", "L", "XL"], colors: [{ name: "أبيض", value: "#ffffff" }, { name: "أزرق", value: "#2563eb" }] },
  { id: 6, name: "حذاء كلاسيك", price: 750, category: "shoes", description: "حذاء كلاسيك بتصميم أنيق.", image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700", sizes: ["40", "41", "42", "43", "44"], colors: [{ name: "أسود", value: "#222222" }, { name: "بني", value: "#8b5e3c" }] },
  { id: 7, name: "حقيبة يد", price: 600, category: "bags", description: "حقيبة يد بتصميم عصري.", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700", sizes: [], colors: [{ name: "أسود", value: "#222222" }, { name: "بني", value: "#8b5e3c" }] },
  { id: 8, name: "نظارة شمسية", price: 250, category: "accessories", description: "نظارة شمسية بتصميم عصري.", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700", sizes: [], colors: [{ name: "أسود", value: "#222222" }, { name: "بني", value: "#8b5e3c" }] }
];
let products = readJSON(PRODUCTS_KEY, INITIAL_PRODUCTS);
if (!localStorage.getItem(PRODUCTS_KEY)) localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
let settings = readJSON(SETTINGS_KEY, DEFAULT_SETTINGS);
if (!Array.isArray(settings.whatsappNumbers) || !settings.whatsappNumbers.length) settings.whatsappNumbers = [...DEFAULT_SETTINGS.whatsappNumbers];

let categories = loadCategories(products);
const categoryName = id => categories.find(c => c.id === id)?.name ?? "غير محدد";

function readJSON(key, fallback) { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } }
function saveProducts() { localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products)); }
function saveSettings() { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); }
function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]); }
function normalizePhone(value) { const digits = String(value).replace(/[\s()-]/g, ""); if (/^01[0125]\d{8}$/.test(digits)) return `2${digits}`; if (/^201[0125]\d{8}$/.test(digits)) return digits; return null; }
function normalizeFacebookUrl(value) { try { const url = new URL(String(value).trim()); const hosts = ["facebook.com", "www.facebook.com", "m.facebook.com", "fb.com", "www.fb.com"]; if (url.protocol !== "https:" || !hosts.includes(url.hostname.toLowerCase()) || url.pathname === "/") return ""; url.hash = ""; return url.toString().replace(/\/$/, ""); } catch { return ""; } }

const tableBody = document.getElementById("productsTableBody");
const emptyProducts = document.getElementById("emptyProducts");
function renderProducts() {
  tableBody.innerHTML = "";
  emptyProducts.hidden = products.length > 0;
  products.forEach(product => {
    const row = document.createElement("tr");
    row.innerHTML = `<td><div class="product-cell"><img src="${escapeHTML(product.image)}" alt=""><span>${escapeHTML(product.name)}</span></div></td><td>${Number(product.price).toLocaleString("en-US")} جنيه</td><td>${escapeHTML(categoryName(product.category))}</td><td><div class="table-actions"><button type="button" data-edit="${product.id}">تعديل</button><button type="button" class="delete" data-delete="${product.id}">حذف</button></div></td>`;
    tableBody.appendChild(row);
  });
  document.getElementById("statProducts").textContent = products.length;
}

tableBody.addEventListener("click", event => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;
  if (editId) openProductModal(products.find(item => String(item.id) === editId));
  if (deleteId) {
    const product = products.find(item => String(item.id) === deleteId);
    if (!product || !confirm(`هل تريد حذف المنتج «${product.name}»؟`)) return;
    products = products.filter(item => String(item.id) !== deleteId);
    saveProducts(); renderProducts(); renderCategories();
  }
});

const modal = document.getElementById("productModal");
const productForm = document.getElementById("productForm");
function openProductModal(product = null) {
  if (!categories.length) { alert("أضف قسمًا أولًا من صفحة الأقسام."); return; }
  productForm.reset();
  document.getElementById("productCategory").innerHTML = categories.map(c => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.name)}</option>`).join("");
  document.getElementById("productId").value = product?.id ?? "";
  document.getElementById("productModalTitle").textContent = product ? "تعديل المنتج" : "إضافة منتج جديد";
  if (product) {
    document.getElementById("productName").value = product.name || "";
    document.getElementById("productPrice").value = product.price ?? "";
    document.getElementById("productCategory").value = product.category || categories[0].id;
    document.getElementById("productImage").value = product.image || "";
    document.getElementById("productDescription").value = product.description || "";
    document.getElementById("productSizes").value = (product.sizes || []).join(", ");
    document.getElementById("productColors").value = (product.colors || []).map(color => color.name).join(", ");
  }
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
}
function closeProductModal() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); }
document.getElementById("addProductBtn").addEventListener("click", () => openProductModal());
document.getElementById("closeProductModal").addEventListener("click", closeProductModal);
document.getElementById("cancelProduct").addEventListener("click", closeProductModal);
modal.addEventListener("click", event => { if (event.target === modal) closeProductModal(); });
productForm.addEventListener("submit", event => {
  event.preventDefault();
  const idValue = document.getElementById("productId").value;
  const name = document.getElementById("productName").value.trim();
  const price = Number(document.getElementById("productPrice").value);
  const category = document.getElementById("productCategory").value;
  const image = document.getElementById("productImage").value.trim();
  const description = document.getElementById("productDescription").value.trim();
  if (!name || !Number.isFinite(price) || price < 0 || !image) { alert("راجع اسم المنتج والسعر ورابط الصورة."); return; }
  const sizes = document.getElementById("productSizes").value.split(",").map(x => x.trim()).filter(Boolean);
  const colorNames = document.getElementById("productColors").value.split(",").map(x => x.trim()).filter(Boolean);
  const colors = colorNames.map((name, index) => ({ name, value: FALLBACK_COLORS[index % FALLBACK_COLORS.length] }));
  const previous = idValue ? products.find(item => String(item.id) === idValue) : null;
  const product = { id: previous ? previous.id : Date.now(), name, price, category, image, description, sizes, colors };
  if (previous) products = products.map(item => item === previous ? product : item); else products.unshift(product);
  saveProducts(); renderProducts(); renderCategories(); closeProductModal();
});

function renderPhoneFields() {
  const holder = document.getElementById("whatsappFields"); holder.innerHTML = "";
  (settings.whatsappNumbers.length ? settings.whatsappNumbers : [""]).forEach((number, index) => {
    const row = document.createElement("div"); row.className = "phone-row";
    const input = document.createElement("input"); input.type = "tel"; input.className = "merchant-phone"; input.value = number; input.placeholder = index === 0 ? "رقم WhatsApp الأساسي 01xxxxxxxxx" : "رقم إضافي 01xxxxxxxxx"; input.setAttribute("aria-label", index === 0 ? "رقم WhatsApp الأساسي" : `رقم WhatsApp إضافي ${index}`);
    row.appendChild(input);
    if (index > 0) { const remove = document.createElement("button"); remove.type = "button"; remove.className = "remove-number"; remove.textContent = "حذف"; remove.addEventListener("click", () => { row.remove(); }); row.appendChild(remove); }
    holder.appendChild(row);
  });
}
document.getElementById("addWhatsapp").addEventListener("click", () => {
  const row = document.createElement("div"); row.className = "phone-row";
  const input = document.createElement("input"); input.type = "tel"; input.className = "merchant-phone"; input.placeholder = "رقم WhatsApp إضافي 01xxxxxxxxx";
  const remove = document.createElement("button"); remove.type = "button"; remove.className = "remove-number"; remove.textContent = "حذف"; remove.addEventListener("click", () => row.remove());
  row.append(input, remove); document.getElementById("whatsappFields").appendChild(row);
});
function updateSettingsFields() {
  const mode = document.getElementById("orderMode").value;
  document.getElementById("whatsappGroup").hidden = mode === "messenger";
  document.getElementById("messengerGroup").hidden = mode === "whatsapp";
}
document.getElementById("orderMode").addEventListener("change", updateSettingsFields);
document.getElementById("merchantSettingsForm").addEventListener("submit", event => {
  event.preventDefault();
  const mode = document.getElementById("orderMode").value;
  const rawPhones = [...document.querySelectorAll(".merchant-phone")].map(input => input.value.trim()).filter(Boolean);
  let phones = settings.whatsappNumbers;
  if (mode !== "messenger") {
    if (!rawPhones.length) { alert("أضف رقم WhatsApp أساسيًا للمحل."); return; }
    phones = rawPhones.map(normalizePhone);
    if (phones.some(phone => !phone)) { alert("يوجد رقم غير صحيح. استخدم رقمًا مصريًا مثل 010xxxxxxxx."); return; }
    if (new Set(phones).size !== phones.length) { alert("يوجد رقم WhatsApp مكرر."); return; }
  }
  const pageUrl = normalizeFacebookUrl(document.getElementById("facebookPageUrl").value);
  if (mode !== "whatsapp" && !pageUrl) { alert("أدخل رابط صفحة Facebook صحيحًا يبدأ بـ https://www.facebook.com/"); return; }
  settings = { orderMode: mode, whatsappNumbers: phones, messengerPageUrl: pageUrl };
  saveSettings(); updateOverview();
  const status = document.getElementById("settingsStatus"); status.textContent = "تم حفظ الإعدادات بنجاح."; setTimeout(() => status.textContent = "", 3500);
});
function loadSettingsForm() {
  document.getElementById("orderMode").value = settings.orderMode || "whatsapp";
  document.getElementById("facebookPageUrl").value = settings.messengerPageUrl || "";
  renderPhoneFields(); updateSettingsFields();
}
function updateOverview() {
  document.getElementById("statChannel").textContent = settings.orderMode === "both" ? "WhatsApp + Messenger" : settings.orderMode === "messenger" ? "Messenger" : "WhatsApp";
  document.getElementById("statWhatsapp").textContent = (settings.whatsappNumbers || []).length;
}

function showSection(name) {
  document.querySelectorAll(".dashboard-section").forEach(section => section.classList.toggle("active", section.id === `section-${name}`));
  document.querySelectorAll("[data-section]").forEach(link => link.classList.toggle("active", link.dataset.section === name));
  const titles = { overview: "نظرة عامة", products: "إدارة المنتجات", categories: "إدارة الأقسام", settings: "إعدادات استقبال الطلبات" };
  document.getElementById("pageTitle").textContent = titles[name] || titles.overview;
  history.replaceState(null, "", `#${name}`);
}
document.querySelectorAll("[data-section]").forEach(link => link.addEventListener("click", event => { event.preventDefault(); showSection(link.dataset.section); }));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => showSection(button.dataset.go)));

renderProducts(); loadSettingsForm(); updateOverview();
const initialSection = location.hash.replace("#", "");
if (["overview", "products", "categories", "settings"].includes(initialSection)) showSection(initialSection);
