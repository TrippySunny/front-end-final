import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProduct.js";
import { useProducts } from "../hooks/useProducts.js";
import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { assetUrl, formatPrice, getRelatedProducts, getStockLabel } from "../utils/productUtils.js";
import { getCategoryTitle } from "../data/categories.js";
import ProductList from "../components/ProductList.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import StateMessage from "../components/StateMessage.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import Icon from "../components/Icon.jsx";

const TABS = [
  { id: "description", label: "Описание" },
  { id: "specs", label: "Характеристики" },
  { id: "delivery", label: "Доставка и уход" }
];

const DELIVERY_TEXT =
  "Доставка по городу занимает 2–4 дня. Упаковка глухая: курьер не обязан знать, что внутри. Сама бипка в коробку не помещается, потому что её нет.";
const CARE_TEXT =
  "Сухая ткань, без растворителей. Не стоит добиваться от фигурки узнаваемого образа: если он появится, это уже другая вещь.";

export default function ProductPage() {
  const { productId } = useParams();
  const { product, loading, error, reload } = useProduct(productId);
  const { products } = useProducts();
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [tab, setTab] = useState("description");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setTab("description");
    setAdded(false);
  }, [productId]);

  if (loading) {
    return (
      <div className="container section">
        <SkeletonGrid count={2} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container section">
        <StateMessage tone="error" title="Товар не загрузился" text={error}>
          <button className="btn btn-primary btn-sm" type="button" onClick={reload}>
            Повторить загрузку
          </button>
        </StateMessage>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container section">
        <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Каталог", to: "/catalog" }, { label: "Товар не найден" }]} />
        <StateMessage
          title="Товар не найден"
          text={`Фигурки с идентификатором «${productId}» в каталоге нет. Возможно, она была убрана с полки.`}
        >
          <Link className="btn btn-primary btn-sm" to="/catalog">
            Вернуться в каталог
          </Link>
        </StateMessage>
      </div>
    );
  }

  const favorite = isFavorite(product.id);
  const related = getRelatedProducts(products, product.id, 3);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
  };

  return (
    <div className="container section">
      <Breadcrumbs
        items={[
          { label: "Главная", to: "/" },
          { label: "Каталог", to: "/catalog" },
          { label: getCategoryTitle(product.category), to: `/category/${product.category}` },
          { label: product.name }
        ]}
      />

      <div className="product-layout">
        <div className="product-gallery">
          <img src={assetUrl(product.image)} alt={product.name} />
        </div>

        <div className="product-info">
          <div className="cluster">
            <span className="badge badge-muted">{getCategoryTitle(product.category)}</span>
            {product.badge && <span className={`badge badge-${product.badgeTone}`}>{product.badge}</span>}
            <span className={`badge ${product.inStock ? "badge-success" : "badge-danger"}`}>
              {getStockLabel(product)}
            </span>
          </div>

          <h1>{product.name}</h1>
          <p className="lead">{product.shortDescription}</p>

          <p className="cluster" style={{ fontSize: "0.9rem" }}>
            <span className="text-primary">
              <Icon name="star" size={16} />
            </span>
            <span>
              ★ {product.rating.toFixed(1)} · {product.reviews} отзывов
            </span>
            <span className="faint">· В партии {product.stock} шт.</span>
          </p>

          <p style={{ margin: "0.5rem 0" }}>
            <span className="price-block">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="product-price-old">{formatPrice(product.oldPrice)}</span>}
          </p>

          <div className="product-buy">
            <button className="btn btn-primary" type="button" onClick={handleAdd} disabled={!product.inStock}>
              Добавить в корзину
            </button>
            <Link className="btn btn-outline" to={`/order?product=${product.id}`}>
              Оставить заявку
            </Link>
            <button
              className={`icon-btn${favorite ? " active" : ""}`}
              type="button"
              onClick={() => toggleFavorite(product.id)}
              aria-label={favorite ? "Убрать из избранного" : "В избранное"}
              aria-pressed={favorite}
            >
              <Icon name="heart" />
            </button>
          </div>

          {added && (
            <p className="text-success" style={{ fontSize: "0.85rem" }}>
              «{product.name}» добавлена в корзину.
            </p>
          )}

          <div className="tabs" role="tablist">
            {TABS.map((item) => (
              <button
                key={item.id}
                className={`tab${tab === item.id ? " active" : ""}`}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === "description" && <p className="muted">{product.description}</p>}

          {tab === "specs" && (
            <table className="specs">
              <caption className="visually-hidden">Характеристики фигурки {product.name}</caption>
              <tbody>
                <tr>
                  <th scope="row">Категория</th>
                  <td>{getCategoryTitle(product.category)}</td>
                </tr>
                <tr>
                  <th scope="row">Рейтинг</th>
                  <td>{product.rating.toFixed(1)} из 5</td>
                </tr>
                <tr>
                  <th scope="row">Наличие</th>
                  <td>{getStockLabel(product)}</td>
                </tr>
                {product.specs.map((spec) => (
                  <tr key={spec.label}>
                    <th scope="row">{spec.label}</th>
                    <td>{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === "delivery" && (
            <div className="stack">
              <p className="muted" style={{ margin: 0 }}>
                {DELIVERY_TEXT}
              </p>
              <p className="muted" style={{ margin: 0 }}>
                {CARE_TEXT}
              </p>
            </div>
          )}

          <p style={{ marginTop: "1.5rem" }}>
            <Link className="nav-link" to="/catalog" style={{ padding: 0 }}>
              ← Назад в каталог
            </Link>
          </p>
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Другие попытки</h2>
          <Link className="btn btn-outline btn-sm" to="/catalog">
            Весь каталог
          </Link>
        </div>
        <ProductList products={related} />
      </section>
    </div>
  );
}
