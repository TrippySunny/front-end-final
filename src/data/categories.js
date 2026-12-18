export const CATEGORIES = [
  {
    id: "empty",
    title: "Пустые",
    description: "Фигурки, у которых нет внутреннего объёма. Ноль в характеристиках — не ошибка склада."
  },
  {
    id: "closed",
    title: "Замкнутые",
    description: "Поверхности без края: обойти взглядом можно, найти внешнюю сторону — нет."
  },
  {
    id: "edges",
    title: "Рёбра",
    description: "Кромки, углы и контуры, которым не хватает граней, плоскостей и оболочки."
  }
];

export const CATEGORY_LABELS = CATEGORIES.reduce((acc, category) => {
  acc[category.id] = category.title;
  return acc;
}, {});

export function getCategoryTitle(categoryId) {
  return CATEGORY_LABELS[categoryId] || "Без категории";
}

export function getCategoryById(categoryId) {
  return CATEGORIES.find((category) => category.id === categoryId) || null;
}
