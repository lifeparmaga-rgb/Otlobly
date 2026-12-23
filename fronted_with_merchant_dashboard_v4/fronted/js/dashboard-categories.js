const categoryModal = document.getElementById("categoryModal");
const deleteModal = document.getElementById("deleteCategoryModal");
const categoryNameInput = document.getElementById("categoryName");
const categoryError = document.getElementById("categoryError");
let editingCategoryId = "";
let deletingCategoryId = "";

const productsIn = id => products.filter(p => p.category === id);

function toggleModal(element, open) {
  element.classList.toggle("open", open);
  element.setAttribute("aria-hidden", String(!open));
}

function renderCategories() {
  document.getElementById("emptyCategories").hidden = categories.length > 0;
  document.getElementById("categoriesTableBody").innerHTML = categories.map(c =>
    `<tr><td>${escapeHTML(c.name)}</td><td>${productsIn(c.id).length}</td><td><div class="table-actions"><button type="button" data-edit-category="${escapeHTML(c.id)}">تعديل</button><button type="button" class="delete" data-delete-category="${escapeHTML(c.id)}">حذف</button></div></td></tr>`
  ).join("");
}

function openCategoryModal(category) {
  editingCategoryId = category?.id ?? "";
  categoryNameInput.value = category?.name ?? "";
  categoryError.textContent = "";
  document.getElementById("categoryModalTitle").textContent = category ? "تعديل القسم" : "إضافة قسم";
  toggleModal(categoryModal, true);
  categoryNameInput.focus();
}

function commitCategories(next) {
  categories = next;
  saveCategories(categories);
  renderCategories();
  renderProducts();
}

document.getElementById("categoryForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = categoryNameInput.value.trim().replace(/\s+/g, " ");
  const error = categoryNameError(name, categories, editingCategoryId);
  if (error) { categoryError.textContent = error; return; }
  commitCategories(editingCategoryId
    ? categories.map(c => c.id === editingCategoryId ? { ...c, name } : c)
    : [...categories, { id: `cat-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`, name }]);
  toggleModal(categoryModal, false);
});

document.getElementById("categoriesTableBody").addEventListener("click", event => {
  const { editCategory, deleteCategory } = event.target.dataset;
  if (editCategory) openCategoryModal(categories.find(c => c.id === editCategory));
  if (!deleteCategory) return;
  const category = categories.find(c => c.id === deleteCategory);
  if (!category) return;
  const count = productsIn(category.id).length;
  if (!count) {
    if (confirm(`هل تريد حذف القسم «${category.name}»؟`)) commitCategories(categories.filter(c => c !== category));
    return;
  }
  const others = categories.filter(c => c !== category);
  if (!others.length) { alert("هذا القسم به منتجات. أضف قسمًا آخر أولًا لنقلها إليه."); return; }
  deletingCategoryId = category.id;
  document.getElementById("deleteCategoryMessage").textContent = `القسم «${category.name}» مرتبط بعدد ${count} من المنتجات. اختر القسم الذي ستنتقل إليه قبل الحذف.`;
  document.getElementById("moveToCategory").innerHTML = `<option value="">اختر القسم</option>` +
    others.map(c => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.name)}</option>`).join("");
  toggleModal(deleteModal, true);
});

document.getElementById("deleteCategoryForm").addEventListener("submit", event => {
  event.preventDefault();
  const target = document.getElementById("moveToCategory").value;
  if (!categories.some(c => c.id === target && c.id !== deletingCategoryId)) return;
  products = products.map(p => p.category === deletingCategoryId ? { ...p, category: target } : p);
  saveProducts(); // move products first, then remove the category
  commitCategories(categories.filter(c => c.id !== deletingCategoryId));
  toggleModal(deleteModal, false);
});

document.getElementById("addCategoryBtn").addEventListener("click", () => openCategoryModal());
[categoryModal, deleteModal].forEach(element => element.addEventListener("click", event => {
  if (event.target === element || event.target.closest("[data-close]")) toggleModal(element, false);
}));

renderCategories();
