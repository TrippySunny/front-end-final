import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts.js";
import { useFavorites } from "../context/FavoritesContext.jsx";
import ProductList from "../components/ProductList.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import StateMessage from "../components/StateMessage.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";

export default function FavoritesPage() {
  const { products, loading, error, reload } = useProducts();
  const { ids, clearFavorites } = useFavorites();

  const favoriteProducts = useMemo(
    () => products.filter((product) => ids.includes(product.id)),
    [products, ids]
  );

  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Избранное" }]} />

      <div className="section-head">
        <h1>Избранное</h1>
        {favoriteProducts.length > 0 && (
          <button className="btn btn-ghost btn-sm" type="button" onClick={clearFavorites}>
            Очистить избранное
          </button>
        )}
      </div>

      {loading && <SkeletonGrid count={3} />}

      {!loading && error && (
        <StateMessage tone="error" title="Избранное не загрузилось" text={error}>
          <button className="btn btn-primary btn-sm" type="button" onClick={reload}>
            Повторить загрузку
          </button>
        </StateMessage>
      )}

      {!loading && !error && (
        <ProductList
          products={favoriteProducts}
          emptyTitle="В избранном пусто"
          emptyText="Нажмите на сердечко в карточке товара, чтобы сохранить фигурку здесь."
        >
          <Link className="btn btn-primary btn-sm" to="/catalog">
            Открыть каталог
          </Link>
        </ProductList>
      )}
    </div>
  );
}
