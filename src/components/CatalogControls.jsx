import { CATEGORIES } from "../data/categories.js";
import { SORT_OPTIONS } from "../utils/productUtils.js";
import Icon from "./Icon.jsx";

export default function CatalogControls({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  resultCount
}) {
  return (
    <div className="controls">
      <label className="field" style={{ position: "relative" }}>
        <span className="visually-hidden">Поиск по названию</span>
        <span style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-faint)" }}>
          <Icon name="search" size={16} />
        </span>
        <input
          className="input"
          type="search"
          value={query}
          placeholder="Поиск по названию или описанию"
          onChange={(event) => onQueryChange(event.target.value)}
          style={{ paddingLeft: "2.4rem" }}
        />
      </label>

      <label className="field">
        <span className="visually-hidden">Категория</span>
        <select className="select" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="all">Все категории</option>
          {CATEGORIES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span className="visually-hidden">Сортировка</span>
        <select className="select" value={sort} onChange={(event) => onSortChange(event.target.value)}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <span className="muted" style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>
        Найдено: {resultCount}
      </span>
    </div>
  );
}
