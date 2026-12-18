import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts.js";
import { filterProducts } from "../utils/productUtils.js";
import { getCategoryById } from "../data/categories.js";
import ProductList from "../components/ProductList.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import StateMessage from "../components/StateMessage.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";

export default function CategoryPage() {
  const { categoryId } = useParams();
  const { products, loading, error, reload } = useProducts();
  const category = getCategoryById(categoryId);

  const visible = useMemo(
    () => filterProducts(products, { category: categoryId, sort: "default" }),
    [products, categoryId]
  );

  if (!category) {
    return (
      <div className="container section">
        <StateMessage
          title="Категория не найдена"
          text={`Категории «${categoryId}» в магазине нет.`}
        >
          <Link className="btn btn-primary btn-sm" to="/catalog">
            В каталог
          </Link>
        </StateMessage>
      </div>
    );
  }

  return (
    <div className="container section">
      <Breadcrumbs
        items={[{ label: "Главная", to: "/" }, { label: "Каталог", to: "/catalog" }, { label: category.title }]}
      />

      <div className="section-head">
        <div>
          <h1>{category.title}</h1>
          <p className="muted" style={{ margin: 0 }}>
            {category.description}
          </p>
        </div>
        <Link className="btn btn-outline btn-sm" to="/catalog">
          Все категории
        </Link>
      </div>

      {loading && <SkeletonGrid count={3} />}

      {!loading && error && (
        <StateMessage tone="error" title="Категория не загрузилась" text={error}>
          <button className="btn btn-primary btn-sm" type="button" onClick={reload}>
            Повторить загрузку
          </button>
        </StateMessage>
      )}

      {!loading && !error && (
        <ProductList products={visible} emptyTitle="В категории пока пусто" />
      )}
    </div>
  );
}
