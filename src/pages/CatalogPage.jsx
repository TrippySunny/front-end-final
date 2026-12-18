import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts.js";
import { filterProducts } from "../utils/productUtils.js";
import { CATEGORIES } from "../data/categories.js";
import CatalogControls from "../components/CatalogControls.jsx";
import ProductList from "../components/ProductList.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import StateMessage from "../components/StateMessage.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";

export default function CatalogPage() {
  const { products, loading, error, reload } = useProducts();
  const [params, setParams] = useSearchParams();

  const query = params.get("q") || "";
  const category = params.get("category") || "all";
  const sort = params.get("sort") || "default";

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    const isDefault = !value || value === "all" || value === "default";
    if (isDefault) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setParams(next, { replace: true });
  };

  const visible = useMemo(
    () => filterProducts(products, { query, category, sort }),
    [products, query, category, sort]
  );

  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Каталог" }]} />

      <div className="section-head">
        <div>
          <h1>Каталог попыток</h1>
          <p className="muted" style={{ margin: 0 }}>
            Поиск по названию, фильтр по категории и сортировка по цене или имени.
          </p>
        </div>
      </div>

      {loading && <SkeletonGrid count={6} />}

      {!loading && error && (
        <StateMessage tone="error" title="Не удалось загрузить каталог" text={error}>
          <button className="btn btn-primary btn-sm" type="button" onClick={reload}>
            Повторить загрузку
          </button>
        </StateMessage>
      )}

      {!loading && !error && (
        <div className="catalog-layout">
          <aside className="filter-panel">
            <div className="filter-group">
              <p className="filter-title">Категория</p>
              <div className="chip-list">
                <button
                  className={`chip${category === "all" ? " active" : ""}`}
                  type="button"
                  onClick={() => updateParam("category", "all")}
                >
                  Все
                </button>
                {CATEGORIES.map((item) => (
                  <button
                    key={item.id}
                    className={`chip${category === item.id ? " active" : ""}`}
                    type="button"
                    onClick={() => updateParam("category", item.id)}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <p className="filter-title">Быстрые ссылки</p>
              <div className="stack" style={{ gap: "0.5rem" }}>
                <Link className="nav-link" to="/favorites">
                  Избранное
                </Link>
                <Link className="nav-link" to="/cart">
                  Корзина
                </Link>
                <Link className="nav-link" to="/order">
                  Оставить заявку
                </Link>
              </div>
            </div>
          </aside>

          <div>
            <CatalogControls
              query={query}
              onQueryChange={(value) => updateParam("q", value)}
              category={category}
              onCategoryChange={(value) => updateParam("category", value)}
              sort={sort}
              onSortChange={(value) => updateParam("sort", value)}
              resultCount={visible.length}
            />

            <ProductList
              products={visible}
              emptyTitle="Ничего не нашлось"
              emptyText="Попробуйте изменить запрос, категорию или сбросить фильтры."
            />
          </div>
        </div>
      )}
    </div>
  );
}
