export const SORT_OPTIONS = [
  { value: "default", label: "По умолчанию" },
  { value: "price-asc", label: "Цена: по возрастанию" },
  { value: "price-desc", label: "Цена: по убыванию" },
  { value: "name-asc", label: "Название: А → Я" },
  { value: "name-desc", label: "Название: Я → А" },
  { value: "rating-desc", label: "Рейтинг: выше" }
];

export function assetUrl(path) {
  if (!path) {
    return "";
  }
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\/+/, "")}`;
}

export function formatPrice(value) {
  return `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
}

export function filterProducts(products, { query = "", category = "all", sort = "default" } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.shortDescription.toLowerCase().includes(normalizedQuery);
    const matchesCategory = category === "all" || product.category === category;
    return matchesQuery && matchesCategory;
  });

  return sortProducts(filtered, sort);
}

export function sortProducts(products, sort) {
  const sorted = [...products];

  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name-asc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    case "name-desc":
      return sorted.sort((a, b) => b.name.localeCompare(a.name, "ru"));
    case "rating-desc":
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}

export function getFeaturedProducts(products, limit = 3) {
  return [...products]
    .sort((a, b) => {
      if (a.badge && !b.badge) return -1;
      if (!a.badge && b.badge) return 1;
      return b.rating - a.rating;
    })
    .slice(0, limit);
}

export function getRelatedProducts(products, currentId, limit = 3) {
  const current = products.find((product) => product.id === currentId);
  if (!current) {
    return products.slice(0, limit);
  }
  const sameCategory = products.filter(
    (product) => product.category === current.category && product.id !== currentId
  );
  const rest = products.filter(
    (product) => product.category !== current.category && product.id !== currentId
  );
  return [...sameCategory, ...rest].slice(0, limit);
}

export function getStockLabel(product) {
  return product.inStock ? "В наличии" : "Нет в наличии";
}
