// Shared by the storefront and the dashboard. Product.category holds a category id.
const CATEGORIES_KEY = "fashionHouseCategories";
const DEFAULT_CATEGORIES = [
  { id: "clothes", name: "ملابس" }, { id: "shoes", name: "أحذية" },
  { id: "bags", name: "حقائب" }, { id: "accessories", name: "إكسسوارات" }
];

function saveCategories(list) { localStorage.setItem(CATEGORIES_KEY, JSON.stringify(list)); }

// An empty saved list is valid. Ids used by products but missing from the list are restored, so nothing is orphaned.
function loadCategories(products = []) {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(CATEGORIES_KEY)); } catch {}
  const list = Array.isArray(saved) ? saved.filter(c => c && c.id && c.name) : DEFAULT_CATEGORIES.map(c => ({ ...c }));
  let changed = !Array.isArray(saved);
  products.forEach(({ category }) => {
    if (!category || list.some(c => c.id === category)) return;
    const known = DEFAULT_CATEGORIES.find(c => c.id === category);
    list.push({ id: category, name: known ? known.name : category });
    changed = true;
  });
  if (changed) saveCategories(list);
  return list;
}

// Treats common Arabic spelling variants as the same name.
function categoryKeyName(name) {
  return String(name).trim().replace(/\s+/g, " ").toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
}

function categoryNameError(name, list, currentId = "") {
  const key = categoryKeyName(name);
  if (!key) return "اكتب اسم القسم.";
  if (key === categoryKeyName("الكل")) return "الاسم «الكل» محجوز للمتجر.";
  if (list.some(c => c.id !== currentId && categoryKeyName(c.name) === key)) return "يوجد قسم بنفس الاسم.";
  return "";
}
